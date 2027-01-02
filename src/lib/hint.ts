import { firstLetters } from './letters'
import { FORM_ITEMS, PERSONS, REFLEXIVE, AUX_FORMS, type Item, type Tense } from './items'
import { prepTheme } from '../data/prepThemes'
import type { Phrase } from '../data/prepositionGuide'
import { TENSE_INTROS } from '../data/tenses'
import { COMBINED_TABLE, POSSESSIVE_TABLE, PRONOUN_SECTIONS } from '../data/pronounGuide'
import { pronounHelpSub } from '../data/pronounUses'
import { PRONOUN_TABLE } from '../data/reference'
import { REFL_VERB_BY_INF } from '../data/reflexives'
import { TOPIC_BY_ID } from '../data/grammar'
import { THEME_BY_ID } from '../data/words'
import { LISTENING } from '../data/listening'
import { lookUp } from './wordHelp'

/** Hjælp til netop det spørgsmål, før man svarer. Den viser, hvad man skal vælge ud fra, men aldrig selve svaret. */
export interface Hint {
  title: string
  short?: string
  steps?: string[]
  /** Valgmuligheder: [ord, hvornår, eksempel]. */
  choices?: { word: string; when: string; example?: Phrase }[]
  table?: { head: string[]; rows: string[][] }
  notes?: string[]
  /** Ordene i sætningen med dansk betydning. */
  words?: [string, string][]
  /** Første bogstav i hvert ord. Vises først, når man beder om det. */
  letters?: string
}

const words = (s: string) => s.toLowerCase().match(/\p{L}+/gu) ?? []

const SMALL = new Set(['alle', 'alla', 'allo', 'agli', 'dalle', 'dalla', 'dallo', 'dagli', 'delle', 'della', 'dello', 'degli', 'nelle', 'nella', 'nello', 'negli', 'sulle', 'sulla', 'sullo', 'sugli', 'sono'])

/** Har eksemplet et indholdsord fælles med øvelsen, kan det afsløre svaret. */
function resembles(example: string, item: Item): boolean {
  const own = new Set(words('task' in item ? item.task : '').filter((w) => w.length > 3 && !SMALL.has(w)).map((w) => w.slice(0, 4)))
  return words(example).some((w) => w.length > 3 && !SMALL.has(w) && own.has(w.slice(0, 4)))
}

const EXTRA_DI_NOTE = 'Der står allerede et di efter hullet. Foran me, te, lui, lei, noi, voi og loro får nogle præpositioner et ekstra di, så her er der to præpositioner i træk. Du skal kun skrive den første, altså den, der har betydningen.'

function prepHint(item: Item): Hint | undefined {
  if (item.sub === 'tunge') {
    return {
      title: 'Tunge præpositioner',
      short: 'Her svarer præpositionen næsten altid til ét dansk ord. Find ordet i den danske sætning, og husk så, om der skal mere med.',
      steps: [
        'Hvad er det danske ord: under, over, bag, foran, uden, før, efter …?',
        'Nogle har altid a, di eller da med. Det sidste ord smelter sammen med artiklen: vicino a + i → vicino ai.',
        'Kommer der me, te, lui, noi osv. lige efter hullet? Så får mange et ekstra di.',
        'Kommer der en ting, der skal have artikel? Så skriv artiklen med i svaret.',
      ],
      letters: firstLetters(item.display),
    }
  }
  const theme = prepTheme(item.id)
  if (!theme) return undefined
  const double = 'task' in item && /___ di (?:me|te|lui|lei|noi|voi|loro)\b/.test(item.task)
  return {
    title: theme.title, short: theme.ask,
    choices: theme.rows.map((r) => ({ word: r.prep === 'tra' ? 'tra / fra' : r.prep, when: r.when, example: r.examples.find(([it]) => !resembles(it, item)) })),
    notes: [
      ...(double ? [EXTRA_DI_NOTE] : []),
      'Skal det næste ord have artikel, hører den med til svaret. A, da, di, in og su smelter sammen med den: di + il → del. Con, per og tra gør det normalt ikke.',
    ],
  }
}

const section = (id: string) => PRONOUN_SECTIONS.find((s) => s.id === id)!
const REFL_TABLE = { head: ['Hvem?', 'Pronomen'], rows: PERSONS.map((p, i) => [p, REFLEXIVE[i]]) }

