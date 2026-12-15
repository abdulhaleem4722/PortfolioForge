export default function Avatar({
  name,
  photo,
  posX = 50,
  posY = 50,
  zoom = 1,
  className = '',
}) {
  const initials =
    (name || '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase() || 'PF'

  if (photo) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img
          src={photo}
          alt={name || 'Profile'}
          className="h-full w-full object-cover"
          style={{
            objectPosition: `${posX}% ${posY}%`,
            transform: `scale(${zoom})`,
            transformOrigin: `${posX}% ${posY}%`,
          }}
        />
      </div>
    )
  }

  return (
    <div className={`flex items-center justify-center font-bold ${className}`}>
      {initials}
    </div>
  )
}