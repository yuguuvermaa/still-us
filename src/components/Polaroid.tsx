import type { CSSProperties } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { photos, type Snap, ui } from '../content'
import { type LightItem, useLightbox } from './Lightbox'
import { Photo } from './Photo'

export type Tape = 'pink' | 'butter' | 'blue' | 'lavender' | 'sage' | 'peach'
export const toLight = (s: Snap): LightItem => ({ photo: s.id, caption: s.caption })

type Props = {
  snap: Snap
  /** degrees */
  tilt?: number
  tape?: Tape | false
  sizes?: string
  eager?: boolean
  /** a silent clip over the photo */
  video?: string
  /** the photos the lightbox can flip through, and where this one is among them */
  gallery?: Snap[]
  index?: number
  className?: string
  style?: CSSProperties
}

/** A photograph in a white frame, taped down, with a little orange date in the corner. Tap to see it big. */
export function Polaroid({ snap, tilt = 0, tape = 'butter', sizes, eager, video, gallery, index = 0, className = '', style }: Props) {
  const open = useLightbox()
  const still = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const list = gallery ?? [snap]
  return (
    <figure className={`polaroid ${className}`} style={{ '--tilt': `${tilt}deg`, ...style } as CSSProperties}>
      {tape && <span className={`tape tape-${tape}`} aria-hidden="true" />}
      <button type="button" className="polaroid-open" onClick={() => open(list.map(toLight), index)} aria-label={`${ui.openPhoto}: ${photos[snap.id].alt}`}>
        <Photo id={snap.id} sizes={sizes} eager={eager} video={video} paused={paused} />
        {snap.stamp && (
          <span className="stamp" aria-hidden="true">
            {snap.stamp}
          </span>
        )}
      </button>
      {video && !still && (
        <button type="button" className="clip-toggle" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          {paused ? `▶ ${ui.playClip}` : `❚❚ ${ui.pauseClip}`}
        </button>
      )}
      {snap.caption && <figcaption>{snap.caption}</figcaption>}
    </figure>
  )
}
