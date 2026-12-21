import { checkAdmin, unauthorized } from '../../_lib/auth.js';
import { getSettings, saveSettings } from '../../_lib/settings.js';
import { validateSeasons } from '../../_lib/seasons.js';

export async function onRequestGet({ request, env }) {
  if (!checkAdmin(request, env)) return unauthorized();
  return Response.json(await getSettings(env));
}

export async function onRequestPut({ request, env }) {
  if (!checkAdmin(request, env)) return unauthorized();
  const patch = await request.json();
  if (patch.seasons && !validateSeasons(patch.seasons)) {
    return Response.json({ error: 'season_overlap' }, { status: 400 });
  }
  return Response.json(await saveSettings(env, patch));
}
