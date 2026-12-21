/* Site chrome (header, fullscreen menu, footer, cursor, page curtain) + motion.
   Motion mirrors nueve.gr: GSAP + ScrollTrigger, Lenis smooth scroll, split-line
   reveals, rolling link text, mouse follower, velocity marquee. */
(function () {
  const VY = window.VY;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  VY.logo = (light) => {
    const c = light ? '#fff' : '#194163';
    return `<svg viewBox="20 10 3281 520" width="252" height="40" style="max-width:100%;height:auto" aria-hidden="true"><path d="M30,203 L190,176 L257,42 L335,203 L412,228 M290,20 L368,170 L515,203 L382,312 L380,395 M255,148 L220,218 L45,245 L145,335 L118,497 M145,275 L198,322 L160,497 L282,435 L418,520 M222,418 L285,385 L433,483 L423,340 L530,245" fill="none" stroke="#f3b62b" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><g fill="none" stroke="${c}" stroke-width="15"><path transform="translate(620.0 160.0) scale(2.0000)" d="M73,23 C66,12 54,7.5 40,7.5 C21,7.5 8,16 8,30 C8,45 23,49 40,52 C58,55 71,61 71,74 C71,87 58,92.5 39,92.5 C24,92.5 12,87 5,76"/><path transform="translate(836.0 160.0) scale(2.0000)" d="M0,7.5 H82 M41,7.5 V100"/><path transform="translate(1060.0 160.0) scale(2.0000)" d="M0,100 L46,14 L92,100"/><path transform="translate(1304.0 160.0) scale(2.0000)" d="M7.5,100 V7.5 H46 C64,7.5 74,19 74,33 C74,47 64,58 46,58 H7.5 M44,58 L76,100"/><path transform="translate(1550.0 246.0) scale(1.1000)" d="M50,7.5 A42.5,42.5 0 1 1 49.9,7.5 Z"/><path transform="translate(1690.0 246.0) scale(1.1000)" d="M7.5,100 V7.5 H68 M7.5,52 H60"/><path transform="translate(1854.8 160.0) scale(2.0000)" d="M0,0 L45,86 L90,0"/><path transform="translate(2094.8 160.0) scale(2.0000)" d="M0,0 L43,52 L86,0 M43,52 V100"/><path transform="translate(2326.8 160.0) scale(2.0000)" d="M7.5,7.5 V92.5 H40 C68,92.5 81,73 81,50 C81,27 68,7.5 40,7.5 Z"/><path transform="translate(2562.8 160.0) scale(2.0000)" d="M7.5,100 V7.5 H46 C64,7.5 74,19 74,33 C74,47 64,58 46,58 H7.5 M44,58 L76,100"/><path transform="translate(2778.8 160.0) scale(2.0000)" d="M7.5,0 V100"/><path transform="translate(2868.8 160.0) scale(2.0000)" d="M82,24 C74,13 62,7.5 50,7.5 C25,7.5 7.5,26 7.5,50 C7.5,74 25,92.5 50,92.5 C62,92.5 74,87 82,76"/><path transform="translate(3096.8 160.0) scale(2.0000)" d="M0,100 L46,14 L92,100"/></g></svg>`;
  };
  VY.devLogo = (light) => {
    const c = light ? '#fff' : '#194163';
    return `<svg viewBox="0 0 196 44" height="40" aria-hidden="true"><g fill="none" stroke="#f3b62b" stroke-width="1.6" stroke-linejoin="round"><path d="M20.0,3.0 L24.5,14.9 L37.1,15.4 L27.2,23.3 L30.6,35.6 L20.0,28.6 L9.4,35.6 L12.8,23.3 L2.9,15.4 L15.5,14.9Z"/><path d="M21.0,6.5 L23.9,16.3 L34.1,17.5 L25.7,23.3 L27.7,33.3 L19.6,27.1 L10.7,32.1 L14.1,22.5 L6.6,15.6 L16.8,15.8Z" opacity=".7"/></g><text x="46" y="19" fill="${c}" font-family="Figtree,sans-serif" font-weight="300" font-size="15" letter-spacing=".5">NOVÝ</text><text x="46" y="36" fill="${c}" font-family="Figtree,sans-serif" font-weight="800" font-size="15" letter-spacing=".2">HVIEZDOSLAVOV</text></svg>`;
  };
  const star = (cls) => `<svg class="${cls || 'star'}" viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="#f3b62b" stroke-width="1.4"><path d="M20.0,3.0 L24.5,14.9 L37.1,15.4 L27.2,23.3 L30.6,35.6 L20.0,28.6 L9.4,35.6 L12.8,23.3 L2.9,15.4 L15.5,14.9Z"/><path d="M21.0,6.5 L23.9,16.3 L34.1,17.5 L25.7,23.3 L27.7,33.3 L19.6,27.1 L10.7,32.1 L14.1,22.5 L6.6,15.6 L16.8,15.8Z" opacity=".7"/></g></svg>`;
  VY.star = star;

  function chrome(page) {
    const P = VY.property;
    const link = (href, key, cur) => `<a href="${href}" ${cur ? 'aria-current="page"' : ''}>${VY.roll(VY.t(key), key)}</a>`;
    const hdr = `<header class="hdr" id="hdr">
      <a class="logo" href="index.html" aria-label="Home">${VY.logo()}</a>
      <div class="hdr-r">
        <a class="btn gold bk" href="book.html" data-cursor="Book"><i data-lucide="calendar-days"></i><span class="t">${VY.roll(VY.t('nav.book'), 'nav.book')}</span></a>
        <div class="lang" role="group" aria-label="Language"><button type="button" data-l="en">EN</button><button type="button" data-l="sk">SK</button></div>
        <button type="button" class="burger" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i><i></i></button>
      </div></header>
      <div class="menu" id="menu" aria-hidden="true">
        <nav>${[['index.html', 'nav.home', '01'], ['experience.html', 'nav.exp', '02'], ['contact.html', 'nav.contact', '03']].map(([h, k, n]) => `<a href="${h}" ${page === h ? 'aria-current="page"' : ''}><small>${n}</small>${VY.roll(VY.t(k), k)}</a>`).join('')}</nav>
        <aside>${star('star')}<dl><dt data-i18n="menu.mail">Mail</dt><dd>${P.contact.email}</dd><dt data-i18n="menu.phone">Phone</dt><dd>${P.contact.phone}</dd><dt data-i18n="menu.addr">Address</dt><dd data-i18n="menu.addrv"></dd></dl>
        <a class="btn gold" href="book.html" style="align-self:flex-start"><i data-lucide="calendar-days"></i>${VY.roll(VY.t('nav.book'), 'nav.book')}</a></aside>
        <div class="copy" data-i18n="f.rights"></div>
      </div>
      <div class="cur hidden" id="cur"><span></span></div>
      <div class="curtain" id="curtain">${star('')}</div>`;
    document.body.insertAdjacentHTML('afterbegin', hdr);
    const ftr = document.querySelector('footer[data-ftr]');
    if (ftr) {
      ftr.className = 'ftr';
      ftr.innerHTML = `<div class="wrap"><div class="ftr-g">
        <dl><dt data-i18n="menu.mail">Mail</dt><dd><a href="mailto:${P.contact.email}">${P.contact.email}</a></dd><dt data-i18n="menu.phone">Phone</dt><dd>${P.contact.phone}</dd><dt data-i18n="menu.addr">Address</dt><dd data-i18n="menu.addrv"></dd></dl>
        <dl><dt data-i18n="f.res">Apartment</dt><dd class="pills"><a href="index.html">Star of Vydrica</a><a href="book.html" data-i18n="nav.book">Book now</a></dd></dl>
        <dl><dt data-i18n="f.links">Links</dt><dd><a href="experience.html" data-i18n="nav.exp"></a></dd><dd><a href="contact.html" data-i18n="nav.contact"></a></dd><dd><a href="#" data-i18n="f.privacy"></a></dd><dd><a href="admin/index.html" data-i18n="f.admin"></a></dd></dl>
        <dl><dt>Developer</dt><dd>${VY.devLogo(true)}</dd><dd class="note" style="color:rgba(255,255,255,.55)" data-i18n="f.dev"></dd></dl>
      </div></div>
      <div class="mq" aria-hidden="true"><div class="mq-in" style="display:flex">${'<span>star of</span>' + star('star') + '<span class="o">vydrica</span>' + star('star')}</div></div>
      <div class="wrap"><div class="ftr-b"><span data-i18n="f.rights"></span><span>Star of Vydrica · Bratislava</span></div></div>`;
    }
  }

  function header() {
    const hdr = document.getElementById('hdr'), menu = document.getElementById('menu'), burger = hdr.querySelector('.burger');
    document.querySelectorAll('.lang button').forEach(b => b.onclick = () => VY.setLang(b.dataset.l));
    const syncLang = () => document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === VY.lang()));
    document.addEventListener('vy:lang', syncLang); syncLang();
    let last = 0;
    const onScroll = y => { hdr.classList.toggle('scrolled', y > 40); if (!document.body.classList.contains('menu-open')) hdr.classList.toggle('hide', y > 300 && y > last); last = y; };
    VY.onScroll = onScroll; addEventListener('scroll', () => onScroll(scrollY), { passive: true });
    let open = false;
    burger.onclick = () => {
      open = !open; burger.setAttribute('aria-expanded', open); menu.setAttribute('aria-hidden', !open);
      document.body.classList.toggle('menu-open', open);
      if (VY.lenis) open ? VY.lenis.stop() : VY.lenis.start();
      if (!window.gsap || reduce) { menu.style.visibility = open ? 'visible' : 'hidden'; menu.style.clipPath = open ? 'none' : ''; return; }
      const r = burger.getBoundingClientRect(), at = `${r.left + r.width / 2}px ${r.top + r.height / 2}px`;
      if (open) {
        gsap.set(menu, { visibility: 'visible' });
        gsap.fromTo(menu, { clipPath: `circle(0px at ${at})` }, { clipPath: `circle(150% at ${at})`, duration: 1, ease: 'expo.inOut' });
        gsap.fromTo(menu.querySelectorAll('nav a .roll>span, nav a small'), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: 'expo.out', stagger: .06, delay: .35, clearProps: 'transform' });
        gsap.fromTo(menu.querySelectorAll('aside>*'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .8, stagger: .08, delay: .5, ease: 'power3.out' });
      } else gsap.to(menu, { clipPath: `circle(0px at ${at})`, duration: .8, ease: 'expo.inOut', onComplete: () => gsap.set(menu, { visibility: 'hidden' }) });
    };
  }

  function cursor() {
    const c = document.getElementById('cur'); if (!c || matchMedia('(pointer:coarse)').matches) return;
    const lab = c.firstElementChild; let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; c.classList.remove('hidden'); }, { passive: true });
    document.addEventListener('pointerleave', () => c.classList.add('hidden'));
    document.addEventListener('pointerover', e => { const t = e.target.closest('[data-cursor]'); c.classList.toggle('big', !!t); if (t) lab.textContent = t.dataset.cursorT ? VY.t(t.dataset.cursorT) : t.dataset.cursor; const a = e.target.closest('a,button'); if (a && !t) c.style.transform += ''; });
    (function loop() { cx += (x - cx) * .18; cy += (y - cy) * .18; c.style.transform = `translate3d(${cx}px,${cy}px,0)`; requestAnimationFrame(loop); })();
  }

  function curtain() {
    const cu = document.getElementById('curtain');
    requestAnimationFrame(() => cu.classList.add('out'));
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      const h = a.getAttribute('href'); if (!h || h.startsWith('#') || /^(https?:|mailto:|tel:)/.test(h) || a.target) return;
      e.preventDefault(); cu.classList.remove('out'); cu.classList.add('in'); void cu.offsetWidth; cu.classList.remove('in'); cu.classList.add('cover');
      setTimeout(() => { location.href = h; }, reduce ? 0 : 650);
    });
    addEventListener('pageshow', e => { if (e.persisted) { cu.classList.remove('cover'); cu.classList.add('out'); } });
  }

  /* Split text into lines-ish (words) for reveal */
  function split(el, mode) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const walk = n => {
      [...n.childNodes].forEach(c => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(p => {
            if (!p) return; if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            const w = document.createElement('span'); w.className = 'w';
            if (mode === 'chars') { const i = document.createElement('span'); [...p].forEach(ch => { const s = document.createElement('span'); s.textContent = ch; s.style.display = 'inline-block'; i.appendChild(s); }); w.appendChild(i); }
            else { const i = document.createElement('span'); i.textContent = p; w.appendChild(i); }
            frag.appendChild(w);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1 && !c.classList.contains('w')) walk(c);
      });
    };
    walk(el);
  }

  function motion() {
    if (reduce || !window.gsap) { document.querySelectorAll('[data-reveal],[data-split]').forEach(e => e.style.opacity = 1); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis) {
      const lenis = VY.lenis = new Lenis({ lerp: .09, smoothWheel: true });
      lenis.on('scroll', e => { ScrollTrigger.update(); VY.onScroll && VY.onScroll(e.scroll); VY.velocity = e.velocity; });
      gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    }
    document.querySelectorAll('[data-split]').forEach(el => {
      const chars = el.dataset.split === 'chars'; split(el, chars ? 'chars' : 'words');
      const targets = chars ? el.querySelectorAll('.w>span>span') : el.querySelectorAll('.w>span');
      const hero = el.hasAttribute('data-now');
      gsap.fromTo(targets, { yPercent: 115, rotate: chars ? 6 : 3 }, { yPercent: 0, rotate: 0, duration: chars ? 1.3 : 1.1, ease: 'expo.out', stagger: chars ? .035 : .025, delay: hero ? .45 : 0, scrollTrigger: hero ? null : { trigger: el, start: 'top 88%' } });
    });
    document.querySelectorAll('[data-reveal]').forEach(el => gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: +(el.dataset.reveal || 0), scrollTrigger: el.hasAttribute('data-now') ? null : { trigger: el, start: 'top 90%' } }));
    document.querySelectorAll('[data-stagger]').forEach(el => gsap.fromTo(el.children, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: .9, ease: 'power3.out', stagger: .07, scrollTrigger: { trigger: el, start: 'top 88%' } }));
    document.querySelectorAll('[data-clip]').forEach(el => {
      gsap.fromTo(el, { clipPath: 'inset(18% 8% 0% 8% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
      const img = el.querySelector('img'); if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
    });
    document.querySelectorAll('[data-parallax]').forEach(el => gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    document.querySelectorAll('[data-count]').forEach(el => { const to = +el.dataset.count, o = { v: 0 }; gsap.to(o, { v: to, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%' }, onUpdate: () => el.textContent = Math.round(o.v) }); });
    // Footer marquee – speeds up and flips with scroll velocity
    const mq = document.querySelector('.mq-in');
    if (mq) {
      mq.innerHTML += mq.innerHTML;
      let x = 0, dir = -1;
      gsap.ticker.add(() => { const v = VY.velocity || 0; if (v > .5) dir = -1; else if (v < -.5) dir = 1; x += dir * (1.1 + Math.min(Math.abs(v) * .4, 14)); const w = mq.scrollWidth / 2; if (x <= -w) x += w; if (x > 0) x -= w; mq.style.transform = `translate3d(${x}px,0,0)`; });
    }
    VY.gsapPage && VY.gsapPage();
    addEventListener('load', () => ScrollTrigger.refresh());
  }

  VY.site = {
    init(page) {
      document.documentElement.lang = VY.lang();
      chrome(page); header(); cursor(); curtain();
      VY.applyI18n(); VY.icons();
      VY.store.init();
      motion();
    }
  };
})();
