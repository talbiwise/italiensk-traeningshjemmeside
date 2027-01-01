import { GRAMMAR_ITEMS, type SrArea, type SrItem } from './data'
import { glossary } from './lexicon'
import { SR_CHAPTERS } from './stories'
import { SR_TALKS } from './talks'

/** Ét hul fra hvert svar i samtalerne, når samtalen er spillet. */
const talks: SrItem[] = SR_TALKS.flatMap((d) => d.turns.map((t, i): SrItem => ({
  id: `sr:dl:${d.id}:${i}`, area: 'razgovori', sub: d.id, level: d.level, da: `«${t.them}» ${t.cue}`, task: t.task, answers: t.answers, display: t.answers[0], explain: t.explain,
  tip: `Det, der mangler, betyder «${glossary(t.answers[0]).map(([, da]) => da.replace(/ \(.*\)/, '')).join(' ')}».`,
})))

/** Nøgleordene fra et læst kapitel i nye sætninger. */
const words: SrItem[] = SR_CHAPTERS.flatMap((c) => c.exercises.map((e, i): SrItem => ({
  id: `sr:lw:${c.id}:${i}`, area: 'citanje', sub: c.id, level: 'A0', da: e.da, task: e.task, answers: e.answers, display: e.answers[0], explain: e.explain!,
  tip: `Ordet betyder «${c.keys[i].da}» i grundform. Se, om det skal bøjes i sætningen.`,
})))

export const SR_ITEMS: SrItem[] = [...GRAMMAR_ITEMS, ...talks, ...words]
export const SR_ITEM_BY_ID = new Map(SR_ITEMS.map((i) => [i.id, i]))

export const SR_AREAS: { id: SrArea; label: string; sub: string; subs: Record<string, string> }[] = [
  { id: 'slova', label: 'Bogstaver og lyde', sub: 'De 30 bogstaver, kyrillisk og latinsk', subs: { kendte: 'Dem, du kender', snyder: 'Dem, der snyder', nye: 'De nye', lyde: 'Lydene č, ć, š, ž …' } },
  { id: 'reci', label: 'De første ord', sub: 'Hilsner, tal, køn og spørgeord', subs: { pozdravi: 'Hilsner og høflighed', brojevi: 'Tal', rod: 'Hankøn, hunkøn og intetkøn', pitanja: 'Spørgeord' } },
  { id: 'biti', label: 'At være', sub: 'sam, si, je, smo, ste, su', subs: { sam: 'Jeg er, du er …', nisam: 'Jeg er ikke …', pitanja: 'Spørgsmål og korte svar' } },
  { id: 'razgovori', label: 'Samtaler', sub: 'Café, indkøb, vejen, hotel, familie og aftaler', subs: {} },
  { id: 'citanje', label: 'Læsning', sub: 'Små historier om Ida og Marko', subs: {} },
]
