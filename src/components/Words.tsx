import { useLayoutEffect, useRef } from 'react'

/** A place to write. Grows with what's written, never shows a character count. */
export function Words({ id, label, value, onChange, rows = 2, hint, hideLabel, autoFocus, className = '' }: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  rows?: number
  /** a soft prompt shown inside the empty box */
  hint?: string
  hideLabel?: boolean
  /** only when she has just asked for this box, e.g. "add a little note" */
  autoFocus?: boolean
  className?: string
}) {
  const ref = useRef<HTMLTextAreaElement>(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight + 2}px`
  }, [value])
  return (
    <div className={`words ${className}`}>
      <label htmlFor={id} className={hideLabel ? 'hidden' : undefined}>
        {label}
      </label>
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        value={value}
        maxLength={5000}
        placeholder={hint}
        autoFocus={autoFocus}
        autoComplete="off"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
