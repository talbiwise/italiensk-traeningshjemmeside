import { turnNumbers } from '../data/dialogues'
import { GRAMMAR_ITEMS, type SrArea, type SrItem } from './data'
import { glossary } from './lexicon'
import { SR_LISTENING, SR_LISTENING_ITEMS } from './listening'
import { SR_CHAPTERS } from './stories'
import { SR_TALKS } from './talks'
import { SR_UNITS } from './units'

/** Ét hul fra hvert svar i samtalerne, når samtalen er spillet. */
const talks: SrItem[] = SR_TALKS.flatMap((d) => d.turns.map((t, i): SrItem => ({
  id: `sr:dl:${d.id}:${turnNumbers(d.turns)[i]}`, area: 'razgovori', sub: d.id, level: d.level, da: `«${t.them}» ${t.cue}`, task: t.task, answers: t.answers, display: t.answers[0], explain: t.explain,
  tip: `Det, der mangler, betyder «${glossary(t.answers[0]).map(([, da]) => da.replace(/ \(.*\)/, '')).join(' ')}».`,
})))

/** Nøgleordene fra et læst kapitel i nye sætninger. */
const words: SrItem[] = SR_CHAPTERS.flatMap((c) => c.exercises.map((e, i): SrItem => ({
  id: `sr:lw:${c.id}:${i}`, area: 'citanje', sub: c.id, level: c.level, da: e.da, task: e.task, answers: e.answers, display: e.answers[0], explain: e.explain!,
  tip: `Ordet betyder «${c.keys[i].da}» i grundform. Se, om det skal bøjes i sætningen.`,
})))

export const SR_ITEMS: SrItem[] = [...GRAMMAR_ITEMS, ...SR_UNITS.flatMap((u) => u.items), ...SR_LISTENING_ITEMS, ...talks, ...words]
export const SR_ITEM_BY_ID = new Map(SR_ITEMS.map((i) => [i.id, i]))

/** Områderne i den rækkefølge, de står på forsiden. `subs` er lektionerne i området. */
const area = (id: SrArea, label: string, sub: string, subs: Record<string, string> = {}) =>
  ({ id, label, sub, subs: { ...subs, ...Object.fromEntries(SR_UNITS.filter((u) => u.area === id).map((u) => [u.id, u.title])) } as Record<string, string> })

export const SR_AREAS = [
  area('slova', 'Bogstaver og lyde', 'De 30 bogstaver, kyrillisk og latinsk', { kendte: 'Dem, du kender', snyder: 'Dem, der snyder', nye: 'De nye', lyde: 'Lydene č, ć, š, ž …' }),
  area('reci', 'Ord', 'Ordforråd i temaer', { pozdravi: 'Hilsner og høflighed', brojevi: 'Tal', rod: 'Hankøn, hunkøn og intetkøn', pitanja: 'Spørgeord' }),
  area('biti', 'At være', 'sam, si, je, smo, ste, su', { sam: 'Jeg er, du er …', nisam: 'Jeg er ikke …', pitanja: 'Spørgsmål og korte svar' }),
  area('glagoli', 'Verber', 'Bøjning, tider og brug'),
  area('padezi', 'Kasus', 'Endelserne, og hvornår de bruges'),
  area('recenice', 'Sætninger', 'Pronominer, ordstilling og forbindelser'),
  area('slusanje', 'Lytning', 'Hør en sætning, og skriv den', Object.fromEntries(SR_LISTENING.map((g) => [g.id, g.title]))),
  area('razgovori', 'Samtaler', 'Café, indkøb, vejen, hotel, familie og aftaler'),
  area('citanje', 'Læsning', 'Historier om Ida og Marko'),
]
