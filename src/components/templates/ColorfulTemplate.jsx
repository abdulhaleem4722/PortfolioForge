import { splitTech, getLinks } from '../../utils/helpers'

export default function ColorfulTemplate({ data }) {
const { personal, about, skills, projects, education, social } = data
  const links = getLinks(social)

  return (
    <div className="bg-white text-slate-800 rounded-2xl shadow-xl overflow-hidden">
      <div className="bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 text-white p-8">
        <h1 className="text-3xl font-extrabold">{personal.name || 'Your Name'}</h1>
        <p className="font-medium mt-1 text-white/90">{personal.title || 'Your Title'}</p>
        <p className="text-sm mt-1 text-white/80">
          {[personal.email, personal.location].filter(Boolean).join(' • ')}
        </p>
      </div>

      <div className="p-8">
        <h2 className="text-lg font-bold text-purple-600">About Me</h2>
        <p className="mt-2 text-slate-600 whitespace-pre-line">
          {about || 'Your about section will appear here.'}
        </p>

        {skills.length > 0 && (
          <>
            <h2 className="mt-6 text-lg font-bold text-purple-600">Skills</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="px-3 py-1 rounded-full bg-gradient-to-r from-fuchsia-100 to-indigo-100 text-purple-700 text-sm font-medium">{s}</span>
              ))}
            </div>
          </>
        )}

        {projects.length > 0 && (
          <>
            <h2 className="mt-6 text-lg font-bold text-purple-600">Projects</h2>
            <div className="mt-2 grid gap-4 sm:grid-cols-2">
              {projects.map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-purple-50 border border-purple-100">
                  <h3 className="font-bold">{p.title || 'Untitled Project'}</h3>
                  {p.description && <p className="mt-1 text-sm text-slate-600 whitespace-pre-line">{p.description}</p>}
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {splitTech(p.tech).map((t, i) => (
                      <span key={t + i} className="px-2 py-0.5 rounded bg-white text-xs text-purple-700">{t}</span>
                    ))}
                  </div>
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" className="inline-block mt-2 text-sm font-medium text-fuchsia-600 hover:underline">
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
    <h2 className="mt-6 text-lg font-bold text-purple-600">Education</h2>
    <div className="mt-2 space-y-3">
      {education.map((e) => (
        <div key={e.id} className="pl-3 border-l-4 border-fuchsia-400">
          <h3 className="font-bold">{e.degree || 'Degree'}</h3>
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
            <h2 className="mt-6 text-lg font-bold text-purple-600">Connect</h2>
            <div className="mt-2 flex flex-wrap gap-3">
              {links.map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noreferrer" className="px-4 py-1.5 rounded-full bg-purple-600 text-white text-sm capitalize hover:bg-purple-500">
                  {name}
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}