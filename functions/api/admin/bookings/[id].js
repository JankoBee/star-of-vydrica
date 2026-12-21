import { checkAdmin, unauthorized } from '../../../_lib/auth.js';
import { rowToBooking, bookingToRow } from '../../../_lib/db.js';

export async function onRequestPatch({ request, env, params }) {
  if (!checkAdmin(request, env)) return unauthorized();
  const body = await request.json();
  const { what, ...patch } = body || {};

  const row = await env.DB.prepare('SELECT * FROM bookings WHERE id = ?').bind(params.id).first();
  if (!row) return Response.json({ error: 'missing' }, { status: 404 });

  const cur = rowToBooking(row);
  const now = new Date().toISOString();
  const next = { ...cur, ...patch };
  if (what) next.history = (cur.history || []).concat([{ at: now, what }]);

  const r = bookingToRow(next);
  await env.DB.prepare(
    `UPDATE bookings SET status=?, check_in=?, check_out=?, adults=?, children=?, infants=?, source=?, lang=?,
     guest_json=?, price_json=?, payment_json=?, payment_status=?, history_json=?, note=?, cancel_reason=?, updated_at=?
     WHERE id=?`
  ).bind(r.status, r.check_in, r.check_out, r.adults, r.children, r.infants, r.source, r.lang,
    r.guest_json, r.price_json, r.payment_json, r.payment_status, r.history_json, r.note, r.cancel_reason, now, params.id).run();

  return Response.json(next);
}

export async function onRequestDelete({ request, env, params }) {
  if (!checkAdmin(request, env)) return unauthorized();
  await env.DB.prepare('DELETE FROM bookings WHERE id = ?').bind(params.id).run();
  return Response.json({ ok: true });
}