function pronounHint(item: Item): Hint {
  const sub = pronounHelpSub(item)
  if ('da' in item && item.da.includes('(piacere)')) {
    return {
      title: 'Kan lide', short: 'På italiensk er det omvendt: tingen «behager» personen. Personen står derfor i dativ, og verbet følger det, man kan lide.',
      steps: [
        'Hvem kan lide noget? Den person står i dativ: mi, ti, gli, le, ci, vi, gli.',
        'Hvad er det, man kan lide? Verbet retter sig efter det: én ting eller et verbum er ental, flere ting er flertal, og er det mig eller dig, følger verbet io eller tu.',
        'Er det passato prossimo? Så brug essere, og lad participiet følge det, man kan lide.',
      ],
      table: PRONOUN_TABLE,
    }
  }
  if (sub === 'possessivi') return { title: 'Min, din, hans', steps: [section('possessivi').steps![0], 'Hvilket køn og tal har tingen? Se på det italienske ord efter hullet, og find kolonnen i tabellen.', section('possessivi').steps![2]], table: POSSESSIVE_TABLE, notes: ['Husk artiklen i svaret, når den skal være der.'] }
  if (sub === 'combinati') return { title: 'To pronominer sammen', steps: [...section('combinati').steps!.slice(0, 3), 'Gli og le bliver begge til glie- og skrives i ét ord med det næste.'], table: COMBINED_TABLE }
  if (sub === 'riflessivi') return { title: 'Refleksive pronominer', short: 'Pronomenet passer til den, der gør noget. Er det passato prossimo, skal essere også med.', table: REFL_TABLE, notes: ['«Hinanden» bruger de samme ord. «Man» hedder si. Efter en præposition hedder «hinanden» l’uno … l’altro.'] }
  if (sub === 'ne' || sub === 'ci') {
    return {
      title: 'Ne eller ci?', steps: section('ne').steps,
      notes: ['«Der er» bruger ci + essere. Foran lo, la, li, le og ne bliver ci til ce.', 'Er det en bestemt ting, og står der hverken a eller di, er det lo, la, li eller le.'],
    }
  }
  if (sub === 'espressioni') {
    return {
      title: 'Faste udtryk med la', short: 'La er en fast del af udtrykket og ændrer sig ikke. Det gør derimod det, der står foran.',
      steps: ['Ender udtrykket på -cela? Så er første del altid ce.', 'Ender det på -sela? Så er første del refleksiv og følger personen: me, te, se, ce, ve, se.', 'Ender det kun på -la? Så er der kun la.', 'Foran en vokal eller h i avere bliver la til l’.'],
    }
  }
  const choose = [
    'Står der en præposition eller come lige før hullet, eller er der tryk på personen? Så brug den ubundne form.',
    'Ellers sig sætningen på italiensk med navnet i stedet. Står der a foran personen, er det dativ. Står der ikke noget, er det akkusativ.',
    'Er det en ting, så find det italienske ords artikel: il og lo er hankøn, la er hunkøn, i og gli er hankøn flertal, le er hunkøn flertal.',
  ]
  if (sub === 'infinito' || sub === 'imperativo') {
    return {
      title: sub === 'infinito' ? 'Pronomen ved grundform og gerundio' : 'Pronomen ved bydeform', steps: choose.slice(1), table: PRONOUN_TABLE,
      notes: [
        'Skal du selv skrive hele formen, så husk pladsen: efter grundform (uden -e), gerundio og bydeform hænger pronomenet bagpå. Siger du De, står det foran.',
        ...(sub === 'imperativo' ? ['Efter de korte bydeformer da’, di’, fa’, sta’ og va’ fordobles pronomenets første bogstav, undtagen i gli.'] : []),
      ],
    }
  }
  const polite = item.sub === 'cortesia'
  return {
    title: polite ? 'Høflig tiltale' : 'Hvilket pronomen?', steps: choose, table: PRONOUN_TABLE,
    notes: polite ? ['Til én person, man er høflig over for, bruger man de samme former som til «hun». Til flere bruger man voi.'] : ['Er det den, der gør noget, hedder det io, tu, lui, lei, noi, voi, loro. «Det» om noget, man har sagt, er altid hankøn ental.'],
  }
}

const FORM = new Map(FORM_ITEMS.map((i) => [i.id, i.display]))

function tenseTable(tense: Tense, verb: string) {
  if (tense === 'passato') return { head: ['', 'avere', 'essere'], rows: PERSONS.map((p, i) => [p, AUX_FORMS.avere[i], AUX_FORMS.essere[i]]) }
  const models = ['parlare', 'prendere', 'dormire'].filter((m) => m !== verb)
  return { head: ['', ...models], rows: PERSONS.map((p, i) => [p, ...models.map((m) => FORM.get(`v:${m}:${tense}:${i}`) ?? '')]) }
}

