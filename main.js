// Aidin Yaseri — portfolio home page. No framework, no build step.
import './shared.js';
import { chapters } from './chapters.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GH_USER = 'AidinYaseri';

/* =========================================================
   i18n (EN / FR)
   ========================================================= */
const FR = {
  'nav.work': 'projets', 'nav.log': 'qui suis-je', 'nav.shell': 'terminal', 'nav.contact': 'contact',
  'hero.status': 'disponible pour un stage',
  'hero.lede': 'Étudiant en informatique à Montréal. Je crée des logiciels qui touchent au monde réel — <em class="serif">diagnostic automobile</em>, <em class="serif">télémétrie GPS</em>, applis full-stack et jeux web livrés sans aucun fichier d’asset.',
  'hero.scroll': 'défile pour accélérer',
  'work.title': 'projets',
  'cta.k': 'les 6 projets · chacun a une démo jouable', 'cta.t': 'Voir tous les projets',
  'log.title': 'qui suis-je',
  'log.1.when': '2025 → auj.', 'log.1.role': 'Propriétaire / Fondateur',
  'log.1.body': 'Démarré une entreprise mobile de détaillage et atteint environ 30 clients réguliers la première année dans le Grand Montréal. Je gère tout : tarifs, rendez-vous, facturation, image de marque, site web et publicités.',
  'log.2.when': '2024 → auj.', 'log.2.role': 'D.E.C. en informatique',
  'log.2.body': 'Programmation web, développement d’applications, bases de données, programmation de jeux et sécurité, avec beaucoup de projets d’équipe.',
  'log.3.when': 'étés 2023 et 2024', 'log.3.role': 'Moniteur de camp de jour',
  'log.3.body': 'Animé des activités quotidiennes pour des groupes allant jusqu’à 30 enfants, au sein d’une équipe d’environ 25 moniteurs, en assurant la sécurité de tous.',
  'stack.title': '// fiche technique', 'stack.lang': 'langages', 'stack.web': 'web', 'stack.data': 'données', 'stack.tools': 'outils', 'stack.cert': 'certifs',
  'shell.title': 'essaie le terminal',
  'contact.pre': '// à la recherche d’un stage en développement logiciel',
  'contact.big': 'Construisons', 'contact.em': 'quelque chose.',
  'footer.built': 'fait main : shader WebGL, aucun framework',
};
/* =========================================================
   Featured projects (data comes from chapters.js)
   ========================================================= */
const FEATURED = ['battery', 'tracky', 'obd', 'adopt'];
function renderFeatured() {
  const fr = document.documentElement.lang === 'fr';
  const L = x => (x && typeof x === 'object') ? (x[fr ? 'fr' : 'en'] ?? x.en) : x;
  $('#feat').innerHTML = FEATURED.map(id => chapters.find(c => c.id === id)).map(c => `<li class="feat-i">
    <span class="feat-n mono">${c.n}</span>
    <div class="feat-body">
      <h3><a href="project.html?p=${c.id}">${L(c.name)}</a></h3>
      <p>${L(c.sub)}</p>
      <ul class="feat-tags mono" aria-label="${fr ? 'technologies' : 'tech stack'}">${L(c.stack).split(' · ').map(t => `<li>${t}</li>`).join('')}</ul>
    </div>
    <div class="feat-links mono">
      ${c.play ? `<a class="feat-play" href="${c.play}" target="_blank" rel="noopener">▶ ${fr ? 'jouer' : 'play it'} ↗</a>` : ''}
      <a href="project.html?p=${c.id}">${fr ? 'détails + démo' : 'details + demo'} →</a>
      ${c.url ? `<a href="${c.url}" target="_blank" rel="noopener">${fr ? 'code source' : 'source code'} ↗</a>` : ''}
    </div>
  </li>`).join('');
}

const EN = {};
$$('[data-i18n]').forEach(el => { EN[el.dataset.i18n] = el.innerHTML; });
let lang = localStorage.getItem('lang') || (navigator.language?.startsWith('fr') ? 'fr' : 'en');

