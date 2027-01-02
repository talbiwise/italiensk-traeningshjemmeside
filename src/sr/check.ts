import { normalize, stripAccents, type CheckResult } from '../lib/check'
import type { Part } from '../lib/partial'
import type { Hint } from '../lib/hint'
import { firstLetters } from '../lib/letters'
import type { SrItem } from './data'
import { glossary, glossOf, wordsIn } from './lexicon'
import { LETTERS, lettersIn, toCyrillic, toLatin } from './script'
import { SR_UNIT_BY_ID } from './units'
import { formsOf } from './verbs'
import { FORMS, NEG, PERSONS, SHORT } from './verb'

const plain = (s: string) => normalize(toLatin(s)).replace(/[.!?,;:–-]+/g, ' ').replace(/\s+/g, ' ').trim()
/** Uden tegn: č og ć bliver c, og đ bliver dj, som mange skriver det uden serbisk tastatur. */
const bare = (s: string) => stripAccents(s).replace(/đ/g, 'dj')
const bareD = (s: string) => stripAccents(s).replace(/đ/g, 'd')

/** Begge alfabeter godtages, undtagen når opgaven er at læse kyrillisk: så skal svaret være latinsk. */
export function checkSr(item: SrItem, input: string): CheckResult {
  const given = item.read ? plain(/\p{Script=Cyrillic}/u.test(input) ? '' : input) : plain(input)
  const answers = item.answers.map(plain)
  if (answers.includes(given)) return { correct: true }
  if (given && answers.some((a) => bare(a) === bare(given) || bareD(a) === bareD(given))) return { correct: false, errorType: 'accent' }
  return { correct: false, errorType: 'other' }
}

/** Hele svar i samtaler sammenlignes med latinske bogstaver. */
export const readSr = toLatin

/** Forklarer brugerens eget forkerte svar, når det kan kendes. */
export function yours(item: SrItem, input: string): string | undefined {
  const given = plain(input)
  if (item.read) {
    if (/\p{Script=Cyrillic}/u.test(input)) return 'Du skrev ordet af med kyrilliske bogstaver. Her skal det skrives med latinske.'
    const trap = lettersIn(item.display).find((l) => l.looks && given.includes(l.looks) && !item.display.includes(l.looks))
    return trap && `Du har læst ${trap.cyr} som ${trap.looks}. Det ligner, men det er ${trap.lat}.`
  }
  if (item.verb) {
    for (const kind of ['short', 'neg', 'long'] as const) {
      const p = FORMS[kind].indexOf(given)
      if (p < 0) continue
      if (kind !== item.verb.kind && FORMS[kind][item.verb.person] === given) {
        return item.verb.kind === 'long' ? `«${given}» er den korte form. Den kan ikke stå alene i et svar.` : item.verb.kind === 'neg' ? `«${given}» passer til personen, men sætningen er nægtende.` : `«${given}» passer til personen, men her skal der stå den korte form uden nægtelse.`
      }
      return `«${given}» er formen for «${PERSONS[p][1]}». Her er det «${PERSONS[item.verb.person][1]}».`
    }
  }
  if (!item.base || !given) return undefined
  if (given === plain(item.base)) return `«${item.base}» er grundformen. Her skal ordet bøjes.`
  const forms = formsOf(item.base, given)
  const right = formsOf(item.base, item.display)
  const who = forms?.rows.find((r) => r.now)?.who
  if (who && right && forms.title === right.title) return `«${given}» er formen for ${who}. Her er det ${right.rows.find((r) => r.now)?.who}.`
  if (who && forms) return `«${given}» er en form af ${forms.title}, men den passer ikke her.`
  const known = glossOf(given)
  return known?.lemma === item.base ? `«${given}» er en anden form af ${item.base}: ${known.da}.` : undefined
}

/** Del af svaret, der er rigtig. Ved manglende tegn er det kun de bogstaver, der er røde. */
export function partsOf(item: SrItem, input: string, result: CheckResult): Part[] | undefined {
  if (item.area === 'slusanje' && !result.correct && input.trim()) return wordParts(item.answers, input)
  if (result.errorType !== 'accent') return undefined
  const given = input.trim()
  const answer = item.answers.find((a) => bareD(plain(a)) === bareD(plain(given)))
  if (!answer || [...answer].length !== [...given].length) return undefined
  return [...toLatin(given)].map((c, i) => ({ text: c, ok: c.toLowerCase() === [...answer][i].toLowerCase() }))
}

