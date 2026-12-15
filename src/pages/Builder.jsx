import usePortfolio from '../hooks/usePortfolio'

export default function Builder() {
  const { data, setPersonal } = usePortfolio()

  return (
    <div className="p-8 max-w-xl">
      <input
        value={data.personal.name}
        onChange={(e) => setPersonal('name', e.target.value)}
        placeholder="Apna naam likho"
        className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white border border-slate-700"
      />
      <p className="mt-4 text-white">Live: {data.personal.name}</p>
    </div>
  )
}