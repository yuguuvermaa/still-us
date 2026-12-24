import { useReducedMotion } from 'framer-motion'
import { useRef, useState } from 'react'
import { type Month, months, nineteen } from '../content'
import { Arrow, Doodle } from './Doodle'
import { type LightItem, useLightbox } from './Lightbox'
import { Photo, photoUrl } from './Photo'

const nn = (n: number) => String(n).padStart(2, '0')
const last = months.length

const toLight = (mo: Month): LightItem => ({
  photo: mo.photo,
  title: `month ${mo.n}`,
  date: mo.date,
  caption: mo.caption,
  empty: mo.n === last,
})

/** All nineteen months on one roll of film. Swipe it, use the arrows, or tap the contact sheet. */
export function Filmstrip() {
  const reel = useRef<HTMLOListElement>(null)
  const [at, setAt] = useState(0)
  const still = useReducedMotion()
  const open = useLightbox()
  const behavior: ScrollBehavior = still ? 'auto' : 'smooth'

  const frames = () => Array.from(reel.current?.children ?? []) as HTMLElement[]
  const show = (i: number) => {
    const el = frames()[i]
    const box = reel.current
    if (el && box) box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.clientWidth) / 2, behavior })
  }
  const onScroll = () => {
    const box = reel.current
    if (!box) return
    const middle = box.scrollLeft + box.clientWidth / 2
    let best = 0
    let gap = Infinity
    frames().forEach((el, i) => {
      const d = Math.abs(el.offsetLeft + el.clientWidth / 2 - middle)
      if (d < gap) [best, gap] = [i, d]
    })
    if (best !== at) setAt(best)
  }
  const mo = months[at]

  return (
    <div className="film">
      <div className="film-roll">
        <ol className="reel" ref={reel} onScroll={onScroll} aria-label="nineteen months, one frame each">
          {months.map((m, i) => (
            <li key={m.n} className={`cell ${i === at ? 'is-here' : ''} ${m.n === last ? 'is-last' : ''}`}>
              <span className="film-mark" aria-hidden="true">
                ▸ {nn(m.n)}
              </span>
              <button
                type="button"
                className={`frame ${m.photo ? '' : 'frame-words'}`}
                onClick={() => open(months.map(toLight), i)}
                aria-label={`month ${m.n}, ${m.date}: ${m.caption}`}
              >
                {m.photo ? (
                  <Photo id={m.photo} fill sizes="(min-width: 800px) 300px, 64vw" />
                ) : m.n === last ? (
                  <span className="unexposed">
                    <Doodle name="camera" />
                    <span>{m.caption}.</span>
                    <span className="unexposed-date">{m.date}</span>
                  </span>
                ) : (
                  <span className="frame-note">
                    <span>{m.caption}</span>
                    <Doodle name="heart" />
                  </span>
                )}
              </button>
              <span className="film-mark film-mark-low" aria-hidden="true">
                still, us · {nn(m.n)}A
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="film-under">
        <button type="button" className="round-button" onClick={() => show(at - 1)} disabled={at === 0} aria-label="earlier month">
          <Arrow back />
        </button>
        <div className="film-caption" aria-live="polite">
          <p className="counter">
            {nn(at + 1)} <span>/ {nn(last)}</span>
          </p>
          <p className="film-date">{mo.date}</p>
          <p className="film-words">{mo.caption}</p>
        </div>
        <button type="button" className="round-button" onClick={() => show(at + 1)} disabled={at === last - 1} aria-label="later month">
          <Arrow />
        </button>
      </div>
      <p className="hint">{nineteen.hint}</p>

      <div className="contact">
        <h3 className="contact-title">{nineteen.contactSheet}</h3>
        <ol className="contact-sheet">
          {months.map((m, i) => (
            <li key={m.n}>
              <button
                type="button"
                className={m.n === last ? 'is-last' : ''}
                aria-current={i === at ? 'true' : undefined}
                aria-label={`show month ${m.n}, ${m.date}`}
                onClick={() => show(i)}
              >
                {m.photo ? <img src={photoUrl(`${m.photo}-xs.webp`)} alt="" loading="lazy" decoding="async" width="80" height="106" /> : <Doodle name={m.n === last ? 'camera' : 'heart'} />}
                <span>{nn(m.n)}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
