// User ka text HTML mein safely daalne ke liye (XSS se bachav)
const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

// Sirf http/https links allow, "javascript:" jaise links block
const safeUrl = (u = '') => (/^https?:\/\//i.test(u.trim()) ? esc(u.trim()) : '')

const themes = {
  minimal: {
    bg: '#f1f5f9', card: '#ffffff', text: '#1e293b', muted: '#64748b',
    accent: '#4f46e5', chip: '#eef2ff', chipText: '#4338ca', border: '#e2e8f0',
    font: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", header: '',
  },
  dark: {
    bg: '#000000', card: '#0a0a0a', text: '#e2e8f0', muted: '#94a3b8',
    accent: '#34d399', chip: '#064e3b', chipText: '#6ee7b7', border: '#1e293b',
    font: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", header: '',
  },
  colorful: {
    bg: '#faf5ff', card: '#ffffff', text: '#1e293b', muted: '#64748b',
    accent: '#9333ea', chip: '#f3e8ff', chipText: '#7e22ce', border: '#e9d5ff',
    font: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    header: 'linear-gradient(90deg, #d946ef, #a855f7, #6366f1)',
  },
}

const splitTech = (tech = '') => tech.split(',').map((t) => t.trim()).filter(Boolean)

export function generatePortfolioHtml(data) {
  const { personal, about, skills, projects, education, social, template } = data
  const t = themes[template] || themes.minimal
  const name = esc(personal.name || 'Your Name')

  const section = (title, body) =>
    body ? `<section><h2>${title}</h2>${body}</section>` : ''

  const skillsHtml = skills.length
    ? `<div class="chips">${skills.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>`
    : ''

  const projectsHtml = projects
    .map((p) => {
      const link = safeUrl(p.link)
      return `<div class="item">
        <h3>${esc(p.title || 'Untitled Project')}</h3>
        ${p.description ? `<p>${esc(p.description)}</p>` : ''}
        <div class="chips small">${splitTech(p.tech).map((x) => `<span class="chip">${esc(x)}</span>`).join('')}</div>
        ${link ? `<a href="${link}" target="_blank" rel="noopener noreferrer">View Project</a>` : ''}
      </div>`
    })
    .join('')

  const educationHtml = education
    .map(
      (e) => `<div class="item">
        <h3>${esc(e.degree || 'Degree')}</h3>
        <p>${esc([e.school, e.year].filter(Boolean).join(' • '))}</p>
      </div>`
    )
    .join('')

  const linksHtml = Object.entries(social)
    .filter(([, url]) => safeUrl(url))
    .map(([label, url]) => `<a class="link" href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`)
    .join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${name} | Portfolio</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 32px 16px; background: ${t.bg}; color: ${t.text}; font-family: ${t.font}; line-height: 1.6; }
  .card { max-width: 800px; margin: 0 auto; background: ${t.card}; border: 1px solid ${t.border}; border-radius: 16px; overflow: hidden; }
  header { padding: 40px; ${t.header ? `background: ${t.header}; color: #fff;` : ''} }
  header h1 { margin: 0; font-size: 2.2rem; }
  header .title { margin: 4px 0 0; font-weight: 600; color: ${t.header ? '#fff' : t.accent}; }
  header .contact { margin: 4px 0 0; font-size: 0.9rem; color: ${t.header ? 'rgba(255,255,255,.85)' : t.muted}; }
  main { padding: 0 40px 40px; }
  h2 { margin: 32px 0 8px; font-size: 0.85rem; letter-spacing: .08em; text-transform: uppercase; color: ${t.accent}; }
  h3 { margin: 0; font-size: 1.05rem; }
  p { margin: 4px 0; color: ${t.muted}; white-space: pre-line; }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
  .chip { padding: 4px 12px; border-radius: 999px; background: ${t.chip}; color: ${t.chipText}; font-size: 0.85rem; }
  .small .chip { padding: 2px 8px; font-size: 0.75rem; border-radius: 6px; }
  .item { padding: 16px; margin-top: 12px; border: 1px solid ${t.border}; border-radius: 12px; }
  a { color: ${t.accent}; text-decoration: none; }
  a:hover { text-decoration: underline; }
  .item a { display: inline-block; margin-top: 8px; font-size: 0.9rem; }
  .link { margin-right: 16px; text-transform: capitalize; }
  footer { padding: 16px; text-align: center; font-size: 0.8rem; color: ${t.muted}; border-top: 1px solid ${t.border}; }
  @media (max-width: 600px) { header { padding: 28px 20px; } main { padding: 0 20px 28px; } }
</style>
</head>
<body>
  <div class="card">
    <header>
      <h1>${name}</h1>
      <p class="title">${esc(personal.title || 'Your Title')}</p>
      <p class="contact">${esc([personal.email, personal.location].filter(Boolean).join(' • '))}</p>
    </header>
    <main>
      ${section('About', about ? `<p>${esc(about)}</p>` : '')}
      ${section('Skills', skillsHtml)}
      ${section('Projects', projectsHtml)}
      ${section('Education', educationHtml)}
      ${section('Links', linksHtml)}
    </main>
    <footer>Generated with PortfolioForge</footer>
  </div>
</body>
</html>`
}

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