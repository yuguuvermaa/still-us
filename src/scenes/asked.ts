import { promises, questions, send, yourSide } from '../content'
import type { SceneId } from '../lib/route'

export type Asked = { id: string; text: string; step: number }

/** Everything she could answer, in order. Used to read answers back, here and on the dashboard. */
export const parts: { part: SceneId; title: string; items: Asked[] }[] = [
  { part: 'questions', title: send.sections.q, items: questions.list.map((q, i) => ({ id: q.id, text: q.ask, step: i + 1 })) },
  { part: 'promises', title: send.sections.p, items: promises.list.map((p, i) => ({ id: p.id, text: p.title, step: i + 1 })) },
  { part: 'your-side', title: send.sections.o, items: yourSide.list.map((q, i) => ({ id: q.id, text: q.ask, step: i + 1 })) },
]