function applyLang(l) {
  lang = l; localStorage.setItem('lang', l);
  document.documentElement.lang = l;
  const dict = l === 'fr' ? FR : EN;
  $$('[data-i18n]').forEach(el => { const v = dict[el.dataset.i18n]; if (v) el.innerHTML = v; });
  $('#lang').innerHTML = l === 'fr' ? 'FR<b>/</b>EN' : 'EN<b>/</b>FR';
  renderFeatured();
}
function toggleLang() {
  const next = lang === 'en' ? 'fr' : 'en';
  if (document.startViewTransition && !reduced) document.startViewTransition(() => applyLang(next));
  else applyLang(next);
}
$('#lang').addEventListener('click', toggleLang);
if (lang === 'fr') applyLang('fr'); else renderFeatured();

/* =========================================================
   Boot: fake OBD-II handshake
   ========================================================= */
const BOOT = [
  ['> ATZ', ''], ['ELM327 v2.3', 'ok'], ['> ATSP0   protocol: auto', ''], ['SEARCHING...', ''],
  ['ISO 15765-4 CAN (11/500)', 'ok'], ['> 0100   supported PIDs', ''], ['ECU: aidin.yaseri // CS @ JAC', 'ok'],
  ['> 03     read stored DTCs', ''], ['P0000  no faults found', 'ok'], ['> RPM    idle 850', ''], ['ignition ▸ ready', 'hot'],
];
async function boot() {
  const log = $('#boot-log'), bar = $('.boot-bar span'), el = $('#boot');
  const seen = sessionStorage.getItem('booted');
  let skip = reduced || !!seen;
  const doSkip = () => { skip = true; };
  addEventListener('keydown', doSkip, { once: true });
  el.addEventListener('pointerdown', doSkip, { once: true });
  for (let i = 0; i < BOOT.length && !skip; i++) {
    const [t, c] = BOOT[i];
    log.innerHTML += (c ? `<span class="${c}">${t}</span>` : t) + '\n';
    bar.style.width = `${((i + 1) / BOOT.length) * 100}%`;
    await new Promise(r => setTimeout(r, 35 + Math.random() * 40));
  }
  sessionStorage.setItem('booted', '1');
  el.classList.add('done');
  document.body.classList.remove('booting');
  document.body.classList.add('hero-ready');
  $$('.hero .scramble').forEach((s, i) => setTimeout(() => scramble(s), 150 + i * 120));
  setTimeout(() => el.remove(), 700);
}
document.body.classList.add('booting');
boot();

/* =========================================================
   Text scramble
   ========================================================= */
const GLYPHS = '!<>-_\\/[]{}—=+*^?#01ΔΣλ';
function scramble(el, text = el.dataset.text || el.textContent) {
  if (reduced) { el.textContent = text; return; }
  let frame = 0;
  const q = [...text].map((ch, i) => ({ ch, start: Math.floor(Math.random() * 10), end: 10 + i * 3 + Math.floor(Math.random() * 10) }));
  cancelAnimationFrame(el._raf);
  const tick = () => {
    let out = '', done = 0;
    for (const p of q) {
      if (frame >= p.end) { out += p.ch; done++; }
      else if (frame >= p.start) out += `<span class="gl">${GLYPHS[(Math.random() * GLYPHS.length) | 0]}</span>`;
      else out += p.ch;
    }
    el.innerHTML = out;
    if (done < q.length) { frame++; el._raf = requestAnimationFrame(tick); }
  };
  tick();
}
$$('.hero .scramble').forEach(s => s.addEventListener('pointerenter', () => scramble(s)));

/* =========================================================
   Scroll: tachometer, velocity, active nav
   ========================================================= */
