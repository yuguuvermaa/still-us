import { Onward } from '../components/Onward'
import { Prose } from '../components/Prose'
import { better } from '../content'

export function Better() {
  return (
    <>
      <article className="paper">
        <h1>{better.heading}</h1>
        <Prose lines={better.body} className="written" />
      </article>
      <Onward from="better" />
    </>
  )
}
