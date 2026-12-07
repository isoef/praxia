/* Praxia — app: router, i18n, theme, GSAP / ScrollTrigger animations */
(() => {
'use strict';
const D = window.CONTENT, LG = window.LOGO;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const hasG = !!(window.gsap && window.ScrollTrigger);
if (hasG) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(hover: none)').matches;
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
const ROUTES = ['home', 'solutions', 'design', 'training', 'products', 'about', 'need', 'contact'];
const TRACK_ROUTES = ['solutions', 'design', 'training'];
const state = { lang: store.get('px-lang') === 'en' ? 'en' : 'ar', theme: store.get('px-theme') === 'light' ? 'light' : 'dark', route: null, need: { i: null, sel: new Set(), step: 0 }, pref: null, ctx: null, ac: null, busy: false, bg: null };
const T = () => D[state.lang];
if (hasG) document.documentElement.classList.add('gsap-on');

/* ---------- icons ---------- */
const IC = {
  server: '<rect x="3" y="4" width="18" height="6.5" rx="2"/><rect x="3" y="13.5" width="18" height="6.5" rx="2"/><path d="M7 7.25h.01M7 16.75h.01"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
  flow: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H14a3 3 0 0 1 0 6h-4a3 3 0 0 0 0 6h5.5"/>',
  chart: '<path d="M4 20h16M7 20v-7M12 20V6M17 20v-10"/>',
  cube: '<path d="M12 3 4 7.5v9L12 21l8-4.5v-9Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
  doc: '<path d="M6 3h9l4 4v14H6Z"/><path d="M9 11h7M9 15h7M9 7h3"/>',
  layout: '<rect x="3" y="3.5" width="18" height="17" rx="3"/><path d="M3 9h18M9 9v11.5"/>',
  play: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="m10 8.5 5 3.5-5 3.5Z"/>',
  mega: '<path d="M4 10v4h3l8 4V6L7 10Z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
  camera: '<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.5"/>',
  cap: '<path d="M2 9.5 12 5l10 4.5L12 14Z"/><path d="M6 11.7v4.3c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-4.3"/><path d="M22 9.5V15"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  stairs: '<path d="M4 20h5v-5h5v-5h6"/>',
  book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3Z"/><path d="M9 9h6M9 13h6"/>',
  screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  gauge: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="m12 17 4-5"/>',
  bot: '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  call: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>'
};
const ic = (k, c = 'i') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const icoBox = (k, r) => `<div class="ico${r ? ' r' : ''}">${ic(k, '')}</div>`;

/* ---------- logo (traced from the official brand file, unchanged) ---------- */
const LOGO_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="lg-mark" viewBox="${LG.mark}"><path style="fill:var(--logo-p)" d="${LG.P}"/><path fill="#B25640" d="${LG.S}"/><circle fill="#B25640" cx="${LG.dot[0]}" cy="${LG.dot[1]}" r="${LG.dot[2]}"/></symbol>
<symbol id="lg-word" viewBox="${LG.word}"><path style="fill:var(--logo-p)" d="${LG.W}"/></symbol></defs></svg>`;
const markSVG = (c = 'mk') => `<svg class="${c}" viewBox="0 0 753 732" role="img" aria-label="Praxia"><use href="#lg-mark"/></svg>`;
const wordSVG = (c = 'wm') => `<svg class="${c}" viewBox="0 0 682 89" aria-hidden="true"><use href="#lg-word"/></svg>`;

/* ---------- html helpers ---------- */
const words = (txt, hl = 0) => {
  const w = txt.split(' ');
  const mk = x => `<span class="line-wrap"><span>${x}</span></span>`;
  if (!hl) return w.map(mk).join(' ');
  return w.slice(0, -hl).map(mk).join(' ') + ' <span class="hl">' + w.slice(-hl).map(mk).join(' ') + '</span>';
};
const arrows = ic('arrow', '') + ic('arrow', '');
const btn = o => {
  const t = o.href ? 'a' : 'button';
  return `<${t} class="btn ${o.cls || ''}" ${o.href ? `href="${o.href}"` : 'type="button"'} ${o.attrs || ''}><span class="lbl"><span>${o.label}</span><span aria-hidden="true">${o.label}</span></span>${o.noicon ? '' : `<span class="arrow">${arrows}</span>`}</${t}>`;
};
const trackName = i => T().tracks[i].name;

/* ---------- chrome: nav, sheet, footer ---------- */
const langSeg = () => { const to = state.lang === 'ar' ? 'en' : 'ar'; return `<button type="button" class="tswitch lswitch" data-lang="${to}" lang="${to}" aria-label="${T().ui.lang}: ${to === 'en' ? 'English' : 'العربية'}">${to === 'en' ? 'EN' : 'ع'}</button>`; };
const themeSw = () => `<button type="button" class="tswitch" role="switch" aria-checked="${state.theme === 'dark'}" aria-label="${state.theme === 'dark' ? T().ui.toLight : T().ui.toDark}" data-theme-toggle><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M10 3a7 7 0 0 0 0 14Z" fill="currentColor"/></svg></button>`;

function renderChrome() {
  const t = T(), n = t.nav;
  const dd = t.tracks.map((k, i) => `<a href="#${k.id}" data-route="${k.id}">${icoBox(k.icon, i === 1)}<span><b>${k.name}</b><small>${k.short}</small></span></a>`).join('');
  $('#nav').innerHTML = `<div class="nav-in">
    <a class="brand" href="#home" data-route="home" aria-label="${t.meta.brand}">${markSVG('mk')}${wordSVG('wm')}</a>
    <ul class="menu">
      <li class="has-dd"><button type="button" class="nl" data-nl="tracks" aria-haspopup="true">${n.tracks}${ic('chev', 'chev')}</button><div class="dd">${dd}</div></li>
      <li><a class="nl" href="#products" data-route="products" data-nl="products">${n.products}</a></li>
      <li><a class="nl" href="#need" data-route="need" data-nl="need">${n.need}</a></li>
      <li><a class="nl" href="#about" data-route="about" data-nl="about">${n.about}</a></li>
      <li><a class="nl" href="#contact" data-route="contact" data-nl="contact">${n.contact}</a></li>
    </ul>
    <div class="tools">${langSeg()}${themeSw()}${btn({ href: '#contact', label: n.cta, cls: 'sm', attrs: 'data-route="contact"' })}
      <button type="button" class="burger" aria-label="${n.menu}" aria-expanded="false" aria-controls="sheet"><i></i><i></i><i></i></button></div>
  </div>`;
  $('#sheet').innerHTML = `${['home'].map(() => `<a class="big" href="#home" data-route="home">${n.home}<small>01</small></a>`).join('')}
    <div class="sub">${t.tracks.map(k => `<a href="#${k.id}" data-route="${k.id}">${ic(k.icon)}${k.name}</a>`).join('')}</div>
    <a class="big" href="#products" data-route="products">${n.products}<small>02</small></a>
    <a class="big" href="#need" data-route="need">${n.need}<small>03</small></a>
    <a class="big" href="#about" data-route="about">${n.about}<small>04</small></a>
    <a class="big" href="#contact" data-route="contact">${n.contact}<small>05</small></a>
    <div class="tools">${langSeg()}${themeSw()}</div>`;
  const f = t.footer;
  $('#footer').innerHTML = `<div class="wrap"><div class="cols">
    <div><a class="brand" href="#home" data-route="home">${markSVG('mk')}${wordSVG('wm')}</a><p>${f.about}</p></div>
    <div><h4>${f.tracks}</h4><ul>${t.tracks.map(k => `<li><a href="#${k.id}" data-route="${k.id}">${k.name}</a></li>`).join('')}<li><a href="#products" data-route="products">${n.products}</a></li></ul></div>
    <div><h4>${f.company}</h4><ul><li><a href="#need" data-route="need">${n.need}</a></li><li><a href="#about" data-route="about">${n.about}</a></li><li><a href="#contact" data-route="contact">${n.contact}</a></li></ul></div>
    <div><h4>${f.contact}</h4><ul><li><a class="ltr" href="mailto:info@praxia.sa">info@praxia.sa</a></li><li><a class="ltr" href="tel:0502007838">0502007838</a></li><li><a class="ltr" href="https://praxia.sa">praxia.sa</a></li><li>${t.contact.addrV}</li></ul></div>
  </div><div class="bottom"><span>${f.rights}</span><span>${f.slogan}</span></div></div>`;
  placeThumbs(); markActive();
}
function placeThumbs(animate = false) {
  $$('[data-seg]').forEach(seg => {
    const on = $('button[aria-pressed="true"]', seg), th = $('.thumb', seg);
    if (!on || !th || !on.offsetWidth) return;
    if (!animate) th.style.transition = 'none';
    th.style.left = on.offsetLeft + 'px'; th.style.width = on.offsetWidth + 'px';
    if (!animate) { th.offsetWidth; th.style.transition = ''; }
  });
}
function markActive() {
  $$('#nav .nl').forEach(a => a.classList.remove('active'));
  const r = state.route;
  const key = TRACK_ROUTES.includes(r) ? 'tracks' : r;
  $$(`#nav [data-nl="${key}"]`).forEach(a => a.classList.add('active'));
}

/* ---------- theme / language ---------- */
function applyTheme(t, anim) {
  state.theme = t; store.set('px-theme', t);
  if (anim) { document.documentElement.classList.add('switching'); setTimeout(() => document.documentElement.classList.remove('switching'), 700); }
  document.documentElement.dataset.theme = t;
  $$('[data-theme-toggle]').forEach(b => { b.setAttribute('aria-checked', String(t === 'dark')); b.setAttribute('aria-label', t === 'dark' ? T().ui.toLight : T().ui.toDark); });
  if (state.bg) state.bg.recolor();
}
function applyLangAttrs() {
  const m = T().meta;
  document.documentElement.lang = m.lang; document.documentElement.dir = m.dir;
}
function switchLang(l) {
  if (l === state.lang) return;
  state.lang = l; store.set('px-lang', l); applyLangAttrs(); renderChrome();
  closeSheet();
  mount(state.route, { silent: true, keepScroll: true });
}

/* ---------- mobile sheet & nav behaviour ---------- */
function closeSheet() { $('#sheet').classList.remove('open'); const b = $('.burger'); if (b) b.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
function toggleSheet() {
  const open = !$('#sheet').classList.contains('open');
  $('#sheet').classList.toggle('open', open); $('.burger').setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}
let lastY = 0;
addEventListener('scroll', () => {
  const y = scrollY, nav = $('#nav');
  const h = document.documentElement.scrollHeight - innerHeight;
  const pr = $('.progress i'); if (pr) pr.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
  if (!$('#sheet').classList.contains('open')) nav.classList.toggle('hide', y > 240 && y > lastY + 4 ? true : (y < lastY - 4 ? false : nav.classList.contains('hide')));
  lastY = y;
}, { passive: true });

/* ---------- global interaction (delegated) ---------- */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a) {
    const r = a.getAttribute('href').slice(1);
    if (ROUTES.includes(r)) {
      e.preventDefault(); closeSheet();
      if (a.dataset.pref !== undefined) state.pref = a.dataset.pref;
      if (r === state.route) window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      else location.hash = r === 'home' ? 'home' : r;
    }
  }
  const lb = e.target.closest('[data-lang]'); if (lb) { switchLang(lb.dataset.lang); }
  if (e.target.closest('[data-theme-toggle]')) applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
  if (e.target.closest('.burger')) toggleSheet();
  const pr = e.target.closest('[data-pref]'); if (pr && pr.tagName === 'BUTTON') { state.pref = pr.dataset.pref; location.hash = 'contact'; }
  const sc = e.target.closest('[data-scroll]'); if (sc) { const el = $(sc.dataset.scroll); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
  const bt = e.target.closest('.btn');
  if (bt && !reduce) { const r = bt.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2, sp = document.createElement('span'); sp.className = 'ripple'; sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`; bt.appendChild(sp); setTimeout(() => sp.remove(), 750); }
});
document.addEventListener('pointermove', e => {
  const sp = e.target.closest('.spot,.tk');
  if (sp) { const r = sp.getBoundingClientRect(); sp.style.setProperty('--mx', (e.clientX - r.left) + 'px'); sp.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
  if (!hasG || coarse || reduce) return;
  const tl = e.target.closest('.tilt');
  if (tl) { const r = tl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; gsap.to(tl, { rotationY: x * 9, rotationX: -y * 9, transformPerspective: 900, duration: .5, ease: 'power2.out', overwrite: 'auto' }); }
  const mg = e.target.closest('.btn');
  if (mg) { const r = mg.getBoundingClientRect(); gsap.to(mg, { x: (e.clientX - r.left - r.width / 2) * .18, y: (e.clientY - r.top - r.height / 2) * .3, duration: .35, ease: 'power3.out', overwrite: 'auto' }); }
});
document.addEventListener('pointerout', e => {
  if (!hasG) return;
  const tl = e.target.closest && e.target.closest('.tilt');
  if (tl && !tl.contains(e.relatedTarget)) gsap.to(tl, { rotationX: 0, rotationY: 0, duration: .8, ease: 'elastic.out(1,.6)', overwrite: 'auto' });
  const mg = e.target.closest && e.target.closest('.btn');
  if (mg && !mg.contains(e.relatedTarget)) gsap.to(mg, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.5)', overwrite: 'auto' });
});
addEventListener('resize', () => placeThumbs());

/* ======================================================
   PAGE TEMPLATES
   ====================================================== */
const ctaBand = (title, sub, pref) => `<section class="section"><div class="wrap"><div class="cta rv">
  <div class="rings"><i></i><i></i><i></i></div>
  <h2 class="h2">${title}</h2><p>${sub}</p>
  ${btn({ href: '#contact', label: T().ui.startProject, attrs: `data-route="contact" ${pref != null ? `data-pref="${pref}"` : ''}` })}<a class="cta-alt" href="#need" data-route="need">${T().needPg.ctaAlt}</a></div></div></section>`;

const productCard = (p, i, compact) => {
  const t = T();
  return `<article class="card spot tilt pc rv" data-track="${p.track}"><span class="no">0${i + 1}</span>
    <div class="top">${icoBox(p.icon, i % 2)}<span class="pill">${t.ui.customizable}</span></div>
    <h3>${p.name}</h3><p>${p.desc}</p>
    ${compact ? '' : `<ul>${p.gets.map(g => `<li>${ic('check', '')}${g}</li>`).join('')}</ul>`}
    <div class="foot">${compact ? `<span class="pill">${trackName(p.track)}</span>` : `<span class="who">${t.ui.forWhom}: ${p.who}</span>`}
    ${btn({ label: t.ui.askQuote, cls: 'sm ghost', attrs: `data-pref="${p.track}"` })}</div></article>`;
};

/* ---- HOME ---- */
function pageHome() {
  const t = T(), h = t.home;
  const nodes = [[400, 160], [608, 520], [192, 520]];
  const stageSvg = `<svg viewBox="0 0 800 800" aria-hidden="false" role="img" aria-label="${t.meta.brand}">
    <circle class="glow" cx="400" cy="400" r="110"/>
    <g class="rings"><circle class="ring" cx="400" cy="400" r="120"/><circle class="ring" cx="400" cy="400" r="200"/><circle class="ring" cx="400" cy="400" r="290"/><circle class="ring" cx="400" cy="400" r="370"/><circle class="ring dash" id="dashRing" cx="400" cy="400" r="240"/></g>
    <g id="conns">${nodes.map(([x, y]) => `<line class="conn" x1="400" y1="400" x2="${x}" y2="${y}"/>`).join('')}</g>
    <g id="lgroot"><g transform="translate(400 400) scale(.42) translate(-511.5 -520.5)">
      <g id="lgP"><path class="p-part" d="${LG.P}"/></g><g id="lgS"><path class="r-part" d="${LG.S}"/></g><g id="lgD"><circle class="r-part" cx="${LG.dot[0]}" cy="${LG.dot[1]}" r="${LG.dot[2]}"/></g></g></g>
    <g id="nodes">${nodes.map(([x, y], i) => `<g class="nd" data-i="${i}" data-x="${x}" data-y="${y}" tabindex="0" role="link" aria-label="${t.tracks[i].name}"><circle class="ph" r="52"/><circle class="bg" r="40"/>
      <g class="ic" transform="translate(-14 -14) scale(1.17)">${IC[t.tracks[i].icon]}</g><text y="84">${t.tracks[i].name}</text></g>`).join('')}</g></svg>`;
  const caps = t.tracks.map((k, i) => `<div class="cap c${i + 1}"><div class="cap-t">${icoBox(k.icon, i === 1)}<span class="n">${k.no} / 03</span></div>
      <h2 class="h1" style="font-size:clamp(30px,4.2vw,56px)">${k.name}</h2><p class="lead">${k.lead}</p>
      <div class="cta-row">${btn({ href: '#' + k.id, label: t.ui.explore, attrs: `data-route="${k.id}"` })}</div></div>`).join('');
  return `
<section class="seq" id="seq">
  <canvas id="bg" aria-hidden="true"></canvas>
  <div class="wrap g">
    <div class="caps">
      <div class="cap c0">
        <span class="roller"><span>${h.rollerPre}</span><span class="rw"><span class="rwin">${[...h.roller, h.roller[0]].map(x => `<b>${x}</b>`).join('')}</span></span><i class="dot"></i></span>
        <h1 class="h1" id="h1">${words(h.h1, 2)}</h1>
        <p class="lead" id="hsub">${h.sub}</p>
        <div class="cta-row" id="hcta">${btn({ href: '#contact', label: t.ui.startProject, attrs: 'data-route="contact"' })}${btn({ label: t.ui.allTracks, cls: 'ghost', attrs: 'data-scroll="#tracks"' })}</div>
      </div>
      <div class="cap c-s2"><span class="eyebrow">${t.nav.tracks}</span><h2 class="h1" style="font-size:clamp(32px,4.6vw,62px)">${h.stage2}</h2><p class="lead">${h.stage2sub}</p></div>
      ${caps}
    </div>
    <div class="stage" id="stage">${stageSvg}</div>
  </div>
  <div class="hint"><div class="wrap"><div class="sc"><i></i><span>${t.ui.scroll}</span></div><div class="cnt"><b id="cnt">00</b><span class="bar"><i id="barfill"></i></span>03</div></div></div>
</section>

<div class="marq" aria-hidden="true">
  ${[[h.marquee1.concat(h.marquee3), ''], [h.marquee2, 'rev']].map(([a, c]) => `<div class="row ${c}" style="--d:${c ? 46 : 52}s">${[0, 1].map(() => a.map(x => `<span>${x}</span>`).join('')).join('')}</div>`).join('')}
</div>

<section class="section" id="tracks"><div class="wrap">
  <div class="sec-head"><span class="eyebrow rv">${t.nav.tracks}</span><h2 class="h2 rvh">${words(h.tracksTitle)}</h2><p class="rv">${h.tracksSub}</p></div>
  <div class="tk-row rv">${t.tracks.map((k, i) => `<a class="tk${i === 0 ? ' open' : ''}" href="#${k.id}" data-route="${k.id}" data-i="${i}"><span class="big">${k.no}</span>
    <div><div class="tk-top">${icoBox(k.icon, i === 1)}</div><h3>${k.name}</h3><div class="short">${k.short}</div></div>
    <div class="tk-more"><p>${k.lead}</p><div class="tags">${k.services.slice(0, 3).map(s => `<span class="pill">${s.name}</span>`).join('')}</div></div>
    <div class="tk-foot"><span class="link">${t.ui.explore}</span><span class="tk-sq">${ic('arrow', '')}</span></div></a>`).join('')}</div>
</div></section>

<section class="section alt"><div class="wrap">
  <div class="sec-head" style="margin-inline:auto;text-align:center"><div class="flow-k rv" aria-label="${h.flowKicker.replace(/[{}]/g, '')}">${h.flowKicker.split(' ').map(w => /^\{.*\}$/.test(w) ? `<span class="kw brand" aria-hidden="true">${w.slice(1, -1)}</span>` : `<span class="kw" aria-hidden="true">${w}</span>`).join(' ')}</div><h2 class="h2 rvh">${words(h.flowTitle)}</h2><p class="rv">${h.flowSub}</p></div>
  <div class="flow"><div class="flow-line" aria-hidden="true">${'<i class="pk"></i>'.repeat(3)}</div>${h.flow.map((f, i) => `<div class="fl rv"><div class="node"><svg viewBox="0 0 24 24">${IC[['server', 'cube', 'cap'][i]]}</svg></div><h3>${f.t}</h3><p>${f.d}</p></div>`).join('')}</div>
</div></section>

<section class="section"><div class="wrap">${showreel(h)}</div></section>

<section class="section alt"><div class="wrap">
  <div class="sec-head"><span class="eyebrow rv">${t.nav.products}</span><h2 class="h2 rvh">${words(h.prodTitle)}</h2><p class="rv">${h.prodSub}</p></div>
  <div class="pgrid">${t.products.map((p, i) => productCard(p, i, true)).join('')}</div>
  <div class="rv" style="margin-top:34px">${btn({ href: '#products', label: t.ui.viewProducts, cls: 'ghost', attrs: 'data-route="products"' })}</div>
</div></section>
${ctaBand(h.ctaTitle, h.ctaSub)}`;
}

/* ---- inner hero ---- */
const crumb = (cur) => `<nav class="crumb rv" aria-label="breadcrumb"><a href="#home" data-route="home">${T().nav.home}</a><span>/</span><span>${cur}</span></nav>`;

/* ---- illustrations ---- */
const illus = [
  /* solutions */
  `<svg viewBox="0 0 560 470" aria-hidden="true">
    <g class="fl-a"><rect class="ill-s" x="20" y="60" width="390" height="280" rx="20"/><path class="ill-ln" d="M20 106h390"/>
      <circle class="ill-a" cx="48" cy="83" r="5.5"/><circle cx="68" cy="83" r="5.5" fill="var(--slate)"/><circle cx="88" cy="83" r="5.5" fill="var(--line-2)"/>
      <rect class="ill-t shim" x="48" y="136" width="150" height="15" rx="7.5"/><rect class="ill-t" opacity=".32" x="48" y="164" width="214" height="10" rx="5"/><rect class="ill-t" opacity=".32" x="48" y="184" width="176" height="10" rx="5"/>
      <rect class="ill-a" x="48" y="218" width="104" height="34" rx="17"/>
      <rect class="ill-s" x="236" y="126" width="152" height="190" rx="14" style="fill:var(--bg)"/>
      <rect class="ill-a grow" x="256" y="236" width="20" height="60" rx="5"/><rect class="ill-t grow" opacity=".7" x="288" y="206" width="20" height="90" rx="5" style="animation-delay:-.8s"/><rect class="ill-a grow" x="320" y="176" width="20" height="120" rx="5" style="animation-delay:-1.6s"/><rect class="ill-t grow" opacity=".7" x="352" y="150" width="20" height="146" rx="5" style="animation-delay:-2.4s"/></g>
    <g class="fl-b"><rect class="ill-s" x="382" y="160" width="140" height="260" rx="28"/><rect class="ill-t" opacity=".4" x="428" y="176" width="48" height="8" rx="4"/><rect class="ill-a" x="402" y="214" width="100" height="56" rx="12"/><rect class="ill-t" opacity=".3" x="402" y="288" width="100" height="10" rx="5"/><rect class="ill-t" opacity=".3" x="402" y="308" width="70" height="10" rx="5"/><rect class="ill-t shim" x="402" y="344" width="100" height="40" rx="12" opacity=".5"/></g>
    <path class="dash" d="M150 360C150 310 290 330 382 300" fill="none" stroke="var(--accent)" stroke-width="2"/><path class="dash" d="M330 44C380 70 470 70 480 150" fill="none" stroke="var(--accent)" stroke-width="2"/>
    <g class="fl-c"><rect class="ill-s" x="104" y="352" width="92" height="44" rx="22"/><text class="ill-tx" x="150" y="381" text-anchor="middle" font-size="17">API</text></g>
    <g class="fl-a" style="animation-delay:-1s"><rect class="ill-s" x="270" y="20" width="96" height="44" rx="22"/><text class="ill-tx" x="318" y="49" text-anchor="middle" font-size="17">CRM</text></g>
    <g class="fl-b" style="animation-delay:-3s"><rect class="ill-s" x="440" y="100" width="88" height="44" rx="22"/><text class="ill-tx" x="484" y="129" text-anchor="middle" font-size="17">DB</text></g></svg>`,
  /* design */
  `<svg viewBox="0 0 560 470" aria-hidden="true">
    <g style="transform-origin:280px 430px" class="fan">
      <g class="sw sw1" style="transform-origin:280px 430px"><rect x="205" y="170" width="150" height="230" rx="19" fill="#7F858D"/></g>
      <g class="sw sw2" style="transform-origin:280px 430px"><rect x="205" y="170" width="150" height="230" rx="19" fill="#F8F7F0" stroke="var(--line-2)"/></g>
      <g class="sw sw3" style="transform-origin:280px 430px"><rect x="205" y="170" width="150" height="230" rx="19" fill="#B25640"/></g>
      <g class="sw sw4" style="transform-origin:280px 430px"><rect x="205" y="170" width="150" height="230" rx="19" fill="#222B52" stroke="var(--line-2)"/><circle cx="280" cy="260" r="22" fill="#B25640"/><rect x="236" y="330" width="88" height="10" rx="5" fill="#F8F7F0" opacity=".8"/><rect x="250" y="350" width="60" height="8" rx="4" fill="#F8F7F0" opacity=".4"/></g></g>
    <g class="fl-a"><text class="ill-tx" x="30" y="130" font-size="120" style="font-weight:700">Aa</text></g>
    <g class="fl-b"><path class="dash" d="M40 440C110 340 190 460 270 330S470 250 530 120" fill="none" stroke="var(--accent)" stroke-width="2.4"/>
      <path class="ill-ln" d="M270 330l-60 60M270 330l70-40"/><rect x="262" y="322" width="16" height="16" rx="3" fill="var(--bg)" stroke="var(--accent)" stroke-width="2"/><circle cx="210" cy="390" r="6" fill="var(--accent)"/><circle cx="340" cy="290" r="6" fill="var(--accent)"/></g>
    <g class="fl-c"><rect class="ill-s" x="400" y="30" width="130" height="44" rx="22"/><circle cx="424" cy="52" r="9" fill="#B25640"/><circle cx="450" cy="52" r="9" fill="#7F858D"/><circle cx="476" cy="52" r="9" fill="#222B52" stroke="var(--line-2)"/><circle cx="502" cy="52" r="9" fill="#F8F7F0" stroke="var(--line-2)"/></g></svg>`,
  /* training */
  `<svg viewBox="0 0 560 470" aria-hidden="true">
    <g>${[60, 110, 160, 210, 260].map((h, i) => `<rect class="ill-s grow" x="${40 + i * 96}" y="${410 - h}" width="84" height="${h}" rx="14" style="animation-delay:${-i * .5}s;${i === 4 ? 'fill:var(--accent);stroke:none' : ''}"/>`).join('')}</g>
    <g class="hop"><circle r="17" fill="var(--text)"/><circle r="7" fill="var(--accent)"/></g>
    <g class="fl-a"><g transform="translate(436 40) scale(2.4)" fill="none" stroke="var(--text)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${IC.cap}</g></g>
    <g class="fl-b"><rect class="ill-s" x="40" y="60" width="190" height="64" rx="18"/><rect class="ill-t" opacity=".3" x="62" y="84" width="130" height="9" rx="4.5"/><rect class="ill-a" x="62" y="102" width="86" height="9" rx="4.5"/></g>
    <rect class="ill-s" x="40" y="436" width="480" height="14" rx="7"/><rect class="ill-a pbar" x="40" y="436" width="480" height="14" rx="7"/></svg>`
];

/* ---- TRACK PAGE ---- */
function pageTrack(i) {
  const t = T(), k = t.tracks[i], tp = t.trackPage;
  const rel = t.products.map((p, idx) => [p, idx]).filter(([p]) => p.track === i);
  return `
<section class="phero"><div class="wrap g">
  <div>${crumb(k.name)}<span class="eyebrow rv">${t.ui.track} ${k.no}</span>
    <h1 class="h1 rvh" id="h1">${words(k.name)}</h1>
    <p class="lead rv">${k.desc}</p>
    <div class="cta-row rv" style="margin-top:28px">${btn({ href: '#contact', label: t.ui.startProject, attrs: `data-route="contact" data-pref="${i}"` })}${btn({ label: t.ui.seeServices, cls: 'ghost', attrs: 'data-scroll="#svc"' })}</div>
    <div class="out rv">${ic('target')}<span><b>${t.ui.output}:</b> ${k.out}</span></div></div>
  <div class="illus rv" data-illus="${i}">${illus[i]}</div>
</div></section>

<section class="section alt" id="svc"><div class="wrap">
  <div class="sec-head"><span class="eyebrow rv">${t.ui.services} · ${String(k.services.length).padStart(2, '0')}</span><h2 class="h2 rvh">${words(tp.servicesTitle)}</h2><p class="rv">${tp.servicesSub}</p></div>
  <div class="svc rv"><div class="svc-list" role="tablist" aria-orientation="vertical">${k.services.map((s, n) => `<button type="button" role="tab" id="tab${n}" aria-selected="${n === 0}" aria-controls="svcpanel" data-n="${n}"><span class="n">0${n + 1}</span><b>${s.name}</b>${ic('arrow', '')}</button>`).join('')}</div>
    <div class="card spot svc-panel" id="svcpanel" role="tabpanel" aria-live="polite"></div></div>
</div></section>

<section class="section"><div class="wrap">
  <div class="sec-head"><span class="eyebrow rv">${t.ui.method}</span><h2 class="h2 rvh">${words(tp.methodTitle)}</h2></div>
  <div class="steps" style="--n:${k.steps.length}"><div class="rail"><i></i></div>${k.steps.map((s, n) => `<div class="st"><div class="nd">${n + 1}</div><div><b>${s.t}</b><p>${s.d}</p></div></div>`).join('')}</div>
</div></section>

<section class="section alt"><div class="wrap">
  <div class="card outband rv"><div class="ico r" style="width:72px;height:72px;border-radius:20px">${ic(k.icon, '')}</div><div><span class="eyebrow">${tp.outTitle}</span><div class="big" style="margin-top:8px">${k.out}</div></div></div>
  ${rel.length ? `<div class="sec-head" style="margin-top:72px;margin-bottom:28px"><h3 class="h3 rv">${t.ui.related}</h3></div><div class="pgrid">${rel.map(([p, idx]) => productCard(p, idx, true)).join('')}</div>` : ''}
</div></section>
${ctaBand(tp.ctaTitle, tp.ctaSub, i)}`;
}

/* ---- PRODUCTS ---- */
function pageProducts() {
  const t = T(), p = t.productsPage;
  return `
<section class="phero"><div class="wrap">${crumb(t.nav.products)}<span class="eyebrow rv">${p.eyebrow}</span>
  <h1 class="h1 rvh" id="h1" style="margin-bottom:20px">${words(p.title)}</h1><p class="lead rv">${p.sub}</p></div></section>
<section class="section alt" style="padding-top:56px"><div class="wrap">
  <div class="filters rv" role="group">${[['all', t.ui.all]].concat(t.tracks.map((k, i) => [String(i), k.name])).map(([v, l], n) => `<button type="button" class="chip" data-filter="${v}" aria-pressed="${n === 0}">${l}</button>`).join('')}</div>
  <div class="pgrid" id="pg">${t.products.map((x, i) => productCard(x, i, false)).join('')}</div>
  <p class="rv" style="margin-top:28px;color:var(--faint)">${p.note}</p>
</div></section>
${ctaBand(p.ctaTitle, p.ctaSub)}`;
}

/* ---- ABOUT ---- */
function pageAbout() {
  const t = T(), a = t.about;
  return `
<section class="phero"><div class="wrap">${crumb(t.nav.about)}<span class="eyebrow rv">${a.eyebrow}</span>
  <h1 class="h1 rvh" id="h1" style="margin:16px 0 22px">${words(a.title, 1)}</h1><p class="lead rv">${a.lead}</p></div></section>
<section class="section" style="padding-top:20px"><div class="wrap"><div class="chain rv">${a.chain.map(c => `<div><b>${c.t}</b><small>${c.d}</small></div>`).join('')}</div></div></section>
<section class="section alt"><div class="wrap name-st">
  <div class="greek rv" aria-hidden="true">${a.greek}</div>
  <div><span class="eyebrow rv">${a.nameEyebrow}</span><h2 class="h2 rvh" style="margin:14px 0">${words(a.nameTitle)}</h2><p class="lead rv">${a.nameText}</p></div>
</div></section>
<section class="section"><div class="wrap"><div class="vm">
  <div class="card spot rv"><h3 class="h3">${icoBox('eye')}${a.visionT}</h3><p>${a.vision}</p></div>
  <div class="card spot rv" style="--d:.1s"><h3 class="h3">${icoBox('target', 1)}${a.missionT}</h3><p>${a.mission}</p></div></div></div></section>
<section class="section alt"><div class="wrap">
  <div class="sec-head"><h2 class="h2 rvh">${words(a.valuesTitle)}</h2></div>
  <div class="vals">${a.values.map((v, i) => `<div class="card spot rv"><span class="no">0${i + 1}</span><b>${v.t}</b><p>${v.d}</p></div>`).join('')}</div>
</div></section>
<section class="section alt"><div class="wrap">
  <div class="sec-head"><h2 class="h2 rvh">${words(a.mxTitle)}</h2><p class="rv">${t.needPg.aboutSub}</p></div>
  <div class="mx-fixed rv">${a.how.map((v, k) => `<div>${icoBox(['target', 'doc', 'cap'][k], k === 1)}<span><b>${v.t}</b><small>${v.d}</small></span></div>`).join('')}</div>
  <div class="about-need rv">${btn({ href: '#need', label: t.needPg.aboutBtn, attrs: 'data-route="need"' })}</div>
</div></section>
${ctaBand(t.home.ctaTitle, t.home.ctaSub)}`;
}

/* ---- CONTACT ---- */
function pageContact() {
  const t = T(), c = t.contact, f = c.form;
  const pref = state.pref;
  const opts = t.tracks.map((k, i) => [String(i), k.icon, k.name, k.short]).concat([['pack', 'layers', f.pack, f.packSub]]);
  const info = [['globe', c.web, 'praxia.sa', '', 'https://praxia.sa'], ['call', c.phone, '0502007838', '', 'tel:0502007838'], ['mail', c.mail, 'info@praxia.sa', '', 'mailto:info@praxia.sa'], ['pin', c.addr, c.addrV, 'addr', '']];
  return `
<section class="phero" style="padding-bottom:30px"><div class="wrap">${crumb(t.nav.contact)}<span class="eyebrow rv">${c.eyebrow}</span>
  <h1 class="h1 rvh" id="h1" style="margin:16px 0 20px">${words(c.title)}</h1><p class="lead rv">${c.sub}</p></div></section>
<section class="section" style="padding-top:34px"><div class="wrap cgrid">
  <div id="formbox" class="rv"><form class="card form" id="pform" novalidate>
    <h2 class="h3">${f.title}</h2>
    <div class="field"><label id="trk-l">${f.track}</label><div class="opts" role="radiogroup" aria-labelledby="trk-l">${opts.map(([v, ico, l, d], n) => `<button type="button" class="trk" role="radio" data-chip="${v}" aria-checked="${pref === v}" style="animation-delay:${n * .07}s"><span class="trk-ic">${ic(ico, '')}</span><span class="trk-tx"><b>${l}</b><small>${d}</small></span><span class="trk-ck">${ic('check', '')}</span></button>`).join('')}</div></div>
    <div class="row2"><div class="field" data-f="name"><label for="f-name">${f.name}</label><input id="f-name" name="name" autocomplete="name" required><span class="em">${f.req}</span></div>
      <div class="field" data-f="phone"><label for="f-phone">${f.phone}</label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" required><span class="em">${f.badPhone}</span></div></div>
    <div class="field" data-f="email"><label for="f-email">${f.email}</label><input id="f-email" name="email" type="email" autocomplete="email" dir="ltr" required><span class="em">${f.badEmail}</span></div>
    <button type="button" class="orgsw" id="orgsw" role="switch" aria-checked="false" aria-controls="orgwrap"><span class="sw-k"><i></i></span><span class="sw-t"><b>${f.isOrg}</b><small>${f.isOrgHint}</small></span></button>
    <div class="org-wrap" id="orgwrap" inert><div><div class="field" data-f="org"><label for="f-org">${f.org}</label><input id="f-org" name="org" autocomplete="organization"><span class="em">${f.req}</span></div></div></div>
    <div class="field" data-f="msg"><label for="f-msg">${f.msg}</label><textarea id="f-msg" name="msg" placeholder="${f.msgPh}" required>${state.prefMsg ? state.prefMsg.replace(/</g, '&lt;') : ''}</textarea><span class="em">${f.req}</span></div>
    <div>${btn({ label: f.submit, attrs: 'type="submit"' }).replace('type="button"', 'type="submit"')}</div>
  </form></div>
  <aside class="info">${info.map(([i, l, v, cl, h], n) => `<${h ? `a href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}` : 'div'} class="card spot ${cl} ${h ? 'act' : ''} rv" style="--d:${n * .07}s">${icoBox(i, n % 2)}<div><small>${l}</small><b>${v}</b></div>${h ? `<span class="go">${ic('arrow', '')}</span>` : ''}</${h ? 'a' : 'div'}>`).join('')}</aside>
</div></section>`;
}

/* ======================================================
   PAGE ANIMATION / BEHAVIOUR
   ====================================================== */
function initCommon(sig) {
  if (!hasG) return;
  /* split-word headings */
  $$('.rvh').forEach(h => {
    if (h.id === 'h1' && state.route === 'home') return;
    const sp = $$('.line-wrap>span', h); gsap.set(sp, { yPercent: 118 });
    ScrollTrigger.create({ trigger: h, start: 'top 90%', once: true, onEnter: () => { gsap.to(sp, { yPercent: 0, duration: 1.05, ease: 'expo.out', stagger: .055 }); const hl = $('.hl', h); if (hl) { hl.style.setProperty('--hl', 0); gsap.to(hl, { '--hl': 1, duration: .9, delay: .55, ease: 'power3.out' }); } } });
    const hl = $('.hl', h); if (hl) hl.style.setProperty('--hl', 0);
  });
  /* generic reveal */
  const rv = $$('.rv'); gsap.set(rv, { opacity: 0, y: 34 });
  ScrollTrigger.batch(rv, { start: 'top 92%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: .95, stagger: .08, ease: 'power3.out', overwrite: true }) });
  /* counters */
  $$('[data-count]').forEach(el => { const to = +el.dataset.count, o = { v: 0 }; ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: to, duration: 1.8, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v); } }) }); });
}

/* canvas: reactive dot field */
function startBg(cv, stage) {
  const cx = cv.getContext('2d'); let W, H, dpr, mx = -999, my = -999, vis = true, alive = true, prog = 0, dotRGB = [248, 247, 240], dotA = .15;
  const recolor = () => { const m = (getComputedStyle(document.documentElement).getPropertyValue('--dot') || '').match(/[\d.]+/g); if (m) { dotRGB = [+m[0], +m[1], +m[2]]; dotA = m[3] != null ? +m[3] : 1; } };
  const resize = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  const mv = e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
  const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; }); io.observe(cv);
  recolor(); resize(); addEventListener('resize', resize); addEventListener('pointermove', mv);
  const t0 = performance.now();
  const draw = now => {
    if (!alive) return; requestAnimationFrame(draw); if (!vis) return;
    const t = (now - t0) / 1000, sr = stage.getBoundingClientRect(), cr = cv.getBoundingClientRect();
    const cxp = sr.left - cr.left + sr.width / 2, cyp = sr.top - cr.top + sr.height / 2, R = Math.min(sr.width, sr.height) / 2;
    const front = (.25 + prog * 1.6) * R * 1.5;
    cx.clearRect(0, 0, W, H);
    const g = 30, ox = (W % g) / 2, oy = (H % g) / 2, [r, gg, b] = dotRGB;
    for (let x = ox; x < W; x += g) for (let y = oy; y < H; y += g) {
      const dm = Math.hypot(x - mx, y - my), dc = Math.hypot(x - cxp, y - cyp);
      const wave = Math.sin(dc / 46 - t * 1.2) * .5 + .5, near = Math.max(0, 1 - dm / 150), ringv = Math.exp(-Math.pow((dc - front) / 46, 2)) * .55;
      const a = dotA * (.7 + wave * .5 * Math.max(0, 1 - dc / (R * 2.2))) + near * .55 + ringv * .45;
      const rad = 1.1 + near * 2.4 + ringv * 1.8 + wave * .35 * Math.max(0, 1 - dc / (R * 1.8));
      cx.fillStyle = (near > .06 || ringv > .38) ? `rgba(178,86,64,${Math.min(1, a + .25)})` : `rgba(${r},${gg},${b},${Math.min(1, a)})`;
      cx.beginPath(); cx.arc(x, y, rad, 0, 6.283); cx.fill();
    }
  };
  requestAnimationFrame(draw);
  return { recolor, setProgress: p => { prog = p; }, destroy: () => { alive = false; io.disconnect(); removeEventListener('resize', resize); removeEventListener('pointermove', mv); } };
}

/* looping showreel: tracks / services / products, one rotating column each */
function showreel(h) {
  const t = T();
  const pad = n => String(n).padStart(2, '0');
  const sets = [
    t.tracks.map((k, i) => ({ ic: k.icon, tag: `${t.ui.track} ${pad(i + 1)}`, n: k.name, d: k.short, href: '#' + TRACK_ROUTES[i] })),
    t.tracks.flatMap((k, i) => k.services.map(s => ({ ic: s.icon, tag: k.name, n: s.name, d: s.desc, href: '#' + TRACK_ROUTES[i] }))),
    t.products.map(p => ({ ic: p.icon, tag: t.tracks[p.track].name, n: p.name, d: p.desc, href: '#products' }))
  ];
  return `<div class="stats showreel rv" role="group" aria-label="${h.stats.map(s => s.v + ' ' + s.l).join(' · ')}">${h.stats.map((s, k) => `
  <div class="sr-col" data-k="${k}" data-n="${sets[k].length}">
    <div class="sr-top"><b data-count="${sets[k].length}">0</b><span>${s.l}</span></div>
    <div class="sr-stage">${sets[k].map((x, i) => `<a class="sr-item${i === 0 ? ' in' : ''}" href="${x.href}" data-route="${x.href.slice(1)}" tabindex="${i === 0 ? 0 : -1}">${icoBox(x.ic, k === 1)}<span class="sr-tx"><small>${x.tag}</small><b>${x.n}</b><em>${x.d}</em></span></a>`).join('')}</div>
    <div class="sr-foot"><span class="sr-idx"><b>01</b> / ${pad(sets[k].length)}</span><i class="sr-bar"><u></u></i></div>
  </div>`).join('')}</div>`;
}
function initShowreel() {
  const root = $('.showreel'); if (!root) return;
  const cols = $$('.sr-col', root).map((el, k) => {
    const items = $$('.sr-item', el), n = items.length;
    return { el, items, n, k, i: 0, dur: [3600, 2300, 3900][k], el_t: -k * 1100, idx: $('.sr-idx b', el), bar: $('.sr-bar u', el) };
  });
  const pad = n => String(n).padStart(2, '0');
  const go = c => {
    const prev = c.items[c.i]; c.i = (c.i + 1) % c.n; const next = c.items[c.i];
    prev.classList.remove('in'); prev.classList.add('out'); prev.tabIndex = -1;
    setTimeout(() => prev.classList.remove('out'), 700);
    next.classList.add('in'); next.tabIndex = 0;
    c.idx.textContent = pad(c.i + 1);
  };
  let paused = false, vis = false, last = performance.now();
  new IntersectionObserver(e => { vis = e[0].isIntersecting; }, { rootMargin: '40px' }).observe(root);
  root.addEventListener('pointerenter', () => { paused = true; root.classList.add('paused'); });
  root.addEventListener('pointerleave', () => { paused = false; root.classList.remove('paused'); });
  root.addEventListener('focusin', () => { paused = true; root.classList.add('paused'); });
  root.addEventListener('focusout', () => { paused = false; root.classList.remove('paused'); });
  function tick(now) {
    if (!root.isConnected) return;
    requestAnimationFrame(tick);
    const dt = now - last; last = now; if (dt > 200) return;
    if (!vis || paused || reduce) return;
    cols.forEach(c => {
      c.el_t += dt;
      if (c.el_t >= c.dur) { c.el_t = 0; go(c); }
      c.bar.style.transform = 'scaleX(' + Math.max(0, c.el_t / c.dur).toFixed(4) + ')';
    });
  }
  requestAnimationFrame(tick);
}
function initFlow() {
  const flow = $('.flow'), line = $('.flow-line'); if (!flow || !line) return;
  const pks = $$('.pk', line), nodes = $$('.fl .node', flow), kick = $('.flow-k'), kws = $$('.kw', kick || document);
  const N = pks.length, ps = pks.map((_, i) => i / N);
  let boost = 0, last = performance.now(), vis = false, lx = null, ly = null;
  const sec = flow.closest('section');
  new IntersectionObserver(e => { vis = e[0].isIntersecting; }, { rootMargin: '80px' }).observe(sec);
  sec.addEventListener('pointermove', e => {
    if (lx !== null) boost = Math.min(3, boost + Math.hypot(e.clientX - lx, e.clientY - ly) / 140);
    lx = e.clientX; ly = e.clientY;
    kws.forEach(w => { const r = w.getBoundingClientRect(); const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)); w.style.setProperty('--lift', Math.exp(-Math.pow(d / 95, 2)).toFixed(3)); });
  });
  sec.addEventListener('pointerleave', () => { lx = ly = null; kws.forEach(w => w.style.setProperty('--lift', 0)); });
  /* sequential run: node 1 -> node 2 (absorbed, node lights) -> node 2 emits -> node 3 */
  const S = 1.6, H = .45, R = 1.5, CYC = 2 * S + H + R;
  const ease = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  let tm = 0;
  const arrive = [0, S + .12, 2 * S + H + .12];
  function tick(now) {
    if (!flow.isConnected) return;
    requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    boost *= Math.exp(-2.2 * dt);
    if (!vis || !line.offsetWidth) return;
    tm = (tm + dt * (reduce ? 0 : 1 + boost * .7)) % CYC;
    const t = now / 1000;
    pks.forEach((pk, i) => {
      const l = tm - i * .1;
      let p = 0, o = 0;
      if (l >= 0 && l <= S) { const u = l / S; p = ease(u) * .5; o = Math.min(1, u * 7, (1 - u) * 7); }
      else if (l >= S + H && l <= 2 * S + H) { const u = (l - S - H) / S; p = .5 + ease(u) * .5; o = Math.min(1, u * 7, (1 - u) * 7); }
      pk.style.setProperty('--p', p.toFixed(4));
      pk.style.opacity = o.toFixed(2);
      pk.style.transform = 'translateY(' + (Math.sin(p * 9 + t * 2 + i) * (1.2 + boost * 1.4) * o).toFixed(2) + 'px)';
    });
    nodes.forEach((n, k) => { const d = tm - arrive[k]; n.style.setProperty('--g', (d < 0 ? Math.exp(-Math.pow(d / .3, 2)) : Math.exp(-d / .55)).toFixed(3)); });
  }
  requestAnimationFrame(tick);
}
function initHome() {
  initFlow();
  initShowreel();
  const cv = $('#bg'), stage = $('#stage');
  state.bg = startBg(cv, stage);
  const sv = $('svg', stage), nodes = $$('.nd', stage);
  const goto = n => { const r = TRACK_ROUTES[+n.dataset.i]; location.hash = r; };
  nodes.forEach(n => { n.addEventListener('click', () => goto(n)); n.addEventListener('keydown', e => { if (e.key === 'Enter') goto(n); }); });
  /* tracks accordion */
  const tks = $$('.tk'); const open = el => tks.forEach(x => x.classList.toggle('open', x === el));
  tks.forEach(el => { el.addEventListener('mouseenter', () => open(el)); el.addEventListener('focus', () => open(el)); el.addEventListener('click', () => open(el)); });
  if (!hasG) return;
  gsap.set('#lgroot', { svgOrigin: '400 400' }); gsap.set('#dashRing', { svgOrigin: '400 400' });
  /* ---- intro (autoplay) ---- */
  const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
  if (!reduce) {
    intro.from('.rings .ring:not(.dash)', { scale: .5, opacity: 0, svgOrigin: '400 400', duration: 1.6, stagger: .1, ease: 'expo.out' }, 0)
      .from('#dashRing', { opacity: 0, duration: 1.2 }, .3)
      .from('#lgP', { y: 320, opacity: 0, duration: 1.2 }, .15)
      .from('#lgS', { x: -520, y: 290, opacity: 0, duration: 1.3, ease: 'expo.out' }, .5)
      .from('#lgD', { y: -460, opacity: 0, duration: 1.2, ease: 'bounce.out' }, 1.0)
      .from('.glow', { opacity: 0, duration: 1.8 }, .6)
      .from('.c0 .roller', { y: 24, opacity: 0, duration: .9 }, .2)
      .from('#h1 .line-wrap>span', { yPercent: 118, duration: 1.1, stagger: .07, ease: 'expo.out' }, .35)
      .from('#hsub', { y: 24, opacity: 0, duration: 1 }, .75)
      .from('#hcta .btn', { y: 24, opacity: 0, duration: .9, stagger: .1 }, .9)
      .fromTo('#h1 .hl', { '--hl': 0 }, { '--hl': 1, duration: 1, ease: 'power3.out' }, 1.3);
    /* roller words */
    const rw = $('.rwin'), n = $$('b', rw).length - 1;
    if (rw && n > 0) { const step = 100 / (n + 1), rl = gsap.timeline({ repeat: -1 }); for (let k = 1; k <= n; k++) rl.to(rw, { yPercent: -step * k, duration: .7, ease: 'power3.inOut' }, '+=1.5'); rl.set(rw, { yPercent: 0 }); }
  }
  /* ---- scroll-scrubbed sequence ---- */
  const seq = $('#seq');
  if (reduce) { seq.classList.add('static'); nodes.forEach(n => gsap.set(n, { x: +n.dataset.x, y: +n.dataset.y })); gsap.set('#lgroot', { scale: .5 }); return; }
  nodes.forEach(n => gsap.set(n, { x: 400, y: 400, opacity: 0 }));
  gsap.set('.cap:not(.c0)', { autoAlpha: 0, y: 36 });
  gsap.set('.conn', { opacity: 0 });
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: {
    trigger: seq, start: 'top top', end: () => '+=' + Math.round(innerHeight * (innerWidth < 900 ? 3.4 : 3.8)), pin: true, scrub: .8, anticipatePin: 1, invalidateOnRefresh: true,
    onUpdate: self => {
      const p = self.progress, tt = p * 10;
      state.bg && state.bg.setProgress(p);
      $('#barfill').style.transform = `scaleX(${p})`;
      const idx = tt < 3.7 ? -1 : tt < 5.9 ? 0 : tt < 8.1 ? 1 : 2;
      nodes.forEach((n, i) => n.classList.toggle('on', i === idx));
      $('#cnt').textContent = '0' + (idx + 1 < 0 ? 0 : Math.max(0, idx + 1));
    } } });
  tl.to('.c0', { autoAlpha: 0, y: -44, duration: 1.2, ease: 'power2.in' }, .2)
    .to('#lgroot', { scale: .46, duration: 2.2, ease: 'power2.inOut' }, .2)
    .to('.rings .ring:not(.dash)', { scale: 1.07, svgOrigin: '400 400', duration: 3 }, .2)
    .to('#dashRing', { rotation: 200, duration: 10 }, 0)
    .to('.cap.c-s2', { autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out' }, 1.5)
    .to('.conn', { opacity: 1, duration: .6 }, 1.7);
  nodes.forEach((n, i) => {
    tl.to(n, { x: +n.dataset.x, y: +n.dataset.y, opacity: 1, duration: 1.5, ease: 'power3.out' }, 1.5 + i * .25);
    const c = $$('.conn')[i]; tl.fromTo(c, { attr: { x2: 400, y2: 400 } }, { attr: { x2: +n.dataset.x, y2: +n.dataset.y }, duration: 1.5, ease: 'power3.out' }, 1.5 + i * .25);
  });
  tl.to('.cap.c-s2', { autoAlpha: 0, y: -36, duration: .7, ease: 'power2.in' }, 3.1);
  [[3.7, 5.5, '.c1'], [5.9, 7.7, '.c2'], [8.1, 10, '.c3']].forEach(([a, b, s], i) => {
    tl.to(s, { autoAlpha: 1, y: 0, duration: .7, ease: 'power2.out' }, a);
    if (i < 2) tl.to(s, { autoAlpha: 0, y: -36, duration: .6, ease: 'power2.in' }, b);
  });
  tl.to({}, { duration: .01 }, 10); /* hold */
  /* ambient parallax on mouse */
  if (!coarse) { const mq = e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; gsap.to('.glow', { x: x * 40, y: y * 40, duration: 1.2, ease: 'power3.out', overwrite: 'auto' }); }; addEventListener('pointermove', mq, { signal: state.ac.signal }); }
}

/* ---- track page: services master/detail ---- */
function initTrack(i) {
  const t = T(), k = t.tracks[i], panel = $('#svcpanel'), tabs = $$('.svc-list button');
  let cur = -1;
  const show = (n, anim = true) => {
    if (n === cur) return; cur = n; const s = k.services[n];
    tabs.forEach((b, j) => { b.setAttribute('aria-selected', String(j === n)); b.tabIndex = j === n ? 0 : -1; });
    panel.setAttribute('aria-labelledby', 'tab' + n);
    panel.innerHTML = `<span class="ghostno">0${n + 1}</span><div class="hd">${icoBox(s.icon, n % 2)}<h3>${s.name}</h3></div><p class="d">${s.desc}</p>
      <div><div class="sub" style="margin-bottom:12px">${t.ui.whatYouGet}</div><ul class="gets">${s.gets.map(g => `<li>${ic('check', '')}<span>${g}</span></li>`).join('')}</ul></div>`;
    if (hasG && anim && !reduce) gsap.from(panel.children, { y: 26, opacity: 0, duration: .7, stagger: .08, ease: 'power3.out' });
    if (hasG && anim && !reduce) gsap.from($$('.gets li', panel), { x: state.lang === 'ar' ? 30 : -30, opacity: 0, duration: .6, stagger: .07, delay: .25, ease: 'power3.out' });
  };
  tabs.forEach((b, n) => { b.addEventListener('click', () => show(n)); b.addEventListener('keydown', e => { const d = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0; if (d) { e.preventDefault(); const m = (n + d + tabs.length) % tabs.length; show(m); tabs[m].focus(); } }); });
  show(0, false);
  if (!hasG) return;
  /* stepper: scroll-scrubbed progress */
  const st = $('.steps'), rail = $('.rail i', st), ns = $$('.st', st), vert = innerWidth <= 760, N = ns.length;
  gsap.set(rail, vert ? { scaleY: 0 } : { scaleX: 0 });
  ScrollTrigger.create({ trigger: st, start: 'top 72%', end: 'bottom 58%', scrub: true, onUpdate: self => {
    const p = self.progress; gsap.set(rail, vert ? { scaleY: p } : { scaleX: p });
    ns.forEach((s, j) => s.classList.toggle('on', p >= j / (N - 1) - .001));
  } });
  /* illustration parallax */
  gsap.to('.illus', { y: -40, ease: 'none', scrollTrigger: { trigger: '.phero', start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---- products filter ---- */
function initProducts() {
  const chips = $$('.chip[data-filter]'), cards = $$('#pg .pc');
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.setAttribute('aria-pressed', String(x === c)));
    const f = c.dataset.filter;
    cards.forEach(card => { const show = f === 'all' || card.dataset.track === f; if (hasG) { gsap.killTweensOf(card); if (show) { card.style.display = ''; gsap.fromTo(card, { opacity: 0, y: 30, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .6, ease: 'power3.out', delay: .05 }); } else { gsap.to(card, { opacity: 0, scale: .94, duration: .3, onComplete: () => { card.style.display = 'none'; } }); } } else card.style.display = show ? '' : 'none'; });
  }));
}

/* ---- about ---- */
const svcRef = ref => { const [k, j] = ref.split('.').map(Number); return { k, j, s: T().tracks[k].services[j] }; };
function needDoc(i, sel) {
  const t = T(), a = t.about, n = t.needPg, x = a.aud[i], ar = state.lang === 'ar', sep = ar ? '، ' : ', ', seen = new Set(), svc = [], gets = [], trk = [];
  const joinAnd = arr => arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(sep) + a.mxAnd + arr[arr.length - 1];
  const rows = [...sel].sort((p, q) => p - q).map(k => {
    const items = x.needs[k].s.map(r => { const { k: tk, s } = svcRef(r); return { name: s.name, track: t.tracks[tk].name, tk, r, s }; });
    items.forEach(it => { if (seen.has(it.r)) return; seen.add(it.r); svc.push(it.name); if (!trk.includes(it.tk)) trk.push(it.tk); it.s.gets.slice(0, 2).forEach(g => { if (!gets.includes(g)) gets.push(g); }); });
    return { need: x.needs[k].t, items };
  });
  const grp = new Map();
  rows.forEach(r => r.items.forEach(it => { if (!grp.has(it.r)) grp.set(it.r, { name: it.name, track: it.track, covers: [], dl: n.deliv[it.r] || [] }); grp.get(it.r).covers.push(r.need); }));
  const groups = [...grp.values()];
  const lead = n.lead3.replace('{type}', x.n).replace('{tracks}', joinAnd(trk.map(k => t.tracks[k].name))).replace('{list}', joinAnd(svc)).replace('{first}', svc[0]);
  const date = new Date().toLocaleDateString(ar ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
  return { x, n, rows, groups, lead, date, path: x.path };
}
function mxText(i, sel) {
  const d = needDoc(i, sel), n = d.n, sep = state.lang === 'ar' ? '، ' : ', ';
  return [n.docT, n.fDate + ': ' + d.date, n.fStatus + ': ' + n.statusV, n.fType + ': ' + d.x.n, '',
    '1. ' + n.d1 + ':', d.lead, '',
    '2. ' + n.d2 + ':', ...d.rows.map(r => '- ' + r.need + ' > ' + r.items.map(it => it.name).join(sep)), '',
    '3. ' + n.d3 + ':', ...d.groups.flatMap((g, gi) => ['3.' + (gi + 1) + ' ' + g.name + ' (' + n.covers + ': ' + g.covers.join(sep) + ')', ...g.dl.map((q, qi) => '   3.' + (gi + 1) + '.' + (qi + 1) + ' ' + q[0] + ': ' + q[1])]), '',
    '4. ' + n.d4 + ':', ...d.path.map((p, k) => (k + 1) + ') ' + p.t + ' - ' + p.d), '',
    '5. ' + n.d5 + ':', ...n.assume.map(q => '- ' + q), '',
    '6. ' + n.d6 + ': ' + n.nextT].join('\n');
}
function needPane(s) {
  const t = T(), a = t.about, n = t.needPg, N = state.need, x = N.i == null ? null : a.aud[N.i];
  if (s === 0) return `<div class="wz-h"><h2 class="h3">${n.s1T}</h2><p>${n.s1S}</p></div>
  <div class="wz-aud" role="radiogroup" aria-label="${n.s1T}">${a.aud.map((u, k) => `<button type="button" class="wz-opt" role="radio" aria-checked="${N.i === k}" data-i="${k}"><span class="wn">0${k + 1}</span><b>${u.n}</b><small>${u.u.split('. ')[0].replace(/\.$/, '')}.</small><span class="wz-ck">${ic('check', '')}</span></button>`).join('')}</div>`;
  if (s === 1) return `<div class="wz-h"><h2 class="h3">${n.s2T}</h2><p>${n.s2S}</p></div>
  <div class="mx-lab"><b>${x.n}</b><small>${a.mxNeedsHint}</small></div>
  <div class="mx-needs wz-needs" role="group" aria-label="${n.s2T}">${x.needs.map((d, k) => `<button type="button" class="nd" role="checkbox" aria-checked="${N.sel.has(k)}" data-k="${k}"><span class="nd-ck">${ic('check', '')}</span><span>${d.t}</span></button>`).join('')}</div>`;
  const d = needDoc(N.i, N.sel), sep = state.lang === 'ar' ? '، ' : ', ';
  return `<div class="wz-h"><h2 class="h3">${n.s3T}</h2><p>${n.s3S}</p></div>
  <article class="doc">
    <header class="doc-h"><div><small>${n.docSub}</small><h3>${n.docT}</h3></div>
      <dl class="doc-meta"><div><dt>${n.fType}</dt><dd>${d.x.n}</dd></div><div><dt>${n.fDate}</dt><dd>${d.date}</dd></div><div><dt>${n.fStatus}</dt><dd>${n.statusV}</dd></div></dl></header>
    <section class="doc-s"><h4><i>1</i>${n.d1}</h4><p>${d.lead}</p></section>
    <section class="doc-s"><h4><i>2</i>${n.d2}</h4>
      <div class="doc-t" role="table"><div class="doc-r hd" role="row"><span>${n.cNeed}</span><span>${n.cSvc}</span><span>${n.cTrk}</span></div>
      ${d.rows.map(r => `<div class="doc-r" role="row"><span>${r.need}</span><span>${r.items.map(it => it.name).join(sep)}</span><span>${[...new Set(r.items.map(it => it.track))].join(sep)}</span></div>`).join('')}</div></section>
    <section class="doc-s"><h4><i>3</i>${n.d3}</h4><p class="doc-note">${n.d3n}</p>
      ${d.groups.map((g, gi) => `<div class="doc-g"><div class="doc-gh"><b><em>3.${gi + 1}</em>${g.name}</b><small>${g.track} · ${n.covers}: ${g.covers.join(sep)}</small></div>
        <div class="doc-t" role="table"><div class="doc-r dl hd" role="row"><span>#</span><span>${n.cDel}</span><span>${n.cDesc}</span></div>${g.dl.map((q, qi) => `<div class="doc-r dl" role="row"><span>3.${gi + 1}.${qi + 1}</span><span>${q[0]}</span><span>${q[1]}</span></div>`).join('')}</div></div>`).join('')}</section>
    <section class="doc-s"><h4><i>4</i>${n.d4}</h4><p class="doc-note">${n.d4n}</p><ol class="mx-path">${d.path.map((p, k) => `<li><span class="pn">0${k + 1}</span><b>${p.t}</b><p>${p.d}</p></li>`).join('')}</ol></section>
    <section class="doc-s"><h4><i>5</i>${n.d5}</h4><ul class="doc-as">${n.assume.map(q => `<li>${q}</li>`).join('')}</ul></section>
    <section class="doc-s doc-next"><h4><i>6</i>${n.d6}</h4><div class="mx-send"><p>${n.nextT}</p>${btn({ href: '#contact', label: n.send, attrs: 'data-route="contact" id="mxsend"' })}</div></section>
  </article>`;
}
function pageNeed() {
  const t = T(), n = t.needPg, N = state.need;
  if (N.step > 0 && N.i == null) N.step = 0;
  if (N.step > 1 && !N.sel.size) N.step = 1;
  return `
<section class="phero"><div class="wrap">${crumb(t.nav.need)}<span class="eyebrow rv">${n.eyebrow}</span>
  <h1 class="h1 rvh" id="h1" style="margin:16px 0 22px">${words(n.title, 1)}</h1><p class="lead rv">${n.lead}</p></div></section>
<section class="section" style="padding-top:20px"><div class="wrap"><div class="wz rv" id="wz">
  <ol class="wz-steps" aria-label="${n.steps.join(' / ')}">${n.steps.map((l, k) => `<li data-s="${k}"><span class="wn">0${k + 1}</span><b>${l}</b></li>`).join('')}<i class="wz-prog" aria-hidden="true"></i></ol>
  <div class="wz-stage" id="wzs" aria-live="polite">${needPane(N.step)}</div>
  <div class="wz-bar">${btn({ label: n.back, cls: 'ghost wz-back', noicon: true, attrs: 'id="wzb"' })}<span class="wz-hint" id="wzh"></span>${btn({ label: n.next, cls: 'wz-next', attrs: 'id="wzn"' })}</div>
</div></div></section>`;
}
function initNeed() {
  const t = T(), n = t.needPg, a = t.about, N = state.need, st = $('#wzs'), bar = $('#wz');
  let busy = false;
  const upd = () => {
    $$('.wz-steps li', bar).forEach((li, k) => { li.classList.toggle('on', k === N.step); li.classList.toggle('done', k < N.step); });
    bar.style.setProperty('--wzp', (N.step / 2 * 100) + '%');
    const ok = N.step === 0 ? N.i != null : (N.step === 1 ? N.sel.size > 0 : true);
    const nx = $('#wzn'), bk = $('#wzb');
    bk.style.visibility = N.step === 0 ? 'hidden' : 'visible';
    nx.style.display = N.step === 2 ? 'none' : '';
    nx.disabled = !ok; nx.setAttribute('aria-disabled', String(!ok));
    $('#wzh').textContent = N.step === 0 ? (ok ? '' : n.h1) : (N.step === 1 ? (ok ? '' : n.h2) : '');
  };
  const go = s => {
    if (busy || s === N.step) return; busy = true; N.step = s;
    const apply = () => { st.innerHTML = needPane(s); upd(); st.classList.remove('swap'); busy = false; if (s === 2) initPath(); const top = bar.getBoundingClientRect().top + scrollY - 110; if (scrollY > top) window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' }); };
    if (reduce) { apply(); return; }
    st.classList.add('swap'); setTimeout(apply, 220);
  };
  const initPath = () => {
    const ol = $('.mx-path', st); if (!ol) return; const ns = $$('.pn', ol); if (ns.length < 2) return;
    const o = ol.getBoundingClientRect(), r0 = ns[0].getBoundingClientRect(), r1 = ns[ns.length - 1].getBoundingClientRect();
    const x0 = r0.left - o.left + r0.width / 2, x1 = r1.left - o.left + r1.width / 2;
    ol.style.setProperty('--pl', Math.min(x0, x1).toFixed(1) + 'px'); ol.style.setProperty('--pw', Math.abs(x1 - x0).toFixed(1) + 'px');
    ol.style.setProperty('--px', (x0 - 5).toFixed(1) + 'px'); ol.style.setProperty('--pd', (x1 - x0).toFixed(1) + 'px'); ol.style.setProperty('--py', (r0.top - o.top + r0.height / 2 - 5).toFixed(1) + 'px');
  };
  upd(); if (N.step === 2) initPath();
  $('#wzn').addEventListener('click', () => { if (!$('#wzn').disabled) go(N.step + 1); });
  $('#wzb').addEventListener('click', () => go(N.step - 1));
  st.addEventListener('click', e => {
    const o = e.target.closest('.wz-opt');
    if (o) { const k = +o.dataset.i; if (N.i !== k) { N.i = k; N.sel = new Set(); } $$('.wz-opt', st).forEach(b => b.setAttribute('aria-checked', String(b === o))); upd(); return; }
    const nd = e.target.closest('.nd');
    if (nd) { const k = +nd.dataset.k, on = !N.sel.has(k); on ? N.sel.add(k) : N.sel.delete(k); nd.setAttribute('aria-checked', String(on)); upd(); return; }
    if (e.target.closest('#mxsend')) {
      const x = a.aud[N.i], tr = new Set(); [...N.sel].forEach(q => x.needs[q].s.forEach(r => tr.add(svcRef(r).k)));
      state.pref = tr.size === 1 ? String([...tr][0]) : (tr.size > 1 ? 'pack' : null);
      state.prefMsg = N.sel.size ? mxText(N.i, N.sel) : null;
      state.prefOrg = N.i !== 3;
    }
  });
  addEventListener('resize', initPath, { signal: state.ac.signal });
}
function initAbout() {
  if (!hasG || reduce) return;
  gsap.to('.greek', { xPercent: state.lang === 'ar' ? 8 : -8, ease: 'none', scrollTrigger: { trigger: '.name-st', start: 'top bottom', end: 'bottom top', scrub: true } });
  const cells = $$('.chain div'); gsap.from(cells, { yPercent: 40, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.chain', start: 'top 85%', once: true } });
}

/* ---- contact ---- */
function initContact() {
  const t = T(), c = t.contact, f = c.form, form = $('#pform'); let pick = state.pref;
  $$('[data-chip]', form).forEach(b => b.addEventListener('click', () => { pick = pick === b.dataset.chip ? null : b.dataset.chip; state.pref = pick; $$('[data-chip]', form).forEach(x => x.setAttribute('aria-checked', String(x.dataset.chip === pick))); }));
  const osw = $('#orgsw', form), ow = $('#orgwrap', form), oin = $('[name=org]', form);
  const pf = { org: state.prefOrg }; state.prefMsg = null; state.prefOrg = false;
  osw.addEventListener('click', () => {
    const on = osw.getAttribute('aria-checked') !== 'true';
    osw.setAttribute('aria-checked', String(on)); ow.classList.toggle('open', on); ow.inert = !on; oin.required = on;
    if (on) setTimeout(() => oin.focus({ preventScroll: true }), reduce ? 0 : 420); else { oin.value = ''; $('[data-f=org]', form).classList.remove('err'); }
  });
  if (pf.org) osw.click();
  const val = () => {
    let ok = true; const q = n => $(`[name=${n}]`, form), set = (n, bad) => { $(`[data-f=${n}]`, form).classList.toggle('err', bad); if (bad) ok = false; };
    set('name', !q('name').value.trim()); set('phone', !/^\+?\d{9,15}$/.test(q('phone').value.replace(/[\s-]/g, ''))); set('email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q('email').value.trim())); set('org', osw.getAttribute('aria-checked') === 'true' && !oin.value.trim()); set('msg', !q('msg').value.trim());
    return ok;
  };
  $$('input,textarea', form).forEach(el => el.addEventListener('input', () => el.closest('.field').classList.remove('err')));
  form.addEventListener('submit', e => {
    e.preventDefault(); if (!val()) { const er = $('.field.err', form); if (er && hasG) gsap.fromTo(er, { x: -8 }, { x: 0, duration: .5, ease: 'elastic.out(1,.3)' }); return; }
    if (!form.dataset.go) { const sb = $('.btn[type=submit]', form); if (sb) sb.classList.add('loading'); form.dataset.go = '1'; setTimeout(() => form.requestSubmit(), reduce ? 0 : 850); return; }
    const L = c.mailLabels, v = n => $(`[name=${n}]`, form).value.trim();
    const tr = pick === 'pack' ? f.pack : (pick != null && t.tracks[+pick] ? t.tracks[+pick].name : '-');
    const body = `${L.name}: ${v('name')}\n${L.org}: ${v('org') || '-'}\n${L.email}: ${v('email')}\n${L.phone}: ${v('phone') || '-'}\n${L.track}: ${tr}\n\n${L.msg}:\n${v('msg')}`;
    const href = `mailto:info@praxia.sa?subject=${encodeURIComponent(c.mailSubject + ' - ' + v('name'))}&body=${encodeURIComponent(body)}`;
    const box = $('#formbox');
    box.innerHTML = `<div class="card done"><div class="ico r" style="width:60px;height:60px">${ic('check', '')}</div><h2 class="h3">${c.done.title}</h2>
      <p style="color:var(--muted)">${c.done.text} <b class="ltr" dir="ltr">info@praxia.sa</b></p><pre dir="auto">${body.replace(/</g, '&lt;')}</pre>
      <div class="acts">${btn({ href, label: c.done.open })}${btn({ label: c.done.copy, cls: 'ghost', attrs: 'id="cp"' })}${btn({ label: c.done.edit, cls: 'ghost', noicon: true, attrs: 'id="ed"' })}</div></div>`;
    if (hasG) gsap.from(box.firstElementChild, { y: 30, opacity: 0, duration: .8, ease: 'power3.out' });
    $('#cp').addEventListener('click', async () => { try { await navigator.clipboard.writeText(body); } catch (er) { const ta = document.createElement('textarea'); ta.value = body; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e2) {} ta.remove(); } $('#cp .lbl').innerHTML = `<span>${c.done.copied}</span><span aria-hidden="true">${c.done.copied}</span>`; });
    $('#ed').addEventListener('click', () => mount('contact', { silent: true, keepScroll: true }));
  });
}

/* ======================================================
   ROUTER
   ====================================================== */
const pages = { home: pageHome, products: pageProducts, about: pageAbout, need: pageNeed, contact: pageContact };
const docTitle = r => { const t = T(); const i = TRACK_ROUTES.indexOf(r); if (i > -1) return t.tracks[i].title; return ({ home: state.lang === 'ar' ? 'براكسيا | قيمة تُضاف في كل مرحلة، وأثر مستدام' : 'Praxia | Value added at every stage, and lasting impact', products: (t.nav.products) + ' | ' + t.meta.brand, about: t.nav.about + ' | ' + t.meta.brand, need: t.nav.need + ' | ' + t.meta.brand, contact: t.nav.contact + ' | ' + t.meta.brand })[r]; };

function teardown() {
  if (state.ctx) { state.ctx.revert(); state.ctx = null; }
  if (state.ac) state.ac.abort(); state.ac = new AbortController();
  if (state.bg) { state.bg.destroy(); state.bg = null; }
  if (hasG) { ScrollTrigger.getAll().forEach(s => s.kill()); }
}
function render(route, keepScroll) {
  teardown();
  const y = keepScroll ? scrollY : 0;
  state.route = route; markActive(); document.title = docTitle(route);
  const ti = TRACK_ROUTES.indexOf(route);
  $('#view').innerHTML = ti > -1 ? pageTrack(ti) : pages[route]();
  const run = () => {
    initCommon();
    if (route === 'home') initHome(); else if (ti > -1) initTrack(ti); else if (route === 'products') initProducts(); else if (route === 'about') initAbout(); else if (route === 'need') initNeed(); else if (route === 'contact') initContact();
    if (route !== 'home' && hasG && !reduce) { const h = $('#h1'); if (h && h.classList.contains('rvh') === false) { /* handled */ } }
  };
  if (hasG) { state.ctx = gsap.context(run, $('#view')); ScrollTrigger.refresh(); } else run();
  if (y) requestAnimationFrame(() => window.scrollTo(0, y)); else window.scrollTo(0, 0);
  placeThumbs();
}
const routeFromHash = () => { const h = location.hash.replace('#', ''); return ROUTES.includes(h) ? h : 'home'; };
async function mount(route, o = {}) {
  if (state.busy) return; state.busy = true;
  const view = $('#view'), soft = hasG && !o.silent && !o.first && !reduce;
  try {
    if (soft) await gsap.to(view, { opacity: 0, duration: .2, ease: 'power1.in' });
    if (o.first && hasG && window.PXLoading) gsap.globalTimeline.pause();
    render(route, o.keepScroll);
    if (o.first) { if (window.PXLoader) await window.PXLoader.ready(); if (hasG) gsap.globalTimeline.resume(); }
    else if (soft) { await gsap.to(view, { opacity: 1, duration: .5, ease: 'power2.out' }); gsap.set(view, { clearProps: 'opacity' }); }
  } finally { state.busy = false; }
  if (location.hash.replace('#', '') !== (route === 'home' ? location.hash.replace('#', '') : route) && ROUTES.includes(location.hash.replace('#', ''))) { /* a newer navigation happened */ mount(routeFromHash(), { silent: true }); }
}
addEventListener('hashchange', () => { const r = routeFromHash(); if (r !== state.route) mount(r); });

/* ---------- boot ---------- */
function boot() {
  document.documentElement.dataset.theme = state.theme; applyLangAttrs();
  document.body.insertAdjacentHTML('afterbegin', LOGO_DEFS);
  const cur = $('#curtain'); cur.innerHTML = `<svg viewBox="0 0 753 732" aria-hidden="true"><use href="#lg-mark"/></svg>`;
  /* the curtain always uses the brand dark: logo P must be ivory on it */
  cur.querySelector('svg').style.setProperty('--logo-p', '#F8F7F0');
  renderChrome();
  const go = () => mount(routeFromHash(), { first: true });
  (document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 800))]) : Promise.resolve()).then(go);
  if (document.fonts) document.fonts.ready.then(() => { placeThumbs(); hasG && ScrollTrigger.refresh(); });
  addEventListener('load', () => { placeThumbs(); hasG && ScrollTrigger.refresh(); });
}
boot();
})();
