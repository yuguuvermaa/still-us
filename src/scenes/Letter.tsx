import { Onward } from '../components/Onward'
import { Photo } from '../components/Photo'
import { Prose } from '../components/Prose'
import { letter } from '../content'

/** Nothing moves here except the photo. The writing gets the room. */
export function Letter() {
  return (
    <>
      <article className="letter">
        <h1>{letter.heading}</h1>
        <Photo id={letter.photo} caption={letter.caption} sizes="(min-width: 800px) 36vw, 100vw" eager />
        <Prose lines={letter.body} className="written" />
      </article>
      <Onward from="letter" />
    </>
  )
}
