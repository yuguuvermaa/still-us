import { type Draft, update } from './draft'
import { toRows } from './items'
import { getSupabase } from './supabase'

export const payloadOf = (draft: Draft) => JSON.stringify(toRows(draft))

/**
 * The only place anything is sent, and only when she presses send.
 * Resolves only once the database has confirmed the save. All rows go in one insert,
 * so it's all of it or none of it.
 */
export async function submit(draft: Draft): Promise<void> {
  const rows = toRows(draft)
  if (!rows.length) throw new Error('nothing-to-send')
  const payload = JSON.stringify(rows)
  // Same words as a send we never heard back about? Reuse its id, so it can't be saved twice.
  const id = draft.pending?.payload === payload ? draft.pending.id : crypto.randomUUID()
  update((d) => ({ ...d, pending: { id, payload } }))

  const supabase = await getSupabase('story')
  // no .select() afterwards: her side can add, never read back
  const { error } = await supabase
    .from('little_words')
    .insert(rows.map((r) => ({ ...r, submission_id: id, session_id: draft.session })))
    .abortSignal(AbortSignal.timeout(20_000))

  // 23505: these exact rows are already there, meaning the earlier send did arrive
  if (error && error.code !== '23505') throw error
  update((d) => ({ ...d, pending: undefined, sent: { at: new Date().toISOString(), payload } }))
}
