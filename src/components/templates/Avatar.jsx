export default function Avatar({ name, photo, className = '' }) {
  const initials =
    (name || '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase() || 'PF'

  if (photo) {
    return <img src={photo} alt={name || 'Profile'} className={`object-cover ${className}`} />
  }

  return (
    <div className={`flex items-center justify-center font-bold ${className}`}>
      {initials}
    </div>
  )
}