/** Lytning: hvert ord for sig, så man kan se, hvad man hørte rigtigt. Et ord er rigtigt, når det også står i den rigtige rækkefølge. */
function wordParts(answers: string[], input: string): Part[] {
  const given = input.trim().split(/\s+/)
  const compare = (answer: string): Part[] => {
    const a = plain(answer).split(' ')
    const g = given.map(plain)
    const len = Array.from({ length: g.length + 1 }, () => Array<number>(a.length + 1).fill(0))
    for (let i = g.length - 1; i >= 0; i--) for (let j = a.length - 1; j >= 0; j--) len[i][j] = g[i] === a[j] ? len[i + 1][j + 1] + 1 : Math.max(len[i + 1][j], len[i][j + 1])
    const out: Part[] = []
    for (let i = 0, j = 0; i < g.length;) {
      const ok = g[i] === a[j]
      if (!ok && j < a.length && len[i][j + 1] > len[i + 1][j]) { j++; continue }
      out.push({ text: given[i], ok })
      i++
      if (ok) j++
    }
    return out
  }
  return answers.map(compare).reduce((best, p) => (p.filter((x) => x.ok).length > best.filter((x) => x.ok).length ? p : best))
}

/** Alle 30 bogstaver i tre søjler, så svarfeltet ikke skubbes langt ned. Lydene står på hjælpesiden. */
const letterRows = Array.from({ length: 10 }, (_, i) => [0, 10, 20].map((n) => `${LETTERS[i + n].cyr} = ${LETTERS[i + n].lat}`))

/** Hjælp før svaret: vejen til svaret og ordene i sætningen med dansk. Aldrig selve svaret. */
export function srHint(item: SrItem): Hint {
  const words = item.read || item.sub === 'lyde' ? undefined : glossary(item.task, item.answers.flatMap((a) => wordsIn(a)))
  return { ...wayTo(item), words }
}

function wayTo(item: SrItem): Hint {
  if (item.area === 'slusanje') {
    return { title: 'Lyt efter', short: item.tip, steps: [`Sætningen betyder: «${item.da}»`, `Den har ${wordsIn(item.display).length} ord. Skriv først dem, du kender.`, 'Lyt igen, langsomt, og skriv resten, som det lyder.'], letters: firstLetters(item.display) }
  }
  if (item.read) {
    return {
      title: 'Læs ét bogstav ad gangen',
      short: 'Hvert bogstav har altid samme lyd. Pas på В, Н, Р, С, У og Х: de ligner b, h, p, c, y og x, men er v, n, r, s, u og h.',
      table: { head: ['А til И', 'Ј til Р', 'С til Ш'], rows: letterRows },
    }
  }
  if (item.verb) {
    const { kind } = item.verb
    const base = { title: 'Hvem er det, der «er»?' }
    const steps = ['Find personen: jeg, du, han/hun/det, vi, I/De eller de.']
    if (kind === 'neg') {
      return { ...base, steps: [...steps, 'Tag den korte form fra tabellen, og sæt ni- foran i ét ord. Ved je bliver det nije.'], table: { head: ['Person', 'Kort form'], rows: PERSONS.map(([p, da], i) => [`${p} (${da})`, SHORT[i]]) } }
    }
    return {
      ...base,
      steps: [...steps, kind === 'long' ? 'Et kort ja-svar kan ikke bestå af den lille form alene. Den lange form begynder med je-.' : 'Tabellen viser «er ikke». Tag ni- væk, så har du «er». Ved nije bliver det til je.'],
      table: { head: ['Person', 'Er ikke'], rows: PERSONS.map(([p, da], i) => [`${p} (${da})`, NEG[i]]) },
    }
  }
  const unit = SR_UNIT_BY_ID.get(item.sub)
  if (item.vocabulary) return { title: 'Find ordet', short: `Der mangler ordet for «${item.vocabulary[1]}». Det skal måske bøjes, så det passer i sætningen.`, letters: firstLetters(item.display) }
  if (unit) {
    return {
      title: unit.title, short: item.tip ?? unit.tip ?? unit.short, steps: unit.steps.length > 0 ? unit.steps.map((s) => s.replace(/\p{L}{3,}/gu, (w) => (item.answers.includes(w.toLowerCase()) ? '?' : w))) : undefined,
      table: unit.table && { ...unit.table, rows: unit.table.rows.map((row) => row.map((c, i) => (i > 0 && item.answers.includes(c) ? '?' : c))) }, letters: firstLetters(item.display),
    }
  }
  return { title: item.area === 'razgovori' ? 'Tænk på samtalen' : 'Et skridt på vejen', short: item.tip ?? 'Det er et ord, du selv skrev i samtalen.', letters: firstLetters(item.display) }
}

/** Det kyrilliske under svaret: hele sætningen, hvor svaret er sat ind. */
export function solvedText(item: SrItem): string {
  if (item.read || !item.task.includes('___')) return item.display
  const [before, after] = item.task.split('___')
  const start = /(^|[.!?–]\s*)$/.test(before) && /[.!?]$/.test(after)
  return before + (start ? item.display[0].toUpperCase() + item.display.slice(1) : item.display) + after
}
export const solvedCyrillic = (item: SrItem) => toCyrillic(solvedText(item))
