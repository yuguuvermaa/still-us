import { Conversation } from '../components/Conversation'
import { Options } from '../components/Options'
import { Prose } from '../components/Prose'
import { Words } from '../components/Words'
import { promises } from '../content'
import { setAnswer, useDraft } from '../lib/draft'

export function Promises() {
  const { answers } = useDraft()
  return (
    <Conversation
      part="promises"
      heading={promises.heading}
      intro={<Prose lines={promises.intro} />}
      start={promises.start}
      skipAll={promises.skipAll}
      items={promises.list}
    >
      {(p) => {
        const a = answers[p.id]
        const picked = promises.options.indexOf(a?.choice ?? '')
        return (
          <>
            <h1 className="ask">{p.title}</h1>
            <dl className="vows">
              <div>
                <dt>{promises.mineLabel}</dt>
                <dd>{p.mine}</dd>
              </div>
              <div>
                <dt>{promises.togetherLabel}</dt>
                <dd>{p.together}</dd>
              </div>
            </dl>
            <Options id={p.id} options={promises.options} />
            {(picked >= 0 || a?.note) && (
              <Words
                id={`${p.id}-note`}
                label={promises.noteLabels[Math.max(picked, 0)]}
                rows={picked === 2 ? 4 : 2}
                value={a?.note ?? ''}
                onChange={(note) => setAnswer(p.id, { note })}
              />
            )}
          </>
        )
      }}
    </Conversation>
  )
}
