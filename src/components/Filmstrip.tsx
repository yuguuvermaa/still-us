import { useReducedMotion } from 'framer-motion'
import { useRef, useState } from 'react'
import { months, ordinals } from '../content'
import { Arrow } from './Onward'
import { Photo, photoUrl } from './Photo'

/** Every month as a frame. Swipe the big ones, or tap the little ones underneath. */
export function Filmstrip() {
  const reel = useRef<HTMLOListElement>(null)
  const thumbs = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  const still = useReducedMotion()
  const behavior = still ? 'instant' : 'smooth'

  const frames = () => Array.from(reel.current?.children ?? []) as HTMLElement[]
  const centre = (el: HTMLElement, box: HTMLElement) => el.offsetLeft - (box.clientWidth - el.clientWidth) / 2

  const show = (i: number) => {
    const el = frames()[i]
    if (el && reel.current) reel.current.scrollTo({ left: centre(el, reel.current), behavior })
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
    if (best === at) return
    setAt(best)
    const t = thumbs.current?.children[best] as HTMLElement | undefined
    if (t && thumbs.current) thumbs.current.scrollTo({ left: centre(t, thumbs.current), behavior })
  }

  return (
    <div className="film">
      <ol className="reel" ref={reel} onScroll={onScroll}>
        {months.map((mo, i) => (
          <li key={mo.n} className={i === at ? 'here' : ''}>
            <div className="frame">
              {mo.photo ? (
                <Photo id={mo.photo} fill sizes="(min-width: 800px) 420px, 76vw" />
              ) : (
                <p className="unexposed">{mo.caption}</p>
              )}
            </div>
            <div className="frame-text">
              <h3>the {ordinals[mo.n]}</h3>
              <p className="date">{mo.date}</p>
              {mo.photo && <p>{mo.caption}</p>}
            </div>
          </li>
        ))}
      </ol>
      <div className="film-nav">
        <button type="button" onClick={() => show(at - 1)} disabled={at === 0} aria-label="earlier month">
          <Arrow back />
        </button>
        <div className="thumbs" ref={thumbs}>
          {months.map((mo, i) => (
            <button key={mo.n} type="button" onClick={() => show(i)} aria-label={`the ${ordinals[mo.n]}, ${mo.date}`} aria-current={i === at ? 'true' : undefined}>
              {mo.photo && <img src={photoUrl(`${mo.photo}-xs.webp`)} alt="" loading="lazy" decoding="async" />}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => show(at + 1)} disabled={at === months.length - 1} aria-label="later month">
          <Arrow />
        </button>
      </div>
    </div>
  )
}
