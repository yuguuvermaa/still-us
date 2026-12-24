import { useLayoutEffect, useRef } from 'react'

/** A place to write. Grows with what's written, never shows a character count. */
export function Words({ id, label, value, onChange, rows = 2 }: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  rows?: number
}) {
  const ref = useRef<HTMLTextAreaElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight + 2}px`
  }, [value])
  return (
    <div className="words">
      <label htmlFor={id}>{label}</label>
      <textarea ref={ref} id={id} rows={rows} value={value} maxLength={5000} autoComplete="off" onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}
