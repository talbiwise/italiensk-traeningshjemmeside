import { VERBS, type VerbData } from '../data/verbs'
import { PRONOUNS, PRONOUN_SUBS, type GapData } from '../data/pronouns'
import { HEAVY_PREPOSITIONS } from '../data/heavyPrepositions'
import { PREPOSITIONS, PREP_SUBS } from '../data/prepositions'
import { SENTENCES } from '../data/sentences'
import { buildReflexiveItems, REFLEXIVE_SUBS } from '../data/reflexives'
import { CHAPTERS, chapterLevel, type Conjugation } from '../data/stories'
import { DIALOGUES, turnNumbers } from '../data/dialogues'
import { TOPICS } from '../data/grammar'
import { THEMES } from '../data/words'
import { LISTENING } from '../data/listening'
import type { Exercise } from '../data/grammar/types'

export type Area = 'verbi' | 'riflessivi' | 'pronomi' | 'preposizioni' | 'grammatica' | 'lessico' | 'ascolto' | 'dialoghi' | 'letture'
export type Tense = 'presente' | 'passato' | 'imperfetto' | 'futuro' | 'condizionale'

export const AREAS: { id: Area; label: string; subs: Record<string, string> }[] = [
  {
    id: 'verbi',
    label: 'Verber',
    subs: {
      presente: 'Presente',
      passato: 'Passato prossimo',
      imperfetto: 'Imperfetto',
      futuro: 'Futuro',
      condizionale: 'Condizionale',
    },
  },
  { id: 'riflessivi', label: 'Refleksive verber', subs: REFLEXIVE_SUBS },
  { id: 'pronomi', label: 'Pronominer', subs: PRONOUN_SUBS },
  { id: 'preposizioni', label: 'Præpositioner', subs: PREP_SUBS },
  { id: 'grammatica', label: 'Grammatik', subs: Object.fromEntries(TOPICS.map((t) => [t.id, t.title])) },
  { id: 'lessico', label: 'Ordforråd', subs: Object.fromEntries(THEMES.map((t) => [t.id, t.title])) },
  { id: 'ascolto', label: 'Lytning', subs: Object.fromEntries(LISTENING.map((g) => [g.id, g.title])) },
  { id: 'dialoghi', label: 'Samtaler', subs: Object.fromEntries(DIALOGUES.map((d) => [d.id, d.title])) },
  {
    id: 'letture',
    label: 'Læsning',
    subs: Object.fromEntries(CHAPTERS.map((c) => [c.id, `${chapterLevel(c)} · ${c.index + 1}. ${c.title}`])),
  },
]

export const PERSONS = ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro']
export const REFLEXIVE = ['mi', 'ti', 'si', 'ci', 'vi', 'si']
export const AUX_FORMS = {
  avere: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'],
  essere: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'],
}

interface BaseItem {
  id: string
  area: Area
  sub: string
  answers: string[]
  display: string
  explain: string
}

export interface VerbItem extends BaseItem {
  kind: 'verb'
  verb: string
  verbDa: string
  person: string
  /** 0 = io … 5 = loro. */
  p: number
  tenseLabel: string
}

export interface GapItem extends BaseItem {
  kind: 'gap'
  /** Fx tiden, vist som mærke over opgaven. */
  badge?: string
  source?: string
  da: string
  task: string
  /** Forklaring til en bestemt forkert præposition. */
  wrong?: Record<string, string>
  /** Verbets bøjning (læseøvelser). */
  conj?: Conjugation
  /** Ordene i sætningen med dansk, når øvelsen selv har dem med (samtaler). */
  words?: [string, string][]
}

export interface SentenceItem extends BaseItem {
  kind: 'sentence'
  verb: string
  verbDa: string
  tenseLabel: string
  /** 0 = io … 5 = loro. */
  p: number
  da: string
  task: string
  full: string
}

export type Item = VerbItem | GapItem | SentenceItem

function split(forms: string, inf: string, tense: string): string[] {
  const list = forms.trim().split(/\s+/)
  if (list.length !== 6) throw new Error(`${inf} ${tense}: forventede 6 former, fik ${list.length}`)
  return list
}

