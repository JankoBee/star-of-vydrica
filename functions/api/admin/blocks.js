import { checkAdmin, unauthorized } from '../../_lib/auth.js';
import { uid } from '../../_lib/db.js';

export async function onRequestGet({ request, env }) {
  if (!checkAdmin(request, env)) return unauthorized();
  const { results } = await env.DB.prepare('SELECT * FROM blocks').all();
  return Response.json({ blocks: results.map(r => ({ id: r.id, from: r.from_date, to: r.to_date, note: r.note })) });
}

export async function onRequestPost({ request, env }) {
  if (!checkAdmin(request, env)) return unauthorized();
  const { from, to, note } = await request.json();
  if (!from || !to) return Response.json({ error: 'bad_request' }, { status: 400 });
  const id = uid();
  await env.DB.prepare('INSERT INTO blocks (id, from_date, to_date, note) VALUES (?,?,?,?)').bind(id, from, to, note || '').run();
  return Response.json({ id, from, to, note: note || '' });
}
