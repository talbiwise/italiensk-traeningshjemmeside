import type { Item } from '../lib/items'
import { beforeInfinitive } from '../lib/prepFeedback'
import { PREP_USE_BY_ID } from './prepUses'
import { VERBS } from './verbs'

// Korte huskeregler, der kan åbnes med ét tryk, før og efter svaret (brugerens ønske 27/12-2026).
// En regel er kun med, hvis den gør det nemmere: højst fire linjer, og den holder for alle de øvelser, den vises ved.
// Findes der ingen god regel, er der ingen knap. Reglen stiller altid flere muligheder op, så den ikke røber svaret.

export interface MemoryRule {
  id: string
  title: string
  /** [det, man skal skrive, hvornår] */
  lines: [string, string][]
  note?: string
}

const PREP: (MemoryRule & { uses: string; except?: string })[] = [
  {
    id: 'sted', title: 'Til og i: a, in, da eller per?',
    lines: [['a', 'by eller lille ø'], ['in', 'land, landsdel eller stor ø'], ['da', 'person: til eller hos'], ['per', 'målet, når man rejser af sted (partire, tog, fly)']],
    uses: 'a1 in1 da2 p2',
  },
  { id: 'paa', title: 'På eller i en ting: su eller in?', lines: [['su', 'oven på eller på en flade'], ['in', 'inde i']], note: 'Tænk på, hvor tingen er, ikke på det danske ord.', uses: 'su1 in6' },
  { id: 'fra', title: 'Fra: di eller da?', lines: [['di', 'essere + by: der er man født eller hører til'], ['da', 'alt andet «fra»']], uses: 'di2 da1 da30', except: 'da39' },
  { id: 'varighed', title: 'I, om eller på to år: da, per, tra eller in?', lines: [['da', 'er i gang endnu (også «siden»)'], ['per', 'hele varigheden, fra start til slut'], ['tra', 'sker først senere («om»)'], ['in', 'så lang tid tager det at blive færdig («på»)']], uses: 'da3 p3 t1 in32' },
  { id: 'periode', title: 'Fra … til eller mellem: da eller tra?', lines: [['da … a', 'hele tiden, fra start til slut'], ['tra … e', 'engang imellem de to']], note: 'Nævnes kun starten («fra»), er det også da.', uses: 'da22 t4', except: '' },
  { id: 'hvornaar', title: 'Hvornår: a eller in?', lines: [['a', 'klokkeslæt. Er det et tal, skal artiklen med: alle'], ['in', 'årstal, århundrede, årstid og måned']], note: 'Årstal og århundrede har artikel: nel.', uses: 'a4 in8 in15' },
  { id: 'til-nogen', title: 'Personer: a, da eller per?', lines: [['a', 'den, man giver, sender, skriver, spørger eller svarer (dativ). Også den, der kan lide noget'], ['da', 'den, man får noget af eller fra'], ['per', 'noget er til personen (è per Anna) eller for personens skyld']], note: 'Kig på verbet: Hvem giver, og hvem får?', uses: 'a5 p1 da37' },
  { id: 'om', title: 'Di eller su?', lines: [['di', 'tale om og synes om (parlare, pensare)'], ['su', 'bog, film og artikel om noget. Også på internettet og i avisen']], uses: 'di5 su3 su2' },
  { id: 'mellem', title: 'Mellem eller fra … til: tra eller da?', lines: [['tra … e', 'mellem to steder eller ting. Italiensk «fra» betyder det samme'], ['tra', 'blandt flere, og indbyrdes'], ['da … a', 'fra det ene sted til det andet']], note: 'Har det ene ord artikel, har det andet det normalt også: tra il bagno e la cucina.', uses: 't3 t5 t7', except: '' },
  {
    id: 'ting', title: 'Kop, kjole, pizza: di, da, a eller con?',
    lines: [['di', 'ejeren, indholdet, materialet eller en del af noget'], ['da', 'det, tingen bruges til'], ['a', 'smag, sauce og mønster (ternet, blomstret)'], ['con', 'en del eller noget ekstra: lommer, altan, tilbehør']],
    uses: 'di1 di3 di12 da6 a11 a44 c2',
  },
  { id: 'end', title: 'Større end, størst: di eller tra?', lines: [['di', '«end», og stedet efter «den største»'], ['tra', '«blandt»: når man vælger ud af flere']], uses: 'di11 di42' },
  { id: 'med', title: 'Med eller på grund af: con eller per?', lines: [['con', 'sammen med nogen, redskabet, man bruger, og måden'], ['per', 'årsagen, og det, man takker eller undskylder for']], uses: 'c1 c3 c12 p4', except: 'c16' },
  { id: 'gennem', title: 'Gennem, i eller hen til: per, in eller a?', lines: [['per', 'igennem eller rundt i'], ['in', 'inde i'], ['a', 'hen til']], uses: 'p5' },
  { id: 'af', title: 'Af: da eller di?', lines: [['da', 'den, der gør det: skrevet af, bygget af'], ['di', 'ejeren eller materialet']], uses: 'da18' },
  { id: 'alder', title: 'Alder: a, di, da eller su?', lines: [['a', 'så gammel var man, da noget skete'], ['di', 'beskriver personen: en kvinde på 30 år'], ['da', '«som»: som ung, som voksen'], ['su', '«omkring» en alder']], uses: 'a24 di45 da17 su13', except: 'su26' },
  { id: 'niente', title: 'Niente, qualcosa, molto: da eller di?', lines: [['da', '+ verbum: qualcosa da mangiare (noget at spise)'], ['di', '+ tillægsord: qualcosa di buono (noget godt)']], note: 'Da + verbum også efter poco, tanto, nulla og en ting: una casa da vendere.', uses: 'da7' },
  { id: 'for-at', title: 'Kan du sige «for at»?', lines: [['per', 'ja: formålet, og efter troppo (for meget til at)'], ['a', 'går også efter bevægelse: andare, venire, uscire']], note: 'Hvis nej, er det verbet foran, der bestemmer: a, di eller intet.', uses: 'p6' },
  { id: 'tillaegsord', title: 'Efter tillægsord og avere + ord', lines: [['di', 'de fleste: felice di, ho paura di, ho bisogno di'], ['a', 'nogle få: pronto a (klar til), abituato a (vant til)'], ['da', 'let eller svær at: facile da, difficile da']], uses: '' },
  { id: 'tunge-med', title: 'Skal der a, di eller da med?', lines: [['a', 'foran, tæt på og rundt om'], ['da', 'langt fra'], ['di', 'før'], ['ingen', 'efter']], note: 'Det lille ord smelter sammen med artiklen: a + il = al.', uses: 'h8', except: '' },
  { id: 'transport', title: 'Med bil, tog og cykel: in eller con?', lines: [['in', 'i almindelighed, uden artikel: in autobus (med bus)'], ['con', '+ artikel, når der står hvilken: con l’autobus delle dieci (med bussen klokken ti)']], note: 'Kig efter ord som mio, di Paolo eller et klokkeslæt. De siger, hvilken det er.', uses: 'in4 c5' },
  { id: 'ekstra-di', title: 'Skal der et ekstra di med?', lines: [['di', 'foran me, te, lui, noi …'], ['intet di', 'foran et navneord eller et navn']], note: 'Gælder senza, sopra, sotto, dietro, contro, dopo og su.', uses: 'h2', except: '' },
]
// Øvelser, der får en regel, selv om resten af deres brug ikke har den.
const PREP_OWN: Record<string, string> = { da39: 'periode', h3: 'ekstra-di', h4: 'ekstra-di', h6: 'ekstra-di', h24: 'tunge-med', di25: 'tillaegsord', di26: 'tillaegsord', di43: 'tillaegsord' }

