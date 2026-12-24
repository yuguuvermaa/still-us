import type { SupabaseClient } from '@supabase/supabase-js'
import { type FormEvent, useCallback, useEffect, useState } from 'react'
import { Doodle } from '../components/Doodle'
import { know, promises } from '../content'
import { choiceLabel, dateItems, vibeLabel } from '../lib/items'
import { getSupabase, isConnected } from '../lib/supabase'

type Row = {
  submission_id: string
  session_id: string
  item_id: string
  choice: string | null
  words: string | null
  note: string | null
  created_at: string
}
type Submission = { id: string; at: string; rows: Map<string, Row> }
type View = 'checking' | 'signed-out' | 'loading' | 'not-allowed' | 'error' | 'ready'

const when = (iso: string) => new Date(iso).toLocaleString('en-IN', { dateStyle: 'long', timeStyle: 'short' }).toLowerCase()

/**
 * Yuri's page, at #/admin. Not linked from the story.
 * Hiding it isn't what keeps it private: the database itself only answers the admin account (see supabase/schema.sql).
 */
export default function Admin() {
  useEffect(() => {
    document.title = 'her little words'
  }, [])
  if (!isConnected) {
    return (
      <main className="admin">
        <h1>her little words</h1>
        <p className="notice">Supabase isn’t connected yet, so nothing can be sent or read. Follow steps 1 and 2 in the README, then rebuild.</p>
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
    // Without this check, a wrong account would just look like "nothing sent yet".
    const me = await supabase.from('admins').select('user_id').maybeSingle()
    if (me.error) throw me.error
    if (!me.data) return setView('not-allowed')
    const { data, error } = await supabase
      .from('little_words')
      .select('submission_id, session_id, item_id, choice, words, note, created_at')
      .order('created_at', { ascending: false })
      .order('item_id')
    if (error) throw error
    const groups = new Map<string, Submission>()
    for (const row of data as Row[]) {
      const g = groups.get(row.submission_id) ?? { id: row.submission_id, at: row.created_at, rows: new Map() }
      g.rows.set(row.item_id, row)
      groups.set(row.submission_id, g)
    }
    setList([...groups.values()].sort((a, b) => b.at.localeCompare(a.at)))
    setView('ready')
  }, [])

  const refresh = useCallback(async () => {
    try {
      const supabase = await getSupabase('admin')
      const { data } = await supabase.auth.getSession()
      if (!data.session) return setView('signed-out')
      await load(supabase)
    } catch (e) {
      const err = e as { message?: string; code?: string }
      // an expired sign-in shows the sign-in form again, not an error
      if (err.code === 'PGRST301' || /jwt/i.test(err.message ?? '')) return setView('signed-out')
      setError(err.message ?? 'something went wrong')
      setView('error')
    }
  }, [load])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const signIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setBusy(true)
    setError('')
    try {
      const supabase = await getSupabase('admin')
      const { error } = await supabase.auth.signInWithPassword({ email: String(form.get('email')).trim(), password: String(form.get('password')) })
      if (error) setError(error.message)
      else await refresh()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }
  const signOut = async () => {
    const supabase = await getSupabase('admin')
    await supabase.auth.signOut({ scope: 'local' })
    setList([])
    setView('signed-out')
  }

  const [latest, ...earlier] = list
  return (
    <main className="admin">
      <header className="admin-top">
        <div>
          <p className="hand admin-kicker">only for you</p>
          <h1>her little words</h1>
        </div>
        {view !== 'checking' && view !== 'signed-out' && (
          <div className="admin-actions">
            <button type="button" className="text-button small" onClick={refresh}>
              refresh
            </button>
            <button type="button" className="text-button small" onClick={signOut}>
              sign out
            </button>
          </div>
        )}
      </header>

      {(view === 'checking' || view === 'loading') && <p role="status">loading…</p>}

      {view === 'signed-out' && (
        <form className="admin-form" onSubmit={signIn}>
          <label>
            email
            <input name="email" type="email" autoComplete="username" required />
          </label>
          <label>
            password
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          <button type="submit" className="big-button" disabled={busy}>
            {busy ? 'signing in…' : 'sign in'}
          </button>
          {error && (
            <p className="notice" role="alert">
              {error}
            </p>
          )}
        </form>
      )}

      {view === 'not-allowed' && (
        <p className="notice">This account is signed in but isn’t the admin, so the database shows it nothing. Run the “make me the admin” line from the README in the Supabase SQL editor, then refresh.</p>
      )}
      {view === 'error' && (
        <p className="notice" role="alert">
          Couldn’t load her words: {error}
        </p>
      )}

      {view === 'ready' && (
        <>
          {!latest && <p className="admin-empty">nothing has been sent yet. when she sends something, it’ll be here.</p>}
          {latest && (
            <article className="version is-latest">
              <p className="version-tag">
                <span className="badge">latest</span> sent {when(latest.at)}
              </p>
              <Answers s={latest} />
            </article>
          )}
          {earlier.length > 0 && (
            <section className="earlier">
              <h2>earlier versions</h2>
              <p className="small-print">kept exactly as she sent them. the one above is the newest.</p>
              {earlier.map((s) => (
                <details key={s.id} className="version">
                  <summary>
                    <span className="badge badge-soft">earlier version</span> sent {when(s.at)}
                  </summary>
                  <Answers s={s} />
                </details>
              ))}
            </section>
          )}
        </>
      )}
    </main>
  )
}