/** Passato prossimo-former for én person: alle accepterede svar og den viste form. */
export function passatoForms(v: VerbData, p: number, g?: 'm' | 'f'): { answers: string[]; display: string } {
  const aux = AUX_FORMS[v.aux][p]
  const pre = v.reflexive ? REFLEXIVE[p] + ' ' : ''
  const parts = [v.participio, ...(v.participioAlt ? [v.participioAlt] : [])]
  const answers: string[] = []
  let display = ''
  for (const pp of parts) {
    let endings: string[]
    let shown: string
    if (v.aux === 'essere') {
      const stem = pp.slice(0, -1)
      const [m, f] = p < 3 ? ['o', 'a'] : ['i', 'e']
      endings = g === 'm' ? [stem + m] : g === 'f' ? [stem + f] : [stem + m, stem + f]
      shown = g === 'm' ? stem + m : g === 'f' ? stem + f : `${stem}${m}/${f}`
    } else {
      endings = [pp]
      shown = pp
    }
    for (const e of endings) answers.push(`${pre}${aux} ${e}`)
    if (!display) display = `${pre}${aux} ${shown}`
  }
  return { answers, display }
}

export const TENSE_LABEL = AREAS[0].subs
export const TENSES: Tense[] = ['presente', 'passato', 'imperfetto', 'futuro', 'condizionale']

/** Svar, vist form og forklaring for ét verbum, én tid og én person. */
function verbForm(v: VerbData, tense: Tense, p: number, g?: 'm' | 'f') {
  if (tense === 'passato') {
    const auxRule =
      v.aux === 'essere'
        ? `${v.inf} tager essere, så participiet bøjes efter subjektet (-o/-a/-i/-e).`
        : `${v.inf} tager avere, så participiet bøjes ikke: ${v.participio}.`
    return { ...passatoForms(v, p, g), explain: [auxRule, v.note].filter(Boolean).join(' ') }
  }
  const forms = split(v[tense], v.inf, tense)
  const withPron = v.reflexive ? forms.map((f, i) => `${REFLEXIVE[i]} ${f}`) : forms
  return {
    answers: [withPron[p]],
    display: withPron[p],
    explain: `${v.inf}, ${TENSE_LABEL[tense].toLowerCase()}: ${withPron.join(', ')}`,
  }
}

/** Bøjningsskema-øvelser: kun til opvarmning, indgår ikke i status. */
function formItems(): VerbItem[] {
  const items: VerbItem[] = []
  for (const tense of TENSES) {
    for (const v of VERBS) {
      for (let p = 0; p < 6; p++) {
        items.push({
          kind: 'verb', id: `v:${v.inf}:${tense}:${p}`, area: 'verbi', sub: tense,
          verb: v.inf, verbDa: v.da, person: PERSONS[p], p, tenseLabel: TENSE_LABEL[tense],
          ...verbForm(v, tense, p),
        })
      }
    }
  }
  return items
}

/** Verber i hele sætninger: hovedtræningen. Rækkefølge: tid for tid, verbum for verbum. */
function sentenceItems(): SentenceItem[] {
  const items: SentenceItem[] = []
  for (const tense of TENSES) {
    for (const v of VERBS) {
      const list = SENTENCES[v.inf]?.[tense] ?? []
      list.forEach(([p, it, da, g], i) => {
        const f = verbForm(v, tense, p, g)
        items.push({
          kind: 'sentence', id: `vs:${v.inf}:${tense}:${i}`, area: 'verbi', sub: tense,
          verb: v.inf, verbDa: v.da, tenseLabel: TENSE_LABEL[tense], p,
          da, task: it, full: it.replace('___', f.display), ...f,
        })
      })
    }
  }
  return items
}

function gapItems(list: GapData[], area: Area, prefix: string): GapItem[] {
  return list.map((g) => ({
    kind: 'gap', id: `${prefix}:${g.id}`, area, sub: g.sub,
    source: g.source, da: g.da, task: g.task,
    answers: g.answers, display: g.answers[0], explain: g.explain, wrong: g.wrong,
  }))
}

