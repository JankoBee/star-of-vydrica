/* Minimal Stripe REST client via fetch (no SDK dependency, keeps the Functions bundle
   small). Covers just what this project needs: creating a Checkout Session and
   verifying webhook signatures. */

function toFormBody(obj) {
  const params = new URLSearchParams();
  const walk = (o, p) => {
    if (o === null || o === undefined) return;
    if (Array.isArray(o)) o.forEach((v, i) => walk(v, `${p}[${i}]`));
    else if (typeof o === 'object') for (const k in o) walk(o[k], p ? `${p}[${k}]` : k);
    else params.append(p, String(o));
  };
  walk(obj, '');
  return params;
}

export async function createCheckoutSession(env, payload) {
  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: toFormBody(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || 'stripe_error');
  return data;
}

export async function verifyStripeSignature(payload, sigHeader, secret, toleranceSeconds = 300) {
  if (!sigHeader) return false;
  const parts = Object.fromEntries(sigHeader.split(',').map(p => p.split('=')));
  if (!parts.t || !parts.v1) return false;
  if (Math.abs(Date.now() / 1000 - Number(parts.t)) > toleranceSeconds) return false;

  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(`${parts.t}.${payload}`));
  const expected = [...new Uint8Array(sigBuf)].map(b => b.toString(16).padStart(2, '0')).join('');

  if (expected.length !== parts.v1.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ parts.v1.charCodeAt(i);
  return diff === 0;
}
