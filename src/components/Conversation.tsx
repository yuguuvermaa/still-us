import { AnimatePresence, m } from 'framer-motion'
import { type ReactNode, useEffect, useRef } from 'react'
import { privacy, ui } from '../content'
import { hasAnswer, setStep, useDraft } from '../lib/draft'
import { go, nextOf, type SceneId } from '../lib/route'
import { isConnected } from '../lib/supabase'
import { Arrow } from './Onward'
import { ease } from './Reveal'

type Props<T extends { id: string }> = {
  part: SceneId
  heading: string
  intro: ReactNode
  start: string
  skipAll: string
  items: T[]
  children: (item: T) => ReactNode
}

/** One thing at a time, with a way back and a way past. Shared by the questions, the promises and her side. */
export function Conversation<T extends { id: string }>({ part, heading, intro, start, skipAll, items, children }: Props<T>) {
  const draft = useDraft()
  // 0 is the opening page, 1 is the first item
  const step = Math.min(Math.max(draft.steps[part] ?? 0, 0), items.length)
  const item = items[step - 1]
  const top = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    window.scrollTo(0, 0)
    top.current?.focus({ preventScroll: true })
  }, [step])

  const next = () => {
    if (step < items.length) setStep(part, step + 1)
    else {
      setStep(part, 0)
      go(nextOf(part))
    }
  }

  return (
    <div className="conversation">
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={step}
          className="turn"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          <div ref={top} tabIndex={-1} className="turn-body" aria-label={item ? `${step} of ${items.length}` : undefined} role="group">
            {item ? (
              children(item)
            ) : (
              <>
                <h1>{heading}</h1>
                {intro}
                <Disclosure />
                <div className="choices-row">
                  <button type="button" className="button" onClick={next}>
                    {start}
                  </button>
                  <button type="button" className="link" onClick={() => go(nextOf(part))}>
                    {skipAll}
                  </button>
                </div>
              </>
            )}
          </div>
        </m.div>
      </AnimatePresence>

      {item && (
        <nav className="turn-nav" aria-label="questions">
          <button type="button" onClick={() => setStep(part, step - 1)}>
            <Arrow back />
            <span>{ui.back}</span>
          </button>
          <span className="ticks" aria-hidden="true">
            {items.map((it, i) => (
              <i key={it.id} className={i + 1 === step ? 'here' : ''} />
            ))}
          </span>
          <button type="button" onClick={next}>
            <span>{hasAnswer(draft.answers[item.id]) ? ui.next : ui.skipOne}</span>
            <Arrow />
          </button>
        </nav>
      )}
    </div>
  )
}

export function Disclosure() {
  return (
    <div className="disclosure">
      <p>{privacy.disclosure}</p>
      <p>{privacy.drafts}</p>
      {!isConnected && <p className="notice">{privacy.notConnected}</p>}
    </div>
  )
}
