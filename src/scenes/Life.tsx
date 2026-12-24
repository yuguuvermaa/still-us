import { Onward } from '../components/Onward'
import { Photo } from '../components/Photo'
import { Prose } from '../components/Prose'
import { Reveal } from '../components/Reveal'
import { life, site } from '../content'

export function Life() {
  return (
    <>
      <div className="life">
        <h1>{life.heading}</h1>
        {life.groups.map((g, i) => (
          <section key={i} className={`collage collage-${i + 1}`}>
            {g.photos.map((id) => (
              <Photo key={id} id={id} sizes="(min-width: 800px) 34vw, 62vw" />
            ))}
            <ul>
              {g.things.map((t) => (
                <li key={t}>
                  <Reveal>{t}</Reveal>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <Prose lines={life.body} className="written" />
      </div>
      <section className="tomorrows">
        <Photo id={life.photo} fill />
        <Reveal>
          <p>{site.central}</p>
        </Reveal>
      </section>
      <Onward from="life" />
    </>
  )
}
