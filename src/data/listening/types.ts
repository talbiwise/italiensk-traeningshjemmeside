import type { CefrLevel } from '../../lib/levels'

// Lytteøvelser: man hører en sætning og skriver den. Teksten vises først efter svaret.
// Id `la:<gruppe>:<nr>`. Gruppens id og rækkefølgen må ikke ændres; nye sætninger tilføjes sidst i gruppen.

export interface Listening {
  id: string
  level: CefrLevel
  title: string
  /** Det, man skal lægge mærke til, før man svarer. Må ikke afsløre en sætning. */
  tip: string
  lines: { it: string; da: string; also: string[]; explain: string }[]
}

/** italiensk | dansk | forklaring | andre rigtige måder at skrive det på (/) */
export const groups = (level: CefrLevel) => (id: string, title: string, tip: string, text: string): Listening => ({
  id, level, title, tip,
  lines: text.trim().split('\n').map((l) => {
    const [it, da, explain, also] = l.split('|').map((c) => c.trim())
    if (!explain) throw new Error(`Mangler felter: ${l}`)
    return { it, da, explain, also: also ? also.split(' / ') : [] }
  }),
})