const tach = $('.tach'), rpm = $('#rpm');
// tick marks around the arc
(() => {
  const gt = $('.tach-ticks'), NS = 'http://www.w3.org/2000/svg';
  for (let i = 0; i <= 8; i++) {
    const a = (-135 + i * 270 / 8) * Math.PI / 180;
    const l = document.createElementNS(NS, 'line');
    l.setAttribute('x1', 60 + Math.sin(a) * 38); l.setAttribute('y1', 60 - Math.cos(a) * 38);
    l.setAttribute('x2', 60 + Math.sin(a) * 33); l.setAttribute('y2', 60 - Math.cos(a) * 33);
    gt.appendChild(l);
  }
})();
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? scrollY / max : 0;
  document.documentElement.style.setProperty('--p', p.toFixed(4));
  rpm.textContent = (0.85 + p * 7.15).toFixed(1);
  tach.classList.toggle('redline', p > .78);
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const navLinks = $$('.hud-nav a');
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main > section[id]').forEach(s => navIO.observe(s));

// fallback reveal for browsers without scroll-driven animations
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  io.unobserve(e.target);
}), { threshold: .2 });
$$('.reveal').forEach(el => io.observe(el));

/* =========================================================
   Clock
   ========================================================= */
const clock = $('#clock');
const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
const tick = () => { clock.textContent = 'MTL ' + fmt.format(new Date()); };
tick(); setInterval(tick, 1000);
$('#year').textContent = new Date().getFullYear();

/* =========================================================
   GitHub: live repo list for the shell's `repos` command (fetched on demand)
   ========================================================= */
