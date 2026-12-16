// ---------- Safety helpers (user ka input HTML mein safely daalne ke liye) ----------
const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

// Sirf http/https links allow, "javascript:" jaise links block
const safeUrl = (u = '') => (/^https?:\/\//i.test(String(u).trim()) ? esc(String(u).trim()) : '')

// Sirf apni banai hui base64 images allow
const safeImg = (s = '') =>
  /^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(s) ? s : ''

const splitTech = (tech = '') => tech.split(',').map((t) => t.trim()).filter(Boolean)

// ---------- Themes ----------
const themes = {
  minimal: {
    split: false,
    vars: {
      bg: '#ffffff', bgAlt: '#f8fafc', text: '#334155', muted: '#475569', subtle: '#64748b',
      heading: '#0f172a', accent: '#4f46e5', btn: '#4f46e5', btnHover: '#6366f1', btnText: '#ffffff',
      card: '#ffffff', border: '#e2e8f0', cardHover: '#c7d2fe',
      chip: '#eef2ff', chipText: '#4338ca', chipBorder: 'transparent',
      tag: '#f1f5f9', tagText: '#475569',
      nav: 'rgba(255,255,255,.85)', hero: 'linear-gradient(180deg,#eef2ff,#ffffff)',
      blobA: 'rgba(165,180,252,.45)', blobB: 'rgba(240,171,252,.35)',
      avatarBg: '#4f46e5', avatarText: '#ffffff', avatarRing: '#ffffff',
      grad: 'linear-gradient(90deg,#4f46e5,#d946ef)',
      footer: '#0f172a', footerText: '#94a3b8', footerHead: '#ffffff',
      input: '#ffffff', inputText: '#0f172a', inputBorder: '#cbd5e1',
      fontHead: 'inherit',
    },
  },
  dark: {
    split: true,
    vars: {
      bg: '#0b0f1a', bgAlt: 'rgba(255,255,255,.02)', text: '#94a3b8', muted: '#94a3b8', subtle: '#64748b',
      heading: '#ffffff', accent: '#34d399', btn: '#10b981', btnHover: '#34d399', btnText: '#020617',
      card: 'rgba(255,255,255,.03)', border: 'rgba(255,255,255,.1)', cardHover: 'rgba(52,211,153,.45)',
      chip: 'rgba(52,211,153,.1)', chipText: '#6ee7b7', chipBorder: 'rgba(52,211,153,.3)',
      tag: 'rgba(255,255,255,.05)', tagText: '#6ee7b7',
      nav: 'rgba(11,15,26,.85)', hero: 'linear-gradient(180deg,rgba(16,185,129,.12),transparent)',
      blobA: 'rgba(16,185,129,.22)', blobB: 'rgba(6,182,212,.16)',
      avatarBg: 'rgba(16,185,129,.12)', avatarText: '#6ee7b7', avatarRing: 'rgba(52,211,153,.4)',
      grad: 'linear-gradient(90deg,#6ee7b7,#67e8f9)',
      footer: '#05070d', footerText: '#64748b', footerHead: '#ffffff',
      input: 'rgba(255,255,255,.05)', inputText: '#ffffff', inputBorder: 'rgba(255,255,255,.12)',
      fontHead: "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace",
    },
  },
  colorful: {
    split: true,
    vars: {
      bg: '#fafaf9', bgAlt: '#ffffff', text: '#44403c', muted: '#57534e', subtle: '#78716c',
      heading: '#1c1917', accent: '#b45309', btn: '#1c1917', btnHover: '#44403c', btnText: '#ffffff',
      card: '#ffffff', border: '#e7e5e4', cardHover: '#fcd34d',
      chip: '#fffbeb', chipText: '#92400e', chipBorder: '#fde68a',
      tag: '#f5f5f4', tagText: '#57534e',
      nav: 'rgba(250,250,249,.85)', hero: 'linear-gradient(135deg,#fffbeb,#fafaf9,#f5f5f4)',
      blobA: 'rgba(252,211,77,.3)', blobB: 'rgba(214,211,209,.45)',
      avatarBg: '#1c1917', avatarText: '#fde68a', avatarRing: '#ffffff',
      grad: 'linear-gradient(90deg,#1c1917,#b45309)',
      footer: '#1c1917', footerText: '#a8a29e', footerHead: '#ffffff',
      input: '#ffffff', inputText: '#1c1917', inputBorder: '#d6d3d1',
      fontHead: "Georgia,'Times New Roman',serif",
    },
  },
}

const cssVars = (v) =>
  Object.entries(v)
    .map(([k, val]) => `--${k}:${val};`)
    .join('')

// ---------- Page generator ----------
export function generatePortfolioHtml(data) {
  const { personal, about, skills, projects, social, template } = data
  const education = data.education || []
  const experience = data.experience || []
  const theme = themes[template] || themes.minimal

  const name = personal.name || 'Your Name'
  const firstName = name.trim().split(/\s+/)[0] || 'Portfolio'
  const email = (personal.email || '').trim()
  const roles = (personal.title || 'Your Title').split(',').map((r) => r.trim()).filter(Boolean)
  const links = Object.entries(social).filter(([, url]) => safeUrl(url))
  const photo = safeImg(personal.photo)
  const posX = Number(personal.photoX ?? 50)
  const posY = Number(personal.photoY ?? 50)
  const zoom = Number(personal.photoZoom ?? 1)

  const initials =
    name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || 'PF'

  const sections = [
    { id: 'about', label: 'About', show: true },
    { id: 'skills', label: 'Skills', show: skills.length > 0 },
    { id: 'experience', label: 'Experience', show: experience.length > 0 },
    { id: 'projects', label: 'Projects', show: projects.length > 0 },
    { id: 'education', label: 'Education', show: education.length > 0 },
    { id: 'contact', label: 'Contact', show: true },
  ].filter((s) => s.show)

  const altClass = (id) => (sections.findIndex((s) => s.id === id) % 2 === 1 ? ' alt' : '')

  const stats = [
    ['Projects', projects.length],
    ['Skills', skills.length],
    ['Experience', experience.length],
    ['Education', education.length],
  ].filter(([, n]) => n > 0)

  const avatarHtml = photo
    ? `<div class="avatar"><img src="${photo}" alt="${esc(name)}" style="object-position:${posX}% ${posY}%;transform:scale(${zoom});transform-origin:${posX}% ${posY}%"></div>`
    : `<div class="avatar initials">${esc(initials)}</div>`

  const aboutShort = about
    ? about.length > 180
      ? about.slice(0, 180).trim() + '...'
      : about
    : 'Add a short summary about yourself to introduce your work here.'

  const section = (id, eyebrow, title, body) => `
  <section id="${id}" class="section${altClass(id)}">
    <div class="container">
      <div class="reveal"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2></div>
      <div class="body">${body}</div>
    </div>
  </section>`

  const aboutBody = `
    <div class="about-grid">
      <div class="reveal">
        <p class="pre">${esc(about || 'Write a short professional summary in the builder to introduce yourself here.')}</p>
        ${email || personal.location ? `<div class="meta">
          ${email ? `<p>✉ ${esc(email)}</p>` : ''}
          ${personal.location ? `<p>📍 ${esc(personal.location)}</p>` : ''}
        </div>` : ''}
      </div>
      ${stats.length ? `<div class="stats">${stats
        .map(([label, n], i) => `<div class="stat reveal" style="transition-delay:${i * 100}ms"><b>${n}</b><span>${label}</span></div>`)
        .join('')}</div>` : ''}
    </div>`

  const skillsBody = `<div class="chips">${skills
    .map((s, i) => `<span class="chip reveal" style="transition-delay:${Math.min(i, 12) * 60}ms">${esc(s)}</span>`)
    .join('')}</div>`

  const experienceBody = `<ol class="timeline">${experience
    .map(
      (e, i) => `<li class="reveal" style="transition-delay:${i * 100}ms">
        <span class="dot"></span>
        <p class="period">${esc(e.period || 'Period')}</p>
        <h3>${esc(e.role || 'Role')}</h3>
        <p class="company">${esc(e.company || 'Company')}</p>
        ${e.description ? `<p class="pre desc">${esc(e.description)}</p>` : ''}
      </li>`
    )
    .join('')}</ol>`

  const projectsBody = `<div class="grid2">${projects
    .map((p, i) => {
      const img = safeImg(p.image)
      const link = safeUrl(p.link)
      return `<article class="card reveal" style="transition-delay:${(i % 2) * 120}ms">
        ${img ? `<div class="shot"><img src="${img}" alt="${esc(p.title || 'Project screenshot')}"></div>` : ''}
        <div class="card-body">
          <div class="card-top"><span class="folder">📁</span>${link ? `<a class="open" href="${link}" target="_blank" rel="noopener noreferrer" aria-label="Open project">↗</a>` : ''}</div>
          <h3>${esc(p.title || 'Untitled Project')}</h3>
          ${p.description ? `<p class="pre desc">${esc(p.description)}</p>` : ''}
          <div class="tags">${splitTech(p.tech).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        </div>
      </article>`
    })
    .join('')}</div>`

  const educationBody = `<div class="grid2">${education
    .map(
      (e, i) => `<div class="card edu reveal" style="transition-delay:${(i % 2) * 120}ms">
        <span class="cap">🎓</span>
        <div><h3>${esc(e.degree || 'Degree')}</h3>
        <p>${esc(e.school || '')}</p>
        ${e.year ? `<p class="small">${esc(e.year)}</p>` : ''}</div>
      </div>`
    )
    .join('')}</div>`

  const contactBody = `
    <div class="about-grid">
      <div class="reveal">
        <p>Have a project in mind or want to collaborate? Send me a message and I will get back to you as soon as possible.</p>
        <div class="meta">
          ${email ? `<p>✉ ${esc(email)}</p>` : ''}
          ${personal.location ? `<p>📍 ${esc(personal.location)}</p>` : ''}
        </div>
      </div>
      <div class="reveal" style="transition-delay:150ms">
        ${email ? `<form id="contact-form" data-email="${esc(email)}">
          <input id="cf-name" placeholder="Your name" autocomplete="name">
          <textarea id="cf-msg" rows="5" placeholder="Your message"></textarea>
          <button type="submit" class="btn">Send message</button>
        </form>` : `<p class="small">No email address was provided.</p>`}
      </div>
    </div>`

  const navLinks = sections.map((s) => `<a href="#${s.id}">${s.label}</a>`).join('')
  const footerLinks = links
    .map(([label, url]) => `<a href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`)
    .join('')
  const heroLinks = links
    .map(([label, url]) => `<a href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`)
    .join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(name)} | Portfolio</title>
<meta name="description" content="${esc(roles.join(', '))} portfolio of ${esc(name)}">
<style>
:root{${cssVars(theme.vars)}}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:var(--bg);color:var(--text);line-height:1.65;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
h1,h2,h3{font-family:var(--fontHead);color:var(--heading);line-height:1.2}
.container{max-width:1024px;margin:0 auto;padding:0 24px}
.pre{white-space:pre-line}
.small{font-size:.85rem;color:var(--subtle)}

/* Navbar */
nav{position:sticky;top:0;z-index:50;background:var(--nav);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid var(--border)}
.nav-inner{display:flex;align-items:center;justify-content:space-between;height:64px}
.brand{font-weight:700;font-size:1.15rem;color:var(--heading);font-family:var(--fontHead)}
.brand span{color:var(--accent)}
.links{display:flex;gap:4px}
.links a{padding:8px 12px;border-radius:8px;font-size:.9rem;font-weight:500;color:var(--muted);transition:.2s}
.links a:hover{color:var(--accent);background:var(--chip)}
.burger{display:none;background:none;border:0;font-size:1.5rem;color:var(--heading);cursor:pointer;padding:4px 8px}

/* Hero */
.hero{position:relative;overflow:hidden;background:var(--hero);scroll-margin-top:64px}
.blob{position:absolute;border-radius:50%;filter:blur(64px);pointer-events:none;animation:float 8s ease-in-out infinite}
.blob.a{width:288px;height:288px;left:-80px;top:40px;background:var(--blobA)}
.blob.b{width:320px;height:320px;right:-64px;bottom:0;background:var(--blobB);animation-delay:-4s}
.hero-inner{position:relative;display:flex;gap:40px;padding:96px 24px;max-width:1024px;margin:0 auto}
.hero.center .hero-inner{flex-direction:column;align-items:center;text-align:center}
.hero.split .hero-inner{flex-direction:row;align-items:center;justify-content:space-between}
.hero.split .avatar{order:2;width:240px;height:240px;font-size:3.5rem;animation:float 8s ease-in-out infinite}
.hero.center .avatar{width:128px;height:128px;font-size:2.5rem}
.avatar{flex-shrink:0;border-radius:50%;overflow:hidden;background:var(--avatarBg);color:var(--avatarText);box-shadow:0 0 0 4px var(--avatarRing),0 20px 40px rgba(0,0,0,.18)}
.avatar img{width:100%;height:100%;object-fit:cover}
.avatar.initials{display:flex;align-items:center;justify-content:center;font-weight:700}
.eyebrow{font-size:.8rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--accent)}
.hero h1{margin-top:12px;font-size:clamp(2.4rem,6vw,3.8rem);font-weight:800;letter-spacing:-.02em;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.role{margin-top:16px;min-height:2rem;font-size:clamp(1.2rem,3vw,1.6rem);font-weight:500;color:var(--heading)}
.role .tw{color:var(--accent)}
.cursor{display:inline-block;width:2px;height:1em;margin-left:2px;background:currentColor;transform:translateY(3px);animation:blink 1s step-end infinite}
.lead{margin-top:16px;max-width:560px;color:var(--muted)}
.hero.center .lead{margin-left:auto;margin-right:auto}
.cta{margin-top:32px;display:flex;flex-wrap:wrap;gap:12px}
.hero.center .cta,.hero.center .hero-links{justify-content:center}
.btn{display:inline-block;border:0;cursor:pointer;font:inherit;font-size:.9rem;font-weight:600;padding:12px 24px;border-radius:12px;background:var(--btn);color:var(--btnText);transition:.2s}
.btn:hover{background:var(--btnHover);transform:translateY(-1px)}
.btn.outline{background:transparent;color:var(--heading);border:1px solid var(--border)}
.btn.outline:hover{border-color:var(--accent);color:var(--accent);background:transparent}
.hero-links{margin-top:24px;display:flex;flex-wrap:wrap;gap:20px;font-size:.9rem;font-weight:500;color:var(--subtle)}
.hero-links a:hover{color:var(--accent)}

/* Sections */
.section{padding:80px 0;scroll-margin-top:64px}
.section.alt{background:var(--bgAlt)}
.section h2{margin-top:8px;font-size:clamp(1.8rem,4vw,2.4rem);font-weight:700;letter-spacing:-.01em}
.body{margin-top:40px}
.about-grid{display:grid;grid-template-columns:1.4fr 1fr;gap:40px}
.meta{margin-top:24px;font-size:.9rem;color:var(--subtle);display:grid;gap:8px}
.stats{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-content:start}
.stat{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:20px;text-align:center}
.stat b{display:block;font-size:2rem;font-weight:800;color:var(--accent)}
.stat span{font-size:.75rem;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--subtle)}
.chips{display:flex;flex-wrap:wrap;gap:12px}
.chip{display:inline-block;padding:8px 16px;border-radius:12px;background:var(--chip);color:var(--chipText);border:1px solid var(--chipBorder);font-size:.9rem;font-weight:500}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.card{background:var(--card);border:1px solid var(--border);border-radius:16px;overflow:hidden;transition:transform .3s,box-shadow .3s,border-color .3s,opacity .7s}
.card:hover{transform:translateY(-4px);border-color:var(--cardHover);box-shadow:0 14px 30px rgba(0,0,0,.12)}
.card-body{padding:24px}
.card-top{display:flex;justify-content:space-between;align-items:center;font-size:1.5rem}
.open{color:var(--subtle);font-size:1.3rem}
.open:hover{color:var(--accent)}
.card h3{margin-top:12px;font-size:1.1rem}
.desc{margin-top:8px;font-size:.9rem;color:var(--muted)}
.shot{height:192px;overflow:hidden}
.shot img{width:100%;height:100%;object-fit:cover;object-position:top;transition:transform .5s}
.card:hover .shot img{transform:scale(1.05)}
.tags{margin-top:16px;display:flex;flex-wrap:wrap;gap:8px}
.tag{padding:4px 10px;border-radius:6px;background:var(--tag);color:var(--tagText);font-size:.75rem;font-weight:500}
.edu{display:flex;gap:16px;padding:24px}
.edu .cap{font-size:1.8rem}
.edu p{margin-top:4px;font-size:.9rem;color:var(--muted)}
.timeline{list-style:none;margin-left:8px;border-left:1px solid var(--border)}
.timeline li{position:relative;margin-left:32px;padding-bottom:40px}
.timeline li:last-child{padding-bottom:0}
.dot{position:absolute;left:-39px;top:8px;width:12px;height:12px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 4px var(--chip)}
.period{font-size:.75rem;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--accent)}
.timeline h3{margin-top:4px;font-size:1.15rem}
.company{font-size:.9rem;color:var(--subtle)}
form{display:grid;gap:16px}
input,textarea{width:100%;font:inherit;font-size:.9rem;padding:12px 16px;border-radius:12px;border:1px solid var(--inputBorder);background:var(--input);color:var(--inputText);outline:none;transition:.2s}
input:focus,textarea:focus{border-color:var(--accent)}
form .btn{justify-self:start}

