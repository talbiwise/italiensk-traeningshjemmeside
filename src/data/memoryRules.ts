import type { Item } from '../lib/items'
import { beforeInfinitive } from '../lib/prepFeedback'
import { PREP_USE_BY_ID } from './prepUses'
import { VERBS } from './verbs'

// Korte huskeregler, der kan åbnes med ét tryk, før og efter svaret (brugerens ønske 27/12-2026).
// Få regler (brugerens valg): fem om præpositioner, fem om pronominer, én om refleksive verber og én per tid. Lav ikke nye uden at spørge.
// En regel vises kun, hvor den holder. Sjældne tilfælde forklares i svaret.
// Findes der ingen god regel, er der ingen knap. Reglen stiller altid flere muligheder op, så den ikke røber svaret.

export interface MemoryRule {
  id: string
  title: string
  /** [det, man skal skrive, hvornår] */
  lines: [string, string][]
  note?: string
}

// Præpositioner: fem regler efter, hvad der står efter hullet (brugerens valg 27/12-2026). Den femte, foran et verbum, er `VERB_RULE`.
const PREP: (MemoryRule & { uses: string; except?: string })[] = [
  {
    id: 'person', title: 'En person: a, da, con, di eller per?',
    lines: [
      ['a', 'den, der får noget: give, skrive, spørge, svare (dativ). Også ved piacere'],
      ['da', 'den, det kommer fra, eller som har gjort det. Også hos og hen til: da Carla (formelt: presso)'],
      ['con', 'med og sammen med'],
      ['di', 'ejeren: la moto di Carla'],
      ['per', 'noget er til personen eller for personens skyld'],
    ],
    note: 'Kig på verbet: Hvem giver, og hvem får?', uses: 'a5 da37 da2 da18 c1 c7 p1 h18', except: 'c9',
  },
  {
    id: 'sted', title: 'Et sted: a, in, per, su, da eller tra?',
    lines: [
      ['a', 'by: a Torino'],
      ['in', 'land og landsdel, eller inde i: in Francia, nella scatola'],
      ['per', 'målet efter partire og treno, eller gennem og rundt i'],
      ['su', 'oven på eller på en flade: sul banco'],
      ['da', 'fra: da Torino'],
      ['tra', 'mellem to steder: tra il cinema e il parco'],
    ],
    uses: 'a1 in1 in6 p2 p5 su1 su17 da1 da30 t3', except: 'da39 t17 t18',
  },
  {
    id: 'tid', title: 'Tid: a, in, da, per eller tra?',
    lines: [
      ['a', 'klokkeslæt: alle quattro'],
      ['in', 'måned, årstid, årstal og århundrede: in agosto, nel 2027'],
      ['da', 'periode, der stadig er i gang: da sei mesi. Også «fra»: dalle nove alle dieci'],
      ['per', 'afsluttet eller afgrænset periode: per sei mesi'],
      ['tra', '«om»: tra sei mesi. Også «mellem»: tra le nove e le dieci'],
    ],
    note: 'Dalle … alle er hele tiden, tra le … e le er engang imellem.', uses: 'a4 in8 in15 da3 da22 p3 t1 t4',
  },
  {
    id: 'ting', title: 'En ting: di, da, a, con eller in?',
    lines: [
      ['di', 'ejer, indhold og materiale'],
      ['da', 'det, den bruges til: scarpe da ballo'],
      ['a', 'smag og mønster: al cioccolato'],
      ['con', 'noget ekstra, den har, eller redskabet, man bruger'],
      ['in', 'transport: in taxi. Siger ordene hvilken, er det con: con il taxi di Luca'],
    ],
    uses: 'di1 di3 di12 da6 a11 a44 c2 c3 in4 c5',
  },
]
// Øvelser, der får en anden regel end resten af deres brug: ejeren er en person, og «fra i morgen» er tid.
const PREP_OWN: Record<string, string> = {
  di1: 'person', di9: 'person', di21: 'person', di32: 'person', di35: 'person', di36: 'person', da39: 'tid',
}

