import { PREP_RULES } from '../data/reference'
import { HEAVY_PREPS, type Phrase } from '../data/prepositionGuide'
import { PREP_USE_BY_ID, prepUseFor } from '../data/prepUses'
import type { Item } from './items'
import { normalize, prepBase } from './check'

// Ekstra forklaring ved præpositioner: sammentrækning, hvad brugerens præposition bruges til, og reglen for det rigtige.

const ARTICLE_OF: Record<string, string> = { l: 'il', llo: 'lo', "ll'": "l'", lla: 'la', i: 'i', gli: 'gli', lle: 'le' }
const STEM: Record<string, string> = { a: 'a', in: 'ne', di: 'de', da: 'da', su: 'su', con: 'co' }

const NEVER = ['per', 'con', 'tra', 'fra']

/** «nella» → «in + la». Undefined, hvis ordet ikke er sammentrukket. */
export function splitArticulated(word: string): string | undefined {
  const w = normalize(word)
  for (const [base, stem] of Object.entries(STEM)) {
    if (!w.startsWith(stem)) continue
    const art = ARTICLE_OF[w.slice(stem.length)]
    if (art) return `${base} + ${art}`
  }
  return undefined
}

/** «in la» → «nella». Undefined, hvis det ikke er to ord, der skal trækkes sammen. */
function joinArticle(words: string): string | undefined {
  const [prep, article, rest] = words.split(' ')
  if (!article || rest || NEVER.includes(prep) || !STEM[prep]) return undefined
  const end = Object.entries(ARTICLE_OF).find(([, a]) => a === article)?.[0]
  return end && STEM[prep] + end
}

/** Deler en regel i dens enkelte brug. Hver brug slutter med eksempler i parentes. */
export function splitUses(text: string): string[] {
  return text.replace(/\.$/, '').split(/(?<=\))[,.] /)
}

// Kort betydning af hver præposition, vist når brugeren skrev et forkert.
const MEANING: Record<string, string> = {
  a: 'bruges mest om byer, klokkeslæt og den, man giver eller siger noget til',
  in: 'bruges mest om lande og landsdele, transportmidler uden artikel (in macchina) og at være inde i noget',
  di: 'bruges mest om ejerskab, materiale og mængde',
  da: 'betyder mest «fra», «hos» en person, «siden» om noget, der stadig foregår (studio da due anni), eller starten på en periode (dalle otto alle dodici)',
  su: 'betyder mest «på» (oven på), «om» et emne eller det sted, man læser noget (sul giornale, su internet)',
  per: 'betyder mest «til» (beregnet for), «gennem», «for at», «på grund af» eller hvor længe noget varede (per due anni)',
  con: 'betyder «med»',
  tra: 'betyder «mellem», «blandt» eller «om» (tid fra nu)',
  fra: 'betyder det samme som tra: «mellem», «blandt» eller «om» (tid fra nu)',
}

// Foran et verbum i grundform bruges præpositionerne anderledes, så dér er det denne brug, der forklares.
const BEFORE_INFINITIVE: Record<string, string> = {
  a: 'Foran et verbum i grundform bruges a efter bestemte verber, fx cominciare, imparare og riuscire, og efter andare og venire (vado a dormire).',
  di: 'Foran et verbum i grundform bruges di efter bestemte verber og udtryk, fx finire di, cercare di og avere voglia di.',
  da: 'Da + grundform beskriver en ting, der skal gøres noget ved, og hører til ordet lige før: qualcosa da bere (noget, der skal drikkes), una casa da affittare (et hus, der skal lejes ud).',
  per: 'Foran et verbum i grundform betyder per «for at»: studio per imparare (jeg læser for at lære).',
}

/** Står der et verbum i grundform lige efter hullet? (Navneord som mare har artikel i svaret.) */
export function beforeInfinitive(item: Item): boolean {
  return 'task' in item && item.display in BEFORE_INFINITIVE && /___ \p{L}+(?:[aei]re|[aei]r(?:mi|ti|si|ci|vi|lo|la|li|le|ne))(?!\p{L})/u.test(item.task)
}

function uses(base: string): string | undefined {
  const r = PREP_RULES.find((x) => x.startsWith(`${base}:`))
  return r?.slice(base.length + 1).trim()
}