/* Footer */
footer{background:var(--footer);color:var(--footerText);padding:40px 0}
.foot{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between}
.foot strong{color:var(--footerHead)}
.foot small{display:block;margin-top:4px;font-size:.75rem}
.foot nav{position:static;background:none;border:0;backdrop-filter:none;display:flex;gap:20px;font-size:.9rem;text-transform:capitalize}
.foot nav a:hover{color:var(--footerHead)}

/* Animations */
.reveal{opacity:0;transform:translateY(32px);transition:opacity .7s ease-out,transform .7s ease-out}
.reveal.in{opacity:1;transform:none}
.card.reveal.in:hover{transform:translateY(-4px)}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-24px)}}
@keyframes blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .blob,.avatar{animation:none!important}
  .reveal{opacity:1;transform:none;transition:none}
}

/* Responsive */
@media (max-width:768px){
  .links{display:none;position:absolute;top:64px;left:0;right:0;flex-direction:column;background:var(--nav);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid var(--border);padding:12px 24px}
  nav.open .links{display:flex}
  .burger{display:block}
  .hero.split .hero-inner{flex-direction:column-reverse;text-align:center}
  .hero.split .avatar{width:176px;height:176px;font-size:2.8rem}
  .hero.split .cta,.hero.split .hero-links{justify-content:center}
  .hero.split .lead{margin-left:auto;margin-right:auto}
  .hero-inner{padding:64px 24px}
  .about-grid,.grid2{grid-template-columns:1fr}
  .section{padding:64px 0}
  .foot{flex-direction:column;text-align:center}
}
</style>
<noscript><style>.reveal{opacity:1;transform:none}</style></noscript>
</head>
<body>
  <nav id="nav">
    <div class="container nav-inner">
      <a class="brand" href="#home">${esc(firstName)}<span>.</span></a>
      <div class="links">${navLinks}</div>
      <button class="burger" id="burger" aria-label="Toggle menu">☰</button>
    </div>
  </nav>

  <header id="home" class="hero ${theme.split ? 'split' : 'center'}">
    <div class="blob a"></div><div class="blob b"></div>
    <div class="hero-inner">
      ${avatarHtml}
      <div class="reveal in">
        <p class="eyebrow">Hello, I'm</p>
        <h1>${esc(name)}</h1>
        <p class="role"><span class="tw" id="tw" data-roles="${esc(JSON.stringify(roles))}">${esc(roles[0] || '')}</span><span class="cursor"></span></p>
        <p class="lead">${esc(aboutShort)}</p>
        <div class="cta">
          ${projects.length ? '<a class="btn" href="#projects">View my work</a>' : ''}
          <a class="btn outline" href="#contact">Contact me</a>
        </div>
        ${heroLinks ? `<div class="hero-links">${heroLinks}</div>` : ''}
      </div>
    </div>
  </header>

  ${section('about', 'About me', 'Who I am', aboutBody)}
  ${skills.length ? section('skills', 'What I use', 'Skills &amp; Technologies', skillsBody) : ''}
  ${experience.length ? section('experience', 'Career', 'Experience', experienceBody) : ''}
  ${projects.length ? section('projects', 'Portfolio', 'Featured Projects', projectsBody) : ''}
  ${education.length ? section('education', 'Learning', 'Education', educationBody) : ''}
  ${section('contact', 'Get in touch', "Let's work together", contactBody)}

  <footer>
    <div class="container foot">
      <div>
        <strong>${esc(name)}</strong>
        <small>&copy; <span id="year"></span> All rights reserved. Built with PortfolioForge.</small>
      </div>
      <nav>${footerLinks}<a href="#home">Top ↑</a></nav>
    </div>
  </footer>

