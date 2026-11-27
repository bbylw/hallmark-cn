import { useEffect, useRef, useState } from 'react'

export function V2CopyButton({
  text,
  ariaLabel,
}: {
  text: string
  ariaLabel: string
}) {
  const [done, setDone] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  async function handleCopy() {
    let ok = false
    try {
      await navigator.clipboard.writeText(text)
      ok = true
    } catch {
      ok = false
    }
    if (ok) {
      setDone(true)
      if (timerRef.current) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setDone(false), 1600)
    }
  }

  return (
    <button
      className={`copy${done ? ' is-done' : ''}`}
      type="button"
      onClick={handleCopy}
      aria-label={done ? `${ariaLabel}（已复制）` : ariaLabel}
    >
      <svg className="copy__i" viewBox="0 0 16 16" aria-hidden="true">
        <rect x="5.25" y="5.25" width="8" height="8" rx="2" />
        <path d="M10.75 5.25V4.5a1.75 1.75 0 0 0-1.75-1.75H4.5A1.75 1.75 0 0 0 2.75 4.5V9a1.75 1.75 0 0 0 1.75 1.75h.75" />
      </svg>
      <svg className="copy__ok" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3.5 8.5l3 3 6-7" />
      </svg>
    </button>
  )
}