const rtf = (d) => {
  const days = Math.round((Date.now() - new Date(d)) / 864e5);
  if (days < 1) return 'today'; if (days < 30) return `${days}d ago`;
  const mo = Math.round(days / 30); return mo < 12 ? `${mo}mo ago` : `${Math.round(mo / 12)}y ago`;
};
let REPOS = null;
async function getRepos() {
  if (REPOS) return REPOS;
  const r = await fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=100&sort=pushed`);
  if (!r.ok) throw new Error(r.status);
  return (REPOS = (await r.json()).filter(x => !x.fork));
}

/* =========================================================
   Terminal
   ========================================================= */
const out = $('#term-out'), input = $('#term-input');
const hist = []; let hIdx = 0;
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const print = (html = '') => { out.insertAdjacentHTML('beforeend', html + '\n'); out.scrollTop = out.scrollHeight; };
const go = id => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });

const CMDS = {
  help: () => print(
`<span class="h">available commands</span>
  <span class="k">whoami</span>      who is this
  <span class="k">ls</span>          list projects
  <span class="k">open</span> &lt;n&gt;    open project n on GitHub
  <span class="k">repos</span>       live list from the GitHub API
  <span class="k">skills</span>      the stack
  <span class="k">contact</span>     how to reach me
  <span class="k">obd</span>         run a diagnostic scan
  <span class="k">lang</span>        switch EN / FR
  <span class="k">redline</span>     you'll see
  <span class="k">clear</span>       clear the screen`),
  whoami: () => print(`Aidin Yaseri — CS student @ John Abbott College, Montréal.
Founder of Apex Esthétique Auto. Fluent EN / FR.
Looking for a <span class="h">software development internship</span>.`),
  ls: () => PROJECTS.forEach((p, i) => print(`<span class="k">${i + 1}</span>  ${p.name.padEnd(18)} <span style="color:var(--mute)">${p.tech}</span>`)),
  open: n => { const p = PROJECTS[+n - 1]; if (!p) return print('usage: open &lt;1-' + PROJECTS.length + '&gt;'); print(`opening ${p.name}…`); window.open(p.url, '_blank', 'noopener'); },
  repos: async () => {
    print('<span style="color:var(--mute)">GET api.github.com/users/' + GH_USER + '/repos …</span>');
    let list;
    try { list = await getRepos(); } catch { return print('could not reach GitHub, try again later'); }
    list.forEach(r => print(`  ${esc(r.name).padEnd(30)} <span class="k">${esc(r.language || '—').padEnd(11)}</span> ${rtf(r.pushed_at)}`));
  },
  skills: () => print(`<span class="h">lang </span> C# Python TypeScript JavaScript Swift SQL Bash PowerShell
<span class="h">web  </span> React Blazor ASP.NET-Core Three.js Vite
<span class="h">data </span> SQL-Server PostgreSQL MySQL MongoDB EF-Core
<span class="h">tools</span> Git Docker Keycloak Arduino OBD-II`),
  contact: () => print(`mail     <a href="mailto:aidiny2000@gmail.com">aidiny2000@gmail.com</a>
github   <a href="https://github.com/AidinYaseri" target="_blank" rel="noopener">github.com/AidinYaseri</a>
linkedin <a href="https://www.linkedin.com/in/aidin-yaseri/" target="_blank" rel="noopener">linkedin.com/in/aidin-yaseri</a>`),
  obd: async () => {
    const steps = ['connecting to ECU', 'reading PIDs', 'checking DTCs', 'checking motivation'];
    for (const s of steps) { print(`  ${s}…`); await new Promise(r => setTimeout(r, 380)); }
    print(`<span class="k">✓ P0000</span> no faults. candidate is ready for an internship.`);
  },
  lang: () => { toggleLang(); print('lang → ' + lang); },
  redline: () => { toggleRedline(); print(document.body.classList.contains('redline') ? '<span class="h">⚠ redline engaged</span>' : 'back to idle'); },
  clear: () => { out.innerHTML = ''; },
  sudo: () => print('nice try.'),
  'rm': () => print('not on my portfolio.'),
};
const PROJECTS = [
  { name: 'The Last Battery', tech: 'Three.js / TS', url: 'https://github.com/AidinYaseri/The-Last-Battery-' },
  { name: 'The Last Battery (play)', tech: 'live game', url: 'https://aidinyaseri.github.io/The-Last-Battery-/' },
  { name: 'Tracky', tech: 'Swift / SwiftUI', url: 'https://github.com/AidinYaseri/TrackYourDrag' },
  { name: 'Animal Adoption', tech: '.NET / Azure', url: 'https://github.com/AidinYaseri/Team-5-Web-Programming' },
  { name: 'CarSync', tech: 'Python / OBD-II', url: 'https://github.com/AidinYaseri/Obd_project' },
  { name: 'Finance Tracker', tech: 'TypeScript', url: 'https://github.com/AidinYaseri/Webll-Final-Finance-Tracker' },
  { name: 'Score Keeper', tech: 'JavaScript', url: 'https://aidinyaseri.github.io/Soccer-Score-keeper/' },
  { name: 'Sales Map', tech: 'JavaScript / Vite', url: 'https://github.com/AidinYaseri/Sales_map_WPA' },
];
async function run(line) {
  const [cmd, ...args] = line.trim().split(/\s+/);
  print(`<span class="prompt">guest@aidin:~$</span> <span class="c">${esc(line)}</span>`);
  if (!cmd) return;
  const fn = CMDS[cmd.toLowerCase()];
  if (fn) await fn(...args); else print(`command not found: ${esc(cmd)} — try <span class="k">help</span>`);
}
print(`<span class="h">aidin-os</span> 1.0 · type <span class="k">help</span> to start`);
input.addEventListener('keydown', e => {
  if (e.key === 'Enter') { const v = input.value; input.value = ''; if (v.trim()) { hist.push(v); hIdx = hist.length; } run(v); }
  else if (e.key === 'ArrowUp') { if (hIdx > 0) input.value = hist[--hIdx]; e.preventDefault(); }
  else if (e.key === 'ArrowDown') { input.value = hist[++hIdx] ?? ''; if (hIdx > hist.length) hIdx = hist.length; }
  else if (e.key === 'Tab') { e.preventDefault(); const m = Object.keys(CMDS).find(k => k.startsWith(input.value)); if (m) input.value = m; }
});
$('#term').addEventListener('click', () => input.focus({ preventScroll: true }));

/* =========================================================
   Command palette (Ctrl/Cmd + K)
   ========================================================= */
const dlg = $('#cmdk'), ci = $('#cmdk-input'), cl = $('#cmdk-list');
const ACTIONS = [
  { t: 'Go to Projects', k: 'section', f: () => go('work') },
  { t: 'See every project', k: 'page', f: () => { location.href = 'project.html'; } },
  { t: 'Go to Who am I', k: 'section', f: () => go('log') },
  { t: 'Go to Shell', k: 'section', f: () => { go('shell'); setTimeout(() => input.focus({ preventScroll: true }), 600); } },
  { t: 'Go to Contact', k: 'section', f: () => go('contact') },
  ...PROJECTS.map(p => ({ t: 'Open ' + p.name, k: 'project', f: () => window.open(p.url, '_blank', 'noopener') })),
  { t: 'Email Aidin', k: 'contact', f: () => { location.href = 'mailto:aidiny2000@gmail.com'; } },
  { t: 'Copy email address', k: 'contact', f: () => navigator.clipboard?.writeText('aidiny2000@gmail.com') },
  { t: 'GitHub profile', k: 'link', f: () => window.open('https://github.com/AidinYaseri', '_blank', 'noopener') },
  { t: 'LinkedIn profile', k: 'link', f: () => window.open('https://www.linkedin.com/in/aidin-yaseri/', '_blank', 'noopener') },
  { t: 'Switch language EN / FR', k: 'pref', f: toggleLang },
  { t: 'Toggle redline mode', k: 'fun', f: () => toggleRedline() },
];
let sel = 0, shown = ACTIONS;
const fuzzy = (q, s) => { q = q.toLowerCase(); s = s.toLowerCase(); let i = 0; for (const c of s) if (c === q[i]) i++; return i === q.length; };
function renderCmd() {
  shown = ACTIONS.filter(a => fuzzy(ci.value, a.t));
  sel = Math.min(sel, Math.max(0, shown.length - 1));
  cl.innerHTML = shown.map((a, i) => `<li role="option" id="cmd-${i}" aria-selected="${i === sel}" data-i="${i}">${a.t}<small>${a.k}</small></li>`).join('') || '<li class="none">no match</li>';
  if (shown.length) { ci.setAttribute('aria-activedescendant', 'cmd-' + sel); $('#cmd-' + sel)?.scrollIntoView({ block: 'nearest' }); }
  else ci.removeAttribute('aria-activedescendant');
}
function openCmd() { ci.value = ''; sel = 0; renderCmd(); dlg.showModal(); ci.focus(); }
function runCmd(i) { const a = shown[i]; if (!a) return; dlg.close(); a.f(); }
$('#cmdk-open').addEventListener('click', openCmd);
ci.addEventListener('input', () => { sel = 0; renderCmd(); });
ci.addEventListener('keydown', e => {
  if (!shown.length) return;
  if (e.key === 'ArrowDown') { sel = (sel + 1) % shown.length; renderCmd(); e.preventDefault(); }
  if (e.key === 'ArrowUp') { sel = (sel - 1 + shown.length) % shown.length; renderCmd(); e.preventDefault(); }
  if (e.key === 'Enter') runCmd(sel);
});
cl.addEventListener('pointermove', e => { const li = e.target.closest('li[data-i]'); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; renderCmd(); } });
cl.addEventListener('click', e => { const li = e.target.closest('li[data-i]'); if (li) runCmd(+li.dataset.i); });
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg.open ? dlg.close() : openCmd(); }
});

/* =========================================================
   Konami → redline mode
   ========================================================= */
function toggleRedline() {
  document.body.classList.toggle('redline');
  $$('.hero .scramble').forEach(s => scramble(s));
}
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let kpos = 0;
addEventListener('keydown', e => {
  if (!e.key || e.target.matches('input, select, textarea')) return;
  kpos = (e.key.toLowerCase() === KONAMI[kpos].toLowerCase()) ? kpos + 1 : (e.key === KONAMI[0] ? 1 : 0);
  if (kpos === KONAMI.length) { kpos = 0; toggleRedline(); }
});

console.log('%cAY_%c  hey, you opened the console. try the shell section, or Ctrl+K.', 'color:#ff5a1f;font:700 20px monospace', 'color:#8a8c92');
