import type { ReactNode } from 'react'

/** Yuri's words. Each line is a paragraph. '' is a longer pause, '* ' makes a line a little bigger. */
export function Prose({ lines, className = '' }: { lines: string[]; className?: string }) {
  const out: { text: string; pause: boolean; big: boolean }[] = []
  let pause = false
  for (const line of lines) {
    if (!line) {
      pause = true
      continue
    }
    const big = line.startsWith('* ')
    out.push({ text: big ? line.slice(2) : line, pause, big })
    pause = false
  }
  return (
    <div className={`prose ${className}`}>
      {out.map((l, i) => (
        <p key={i} className={`${l.pause ? 'pause' : ''} ${l.big ? 'big' : ''}`.trim() || undefined}>
          {l.text}
        </p>
      ))}
    </div>
  )
}

/**
 * A letter on paper. `hand` writes all of it in the handwriting font,
 * `greet` only the first line ("hellooo babyyyy,").
 */
export function Paper({ lines, hand, greet, className = '', children }: {
  lines: string[]
  hand?: boolean
  greet?: boolean
  className?: string
  children?: ReactNode
}) {
  return (
    <div className={`paper ${hand ? 'paper-hand' : ''} ${greet ? 'has-greeting' : ''} ${className}`}>
      <Prose lines={lines} className={hand ? 'hand-letter' : 'letter-text'} />
      {children}
    </div>
  )
}
