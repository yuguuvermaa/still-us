import { Chapter } from '../components/Chapter'
import { Doodle } from '../components/Doodle'
import { Polaroid, type Tape } from '../components/Polaroid'
import { Paper } from '../components/Prose'
import { Reveal } from '../components/Reveal'
import { happiness } from '../content'

const tilts = [-4, 3, -2, 5, -3, 2.5]
const tapes: Tape[] = ['pink', 'butter', 'lavender', 'blue', 'peach', 'sage']

/** A scrapbook page: photos taped down, little lines from the letter written in between. */
export function Happiness() {
  const [a, b, c, d, e, f] = happiness.photos
  const [n1, n2, n3] = happiness.scraps
  const snap = (s: typeof a, i: number) => (
    <Reveal className={`scrap scrap-${i + 1}`} delay={(i % 2) * 0.12}>
      <Polaroid snap={s} tilt={tilts[i]} tape={tapes[i]} sizes="(min-width: 800px) 280px, 46vw" gallery={happiness.photos} index={i} />
    </Reveal>
  )
  return (
    <Chapter id="happiness" title={happiness.title} subtitle={happiness.subtitle}>
      <div className="scrapbook">
        {snap(a, 0)}
        {snap(b, 1)}
        <p className="scrap-note sn-1 hand">
          {n1} <Doodle name="sparkle" />
        </p>
        {snap(c, 2)}
        {snap(d, 3)}
        <p className="scrap-note sn-2 hand">
          {n2} <Doodle name="camera" />
        </p>
        {snap(e, 4)}
        {snap(f, 5)}
        <p className="scrap-note sn-3 hand">
          {n3} <Doodle name="heart" />
        </p>
      </div>
      <Reveal>
        <Paper lines={happiness.letter} className="happiness-letter" />
      </Reveal>
    </Chapter>
  )
}
