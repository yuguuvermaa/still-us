import { m } from 'framer-motion'
import { Chapter, scrollToId } from '../components/Chapter'
import { Arrow, Doodle } from '../components/Doodle'
import { Floaties } from '../components/Floaties'
import { Polaroid } from '../components/Polaroid'
import { Paper } from '../components/Prose'
import { ease, Reveal } from '../components/Reveal'
import { envelope, final, ui } from '../content'
import { useDraft } from '../lib/draft'
import { toRows } from '../lib/items'

export function Final() {
  const draft = useDraft()
  const rows = toRows(draft)
  const unsent = rows.length > 0 && draft.sent?.payload !== JSON.stringify(rows)
  const later = (delay: number) => ({
    initial: { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: 1.4, delay, ease },
  })

  return (
    <Chapter id="final" title={final.title}>
      <div className="final">
        <Reveal className="final-photo">
          <Polaroid snap={final.photo} tilt={-2} tape="peach" sizes="(min-width: 800px) 420px, 84vw" />
        </Reveal>
        <Reveal className="final-letter">
          <Paper lines={final.letter} />
        </Reveal>
      </div>

      <div className="ending">
        <Floaties kinds={['star', 'sparkle', 'heart', 'flower', 'sparkle', 'star']} />
        <m.p className="ending-big" {...later(0.2)}>
          {final.big}
        </m.p>
        <m.p className="ending-title" {...later(0.9)}>
          {final.end}
        </m.p>
        <m.p className="ending-sub" {...later(1.6)}>
          {final.endSub}
        </m.p>
        <m.p className="ending-quiet hand" {...later(3)}>
          {final.quiet} <Doodle name="heart" />
        </m.p>
        <m.div className="ending-links" {...later(3.6)}>
          {unsent && (
            <button type="button" className="text-button" onClick={() => scrollToId('envelope', '.envelope-title')}>
              <Doodle name="envelope" /> {envelope.unsent} <Arrow />
            </button>
          )}
          <button type="button" className="pill-button" onClick={() => scrollToId('opening')}>
            ↑ {ui.toStart}
          </button>
        </m.div>
      </div>
    </Chapter>
  )
}
