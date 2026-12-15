import { Mail, MapPin, ArrowUpRight } from 'lucide-react'
import { splitTech, getLinks } from '../../utils/helpers'
import Avatar from './Avatar'

function SideTitle({ children }) {
  return (
    <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
      {children}
    </h2>
  )
}

function MainTitle({ children }) {
  return (
    <h2 className="mb-4 border-b-2 border-indigo-600 pb-2 text-sm font-bold uppercase tracking-[0.15em] text-slate-900">
      {children}
    </h2>
  )
}

export default function ColorfulTemplate({ data }) {
  const { personal, about, skills, projects, education, social } = data
  const links = getLinks(social)

  return (
    <div className="@container overflow-hidden rounded-2xl bg-white text-slate-800 shadow-xl ring-1 ring-slate-200">
      <div className="@2xl:grid @2xl:grid-cols-[17rem_1fr]">
        {/* Sidebar */}
        <aside className="space-y-8 bg-gradient-to-b from-slate-900 to-indigo-950 p-8 text-slate-200">
          <div className="text-center">
            <Avatar
              name={personal.name}
              photo={personal.photo}
              className="mx-auto h-28 w-28 rounded-full bg-indigo-500/20 text-3xl text-indigo-200 ring-4 ring-indigo-400/30"
            />
            <h1 className="mt-4 text-2xl font-bold text-white">{personal.name || 'Your Name'}</h1>
            <p className="mt-1 text-sm text-indigo-300">{personal.title || 'Your Title'}</p>
          </div>

          {(personal.email || personal.location) && (
            <div>
              <SideTitle>Contact</SideTitle>
              <ul className="space-y-2 break-all text-sm">
                {personal.email && (
                  <li className="flex items-start gap-2">
                    <Mail size={15} className="mt-0.5 shrink-0 text-indigo-300" /> {personal.email}
                  </li>
                )}
                {personal.location && (
                  <li className="flex items-start gap-2">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-indigo-300" /> {personal.location}
                  </li>
                )}
              </ul>
            </div>
          )}

          {skills.length > 0 && (
            <div>
              <SideTitle>Skills</SideTitle>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span key={s} className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {links.length > 0 && (
            <div>
              <SideTitle>Links</SideTitle>
              <ul className="space-y-2 text-sm">
                {links.map(([name, url]) => (
                  <li key={name}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 capitalize hover:text-indigo-300"
                    >
                      {name} <ArrowUpRight size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* Main */}
        <main className="space-y-9 p-8 @2xl:p-10">
          <section>
            <MainTitle>Profile</MainTitle>
            <p className="whitespace-pre-line leading-relaxed text-slate-600">
              {about || 'Write a short professional summary to introduce yourself here.'}
            </p>
          </section>

          {projects.length > 0 && (
            <section>
              <MainTitle>Projects</MainTitle>
              <div className="space-y-5">
                {projects.map((p) => (
                  <article key={p.id}>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-semibold text-slate-900">{p.title || 'Untitled Project'}</h3>
                      {p.link && (
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-indigo-600 hover:underline"
                        >
                          View <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                    {p.description && (
                      <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                        {p.description}
                      </p>
                    )}
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {splitTech(p.tech).map((t, i) => (
                        <span key={t + i} className="rounded bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {education.length > 0 && (
            <section>
              <MainTitle>Education</MainTitle>
              <div className="space-y-4">
                {education.map((e) => (
                  <div key={e.id}>
                    <h3 className="font-semibold text-slate-900">{e.degree || 'Degree'}</h3>
                    <p className="text-sm text-slate-500">
                      {[e.school, e.year].filter(Boolean).join(' • ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  )
}