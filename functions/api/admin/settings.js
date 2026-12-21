import { checkAdmin, unauthorized } from '../../_lib/auth.js';
import { getSettings, saveSettings } from '../../_lib/settings.js';

export async function onRequestGet({ request, env }) {
  if (!checkAdmin(request, env)) return unauthorized();
  return Response.json(await getSettings(env));
}

export async function onRequestPut({ request, env }) {
  if (!checkAdmin(request, env)) return unauthorized();
  const patch = await request.json();
  return Response.json(await saveSettings(env, patch));
}
