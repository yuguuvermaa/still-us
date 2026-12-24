import { Onward } from '../components/Onward'
import { Prose } from '../components/Prose'
import { mySide } from '../content'

export function MySide() {
  return (
    <>
      <article className="paper paper-mine">
        <h1>{mySide.heading}</h1>
        <ol className="commitments">
          {mySide.commitments.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ol>
        <Prose lines={mySide.body} className="written" />
      </article>
      <Onward from="my-side" />
    </>
  )
}