/** Sætningen uden tegn, til sammenligning i lytteøvelserne. */
export const withoutMarks = (s: string) => s.replace(/[.,!?;:«»"–…]/g, ' ').replace(/\s+/g, ' ').trim()

const SMALL = 'zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove'.split(' ')
const TENS = 'venti trenta quaranta cinquanta sessanta settanta ottanta novanta'.split(' ')
const DIGITS = new Map([
  ...SMALL.map((w, i): [string, number] => [w, i]),
  ...TENS.flatMap((t, i) => SMALL.slice(0, 10).map((w, n): [string, number] => [n === 0 ? t : (n === 1 || n === 8 ? t.slice(0, -1) : t) + (n === 3 ? 'tré' : w), (i + 2) * 10 + n])),
])

/** Samme sætning med cifre: «alle sette» kan også skrives «alle 7». Uno og sei kan betyde andet og tages kun med efter le og alle. */
export const withDigits = (s: string) => s.replace(/\p{L}+/gu, (w, at: number) => {
  const n = DIGITS.get(w.toLowerCase())
  return n === undefined || ((n === 1 || n === 6) && !/(?:^| )(?:le|alle|dalle) $/i.test(s.slice(0, at))) ? w : String(n)
})

/** Øvelserne i en lektion: `gr:<emne>:<nr>` og `ls:<tema>:<nr>`. */
const lessonItems = (area: Area, prefix: string, list: { id: string; title: string; exercises: (Exercise & { id?: string })[] }[]): GapItem[] =>
  list.flatMap((t) => t.exercises.map((e, i): GapItem => ({
    kind: 'gap', id: `${prefix}:${e.id ?? `${t.id}:${i}`}`, area, sub: t.id, badge: t.title,
    da: e.da, task: e.task, answers: e.answers, display: e.answers[0], explain: e.explain,
  })))

export const FORM_ITEMS: VerbItem[] = formItems()

export const ITEMS: Item[] = [
  ...sentenceItems(),
  ...gapItems(PRONOUNS, 'pronomi', 'pr'),
  ...gapItems([...PREPOSITIONS, ...HEAVY_PREPOSITIONS], 'preposizioni', 'pp'),
  ...buildReflexiveItems().map((r): GapItem => ({
    kind: 'gap', id: `rf:${r.id}`, area: 'riflessivi', sub: r.sub, badge: r.badge,
    source: r.source, da: r.da, task: r.task, answers: r.answers, display: r.answers[0], explain: r.explain,
  })),
  ...lessonItems('grammatica', 'gr', TOPICS),
  ...lessonItems('lessico', 'ls', THEMES.map((t) => ({ ...t, exercises: t.words }))),
  // Hele sætningen er svaret. Tegn tæller ikke med, for dem kan man ikke høre.
  ...LISTENING.flatMap((g) => g.lines.map((l, i): GapItem => ({
    kind: 'gap', id: `la:${g.id}:${i}`, area: 'ascolto', sub: g.id, badge: g.title,
    da: l.da, task: '___', answers: [...new Set([withoutMarks(l.it), ...l.also, withDigits(withoutMarks(l.it))])], display: l.it.replace(/\.$/, ''), explain: l.explain,
  }))),
  ...DIALOGUES.flatMap((d) => {
    const nr = turnNumbers(d.turns)
    return d.turns.map((t, i): GapItem => ({
      kind: 'gap', id: `dl:${d.id}:${nr[i]}`, area: 'dialoghi', sub: d.id,
      badge: d.title, source: `${t.who ?? d.who}: «${t.them}»`,
      da: t.replyDa, task: t.task, answers: t.answers, display: t.answers[0], explain: t.explain, words: t.help?.words,
    }))
  }),
  ...CHAPTERS.flatMap((c) =>
    c.exercises.map((e, i): GapItem => ({
      kind: 'gap', id: `lw:${c.id}:${i}`, area: 'letture', sub: c.id,
      source: `«${c.story.title}», kapitel ${c.index + 1}`,
      da: e.da, task: e.task, answers: e.answers, display: e.answers[0],
      explain: [c.keys[i] && `${c.keys[i].lemma} = ${c.keys[i].da}.`, e.explain].filter(Boolean).join(' '),
      conj: e.conj,
    })),
  ),
]

export const ITEM_BY_ID = new Map<string, Item>(ITEMS.map((i) => [i.id, i]))

/** Øvelserne i hver del, fx `grammatica:essere`. */
const BY_SUB = new Map<string, Item[]>()
for (const i of ITEMS) {
  const key = `${i.area}:${i.sub}`
  const list = BY_SUB.get(key)
  if (list) list.push(i)
  else BY_SUB.set(key, [i])
}
export const itemsIn = (area: Area, sub: string): Item[] => BY_SUB.get(`${area}:${sub}`) ?? []
