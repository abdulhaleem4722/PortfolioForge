import { Plus, Trash2 } from 'lucide-react'
import usePortfolio from '../../hooks/usePortfolio'
import FormField from './FormField'

export default function EducationForm() {
  const { data, addItem, updateItem, removeItem } = usePortfolio()

  const handleAdd = () =>
    addItem('education', { school: '', degree: '', year: '' })

  return (
    <section className="p-6 rounded-2xl bgbg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Education</h2>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium transition"
        >
          <Plus size={16} /> Add Education
        </button>
      </div>

      {data.education.length === 0 && (
        <p className="text-sm text-slate-500">Abhi koi education add nahi hui.</p>
      )}

      {data.education.map((edu, index) => (
        <div
          key={edu.id}
          className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-400">
              Education {index + 1}
            </span>
            <button
              type="button"
              onClick={() => removeItem('education', edu.id)}
              className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 transition"
              aria-label="Delete education"
            >
              <Trash2 size={16} />
            </button>
          </div>

          <FormField
            label="School / University"
            value={edu.school}
            onChange={(v) => updateItem('education', edu.id, 'school', v)}
            placeholder="Mehran University"
          />
          <FormField
            label="Degree"
            value={edu.degree}
            onChange={(v) => updateItem('education', edu.id, 'degree', v)}
            placeholder="BS Software Engineering"
          />
          <FormField
            label="Year"
            value={edu.year}
            onChange={(v) => updateItem('education', edu.id, 'year', v)}
            placeholder="2024 - 2028"
          />
        </div>
      ))}
    </section>
  )
}