/** Står der to præpositioner i træk foran et pronomen i svaret, fx «su di te»? */
export function hasDoublePrep(item: Item): boolean {
  if (!('task' in item)) return false
  return /(?<!\p{L})(?:su|senza|sopra|sotto|dietro|dentro|contro|dopo|presso|tra|fra) di (?:me|te|lui|lei|noi|voi|loro|sé)(?!\p{L})/iu.test(item.task.replace('___', item.display))
}

export interface PrepFeedback {
  contraction?: string
  yours?: string
  ruleTitle?: string
  rules?: string[]
  /** Reglen bag netop denne øvelse og et par andre eksempler. */
  use?: { rule: string; examples: Phrase[]; label?: string }
}

/** Det godkendte svar, brugeren skrev, ellers det svar, appen viser. */
export function acceptedAnswer(item: Item, input: string): string {
  return item.answers.find((a) => normalize(a) === normalize(input)) ?? item.display
}

/** Skrev brugeren en anden godtaget form end den første, vises den første også, så man ikke tror, den var forkert. */
export function alsoRight(item: Item, input: string): { label: string; answer: string } | undefined {
  if (item.kind !== 'gap' || (item.area !== 'preposizioni' && item.area !== 'pronomi')) return undefined
  const mine = normalize(input)
  const first = item.answers[0]
  if (normalize(first) === mine || !item.answers.some((a) => normalize(a) === mine)) return undefined
  // Tra og fra betyder det samme. Det siger forklaringen i forvejen.
  if (mine.replace(/^fra\b/, 'tra') === normalize(first).replace(/^fra\b/, 'tra')) return undefined
  // Senza te, contro me …: formen med di er den, man oftest hører.
  return { label: normalize(first) === `${mine} di` ? 'Mest almindeligt' : 'Også rigtigt', answer: first }
}

const HEAVY_MEANING = new Map(HEAVY_PREPS.flatMap((g) => g.rows).filter(([prep]) => !prep.includes('/')).map(([prep, da]) => [prep.split(' ')[0], da]))

/** Tunge præpositioner: sammentrækning af den lette del, og hvad brugerens svar betyder. */
function heavyFeedback(item: Item, answer: string, input: string, correct: boolean): PrepFeedback {
  const fb: PrepFeedback = {}
  const words = answer.split(' ')
  const last = words[words.length - 1]
  const split = words.length > 1 ? splitArticulated(last) : undefined
  if (split) fb.contraction = `Sammentrækning: ${answer} = ${[...words.slice(0, -1), split].join(' ')}`
  else if (['il', 'lo', 'la', 'i', 'gli', 'le'].includes(last)) fb.contraction = `${words.slice(0, -1).join(' ')} + ${last} skrives hver for sig.`
  const g = normalize(input)
  if (correct || !g) return fb
  const [first] = g.split(' ')
  const light = prepBase(g)
  if (light) {
    const special = 'wrong' in item ? item.wrong?.[light] : undefined
    // Den lette præposition godtages også, men i en anden form (in → nel).
    const other = item.answers.find((a) => prepBase(normalize(a)) === light)
    fb.yours = other ? `Du skrev «${g}». Det kan også bruges her, men så hedder det «${other}».` : `Du skrev «${g}». ${special ?? `«${light}» ${MEANING[light]}. Det passer ikke her.`}`
  } else if (first === normalize(answer).split(' ')[0]) {
    fb.yours = `Du har fat i det rigtige ord, «${first}», men her hedder det «${answer}».`
  } else if (HEAVY_MEANING.has(first)) {
    fb.yours = `Du skrev «${g}». «${first}» betyder «${HEAVY_MEANING.get(first)}». Det passer ikke her.`
  }
  return fb
}

/** Den præposition, svaret handler om: brugerens egen, når den er rigtig, ellers øvelsens. */
export function answerPrep(item: Item, input: string, correct: boolean): string {
  return (correct && item.sub !== 'tunge' ? prepBase(normalize(acceptedAnswer(item, input))) : undefined) ?? item.sub
}

