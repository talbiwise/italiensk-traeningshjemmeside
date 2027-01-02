import { VERBS } from '../data/verbs'
import { normalize, prepBase, stripAccents, typed, type CheckResult } from './check'
import { conjForms, distance, PERSONS_DA, PERSONS_IT } from './conjugation'
import { AUX_FORMS, REFLEXIVE, TENSES, TENSE_LABEL, passatoForms, type Item } from './items'
import { splitArticulated } from './prepFeedback'

// Når en del af et forkert svar er rigtig, skal det ses med det samme: hvad er rigtigt, og hvad mangler?

export interface Part {
  text: string
  ok: boolean
}

export interface PartlyRight {
  /** Det, der er rigtigt, fx «præpositionen di». */
  right: string
  /** Det, der mangler eller er forkert, fx «artiklen la mangler». */
  missing: string
  /** Brugerens svar delt op, så det rigtige kan vises grønt og resten rødt. */
  parts: Part[]
}

const ok = (text: string): Part => ({ text, ok: true })
const bad = (text: string): Part => ({ text, ok: false })
const both = (a: string[]) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} og ${a[a.length - 1]}`)

/** Det accepterede svar, der ligner brugerens mest. */
const nearest = (answers: string[], given: string) => answers.reduce((best, a) => (distance(a, given) < distance(best, given) ? a : best))

/** Accenten er det eneste, der er galt: kun de bogstaver bliver røde. */
function accent(answers: string[], given: string): PartlyRight {
  const answer = answers.find((a) => stripAccents(a) === stripAccents(given))!
  const parts: Part[] = []
  Array.from(given).forEach((c, i) => {
    const fine = c === answer[i]
    const last = parts[parts.length - 1]
    if (last?.ok === fine) last.text += c
    else parts.push({ text: c, ok: fine })
  })
  return { right: 'alle bogstaverne', missing: 'accenten', parts }
}

const ART = String.raw`(?:il|lo|la|i|gli|le|l')`
const twoWords = new RegExp(`^(\\S+) (${ART})$`)

/** Artiklen i en præposition: «della» → la, «con la» → la, «di» → undefined. */
const articleOf = (s: string) => splitArticulated(s)?.split(' + ')[1] ?? twoWords.exec(s)?.[2]

/** Deler «della» i de|lla og «con la» i con| la. */
function cutPrep(s: string): [string, string] {
  const two = twoWords.exec(s)
  if (two) return [two[1], ` ${two[2]}`]
  if (!splitArticulated(s)) return [s, '']
  const n = s.startsWith('a') ? 1 : 2
  return [s.slice(0, n), s.slice(n)]
}

function preposition(answers: string[], given: string): PartlyRight | undefined {
  const base = prepBase(given)
  if (!base) return undefined
  const same = answers.filter((a) => prepBase(a) === base)
  const [prep, rest] = cutPrep(given)
  const article = articleOf(given)
  const name = given.startsWith('fra') ? 'fra' : base
  if (same.length) {
    const answer = same.find((a) => a.split(' ')[0] === given.split(' ')[0]) ?? same[0]
    const wanted = articleOf(answer)
    const right = `præpositionen ${name}`
    if (!article && wanted) return { right, missing: `artiklen ${wanted} mangler`, parts: [ok(given), bad(` + ${wanted}`)] }
    if (article && !wanted) return { right, missing: 'her skal der ikke være artikel', parts: [ok(prep), bad(rest)] }
    if (article === wanted) return { right: `${right} og artiklen ${article}`, missing: 'de to skal trækkes sammen til ét ord', parts: [ok(given), bad(` → ${answer}`)] }
    return { right, missing: `artiklen skal være ${wanted}, ikke ${article}`, parts: [ok(prep), bad(rest)] }
  }
  const answer = answers.find((a) => article && prepBase(a) && articleOf(a) === article)
  if (answer) return { right: `artiklen ${article}`, missing: `præpositionen skal være ${prepBase(answer)}, ikke ${name}`, parts: [bad(prep), ok(rest)] }
  return undefined
}

const auxFamily = (w: string) => (AUX_FORMS.avere.includes(w) ? 'avere' : 'essere')

/** Passato prossimo: hjælpeverbum og participium vurderes hver for sig. */
function passato(answers: string[], given: string, type: 'auxiliary' | 'agreement'): PartlyRight {
  const answer = nearest(answers, given)
  const g = given.split(' ')
  const a = answer.split(' ')
  const n = g.length
  const before = g.slice(0, n - 2)
  const head = before.map((w, i) => ({ text: `${w} `, ok: w === a[i] }))
  const [gAux, gPart] = g.slice(n - 2)
  const [aAux, aPart] = a.slice(n - 2)
  const pronoun = before.length && before.join(' ') !== a.slice(0, n - 2).join(' ') ? `, og pronomenet skal være ${a.slice(0, n - 2).join(' ')}` : ''
  const ending = gPart !== aPart ? `, og endelsen på participiet skal være -${aPart.slice(-1)}` : ''
  const part = gPart === aPart ? [ok(gPart)] : [ok(gPart.slice(0, -1)), bad(gPart.slice(-1))]
  if (type === 'agreement') {
    return { right: `hjælpeverbet ${gAux} og verbet`, missing: `endelsen på participiet skal være -${aPart.slice(-1)}, ikke -${gPart.slice(-1)}${pronoun}`, parts: [...head, ok(`${gAux} `), ...part] }
  }
  const participle = gPart === aPart ? `participiet ${gPart}` : 'verbet'
  const parts = [...head, bad(`${gAux} `), ...part]
  if (auxFamily(gAux) === auxFamily(aAux)) {
    return { right: `${participle} og hjælpeverbet ${auxFamily(aAux)}`, missing: `formen af ${auxFamily(aAux)} skal være ${aAux}, ikke ${gAux}${ending}${pronoun}`, parts }
  }
  return { right: participle, missing: `hjælpeverbet skal være ${auxFamily(aAux)}: ${aAux}, ikke ${gAux}${ending}${pronoun}`, parts }
}

const who = (p: number) => `${PERSONS_IT[p]} (${PERSONS_DA[p]})`

/** Skrev brugeren en anden form af det rigtige verbum? */
function otherForm(item: Item, given: string): PartlyRight | undefined {
  if (item.kind === 'gap') {
    if (!item.conj || item.conj.tense !== 'presente' || item.conj.person === undefined) return undefined
    const forms = conjForms(item.conj).map((f) => (item.display.includes(' ') ? f : f.replace(/^(?:mi|ti|si|ci|vi) /, '')))
    const p = forms.indexOf(given)
    if (p < 0) return undefined
    return { right: 'verbet og tiden', missing: `personen skal være ${who(item.conj.person)}, ikke ${who(p)}`, parts: [bad(given)] }
  }
  const verb = VERBS.find((v) => v.inf === item.verb)
  if (!verb) return undefined
  const hits: { tense: (typeof TENSES)[number]; p: number }[] = []
  for (const tense of TENSES) {
    for (let p = 0; p < 6; p++) {
      const forms = tense === 'passato' ? passatoForms(verb, p).answers : [`${verb.reflexive ? `${REFLEXIVE[p]} ` : ''}${verb[tense].trim().split(/\s+/)[p]}`]
      if (forms.map(normalize).includes(given)) hits.push({ tense, p })
    }
  }
  const hit = hits.find((h) => h.tense === item.sub) ?? hits.find((h) => h.p === item.p) ?? hits[0]
  if (!hit) return undefined
  const tense = `tiden skal være ${TENSE_LABEL[item.sub].toLowerCase()}, ikke ${TENSE_LABEL[hit.tense].toLowerCase()}`
  const person = `personen skal være ${who(item.p)}, ikke ${who(hit.p)}`
  if (hit.tense === item.sub) return hit.p === item.p ? undefined : { right: 'verbet og tiden', missing: person, parts: [bad(given)] }
  if (hit.p === item.p) return { right: 'verbet og personen', missing: tense, parts: [bad(given)] }
  return { right: 'verbet', missing: `${tense}, og ${person}`, parts: [bad(given)] }
}

/** Ord for ord. glielo tæller som glie + lo, og l'ho som l' + ho. */
const tokens = (s: string) => s.replace(/\bglie(?=(?:lo|la|li|le|ne|l')(?!\p{L}))/gu, 'glie\u0001').replace(/'(?=\p{L})/gu, "'\u0001").replace(/ /g, ' \u0001').split('\u0001')

/** Længste fælles følge af ord: hvilke pladser i a og b hører sammen? */
function common(a: string[], b: string[]): [number, number][] {
  const best: [number, number][][][] = Array.from({ length: a.length + 1 }, () => Array.from({ length: b.length + 1 }, () => []))
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      const skip = best[i + 1][j].length >= best[i][j + 1].length ? best[i + 1][j] : best[i][j + 1]
      const take: [number, number][] = a[i].trim() === b[j].trim() ? [[i, j], ...best[i + 1][j + 1]] : []
      best[i][j] = take.length > skip.length ? take : skip
    }
  }
  return best[0][0]
}

function words(answers: string[], given: string): PartlyRight | undefined {
  const g = tokens(given)
  let best: { a: string[]; pairs: [number, number][] } | undefined
  for (const answer of answers) {
    const a = tokens(answer)
    const pairs = common(g, a)
    if (pairs.length && (!best || pairs.length / a.length > best.pairs.length / best.a.length)) best = { a, pairs }
  }
  if (!best) return undefined
  const { a, pairs } = best
  const quote = (list: string[]) => `«${list.join('').trim()}»`
  const parts = g.map((text, i) => ({ text, ok: pairs.some(([x]) => x === i) }))
  if (g.length === a.length && [...g].map((w) => w.trim()).sort().join() === a.map((w) => w.trim()).sort().join()) {
    return { right: 'ordene', missing: 'rækkefølgen', parts: [bad(given)] }
  }
  const right = both(pairs.map(([i]) => quote([g[i]])))
  const extra = g.filter((_, i) => !pairs.some(([x]) => x === i))
  const lacking = a.filter((_, j) => !pairs.some(([, y]) => y === j))
  if (!lacking.length && !extra.length) return { right: 'ordene', missing: 'mellemrummet eller apostroffen', parts: [bad(given)] }
  if (!extra.length) {
    // Det manglende vises på sin plads: før eller efter det, brugeren skrev.
    const text = lacking.join('').trim()
    return { right, missing: `${quote(lacking)} mangler`, parts: pairs[0][1] > 0 ? [bad(`${text} + `), ...parts] : [...parts, bad(` + ${text}`)] }
  }
  if (!lacking.length) return { right, missing: `${quote(extra)} skal ikke med`, parts }
  return { right, missing: `det skal være ${quote(lacking)}, ikke ${quote(extra)}`, parts }
}

/** Ét ord med en enkelt fejl i stavning eller endelse. */
function spelling(answers: string[], given: string): PartlyRight | undefined {
  const answer = nearest(answers, given)
  if (answer.length < 5 || distance(answer, given) !== 1) return undefined
  let start = 0
  while (start < given.length && given[start] === answer[start]) start++
  let end = 0
  while (end < Math.min(given.length, answer.length) - start && given[given.length - 1 - end] === answer[answer.length - 1 - end]) end++
  const wrong = given.slice(start, given.length - end)
  const wanted = answer.slice(start, answer.length - end)
  const missing = !wrong ? `bogstavet ${wanted} mangler` : !wanted ? `bogstavet ${wrong} skal ikke med` : `der skal stå ${wanted}, ikke ${wrong}`
  return { right: 'det meste af ordet', missing, parts: [ok(given.slice(0, start)), bad(wrong || '_'), ok(given.slice(given.length - end))].filter((p) => p.text) }
}

/** Hvad er rigtigt i et forkert svar? Undefined, når svaret er rigtigt, eller når intet kan genkendes. */
export function partlyRight(item: Item, input: string, result: CheckResult): PartlyRight | undefined {
  const given = typed(item, input)
  if (result.correct || !given) return undefined
  const answers = item.answers.map(normalize)
  if (result.errorType === 'accent') return accent(answers, given)
  if (result.errorType === 'auxiliary' || result.errorType === 'agreement') return passato(answers, given, result.errorType)
  if (item.area === 'preposizioni') {
    const light = preposition(answers, given)
    if (light || item.sub !== 'tunge') return light
    return words(answers, given)
  }
  return otherForm(item, given) ?? words(answers, given) ?? spelling(answers, given)
}
