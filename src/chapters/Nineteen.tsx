import { Chapter } from '../components/Chapter'
import { Filmstrip } from '../components/Filmstrip'
import { Polaroid } from '../components/Polaroid'
import { Reveal } from '../components/Reveal'
import { nineteen } from '../content'

export function Nineteen() {
  return (
    <Chapter id="nineteen" title={nineteen.title} subtitle={nineteen.subtitle}>
      <Filmstrip />
      <Reveal className="after-roll">
        <Polaroid snap={nineteen.after} tilt={-2} tape="sage" sizes="(min-width: 800px) 360px, 72vw" />
        <p className="hand after-note">{nineteen.afterNote}</p>
      </Reveal>
    </Chapter>
  )
}
