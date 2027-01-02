import { WORDS_A0 } from './a0'
import { WORDS_A0C } from './a0b'
import { WORDS_A1 } from './a1'
import { WORDS_A2 } from './a2'
import { WORDS_A2C } from './a2b'
import { WORDS_B1 } from './b1'
import { WORDS_B1C } from './b1b'
import { WORDS_B2 } from './b2'
import { WORDS_B2C } from './b2b'
import { WORDS_C1 } from './c1'
import { WORDS_C1C } from './c1b'
import { WORDS_A0B, WORDS_A1B, WORDS_A2B, WORDS_B1B } from './more'
import type { Theme } from './types'

export type { Theme, Word } from './types'

/** A0 i den rækkefølge, grammatikken kræver: fx tillægsordets endelser før farver, og verbernes endelser før de første verber (se `A0_ORDER` i `grammar/index.ts`). */
const A0_ORDER = 'saluti numeri flere-tal overlevelse personer lande-sprog smaa-ord giorni ugen-og-uret famiglia mangiare maaltider arbejde-foerst steder farver foerste-verber hvordan-er-det maaneder ordenstal'.split(' ')
const A0_ALL = [...WORDS_A0, ...WORDS_A0B, ...WORDS_A0C].sort((a, b) => A0_ORDER.indexOf(a.id) - A0_ORDER.indexOf(b.id))

/** Ordforråd efter tema, fra A0 til C1. */
export const THEMES: Theme[] = [
  ...A0_ALL, ...WORDS_A1, ...WORDS_A1B, ...WORDS_A2, ...WORDS_A2B, ...WORDS_A2C, ...WORDS_B1, ...WORDS_B1B, ...WORDS_B1C, ...WORDS_B2, ...WORDS_B2C, ...WORDS_C1, ...WORDS_C1C,
]

export const THEME_BY_ID = new Map(THEMES.map((t) => [t.id, t]))
