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

export function quote(settings, ci, co, guests) {
  const nights = [];
  for (let k = ci; k < co; k = addDays(k, 1)) {
    const dow = parseDate(k).getDay();
    nights.push({ date: k, price: (dow === 5 || dow === 6) ? settings.weekend : settings.nightly });
  }
  const n = nights.length;
  const lodging = nights.reduce((a, x) => a + x.price, 0);
  const taxed = Math.max(0, (guests && guests.adults) || 0) + Math.max(0, (guests && guests.children) || 0);
  const tax = +(settings.cityTax * taxed * n).toFixed(2);
  const total = +(lodging + settings.cleaning + tax).toFixed(2);
  return { nights: n, perNight: nights, lodging, cleaning: settings.cleaning, tax, total, freeCancelUntil: addDays(ci, -settings.freeCancelDays) };
}

export function stripeFee(settings, amount) {
  return +((amount * settings.stripePct / 100) + settings.stripeFixed).toFixed(2);
}
