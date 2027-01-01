import type { CefrLevel } from '../../lib/levels'

// Grammatikkens emner. Hvert emne er en lektion (kort fortalt, trin, tabel, eksempler) og øvelser med ét hul.
// Øvelserne har id `gr:<emne>:<nr>`, og `lesson:gr:<emne>` gemmes, når lektionen er åbnet og øvelserne startet.
// Emnets id og øvelsernes rækkefølge må ikke ændres: status i databasen er knyttet til dem. Nye øvelser tilføjes sidst i emnet.

export interface Table { head: string[]; rows: string[][] }

/** [italiensk, dansk] */
export type Pair = [string, string]

export interface Exercise {
  da: string
  /** Italiensk sætning med ___ . */
  task: string
  answers: string[]
  explain: string
}

export interface Topic {
  id: string
  level: CefrLevel
  title: string
  /** Én linje på listen. */
  sub: string
  /** Kort fortalt, i almindeligt sprog. */
  short: string
  /** Højst 4 trin. */
  steps: string[]
  tables: (Table & { title?: string })[]
  examples: Pair[]
  /** Undtagelser og detaljer, foldet ud på hjælpesiden. */
  more: string[]
  exercises: Exercise[]
}

interface Source {
  id: string
  title: string
  sub: string
  short: string
  steps?: string[]
  /** Linjer med | mellem kolonnerne. Første linje er overskrifterne. En linje, der begynder med #, er tabellens titel. */
  table?: string
  table2?: string
  /** italiensk | dansk */
  examples: string
  more?: string[]
  /** dansk | sætning med ___ | svar / svar | forklaring */
  ex: string
}

const lines = (s: string) => s.trim().split('\n').map((l) => l.trim()).filter(Boolean)
const cells = (l: string) => l.split('|').map((c) => c.trim())

function table(s: string): Table & { title?: string } {
  const all = lines(s)
  const title = all[0].startsWith('#') ? all.shift()!.slice(1).trim() : undefined
  const [head, ...rows] = all.map(cells)
  return { title, head, rows }
}

export function exercise(line: string): Exercise {
  const c = cells(line)
  if (c.length !== 4) throw new Error(`Forventede fire felter: ${line}`)
  return { da: c[0], task: c[1], answers: c[2].split(' / '), explain: c[3] }
}

export const topics = (level: CefrLevel, list: Source[]): Topic[] => list.map((t) => ({
  id: t.id, level, title: t.title, sub: t.sub, short: t.short, steps: t.steps ?? [],
  tables: [t.table, t.table2].filter((x) => x !== undefined).map(table),
  examples: lines(t.examples).map((l) => cells(l) as Pair),
  more: t.more ?? [],
  exercises: lines(t.ex).map(exercise),
}))
