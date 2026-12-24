import type { CSSProperties } from 'react'
import { Chapter } from '../components/Chapter'
import { Doodle } from '../components/Doodle'
import { Paper } from '../components/Prose'
import { Reveal } from '../components/Reveal'
import { next } from '../content'

const tilts = [-3, 2, -1.5, 3, -2.5, 1.5, -2, 2.5]

/** Empty frames, waiting. */
export function Next() {
  return (
    <Chapter id="next" title={next.title} subtitle={next.subtitle}>
      <ul className="blank-frames">
        {next.frames.map((caption, i) => (
          <li key={caption} style={{ '--tilt': `${tilts[i]}deg` } as CSSProperties}>
            <Reveal className={`blank bf-${i % 4}`} delay={(i % 2) * 0.1}>
              <span className="blank-window">
                <Doodle name={next.frameDoodles[i]} />
                <span className="blank-not-yet">{next.notYet}</span>
              </span>
              <span className="blank-caption hand">{caption}</span>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal>
        <Paper lines={next.letter} className="next-letter" />
      </Reveal>
    </Chapter>
  )
}
