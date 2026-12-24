import type { Doodle as Name } from '../content'
import { Doodle } from './Doodle'

/** A few little things drifting slowly in the background. Still, for anyone who prefers less motion. */
export function Floaties({ kinds = ['sparkle', 'star', 'flower', 'sparkle', 'heart', 'star'] as Name[] }: { kinds?: Name[] }) {
  return (
    <div className="floaties" aria-hidden="true">
      {kinds.map((k, i) => (
        <span key={i} className={`floaty fl-${i + 1}`}>
          <Doodle name={k} />
        </span>
      ))}
    </div>
  )
}
