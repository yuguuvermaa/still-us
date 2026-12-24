import { type Draft, hasAnswer, update } from './draft'
import { getSupabase } from './supabase'

export type Row = { question_id: string; response: string | null; note: string | null }

/** Only what she actually answered. Skipped questions are not sent, not even as "skipped". */
export function toRows(draft: Draft): Row[] {
  return Object.entries(draft.answers)
    .filter(([, a]) => hasAnswer(a))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([question_id, a]) => {
      const note = a.note?.trim() || null
      // open questions have no choice, so her words are the response itself
      return a.choice ? { question_id, response: a.choice, note } : { question_id, response: note, note: null }
    })
}

/**
 * The only place anything is sent. Resolves only once the database has confirmed the save.
 * All rows go in one insert, so it's all of it or none of it.
 */
export async function submit(draft: Draft): Promise<void> {
  const rows = toRows(draft)
  const payload = JSON.stringify(rows)
  // Same words as a send we never heard back about? Reuse its id, so it can't be saved twice.
  const id = draft.pending?.payload === payload ? draft.pending.id : crypto.randomUUID()
  update((d) => ({ ...d, pending: { id, payload } }))

  const supabase = await getSupabase()
  const { error } = await supabase
    .from('responses')
    .insert(rows.map((r) => ({ ...r, submission_id: id, session_id: draft.session, status: 'submitted' })))
    .abortSignal(AbortSignal.timeout(20_000))

  // 23505: these exact rows are already there, meaning the earlier send did arrive
  if (error && error.code !== '23505') throw error
  update((d) => ({ ...d, pending: undefined, sent: { at: new Date().toISOString(), payload } }))
}
