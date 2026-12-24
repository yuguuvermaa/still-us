import { know, promises, type PromiseChoice, type VibeId } from '../content'
import type { Draft } from './draft'

/** One row in public.little_words. Built the same way for the review page, the send, and the dashboard. */
export type Row = { item_id: string; choice: string | null; words: string | null; note: string | null }

const clean = (s?: string) => s?.trim() || null
const vibeIds = know.date.vibes.map((v) => v.id) as string[]
export const dateItems = know.date.fields.map((f) => ({ id: `date-${f.id}`, field: f.id, label: f.label }))

/**
 * Only what she actually wrote or chose. Skipped things are not sent, not even as "skipped".
 * What this returns is exactly what the review page shows and exactly what gets sent.
 */
export function toRows(d: Draft): Row[] {
  const rows: Row[] = []
  for (const q of know.questions) {
    const words = clean(d.know[q.id])
    if (words) rows.push({ item_id: q.id, choice: null, words, note: null })
  }
  const { vibe, vibeOwn } = d.date
  if (vibe && vibe !== 'own' && vibeIds.includes(vibe)) rows.push({ item_id: 'date-vibe', choice: vibe, words: null, note: null })
  if (vibe === 'own' && clean(vibeOwn)) rows.push({ item_id: 'date-vibe', choice: null, words: clean(vibeOwn), note: null })
  for (const f of dateItems) {
    const words = clean(d.date[f.field])
    if (words) rows.push({ item_id: f.id, choice: null, words, note: null })
  }
  const wish = clean(d.wish)
  if (wish) rows.push({ item_id: 'wish', choice: null, words: wish, note: null })
  for (const p of promises.list) {
    const a = d.promises[p.id]
    const choice = a?.choice ?? null
    // her own version only travels with "i'd put it differently", same as the database insists
    const words = choice === 'differently' ? clean(a?.own) : null
    const note = a?.noteOpen ? clean(a?.note) : null
    if (choice || note) rows.push({ item_id: p.id, choice, words, note })
  }
  return rows
}

export const choiceLabel = (c: string | null) => promises.choices.find((x) => x.id === (c as PromiseChoice))?.label
export const vibeLabel = (c: string | null) => know.date.vibes.find((v) => v.id === (c as VibeId))?.label
