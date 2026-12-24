import { useEffect, useRef, useState } from 'react'
import { ui } from '../content'
import { go, type SceneId, sceneIds } from '../lib/route'
import { titles } from '../scenes/titles'

/** A table of contents, so nothing is ever locked behind anything else. */
export function Contents({ current }: { current: SceneId }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [away, setAway] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    dialog.current?.close()
    setAway(false)
  }, [current])
  // steps aside while she reads down, comes back when she scrolls up
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      if (Math.abs(y - last) < 8) return
      setAway(y > last && y > 80)
      last = y
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <button type="button" className={`contents-button ${scrolled ? 'over' : ''} ${away ? 'away' : ''}`} onClick={() => dialog.current?.showModal()}>
        {ui.contents}
      </button>
      <dialog ref={dialog} className="contents" aria-label={ui.contents}>
        <button type="button" className="contents-button" onClick={() => dialog.current?.close()}>
          {ui.close}
        </button>
        <ol>
          {sceneIds.slice(1).map((id) => (
            <li key={id}>
              <button
                type="button"
                aria-current={id === current ? 'page' : undefined}
                onClick={() => {
                  dialog.current?.close()
                  go(id)
                }}
              >
                {titles[id]}
              </button>
            </li>
          ))}
        </ol>
      </dialog>
    </>
  )
}
