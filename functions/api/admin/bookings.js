import { checkAdmin, unauthorized } from '../../_lib/auth.js';
import { rowToBooking, bookingToRow, uid, code, findOverlap } from '../../_lib/db.js';
import { getSettings } from '../../_lib/settings.js';
import { quote } from '../../_lib/pricing.js';

export async function onRequestGet({ request, env }) {
  if (!checkAdmin(request, env)) return unauthorized();
  const { results } = await env.DB.prepare('SELECT * FROM bookings ORDER BY created_at DESC').all();
  return Response.json({ bookings: results.map(rowToBooking) });
}

/* Manual booking (admin only) – e.g. phone/walk-in guests, no Stripe step. */
export async function onRequestPost({ request, env }) {
  if (!checkAdmin(request, env)) return unauthorized();
  const data = await request.json();
  if (!data || !data.checkIn || !data.checkOut) return Response.json({ error: 'bad_request' }, { status: 400 });
  if (await findOverlap(env, data.checkIn, data.checkOut)) return Response.json({ error: 'taken' }, { status: 409 });

  const now = new Date().toISOString();
  const settings = await getSettings(env);
  const price = data.price || quote(settings, data.checkIn, data.checkOut, data);
  const booking = {
    id: uid(), code: code(), status: data.status || 'confirmed',
    checkIn: data.checkIn, checkOut: data.checkOut,
    adults: data.adults || 1, children: data.children || 0, infants: data.infants || 0,
    source: data.source || 'manual', lang: data.lang,
    guest: data.guest || {}, price,
    payment: data.payment || { status: 'unpaid', amount: 0, fee: 0 },
    history: [{ at: now, what: 'created' }],
    createdAt: now
  };
  const row = bookingToRow(booking);
  await env.DB.prepare(
    `INSERT INTO bookings (id,code,status,check_in,check_out,adults,children,infants,source,lang,guest_json,price_json,payment_json,payment_status,history_json,note,cancel_reason,created_at,updated_at)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`
  ).bind(row.id, row.code, row.status, row.check_in, row.check_out, row.adults, row.children, row.infants, row.source, row.lang,
    row.guest_json, row.price_json, row.payment_json, row.payment_status, row.history_json, row.note, row.cancel_reason, row.created_at, row.updated_at).run();

  return Response.json(booking);
}
