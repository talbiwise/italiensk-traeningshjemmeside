import type { Talk } from './types'
import { TALKS_A0 } from './a0'
import { TALKS_A0B } from './a0b'
import { TALKS_A1 } from './a1'
import { TALKS_A1B } from './a1b'
import { TALKS_A2 } from './a2'
import { TALKS_B1 } from './b1'
import { TALKS_B2 } from './b2'
import { TALKS_C1 } from './c1'

export type { Talk } from './types'

/** Samtalerne i kort skriveform. De otte første samtaler står i dialogues.ts. */
export const TALKS: Talk[] = [...TALKS_A0, ...TALKS_A0B, ...TALKS_A1, ...TALKS_A1B, ...TALKS_A2, ...TALKS_B1, ...TALKS_B2, ...TALKS_C1]
