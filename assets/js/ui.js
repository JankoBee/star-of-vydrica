/* Shared UI: i18n, formatting, date picker with booked nights, guests, booking bar */
(function () {
  const VY = window.VY, D = VY.dates;
  let lang = 'en';
  try { lang = localStorage.getItem('vy:lang') || 'en'; } catch (e) { }
  if (window.VY_FORCE_LANG) lang = window.VY_FORCE_LANG;
  VY.lang = () => lang;
  VY.setLang = l => { lang = l; try { localStorage.setItem('vy:lang', l); } catch (e) { } document.documentElement.lang = l; VY.applyI18n(); document.dispatchEvent(new CustomEvent('vy:lang')); };
  VY.t = (k, v) => { let s = (VY.i18n[lang] && VY.i18n[lang][k]) ?? VY.i18n.en[k] ?? k; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };
  VY.applyI18n = (root = document) => {
    root.querySelectorAll('[data-i18n]').forEach(e => { const s = VY.t(e.dataset.i18n); if (e.classList.contains('roll-t')) setRoll(e, s); else e.textContent = s; });
    root.querySelectorAll('[data-i18n-ph]').forEach(e => e.placeholder = VY.t(e.dataset.i18nPh));
  };
  function setRoll(e, s) { e.innerHTML = ''; const sp = document.createElement('span'); sp.textContent = s; sp.dataset.t = s; e.appendChild(sp); }
  VY.roll = (s, key) => `<span class="roll roll-t"${key ? ` data-i18n="${key}"` : ''}><span data-t="${VY.esc(s)}">${VY.esc(s)}</span></span>`;
  VY.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const loc = () => lang === 'sk' ? 'sk-SK' : 'en-GB';
  VY.money = (n, dec) => new Intl.NumberFormat(loc(), { style: 'currency', currency: 'EUR', minimumFractionDigits: dec ?? (n % 1 ? 2 : 0), maximumFractionDigits: 2 }).format(n || 0);
  VY.fdate = (k, o) => new Intl.DateTimeFormat(loc(), o || { weekday: 'short', day: 'numeric', month: 'short' }).format(D.parse(k));
  VY.icons = () => { if (window.lucide) window.lucide.createIcons({ attrs: { 'stroke-width': 1.6 } }); };
  VY.guestLabel = g => {
    const a = g.adults || 0, c = g.children || 0;
    let s = a + ' ' + VY.t(a === 1 ? 'g.adult' : 'g.adults');
    if (c) s += ', ' + c + ' ' + VY.t(c === 1 ? 'g.child' : 'g.children');
    return s;
  };
  VY.nightsLabel = n => n === 1 ? VY.t('dp.night') : VY.t('dp.nights', { n });

  /* Draft (selected dates / guests) shared between pages */
  VY.draft = (() => { let d = null; try { d = JSON.parse(sessionStorage.getItem('vy:draft') || 'null'); } catch (e) { } return d || { ci: null, co: null, adults: 2, children: 0, infants: 0 }; })();
  try { const q = new URLSearchParams(location.search); if (q.get('ci')) Object.assign(VY.draft, { ci: q.get('ci'), co: q.get('co'), adults: +q.get('a') || 2, children: +q.get('c') || 0 }); } catch (e) { }
  VY.saveDraft = () => { try { sessionStorage.setItem('vy:draft', JSON.stringify(VY.draft)); } catch (e) { } };

  /* ---------------- Date picker ---------------- */
  class DatePicker {
    constructor(el, o = {}) {
      this.el = el; this.o = Object.assign({ months: 2, prices: false, onChange() { } }, o);
      this.ci = o.ci || null; this.co = o.co || null; this.hover = null;
      const t = D.parse(this.ci || D.today()); this.view = new Date(t.getFullYear(), t.getMonth(), 1);
      this.msg = '';
      el.classList.add('dp');
      el.addEventListener('click', e => this.click(e));
      el.addEventListener('mouseover', e => { const d = e.target.closest('[data-k]'); const k = d && d.dataset.k; if (this.ci && !this.co && k !== this.hover) { this.hover = k; this.paint(); } });
      el.addEventListener('mouseleave', () => { if (this.hover) { this.hover = null; this.paint(); } });
      this.unsub = VY.store.subscribe(() => this.render());
      document.addEventListener('vy:lang', () => this.render());
      this.render();
    }
    set(ci, co) { this.ci = ci; this.co = co; this.msg = ''; this.render(); }
    maxEnd() { const occ = VY.store.occupiedNights(); let k = this.ci; for (let i = 0; i < 400; i++) { if (occ.has(k)) return k; k = D.add(k, 1); } return k; }
    state(k) {
      const today = D.today(), occ = this.occ, min = VY.store.state.settings.minNights;
      const r = { cls: [], can: false };
      if (k < today) { r.cls.push('past'); return r; }
      const night = occ.has(k), prevFree = !occ.has(D.add(k, -1)) && D.add(k, -1) >= today;
      if (this.ci && !this.co) {
        if (k > this.ci) {
          const n = D.diff(this.ci, k);
          if (k <= this.mx) { if (n < min) r.cls.push('min'); else r.can = true; if (night) r.cls.push('co'); }
          else if (night) r.cls.push(prevFree ? 'co' : 'occ', 'occ'); else r.can = true;
          return r;
        }
      }
      if (night) { r.cls.push(prevFree ? 'co' : 'occ'); if (prevFree) r.cls.push('occ'); return r; }
      for (let i = 1; i < min; i++) if (occ.has(D.add(k, i))) { r.cls.push('min'); return r; }
      r.can = true; return r;
    }
    click(e) {
      const nav = e.target.closest('[data-nav]');
      if (nav) { this.view.setMonth(this.view.getMonth() + +nav.dataset.nav); this.render(); return; }
      if (e.target.closest('[data-clear]')) { this.set(null, null); this.o.onChange(null, null); return; }
      const d = e.target.closest('[data-k]'); if (!d) return;
      const k = d.dataset.k; this.occ = VY.store.occupiedNights();
      const occNight = this.occ.has(k);
      if (this.ci && !this.co && k > this.ci) {
        this.mx = this.maxEnd();
        const min = VY.store.state.settings.minNights;
        if (k <= this.mx && D.diff(this.ci, k) >= min) { this.co = k; this.hover = null; this.msg = ''; this.render(); this.o.onChange(this.ci, this.co); return; }
        if (k <= this.mx) { this.msg = 'min'; this.render(); return; }
        if (occNight) { this.msg = 'blocked'; this.render(); return; }
      }
      if (k < D.today() || occNight || !d.classList.contains('can')) return;
      this.ci = k; this.co = null; this.msg = ''; this.render(); this.o.onChange(this.ci, null);
    }
    month(first) {
      const y = first.getFullYear(), m = first.getMonth(), days = new Date(y, m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7;
      const title = new Intl.DateTimeFormat(lang === 'sk' ? 'sk-SK' : 'en-GB', { month: 'long', year: 'numeric' }).format(first);
      const dows = [...Array(7)].map((_, i) => new Intl.DateTimeFormat(lang === 'sk' ? 'sk-SK' : 'en-GB', { weekday: 'short' }).format(new Date(2024, 0, 1 + i)).slice(0, 2));
      let h = `<div class="dp-m"><div class="dp-mt">${title}</div><div class="dp-g">${dows.map(d => `<div class="dp-dow">${d}</div>`).join('')}`;
      for (let i = 0; i < lead; i++) h += '<div></div>';
      const s = VY.store.state.settings;
      for (let d = 1; d <= days; d++) {
        const k = D.key(new Date(y, m, d)), r = this.state(k);
        if (k === D.today()) r.cls.push('today');
        if (r.can) r.cls.push('can');
        const dow = new Date(y, m, d).getDay();
        const price = this.o.prices && r.can && !(this.ci && !this.co && k > this.ci) ? `<em>${(dow === 5 || dow === 6) ? s.weekend : s.nightly}</em>` : '';
        h += `<button type="button" class="dp-d ${r.cls.join(' ')}" data-k="${k}" ${r.can ? '' : 'aria-disabled="true"'} aria-label="${VY.fdate(k, { weekday: 'long', day: 'numeric', month: 'long' })}">${d}${price}</button>`;
      }
      return h + '</div></div>';
    }
    render() {
      if (!VY.store.state.ready) { this.el.innerHTML = '<div class="dp-msg" style="padding:40px;text-align:center">…</div>'; return; }
      this.occ = VY.store.occupiedNights(); if (this.ci && !this.co) this.mx = this.maxEnd();
      const now = new Date(); const canPrev = this.view > new Date(now.getFullYear(), now.getMonth(), 1);
      let months = ''; for (let i = 0; i < this.o.months; i++) months += this.month(new Date(this.view.getFullYear(), this.view.getMonth() + i, 1));
      const min = VY.store.state.settings.minNights;
      let msg = !this.ci ? VY.t('dp.pickA') : !this.co ? VY.t('dp.pickD') + ' · ' + VY.t('dp.min', { n: min }) : VY.fdate(this.ci) + ' – ' + VY.fdate(this.co) + ' · ' + VY.nightsLabel(D.diff(this.ci, this.co));
      let err = '';
      if (this.msg === 'min') err = VY.t('dp.min', { n: min }); else if (this.msg === 'blocked') err = VY.t('dp.blocked');
      this.el.innerHTML = `<div class="dp-head"><button type="button" class="dp-nav" data-nav="-1" ${canPrev ? '' : 'disabled'} aria-label="Previous month"><i data-lucide="arrow-left"></i></button><button type="button" class="dp-nav" data-nav="1" aria-label="Next month"><i data-lucide="arrow-right"></i></button></div>
      <div class="dp-months" style="--m:${this.o.months}">${months}</div>
      <div class="dp-foot"><div class="dp-leg"><span><i class="l-free"></i>${VY.t('dp.free')}</span><span><i class="l-occ"></i>${VY.t('dp.occ')}</span><span><i class="l-sel"></i>${VY.t('dp.sel')}</span></div>
      <div style="display:flex;align-items:center;gap:12px"><span class="dp-msg ${err ? 'err' : ''}">${VY.esc(err || msg)}</span>${this.ci ? `<button type="button" class="btn ghost" data-clear style="min-height:38px;padding:0 14px">${VY.t('dp.clear')}</button>` : ''}</div></div>`;
      // Move the nav arrows beside the month titles
      const head = this.el.querySelector('.dp-head'); head.style.cssText = 'position:relative;height:0;margin:0';
      const [p, n] = head.children; p.style.cssText = 'position:absolute;left:0;top:-4px;z-index:2'; n.style.cssText = 'position:absolute;right:0;top:-4px;z-index:2';
      this.paint(); VY.icons();
    }
    paint() {
      const a = this.ci, b = this.co || (this.hover && this.hover > a && this.hover <= (this.mx || this.hover) ? this.hover : null);
      this.el.querySelectorAll('[data-k]').forEach(d => {
        const k = d.dataset.k;
        d.classList.toggle('s', k === a);
        d.classList.toggle('e', !!b && k === b);
        d.classList.toggle('rng', !!(a && b && k > a && k < b));
      });
    }
  }
  VY.DatePicker = DatePicker;

  /* ---------------- Guests ---------------- */
  VY.guests = (el, g, onChange) => {
    const max = () => VY.store.state.settings.maxGuests;
    const rows = [['adults', 1], ['children', 0], ['infants', 0]];
    function render() {
      const tot = g.adults + g.children;
      el.innerHTML = rows.map(([k, min]) => `<div class="gs"><div><b>${VY.t('bk.' + k)}</b><small>${VY.t('bk.' + k + 'S')}</small></div><div class="step"><button type="button" data-k="${k}" data-d="-1" ${g[k] <= min ? 'disabled' : ''} aria-label="-"><i data-lucide="minus"></i></button><output>${g[k]}</output><button type="button" data-k="${k}" data-d="1" ${(k !== 'infants' && tot >= max()) || (k === 'infants' && g.infants >= 2) ? 'disabled' : ''} aria-label="+"><i data-lucide="plus"></i></button></div></div>`).join('') + `<p class="note" style="margin:8px 0 0">${VY.t('bk.max', { n: max() })}</p>`;
      VY.icons();
    }
    el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; g[b.dataset.k] += +b.dataset.d; render(); onChange && onChange(g); });
    document.addEventListener('vy:lang', render);
    render();
    return { render };
  };

  /* ---------------- Booking bar (Arrival / Departure / Guests / Search) ---------------- */
  VY.bookingBar = (host, onSearch) => {
    const g = VY.draft;
    host.innerHTML = `<div class="bbar">
      <button type="button" class="bf" data-f="ci" aria-expanded="false"><small data-i18n="bk.arr">Arrival</small><b></b></button>
      <button type="button" class="bf" data-f="co" aria-expanded="false"><small data-i18n="bk.dep">Departure</small><b></b></button>
      <button type="button" class="bf g" data-f="g" aria-expanded="false"><small data-i18n="bk.guests">Guests</small><b></b></button>
      <button type="button" class="btn navy go" data-cursor="Search"><span class="roll roll-t" data-i18n="bk.search"><span data-t="Search">Search</span></span><i data-lucide="arrow-up-right"></i></button>
      <div class="pop cal"><div class="dpx"></div></div>
      <div class="pop guests"><div class="gx"></div><button type="button" class="btn navy" data-done style="width:100%;margin-top:12px" data-i18n="bk.done">Done</button></div>
    </div>`;
    const bar = host.querySelector('.bbar'), cal = bar.querySelector('.pop.cal'), gp = bar.querySelector('.pop.guests');
    const fields = { ci: bar.querySelector('[data-f=ci]'), co: bar.querySelector('[data-f=co]'), g: bar.querySelector('[data-f=g]') };
    const dp = new DatePicker(cal.querySelector('.dpx'), { ci: g.ci, co: g.co, onChange(ci, co) { g.ci = ci; g.co = co; VY.saveDraft(); paint(); if (co) setTimeout(() => close(), 250); } });
    VY.guests(gp.querySelector('.gx'), g, () => { VY.saveDraft(); paint(); });
    function paint() {
      const set = (b, v) => { b.textContent = v || VY.t('bk.add'); b.classList.toggle('empty', !v); };
      set(fields.ci.querySelector('b'), g.ci && VY.fdate(g.ci));
      set(fields.co.querySelector('b'), g.co && VY.fdate(g.co));
      fields.g.querySelector('b').textContent = VY.guestLabel(g);
      fields.ci.setAttribute('aria-expanded', cal.classList.contains('open') && !g.ci ? 'true' : 'false');
      fields.co.setAttribute('aria-expanded', cal.classList.contains('open') && !!g.ci ? 'true' : 'false');
      fields.g.setAttribute('aria-expanded', gp.classList.contains('open'));
    }
    function close() { cal.classList.remove('open'); gp.classList.remove('open'); paint(); }
    fields.ci.onclick = () => { const o = cal.classList.contains('open'); close(); if (!o || g.co) { if (g.co) { dp.set(null, null); g.ci = g.co = null; } cal.classList.add('open'); } paint(); };
    fields.co.onclick = () => { const o = cal.classList.contains('open'); close(); if (!o) cal.classList.add('open'); paint(); };
    fields.g.onclick = () => { const o = gp.classList.contains('open'); close(); if (!o) gp.classList.add('open'); paint(); };
    gp.querySelector('[data-done]').onclick = close;
    bar.querySelector('.go').onclick = () => { if (!g.ci || !g.co) { close(); cal.classList.add('open'); paint(); return; } close(); onSearch && onSearch(g); };
    document.addEventListener('click', e => { if (e.target.isConnected && !bar.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    document.addEventListener('vy:lang', paint);
    VY.store.subscribe(paint);
    paint(); VY.applyI18n(host); VY.icons();
    return { paint, dp };
  };
})();
