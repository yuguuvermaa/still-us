import { useSyncExternalStore } from 'react'

/** Two places: the story, and Yuri's dashboard at #/admin. The dashboard is never linked from the story. */
export type Route = 'story' | 'admin'

const read = (): Route => (location.hash.replace(/^#\/?/, '') === 'admin' ? 'admin' : 'story')
const subscribe = (cb: () => void) => {
  addEventListener('hashchange', cb)
  return () => removeEventListener('hashchange', cb)
}
export const useRoute = () => useSyncExternalStore(subscribe, read)
