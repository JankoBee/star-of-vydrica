import { DEFAULTS } from './pricing.js';

export async function getSettings(env) {
  const row = await env.DB.prepare("SELECT value FROM settings WHERE key = 'main'").first();
  return { ...DEFAULTS, ...(row ? JSON.parse(row.value) : {}) };
}

export async function saveSettings(env, patch) {
  const current = await getSettings(env);
  const next = { ...current, ...patch };
  await env.DB.prepare(
    "INSERT INTO settings (key, value) VALUES ('main', ?1) ON CONFLICT(key) DO UPDATE SET value = ?1"
  ).bind(JSON.stringify(next)).run();
  return next;
}
