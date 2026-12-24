import type { Conjugation } from '../data/stories'
import { normalize } from './check'

export const PERSONS_DA = ['jeg', 'du', 'han/hun', 'vi', 'I', 'de']
export const PERSONS_IT = ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro']

export const conjForms = (c: Conjugation): string[] => c.forms.split(', ')

/** Antal bogstaver, der skal ændres for at komme fra a til b. */
export function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    row = next
  }
  return row[b.length]
}

/** Skrev brugeren formen for en anden person (måske med en slåfejl), så sig hvilken. Kun i presente. */
export function wrongPerson(c: Conjugation, input: string, answer: string): string | undefined {
  if (c.tense !== 'presente' || c.person === undefined) return undefined
  const given = normalize(input)
  // Refleksive former: svaret er kun selve verbet, når pronomenet står i sætningen.
  const forms = conjForms(c).map((f) => (answer.includes(' ') ? f : f.replace(/^(?:mi|ti|si|ci|vi) /, '')))
  const right = distance(given, normalize(answer))
  let best = -1
  let bestDistance = 2
  forms.forEach((f, i) => {
    const d = distance(given, normalize(f))
    if (i !== c.person && d < right && d < bestDistance) [best, bestDistance] = [i, d]
  })
  if (best < 0) return undefined
  const start = bestDistance === 0 ? `Du skrev «${given}». Det er formen for «${PERSONS_DA[best]}».` : `Du skrev «${given}». Det ligner ${forms[best]}, som er formen for «${PERSONS_DA[best]}».`
  return `${start} Her er det «${PERSONS_DA[c.person]}» → ${answer}.`
}
