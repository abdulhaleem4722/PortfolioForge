import { Mail, MapPin, ArrowUpRight } from 'lucide-react'
import { splitTech, getLinks } from '../../utils/helpers'
import Avatar from './Avatar'

function Heading({ children }) {
  return (
    <h2 className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
      {children}
      <span className="h-px flex-1 bg-slate-200" />
    </h2>
  )
}

export default function MinimalTemplate({ data }) {
  const { personal, about, skills, projects, education, social } = data
  const links = getLinks(social)

  return (
    <div className="@container overflow-hidden rounded-2xl bg-white text-slate-800 shadow-xl ring-1 ring-slate-200">
      {/* Hero */}
      <header className="bg-gradient-to-b from-indigo-50 to-white px-8 pt-12 pb-10 text-center">
        <Avatar
          name={personal.name}
          photo={personal.photo}
          className="mx-auto h-28 w-28 rounded-full bg-indigo-600 text-3xl text-white shadow-lg ring-4 ring-white"
        />
        <h1 className="mt-5 text-3xl font-bold tracking-tight @xl:text-4xl">
          {personal.name || 'Your Name'}
        </h1>
        <p className="mt-1 text-lg font-medium text-indigo-600">
          {personal.title || 'Your Title'}
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-slate-500">
          {personal.email && (
            <span className="inline-flex items-center gap-1.5">
              <Mail size={14} /> {personal.email}
            </span>
          )}
          {personal.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} /> {personal.location}
            </span>
          )}
        </div>

        {links.length > 0 && (
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {links.map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium capitalize text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
              >
                {name} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="space-y-10 px-8 pb-12 pt-4">
        <section className="space-y-3">
          <Heading>About</Heading>
          <p className="whitespace-pre-line leading-relaxed text-slate-600">
            {about || 'Write a short professional summary to introduce yourself here.'}
          </p>
        </section>

        {skills.length > 0 && (
          <section className="space-y-3">
            <Heading>Skills</Heading>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700">
                  {s}
                </span>
              ))}
            </div>
          </section>
        )}

        {projects.length > 0 && (
          <section className="space-y-4">
            <Heading>Projects</Heading>
            <div className="grid gap-4 @xl:grid-cols-2">
              {projects.map((p) => (
                <article
                  key={p.id}
                  className="flex flex-col rounded-xl border border-slate-200 p-5 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <h3 className="font-semibold text-slate-900">{p.title || 'Untitled Project'}</h3>
                  {p.description && (
                    <p className="mt-2 flex-1 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                      {p.description}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {splitTech(p.tech).map((t, i) => (
                      <span key={t + i} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:underline"
                    >
                      View project <ArrowUpRight size={14} />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section className="space-y-4">
            <Heading>Education</Heading>
            <ol className="ml-2 space-y-6 border-l border-slate-200">
              {education.map((e) => (
                <li key={e.id} className="relative ml-6">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-indigo-600 ring-4 ring-white" />
                  <h3 className="font-semibold text-slate-900">{e.degree || 'Degree'}</h3>
                  <p className="text-sm text-slate-500">
                    {[e.school, e.year].filter(Boolean).join(' • ')}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  )
}