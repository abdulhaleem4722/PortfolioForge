import { Mail, MapPin, ArrowUpRight } from 'lucide-react'
import { splitTech, getLinks } from '../../utils/helpers'
import Avatar from './Avatar'

function Heading({ children }) {
  return (
    <h2 className="flex items-center gap-3 text-lg font-bold text-white">
      <span className="font-mono text-emerald-400">#</span>
      {children}
      <span className="h-px flex-1 bg-white/10" />
    </h2>
  )
}

export default function DarkTemplate({ data }) {
  const { personal, about, skills, projects, education, social } = data
  const links = getLinks(social)

  return (
    <div className="@container relative overflow-hidden rounded-2xl bg-[#0b0f1a] text-slate-300 shadow-xl ring-1 ring-white/10">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />

      {/* Hero */}
      <header className="relative flex flex-col gap-6 px-8 pb-8 pt-12 @xl:flex-row @xl:items-center">
        <Avatar
          name={personal.name}
          photo={personal.photo}
          className="h-24 w-24 shrink-0 rounded-2xl bg-emerald-500/10 text-2xl text-emerald-300 ring-1 ring-emerald-400/30"
        />
        <div>
          <p className="font-mono text-sm text-emerald-400">Hello, I&apos;m</p>
          <h1 className="text-3xl font-extrabold tracking-tight text-white @xl:text-4xl">
            {personal.name || 'Your Name'}
          </h1>
          <p className="mt-1 text-lg text-slate-400">{personal.title || 'Your Title'}</p>

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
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
            <div className="mt-4 flex flex-wrap gap-2">
              {links.map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm capitalize text-slate-200 transition hover:border-emerald-400/50 hover:text-emerald-300"
                >
                  {name} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="relative space-y-10 px-8 pb-12 pt-4">
        <section className="space-y-3">
          <Heading>About</Heading>
          <p className="whitespace-pre-line leading-relaxed text-slate-400">
            {about || 'Write a short professional summary to introduce yourself here.'}
          </p>
        </section>

        {skills.length > 0 && (
          <section className="space-y-3">
            <Heading>Skills</Heading>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-sm text-emerald-300"
                >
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
                  className="flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-emerald-400/40"
                >
                  <h3 className="font-semibold text-white">{p.title || 'Untitled Project'}</h3>
                  {p.description && (
                    <p className="mt-2 flex-1 whitespace-pre-line text-sm leading-relaxed text-slate-400">
                      {p.description}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {splitTech(p.tech).map((t, i) => (
                      <span key={t + i} className="font-mono text-xs text-emerald-400">
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-emerald-400 hover:underline"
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
            <ol className="ml-2 space-y-6 border-l border-white/10">
              {education.map((e) => (
                <li key={e.id} className="relative ml-6">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-emerald-400 ring-4 ring-[#0b0f1a]" />
                  <h3 className="font-semibold text-white">{e.degree || 'Degree'}</h3>
                  <p className="font-mono text-sm text-slate-500">
                    {[e.school, e.year].filter(Boolean).join(' | ')}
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