/* Data layer. One interface, three backends:
   - "db": the artifact's shared database (bookings visible across devices)
   - "cf": Cloudflare Pages Functions + D1 (assets/js/store.js talks to /api/*),
           Stripe Checkout Session + webhook for payments (see /functions)
   - "local": this browser only (fallback / offline demo, no backend reachable)
   init() tries "db", then "cf", then falls back to "local". */
(function () {
  const VY = window.VY;
  const LS = 'vy:data:v1';
  const D = VY.dates = {
    key(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); },
    parse(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); },
    add(s, n) { const d = D.parse(s); d.setDate(d.getDate() + n); return D.key(d); },
    diff(a, b) { return Math.round((D.parse(b) - D.parse(a)) / 864e5); },
    today() { return D.key(new Date()); }
  };

  const st = { mode: 'loading', bookings: [], blocks: [], settings: { ...VY.defaults }, ready: false };
  const subs = new Set();
  let db = null;
  const emit = () => subs.forEach(f => { try { f(st); } catch (e) { console.error(e); } });

  /* ---------- helpers ---------- */
  const uid = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
  const code = () => 'VY-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  const active = b => b.status !== 'cancelled';

  function occupiedNights() {
    const set = new Set();
    for (const b of st.bookings) if (active(b)) for (let k = b.checkIn; k < b.checkOut; k = D.add(k, 1)) set.add(k);
    for (const b of st.blocks) for (let k = b.from; k < b.to; k = D.add(k, 1)) set.add(k);
    return set;
  }
  function rangeFree(ci, co, ignoreId) {
    for (const b of st.bookings) if (active(b) && b.id !== ignoreId && ci < b.checkOut && co > b.checkIn) return false;
    for (const b of st.blocks) if (ci < b.to && co > b.from) return false;
    return true;
  }
  /* Seasonal per-guest-type surcharge, added on top of the base nightly/weekend
     price for configured date ranges (s.settings.seasons) – see addSeason below. */
  function seasonRate(seasons, guestType, k) {
    const found = (seasons || []).find(s => s.guestType === guestType && k >= s.from && k < s.to);
    return found ? found.price : 0;
  }
  function seasonsOverlap(seasons, guestType, from, to, ignoreId) {
    return (seasons || []).some(s => s.id !== ignoreId && s.guestType === guestType && from < s.to && to > s.from);
  }
  function quote(ci, co, guests) {
    const s = st.settings, nights = [];
    const adults = Math.max(0, (guests && guests.adults) || 0), children = Math.max(0, (guests && guests.children) || 0), infants = Math.max(0, (guests && guests.infants) || 0);
    for (let k = ci; k < co; k = D.add(k, 1)) {
      const dow = D.parse(k).getDay(), base = (dow === 5 || dow === 6) ? s.weekend : s.nightly;
      const surcharge = adults * seasonRate(s.seasons, 'adult', k) + children * seasonRate(s.seasons, 'child', k) + infants * seasonRate(s.seasons, 'infant', k);
      nights.push({ date: k, price: base + surcharge });
    }
    const n = nights.length, lodging = nights.reduce((a, x) => a + x.price, 0);
    const taxed = adults + children;
    const tax = +(s.cityTax * taxed * n).toFixed(2);
    const total = +(lodging + s.cleaning + tax).toFixed(2);
    return { nights: n, perNight: nights, lodging, cleaning: s.cleaning, tax, total, freeCancelUntil: D.add(ci, -s.freeCancelDays) };
  }
  const stripeFee = amt => +((amt * st.settings.stripePct / 100) + st.settings.stripeFixed).toFixed(2);

  /* ---------- local backend ---------- */
  function seedLocal() {
    const t = D.today(), a = n => D.add(t, n);
    const mk = (o, ci, n, g, st2, pay, src, extra = {}) => {
      const co = a(ci + n), b = { id: uid(), code: code(), status: st2, checkIn: a(ci), checkOut: co, adults: g[0], children: g[1], infants: 0, guest: o, source: src, createdAt: new Date(Date.now() - (30 - ci) * 864e5).toISOString(), ...extra };
      b.price = quote(b.checkIn, co, { adults: g[0], children: g[1] });
      b.payment = pay === 'paid' ? { status: 'paid', amount: b.price.total, fee: stripeFee(b.price.total), paidAt: b.createdAt, ref: 'pi_demo_' + uid() } : pay === 'refunded' ? { status: 'refunded', amount: b.price.total, fee: stripeFee(b.price.total), refund: b.price.total, paidAt: b.createdAt, ref: 'pi_demo_' + uid() } : { status: 'unpaid', amount: 0, fee: 0 };
      return b;
    };
    return {
      bookings: [
        mk({ first: 'Lukas', last: 'Berger', email: 'lukas.berger@example.com', phone: '+43 660 000 000', country: 'AT' }, -21, 3, [2, 0], 'completed', 'paid', 'web'),
        mk({ first: 'Emma', last: 'Novak', email: 'emma.novak@example.com', phone: '+420 600 000 000', country: 'CZ' }, -1, 4, [2, 1], 'confirmed', 'paid', 'web'),
        mk({ first: 'Daniel', last: 'Fischer', email: 'd.fischer@example.com', phone: '+49 150 0000000', country: 'DE' }, 6, 3, [2, 0], 'confirmed', 'paid', 'web'),
        mk({ first: 'Sofia', last: 'Rossi', email: 'sofia.rossi@example.com', phone: '+39 300 000 0000', country: 'IT' }, 11, 2, [2, 0], 'cancelled', 'refunded', 'web', { cancelReason: 'Guest request – plans changed' }),
        mk({ first: 'Peter', last: 'Horváth', email: 'peter.h@example.com', phone: '+421 900 000 001', country: 'SK' }, 15, 3, [3, 1], 'pending', 'unpaid', 'web'),
        mk({ first: 'Anna', last: 'Kowalska', email: 'anna.k@example.com', phone: '+48 500 000 000', country: 'PL' }, 22, 5, [2, 2], 'confirmed', 'paid', 'web'),
        mk({ first: 'James', last: 'Taylor', email: 'j.taylor@example.com', phone: '+44 7700 000000', country: 'GB' }, 31, 4, [2, 0], 'confirmed', 'unpaid', 'manual', { note: 'Phone booking, pays on arrival' })
      ],
      blocks: [{ id: uid(), from: a(40), to: a(43), note: 'Maintenance' }],
      settings: { ...VY.defaults }
    };
  }
  function loadLocal() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) { }
    if (!d) { d = seedLocal(); saveLocal(d); }
    st.bookings = d.bookings || []; st.blocks = d.blocks || []; st.settings = { ...VY.defaults, ...(d.settings || {}) };
  }
  function saveLocal(d) { try { localStorage.setItem(LS, JSON.stringify(d || { bookings: st.bookings, blocks: st.blocks, settings: st.settings })); } catch (e) { } }

  /* ---------- cf backend (Cloudflare Pages Functions + D1) ---------- */
  const ADMIN_KEY_LS = 'vy:adminKey';
  function getAdminKey() {
    let k = null; try { k = localStorage.getItem(ADMIN_KEY_LS); } catch (e) { }
    if (!k) { try { k = window.prompt('Admin key:') || null; } catch (e) { k = null; } if (k) try { localStorage.setItem(ADMIN_KEY_LS, k); } catch (e) { } }
    return k;
  }
  function clearAdminKey() { try { localStorage.removeItem(ADMIN_KEY_LS); } catch (e) { } }
  function apiAdmin(url, opts = {}) {
    const key = getAdminKey();
    return fetch(url, { ...opts, headers: { 'Content-Type': 'application/json', ...(opts.headers || {}), Authorization: 'Bearer ' + (key || '') } });
  }
  async function tryCf() {
    try {
      if (window.VY_ADMIN) {
        if (!getAdminKey()) return false;
        const r1 = await apiAdmin('/api/admin/bookings');
        if (r1.status === 401) { clearAdminKey(); return false; }
        if (!r1.ok) return false;
        st.bookings = (await r1.json()).bookings;
        const r2 = await apiAdmin('/api/admin/blocks'); st.blocks = r2.ok ? (await r2.json()).blocks : [];
        const r3 = await apiAdmin('/api/admin/settings'); st.settings = r3.ok ? { ...VY.defaults, ...(await r3.json()) } : { ...VY.defaults };
      } else {
        const r = await fetch('/api/availability');
        if (!r.ok) return false;
        const data = await r.json();
        st.bookings = data.bookings; st.blocks = data.blocks; st.settings = { ...VY.defaults, ...data.settings };
      }
      st.mode = 'cf'; st.ready = true; emit(); return true;
    } catch (e) { return false; }
  }
  async function cfJson(res) { const d = await res.json().catch(() => ({})); if (!res.ok) throw new Error(d.error || 'error'); return d; }

  /* ---------- db backend ---------- */
  function startDb() {
    const docs = s => s.docs.filter(x => x.exists).map(x => ({ ...x.data(), id: x.id }));
    db.collection('bookings').onSnapshot(s => { st.bookings = docs(s); st.ready = true; emit(); }, e => console.warn('bookings', e));
    db.collection('blocks').onSnapshot(s => { st.blocks = docs(s); emit(); }, e => console.warn('blocks', e));
    db.doc('settings/main').onSnapshot(s => { st.settings = { ...VY.defaults, ...(s.exists ? s.data() : {}) }; emit(); }, e => console.warn('settings', e));
  }

  async function write(coll, obj) {
    if (st.mode === 'db') { const { id, ...body } = obj; await db.doc(coll + '/' + id).set(JSON.parse(JSON.stringify(body))); }
    else { const arr = st[coll]; const i = arr.findIndex(x => x.id === obj.id); if (i < 0) arr.push(obj); else arr[i] = obj; saveLocal(); emit(); }
  }
  async function remove(coll, id) {
    if (st.mode === 'db') await db.doc(coll + '/' + id).delete();
    else { st[coll] = st[coll].filter(x => x.id !== id); saveLocal(); emit(); }
  }

  VY.store = {
    get state() { return st; },
    subscribe(f) { subs.add(f); if (st.mode !== 'loading') f(st); return () => subs.delete(f); },
    occupiedNights, rangeFree, quote, stripeFee, code,
    async init() {
      let timer;
      const fallback = new Promise(r => { timer = setTimeout(() => r(null), 5000); });
      try { if (window.claude && window.claude.use) db = await Promise.race([window.claude.use('db'), fallback]); } catch (e) { db = null; }
      clearTimeout(timer);
      if (db) { st.mode = 'db'; startDb(); setTimeout(() => { if (!st.ready) { st.ready = true; emit(); } }, 8000); }
      else if (await tryCf()) { /* mode set inside tryCf() before it emits */ }
      else { st.mode = 'local'; loadLocal(); st.ready = true; emit(); }
    },
    /* Web bookings on Cloudflare go through a real Stripe Checkout Session instead
       (see startCheckout below) – createBooking stays for the "local"/"db" demo
       flow and for admin's manual-booking form (source 'manual'). */
    async createBooking(data) {
      if (!rangeFree(data.checkIn, data.checkOut)) throw new Error('taken');
      const b = { id: uid(), code: code(), createdAt: new Date().toISOString(), source: 'web', infants: 0, ...data };
      b.price = b.price || quote(b.checkIn, b.checkOut, b);
      b.history = [{ at: b.createdAt, what: 'created' }].concat(b.history || []);
      if (st.mode === 'cf') { const saved = await cfJson(await apiAdmin('/api/admin/bookings', { method: 'POST', body: JSON.stringify(b) })); st.bookings.push(saved); emit(); return saved; }
      await write('bookings', b); return b;
    },
    async updateBooking(id, patch, what) {
      const cur = st.bookings.find(b => b.id === id); if (!cur) throw new Error('missing');
      if (st.mode === 'cf') {
        const saved = await cfJson(await apiAdmin('/api/admin/bookings/' + id, { method: 'PATCH', body: JSON.stringify({ ...patch, what }) }));
        const i = st.bookings.findIndex(b => b.id === id); st.bookings[i] = saved; emit(); return saved;
      }
      const next = { ...JSON.parse(JSON.stringify(cur)), ...patch };
      if (what) next.history = (cur.history || []).concat([{ at: new Date().toISOString(), what }]);
      await write('bookings', next); return next;
    },
    async addBlock(from, to, note) {
      if (st.mode === 'cf') { const saved = await cfJson(await apiAdmin('/api/admin/blocks', { method: 'POST', body: JSON.stringify({ from, to, note: note || '' }) })); st.blocks.push(saved); emit(); return; }
      await write('blocks', { id: uid(), from, to, note: note || '' });
    },
    async removeBlock(id) {
      if (st.mode === 'cf') { await apiAdmin('/api/admin/blocks/' + id, { method: 'DELETE' }); st.blocks = st.blocks.filter(b => b.id !== id); emit(); return; }
      await remove('blocks', id);
    },
    /* Public: redirects the browser to a real Stripe Checkout Session. The booking
       itself is only written once the webhook confirms payment (functions/api/webhook.js). */
    async startCheckout(data) {
      const res = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      return cfJson(res);
    },
    async saveSettings(s) {
      const next = { ...st.settings, ...s };
      if (st.mode === 'db') await db.doc('settings/main').set(next);
      else if (st.mode === 'cf') { st.settings = await cfJson(await apiAdmin('/api/admin/settings', { method: 'PUT', body: JSON.stringify(s) })); emit(); }
      else { st.settings = next; saveLocal(); emit(); }
    },
    /* Seasonal per-guest-type price surcharges (admin). A period is never saved if
       it overlaps another one for the same guestType ('adult' | 'child' | 'infant'). */
    async addSeason({ from, to, guestType, price }) {
      const seasons = st.settings.seasons || [];
      if (seasonsOverlap(seasons, guestType, from, to)) throw new Error('overlap');
      await this.saveSettings({ seasons: seasons.concat([{ id: uid(), from, to, guestType, price }]) });
    },
    async removeSeason(id) {
      await this.saveSettings({ seasons: (st.settings.seasons || []).filter(s => s.id !== id) });
    },
    resetLocal() { try { localStorage.removeItem(LS); } catch (e) { } loadLocal(); emit(); },
    forgetAdminKey() { clearAdminKey(); location.reload(); }
  };
})();