const PASSATO_STEPS = [
  'Vælg hjælpeverbum: avere til de fleste, essere til bevægelse, ændring og alle refleksive verber.',
  'Lav participiet: -are → -ato, -ere → -uto, -ire → -ito. Mange -ere-verber er uregelmæssige.',
  'Med essere retter participiet sig efter den, der gør det: -o, -a, -i, -e. Med avere ændrer det sig ikke.',
]

function verbHint(tense: Tense, verb: string, item: Item, person?: number): Hint {
  const intro = TENSE_INTROS[tense]
  const answers = item.answers.map((a) => a.toLowerCase())
  const mentions = (line: string) => words(line).some((w) => answers.includes(w))
  const irregular = intro.irregular.some(([inf]) => inf === verb)
  return {
    title: tense === 'passato' ? 'Passato prossimo' : tense[0].toUpperCase() + tense.slice(1),
    short: person === undefined ? undefined : `Verbet skal passe til ${PERSONS[person]}.`,
    steps: tense === 'passato' ? PASSATO_STEPS : intro.form.filter((l) => !mentions(l)),
    table: tenseTable(tense, verb),
    notes: [
      ...(irregular ? [`${verb[0].toUpperCase()}${verb.slice(1)} er uregelmæssigt i denne tid, så det følger ikke skemaet helt.`] : []),
      ...(tense === 'presente' && verb.endsWith('ire') ? ['Nogle -ire-verber får -isc- foran endelsen, undtagen ved noi og voi.'] : []),
      ...(verb.endsWith('si') ? ['Verbet er refleksivt: sæt mi, ti, si, ci, vi eller si foran.'] : []),
    ],
  }
}

const REFL_STEPS: Record<string, string[]> = {
  presente: ['Find personen, og vælg pronomenet i tabellen.', 'Sæt det foran det bøjede verbum.'],
  passato: ['Pronomen + essere + participium.', 'Participiet retter sig efter den, der gør det: -o, -a, -i, -e.'],
  altri: ['Pronomenet står foran verbet i alle tiderne.', 'Imperfetto: -vo, -vi, -va, -vamo, -vate, -vano.', 'Futuro: -ò, -ai, -à, -emo, -ete, -anno.', 'Condizionale: -ei, -esti, -ebbe, -emmo, -este, -ebbero.'],
  infinito: ['Bøj modalverbet efter personen.', 'Pronomenet har to pladser: foran modalverbet, eller bagpå grundformen, som mister -e.', 'Pronomenet passer til personen, også når det hænger bagpå.'],
  reciproci: ['«Hinanden» kræver flere personer: ci, vi eller si.', 'Pronomenet står foran det bøjede verbum.', 'I passato prossimo bruges essere, og participiet står i flertal: -i eller -e.'],
}

function reflexiveHint(item: Item): Hint {
  // Et andet verbum end øvelsens som mønster.
  const model = ['riposarsi', 'lavarsi'].find((m) => !resembles(m, item) && !item.answers.some((a) => a.includes(m.slice(0, 4))))!
  const v = REFL_VERB_BY_INF.get(model)!
  const pres = v.pres.split(' ')
  const past = item.sub === 'passato' || (item.sub === 'reciproci' && item.answers.some((a) => a.split(' ').length > 2))
  return {
    title: 'Refleksive verber', steps: REFL_STEPS[item.sub],
    table: { head: ['', `${model}`], rows: PERSONS.map((p, i) => [p, past ? `${REFLEXIVE[i]} ${AUX_FORMS.essere[i]} ${v.part}${i < 3 ? 'o/a' : 'i/e'}` : `${REFLEXIVE[i]} ${pres[i]}`]) },
  }
}

const LONG = 5

