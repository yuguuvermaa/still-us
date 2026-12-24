import type { CSSProperties } from 'react'
import { Chapter } from '../components/Chapter'
import { Doodle } from '../components/Doodle'
import { Paper } from '../components/Prose'
import { Reveal } from '../components/Reveal'
import { someday } from '../content'
import { toggleSomeday, useDraft } from '../lib/draft'

const tilts = [-2, 1.5, -1, 2, -1.5, 1, -2.5, 2, -1, 1.5, -1.5]

export function Someday() {
  const { someday: marked } = useDraft()
  return (
    <Chapter id="someday" title={someday.title} subtitle={someday.subtitle}>
      <p className="someday-hint hand">
        {someday.hint} <Doodle name="star" />
        <span>{someday.hintNote}</span>
      </p>
      <ul className="someday-cards">
        {someday.list.map((s, i) => {
          const on = marked.includes(s.id)
          return (
            <li key={s.id} style={{ '--tilt': `${tilts[i]}deg` } as CSSProperties}>
              <button type="button" className={`someday-card sc-${i % 6}`} aria-pressed={on} onClick={() => toggleSomeday(s.id)}>
                <Doodle name={s.doodle} />
                <span className="someday-text">{s.text}</span>
                <span className="sticker hand" aria-hidden="true">
                  {someday.marked}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <Reveal>
        <Paper lines={someday.letter} className="someday-letter" />
      </Reveal>
    </Chapter>
  )
}
