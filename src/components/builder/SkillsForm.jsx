import { useState } from 'react'
import { X } from 'lucide-react'
import usePortfolio from '../../hooks/usePortfolio'

export default function SkillsForm() {
  const { data, addSkill, removeSkill } = usePortfolio()
  const [input, setInput] = useState('')

  const handleAdd = () => {
    addSkill(input)
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAdd()
    }
  }

  return (
    <section className="p-6 rounded-2xl bgbg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Skills</h2>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. React (Enter dabao)"
          className="flex-1 px-4 py-2.5 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-400 transition"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="px-5 py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white font-medium transition"
        >
          Add
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {data.skills.length === 0 && (
          <p className="text-sm text-slate-500">Abhi koi skill add nahi hui.</p>
        )}
        {data.skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-sm"
          >
            {skill}
            <button
              type="button"
              onClick={() => removeSkill(skill)}
              className="p-0.5 rounded-full hover:bg-indigo-500/30"
              aria-label={`Remove ${skill}`}
            >
              <X size={14} />
            </button>
          </span>
        ))}
      </div>
    </section>
  )
}