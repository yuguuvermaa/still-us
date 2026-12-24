import { setAnswer, useDraft } from '../lib/draft'

/** Things she could say. Tapping the same one again takes it back. */
export function Options({ id, options }: { id: string; options: string[] }) {
  const chosen = useDraft().answers[id]?.choice
  return (
    <ul className={`options ${chosen ? 'has-choice' : ''}`}>
      {options.map((o) => (
        <li key={o}>
          <button type="button" aria-pressed={chosen === o} onClick={() => setAnswer(id, { choice: chosen === o ? undefined : o })}>
            {o}
          </button>
        </li>
      ))}
    </ul>
  )
}
