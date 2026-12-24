import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import { lazy, Suspense, useEffect } from 'react'
import { Began } from './chapters/Began'
import { Final } from './chapters/Final'
import { Happiness } from './chapters/Happiness'
import { Imperfect } from './chapters/Imperfect'
import { Know } from './chapters/Know'
import { Letter } from './chapters/Letter'
import { Next } from './chapters/Next'
import { Nineteen } from './chapters/Nineteen'
import { Opening } from './chapters/Opening'
import { Promises } from './chapters/Promises'
import { Someday } from './chapters/Someday'
import { You } from './chapters/You'
import { ChapterNav } from './components/ChapterNav'
import { LightboxProvider } from './components/Lightbox'
import { opening } from './content'
import { useRoute } from './lib/route'

// Yuri's page is its own download, so nothing of it is loaded while she reads
const Admin = lazy(() => import('./admin/Admin'))

export function App() {
  const route = useRoute()
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        {route === 'admin' ? (
          <Suspense fallback={<p className="admin-loading">loading…</p>}>
            <Admin />
          </Suspense>
        ) : (
          <Story />
        )}
      </LazyMotion>
    </MotionConfig>
  )
}

/** The whole scrapbook, one chapter after another. */
function Story() {
  useEffect(() => {
    document.title = opening.title
  }, [])
  return (
    <LightboxProvider>
      <a className="skip-link" href="#began">
        skip to the first chapter
      </a>
      <ChapterNav />
      <main>
        <Opening />
        <Began />
        <You />
        <Nineteen />
        <Happiness />
        <Imperfect />
        <Someday />
        <Know />
        <Promises />
        <Letter />
        <Next />
        <Final />
      </main>
      <div className="grain" aria-hidden="true" />
    </LightboxProvider>
  )
}
