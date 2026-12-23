import { isDue, MAX_BOX, type Progress, type ProgressMap } from './srs'

/** Dagligt mål for repetition. Resten venter til de næste dage, så bunken ikke føles uendelig. */
export const DAILY_GOAL = 40

/**
 * Hvor mange der er gentaget i dag, gemmes som en række i brugerens egen status (`goal:repetition`):
 * antallet står i `correct`, og `due` er tidspunktet for det seneste svar. Så følger tallet med på alle enheder.
 */
export const GOAL_KEY = 'goal:repetition'

const day = (ms: number) => new Date(ms).toDateString()

export function repeatedToday(progress: ProgressMap, now: number): number {
  const row = progress[GOAL_KEY]
  return row && day(row.due) === day(now) ? row.correct : 0
}

/** Rækken, når et svar er en repetition. Et nyt forsøg i samme runde (kasse 0) tæller ikke igen. */
export function countRepetition(progress: ProgressMap, itemId: string, now: number): Progress | undefined {
  const prev = progress[itemId]
  if (!prev || prev.box === 0 || !isDue(prev, now)) return undefined
  return { itemId: GOAL_KEY, box: MAX_BOX, due: now, correct: repeatedToday(progress, now) + 1, wrong: 0 }
}

/** Hvad der mangler til dagens mål, og hvad der venter til senere. */
export function goalLeft(progress: ProgressMap, due: number, now: number): { today: number; later: number } {
  const today = Math.min(due, Math.max(0, DAILY_GOAL - repeatedToday(progress, now)))
  return { today, later: due - today }
}

const n = (x: number, tail = '') => (x === 1 ? `1 øvelse${tail}` : `${x} øvelser${tail}`)

export function goalText({ today, later }: { today: number; later: number }): string {
  if (today === 0 && later === 0) return 'Intet at gentage lige nu. Vælg et område, og lær noget nyt.'
  if (today === 0) return `Dagens mål er nået. ${n(later)} venter til de næste dage.`
  return `${n(today)} til dagens mål.${later > 0 ? ` ${later} flere venter til de næste dage.` : ''}`
}