const AKK: MemoryRule = {
  id: 'kasus', title: 'Lo, la, li, le eller gli, le?',
  lines: [['lo la li le', 'akkusativ: verbet har intet foran personen (chiamo Giulia)'], ['gli, le', 'dativ: verbet har a foran personen (telefono a Giulia). Gli er ham og dem, le er hende'], ['mi ti ci vi', 'ens i begge']],
}

const PRON: (MemoryRule & { ids: string })[] = [
  { ...AKK, ids: 'd1 d2 d3 d4 d5 d6 d7 d8 d9 d10 d14 d15 d16 d17 d19 d20 d21 i1 i2 i3 i4 i5 i8 i9 i10 i13 i15 i17 i19 f1 f2 f3 f5 f6 f7 f8 f9 f11 m1 m2 m3 m4 m10 m16 l10' },
  { id: 'participium', title: 'Hvilken endelse får participiet?', lines: [['-o, -a', 'én ting: hankøn, hunkøn'], ['-i, -e', 'flere ting: hankøn, hunkøn']], note: 'Se på tingen, ikke på den, der gør det. L’ kan være begge køn.', ids: 'd12 d13' },
  { id: 'piacere', title: 'Piace eller piacciono?', lines: [['piace', 'man kan lide én ting eller at gøre noget'], ['piacciono', 'man kan lide flere ting'], ['personen', 'dativ: mi, ti, gli (ham, dem), le (hende), ci, vi']], ids: 'i6 i7 i20 i21 i22 i23 i24 i25 i26 i27 i33' },
  { id: 'refleksiv', title: 'Mi, ti, si, ci eller vi?', lines: [['-o', 'mi'], ['-i', 'ti'], ['-mo', 'ci'], ['-te', 'vi']], note: 'Se på verbets endelse. Alle andre har si.', ids: 'r1 r2 r3 r4 r5 r7 r13 r14' },
  { id: 'to', title: 'To pronominer sammen', lines: [['me te ce ve se', 'personen først, og i bliver til e'], ['glie-', 'både gli og le, i ét ord med det næste'], ['til sidst', 'tingen: lo, la, li, le eller ne']], ids: 'c1 c2 c3 c4 c5 c6 c7 c8 c9 c10 c11 c12 c13 c14 c15 c16 r8 r9 r10 r11 f4 f10 m17 m18 l9 n13' },
  { id: 'ne-ci', title: 'Ne, ci eller lo?', lines: [['ne', 'di + noget, eller et antal'], ['ci', 'a eller in + noget, eller et sted'], ['lo la li le', 'en bestemt ting uden præposition']], ids: 'n1 n2 n3 n4 n5 n6 n7 n8 n10 n11 ci1 ci2 ci3 ci4 ci5 ci6 ci7 ci9' },
  { id: 'me-io', title: 'Io eller me, tu eller te?', lines: [['io, tu', 'den, der gør noget, eller «det er mig»'], ['me, te', 'alt andet: efter præposition og come, og når der er tryk på'], ['de andre', 'lui, lei, noi, voi og loro er ens']], ids: 'b1 b2 b3 b4 b5 b6 b7 b8 b9 b10 b11 b12 b13 b14 b15 b17 b18' },
  { id: 'kort-bydeform', title: 'Da’, di’ og fa’ + pronomen', lines: [['mm, ll', 'pronomenets første bogstav fordobles'], ['gli', 'fordobles aldrig']], ids: 'm5 m6 m7 m8 m9' },
  { id: 'hoeflig', title: 'De, Dem og Deres', lines: [['én person', 'samme ord som om «hun»: lei, la (akkusativ), le (dativ), si'], ['flere', 'samme ord som «I»: voi, vi']], ids: 'l1 l2 l3 l4 l5 l6 l7 l8 l11' },
  { id: 'cela-sela', title: 'Farcela eller cavarsela?', lines: [['-cela', 'altid ce la'], ['-sela', 'følger personen: me la, te la, se la']], ids: 'e1 e2 e3 e4 e5 e7' },
  { id: 'min', title: 'Il mio, la mia eller bare mio?', lines: [['il, la, i, le', 'følger tingen, ikke ejeren'], ['ingen artikel', 'ét familiemedlem: far, mor, bror'], ['med artikel', 'loro, og familie med tillægsord eller kælenavn']], ids: 'po1 po2 po3 po4 po5 po6 po7 po8 po9 po10 po11 po12 po13 po14 po15 po16 po17 po27 po28' },
  { id: 'min-uden', title: 'Mio uden artikel', lines: [['efter ordet', 'ingen artikel, når mio står efter navneordet'], ['efter essere', 'normalt ingen artikel, når man bare siger, hvem ejeren er'], ['endelsen', 'følger tingen: -o, -a, -i, -e']], ids: 'po18 po19 po20 po26' },
  { id: 'krop', title: 'Artikel eller min?', lines: [['kun artikel', 'når mi, ti, gli … allerede viser, hvis det er'], ['il mio, la mia', 'ellers']], ids: 'po22 po23' },
  { id: 'piaciuto', title: 'Piacere i passato prossimo', lines: [['è', 'én ting'], ['sono', 'flere ting'], ['-o -a -i -e', 'følger det, man kan lide, ikke personen']], ids: 'i30 i31 i32' },
  { id: 'mi-piaci', title: 'Hvem kan lide hvem?', lines: [['mi, ti', 'den, der kan lide (dativ)'], ['verbet', 'følger den, man kan lide: -o er jeg, -i er du']], ids: 'i28 i29' },
  { id: 'omvendt', title: 'Gøre ondt, mangle og have brug for', lines: [['personen', 'dativ: mi, ti, gli (ham, dem), le (hende), ci, vi'], ['tingen', 'bestemmer verbet: én fa, manca, serve, flere fanno, mancano, servono']], ids: 'i11 i12 i14 i18' },
  { id: 'nej-du', title: 'Nej til «du»: gør det ikke!', lines: [['non', '+ grundform, ikke bydeform'], ['bagpå', 'pronomenet, uden grundformens sidste -e'], ['eller foran', 'lige før grundformen']], ids: 'm11 m12' },
  { id: 'ecco', title: 'Ecco + akkusativ', lines: [['mi ti ci vi', 'jeg, du, vi, I'], ['lo, la', 'én: hankøn, hunkøn'], ['li, le', 'flere: hankøn eller blandet, kun hunkøn']], ids: 'm13 m14 m15' },
  { id: 'der-er', title: 'Der er', lines: [['c’è', 'én person eller ting'], ['ci sono', 'flere']], ids: 'ci8 ci14' },
  { id: 'taenke', title: 'Tænke på: ci eller a lui?', lines: [['ci', 'en ting eller et sted'], ['a lui, a lei', 'en person']], ids: 'ci12' },
]

