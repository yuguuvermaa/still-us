import { m } from 'framer-motion'
import { Chapter } from '../components/Chapter'
import { Doodle } from '../components/Doodle'
import { Polaroid } from '../components/Polaroid'
import { Prose } from '../components/Prose'
import { ease, Reveal } from '../components/Reveal'
import { you } from '../content'

/** The birthday photo, the metro, 01:20 AM, and the rose the next morning. */
export function You() {
  return (
    <Chapter id="you" title={you.title}>
      <div className="you">
        <Reveal className="you-photo">
          <Polaroid snap={you.photo} tilt={3} tape="pink" sizes="(min-width: 800px) 360px, 70vw" />
        </Reveal>

        <MetroLine />

        <Reveal className="paper you-letter">
          <Prose lines={you.letter} className="letter-text" />
          <div className="moment">
            <p className="moment-date hand">{you.moment.date}</p>
            <m.p
              className="moment-time"
              initial={{ opacity: 0, letterSpacing: '0.2em' }}
              whileInView={{ opacity: 1, letterSpacing: '-0.03em' }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 1.6, ease }}
            >
              {you.moment.time}
            </m.p>
            <p className="moment-label">{you.moment.label}</p>
          </div>
          <Prose lines={you.letterAfter} className="letter-text" />
        </Reveal>

        <Reveal className="you-rose">
          <Polaroid snap={you.rose} video={you.roseClip} tilt={-2.5} tape="peach" sizes="(min-width: 800px) 340px, 68vw" />
          <Doodle name="flower" className="rose-flower" />
        </Reveal>
      </div>
    </Chapter>
  )
}

/** Three stops on a little metro line, and a train that runs along it once. */
function MetroLine() {
  return (
    <div className="metro">
      <div className="metro-track">
        <span className="metro-rail" aria-hidden="true">
          <m.span
            className="metro-train"
            initial={{ left: '0%' }}
            whileInView={{ left: '100%' }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 3.2, delay: 0.3, ease: 'easeInOut' }}
          />
        </span>
        <ol>
          {you.line.map((s, i) => (
            <li key={s.date} className={i === you.line.length - 1 ? 'is-us' : ''}>
              <span className="metro-stop" aria-hidden="true">
                {i === you.line.length - 1 && <Doodle name="heart" />}
              </span>
              <span className="metro-date">{s.date}</span>
              <span className="metro-label">{s.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
