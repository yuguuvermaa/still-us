import { useSyncExternalStore } from 'react'
import type { DateFieldId, PromiseChoice, VibeId } from '../content'

/*
  Her draft. It lives in this browser's localStorage and nowhere else.
  Nothing in this file talks to the network. submit.ts is the one place that does,
  and only when she presses send.
*/
export type PromiseAnswer = { choice?: PromiseChoice; own?: string; note?: string; noteOpen?: boolean }
export type DatePlan = { vibe?: VibeId | 'own'; vibeOwn?: string } & Partial<Record<DateFieldId, string>>
export type Draft = {
  session: string
  know: Record<string, string>
  date: DatePlan
  wish: string
  promises: Record<string, PromiseAnswer>
  /** someday cards she tapped. never sent anywhere */
  someday: string[]
  /** which question card is on top, so coming back lands in the same place */
  card: number
  /** what was last confirmed as saved, to know if anything changed since */
  sent?: { at: string; payload: string }
  /** a send whose outcome we never heard back about */
  pending?: { id: string; payload: string }
}

// a new key: last month's draft (different questions) is left alone, never misread as this one
const KEY = 'still-us:19-months'
const fresh = (): Draft => ({ session: crypto.randomUUID(), know: {}, date: {}, wish: '', promises: {}, someday: [], card: 0 })

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

function load(): Draft {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (isObj(saved) && typeof saved.session === 'string') {
      const base = fresh()
      return {
        ...base,
        ...saved,
        know: isObj(saved.know) ? (saved.know as Draft['know']) : base.know,
        date: isObj(saved.date) ? (saved.date as Draft['date']) : base.date,
        promises: isObj(saved.promises) ? (saved.promises as Draft['promises']) : base.promises,
        someday: Array.isArray(saved.someday) ? (saved.someday as string[]) : base.someday,
        wish: typeof saved.wish === 'string' ? saved.wish : '',
        card: typeof saved.card === 'number' ? saved.card : 0,
      } as Draft
    }
  } catch {
    /* unreadable or blocked: start fresh */
  }
  return fresh()
}

let state = load()
const listeners = new Set<() => void>()

export function update(change: (d: Draft) => Draft) {
  state = change(state)
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* private mode or full storage: it still works until the tab closes */
  }
  listeners.forEach((l) => l())
}
export const getDraft = () => state
const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}
export const useDraft = () => useSyncExternalStore(subscribe, getDraft)

export const setKnow = (id: string, text: string) => update((d) => ({ ...d, know: { ...d.know, [id]: text } }))
export const setDate = (change: Partial<DatePlan>) => update((d) => ({ ...d, date: { ...d.date, ...change } }))
export const setWish = (wish: string) => update((d) => ({ ...d, wish }))
export const setCard = (card: number) => update((d) => ({ ...d, card }))
export const setPromise = (id: string, change: Partial<PromiseAnswer>) =>
  update((d) => ({ ...d, promises: { ...d.promises, [id]: { ...d.promises[id], ...change } } }))
export const toggleSomeday = (id: string) =>
  update((d) => ({ ...d, someday: d.someday.includes(id) ? d.someday.filter((s) => s !== id) : [...d.someday, id] }))

export function clearDraft() {
  // the someday stickers and the card she's on aren't her words, so they stay
  update((d) => ({ ...fresh(), someday: d.someday }))
}
