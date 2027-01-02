import { ALL_LEVELS } from '../lib/levels'
import type { SrUnit } from './dsl'
import { learn } from './lexicon'
import type { SrArea } from './data'
import { UNITS_CYRILLIC } from './cyrillic'
import { UNITS_INTRO } from './units/intro'
import { UNITS_A0 } from './units/a0'
import { UNITS_A1 } from './units/a1'
import { UNITS_A2 } from './units/a2'
import { UNITS_B1 } from './units/b1'
import { UNITS_B2 } from './units/b2'
import { UNITS_C1 } from './units/c1'

/** Alle lektioner i lærebogens rækkefølge. */
export const SR_UNITS: SrUnit[] = [...UNITS_INTRO.filter((u) => u.area === 'slova'), ...UNITS_CYRILLIC, ...UNITS_INTRO.filter((u) => u.area !== 'slova'), ...UNITS_A0, ...UNITS_A1, ...UNITS_A2, ...UNITS_B1, ...UNITS_B2, ...UNITS_C1].sort((a, b) => ALL_LEVELS.indexOf(a.level) - ALL_LEVELS.indexOf(b.level))
const BY_ID = new Map(SR_UNITS.map((u) => [`${u.area}:${u.id}`, u]))

/** Lektionen til en del. `pitanja` findes både under ord og at være, så området skal med. */
export const srLesson = (area: SrArea, id?: string) => BY_ID.get(`${area}:${id}`)

// Ordene i temaerne hører med til ordlisten, så de ikke skal skrives to gange.
for (const u of SR_UNITS) learn(u.words)