/** One submission, laid out like the site. Anything she didn't answer just says so, gently. */
function Answers({ s }: { s: Submission }) {
  const r = (id: string) => s.rows.get(id)
  const known = new Set([...know.questions.map((q) => q.id), 'date-vibe', ...dateItems.map((d) => d.id), 'wish', ...promises.list.map((p) => p.id)])
  const other = [...s.rows.values()].filter((x) => !known.has(x.item_id))
  const vibe = r('date-vibe')
  return (
    <div className="answers">
      <section className="a-block">
        <h3>the things i wanted to know</h3>
        {know.questions.map((q) => (
          <div key={q.id} className="a-item">
            <p className="a-q">{q.ask}</p>
            {r(q.id)?.words ? <p className="a-words">{r(q.id)!.words}</p> : <NotAnswered />}
          </div>
        ))}
      </section>

      <section className="a-block">
        <h3>our next date</h3>
        <dl className="a-date">
          <div>
            <dt>the vibe</dt>
            <dd>{vibe ? (vibeLabel(vibe.choice) ?? vibe.words) : <NotAnswered />}</dd>
          </div>
          {dateItems.map((d) => (
            <div key={d.id}>
              <dt>{d.label}</dt>
              <dd>{r(d.id)?.words ?? <NotAnswered />}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="a-block">
        <h3>her wish for our next 19 months</h3>
        {r('wish')?.words ? <p className="a-words a-wish">{r('wish')!.words}</p> : <NotAnswered />}
      </section>

      <section className="a-block">
        <h3>her little promises</h3>
        <ol className="a-promises">
          {promises.list.map((p) => {
            const a = r(p.id)
            return (
              <li key={p.id} className="a-promise">
                <p className="a-q">{p.title}</p>
                {a?.choice ? <span className={`badge choice-${a.choice}`}>{choiceLabel(a.choice)}</span> : <NotAnswered />}
                {a?.words && (
                  <p className="a-words">
                    <span className="a-label">in her words: </span>
                    {a.words}
                  </p>
                )}
                {a?.note && (
                  <p className="a-note">
                    <span className="a-label">her note: </span>
                    {a.note}
                  </p>
                )}
              </li>
            )
          })}
        </ol>
      </section>

      {other.length > 0 && (
        <section className="a-block">
          <h3>other</h3>
          {other.map((x) => (
            <p key={x.item_id} className="a-words">
              {x.item_id}: {[x.choice, x.words, x.note].filter(Boolean).join(' · ')}
            </p>
          ))}
        </section>
      )}
    </div>
  )
}

function NotAnswered() {
  return (
    <span className="not-answered">
      <Doodle name="sparkle" /> not answered
    </span>
  )
}
