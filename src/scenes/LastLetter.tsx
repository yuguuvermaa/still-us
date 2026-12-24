import { m } from 'framer-motion'
import { Photo } from '../components/Photo'
import { Prose } from '../components/Prose'
import { ending, finalLetter } from '../content'
import { go } from '../lib/route'

/** A photograph and a letter. Nothing to press until it's over. */
export function LastLetter() {
  const later = (delay: number) => ({
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { duration: 1.6, delay },
  })
  return (
    <>
      <article className="last">
        <h1 className="hidden">{finalLetter.contents}</h1>
        <Photo id={finalLetter.photo} sizes="(min-width: 800px) 50vw, 100vw" eager />
        <Prose lines={finalLetter.body} className="written" />
      </article>
      <section className="ending">
        <m.h2 {...later(0.4)}>{ending.title}</m.h2>
        <m.p {...later(1.8)}>{ending.sub}</m.p>
        <m.p className="quiet" {...later(5.5)}>
          {ending.quiet}
        </m.p>
        <m.div className="ending-links" {...later(7)}>
          <button type="button" className="link" onClick={() => go('send')}>
            {ending.answers}
          </button>
          <button type="button" className="link" onClick={() => go('hey')}>
            {ending.start}
          </button>
        </m.div>
      </section>
    </>
  )
}
