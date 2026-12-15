import { Link, NavLink } from 'react-router-dom'
import { Sun, Moon } from 'lucide-react'
import usePortfolio from '../hooks/usePortfolio'

const linkClass = ({ isActive }) =>
  `px-3 py-2 rounded-lg text-sm font-medium transition ${
    isActive
      ? 'text-indigo-500 dark:text-indigo-400'
      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
  }`

export default function Navbar() {
  const { data, toggleTheme } = usePortfolio()

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-slate-900 dark:text-white">
          Portfolio<span className="text-indigo-500 dark:text-indigo-400">Forge</span>
        </Link>

        <div className="flex items-center gap-1">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/builder" className={linkClass}>Builder</NavLink>
          <NavLink to="/preview" className={linkClass}>Preview</NavLink>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="ml-2 p-2 rounded-lg text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800 transition"
          >
            {data.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </nav>
  )
}