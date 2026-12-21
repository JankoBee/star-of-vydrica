/* Public, but only reachable with the exact booking code (shown to the guest after
   checkout) – returns just enough to render the confirmation screen, no admin data. */
export async function onRequestGet({ request, env }) {
  const code = new URL(request.url).searchParams.get('code');
  if (!code) return Response.json({ error: 'missing_code' }, { status: 400 });

  const row = await env.DB.prepare(
    'SELECT code, status, check_in, check_out, guest_json, payment_status FROM bookings WHERE code = ?'
  ).bind(code).first();
  if (!row) return Response.json({ error: 'not_found' }, { status: 404 });

  const guest = JSON.parse(row.guest_json || '{}');
  return Response.json({
    code: row.code, status: row.status, paymentStatus: row.payment_status,
    checkIn: row.check_in, checkOut: row.check_out, firstName: guest.first || ''
  });
}
