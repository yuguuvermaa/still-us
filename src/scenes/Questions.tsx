import { Conversation } from '../components/Conversation'
import { Options } from '../components/Options'
import { Prose } from '../components/Prose'
import { Words } from '../components/Words'
import { questions } from '../content'
import { setAnswer, useDraft } from '../lib/draft'

export function Questions() {
  const { answers } = useDraft()
  return (
    <Conversation
      part="questions"
      heading={questions.heading}
      intro={<Prose lines={questions.intro} />}
      start={questions.start}
      skipAll={questions.skipAll}
      items={questions.list}
    >
      {(q) => (
        <>
          <h1 className="ask">{q.ask}</h1>
          {q.explain && <p className="explain">{q.explain}</p>}
          {q.options.length > 0 && <Options id={q.id} options={q.options} />}
          <Words
            id={`${q.id}-note`}
            label={!q.options.length ? questions.openLabel : answers[q.id]?.choice ? questions.noteLabelChosen : questions.noteLabel}
            rows={q.options.length ? 2 : 5}
            value={answers[q.id]?.note ?? ''}
            onChange={(note) => setAnswer(q.id, { note })}
          />
        </>
      )}
    </Conversation>
  )
}
