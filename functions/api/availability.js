/* Public: occupied nights + blocks + pricing settings. No guest data here. */
import { getSettings } from '../_lib/settings.js';

export async function onRequestGet({ env }) {
  const { results: bookingRows } = await env.DB.prepare(
    "SELECT check_in, check_out FROM bookings WHERE status != 'cancelled'"
  ).all();
  const { results: blockRows } = await env.DB.prepare(
    'SELECT from_date, to_date, note FROM blocks'
  ).all();
  const settings = await getSettings(env);

  return Response.json({
    bookings: bookingRows.map(r => ({ checkIn: r.check_in, checkOut: r.check_out })),
    blocks: blockRows.map(r => ({ from: r.from_date, to: r.to_date, note: r.note })),
    settings
  });
}
