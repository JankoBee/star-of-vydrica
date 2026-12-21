/* Public: validates the requested stay, creates a pending booking row and a real
   Stripe Checkout Session, and returns its URL for the browser to redirect to.
   The booking is only confirmed once the webhook (api/webhook.js) receives the
   checkout.session.completed event – never on the client's say-so. */
import { getSettings } from '../_lib/settings.js';
import { quote } from '../_lib/pricing.js';
import { uid, code, bookingToRow, findOverlap } from '../_lib/db.js';
import { createCheckoutSession } from '../_lib/stripe.js';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function onRequestPost({ request, env }) {
  if (!env.STRIPE_SECRET_KEY) return Response.json({ error: 'stripe_not_configured' }, { status: 503 });

  let data;
  try { data = await request.json(); } catch (e) { return Response.json({ error: 'bad_request' }, { status: 400 }); }

  const { checkIn, checkOut, adults, children, infants, guest, lang } = data || {};
  if (!DATE_RE.test(checkIn) || !DATE_RE.test(checkOut) || checkIn >= checkOut) {
    return Response.json({ error: 'bad_dates' }, { status: 400 });
  }
  if (!guest || !guest.first || !guest.last || !guest.email || !guest.phone) {
    return Response.json({ error: 'missing_guest' }, { status: 400 });
  }

  const settings = await getSettings(env);
  const q = quote(settings, checkIn, checkOut);
  if (q.nights < settings.minNights) return Response.json({ error: 'min_nights' }, { status: 400 });
  if ((adults || 0) + (children || 0) > settings.maxGuests) return Response.json({ error: 'max_guests' }, { status: 400 });
  if (await findOverlap(env, checkIn, checkOut)) return Response.json({ error: 'taken' }, { status: 409 });

  const now = new Date().toISOString();
  const booking = {
    id: uid(), code: code(), status: 'pending',
    checkIn, checkOut, adults: adults || 1, children: children || 0, infants: infants || 0,
    source: 'web', lang, guest, price: q,
    payment: { status: 'unpaid', amount: 0, fee: 0 },
    history: [{ at: now, what: 'created' }],
    createdAt: now
  };
  const row = bookingToRow(booking);
  await env.DB.prepare(
    `INSERT INTO bookings (id,code,status,check_in,check_out,adults,children,infants,source,lang,guest_json,price_json,payment_json,payment_status,history_json,note,cancel_reason,created_at,updated_at)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`
  ).bind(row.id, row.code, row.status, row.check_in, row.check_out, row.adults, row.children, row.infants, row.source, row.lang,
    row.guest_json, row.price_json, row.payment_json, row.payment_status, row.history_json, row.note, row.cancel_reason, row.created_at, row.updated_at).run();

  const origin = request.headers.get('origin') || new URL(request.url).origin;
  let session;
  try {
    session = await createCheckoutSession(env, {
      mode: 'payment',
      customer_email: guest.email,
      success_url: `${origin}/book.html?success=1&code=${booking.code}`,
      cancel_url: `${origin}/book.html?cancelled=1`,
      metadata: { bookingId: booking.id, code: booking.code },
      payment_intent_data: { metadata: { bookingId: booking.id, code: booking.code } },
      line_items: [{
        quantity: 1,
        price_data: {
          currency: 'eur',
          unit_amount: Math.round(q.total * 100),
          product_data: { name: `Star of Vydrica – ${q.nights} ${q.nights === 1 ? 'noc' : 'noci'} (${checkIn} – ${checkOut})` }
        }
      }]
    });
  } catch (e) {
    await env.DB.prepare('DELETE FROM bookings WHERE id = ?').bind(booking.id).run();
    return Response.json({ error: 'stripe_error', message: e.message }, { status: 502 });
  }

  await env.DB.prepare(
    `UPDATE bookings SET payment_json = ? WHERE id = ?`
  ).bind(JSON.stringify({ status: 'unpaid', amount: 0, fee: 0, sessionId: session.id }), booking.id).run();

  return Response.json({ url: session.url, code: booking.code });
}
