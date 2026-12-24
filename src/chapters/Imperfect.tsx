import { Chapter } from '../components/Chapter'
import { Doodle } from '../components/Doodle'
import { Paper } from '../components/Prose'
import { Reveal } from '../components/Reveal'
import { imperfect } from '../content'

/** Quieter on purpose. Just a letter on paper. */
export function Imperfect() {
  return (
    <Chapter id="imperfect" title={imperfect.title}>
      <Reveal className="imperfect">
        <Paper lines={imperfect.letter} className="paper-lined">
          <Doodle name="sprig" className="pressed" />
        </Paper>
      </Reveal>
    </Chapter>
  )
}
