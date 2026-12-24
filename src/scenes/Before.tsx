import { Filmstrip } from '../components/Filmstrip'
import { Onward } from '../components/Onward'
import { Photo } from '../components/Photo'
import { Prose } from '../components/Prose'
import { Reveal } from '../components/Reveal'
import { before, site } from '../content'

export function Before() {
  const { talking, confession, beginning, today } = before.chapters
  return (
    <>
      <header className="title-card">
        <Photo id={site.photo} fill eager />
        <div className="title-card-text">
          <p className="date">{site.date}</p>
          <h1>{site.title}</h1>
          <p className="title-sub">{site.subtitle}</p>
        </div>
      </header>

      <section className="chapter chapter-talking">
        <Photo id={talking.photo} caption={talking.caption} sizes="(min-width: 800px) 45vw, 84vw" />
        <Reveal className="chapter-text">
          <p className="date">{talking.date}</p>
          <h2>{talking.heading}</h2>
          <Prose lines={talking.body} />
        </Reveal>
      </section>

      <section className="chapter chapter-confession">
        <Reveal className="chapter-text">
          <p className="date">{confession.date}</p>
          <h2>{confession.heading}</h2>
          <Prose lines={confession.body} />
        </Reveal>
        <Photo id={confession.photo} caption={confession.caption} sizes="(min-width: 800px) 36vw, 66vw" />
      </section>

      <section className="chapter-beginning">
        <div className="beginning-photo">
          <Photo id={beginning.photo} video={beginning.video} fill />
          <Reveal className="beginning-time">
            <p className="date">{beginning.date}</p>
            <p className="time">{beginning.time}</p>
          </Reveal>
        </div>
        <Reveal className="chapter-text">
          <h2>{beginning.heading}</h2>
          <Prose lines={beginning.body} />
          <p className="credit">{beginning.caption}</p>
        </Reveal>
      </section>

      <section className="chapter-months">
        <Reveal>
          <h2>{before.timelineHeading}</h2>
        </Reveal>
        <Filmstrip />
      </section>

      <section className="chapter chapter-today">
        <Photo id={today.photo} caption={today.caption} sizes="(min-width: 800px) 45vw, 92vw" />
        <Reveal className="chapter-text">
          <h2>{today.heading}</h2>
          <Prose lines={today.body} />
        </Reveal>
      </section>
      <Onward from="before" />
    </>
  )
}
