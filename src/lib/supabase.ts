import type { SupabaseClient } from '@supabase/supabase-js'

const url = (import.meta.env.VITE_SUPABASE_URL ?? '').trim()
const key = (import.meta.env.VITE_SUPABASE_KEY ?? '').trim()

/** False until both values are set. The site says so honestly instead of pretending to send. */
export const isConnected = Boolean(url && key)

const clients: Partial<Record<'story' | 'admin', Promise<SupabaseClient>>> = {}

/**
 * Loaded only when she presses send, or when the dashboard opens. Never while she reads,
 * so opening the site sends nothing anywhere.
 *
 * 'story' is her side: it never signs in and never stores a session.
 * 'admin' is Yuri's dashboard: it remembers his sign-in under its own key.
 */
export function getSupabase(kind: 'story' | 'admin'): Promise<SupabaseClient> {
  if (!isConnected) return Promise.reject(new Error('not-connected'))
  const made = (clients[kind] ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(
      url,
      key,
      kind === 'story'
        ? { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }
        : { auth: { storageKey: 'still-us-admin', persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } },
    ),
  ))
  made.catch(() => delete clients[kind]) // a failed download can be tried again
  return made
}
