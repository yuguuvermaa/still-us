import { m } from 'framer-motion'
import { invitation, ui } from '../content'
import { useDraft } from '../lib/draft'
import { go, type SceneId } from '../lib/route'

const starts = [1.4, 3.4, 5.4, 8.6]

export function Invitation() {
  const { place } = useDraft()
  return (
    <div className="invitation">
      <h1 className="hidden">still, us.</h1>
      {invitation.lines.map((line, i) => (
        <m.p key={line} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.8, delay: starts[i] }}>
          {line}
        </m.p>
      ))}
      <m.div className="invitation-go" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, delay: 10.4 }}>
        <button type="button" className="button" onClick={() => go('before')}>
          {invitation.button}
        </button>
        {place && place !== 'before' && (
          <button type="button" className="link" onClick={() => go(place as SceneId)}>
            {ui.resume}
          </button>
        )}
      </m.div>
    </div>
  )
}
