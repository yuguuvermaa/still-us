import { Conversation } from '../components/Conversation'
import { Prose } from '../components/Prose'
import { Words } from '../components/Words'
import { yourSide } from '../content'
import { setAnswer, useDraft } from '../lib/draft'

export function YourSide() {
  const { answers } = useDraft()
  return (
    <Conversation
      part="your-side"
      heading={yourSide.heading}
      intro={<Prose lines={yourSide.intro} />}
      start={yourSide.start}
      skipAll={yourSide.skipAll}
      items={yourSide.list}
    >
      {(q) => (
        <>
          <h1 className="ask">{q.ask}</h1>
          <Words id={`${q.id}-note`} label={yourSide.label} rows={7} value={answers[q.id]?.note ?? ''} onChange={(note) => setAnswer(q.id, { note })} />
        </>
      )}
    </Conversation>
  )
}
