import { Plus, Trash2 } from 'lucide-react'
import usePortfolio from '../../hooks/usePortfolio'
import FormField from './FormField'

export default function ExperienceForm() {
  const { data, addItem, updateItem, removeItem } = usePortfolio()
  const experience = data.experience || []

  const handleAdd = () =>
    addItem('experience', { role: '', company: '', period: '', description: '' })

  return (
    <section className="p-6 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Experience</h2>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium transition"
        >
          <Plus size={16} /> Add Experience
        </button>
      </div>

      {experience.length === 0 && (
        <p className="text-sm text-slate-500">No experience added yet.</p>
      )}

      {experience.map((exp, index) => (
        <div
          key={exp.id}
          className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Position {index + 1}</span>
            <button
              type="button"
              onClick={() => removeItem('experience', exp.id)}
              className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 transition"
              aria-label="Delete experience"
            >
              <Trash2 size={16} />
            </button>
          </div>

          <FormField
            label="Role"
            value={exp.role}
            onChange={(v) => updateItem('experience', exp.id, 'role', v)}
            placeholder="Frontend Developer Intern"
          />
          <FormField
            label="Company"
            value={exp.company}
            onChange={(v) => updateItem('experience', exp.id, 'company', v)}
            placeholder="Company name"
          />
          <FormField
            label="Period"
            value={exp.period}
            onChange={(v) => updateItem('experience', exp.id, 'period', v)}
            placeholder="Jun 2025 - Aug 2025"
          />
          <FormField
            label="Description"
            textarea
            value={exp.description}
            onChange={(v) => updateItem('experience', exp.id, 'description', v)}
            placeholder="What you worked on and achieved..."
          />
        </div>
      ))}
    </section>
  )
}