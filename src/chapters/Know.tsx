import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Chapter, scrollToId } from '../components/Chapter'
import { Arrow, Doodle } from '../components/Doodle'
import { Paper } from '../components/Prose'
import { Reveal } from '../components/Reveal'
import { Words } from '../components/Words'
import { know } from '../content'
import { setCard, setDate, setKnow, setWish, useDraft } from '../lib/draft'

export function Know() {
  return (
    <Chapter id="know" title={know.title} subtitle={know.subtitle}>
      <Reveal>
        <Paper lines={know.intro} hand className="know-intro" />
      </Reveal>
      <QuestionDeck />
      <DatePlanner />
      <Wish />
      <Reveal className="know-closing">
        <p>{know.closing}</p>
      </Reveal>
      <p className="not-sent-yet">
        <Doodle name="envelope" />
        {know.notSentYet}
      </p>
    </Chapter>
  )
}

const count = know.questions.length

/** Ten index cards in a little stack. One on top at a time, and any of them can be skipped. */
function QuestionDeck() {
  const draft = useDraft()
  const i = Math.min(Math.max(draft.card, 0), count - 1)
  const q = know.questions[i]
  const head = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)
  const answered = Boolean(draft.know[q.id]?.trim())

  useEffect(() => {
    // after "next" or "back", put her (and a screen reader) on the new question, without jumping the page
    if (moved.current) head.current?.focus({ preventScroll: true })
  }, [i])

  const go = (n: number) => {
    moved.current = true
    setCard(n)
  }
  const forward = () => (i < count - 1 ? go(i + 1) : scrollToId('date-plan'))

  return (
    <div className="deck" id="deck" role="group" aria-label="ten questions">
      <div className="deck-stack">
        <span className="deck-behind db-1" aria-hidden="true" />
        <span className="deck-behind db-2" aria-hidden="true" />
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={i}
            className={`deck-card dc-${i % 5}`}
            initial={{ opacity: 0, y: 18, rotate: 3 }}
            animate={{ opacity: 1, y: 0, rotate: i % 2 ? 0.8 : -0.8 }}
            exit={{ opacity: 0, x: -70, rotate: -7 }}
            transition={{ duration: 0.32 }}
          >
            <p className="deck-n hand" aria-hidden="true">
              {i + 1}
              <span> / {count}</span>
            </p>
            <h3 ref={head} tabIndex={-1} id={`ask-${q.id}`}>
              <span className="hidden">
                {know.card} {i + 1} of {count}:{' '}
              </span>
              {q.ask}
            </h3>
            <Words id={`know-${q.id}`} label={q.ask} hideLabel hint={know.answerLabel} rows={3} value={draft.know[q.id] ?? ''} onChange={(t) => setKnow(q.id, t)} className="lined" />
            {i === count - 1 && <p className="deck-done hand">{know.done}</p>}
          </m.div>
        </AnimatePresence>
      </div>
      <div className="deck-nav">
        <button type="button" className="text-button" onClick={() => go(i - 1)} disabled={i === 0}>
          <Arrow back /> {know.back}
        </button>
        <span className="deck-dots">
          {know.questions.map((it, k) => (
            <button key={it.id} type="button" aria-label={`${know.card} ${k + 1}`} aria-current={k === i ? 'step' : undefined} onClick={() => go(k)}>
              <i />
            </button>
          ))}
        </span>
        <button type="button" className="text-button" onClick={forward}>
          {answered ? know.next : know.skip} <Arrow />
        </button>
      </div>
    </div>
  )
}

/** A little ticket for our next date. */
function DatePlanner() {
  const { date } = useDraft()
  const d = know.date
  return (
    <Reveal className="ticket" >
      <div className="ticket-main" id="date-plan">
        <h3 tabIndex={-1}>{d.title}</h3>
        <p className="ticket-label" id="vibe-label">
          {d.vibeLabel}
        </p>
        <div className="chips" role="group" aria-labelledby="vibe-label">
          {d.vibes.map((v) => (
            <button key={v.id} type="button" className="chip" aria-pressed={date.vibe === v.id} onClick={() => setDate({ vibe: date.vibe === v.id ? undefined : v.id })}>
              {v.label}
            </button>
          ))}
          <button type="button" className="chip chip-own" aria-pressed={date.vibe === 'own'} onClick={() => setDate({ vibe: date.vibe === 'own' ? undefined : 'own' })}>
            {d.ownVibe}
          </button>
        </div>
        {date.vibe === 'own' && (
          <Words id="date-vibe-own" label={d.ownVibeLabel} rows={1} value={date.vibeOwn ?? ''} onChange={(t) => setDate({ vibeOwn: t })} autoFocus className="ticket-words" />
        )}
        {d.fields.map((f) => (
          <Words key={f.id} id={`date-${f.id}`} label={f.label} hint={f.hint} rows={1} value={date[f.id] ?? ''} onChange={(t) => setDate({ [f.id]: t })} className="ticket-words" />
        ))}
      </div>
      <div className="ticket-stub" aria-hidden="true">
        <span>{d.admit}</span>
        <Doodle name="heart" />
        <span className="ticket-no">no. 19</span>
      </div>
    </Reveal>
  )
}

function Wish() {
  const { wish } = useDraft()
  const w = know.wish
  return (
    <Reveal className="wish">
      <div id="wish">
        <Doodle name="star" className="wish-star" />
        <h3>{w.title}</h3>
        <p className="wish-prompt">{w.prompt}</p>
        <Words id="wish-words" label={w.label} hideLabel hint={w.label} rows={3} value={wish} onChange={setWish} className="lined" />
      </div>
    </Reveal>
  )
}
