import usePortfolio from '../hooks/usePortfolio'

export default function PreviewCard() {
  const { data } = usePortfolio()
  const { personal, about, skills, social } = data
  const links = Object.entries(social).filter(([, url]) => url)

  return (
    <div className="rounded-2xl bg-white text-slate-800 p-8 shadow-xl min-h-[300px]">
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
              <span key={s} className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm">
                {s}
              </span>
            ))}
          </div>
        </>
      )}

      {links.length > 0 && (
        <>
          <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-400">Links</h2>
          <div className="mt-2 flex flex-wrap gap-4">
            {links.map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="text-indigo-600 hover:underline capitalize"
              >
                {name}
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  )
}