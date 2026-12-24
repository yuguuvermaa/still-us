import { AnimatePresence, m } from 'framer-motion'
import { createContext, type ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { photos, type PhotoId, ui } from '../content'
import { Arrow, Doodle } from './Doodle'
import { photoSize, photoUrl } from './Photo'

/** One thing to look at closely: a photo, or a month that only has words. */
export type LightItem = { photo?: PhotoId; title?: string; date?: string; caption?: string; empty?: boolean }

const Ctx = createContext<(items: LightItem[], index: number) => void>(() => {})
export const useLightbox = () => useContext(Ctx)

export function LightboxProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const [items, setItems] = useState<LightItem[]>([])
  const [at, setAt] = useState(0)
  const [dir, setDir] = useState(0)
  const swipe = useRef<{ x: number; y: number } | null>(null)

  const open = useCallback((list: LightItem[], index: number) => {
    opener.current = document.activeElement as HTMLElement | null
    setItems(list)
    setAt(index)
    setDir(0)
    dialog.current?.showModal()
    document.documentElement.classList.add('locked')
  }, [])
  const close = () => dialog.current?.close()
  const go = useCallback(
    (step: number) => {
      setDir(step)
      setAt((i) => Math.min(Math.max(i + step, 0), items.length - 1))
    },
    [items.length],
  )

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    const onClose = () => {
      document.documentElement.classList.remove('locked')
      opener.current?.focus({ preventScroll: true })
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    d.addEventListener('close', onClose)
    d.addEventListener('keydown', onKey)
    return () => {
      d.removeEventListener('close', onClose)
      d.removeEventListener('keydown', onKey)
    }
  }, [go])

  const item = items[at]
  const many = items.length > 1

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={item?.title ?? item?.caption ?? 'photo'}
        onClick={(e) => {
          // a tap on the dark around the photo closes it
          if (e.target === e.currentTarget) close()
        }}
      >
        <button type="button" className="lightbox-close" onClick={close}>
          {ui.close} <span aria-hidden="true">×</span>
        </button>
        {item && (
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <m.figure
              key={at}
              className="lightbox-figure"
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.3 }}
              onPointerDown={(e) => (swipe.current = { x: e.clientX, y: e.clientY })}
              onPointerUp={(e) => {
                const s = swipe.current
                swipe.current = null
                if (!s || !many) return
                const dx = e.clientX - s.x
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1)
              }}
            >
              {item.photo ? (
                <img
                  className="lightbox-photo"
                  src={photoUrl(`${item.photo}-lg.webp`)}
                  width={photoSize(item.photo).w}
                  height={photoSize(item.photo).h}
                  alt={photos[item.photo].alt}
                  draggable={false}
                />
              ) : (
                <div className={`lightbox-note ${item.empty ? 'is-empty' : ''}`}>
                  <Doodle name={item.empty ? 'camera' : 'heart'} />
                  <p>{item.caption}</p>
                </div>
              )}
              <figcaption>
                {item.title && <span className="lightbox-title">{item.title}</span>}
                {item.date && <span className="lightbox-date">{item.date}</span>}
                {item.photo && item.caption && <span className="lightbox-caption">{item.caption}</span>}
              </figcaption>
            </m.figure>
          </AnimatePresence>
        )}
        {many && (
          <nav className="lightbox-nav" aria-label="photos">
            <button type="button" onClick={() => go(-1)} disabled={at === 0} aria-label={ui.previous}>
              <Arrow back />
            </button>
            <span className="counter" aria-live="polite">
              {String(at + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button type="button" onClick={() => go(1)} disabled={at === items.length - 1} aria-label={ui.next}>
              <Arrow />
            </button>
          </nav>
        )}
      </dialog>
    </Ctx.Provider>
  )
}