export function prepFeedback(item: Item, input: string, correct: boolean): PrepFeedback {
  const id = item.id.replace(/^pp:/, '')
  // Har brugerens præposition ingen regel her, vises øvelsens egen med navn, så de to ikke blandes sammen.
  const prep = answerPrep(item, input, correct)
  const mine = prepUseFor(id, prep, item.sub)
  const use = mine ?? PREP_USE_BY_ID.get(id)
  const answer = acceptedAnswer(item, input)
  const fb = item.sub === 'tunge' && !prepBase(normalize(answer)) ? heavyFeedback(item, answer, input, correct) : lightFeedback(item, input, correct)
  // Al foran una: artiklen er der to gange. Sig det, uanset om præpositionen er rigtig.
  const split = correct ? undefined : splitArticulated(normalize(input))
  if (split && 'task' in item && /___ un(?:[oa]? |['’])/.test(item.task)) {
    const twice = `«${normalize(input)}» er ${split}, så artiklen er allerede med. Foran un, uno og una bruges præpositionen alene.`
    fb.yours = fb.yours ? `${fb.yours} ${twice}` : `Du skrev «${normalize(input)}». ${twice}`
  }
  return use ? { ...fb, use: { rule: use.rule, examples: use.examples, label: mine ? undefined : `Regel for «${item.sub}»` } } : fb
}

function lightFeedback(item: Item, input: string, correct: boolean): PrepFeedback {
  const fb: PrepFeedback = {}
  // Er der flere rigtige svar (fx dal/dalla), forklares det, brugeren selv skrev.
  const answer = acceptedAnswer(item, input)
  const split = splitArticulated(answer)
  if (split) fb.contraction = `Sammentrækning: ${answer} = ${split}`
  else if (NEVER.includes(normalize(answer).split(' ')[0])) {
    const [prep, article] = normalize(answer).split(' ')
    if (article) fb.contraction = `${prep} + ${article} skrives hver for sig.`
  } else if (['il', 'lo', 'la', 'i', 'gli', 'le'].includes(normalize(answer))) {
    // Svaret er kun en artikel: «la sera», «scusa il ritardo».
    fb.contraction = `Her står kun artiklen «${answer}», uden præposition.`
  } else if (!beforeInfinitive(item)) {
    // Præpositionen står uden artikel: sig det, så forskellen er tydelig.
    fb.contraction = `${answer} står uden artikel her, så det trækkes ikke sammen.`
  }
  const base = prepBase(normalize(answer)) ?? item.sub
  if (!correct) {
    const g = normalize(input)
    const gb = prepBase(g)
    const joined = joinArticle(g)
    const gs = splitArticulated(g)
    if (gb && gb !== base) {
      const word = g.split(' ')[0]
      const note = joined ? ` (skrives sammen: ${joined})` : gs ? ` (${gs})` : ''
      // fra har sin egen note, når den findes: den ligner dansk «fra», men betyder tra.
      const special = 'wrong' in item ? (item.wrong?.[joined ?? word] ?? item.wrong?.[word] ?? item.wrong?.[gb]) : undefined
      // Det er let at tage tra eller fra, når den danske sætning siger «fra».
      const danishFra = 'da' in item && base === 'da' && (gb === 'tra' || gb === 'fra') && /(?<!\p{L})fra(?!\p{L})/iu.test(item.da)
      const infinitive = beforeInfinitive(item) ? BEFORE_INFINITIVE[gb] : undefined
      // Præpositionen godtages også her, men i en anden form (con → con il).
      const other = item.answers.find((a) => prepBase(normalize(a)) === gb)
      fb.yours = other ? `Du skrev «${g}»${note}. Det kan også bruges her, men så hedder det «${other}».` : special ? `Du skrev «${g}»${note}. ${special}` : infinitive ? `Du skrev «${g}»${note}. ${infinitive} Det passer ikke her.` : `Du skrev «${g}»${note}. ${g === word && !gs ? 'Det' : `«${gs ? gb : word}»`} ${MEANING[gs ? gb : word]}. Det passer ikke her.${danishFra ? ' Dansk «fra» hedder da.' : ''}`
    } else if (joined) {
      fb.yours = `Du skrev «${g}», men det skrives sammen: ${joined}.`
    } else if (gb && g === g.split(' ')[0] && !gs && normalize(answer) !== gb && (split || answer.includes(' '))) {
      fb.yours = `Præpositionen «${g}» er rigtig, men artiklen mangler.`
    }
  }
  const u = uses(base)
  if (u) {
    fb.ruleTitle = `Alt om «${base}»`
    fb.rules = splitUses(u)
  }
  return fb
}
