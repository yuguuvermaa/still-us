import { AnimatePresence, domAnimation, LazyMotion, m, MotionConfig } from 'framer-motion'
import { type ComponentType, lazy, Suspense, useEffect, useRef } from 'react'
import { Contents } from './components/Contents'
import { update } from './lib/draft'
import { type SceneId, useRoute } from './lib/route'
import { Before } from './scenes/Before'
import { Better } from './scenes/Better'
import { Invitation } from './scenes/Invitation'
import { LastLetter } from './scenes/LastLetter'
import { Letter } from './scenes/Letter'
import { Life } from './scenes/Life'
import { MySide } from './scenes/MySide'
import { Promises } from './scenes/Promises'
import { Questions } from './scenes/Questions'
import { Send } from './scenes/Send'
import { titles } from './scenes/titles'
import { Understand } from './scenes/Understand'
import { YourSide } from './scenes/YourSide'

const Admin = lazy(() => import('./admin/Admin'))

const scenes: Record<SceneId, ComponentType> = {
  hey: Invitation,
  before: Before,
  letter: Letter,
  understand: Understand,
  better: Better,
  questions: Questions,
  promises: Promises,
  'my-side': MySide,
  'your-side': YourSide,
  send: Send,
  life: Life,
  'last-letter': LastLetter,
}

export function App() {
  const route = useRoute()
  if (route === 'admin') {
    return (
      <Suspense fallback={<p className="admin-loading">loading…</p>}>
        <Admin />
      </Suspense>
    )
  }
  return <Experience id={route} />
}

function Experience({ id }: { id: SceneId }) {
  const Scene = scenes[id]
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)

  useEffect(() => {
    history.scrollRestoration = 'manual'
  }, [])
  useEffect(() => {
    // remembered on this device only, for "pick up where you left off"
    if (id !== 'hey') update((d) => (d.place === id ? d : { ...d, place: id }))
    document.title = id === 'hey' ? titles.hey : `${titles[id]} · ${titles.hey}`
  }, [id])

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {id !== 'hey' && id !== 'last-letter' && <Contents current={id} />}
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <m.main
            key={id}
            ref={main}
            tabIndex={-1}
            className={`scene scene-${id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            onAnimationStart={() => {
              if (first.current) first.current = false
              else main.current?.focus({ preventScroll: true })
            }}
          >
            <Scene />
          </m.main>
        </AnimatePresence>
        <div className="grain" aria-hidden="true" />
      </LazyMotion>
    </MotionConfig>
  )
}
