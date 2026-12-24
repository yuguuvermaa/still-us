import { Chapter } from '../components/Chapter'
import { Doodle } from '../components/Doodle'
import { Polaroid } from '../components/Polaroid'
import { Paper } from '../components/Prose'
import { Reveal } from '../components/Reveal'
import { began } from '../content'

export function Began() {
  return (
    <Chapter id="began" title={began.title} subtitle={began.subtitle}>
      <div className="began">
        <Reveal className="began-photo">
          <Polaroid snap={began.photo} tilt={-3} tape="butter" sizes="(min-width: 800px) 380px, 74vw" />
          <Doodle name="sprig" className="began-sprig" />
        </Reveal>
        <Reveal className="began-note" delay={0.15}>
          <p className="note-date">{began.talking.date}</p>
          <p className="hand">{began.talking.note}</p>
        </Reveal>
        <Reveal className="began-letter">
          <Paper lines={began.letter} />
        </Reveal>
      </div>
    </Chapter>
  )
}
