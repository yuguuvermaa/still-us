import type { CSSProperties } from 'react'
import { Chapter } from '../components/Chapter'
import { Doodle } from '../components/Doodle'
import { Paper } from '../components/Prose'
import { Reveal } from '../components/Reveal'
import { Words } from '../components/Words'
import { promises } from '../content'
import { setPromise, useDraft } from '../lib/draft'
import { Envelope } from './Envelope'

const tilts = [-1.5, 1.2, -0.8, 1.6, -1.2, 0.9, -1.6, 1.1, -0.9, 1.4]

export function Promises() {
  return (
    <Chapter id="promises" title={promises.title} subtitle={promises.subtitle}>
      <Reveal>
        <Paper lines={promises.intro} className="promises-intro" />
      </Reveal>
      <ol className="promise-cards">
        {promises.list.map((p, i) => (
          <PromiseCard key={p.id} p={p} i={i} />
        ))}
      </ol>
      <Reveal className="mine">
        <Paper lines={promises.mine.letter} hand className="paper-lined">
          <Doodle name="heart" className="mine-heart" />
        </Paper>
      </Reveal>
      <Envelope />
    </Chapter>
  )
}

/** One little note. Pick one, pick none, or say it your own way. */
function PromiseCard({ p, i }: { p: (typeof promises.list)[number]; i: number }) {
  const a = useDraft().promises[p.id] ?? {}
  return (
    <li id={`promise-${p.id}`} className={`promise-card pc-${i % 5}`} style={{ '--tilt': `${tilts[i]}deg` } as CSSProperties}>
      <span className="tape" aria-hidden="true" />
      <p className="promise-n hand" aria-hidden="true">
        no. {i + 1}
      </p>
      <h3 id={`${p.id}-title`} tabIndex={-1}>
        {p.title}
      </h3>
      <p className="promise-text">{p.text}</p>
      <div className="promise-choices" role="group" aria-labelledby={`${p.id}-title`}>
        {promises.choices.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`choice choice-${c.id}`}
            aria-pressed={a.choice === c.id}
            onClick={() => setPromise(p.id, { choice: a.choice === c.id ? undefined : c.id })}
          >
            {c.label}
          </button>
        ))}
      </div>
      {a.choice === 'differently' && (
        <Words id={`${p.id}-own`} label={promises.ownLabel} rows={2} value={a.own ?? ''} onChange={(own) => setPromise(p.id, { own })} className="lined" />
      )}
      {a.noteOpen ? (
        <>
          <Words id={`${p.id}-note`} label={promises.noteLabel} rows={2} value={a.note ?? ''} onChange={(note) => setPromise(p.id, { note })} autoFocus className="lined" />
          <button type="button" className="text-button small" onClick={() => setPromise(p.id, { noteOpen: false })}>
            {promises.hideNote}
          </button>
        </>
      ) : (
        <button type="button" className="text-button small" onClick={() => setPromise(p.id, { noteOpen: true })}>
          + {promises.addNote}
        </button>
      )}
    </li>
  )
}
