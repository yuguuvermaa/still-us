import { m } from 'framer-motion'
import { Chapter } from '../components/Chapter'
import { Paper } from '../components/Prose'
import { ease } from '../components/Reveal'
import { letter } from '../content'

/** An envelope that opens as she gets to it, and the letter that comes out of it. */
export function Letter() {
  return (
    <Chapter id="letter" title={letter.title}>
      <div className="love-letter">
        <div className="env" aria-hidden="true">
          <span className="env-back" />
          <m.span
            className="env-peek"
            initial={{ y: 36 }}
            whileInView={{ y: -6 }}
            viewport={{ once: true, amount: 0.9 }}
            transition={{ duration: 1.2, delay: 0.7, ease }}
          />
          <span className="env-front" />
          <m.span
            className="env-flap"
            initial={{ rotateX: 0 }}
            whileInView={{ rotateX: 180 }}
            viewport={{ once: true, amount: 0.9 }}
            transition={{ duration: 0.9, ease }}
          />
          <span className="env-seal">♡</span>
        </div>
        <m.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 1.1, delay: 0.4, ease }}
        >
          <Paper lines={letter.letter} greet className="paper-lined love-paper" />
        </m.div>
      </div>
    </Chapter>
  )
}
