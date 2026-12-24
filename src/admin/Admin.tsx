import type { SupabaseClient } from '@supabase/supabase-js'
import { type FormEvent, useCallback, useEffect, useState } from 'react'
import { better } from '../content'
import { getSupabase, isConnected } from '../lib/supabase'
import { parts } from '../scenes/asked'

type Row = {
  submission_id: string
  session_id: string
  question_id: string
  response: string | null
  note: string | null
  status: string
  created_at: string
}
type Submission = { id: string; at: string; session: string; rows: Row[] }
type View = 'checking' | 'signed-out' | 'loading' | 'not-allowed' | 'error' | 'ready'

/** Yuri's page. Hiding it isn't what keeps it private: the database only answers his account. */
export default function Admin() {
  if (!isConnected) {
    return (
      <main className="admin">
        <h1>answers</h1>
        <p className="notice">Supabase isn’t connected yet, so nothing can be sent or read. Follow step 1 and 2 in the README, then rebuild.</p>
      </main>
    )
  }
  return <Dashboard />
}

function Dashboard() {
  const [view, setView] = useState<View>('checking')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [list, setList] = useState<Submission[]>([])

  const load = useCallback(async (supabase: SupabaseClient) => {
    setView('loading')
    // Without this check, a wrong account would just look like "no answers yet".
    const me = await supabase.from('admins').select('user_id').maybeSingle()
    if (me.error) throw me.error
    if (!me.data) return setView('not-allowed')
    const { data, error } = await supabase.from('responses').select('*').order('created_at', { ascending: false }).order('question_id')
    if (error) throw error
    const groups = new Map<string, Submission>()
    for (const row of data as Row[]) {
      const g = groups.get(row.submission_id) ?? { id: row.submission_id, at: row.created_at, session: row.session_id, rows: [] }
      g.rows.push(row)
      groups.set(row.submission_id, g)
    }
    setList([...groups.values()])
    setView('ready')
  }, [])

  const refresh = useCallback(async () => {
    try {
      const supabase = await getSupabase()
      const { data } = await supabase.auth.getSession()
      if (!data.session) return setView('signed-out')
      await load(supabase)
    } catch (e) {
      setError((e as Error).message ?? 'something went wrong')
      setView('error')
    }
  }, [load])

  useEffect(() => {
    document.title = 'answers'
    void refresh()
  }, [refresh])

  const signIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      const supabase = await getSupabase()
      const { error } = await supabase.auth.signInWithPassword({ email: String(form.get('email')), password: String(form.get('password')) })
      if (error) setError(error.message)
      else await refresh()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }
  const signOut = async () => {
    const supabase = await getSupabase()
    await supabase.auth.signOut({ scope: 'local' })
    setList([])
    setView('signed-out')
  }

  return (
    <main className="admin">
      <header>
        <h1>answers</h1>
        {view !== 'checking' && view !== 'signed-out' && (
          <div>
            <button type="button" className="link" onClick={refresh}>refresh</button>
            <button type="button" className="link" onClick={signOut}>sign out</button>
          </div>
        )}
      </header>

      {(view === 'checking' || view === 'loading') && <p role="status">loading…</p>}

      {view === 'signed-out' && (
        <form onSubmit={signIn}>
          <label>email<input name="email" type="email" autoComplete="username" required /></label>
          <label>password<input name="password" type="password" autoComplete="current-password" required /></label>
          <button type="submit" className="button" disabled={busy}>{busy ? 'signing in…' : 'sign in'}</button>
          {error && <p className="notice" role="alert">{error}</p>}
        </form>
      )}

      {view === 'not-allowed' && <p className="notice">This account is signed in but isn’t the admin. Run the “make me the admin” line from the README in the Supabase SQL editor, then refresh.</p>}
      {view === 'error' && <p className="notice" role="alert">Couldn’t load the answers: {error}</p>}

      {view === 'ready' && (
        <>
          <blockquote>
            {better.body.find((l) => l.startsWith('and when you tell me something difficult'))}
          </blockquote>
          {!list.length && <p>Nothing has been sent yet.</p>}
          {list.map((s, i) => (
            <details key={s.id} open={i === 0} className="submission">
              <summary>
                {new Date(s.at).toLocaleString('en-IN', { dateStyle: 'long', timeStyle: 'short' })}
                {list.length > 1 && <small>{i === 0 ? 'latest' : 'earlier version'}</small>}
              </summary>
              <Answers rows={s.rows} />
              <p className="explain">{s.rows[0].status} · session {s.session.slice(0, 8)}</p>
            </details>
          ))}
        </>
      )}
    </main>
  )
}

function Answers({ rows }: { rows: Row[] }) {
  const byId = new Map(rows.map((r) => [r.question_id, r]))
  const known = new Set(parts.flatMap((p) => p.items.map((i) => i.id)))
  const groups = [
    ...parts,
    // anything whose question was later taken out of content.ts still shows up
    { part: 'other', title: 'other', items: rows.filter((r) => !known.has(r.question_id)).map((r) => ({ id: r.question_id, text: r.question_id })) },
  ]
  return groups.map((p) => {
    const items = p.items.filter((it) => byId.has(it.id))
    if (!items.length) return null
    return (
      <section key={p.part} className="readback">
        <h2>{p.title}</h2>
        {items.map((it) => {
          const r = byId.get(it.id)!
          return (
            <div key={it.id} className="said">
              <h3>{it.text}</h3>
              {r.response && <p className="said-choice">{r.response}</p>}
              {r.note && <p className="said-note">{r.note}</p>}
            </div>
          )
        })}
      </section>
    )
  })
}
