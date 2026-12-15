import { useRef, useState } from 'react'
import { ImagePlus, Trash2 } from 'lucide-react'
import usePortfolio from '../../hooks/usePortfolio'
import { processImage } from '../../utils/image'

export default function ProjectImageUpload({ project }) {
  const { updateItem } = usePortfolio()
  const inputRef = useRef(null)
  const [error, setError] = useState('')

  const handleChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.')
      return
    }
    if (file.size > 8 * 1024 * 1024) {
      setError('Image must be smaller than 8 MB.')
      return
    }

    try {
      setError('')
      const img = await processImage(file, { width: 960, height: 600, quality: 0.82, focusY: 0 })
      updateItem('projects', project.id, 'image', img)
    } catch {
      setError('Could not read this image. Try another one.')
    }
    e.target.value = ''
  }

  return (
    <div>
      <span className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
        Project Screenshot
      </span>

      {project.image ? (
        <div className="relative overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
          <img src={project.image} alt="Project screenshot" className="aspect-[8/5] w-full object-cover object-top" />
          <button
            type="button"
            onClick={() => updateItem('projects', project.id, 'image', '')}
            className="absolute right-2 top-2 rounded-lg bg-black/60 p-2 text-white transition hover:bg-red-500"
            aria-label="Remove screenshot"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center gap-1.5 rounded-lg border-2 border-dashed border-slate-300 py-6 text-sm text-slate-500 transition hover:border-indigo-400 hover:text-indigo-500 dark:border-slate-700"
        >
          <ImagePlus size={22} />
          Upload screenshot
        </button>
      )}

      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
      <input ref={inputRef} type="file" accept="image/*" onChange={handleChange} className="hidden" />
    </div>
  )
}