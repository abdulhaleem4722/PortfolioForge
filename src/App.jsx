import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Builder from './pages/Builder'
import Preview from './pages/Preview'
import usePortfolio from './hooks/usePortfolio'

export default function App() {
  const { data } = usePortfolio()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', data.theme === 'dark')
  }, [data.theme])

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-slate-100 transition-colors">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/builder" element={<Builder />} />
        <Route path="/preview" element={<Preview />} />
      </Routes>
    </div>
  )
}