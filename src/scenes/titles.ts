import { before, better, finalLetter, letter, life, mySide, promises, questions, send, site, understand, yourSide } from '../content'
import type { SceneId } from '../lib/route'

export const titles: Record<SceneId, string> = {
  hey: site.title,
  before: before.contents,
  letter: letter.contents,
  understand: understand.contents,
  better: better.contents,
  questions: questions.contents,
  promises: promises.contents,
  'my-side': mySide.contents,
  'your-side': yourSide.contents,
  send: send.contents,
  life: life.contents,
  'last-letter': finalLetter.contents,
}
