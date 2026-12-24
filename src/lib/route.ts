import { useSyncExternalStore } from 'react'

/** The scenes, in the order they're told. The address only ever holds one of these names. */
export const sceneIds = [
  'hey', 'before', 'letter', 'understand', 'better', 'questions', 'promises',
  'my-side', 'your-side', 'send', 'life', 'last-letter',
] as const
export type SceneId = (typeof sceneIds)[number]
export type Route = SceneId | 'admin'

const read = (): Route => {
  const name = location.hash.replace(/^#\/?/, '')
  if (name === 'admin') return 'admin'
  return (sceneIds as readonly string[]).includes(name) ? (name as SceneId) : 'hey'
}
const subscribe = (cb: () => void) => {
  addEventListener('hashchange', cb)
  return () => removeEventListener('hashchange', cb)
}

export const useRoute = () => useSyncExternalStore(subscribe, read)
export const go = (to: Route) => {
  location.hash = `/${to}`
}
export const nextOf = (id: SceneId): SceneId => sceneIds[Math.min(sceneIds.indexOf(id) + 1, sceneIds.length - 1)]