/** Grammatikkens regel, tabel og eksempler. Et langt svar dækkes, og eksempler, der ligner opgaven, udelades. */
function grammarHint(item: Item): Hint {
  const t = TOPIC_BY_ID.get(item.sub)!
  const task = 'task' in item ? item.task.replace(/[.!?]+$/, '') : '___'
  const swap = (s: string, find: string, put: string) => {
    const at = s.toLowerCase().indexOf(find.toLowerCase())
    return at < 0 ? s : s.slice(0, at) + put + s.slice(at + find.length)
  }
  // Står hele opgaven med svaret et sted i lektionen, dækkes svaret dér: «Siete pronti?» bliver «… pronti?».
  const cover = (s: string) => item.answers.reduce((x, a) => {
    const y = swap(x, task.replace('___', a), task.replace('___', '…'))
    return a.length > LONG ? y.replaceAll(a, '…').replaceAll(a[0].toUpperCase() + a.slice(1), '…') : y
  }, s)
  const examples = t.examples.filter(([it]) => !resembles(it, item) && cover(it) === it).slice(0, 2)
  return {
    title: cover(t.title), short: cover(t.short), steps: t.steps.map(cover),
    table: t.tables[0] && { head: t.tables[0].head, rows: t.tables[0].rows.map((r) => r.map(cover)) },
    notes: examples.map(([it, da]) => `${it} (${da})`),
    letters: firstLetters(item.display),
  }
}

function themeHint(item: Item): Hint {
  const t = THEME_BY_ID.get(item.sub)!
  const n = item.display.split(/\s+/).length
  return {
    title: t.title, short: n === 1 ? 'Der mangler ét ord.' : `Der mangler ${n} ord.`,
    steps: [
      'Find det i den danske sætning, der ikke er oversat endnu. Ordene nedenfor viser, hvad resten betyder.',
      'Se på ordene omkring hullet: artiklen viser køn og tal, og subjektet viser verbets person.',
      'Kender du ikke ordet, så tryk «Jeg ved det ikke». Så får du det at se, og det kommer igen lidt senere.',
    ],
    letters: firstLetters(item.display),
  }
}

/** Lytning: betydningen på dansk og det, man skal høre efter. */
function listenHint(item: Item & { kind: 'gap' }): Hint {
  const n = item.answers[0].split(/\s+/).length
  return {
    title: 'Hør efter', short: LISTENING.find((g) => g.id === item.sub)!.tip,
    steps: ['Hør hele sætningen én gang uden at skrive.', 'Hør den igen langsomt, og skriv de ord, du kender.', 'Hør den en sidste gang, og ret endelserne.'],
    notes: [`På dansk: ${item.da}`, `Der er ${n} ord. Store bogstaver, komma og punktum tæller ikke, men det gør accenter og apostroffer.`],
    letters: firstLetters(item.display),
  }
}

/** Ordene omkring hullet med dansk. Selve svaret er aldrig med. */
function sentenceWords(item: Item): [string, string][] | undefined {
  if (item.kind === 'verb') return undefined
  const own = item.kind === 'gap' ? item.words : undefined
  const answers = item.answers.map((a) => a.toLowerCase())
  const { words } = lookUp(item.task, own)
  const safe = words.filter(([w]) => !answers.includes(w))
  return safe.length > 0 ? safe : undefined
}

/** Hjælpen til en øvelse: det, man skal vælge ud fra, og ordene i sætningen på dansk. */
export function hintFor(item: Item): Hint {
  return { ...ruleHint(item), words: sentenceWords(item) }
}

function ruleHint(item: Item): Hint {
  if (item.kind !== 'gap') return verbHint(item.sub as Tense, item.verb, item, item.p)
  if (item.area === 'preposizioni') return prepHint(item)!
  if (item.area === 'pronomi') return pronounHint(item)
  if (item.area === 'riflessivi') return reflexiveHint(item)
  if (item.area === 'grammatica') return grammarHint(item)
  if (item.area === 'ascolto') return listenHint(item)
  if (item.area === 'lessico') return themeHint(item)
  const letters = firstLetters(item.display)
  if (item.conj) return { ...verbHint(item.conj.tense, '', item, item.conj.person), letters }
  const theme = prepTheme(item.id) && prepHint(item)
  if (theme) return { ...theme, letters }
  const n = item.display.split(/\s+/).length
  return {
    title: item.area === 'letture' ? 'Et ord fra kapitlet' : 'Et svar fra samtalen',
    short: `${n === 1 ? 'Der mangler ét ord.' : `Der mangler ${n} ord.`} ${item.area === 'letture' ? 'Det er et af de fremhævede ord i historien.' : 'Du har skrevet det før i samtalen.'}`,
    steps: [
      'Sæt fingeren på det i den danske sætning, der ikke er oversat endnu.',
      'Se på ordene omkring hullet: artikel og tillægsord viser køn og tal, og subjektet viser verbets person.',
    ],
    letters,
  }
}