const PRON: (MemoryRule & { ids: string })[] = [
  {
    id: 'kasus', title: 'Lo, la, li, le eller gli, le?',
    lines: [['lo la li le', 'akkusativ: verbet har intet foran personen (chiamo Giulia)'], ['gli, le', 'dativ: verbet har a foran personen (telefono a Giulia). Også piacere. Gli: ham, dem. Le: hende'], ['mi ti ci vi', 'ens i begge']],
    note: 'Piace om én ting eller om at gøre noget, piacciono om flere ting.',
    ids: 'd1 d2 d3 d4 d5 d6 d7 d8 d9 d10 d14 d15 d16 d17 d19 d20 d21 i1 i2 i3 i4 i5 i6 i7 i8 i9 i10 i11 i12 i13 i14 i15 i17 i18 i19 i20 i21 i22 i23 i24 i25 i26 i27 i29 i33 f1 f2 f3 f5 f6 f7 f8 f9 f11 m1 m2 m3 m4 m10 m16 l10',
  },
  { id: 'to', title: 'To pronominer sammen', lines: [['me te ce ve se', 'personen først, og i bliver til e'], ['glie-', 'både gli og le, i ét ord med det næste'], ['til sidst', 'tingen: lo, la, li, le eller ne']], ids: 'c1 c2 c3 c4 c5 c6 c7 c8 c9 c10 c11 c12 c13 c14 c15 c16 r8 r9 r10 r11 f4 f10 m17 m18 l9 n13' },
  { id: 'ne-ci', title: 'Ne, ci eller lo?', lines: [['ne', 'di + noget, eller et antal'], ['ci', 'a eller in + noget, eller et sted'], ['lo la li le', 'en bestemt ting uden præposition']], ids: 'n1 n2 n3 n4 n5 n6 n7 n8 n10 n11 ci1 ci2 ci3 ci4 ci5 ci6 ci7 ci9' },
  { id: 'me-io', title: 'Io eller me, tu eller te?', lines: [['io, tu', 'den, der gør noget, eller «det er mig»'], ['me, te', 'alt andet: efter præposition og come, og når der er tryk på'], ['de andre', 'lui, lei, noi, voi og loro er ens']], ids: 'b1 b2 b3 b4 b5 b6 b7 b8 b9 b10 b11 b12 b13 b14 b15 b17 b18 ci12' },
  { id: 'min', title: 'Il mio, la mia eller bare mio?', lines: [['il, la, i, le', 'følger tingen, ikke ejeren'], ['ingen artikel', 'ét familiemedlem: far, mor, bror'], ['med artikel', 'loro, og familie med tillægsord eller kælenavn']], ids: 'po1 po2 po3 po4 po5 po6 po7 po8 po9 po10 po11 po12 po13 po14 po15 po16 po17 po27 po28' },
]

/** Refleksive verber: samme regel overalt, også når et refleksivt pronomen står blandt pronominerne. */
const REFL_PERSON: MemoryRule = { id: 'refleksiv', title: 'Mi, ti, si, ci eller vi?', lines: [['mi, ti', 'jeg, du'], ['ci, vi', 'vi, I'], ['si', 'alle andre: han, hun, de']], note: 'Verbets endelse viser det også: -o er mi, -i er ti, -mo er ci, -te er vi.' }
const REFL_IN_PRON = ['r1', 'r2', 'r3', 'r4', 'r5', 'r7', 'r13', 'r14']

