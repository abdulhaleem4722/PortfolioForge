import usePortfolio from '../hooks/usePortfolio'

export default function PreviewCard() {
  const { data } = usePortfolio()
  const { personal, about } = data

  return (
    <div className="rounded-2xl bg-white text-slate-800 p-8 shadow-xl min-h-[300px]">
      <h1 className="text-3xl font-bold">
        {personal.name || 'Your Name'}
      </h1>
      <p className="text-indigo-600 font-medium mt-1">
        {personal.title || 'Your Title'}
      </p>
      <p className="text-sm text-slate-500 mt-1">
        {[personal.email, personal.location].filter(Boolean).join(' • ')}
      </p>

      <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-400">
        About
      </h2>
      <p className="mt-2 text-slate-600 whitespace-pre-line">
        {about || 'Your about section will appear here.'}
      </p>
    </div>
  )
}