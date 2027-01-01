import { LEX_A0 } from './lex/a0'
import { LEX_A1 } from './lex/a1'
import { LEX_A2 } from './lex/a2'
import { LEX_B1 } from './lex/b1'
import { LEX_B2 } from './lex/b2'
import { LEX_C1 } from './lex/c1'

// Ordlisten til hele den serbiske del: hver bøjet form med dansk og grundform. Den bruges til ordene i historierne,
// til hjælpen i øvelserne og til ordene, man skal bruge i samtalerne. Format: `form=dansk<grundform`, adskilt af |.
// Grundformen udelades, når ordet allerede står i den. Skal et ord have en anden forklaring ét sted, skrives den dér.

export type Gloss = { da: string; lemma?: string }

const LEX = new Map<string, Gloss>()
for (const entry of [LEX_A0, LEX_A1, LEX_A2, LEX_B1, LEX_B2, LEX_C1].join('|').split('|')) {
  const at = entry.indexOf('=')
  if (at < 0) continue
  const form = entry.slice(0, at).trim()
  const rest = entry.slice(at + 1).trim()
  const [da, lemma] = rest.split('<')
  // Den første forklaring gælder: lavere niveauer står først.
  if (!LEX.has(form)) LEX.set(form, lemma ? { da, lemma } : { da })
}

/** Ord fra lektionernes ordlister. Det, der allerede står i ordlisten, ændres ikke. */
export function learn(words: [string, string][]) {
  for (const [w, da] of words) if (!LEX.has(w)) LEX.set(w, { da })
}

export const wordsIn = (s: string) => s.match(/\p{L}+/gu) ?? []

/** «Vi» med stort er De; ellers er store og små bogstaver ens. */
export const glossOf = (word: string): Gloss | undefined => LEX.get(word) ?? LEX.get(word.toLowerCase())

/** Ordene i en sætning med dansk, uden gentagelser og uden dem i `skip`. */
export function glossary(text: string, skip: string[] = []): [string, string][] {
  const seen = new Set(skip.map((s) => s.toLowerCase()))
  const out: [string, string][] = []
  for (const w of wordsIn(text)) {
    const g = glossOf(w)
    if (!g || seen.has(w.toLowerCase())) continue
    seen.add(w.toLowerCase())
    const word = w === 'Vi' || w === 'Vama' || w === 'Vas' || g.da[0] === g.da[0].toUpperCase() ? w : w.toLowerCase()
    out.push([word, g.da])
  }
  return out
}
