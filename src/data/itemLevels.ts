import { chapterLevel, CHAPTER_BY_ID } from './stories'
import { TALKS } from './talks'
import { TOPIC_BY_ID } from './grammar'
import { LISTENING } from './listening'
import { THEME_BY_ID } from './words'
import { PREP_USES } from './prepUses'
import type { Item, Tense } from '../lib/items'
import type { CefrLevel } from '../lib/levels'

// Hvilket niveau hver italiensk øvelse hører til. Fordelingen er Claudes forslag, ikke et officielt pensum.
// Niveauet styrer kun, hvad der vises som nyt. Alt, man er begyndt på, bliver i den daglige repetition.

export const TENSE_LEVEL: Record<Tense, CefrLevel> = { presente: 'A1', passato: 'A2', imperfetto: 'A2', futuro: 'A2', condizionale: 'B1' }

export const TALK_LEVEL: Record<string, CefrLevel> = {
  bar: 'A1', strada: 'A1', mercato: 'A2', casa: 'A2', autobus: 'A2', ristorante: 'A2', farmacia: 'A2', vicina: 'A2',
  ...Object.fromEntries(TALKS.map((t) => [t.id, t.level])),
}

const SUB_LEVEL: Record<string, CefrLevel> = {
  'riflessivi:presente': 'A1', 'riflessivi:altri': 'B1',
  'pronomi:possessivi': 'A1', 'pronomi:betonati': 'A1',
  'pronomi:combinati': 'B1', 'pronomi:ne': 'B1', 'pronomi:ci': 'B1', 'pronomi:espressioni': 'B1',
  'preposizioni:tunge': 'B1',
}

/** Øvelser, der er sværere end resten af deres del: to pronominer sammen. */
const OWN: Record<string, CefrLevel> = Object.fromEntries(['r8', 'r9', 'r10', 'r11', 'r12', 'm17', 'm18'].map((id) => [`pr:${id}`, 'B1']))

/** Præpositionernes regler, kendt på den første øvelse i hver regel. Resten er A2. */
const PREP_A1 = new Set('a1 a4 a6 a3 a11 a23 in1 in3 in36 in4 di1 di2 di3 da1 da2 p1 c1 c2'.split(' '))
const PREP_B1 = new Set('a24 a44 in32 in33 di8 di42 di45 da17 da18 su11 su13 su29 su6 p5 p16 p27 c7 c12 t4 t5 t7'.split(' '))
const PREP_LEVEL = new Map<string, CefrLevel>(PREP_USES.flatMap((u) => {
  const ids = u.ids.split(' ')
  const level: CefrLevel = PREP_A1.has(ids[0]) ? 'A1' : PREP_B1.has(ids[0]) ? 'B1' : 'A2'
  return ids.map((id) => [`pp:${id}`, level] as const)
}))

const LISTEN_LEVEL = new Map(LISTENING.map((g) => [g.id, g.level]))

export function itemLevel(item: Item): CefrLevel {
  if (item.area === 'verbi') return TENSE_LEVEL[item.sub as Tense]
  if (item.area === 'dialoghi') return TALK_LEVEL[item.sub]
  if (item.area === 'grammatica') return TOPIC_BY_ID.get(item.sub)!.level
  if (item.area === 'lessico') return THEME_BY_ID.get(item.sub)!.level
  if (item.area === 'ascolto') return LISTEN_LEVEL.get(item.sub)!
  if (item.area === 'letture') return chapterLevel(CHAPTER_BY_ID.get(item.sub)!)
  return OWN[item.id] ?? SUB_LEVEL[`${item.area}:${item.sub}`] ?? PREP_LEVEL.get(item.id) ?? 'A2'
}
