import { useRef, useState } from 'react'
import { Upload, Trash2 } from 'lucide-react'
import usePortfolio from '../../hooks/usePortfolio'
import Avatar from '../templates/Avatar'

const SIZE = 320

function processImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = () => {
      const img = new Image()
      img.onerror = reject
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = SIZE
        canvas.height = SIZE
        const side = Math.min(img.width, img.height)
        const sx = (img.width - side) / 2
        const sy = (img.height - side) / 2
        canvas.getContext('2d').drawImage(img, sx, sy, side, side, 0, 0, SIZE, SIZE)
        resolve(canvas.toDataURL('image/jpeg', 0.85))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

export default function PhotoUpload() {
  const { data, setPersonal } = usePortfolio()
  const inputRef = useRef(null)
  const [error, setError] = useState('')

  const handleChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be smaller than 5 MB.')
      return
    }

    try {
      setError('')
      setPersonal('photo', await processImage(file))
    } catch {
      setError('Could not read this image. Try another one.')
    }
    e.target.value = ''
  }

  return (
    <div className="flex items-center gap-4">
      <Avatar
        name={data.personal.name}
        photo={data.personal.photo}
        className="h-20 w-20 rounded-full bg-indigo-600 text-xl text-white"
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
          {data.personal.photo && (
            <button
              type="button"
              onClick={() => setPersonal('photo', '')}
              className="rounded-lg p-2 text-red-400 transition hover:bg-red-500/10"
              aria-label="Remove photo"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
        <p className="mt-1.5 text-xs text-slate-500">JPG or PNG, up to 5 MB.</p>
        {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
        <input ref={inputRef} type="file" accept="image/*" onChange={handleChange} className="hidden" />
      </div>
    </div>
  )
}