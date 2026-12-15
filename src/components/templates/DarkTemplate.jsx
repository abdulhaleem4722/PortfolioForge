import { splitTech, getLinks } from '../../utils/helpers'

export default function DarkTemplate({ data }) {
const { personal, about, skills, projects, education, social } = data
  const links = getLinks(social)

  return (
    <div className="bg-black text-slate-200 p-8 rounded-2xl shadow-xl border border-slate-800">
      <h1 className="text-4xl font-extrabold text-white">{personal.name || 'Your Name'}</h1>
      <p className="text-emerald-400 font-mono mt-1">{'> '}{personal.title || 'Your Title'}</p>
      <p className="text-sm text-slate-500 mt-1 font-mono">
        {[personal.email, personal.location].filter(Boolean).join(' | ')}
      </p>

      <h2 className="mt-8 text-emerald-400 font-mono text-sm">// about</h2>
      <p className="mt-2 text-slate-400 whitespace-pre-line">
        {about || 'Your about section will appear here.'}
      </p>

      {skills.length > 0 && (
        <>
          <h2 className="mt-8 text-emerald-400 font-mono text-sm">// skills</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="px-3 py-1 rounded border border-emerald-500/40 text-emerald-300 text-sm font-mono">{s}</span>
            ))}
          </div>
        </>
      )}

      {projects.length > 0 && (
        <>
          <h2 className="mt-8 text-emerald-400 font-mono text-sm">// projects</h2>
          <div className="mt-2 space-y-4">
            {projects.map((p) => (
              <div key={p.id} className="p-4 rounded-lg bg-slate-900 border border-slate-800">
                <h3 className="font-semibold text-white">{p.title || 'Untitled Project'}</h3>
                {p.description && <p className="mt-1 text-sm text-slate-400 whitespace-pre-line">{p.description}</p>}
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {splitTech(p.tech).map((t, i) => (
                    <span key={t + i} className="px-2 py-0.5 rounded bg-slate-800 text-xs text-emerald-300 font-mono">{t}</span>
                  ))}
                </div>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer" className="inline-block mt-2 text-sm text-emerald-400 hover:underline">
                    View Project →
                  </a>
                )}
              </div>
            ))}
          </div>
        </>
      )}


{education.length > 0 && (
  <>
    <h2 className="mt-8 text-emerald-400 font-mono text-sm">// education</h2>
    <div className="mt-2 space-y-3">
      {education.map((e) => (
        <div key={e.id}>
          <h3 className="font-semibold text-white">{e.degree || 'Degree'}</h3>
          <p className="text-sm text-slate-400 font-mono">
            {[e.school, e.year].filter(Boolean).join(' | ')}
          </p>
        </div>
      ))}
    </div>
  </>
)}
      {links.length > 0 && (
        <>
          <h2 className="mt-8 text-emerald-400 font-mono text-sm">// links</h2>
          <div className="mt-2 flex flex-wrap gap-4">
            {links.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline capitalize">
                {name}
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  )
}