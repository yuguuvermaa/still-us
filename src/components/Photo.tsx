import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { photos, type PhotoId, ui } from '../content'
import sizes from '../photo-sizes.json'

export const photoUrl = (file: string) => `${import.meta.env.BASE_URL}photos/${file}`
export const photoSize = (id: PhotoId) => sizes[id]

type Props = {
  id: PhotoId
  /** how wide it's shown, so phones download the small one */
  sizes?: string
  /** fill the parent instead of keeping the photo's own shape */
  fill?: boolean
  eager?: boolean
  /** a silent clip that plays over the photo while it's on screen */
  video?: string
  /** the clip can be paused from outside */
  paused?: boolean
  className?: string
}

/** A photograph that develops: pale and warm first, like a fresh polaroid, then itself in full colour. */
export function Photo({ id, sizes: shown = '100vw', fill, eager, video, paused, className = '' }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const clip = useRef<HTMLVideoElement>(null)
  const seen = useInView(box, { once: true, amount: 0.25 })
  const near = useInView(box, { margin: '200px' })
  const still = useReducedMotion()
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  const { w, h } = sizes[id]
  const { alt, focus } = photos[id]

  useEffect(() => {
    if (img.current?.complete && img.current.naturalWidth) setState('ready')
  }, [])
  useEffect(() => {
    const v = clip.current
    if (!v) return
    if (near && !paused) v.play().catch(() => {}) // low power mode refuses. the photo stays, which is fine
    else v.pause()
  }, [near, paused, state])

  return (
    <div
      ref={box}
      className={`print ${state === 'ready' ? 'loaded' : ''} ${seen && state === 'ready' ? 'developed' : ''} ${fill ? 'print-fill' : ''} ${className}`}
      style={fill ? undefined : { aspectRatio: `${w} / ${h}` }}
    >
      {state === 'failed' ? (
        <p className="print-failed">{ui.photoFailed}</p>
      ) : (
        <img
          ref={img}
          src={photoUrl(`${id}-lg.webp`)}
          srcSet={`${photoUrl(`${id}-sm.webp`)} ${Math.min(w, 720)}w, ${photoUrl(`${id}-lg.webp`)} ${w + 1}w`}
          sizes={shown}
          width={w}
          height={h}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          style={{ objectPosition: focus }}
          onLoad={() => setState('ready')}
          onError={() => setState('failed')}
        />
      )}
      {video && !still && state === 'ready' && near && (
        <video ref={clip} src={photoUrl(video)} muted loop playsInline autoPlay={!paused} aria-hidden="true" style={{ objectPosition: focus }} />
      )}
    </div>
  )
}
