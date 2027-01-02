import { WORDS_A0 } from './a0'
import { WORDS_A0C } from './a0b'
import { WORDS_A1 } from './a1'
import { WORDS_A2 } from './a2'
import { WORDS_B1 } from './b1'
import { WORDS_B2 } from './b2'
import { WORDS_C1 } from './c1'
import { WORDS_A0B, WORDS_A1B, WORDS_A2B, WORDS_B1B } from './more'
import type { Theme } from './types'

export type { Theme, Word } from './types'

/** Ordforråd efter tema, fra A0 til C1. */
export const THEMES: Theme[] = [
  ...WORDS_A0, ...WORDS_A0B, ...WORDS_A0C, ...WORDS_A1, ...WORDS_A1B, ...WORDS_A2, ...WORDS_A2B, ...WORDS_B1, ...WORDS_B1B, ...WORDS_B2, ...WORDS_C1,
]

export const THEME_BY_ID = new Map(THEMES.map((t) => [t.id, t]))
