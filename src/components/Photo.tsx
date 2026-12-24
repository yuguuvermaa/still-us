import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { photos, type PhotoId, ui } from '../content'
import sizes from '../photo-sizes.json'

export const photoUrl = (file: string) => `${import.meta.env.BASE_URL}photos/${file}`

type Props = {
  id: PhotoId
  /** how wide it's shown, so phones download the small one */
  sizes?: string
  /** fill the parent instead of keeping the photo's own shape */
  fill?: boolean
  eager?: boolean
  caption?: string
  video?: string
  className?: string
}

/** A photograph that develops: burgundy first, like a print under a darkroom light, then itself. */
export function Photo({ id, sizes: shown = '100vw', fill, eager, caption, video, className = '' }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const clip = useRef<HTMLVideoElement>(null)
  const seen = useInView(box, { once: true, amount: 0.2 })
  const near = useInView(box, { margin: '200px' })
  const still = useReducedMotion()
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading')
  const { w, h } = sizes[id]
  const { alt, focus } = photos[id]

  useEffect(() => {
    if (img.current?.complete && img.current.naturalWidth) setState('ready')
  }, [])
  useEffect(() => {
    if (near) clip.current?.play().catch(() => {}) // low power mode refuses. the photo stays, which is fine
    else clip.current?.pause()
  }, [near])

  return (
    <figure className={`photo ${fill ? 'photo-fill' : ''} ${className}`}>
      <div
        ref={box}
        className={`print ${seen && state === 'ready' ? 'developed' : ''}`}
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
          <video ref={clip} src={photoUrl(video)} muted loop playsInline autoPlay aria-hidden="true" style={{ objectPosition: focus }} />
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
