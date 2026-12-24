/** Yuri's words. '' is a pause, '* ' makes a line a little bigger. */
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
        <p key={i} className={`${l.pause ? 'pause' : ''} ${l.big ? 'big' : ''}`}>
          {l.text}
        </p>
      ))}
    </div>
  )
}
