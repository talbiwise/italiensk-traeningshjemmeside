import { CHAPTERS } from '../data/stories'
import { DIALOGUES } from '../data/dialogues'
import { VERBS } from '../data/verbs'
import { THEMES } from '../data/words'
import { WORD_LIST } from '../data/wordList'

// Ordbogen bag «Ordene i sætningen» i hjælpen, så den kan bruges af en, der ikke kender ordene endnu.
// Den samler ord, der allerede står i appen med dansk, og resten står i `src/data/wordList.ts`, som går forud.

const clean = (s: string) => s.toLowerCase().replace(/['‘]/g, '’').trim()
const LEX = new Map<string, string>()
const learn = (form: string, da: string) => { const k = clean(form); if (k && !LEX.has(k)) LEX.set(k, da) }

for (const [form, da] of WORD_LIST) learn(form, da)
for (const d of DIALOGUES) for (const t of d.turns) for (const [form, da] of t.help?.words ?? []) learn(form, da)
for (const t of THEMES) for (const w of t.words) learn(w.word.replace(/^(?:il|lo|la|i|gli|le|un|uno|una) |^(?:l|un)’/, ''), w.meaning)
for (const v of VERBS) {
  learn(v.inf, v.da)
  for (const forms of [v.presente, v.imperfetto, v.futuro, v.condizionale]) for (const f of forms.trim().split(/\s+/)) learn(f, `${v.da} (${v.inf})`)
  learn(v.participio, `${v.da} (${v.inf})`)
}
for (const c of CHAPTERS) for (const [form, da] of Object.entries(c.glosses)) learn(form, da)

const MAX = 4
const WORD = /\p{L}+’?/gu

/** Ordene i en sætning med dansk, de længste vendinger først. `missing` er de ord, der ikke er en forklaring til. */
export function lookUp(text: string, own: [string, string][] = []): { words: [string, string][]; missing: string[] } {
  const mine = new Map(own.map(([w, da]) => [clean(w), da]))
  const words = new Map<string, string>()
  const missing: string[] = []
  // Vendinger går aldrig hen over et hul eller et tegn.
  for (const piece of text.replace(/['‘]/g, '’').replace(/\p{L}*___\p{L}*/gu, '|').split(/[|]|[.,!?;:«»()–…]/)) {
    const tokens = [...piece.matchAll(WORD)].map((m) => ({ w: m[0], at: m.index, end: m.index + m[0].length }))
    for (let i = 0; i < tokens.length;) {
      let n = Math.min(MAX, tokens.length - i)
      let form = ''
      let da: string | undefined
      for (; n > 0; n--) {
        form = piece.slice(tokens[i].at, tokens[i + n - 1].end)
        da = mine.get(clean(form)) ?? LEX.get(clean(form))
        if (da) break
      }
      if (da) words.set(clean(form), da)
      // Navne står med stort og skal ikke oversættes.
      else if (!/^\p{Lu}/u.test(tokens[i].w)) missing.push(tokens[i].w)
      i += Math.max(1, n)
    }
  }
  return { words: [...words], missing }
}
