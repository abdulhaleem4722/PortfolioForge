import { splitTech, getLinks } from '../../utils/helpers'

export default function MinimalTemplate({ data }) {
const { personal, about, skills, projects, education, social } = data
  const links = getLinks(social)

  return (
    <div className="bg-white text-slate-800 p-8 rounded-2xl shadow-xl">
      <h1 className="text-3xl font-bold">{personal.name || 'Your Name'}</h1>
      <p className="text-indigo-600 font-medium mt-1">{personal.title || 'Your Title'}</p>
      <p className="text-sm text-slate-500 mt-1">
        {[personal.email, personal.location].filter(Boolean).join(' • ')}
      </p>

      <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-400">About</h2>
      <p className="mt-2 text-slate-600 whitespace-pre-line">
        {about || 'Your about section will appear here.'}
      </p>

      {skills.length > 0 && (
        <>
          <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-400">Skills</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s} className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm">{s}</span>
            ))}
          </div>
        </>
      )}

      {projects.length > 0 && (
        <>
          <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-400">Projects</h2>
          <div className="mt-2 space-y-4">
            {projects.map((p) => (
              <div key={p.id} className="p-4 rounded-xl border border-slate-200">
                <h3 className="font-semibold">{p.title || 'Untitled Project'}</h3>
                {p.description && <p className="mt-1 text-sm text-slate-600 whitespace-pre-line">{p.description}</p>}
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {splitTech(p.tech).map((t, i) => (
                    <span key={t + i} className="px-2 py-0.5 rounded bg-slate-100 text-xs text-slate-600">{t}</span>
                  ))}
                </div>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer" className="inline-block mt-2 text-sm text-indigo-600 hover:underline">
                    View Project
                  </a>
                )}
              </div>
            ))}
          </div>
        </>
      )}

{education.length > 0 && (
  <>
    <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-400">Education</h2>
    <div className="mt-2 space-y-3">
      {education.map((e) => (
        <div key={e.id}>
          <h3 className="font-semibold">{e.degree || 'Degree'}</h3>
          <p className="text-sm text-slate-600">
            {[e.school, e.year].filter(Boolean).join(' • ')}
          </p>
        </div>
      ))}
    </div>
  </>
)}
      {links.length > 0 && (
        <>
          <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-400">Links</h2>
          <div className="mt-2 flex flex-wrap gap-4">
            {links.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline capitalize">
                {name}
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  )
}