import usePortfolio from '../../hooks/usePortfolio'
import { templates } from '../templates'

export default function TemplateSwitcher() {
  const { data, setTemplate } = usePortfolio()

  return (
    <section className="p-6 rounded-2xl bgbg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Template</h2>
      <div className="grid grid-cols-3 gap-3">
        {Object.entries(templates).map(([key, { label }]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTemplate(key)}
            className={`py-2.5 rounded-lg text-sm font-medium border transition ${
              data.template === key
                ? 'bg-indigo-500 border-indigo-400 text-white'
                : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-500'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  )
}