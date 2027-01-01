import type { CefrLevel } from '../../lib/levels'
import type { Exercise } from '../grammar/types'

// Ordforråd efter tema. Hvert ord læres i en hel sætning. Øvelserne har id `ls:<tema>:<nr>`, og `lesson:ls:<tema>` gemmes, når temaet er begyndt.
// Temaets id og ordenes rækkefølge må ikke ændres. Nye ord tilføjes sidst i temaet.

export interface Word extends Exercise {
  /** Ordet, som det læres: navneord med artikel, verber i grundform. */
  word: string
  meaning: string
}

export interface Theme {
  id: string
  level: CefrLevel
  title: string
  sub: string
  /** Godt at vide om ordene eller kulturen. */
  tip: string
  words: Word[]
}

/** ord | betydning | dansk sætning | sætning med ___ | svar / svar | evt. note */
function word(line: string): Word {
  const c = line.split('|').map((x) => x.trim())
  if (c.length < 5 || c.length > 6) throw new Error(`Forventede fem eller seks felter: ${line}`)
  return { word: c[0], meaning: c[1], da: c[2], task: c[3], answers: c[4].split(' / '), explain: `${c[0]} = ${c[1]}.${c[5] ? ` ${c[5]}` : ''}` }
}

export const themes = (level: CefrLevel, list: { id: string; title: string; sub: string; tip: string; words: string }[]): Theme[] =>
  list.map((t) => ({ ...t, level, words: t.words.trim().split('\n').map((l) => l.trim()).filter(Boolean).map(word) }))
