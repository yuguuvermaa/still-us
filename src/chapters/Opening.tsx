import { m, useReducedMotion } from 'framer-motion'
import { scrollToId } from '../components/Chapter'
import { Arrow, Doodle } from '../components/Doodle'
import { Floaties } from '../components/Floaties'
import { Polaroid } from '../components/Polaroid'
import { Paper } from '../components/Prose'
import { ease } from '../components/Reveal'
import { opening } from '../content'

const tilts = [-7, 3, 9]
const tapes = ['pink', 'butter', 'blue'] as const

/** The cover of the scrapbook: three photos land on the page, then the words arrive. */
export function Opening() {
  // with reduced motion the words simply fade in: no blur, no wipe
  const calm = useReducedMotion()
  return (
    <section id="opening" className="chapter ch-opening" aria-labelledby="opening-title">
      <div className="cover">
        <Floaties />
        <div className="cover-photos">
          {opening.photos.map((s, i) => (
            <m.div
              key={s.id}
              className={`cover-photo cp-${i + 1}`}
              initial={{ opacity: 0, y: -90, rotate: tilts[i] * 2.4, scale: 1.08 }}
              animate={{ opacity: 1, y: 0, rotate: tilts[i], scale: 1 }}
              transition={{ delay: 0.25 + i * 0.4, duration: 1.1, ease }}
            >
              <Polaroid snap={s} tape={tapes[i]} eager sizes="(min-width: 800px) 300px, 48vw" gallery={opening.photos} index={i} />
            </m.div>
          ))}
        </div>

        <div className="cover-words">
          <m.p className="cover-label hand" initial={calm ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }} animate={calm ? { opacity: 1 } : { opacity: 1, clipPath: 'inset(0 0% 0 0)' }} transition={{ delay: 1.5, duration: 1.4, ease }}>
            {opening.label}
          </m.p>
          <m.h1 id="opening-title" initial={calm ? { opacity: 0 } : { opacity: 0, y: 18, filter: 'blur(8px)' }} animate={calm ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 1.9, duration: 1.3, ease }}>
            {opening.title}
          </m.h1>
          <m.p className="cover-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6, duration: 1.2 }}>
            {opening.subtitle}
          </m.p>
          <m.p className="cover-central" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.2, duration: 1.2 }}>
            <Doodle name="heart" className="cover-heart" />
            {opening.central}
          </m.p>
          <m.p className="date-stamp" initial={{ opacity: 0, scale: 1.4, rotate: -14 }} animate={{ opacity: 1, scale: 1, rotate: -6 }} transition={{ delay: 3.7, duration: 0.5, ease }}>
            {opening.date}
          </m.p>
        </div>

        <m.button type="button" className="scroll-hint hand" onClick={() => scrollToId('opening-letter')} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.2, duration: 1 }}>
          {opening.scrollHint}
          <Arrow className="down" />
        </m.button>
      </div>

      <div id="opening-letter" className="opening-letter">
        <Paper lines={opening.letter} greet className="paper-tilt" />
        <button type="button" className="big-button" onClick={() => scrollToId('began')}>
          {opening.button} <Arrow />
        </button>
      </div>
    </section>
  )
}
