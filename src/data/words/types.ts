import type { CefrLevel } from '../../lib/levels'
import type { Exercise } from '../grammar/types'

// Ordforråd efter tema. Hvert ord læres i en hel sætning. Øvelserne har id `ls:<tema>:<nr>`, og `lesson:ls:<tema>` gemmes, når temaet er begyndt.
// Temaets id må ikke ændres. Uden eget id får et ord sin plads i temaet som nummer, så dér tilføjes nye ord sidst.
// I lukkede rækker (tal, dage, måneder) står ordene i den naturlige rækkefølge, og så har hver linje sit eget id foran: `#numeri:3 otto|…`.

export interface Word extends Exercise {
  /** `<tema>:<nr>`, som status er knyttet til. */
  id: string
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
function word(line: string, fallback: string): Word {
  const [, own, rest] = line.match(/^(?:#([\w-]+:\d+) )?(.*)$/)!
  const c = rest.split('|').map((x) => x.trim())
  if (c.length < 5 || c.length > 6) throw new Error(`Forventede fem eller seks felter: ${line}`)
  return { id: own ?? fallback, word: c[0], meaning: c[1], da: c[2], task: c[3], answers: c[4].split(' / '), explain: `${c[0]} = ${c[1]}.${c[5] ? ` ${c[5]}` : ''}` }
}

export const themes = (level: CefrLevel, list: { id: string; title: string; sub: string; tip: string; words: string }[]): Theme[] =>
  list.map((t) => {
    const lines = t.words.trim().split('\n').map((l) => l.trim()).filter(Boolean)
    const own = lines.filter((l) => l.startsWith('#')).length
    if (own && own !== lines.length) throw new Error(`Enten har alle linjer i ${t.id} eget id, eller også har ingen`)
    return { ...t, level, words: lines.map((l, i) => word(l, `${t.id}:${i}`)) }
  })
