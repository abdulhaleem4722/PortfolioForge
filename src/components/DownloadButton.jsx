import { Download } from 'lucide-react'
import usePortfolio from '../hooks/usePortfolio'
import { downloadPortfolio } from '../utils/exportHtml'

export default function DownloadButton() {
  const { data } = usePortfolio()

  return (
    <button
      type="button"
      onClick={() => downloadPortfolio(data)}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium transition"
    >
      <Download size={16} /> Download HTML
    </button>
  )
}