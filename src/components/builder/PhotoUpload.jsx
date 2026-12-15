import { useRef, useState } from 'react'
import { Upload, Trash2 } from 'lucide-react'
import usePortfolio from '../../hooks/usePortfolio'
import Avatar from '../templates/Avatar'
import { resizeImage } from '../../utils/image'

function Slider({ label, value, min, max, step = 1, onChange }) {
  return (
    <label className="flex items-center gap-3 text-xs text-slate-500">
      <span className="w-16 shrink-0">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer accent-indigo-500"
      />
    </label>
  )
}

export default function PhotoUpload() {
  const { data, setPersonal } = usePortfolio()
  const { personal } = data
  const inputRef = useRef(null)
  const [error, setError] = useState('')

  const posX = personal.photoX ?? 50
  const posY = personal.photoY ?? 50
  const zoom = personal.photoZoom ?? 1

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
      const photo = await resizeImage(file, { maxSize: 900, quality: 0.85 })
      setPersonal('photo', photo)
      setPersonal('photoX', 50)
      setPersonal('photoY', 40)
      setPersonal('photoZoom', 1)
    } catch {
      setError('Could not read this image. Try another one.')
    }
    e.target.value = ''
  }

  const handleRemove = () => {
    setPersonal('photo', '')
    setPersonal('photoX', 50)
    setPersonal('photoY', 50)
    setPersonal('photoZoom', 1)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Avatar
          name={personal.name}
          photo={personal.photo}
          posX={posX}
          posY={posY}
          zoom={zoom}
          className="h-24 w-24 shrink-0 rounded-full bg-indigo-600 text-xl text-white"
        />
        <div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-400"
            >
              <Upload size={15} /> Upload photo
            </button>
            {personal.photo && (
              <button
                type="button"
                onClick={handleRemove}
                className="rounded-lg p-2 text-red-400 transition hover:bg-red-500/10"
                aria-label="Remove photo"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
          <p className="mt-1.5 text-xs text-slate-500">JPG or PNG, up to 8 MB.</p>
          {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
        </div>
        <input ref={inputRef} type="file" accept="image/*" onChange={handleChange} className="hidden" />
      </div>

      {personal.photo && (
        <div className="space-y-2 rounded-xl border border-slate-200 p-3 dark:border-slate-700">
          <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
            Adjust photo (move the sliders until your face is centered)
          </p>
          <Slider label="Up / Down" value={posY} min={0} max={100} onChange={(v) => setPersonal('photoY', v)} />
          <Slider label="Left / Right" value={posX} min={0} max={100} onChange={(v) => setPersonal('photoX', v)} />
          <Slider label="Zoom" value={zoom} min={1} max={3} step={0.05} onChange={(v) => setPersonal('photoZoom', v)} />
        </div>
      )}
    </div>
  )
}