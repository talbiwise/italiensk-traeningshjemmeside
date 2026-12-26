import type { Item } from './items'
import { normalize } from './check'
import { CHAPTERS } from '../data/stories'
import { WORD_PAIRS, type PairWord, type WordPair } from '../data/wordPairs'

// Hvilke ord forveksles let med ordet i denne øvelse, og hvad betyder det ord, brugeren skrev?

const lemmaOf = new Map<string, string | undefined>(CHAPTERS.flatMap((c) => c.exercises.map((_, i) => [`lw:${c.id}:${i}`, c.keys[i]?.lemma] as const)))

/** Alle par, der passer på en øvelse. Testet: højst ét. */
export function pairsFor(id: string): WordPair[] {
  const lemma = lemmaOf.get(id)
  return WORD_PAIRS.filter((p) => p.ids?.includes(id) || (lemma !== undefined && p.lemmas?.includes(lemma)))
}

export const wordPairFor = (item: Item): WordPair | undefined => pairsFor(item.id)[0]

/** Det andet ord, som brugeren skrev, fx frutta i stedet for frutto. Undefined ved en anden form af det rigtige ord. */
export function mixedUp(item: Item, input: string): { typed: string; word: PairWord } | undefined {
  const typed = normalize(input).replace(/^(?:il|lo|la|i|gli|le|un|uno|una) |^(?:l'|un')/, '')
  const answers = item.answers.map(normalize)
  if (!typed || answers.includes(typed)) return undefined
  const word = wordPairFor(item)?.words.find((w) => w.forms.includes(typed))
  if (!word || word.forms.some((f) => answers.includes(f))) return undefined
  return { typed, word }
}
