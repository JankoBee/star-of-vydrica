/* Stripe webhook: the only place a booking is ever marked as paid. Configure this URL
   (https://<your-domain>/api/webhook) in the Stripe Dashboard and put its signing
   secret in STRIPE_WEBHOOK_SECRET. */
import { verifyStripeSignature } from '../_lib/stripe.js';
import { getSettings } from '../_lib/settings.js';
import { stripeFee } from '../_lib/pricing.js';

export async function onRequestPost({ request, env }) {
  const payload = await request.text();
  const sig = request.headers.get('Stripe-Signature');
  if (!env.STRIPE_WEBHOOK_SECRET || !(await verifyStripeSignature(payload, sig, env.STRIPE_WEBHOOK_SECRET))) {
    return new Response('invalid signature', { status: 400 });
  }

  let event;
  try { event = JSON.parse(payload); } catch (e) { return new Response('bad payload', { status: 400 }); }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const bookingId = session.metadata && session.metadata.bookingId;
    if (bookingId) {
      const row = await env.DB.prepare('SELECT * FROM bookings WHERE id = ?').bind(bookingId).first();
      if (row && row.payment_status !== 'paid') {
        const settings = await getSettings(env);
        const now = new Date().toISOString();
        const amount = (session.amount_total || 0) / 100;
        const payment = { status: 'paid', amount, fee: stripeFee(settings, amount), paidAt: now, ref: session.payment_intent || session.id, method: 'card' };
        const history = JSON.parse(row.history_json || '[]').concat([{ at: now, what: 'paid' }]);
        await env.DB.prepare(
          `UPDATE bookings SET status = 'confirmed', payment_status = 'paid', payment_json = ?, history_json = ?, updated_at = ? WHERE id = ?`
        ).bind(JSON.stringify(payment), JSON.stringify(history), now, bookingId).run();
      }
    }
  }

  if (event.type === 'checkout.session.expired') {
    const session = event.data.object;
    const bookingId = session.metadata && session.metadata.bookingId;
    if (bookingId) await env.DB.prepare("DELETE FROM bookings WHERE id = ? AND payment_status = 'unpaid'").bind(bookingId).run();
  }

  return new Response('ok');
}
