import { TOPICS } from '../data/grammar'
import { THEMES } from '../data/words'
import { itemsIn, type Area } from './items'
import type { CefrLevel } from './levels'
import type { ProgressMap } from './srs'

export type LessonArea = 'grammatica' | 'lessico'
export const isLessonArea = (a?: Area): a is LessonArea => a === 'grammatica' || a === 'lessico'

/** En lektion er begyndt, når mindst én af dens øvelser er besvaret. */
export const lessonStarted = (area: LessonArea, id: string, progress: ProgressMap) => itemsIn(area, id).some((i) => progress[i.id])

/** Hvor mange af lektionens øvelser der er besvaret mindst én gang. Lektionen er først færdig, når alle er. */
export function lessonCount(area: LessonArea, id: string, progress: ProgressMap): { seen: number; total: number } {
  const items = itemsIn(area, id)
  return { seen: items.filter((i) => progress[i.id]).length, total: items.length }
}

/** Lektionerne på et niveau på skift: et emne fra grammatikken, så et tema med ord. */
export function lessonsAt(level: CefrLevel): { area: LessonArea; id: string; title: string; sub: string }[] {
  const g = TOPICS.filter((t) => t.level === level)
  const w = THEMES.filter((t) => t.level === level)
  return Array.from({ length: Math.max(g.length, w.length) }, (_, i) => [
    ...(w[i] ? [{ area: 'lessico' as const, ...w[i] }] : []),
    ...(g[i] ? [{ area: 'grammatica' as const, ...g[i] }] : []),
  ]).flat().map(({ area, id, title, sub }) => ({ area, id, title, sub }))
}
