import type { ReactNode } from 'react'
import { type ChapterId, chapters, ui } from '../content'
import { Reveal } from './Reveal'

/** One chapter: its own colour, a torn top edge, and a little numbered heading. */
export function Chapter({ id, title, subtitle, className = '', children }: {
  id: ChapterId
  title?: string
  subtitle?: string
  className?: string
  children: ReactNode
}) {
  const n = chapters.findIndex((c) => c.id === id)
  return (
    <section id={id} className={`chapter ch-${id} ${className}`} aria-labelledby={title ? `${id}-title` : undefined}>
      {title && (
        <Reveal className="chapter-head">
          <p className="chapter-number">
            <span className="hidden">{ui.chapter} </span>
            {String(n).padStart(2, '0')}
          </p>
          <h2 id={`${id}-title`}>{title}</h2>
          {subtitle && <p className="chapter-sub">{subtitle}</p>}
        </Reveal>
      )}
      {children}
    </section>
  )
}

/** Scroll to a chapter or anything else with an id, gently unless she prefers no motion. */
export function scrollToId(id: string, focus?: string) {
  const el = document.getElementById(id)
  if (!el) return
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const go = (behavior: ScrollBehavior) => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 12, behavior })
  go(still ? 'auto' : 'smooth')

  // Safari sometimes stops a long smooth scroll early. Check where it landed and finish the job,
  // unless she has started scrolling by herself in the meantime.
  let hers = false
  const mine = () => (hers = true)
  const events = ['wheel', 'touchstart', 'keydown'] as const
  events.forEach((e) => addEventListener(e, mine, { once: true, passive: true }))
  const check = (tries: number) =>
    setTimeout(() => {
      const off = Math.abs(el.getBoundingClientRect().top - 12)
      if (!hers && off > 8 && tries < 3) {
        go(tries === 0 && !still ? 'smooth' : 'auto')
        check(tries + 1)
      } else events.forEach((e) => removeEventListener(e, mine))
    }, 1100)
  check(0)

  const target = (focus ? document.querySelector<HTMLElement>(focus) : null) ?? el.querySelector<HTMLElement>('h1, h2, h3')
  if (target) {
    if (!target.hasAttribute('tabindex') && !/^(BUTTON|INPUT|TEXTAREA|A)$/.test(target.tagName)) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }
}
