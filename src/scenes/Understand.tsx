import { Onward } from '../components/Onward'
import { Prose } from '../components/Prose'
import { Reveal } from '../components/Reveal'
import { understand } from '../content'

export function Understand() {
  const { transparency, past, boundaries, hurting } = understand
  return (
    <>
      <header className="understand-title">
        <h1>{understand.heading}</h1>
      </header>

      <section className="talk talk-transparency">
        <h2>{transparency.heading}</h2>
        <Prose lines={transparency.open} />
        <div className="pairs">
          {transparency.pairs.map(([when, ask]) => (
            <Reveal key={when}>
              <p>
                {when} <em>{ask}</em>
              </p>
            </Reveal>
          ))}
        </div>
        <Prose lines={transparency.close} />
      </section>

      <section className="talk talk-past">
        <h2>{past.heading}</h2>
        <Prose lines={past.body} />
      </section>

      <section className="talk talk-boundaries">
        <h2>{boundaries.heading}</h2>
        <Prose lines={boundaries.body} />
      </section>

      <section className="talk talk-hurting">
        <h2>{hurting.heading}</h2>
        <div className="needs">
          {hurting.needs.map((n) => (
            <Reveal key={n}>
              <p>{n}</p>
            </Reveal>
          ))}
        </div>
        <Prose lines={hurting.body} />
      </section>
      <Onward from="understand" />
    </>
  )
}
