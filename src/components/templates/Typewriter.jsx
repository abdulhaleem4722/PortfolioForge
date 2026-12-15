import { useEffect, useState } from 'react'

export default function Typewriter({ words, className = '' }) {
  const list = words.length ? words : ['Your Title']
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  const word = list[index % list.length]

  useEffect(() => {
    const finishedTyping = !deleting && text === word
    const finishedDeleting = deleting && text === ''

    if (finishedTyping && list.length === 1) return

    const delay = finishedTyping ? 1500 : finishedDeleting ? 300 : deleting ? 40 : 85

    const timer = setTimeout(() => {
      if (finishedTyping) setDeleting(true)
      else if (finishedDeleting) {
        setDeleting(false)
        setIndex((i) => (i + 1) % list.length)
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [text, deleting, word, list.length])

  return (
    <span className={className}>
      {text}
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-current animate-blink" />
    </span>
  )
}