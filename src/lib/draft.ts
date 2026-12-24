import { useSyncExternalStore } from 'react'

/*
  Her draft. It lives in this browser's localStorage and nowhere else.
  Nothing in this file talks to the network. See submit.ts for the one place that does.
*/
export type Answer = { choice?: string; note?: string }
export type Draft = {
  session: string
  answers: Record<string, Answer>
  /** which question she's on in each part, so coming back lands in the same place */
  steps: Record<string, number>
  /** last scene she was reading */
  place?: string
  /** what was last confirmed as saved, to know if anything changed since */
  sent?: { at: string; payload: string }
  /** a send whose outcome we never heard back about */
  pending?: { id: string; payload: string }
}

const KEY = 'still-us'
const fresh = (): Draft => ({ session: crypto.randomUUID(), answers: {}, steps: {} })

function load(): Draft {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (saved && typeof saved.session === 'string') return { ...fresh(), ...saved }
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
export const useDraft = () =>
  useSyncExternalStore((cb) => {
    listeners.add(cb)
    return () => listeners.delete(cb)
  }, getDraft)

export const setAnswer = (id: string, change: Answer) =>
  update((d) => ({ ...d, answers: { ...d.answers, [id]: { ...d.answers[id], ...change } } }))

export const removeAnswer = (id: string) =>
  update((d) => {
    const answers = { ...d.answers }
    delete answers[id]
    return { ...d, answers }
  })

export const setStep = (part: string, step: number) => update((d) => ({ ...d, steps: { ...d.steps, [part]: step } }))

export function clearDraft() {
  state = fresh()
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* nothing was stored */
  }
  listeners.forEach((l) => l())
}

export const hasAnswer = (a?: Answer) => Boolean(a?.choice || a?.note?.trim())
