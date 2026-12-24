import type { SupabaseClient } from '@supabase/supabase-js'

const url = (import.meta.env.VITE_SUPABASE_URL ?? '').trim()
const key = (import.meta.env.VITE_SUPABASE_KEY ?? '').trim()

/** False until both values are set. The site says so honestly instead of pretending to send. */
export const isConnected = Boolean(url && key)

let client: Promise<SupabaseClient> | null = null

/** Loaded only when something is sent or the dashboard is opened, never while she reads. */
export function getSupabase(): Promise<SupabaseClient> {
  if (!isConnected) return Promise.reject(new Error('not-connected'))
  client ??= import('@supabase/supabase-js').then(({ createClient }) => createClient(url, key))
  client.catch(() => (client = null)) // a failed download can be tried again
  return client
}
