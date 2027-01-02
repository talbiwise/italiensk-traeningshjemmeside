import { A0 } from './a0'
import { A0B } from './a0b'
import { A1 } from './a1'
import { A2 } from './a2'
import { B1 } from './b1'
import { B2 } from './b2'
import { C1 } from './c1'

/** A0 i lærebogens rækkefølge: lyde, hvem du er, køn og artikler, de første verber, flertal og tal. */
const A0_ORDER = 'suoni alfabeto accento essere frasi-fisse endelser genere articoli primi-verbi avere plurale-facile articoli-plurale quattro-forme non domande verbi-utili numeri-regola'.split(' ')
const A0_ALL = [...A0, ...A0B].sort((a, b) => A0_ORDER.indexOf(a.id) - A0_ORDER.indexOf(b.id))

/** Alle emner i den rækkefølge, de læres. */
export const TOPICS = [...A0_ALL, ...A1, ...A2, ...B1, ...B2, ...C1]
export const TOPIC_BY_ID = new Map(TOPICS.map((t) => [t.id, t]))
