/* Temporary admin protection: a single shared key (ADMIN_API_KEY secret), checked as a
   Bearer token. This is the "bez loginu" step from CLAUDE.md – replace with real
   authentication (e.g. Cloudflare Access or per-user login) before relying on it. */

export function checkAdmin(request, env) {
  const header = request.headers.get('Authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  return !!env.ADMIN_API_KEY && token === env.ADMIN_API_KEY;
}

export function unauthorized() {
  return new Response(JSON.stringify({ error: 'unauthorized' }), {
    status: 401, headers: { 'content-type': 'application/json' }
  });
}
