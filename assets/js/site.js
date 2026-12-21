/* Site chrome (header, fullscreen menu, footer, cursor, page curtain) + motion.
   Motion mirrors nueve.gr: GSAP + ScrollTrigger, Lenis smooth scroll, split-line
   reveals, rolling link text, mouse follower, velocity marquee. */
(function () {
  const VY = window.VY;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  VY.logo = (light) => {
    const c = light ? '#fff' : '#194163';
    return `<svg viewBox="742 97 3542 519" width="273" height="40" style="max-width:100%;height:auto" aria-hidden="true"><path fill="#f3b62b" d="M752.2,292.3L914.2,264.8L973,148.3L1047.2,296.6L1130,317.7L1130,312.3Q1130,307.8 1125.6,306.7L1053.8,288.4L973,127.2L907.8,256.2L756.7,281.9Q752.2,282.7 752.2,287.2ZM1001.9,107L1079.5,260.3L1211.4,293.3L1085.4,396.3L1089.3,470.5Q1089.5,475 1094,475L1099,475L1095.1,400.7L1232.1,288.7L1086,252.2L1014.6,111Q1012.6,107 1008.1,107ZM974.1,231.8Q969.6,231.8 967.6,235.7L935.6,296.7L761.2,326.9L860.1,422.4L829.9,574.5L835.1,574.5Q839.6,574.5 840.5,570.1L870.4,419.1L781.3,333.1L941.9,305.3L980.4,231.8ZM863,358.3Q862.1,362.7 865.3,365.8L909.1,407.9L874,579L998.9,521.4L1131.1,607.6L1131.3,600.9Q1131.4,596.4 1127.6,593.9L999.6,510.6L887,562.5L919.4,404.6L864.4,351.8ZM937.8,500.7L1003.6,470.7L1148.5,565.6L1140.1,422.4L1251,331.2Q1254.4,328.3 1253.8,323.9L1253,317.2L1130.4,418.1L1138,547.4L1004.4,459.8L941.8,488.4Q937.8,490.3 937.8,494.8Z"/><g fill="${c}"><path transform="translate(-420.2 -1829.1) scale(3.2)" d="M569.9,652L567.6,652.2L565.4,652.6L563.2,653.3L561.2,654.1L559.4,655.3L557.7,656.6L556.2,658.2L554.9,659.9L553.8,661.8L553,663.8L552.5,666L552.2,667.4L552.1,668.9L552,670.4L552.1,671.9L552.4,674.1L552.8,676.2L553.6,678.3L554.5,680.2L555.3,681.4L556.6,683.1L557.7,684.1L558.8,685.1L560.6,686.3L561.9,686.9L563.9,687.7L566.1,688.3L567.6,688.6L569.1,688.7L570.6,688.8L583,688.8L584.3,688.8L585.9,689.1L586.7,689.4L587.4,689.7L588.3,690.4L589,691.2L589.5,692.2L589.9,693.2L590.1,694.5L590.1,696L590,697.4L589.7,698.6L589.4,699.3L589,700.1L588.4,700.7L587.8,701.3L587,701.8L586.2,702.1L585.3,702.3L584.3,702.4L583,702.5L550.8,702.5L550.8,714L583.8,714L586.1,713.8L588.3,713.4L590.5,712.7L592.5,711.9L594.3,710.7L596,709.4L597.5,707.8L598.8,706.1L599.9,704.2L600.7,702.2L601.1,700.8L601.3,699.3L601.5,697.9L601.6,696.4L601.6,694.9L601.5,693.4L601.3,691.9L601.1,690.5L600.7,689.1L600.1,687.7L599.5,686.4L598.8,685.2L598,684L597.1,682.9L595.5,681.4L593.7,680.1L591.8,679.1L589.8,678.3L588.3,677.9L586.9,677.6L585.4,677.4L583.8,677.3L570.2,677.2L568.7,677.1L567.2,676.7L566.3,676.3L565.6,675.8L564.8,675L564.4,674.3L564,673.3L563.8,672.5L563.6,671.1L563.6,670L563.7,668.6L564,667.4L564.4,666.5L565,665.6L565.7,664.8L566.5,664.4L567.5,663.9L568.7,663.7L570.7,663.5L602.3,663.5L602.3,652ZM682.4,652L626.6,652L626.6,663.5L648.7,663.5L648.7,714L660.2,714L660.2,663.5L682.4,663.5ZM745.2,714L758.5,714L723.2,654L687.9,714L701.3,714L723.2,676.7ZM815.8,714L829.5,714L813.3,688.9L815.5,688L817.7,686.8L819.6,685.4L820.8,684.2L822.4,682.4L823.3,681L824.1,679.5L824.9,677.3L825.3,675.7L825.7,673.2L825.7,670.7L825.5,668.2L824.9,665.8L824.4,664.2L823.3,662L822.5,660.6L821.5,659.3L820.3,658.1L819.1,657L817.1,655.6L815.6,654.8L813.3,653.8L811.7,653.2L809.1,652.6L806.4,652.2L803.6,652L774.1,652L774.1,714L785.6,714L785.6,690.6L800.7,690.6ZM803.3,663.5L804.6,663.6L806.4,663.8L807.9,664.1L809.3,664.5L810.4,665L811.6,665.8L812.3,666.4L813,667.2L813.6,668.2L814,669.3L814.2,670.7L814.2,672.3L814,673.7L813.6,674.7L812.9,675.8L812.2,676.6L811.4,677.2L810.9,677.5L809.4,678.1L807.5,678.7L805.3,679L802.6,679.1L785.6,679.1L785.6,663.5ZM882.2,664.2L880.8,664.3L879.4,664.5L878,664.7L876.7,665.1L875.4,665.6L874.1,666.2L872.8,666.9L871.7,667.7L870.6,668.6L869.5,669.5L868.6,670.6L867.7,671.7L866.9,672.8L866.2,674.1L865.6,675.4L865.1,676.7L864.7,678L864.5,679.4L864.3,680.8L864.2,682.2L864.3,683.7L864.5,685.1L864.7,686.5L865.1,687.8L865.6,689.1L866.2,690.4L866.9,691.7L867.7,692.8L868.6,693.9L869.5,695L870.6,695.9L871.7,696.8L872.8,697.6L874.1,698.3L875.4,698.9L876.7,699.4L878,699.8L879.4,700L880.8,700.2L882.3,700.2L883.7,700.2L885.1,700L886.5,699.8L887.8,699.4L889.1,698.9L890.4,698.3L891.7,697.6L892.8,696.8L893.9,695.9L895,695L895.9,693.9L896.8,692.8L897.6,691.7L898.3,690.4L898.9,689.1L899.4,687.8L899.8,686.5L900,685.1L900.2,683.7L900.3,682.2L900.2,680.8L900,679.4L899.8,678L899.4,676.7L898.9,675.4L898.3,674.1L897.6,672.8L896.8,671.7L895.9,670.6L895,669.5L893.9,668.6L892.8,667.7L891.7,666.9L890.4,666.2L889.1,665.6L887.8,665.1L886.5,664.7L885.1,664.5L883.7,664.3ZM883.1,671L884.9,671.3L886.6,671.9L887.4,672.2L888.9,673.2L890.2,674.3L890.8,674.9L891.3,675.6L892.3,677.1L892.9,678.8L893.4,680.5L893.5,681.4L893.5,683.1L893.4,684L892.9,685.7L892.3,687.4L891.3,688.9L890.2,690.2L889.6,690.8L888.9,691.3L887.4,692.3L885.7,692.9L884,693.4L883.1,693.5L881.4,693.5L879.6,693.2L877.9,692.6L877.1,692.3L875.6,691.3L874.3,690.2L873.7,689.6L873.2,688.9L872.2,687.4L871.6,685.7L871.1,684L871,683.1L871,681.4L871.3,679.6L871.9,677.9L872.2,677.1L873.2,675.6L874.3,674.3L874.9,673.7L875.6,673.2L877.1,672.2L878.8,671.6L880.5,671.1L881.4,671ZM918,679.6L918,671L937.9,671L937.9,664.2L911.2,664.2L911.2,700.2L918,700.2L918,686.3L935,686.3L935,679.6ZM1041.3,652L1027.9,652L1004.9,690L981.9,652L968.4,652L1004.9,712.2ZM1079.7,675.6L1058.7,652L1043.3,652L1074,686.4L1074,714L1085.5,714L1085.5,686.4L1116.1,652L1100.7,652ZM1132.5,714L1158.6,714L1161.3,713.8L1162.6,713.7L1165.2,713.2L1167.6,712.6L1169.9,711.9L1172.2,710.9L1174.3,709.8L1176.3,708.5L1178.2,707L1179.9,705.4L1181.4,703.6L1182.8,701.7L1183.4,700.7L1184.5,698.7L1185.5,696.5L1185.9,695.4L1186.6,693L1187.1,690.6L1187.3,689.4L1187.6,686.9L1187.8,683L1187.6,679.1L1187.3,676.6L1187.1,675.4L1186.6,673L1185.9,670.6L1185.5,669.5L1184.5,667.3L1183.4,665.3L1182.8,664.3L1181.4,662.4L1179.9,660.6L1179,659.8L1177.2,658.2L1176.3,657.5L1174.3,656.2L1173.3,655.6L1171.1,654.6L1169.9,654.1L1167.6,653.4L1165.2,652.8L1162.6,652.3L1160,652.1L1157.3,652L1132.5,652ZM1157.2,663.5L1159.3,663.6L1162,663.9L1164.4,664.4L1166.6,665.2L1168.5,666.1L1170.1,667.2L1171.1,668.1L1172,669L1173.2,670.6L1173.9,671.7L1174.5,673L1175.2,675.1L1175.8,677.5L1176.2,680.1L1176.3,683L1176.2,685.9L1175.8,688.5L1175.5,690.1L1175,691.6L1174.5,693L1173.5,694.9L1172.4,696.5L1171.1,697.9L1169.6,699.2L1168.5,699.9L1166.6,700.8L1165.2,701.4L1163.7,701.8L1162,702.1L1159.3,702.4L1157.2,702.5L1144,702.5L1144,663.5ZM1255,714L1268.7,714L1252.6,688.9L1254.8,688L1256.9,686.8L1258.9,685.4L1260.1,684.2L1261.7,682.4L1262.6,681L1263.3,679.5L1264.2,677.3L1264.6,675.7L1264.9,673.2L1265,670.7L1264.7,668.2L1264.2,665.8L1263.7,664.2L1262.6,662L1261.7,660.6L1260.7,659.3L1259.6,658.1L1258.4,657L1256.3,655.6L1254.9,654.8L1252.6,653.8L1250.9,653.2L1248.4,652.6L1245.7,652.2L1242.8,652L1213.3,652L1213.3,714L1224.8,714L1224.8,690.6L1240,690.6ZM1242.6,663.5L1243.9,663.6L1245.6,663.8L1247.2,664.1L1248.5,664.5L1249.6,665L1250.9,665.8L1251.6,666.4L1252.3,667.2L1252.8,668.2L1253.2,669.3L1253.4,670.7L1253.4,672.3L1253.2,673.7L1252.9,674.7L1252.2,675.8L1251.4,676.6L1250.7,677.2L1250.1,677.5L1248.6,678.1L1246.8,678.7L1244.5,679L1241.8,679.1L1224.8,679.1L1224.8,663.5ZM1309,652L1297.5,652L1297.5,714L1309,714ZM1388.9,666.2L1387.4,663.5L1386.6,662.3L1385.7,661.1L1384.8,659.9L1383.3,658.3L1382.2,657.4L1381.1,656.5L1380,655.7L1378.8,655L1377.5,654.4L1376.3,653.8L1373.7,652.9L1371.1,652.4L1369.7,652.2L1367.7,652L1366.3,652L1363.7,652.1L1361,652.4L1359.8,652.6L1357.2,653.1L1354.8,653.8L1353.6,654.2L1351.4,655.2L1349.2,656.3L1348.1,656.9L1346.1,658.3L1344.2,659.8L1343.3,660.6L1341.6,662.4L1340.1,664.2L1339.4,665.2L1338.1,667.3L1337,669.4L1336.5,670.6L1335.6,672.9L1335,675.3L1334.5,677.8L1334.2,680.4L1334.1,681.7L1334.1,684.3L1334.3,686.9L1334.5,688.2L1335,690.7L1335.6,693.1L1336,694.3L1337,696.6L1338.1,698.7L1338.7,699.8L1340.1,701.8L1341.6,703.6L1343.3,705.4L1345.1,707L1346.1,707.7L1348.1,709.1L1350.2,710.3L1351.4,710.8L1353.6,711.8L1356,712.6L1357.2,712.9L1359.8,713.4L1362.3,713.8L1363.7,713.9L1366.3,714L1369,713.9L1371.7,713.5L1374.3,712.9L1375.6,712.4L1376.9,711.9L1378.2,711.3L1379.4,710.6L1380.5,709.9L1381.7,709.1L1382.8,708.1L1383.8,707.2L1384.8,706.1L1385.7,704.9L1386.6,703.7L1387.4,702.5L1388.9,699.8L1378.5,694.7L1377.8,696.1L1376.9,697.6L1376.1,698.5L1375.1,699.6L1374,700.4L1372.9,701.1L1371.6,701.6L1370.3,702.1L1368.8,702.3L1367.2,702.5L1365.4,702.5L1363.5,702.4L1361.7,702.1L1360.1,701.8L1358.5,701.3L1356.2,700.4L1354.8,699.7L1353.5,698.9L1352.3,698L1351.2,697L1350.2,696L1349.3,694.9L1348.5,693.7L1347.8,692.4L1347.1,691L1346.6,689.6L1346.2,688.1L1345.9,686.5L1345.7,684.8L1345.6,683L1345.7,681.2L1345.9,679.5L1346.4,677.2L1347.1,675L1348.1,673L1348.9,671.7L1349.8,670.6L1350.7,669.5L1351.8,668.5L1353.5,667.1L1354.8,666.3L1356.2,665.6L1358.5,664.7L1360.1,664.2L1361.7,663.9L1363.5,663.6L1365.4,663.5L1366.8,663.5L1368.4,663.6L1369.9,663.9L1371.3,664.2L1372.3,664.6L1373.5,665.2L1374.6,666L1375.4,666.7L1376.4,667.8L1377.1,668.8L1377.8,669.9L1378.5,671.3ZM1454.8,714L1468.1,714L1432.8,654L1397.5,714L1410.9,714L1432.8,676.7Z"/></g></svg>`;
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
        <div class="lang" role="group" aria-label="Language"><button type="button" data-l="sk">SK</button><button type="button" data-l="en">EN</button></div>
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
