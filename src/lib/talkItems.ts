import { turnNumbers, type Turn } from '../data/dialogues'
import { MAX_BOX, shuffle, type HasId, type Progress, type ProgressMap } from './srs'

/** Så mange svar øves lige efter samtalen. Resten kommer senere, når man øver samtalerne. */
export const TALK_ROUND = 10

interface Talk { id: string; turns: Turn[] }

/** Rækken, der viser, at samtalen er gennemført. `correct` er antallet af replikker dengang, for samtalerne er blevet længere siden. */
export const talkRow = (key: string, talk: Talk): Progress =>
  ({ itemId: key, box: MAX_BOX, due: Date.now() + 100 * 365 * 864e5, correct: talk.turns.length, wrong: 0 })

/** De øvelser, brugeren har mødt: en replik, der er kommet til siden, øves først, når samtalen er gennemført igen. */
export function metItems<T extends HasId>(talk: Talk, items: T[], progress: ProgressMap, key: string): T[] {
  const row = progress[key]
  if (!row) return []
  if (row.correct >= talk.turns.length) return items
  const numbers = turnNumbers(talk.turns)
  const added = new Set(numbers.filter((_, i) => talk.turns[i].nr !== undefined).map(String))
  return items.filter((i) => progress[i.id] || !added.has(i.id.split(':').pop()!))
}

/** Runden lige efter samtalen: helst de svar, der ikke er øvet før. */
export function talkRound<T extends HasId>(items: T[], progress: ProgressMap): T[] {
  const mixed = shuffle(items)
  return [...mixed.filter((i) => !progress[i.id]), ...mixed.filter((i) => progress[i.id])].slice(0, TALK_ROUND)
}
