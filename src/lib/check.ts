import type { Item } from './items'

export type ErrorType = 'accent' | 'auxiliary' | 'agreement' | 'article' | 'other'

export const ERROR_LABELS: Record<ErrorType, string> = {
  accent: 'Accent mangler eller er forkert',
  auxiliary: 'Forkert hjælpeverbum (avere/essere)',
  agreement: 'Forkert endelse på participiet',
  article: 'Præposition med/uden artikel',
  other: 'Forkert form',
}

export interface CheckResult {
  correct: boolean
  errorType?: ErrorType
}

export function normalize(s: string): string {
  return s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/\s*'\s*/g, "'")
    .replace(/[.!?,;:]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Det skrevne, klar til sammenligning. I lytteøvelser tæller tegn inde i sætningen ikke med. */
export const typed = (item: Item, input: string) => normalize(item.area === 'ascolto' ? input.replace(/[.,!?;:«»"–…]/g, ' ') : input)

export function stripAccents(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC')
}

// Sammentrukne præpositioner → grundform
const ARTICULATED: Record<string, string> = {}
for (const [base, stem] of [['a', 'a'], ['in', 'ne'], ['di', 'de'], ['da', 'da'], ['su', 'su'], ['con', 'co']]) {
  for (const art of ['l', 'llo', "ll'", 'lla', 'i', 'gli', 'lle']) {
    // a+i = ai, a+gli = agli; ne+i = nei; de+gli = degli …
    ARTICULATED[stem + art] = base
  }
}

export function prepBase(s: string): string | undefined {
  if (['a', 'in', 'di', 'da', 'su', 'per', 'con', 'tra'].includes(s)) return s
  if (s === 'fra') return 'tra' // tra og fra betyder det samme
  if (ARTICULATED[s]) return ARTICULATED[s]
  // Præposition og artikel i to ord: «con la», «per l'» (og fejlen «in la»).
  const two = /^(\w+) (?:il|lo|la|i|gli|le|l')$/.exec(s)
  return two ? prepBase(two[1]) : undefined
}

const AUX_WORDS = new Set(['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno', 'sono', 'sei', 'è', 'siamo', 'siete'])

export function checkAnswer(item: Item, input: string): CheckResult {
  const given = typed(item, input)
  const answers = item.answers.map(normalize)
  if (answers.includes(given)) return { correct: true }

  if (given && answers.some((a) => stripAccents(a) === stripAccents(given))) {
    return { correct: false, errorType: 'accent' }
  }

  if ((item.area === 'verbi' || item.area === 'riflessivi') && item.sub === 'passato') {
    const g = given.split(' ')
    const a = answers[0].split(' ')
    if (g.length === a.length && g.length >= 2) {
      const gPart = g[g.length - 1]
      const aPart = a[a.length - 1]
      const gAux = g[g.length - 2]
      const aAux = a[a.length - 2]
      const sameStem = gPart.slice(0, -1) === aPart.slice(0, -1)
      if (sameStem && AUX_WORDS.has(gAux) && stripAccents(gAux) !== stripAccents(aAux)) {
        return { correct: false, errorType: 'auxiliary' }
      }
      if (sameStem && stripAccents(gAux) === stripAccents(aAux)) {
        return { correct: false, errorType: 'agreement' }
      }
    }
  }

  if (item.area === 'preposizioni') {
    // Tunge præpositioner: det rigtige ord, men a, di eller artiklen mangler eller er forkert.
    if (item.sub === 'tunge' && given && !prepBase(given) && answers.some((a) => a.split(' ')[0] === given.split(' ')[0])) {
      return { correct: false, errorType: 'article' }
    }
    const gb = prepBase(given)
    if (gb && answers.some((a) => prepBase(a) === gb && a !== given)) {
      return { correct: false, errorType: 'article' }
    }
  }

  return { correct: false, errorType: 'other' }
}