<script>
(function () {
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu
  var nav = document.getElementById('nav');
  document.getElementById('burger').addEventListener('click', function () { nav.classList.toggle('open'); });
  nav.querySelectorAll('.links a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); });
  });

  // Scroll reveal
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Typing animation
  var tw = document.getElementById('tw');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var roles = [];
  try { roles = JSON.parse(tw.getAttribute('data-roles')) || []; } catch (e) {}
  if (roles.length && !reduce && !(roles.length === 1 && roles[0].length === 0)) {
    var ri = 0, text = '', del = false;
    (function tick() {
      var word = roles[ri % roles.length];
      var doneTyping = !del && text === word;
      var doneDeleting = del && text === '';
      if (doneTyping && roles.length === 1) return;
      var delay = doneTyping ? 1500 : doneDeleting ? 300 : del ? 40 : 85;
      setTimeout(function () {
        if (doneTyping) del = true;
        else if (doneDeleting) { del = false; ri = (ri + 1) % roles.length; }
        else text = del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1);
        tw.textContent = text;
        tick();
      }, delay);
    })();
    tw.textContent = '';
  }

  // Contact form (opens the visitor's mail app)
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var who = document.getElementById('cf-name').value || 'a visitor';
      var msg = document.getElementById('cf-msg').value;
      window.location.href = 'mailto:' + form.getAttribute('data-email') +
        '?subject=' + encodeURIComponent('Portfolio inquiry from ' + who) +
        '&body=' + encodeURIComponent(msg);
    });
  }
})();
</script>
</body>
</html>`
}

// ---------- Download ----------
export function downloadPortfolio(data) {
  const html = generatePortfolioHtml(data)
  const blob = new Blob([html], { type: 'text/html' })
  const url = URL.createObjectURL(blob)

  const fileName =
    (data.personal.name || 'portfolio').trim().toLowerCase().replace(/\s+/g, '-') +
    '-portfolio.html'

  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  a.click()
  URL.revokeObjectURL(url)
}