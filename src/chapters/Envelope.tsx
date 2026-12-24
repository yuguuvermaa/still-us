import { useEffect, useRef, useState } from 'react'
import { scrollToId } from '../components/Chapter'
import { Doodle } from '../components/Doodle'
import { envelope as e, know, promises } from '../content'
import { clearDraft, getDraft, setCard, useDraft } from '../lib/draft'
import { choiceLabel, dateItems, type Row, toRows, vibeLabel } from '../lib/items'
import { submit } from '../lib/submit'
import { isConnected } from '../lib/supabase'

type Status = 'idle' | 'confirm' | 'sending' | 'failed' | 'offline'

/**
 * Everything she wrote, read back exactly as it would be sent. Nothing leaves this device
 * until she presses send and then says yes. Success is only shown once the database says it's saved.
 */
export function Envelope() {
  const draft = useDraft()
  const [status, setStatus] = useState<Status>('idle')
  const [copy, setCopy] = useState<'' | 'copied' | 'failed'>('')
  const [clearing, setClearing] = useState(false)
  const sentHead = useRef<HTMLHeadingElement>(null)
  const justSent = useRef(false)

  const rows = toRows(draft)
  const payload = JSON.stringify(rows)
  const upToDate = Boolean(draft.sent) && draft.sent?.payload === payload
  const byId = new Map(rows.map((r) => [r.item_id, r]))
  const knowRows = know.questions.filter((q) => byId.has(q.id))
  const dateRows = [byId.get('date-vibe'), ...dateItems.map((f) => byId.get(f.id))].filter(Boolean) as Row[]
  const wish = byId.get('wish')
  const promiseRows = promises.list.filter((p) => byId.has(p.id))
  const hasPromise = promiseRows.length > 0

  useEffect(() => {
    if (upToDate && justSent.current) {
      justSent.current = false
      sentHead.current?.focus()
    }
  }, [upToDate])
  // anything she changes after a failed try puts the button back to normal
  useEffect(() => {
    setStatus((s) => (s === 'confirm' || s === 'sending' ? s : 'idle'))
    setCopy('')
  }, [payload])

  const onSend = async () => {
    if (status === 'sending') return
    setStatus('sending')
    try {
      await submit(getDraft())
      justSent.current = true
      setStatus('idle')
    } catch {
      setStatus(navigator.onLine ? 'failed' : 'offline')
    }
  }

  const asText = () =>
    [
      ...knowRows.map((q) => `${q.ask}\n${byId.get(q.id)!.words}`),
      ...dateRows.map((r) => `${r.item_id === 'date-vibe' ? e.vibe : dateItems.find((f) => f.id === r.item_id)!.label}: ${vibeLabel(r.choice) ?? r.words}`),
      ...(wish ? [`${know.wish.title}\n${wish.words}`] : []),
      ...promiseRows.map((p) => {
        const r = byId.get(p.id)!
        return [p.title, choiceLabel(r.choice), r.words, r.note].filter(Boolean).join('\n')
      }),
    ].join('\n\n')
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(asText())
      setCopy('copied')
    } catch {
      setCopy('failed')
    }
  }

  const editQuestion = (index: number, id: string) => {
    setCard(index)
    // the deck swaps cards with a short animation, so wait for the new one
    setTimeout(() => scrollToId('deck', `#know-${id}`), 420)
  }
  const disabled = status === 'sending'

  return (
    <div className="envelope" id="envelope">
      <div className="envelope-flap" aria-hidden="true" />
      <div className="envelope-body">
        <div role="status" aria-live="polite">
          {upToDate && draft.sent && (
            <div className="sent">
              <Doodle name="heart" className="sent-heart" />
              <h3 ref={sentHead} tabIndex={-1}>
                {e.sentTitle}
              </h3>
              <p>{e.sentBody}</p>
              <p className="small-print">
                {e.sentAt} {new Date(draft.sent.at).toLocaleString('en-IN', { dateStyle: 'long', timeStyle: 'short' }).toLowerCase()}. {e.sentNote}
              </p>
            </div>
          )}
        </div>

        {!upToDate && (
          <>
            <h3 className="envelope-title">{e.title}</h3>
            <p className="envelope-lead">{rows.length ? e.lead : e.empty}</p>
          </>
        )}

        {knowRows.length > 0 && (
          <section className="readback" aria-label={e.sections.know}>
            <h4>{e.sections.know}</h4>
            {knowRows.map((q) => (
              <div key={q.id} className="said">
                <p className="said-q">{q.ask}</p>
                <p className="said-a">{byId.get(q.id)!.words}</p>
                <button type="button" className="text-button small" disabled={disabled} aria-label={`${e.change}: ${q.ask}`} onClick={() => editQuestion(know.questions.indexOf(q), q.id)}>
                  {e.change}
                </button>
              </div>
            ))}
          </section>
        )}

        {dateRows.length > 0 && (
          <section className="readback" aria-label={e.sections.date}>
            <h4>{e.sections.date}</h4>
            <dl className="said said-date">
              {dateRows.map((r) => (
                <div key={r.item_id}>
                  <dt>{r.item_id === 'date-vibe' ? e.vibe : dateItems.find((f) => f.id === r.item_id)!.label}</dt>
                  <dd>{vibeLabel(r.choice) ?? r.words}</dd>
                </div>
              ))}
            </dl>
            <button type="button" className="text-button small" disabled={disabled} aria-label={`${e.change}: ${e.sections.date}`} onClick={() => scrollToId('date-plan')}>
              {e.change}
            </button>
          </section>
        )}

        {wish && (
          <section className="readback" aria-label={e.sections.wish}>
            <h4>{e.sections.wish}</h4>
            <div className="said">
              <p className="said-a">{wish.words}</p>
              <button type="button" className="text-button small" disabled={disabled} aria-label={`${e.change}: ${e.sections.wish}`} onClick={() => scrollToId('wish', '#wish-words')}>
                {e.change}
              </button>
            </div>
          </section>
        )}

        {hasPromise && (
          <section className="readback" aria-label={e.sections.promises}>
            <h4>{e.sections.promises}</h4>
            {promiseRows.map((p) => {
              const r = byId.get(p.id)!
              return (
                <div key={p.id} className="said">
                  <p className="said-q">{p.title}</p>
                  {r.choice && <p className={`said-choice choice-${r.choice}`}>{choiceLabel(r.choice)}</p>}
                  {r.words && <p className="said-a">{r.words}</p>}
                  {r.note && <p className="said-note">{r.note}</p>}
                  <button type="button" className="text-button small" disabled={disabled} aria-label={`${e.change}: ${p.title}`} onClick={() => scrollToId(`promise-${p.id}`)}>
                    {e.change}
                  </button>
                </div>
              )
            })}
          </section>
        )}

        {rows.length > 0 && !upToDate && (
          <div className="send">
            {draft.sent && <p className="notice">{e.changed}</p>}
            {isConnected ? (
              <>
                <div className="disclosure">
                  {e.disclosure.map((l) => (
                    <p key={l}>{l}</p>
                  ))}
                  <p>{e.drafts}</p>
                </div>
                {status === 'confirm' ? (
                  <div className="confirm">
                    <p>{e.confirm}</p>
                    <div className="confirm-row">
                      <button type="button" className="big-button" onClick={onSend}>
                        {e.confirmYes}
                      </button>
                      <button type="button" className="text-button" onClick={() => setStatus('idle')}>
                        {e.confirmNo}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button type="button" className="big-button" onClick={() => !disabled && setStatus('confirm')} aria-disabled={disabled}>
                    {status === 'sending' ? e.sending : draft.sent ? e.buttonAgain : hasPromise ? e.buttonPromises : e.buttonWords}
                    {status !== 'sending' && <Doodle name="envelope" />}
                  </button>
                )}
              </>
            ) : (
              <p className="notice">{e.notConnected}</p>
            )}
            <div role="alert">
              {status === 'failed' && <p className="notice">{e.failed}</p>}
              {status === 'offline' && <p className="notice">{e.offline}</p>}
            </div>
            {(!isConnected || status === 'failed' || status === 'offline') && (
              <button type="button" className="text-button" onClick={onCopy}>
                {copy === 'copied' ? e.copied : copy === 'failed' ? e.copyFailed : e.copy}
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
                  className="text-button small"
                  onClick={() => {
                    clearDraft()
                    setClearing(false)
                    setStatus('idle')
                  }}
                >
                  {e.clearConfirm}
                </button>
                <button type="button" className="text-button small" onClick={() => setClearing(false)}>
                  {e.clearCancel}
                </button>
              </>
            ) : (
              <button type="button" className="text-button small" onClick={() => setClearing(true)}>
                {e.clear}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
