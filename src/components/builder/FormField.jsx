export default function FormField({ label, value, onChange, placeholder, type = 'text', textarea = false }) {
  const base =
    'w-full px-4 py-2.5 rounded-lg bg-slate-800 text-white border border-slate-700 placeholder-slate-500 focus:outline-none focus:border-indigo-400 transition'

  return (
    <label className="block">
      <span className="block mb-1.5 text-sm font-medium text-slate-300">{label}</span>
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