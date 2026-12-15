import { Plus, Trash2 } from 'lucide-react'
import usePortfolio from '../../hooks/usePortfolio'
import FormField from './FormField'
import ProjectImageUpload from './ProjectImageUpload'

export default function ProjectsForm() {
  const { data, addItem, updateItem, removeItem } = usePortfolio()

  const handleAdd = () =>
    addItem('projects', { title: '', description: '', link: '', tech: '', image: '' })

  return (
    <section className="p-6 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Projects</h2>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium transition"
        >
          <Plus size={16} /> Add Project
        </button>
      </div>

      {data.projects.length === 0 && (
        <p className="text-sm text-slate-500">
          No projects added yet. Click &quot;Add Project&quot; to get started.
        </p>
      )}

      {data.projects.map((project, index) => (
        <div
          key={project.id}
          className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">
              Project {index + 1}
            </span>
            <button
              type="button"
              onClick={() => removeItem('projects', project.id)}
              className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 transition"
              aria-label="Delete project"
            >
              <Trash2 size={16} />
            </button>
          </div>

          <FormField
            label="Title"
            value={project.title}
            onChange={(v) => updateItem('projects', project.id, 'title', v)}
            placeholder="PortfolioForge"
          />
          <ProjectImageUpload project={project} />
          <FormField
            label="Description"
            textarea
            value={project.description}
            onChange={(v) => updateItem('projects', project.id, 'description', v)}
            placeholder="Briefly describe what this project does..."
          />
          <FormField
            label="Tech Stack (comma separated)"
            value={project.tech}
            onChange={(v) => updateItem('projects', project.id, 'tech', v)}
            placeholder="React, Tailwind, Node.js"
          />
          <FormField
            label="Project Link"
            value={project.link}
            onChange={(v) => updateItem('projects', project.id, 'link', v)}
            placeholder="https://github.com/username/repo"
          />
        </div>
      ))}
    </section>
  )
}