const REFL_PERSON: MemoryRule = { id: 'refl-person', title: 'Mi, ti, si, ci eller vi?', lines: [['mi, ti', 'jeg, du'], ['ci, vi', 'vi, I'], ['si', 'alle andre: han, hun, de']], note: 'Pronomenet står lige foran verbet, og de to passer til samme person.' }
const REFL: Record<string, MemoryRule> = {
  presente: REFL_PERSON,
  altri: REFL_PERSON,
  passato: { id: 'refl-passato', title: 'Refleksivt verbum i passato prossimo', lines: [['mi ti si ci vi si', 'pronomenet først'], ['essere', 'altid, aldrig avere'], ['-o -a -i -e', 'følger personen: mand, kvinde, flere, kun kvinder']] },
  infinito: { id: 'refl-modal', title: 'Hvor står pronomenet?', lines: [['foran', 'devo, voglio eller posso'], ['bagpå', 'grundformen, uden dens sidste -e']], note: 'Vælg selv, men kun ét af stederne.' },
  reciproci: { id: 'hinanden', title: 'Hinanden: ci, vi eller si?', lines: [['ci', 'vi'], ['vi', 'I'], ['si', 'de']], note: 'I passato prossimo altid med essere: endelsen er -i, og -e, når alle er kvinder.' },
}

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
  if (item.area === 'pronomi') return id === 'r6' ? REFL.passato : byPron.get(id)
  if (item.area === 'riflessivi') return REFL[item.sub]
  if (item.kind === 'gap') return undefined
  if (item.sub === 'presente' && !REGULAR.has(item.verb)) return undefined
  if (item.sub === 'imperfetto' && ODD_IMPERFETTO.includes(item.verb)) return undefined
  return TENSE[item.sub]
}

/** Har øvelsen en huskeregel? Ellers vises knappen slet ikke. */
export const hasRule = (item: Item): boolean => (item.area === 'preposizioni' && beforeInfinitive(item)) || memoryRule(item) !== undefined

/** Alle regler i et område, til hjælpesiden. */
export const RULES_BY_AREA: Record<'verbi' | 'riflessivi' | 'pronomi' | 'preposizioni', MemoryRule[]> = {
  verbi: Object.values(TENSE), riflessivi: [...new Set(Object.values(REFL))], pronomi: PRON, preposizioni: PREP,
}
