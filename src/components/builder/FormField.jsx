export default function FormField({ label, value, onChange, placeholder, type = 'text', textarea = false }) {
  const base =
    'w-full px-4 py-2.5 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-400 transition'

  return (
    <label className="block">
      <span className="block mb-1.5 text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
      {textarea ? (
        <textarea
          rows={5}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={base}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={base}
        />
      )}
    </label>
  )
}