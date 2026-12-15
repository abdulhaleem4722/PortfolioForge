import { Link, NavLink } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  `px-3 py-2 rounded-lg text-sm font-medium transition ${
    isActive ? 'text-indigo-400' : 'text-slate-300 hover:text-white'
  }`

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-white">
          Portfolio<span className="text-indigo-400">Forge</span>
        </Link>

        <div className="flex items-center gap-1">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/builder" className={linkClass}>Builder</NavLink>
          <NavLink to="/preview" className={linkClass}>Preview</NavLink>
        </div>
      </div>
    </nav>
  )
}