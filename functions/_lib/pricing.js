/* Pricing logic shared by all Functions. Mirrors assets/js/store.js (quote)
   and assets/js/config.js (VY.defaults) – keep both in sync if prices change. */

export const DEFAULTS = {
  nightly: 129, weekend: 149, cleaning: 45, cityTax: 3, minNights: 2, maxGuests: 4,
  checkIn: '15:00', checkOut: '11:00', freeCancelDays: 7, instant: true,
  stripePct: 1.5, stripeFixed: 0.25
};

export function parseDate(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}
export function dateKey(d) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
export function addDays(s, n) {
  const d = parseDate(s); d.setDate(d.getDate() + n); return dateKey(d);
}

/* Seasonal per-guest-type surcharge: an extra amount per night and per guest of
   that type, added on top of the base nightly/weekend price, for date ranges the
   admin configures (settings.seasons). Periods never overlap for the same
   guestType (enforced in _lib/seasons.js), so at most one match per type/night. */
export function seasonRate(seasons, guestType, dateKey) {
  const s = (seasons || []).find(s => s.guestType === guestType && dateKey >= s.from && dateKey < s.to);
  return s ? s.price : 0;
}

export function quote(settings, ci, co, guests) {
  const adults = Math.max(0, (guests && guests.adults) || 0);
  const children = Math.max(0, (guests && guests.children) || 0);
  const infants = Math.max(0, (guests && guests.infants) || 0);
  const nights = [];
  for (let k = ci; k < co; k = addDays(k, 1)) {
    const dow = parseDate(k).getDay();
    const base = (dow === 5 || dow === 6) ? settings.weekend : settings.nightly;
    const surcharge = adults * seasonRate(settings.seasons, 'adult', k) + children * seasonRate(settings.seasons, 'child', k) + infants * seasonRate(settings.seasons, 'infant', k);
    nights.push({ date: k, price: base + surcharge });
  }
  const n = nights.length;
  const lodging = nights.reduce((a, x) => a + x.price, 0);
  const taxed = adults + children;
  const tax = +(settings.cityTax * taxed * n).toFixed(2);
  const total = +(lodging + settings.cleaning + tax).toFixed(2);
  return { nights: n, perNight: nights, lodging, cleaning: settings.cleaning, tax, total, freeCancelUntil: addDays(ci, -settings.freeCancelDays) };
}

export function stripeFee(settings, amount) {
  return +((amount * settings.stripePct / 100) + settings.stripeFixed).toFixed(2);
}
