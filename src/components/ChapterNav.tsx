import { useEffect, useRef, useState } from 'react'
import { type ChapterId, chapters, ui } from '../content'
import { scrollToId } from './Chapter'

/** A little list of every chapter, so nothing is ever locked behind anything else. Optional, always there. */
export function ChapterNav() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [shown, setShown] = useState(false)
  const [away, setAway] = useState(false)
  const [current, setCurrent] = useState<ChapterId>('opening')

  useEffect(() => {
    let last = scrollY
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const y = scrollY
        setShown(y > innerHeight * 0.7)
        // steps aside while she reads down, comes back when she scrolls up
        if (Math.abs(y - last) > 8) {
          setAway(y > last)
          last = y
        }
        let here: ChapterId = 'opening'
        for (const c of chapters) {
          const el = document.getElementById(c.id)
          if (el && el.getBoundingClientRect().top < innerHeight * 0.45) here = c.id
        }
        setCurrent(here)
      })
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  const jump = (id: string) => {
    dialog.current?.close()
    // after the sheet has closed, so focus lands in the right place
    requestAnimationFrame(() => scrollToId(id))
  }

  return (
    <>
      <button
        type="button"
        className={`nav-button ${shown ? '' : 'is-hidden'} ${away ? 'is-away' : ''}`}
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
        tabIndex={shown ? 0 : -1}
      >
        <span className="nav-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        {ui.chapters}
      </button>
      <dialog ref={dialog} className="chapters-sheet" aria-labelledby="chapters-title">
        <div className="sheet-top">
          <h2 id="chapters-title">{ui.chapters}</h2>
          <button type="button" className="text-button" onClick={() => dialog.current?.close()}>
            {ui.close} <span aria-hidden="true">×</span>
          </button>
        </div>
        <ol>
          {chapters.map((c, i) => (
            <li key={c.id}>
              <button type="button" className={`sheet-item dot-${c.id}`} aria-current={c.id === current ? 'location' : undefined} onClick={() => jump(c.id)}>
                <span className="sheet-n">{String(i).padStart(2, '0')}</span>
                <span>{c.nav}</span>
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="pill-button" onClick={() => jump('opening')}>
          ↑ {ui.toStart}
        </button>
      </dialog>
    </>
  )
}
