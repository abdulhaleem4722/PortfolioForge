import { Link } from 'react-router-dom'
import { Sparkles, Eye, Palette, Save, ArrowRight } from 'lucide-react'

const features = [
  {
    icon: Eye,
    title: 'Real-time Preview',
    text: 'See your portfolio update instantly as you fill in your details.',
  },
  {
    icon: Palette,
    title: 'Multiple Templates',
    text: 'Choose between Minimal, Dark and Colorful designs with a single click.',
  },
  {
    icon: Save,
    title: 'Automatic Saving',
    text: 'Your progress is stored in the browser, so you never lose your work.',
  },
]

const steps = [
  { title: 'Add your details', text: 'Enter your profile, skills and social links.' },
  { title: 'Showcase your work', text: 'Add projects and education to build credibility.' },
  { title: 'Pick a template', text: 'Select a design and preview your final portfolio.' },
]

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 pt-20 pb-16 text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-sm font-medium">
          <Sparkles size={14} /> Developer Portfolio Builder
        </span>
        <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-tight">
          Build a professional <br />
          <span className="text-indigo-500 dark:text-indigo-400">developer portfolio</span>
        </h1>
        <p className="mt-5 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          PortfolioForge helps developers present their skills, projects and experience
          through a clean, customizable portfolio, with no design work required.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/builder"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold transition"
          >
            Get Started <ArrowRight size={18} />
          </Link>
          <Link
            to="/preview"
            className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-800 font-semibold transition"
          >
            View Preview
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid gap-6 md:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="p-6 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 shadow-sm"
          >
            <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
              <Icon size={22} />
            </div>
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-1 text-slate-600 dark:text-slate-400">{text}</p>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center">How it works</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="text-center">
              <div className="mx-auto w-10 h-10 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center">
                {i + 1}
              </div>
              <h3 className="mt-3 font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-8 py-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
        <p>PortfolioForge · Web Technologies Lab Project</p>
        <p className="mt-1">Developed by Abdul Haleem (24BSSW096) · Built with React and Tailwind CSS</p>
      </footer>
    </main>
  )
}