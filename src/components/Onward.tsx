import { go, nextOf, type SceneId } from '../lib/route'
import { titles } from '../scenes/titles'

/** The way into the next scene, named after it. */
export function Onward({ from }: { from: SceneId }) {
  const next = nextOf(from)
  return (
    <nav className="onward" aria-label="next part">
      <button type="button" onClick={() => go(next)}>
        <span>{titles[next]}</span>
        <Arrow />
      </button>
    </nav>
  )
}

export function Arrow({ back }: { back?: boolean }) {
  return (
    <svg className="arrow" viewBox="0 0 40 12" aria-hidden="true" style={back ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M0 6h38M33 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