const TENSE: Record<string, MemoryRule> = {
  presente: { id: 'presente', title: 'Endelser i presente', lines: [['-o, -i', 'jeg, du: ens for alle'], ['-a / -e', 'han, hun: -are får -a, resten -e'], ['-iamo', 'vi: ens for alle'], ['-ano / -ono', 'de: -are får -ano, resten -ono']], note: 'I beholder grundformens vokal: -ate, -ete, -ite.' },
  passato: { id: 'passato', title: 'Essere eller avere?', lines: [['essere', 'gå, komme, rejse, være, blive og alle refleksive verber'], ['avere', 'alt andet i øvelserne her'], ['-o -a -i -e', 'kun med essere: endelsen følger personen']] },
  imperfetto: { id: 'imperfetto', title: 'Sådan laver du imperfetto', lines: [['1', 'tag grundformen, og fjern -re'], ['2', 'sæt på: -vo, -vi, -va, -vamo, -vate, -vano']], note: 'Det samme for -are, -ere og -ire.' },
  futuro: { id: 'futuro', title: 'Endelser i futuro', lines: [['-ò -ai -à', 'jeg, du, han og hun'], ['-emo -ete -anno', 'vi, I, de']], note: 'Endelserne er ens for alle verber. Foran dem står altid et r.' },
  condizionale: { id: 'condizionale', title: 'Sådan laver du condizionale', lines: [['først', 'tag futuro uden endelse'], ['-ei -esti -ebbe', 'jeg, du, han og hun'], ['-emmo -este -ebbero', 'vi, I, de']], note: 'Pas på vi: futuro har ét m, condizionale har to.' },
}

const byUse = new Map(PREP.flatMap((r) => r.uses.split(' ').filter(Boolean).map((id) => [PREP_USE_BY_ID.get(id)!, r] as const)))
const byPron = new Map<string, MemoryRule>(PRON.flatMap((r) => r.ids.split(' ').map((id) => [id, r] as const)))

/** Er hele presente dannet helt efter reglen? Verber som andare og capire får ingen regel. */
const REGULAR = new Set(VERBS.filter((v) => {
  const end = { are: 'o i a iamo ate ano', ere: 'o i e iamo ete ono', ire: 'o i e iamo ite ono' }[v.inf.slice(-3)]
  return end && end.split(' ').map((e) => v.inf.slice(0, -3) + e).join(' ') === v.presente.trim().split(/\s+/).join(' ')
}).map((v) => v.inf))
const ODD_IMPERFETTO = ['essere', 'fare', 'dire', 'bere']

/** Huskereglen til en øvelse (mangler den foran grundform, er det verbet, der bestemmer, og så vises brugerens egen regel, `VERB_RULE`). Undefined, når der ikke er en, der gør det nemmere. */
export function memoryRule(item: Item): MemoryRule | undefined {
  const id = item.id.slice(item.id.indexOf(':') + 1)
  if (item.area === 'preposizioni') {
    if (PREP_OWN[id]) return PREP.find((r) => r.id === PREP_OWN[id])
    const rule = byUse.get(PREP_USE_BY_ID.get(id)!)
    return rule?.except?.split(' ').includes(id) ? undefined : rule
  }
  if (item.area === 'pronomi') return id === 'r6' ? TENSE.passato : REFL_IN_PRON.includes(id) ? REFL_PERSON : byPron.get(id)
  if (item.area === 'riflessivi') return item.sub === 'passato' ? TENSE.passato : REFL_PERSON
  if (item.kind === 'gap') return undefined
  if (item.sub === 'presente' && !REGULAR.has(item.verb)) return undefined
  if (item.sub === 'imperfetto' && ODD_IMPERFETTO.includes(item.verb)) return undefined
  return TENSE[item.sub]
}

/** Har øvelsen en huskeregel? Ellers vises knappen slet ikke. */
export const hasRule = (item: Item): boolean => (item.area === 'preposizioni' && beforeInfinitive(item)) || memoryRule(item) !== undefined

/** Alle regler i et område, til hjælpesiden. */
export const RULES_BY_AREA: Record<'verbi' | 'riflessivi' | 'pronomi' | 'preposizioni', MemoryRule[]> = {
  verbi: Object.values(TENSE), riflessivi: [REFL_PERSON], pronomi: PRON, preposizioni: PREP,
}
