import type { CefrLevel } from '../../lib/levels'
import type { Chapter, Story } from '../stories'

// Historier i kort skriveform. Hvert afsnit står på to linjer: italiensk og derefter dansk med > foran.
// Ordforklaringer: `form=dansk>grundform`, adskilt af ; . Uden > står ordet allerede i grundform eller bøjes ikke.
// Øvelser: dansk | sætning med ___ | svar / svar | forklaring | person og seks bøjede former (kun verber, fx `2: dico, dici, …`).

interface Source extends Omit<Chapter, 'paragraphs' | 'translations' | 'keys' | 'glosses' | 'questions' | 'exercises'> {
  text: string
  /** nøgleord = dansk = form, form */
  keys: string
  glosses: string
  /** spørgsmål | svar */
  questions: string
  exercises: string
}

/** Grundformer til ordene i disse historier: `form=dansk` → grundform. */
export const NOVELLA_LEMMAS = new Map<string, string>()
/** Ord, der allerede står i grundform eller ikke bøjes. */
export const NOVELLA_BASE: string[] = []

const lines = (s: string) => s.trim().split('\n').map((l) => l.trim()).filter(Boolean)

function chapter(c: Source): Chapter {
  const text = lines(c.text)
  const glosses: Record<string, string> = {}
  for (const g of c.glosses.trim().split(/\s*;\s*/).filter(Boolean)) {
    const [pair, lemma] = g.split('>')
    const [form, da] = pair.split('=').map((x) => x.trim())
    if (!da) throw new Error(`${c.id}: mangler dansk: ${g}`)
    glosses[form.toLowerCase()] = da
    if (lemma) NOVELLA_LEMMAS.set(`${form.toLowerCase()}=${da.toLowerCase()}`, lemma.trim())
    else NOVELLA_BASE.push(form.toLowerCase())
  }
  return {
    ...c,
    paragraphs: text.filter((l) => !l.startsWith('>')),
    translations: text.filter((l) => l.startsWith('>')).map((l) => l.slice(1).trim()),
    keys: lines(c.keys).map((l) => {
      const [lemma, da, forms] = l.split('=').map((x) => x.trim())
      return { lemma, da, forms: forms.split(/\s*,\s*/) }
    }),
    glosses,
    questions: lines(c.questions).map((l) => { const [q, a] = l.split('|').map((x) => x.trim()); return { q, a } }),
    exercises: lines(c.exercises).map((l) => {
      const [da, task, answers, explain, conj] = l.split('|').map((x) => x.trim())
      const v = conj && /^(?:(\d): )?(.+)$/.exec(conj)
      return {
        da, task, answers: answers.split(' / '), ...(explain && { explain }),
        ...(v && { conj: { tense: 'presente' as const, ...(v[1] && { person: Number(v[1]) }), forms: v[2] } }),
      }
    }),
  }
}

export const novella = (s: Omit<Story, 'chapters' | 'level'> & { level: CefrLevel; chapters: Source[] }): Story => ({ ...s, chapters: s.chapters.map(chapter) })
