import { A0 } from './a0'
import { A1 } from './a1'
import { A2 } from './a2'
import { B1 } from './b1'
import { B2 } from './b2'
import { C1 } from './c1'

/** Alle emner i den rækkefølge, de læres. */
export const TOPICS = [...A0, ...A1, ...A2, ...B1, ...B2, ...C1]
export const TOPIC_BY_ID = new Map(TOPICS.map((t) => [t.id, t]))
