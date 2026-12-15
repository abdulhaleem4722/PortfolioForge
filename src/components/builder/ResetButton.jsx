import { RotateCcw } from 'lucide-react'
import usePortfolio from '../../hooks/usePortfolio'

export default function ResetButton() {
  const { resetPortfolio } = usePortfolio()

  const handleReset = () => {
    if (window.confirm('This will permanently delete all your portfolio data. Do you want to continue?')) {
      resetPortfolio()
    }
  }

  return (
    <button
      type="button"
      onClick={handleReset}
      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg border border-red-500/40 text-red-400 hover:bg-red-500/10 text-sm font-medium transition"
    >
      <RotateCcw size={16} /> Reset Portfolio
    </button>
  )
}