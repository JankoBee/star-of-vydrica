import { checkAdmin, unauthorized } from '../../../_lib/auth.js';

export async function onRequestDelete({ request, env, params }) {
  if (!checkAdmin(request, env)) return unauthorized();
  await env.DB.prepare('DELETE FROM blocks WHERE id = ?').bind(params.id).run();
  return Response.json({ ok: true });
}
