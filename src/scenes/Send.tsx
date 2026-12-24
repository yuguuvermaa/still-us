import { useState } from 'react'
import { Disclosure } from '../components/Conversation'
import { Onward } from '../components/Onward'
import { privacy, send } from '../content'
import { clearDraft, getDraft, hasAnswer, removeAnswer, setStep, useDraft } from '../lib/draft'
import { go } from '../lib/route'
import { submit, toRows } from '../lib/submit'
import { isConnected } from '../lib/supabase'
import { parts } from './asked'

type Status = 'idle' | 'sending' | 'failed' | 'offline'

export function Send() {
  const draft = useDraft()
  const [status, setStatus] = useState<Status>('idle')
  const [copy, setCopy] = useState<'' | 'copied' | 'failed'>('')
  const [clearing, setClearing] = useState(false)

  const rows = toRows(draft)
  const payload = JSON.stringify(rows)
  const upToDate = draft.sent?.payload === payload
  const answered = parts
    .map((p) => ({ ...p, items: p.items.filter((it) => hasAnswer(draft.answers[it.id])) }))
    .filter((p) => p.items.length)

  const onSend = async () => {
    if (status === 'sending') return
    setStatus('sending')
    try {
      await submit(getDraft())
      setStatus('idle')
      window.scrollTo(0, 0)
    } catch {
      setStatus(navigator.onLine ? 'failed' : 'offline')
    }
  }
  const onCopy = async () => {
    const text = answered
      .flatMap((p) => p.items.map((it) => [it.text, draft.answers[it.id].choice, draft.answers[it.id].note?.trim()].filter(Boolean).join('\n')))
      .join('\n\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopy('copied')
    } catch {
      setCopy('failed')
    }
  }

  return (
    <>
      <div className="send">
        <div role="status">
          {upToDate && draft.sent && rows.length > 0 && (
            <div className="sent">
              <h1>{send.sentHeading}</h1>
              <p>{send.sentBody}</p>
              <p className="explain">
                {send.sentAt} {new Date(draft.sent.at).toLocaleString('en-IN', { dateStyle: 'long', timeStyle: 'short' }).toLowerCase()}. {send.sentNote}
              </p>
            </div>
          )}
        </div>

        {!upToDate || !rows.length ? (
          <>
            <h1>{send.heading}</h1>
            <p className="lead">{rows.length ? send.lead : send.empty}</p>
          </>
        ) : null}

        {answered.map((p) => (
          <section key={p.part} className="readback">
            <h2>{p.title}</h2>
            {p.items.map((it) => {
              const a = draft.answers[it.id]
              return (
                <div key={it.id} className="said">
                  <h3>{it.text}</h3>
                  {a.choice && <p className="said-choice">{a.choice}</p>}
                  {a.note?.trim() && <p className="said-note">{a.note.trim()}</p>}
                  <div className="said-actions">
                    <button
                      type="button"
                      className="link"
                      aria-label={`${send.edit}: ${it.text}`}
                      disabled={status === 'sending'}
                      onClick={() => {
                        setStep(p.part, it.step)
                        go(p.part)
                      }}
                    >
                      {send.edit}
                    </button>
                    <button type="button" className="link" aria-label={`${send.remove}: ${it.text}`} disabled={status === 'sending'} onClick={() => removeAnswer(it.id)}>
                      {send.remove}
                    </button>
                  </div>
                </div>
              )
            })}
          </section>
        ))}

        {rows.length > 0 && !upToDate && (
          <div className="send-action">
            {draft.sent && <p>{send.changed}</p>}
            {isConnected ? (
              <>
                <Disclosure />
                <button type="button" className="button" onClick={onSend} aria-disabled={status === 'sending'}>
                  {status === 'sending' ? send.sending : draft.sent ? send.buttonAgain : send.button}
                </button>
              </>
            ) : (
              <p className="notice">{privacy.notConnected}</p>
            )}
            <div role="alert">
              {status === 'failed' && <p className="notice">{send.failed}</p>}
              {status === 'offline' && <p className="notice">{send.offline}</p>}
            </div>
            {(!isConnected || status === 'failed' || status === 'offline') && (
              <button type="button" className="link" onClick={onCopy}>
                {copy === 'copied' ? send.copied : copy === 'failed' ? send.copyFailed : send.copy}
              </button>
            )}
          </div>
        )}

        {rows.length > 0 && status !== 'sending' && (
          <div className="clear">
            {clearing ? (
              <>
                <button
                  type="button"
                  className="link"
                  onClick={() => {
                    clearDraft()
                    setClearing(false)
                  }}
                >
                  {send.clearConfirm}
                </button>
                <button type="button" className="link" onClick={() => setClearing(false)}>
                  {send.clearCancel}
                </button>
              </>
            ) : (
              <button type="button" className="link" onClick={() => setClearing(true)}>
                {send.clear}
              </button>
            )}
          </div>
        )}
      </div>
      <Onward from="send" />
    </>
  )
}
