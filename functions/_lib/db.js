/* Row <-> booking object mapping (D1 stores guest/price/payment/history as JSON columns,
   mirroring the shape assets/js/store.js already uses in the browser). */

export function uid() {
  return Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
}
export function code() {
  return 'VY-' + Math.random().toString(36).slice(2, 6).toUpperCase();
}

export function rowToBooking(r) {
  return {
    id: r.id, code: r.code, status: r.status,
    checkIn: r.check_in, checkOut: r.check_out,
    adults: r.adults, children: r.children, infants: r.infants,
    source: r.source, lang: r.lang || undefined,
    guest: JSON.parse(r.guest_json || '{}'),
    price: JSON.parse(r.price_json || '{}'),
    payment: JSON.parse(r.payment_json || '{"status":"unpaid","amount":0,"fee":0}'),
    history: JSON.parse(r.history_json || '[]'),
    note: r.note || undefined,
    cancelReason: r.cancel_reason || undefined,
    createdAt: r.created_at
  };
}

export function bookingToRow(b) {
  return {
    id: b.id, code: b.code, status: b.status,
    check_in: b.checkIn, check_out: b.checkOut,
    adults: b.adults || 0, children: b.children || 0, infants: b.infants || 0,
    source: b.source || 'web', lang: b.lang || null,
    guest_json: JSON.stringify(b.guest || {}),
    price_json: JSON.stringify(b.price || {}),
    payment_json: JSON.stringify(b.payment || { status: 'unpaid', amount: 0, fee: 0 }),
    payment_status: (b.payment && b.payment.status) || 'unpaid',
    history_json: JSON.stringify(b.history || []),
    note: b.note || null, cancel_reason: b.cancelReason || null,
    created_at: b.createdAt, updated_at: new Date().toISOString()
  };
}

export async function findOverlap(env, checkIn, checkOut, ignoreId) {
  const booking = await env.DB.prepare(
    `SELECT 1 FROM bookings WHERE status != 'cancelled' AND id != ?3 AND check_in < ?2 AND check_out > ?1 LIMIT 1`
  ).bind(checkIn, checkOut, ignoreId || '').first();
  if (booking) return true;
  const block = await env.DB.prepare(
    `SELECT 1 FROM blocks WHERE from_date < ?2 AND to_date > ?1 LIMIT 1`
  ).bind(checkIn, checkOut).first();
  return !!block;
}
