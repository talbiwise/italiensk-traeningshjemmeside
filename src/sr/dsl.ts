import type { Dialogue } from '../data/dialogues'
import type { CefrLevel } from '../lib/levels'
import type { SrArea, SrItem } from './data'
import type { Chapter } from '../data/stories'
import { glossary, glossOf, wordsIn } from './lexicon'

// Samtalerne skrives som tekst, én linje per ting, så mange kan skrives og læses igennem hurtigt:
//
//   # id | titel | dansk titel | den anden | foto | situationen
//   T replik | dansk           den andens replik
//   T #7 replik | dansk        en replik, der er sat ind senere, har sit faste nummer, så status ikke flytter sig
//   C besked                   hvad brugeren skal sige
//   R svar med [hul|andet ord] | dansk
//   A andet helt svar ; endnu et
//   B hvordan svaret er bygget (hjælp før svaret)
//   E forklaring af hullet (efter svaret)
//   Z afsluttende replik | dansk
//   ! godt at vide

export interface SrTalk extends Dialogue {
  level: CefrLevel
  /** Emnet, samtalen hører til på forsiden. */
  topic: string
  /** Billede i lageret (`pool.ts`) eller i de første samtalers egne filer. */
  photo: string
}

const split = (s: string) => s.split(' | ').map((x) => x.trim())

/** «Imam [sobu|jednu sobu].» → opgave med hul, svarene og hele sætningen. */
export function gap(text: string): { task: string; answers: string[]; full: string } {
  const m = text.match(/\[([^\]]+)\]/)
  if (!m) throw new Error(`Mangler hul: ${text}`)
  const answers = m[1].split('|').map((a) => a.trim())
  const first = /(^|[.!?–]\s)$/.test(text.slice(0, m.index)) ? answers[0][0].toUpperCase() + answers[0].slice(1) : answers[0]
  return { task: text.replace(m[0], '___'), answers, full: text.replace(m[0], first) }
}

export function parseTalks(level: CefrLevel, topic: string, source: string): SrTalk[] {
  return source.trim().split(/\n(?=# )/).map((block) => {
    const lines = block.trim().split('\n').map((l) => l.trim()).filter(Boolean)
    const [id, title, da, who, photo, setting] = split(lines[0].slice(2))
    const talk: SrTalk = { id, level, topic, title, da, who, photo, setting, turns: [], end: { them: '', themDa: '' }, tip: '' }
    for (const line of lines.slice(1)) {
      const rest = line.slice(2).trim()
      const turn = talk.turns[talk.turns.length - 1]
      switch (line[0]) {
        case 'T': { const nr = /^#(\d+) /.exec(rest); const [them, themDa] = split(rest.slice(nr?.[0].length ?? 0)); talk.turns.push({ ...(nr && { nr: Number(nr[1]) }), them, themDa, cue: '', reply: '', replyDa: '', task: '', answers: [], explain: '' }); break }
        case 'C': turn.cue = rest; break
        case 'R': {
          const [sr, replyDa] = split(rest.replace(/\[[^\]]*\]/, (m) => m.replace(/\|/g, '¦')))
          const g = gap(sr.replace(/¦/g, '|'))
          Object.assign(turn, { reply: g.full, replyDa, task: g.task, answers: g.answers, help: { get words() { return glossary(g.full) }, build: '' } })
          break
        }
        case 'A': turn.alts = rest.split(';').map((a) => a.trim()); break
        case 'B': turn.help!.build = rest; break
        case 'E': turn.explain = rest; break
        case 'Z': { const [them, themDa] = split(rest); talk.end = { them, themDa }; break }
        case '!': talk.tip = rest; break
        default: throw new Error(`Ukendt linje: ${line}`)
      }
    }
    return talk
  })
}

// Lektionerne skrives på samme måde:
//
//   @ id | område | titel
//   K kort fortalt
//   S trin                       (højst fire)
//   H hoved | hoved …            tabel: hoved og rækker. Mønsteret må ikke selv være svaret i en øvelse
//   R celle | celle …
//   X serbisk | dansk            eksempel
//   L titel | overskrift …       en ekstra liste under tabellen; rækkerne skrives med R
//   M titel | tekst              foldes ud
//   P hjælp før svaret
//   1 dansk | sætning med [svar|andet svar<grundform] | forklaring | egen hjælp
//   = grundform | dansk ord | dansk sætning | sætning med [form] | forklaring
//
// Tallet og grundformen er øvelsens id og må ikke ændres: `sr:<niveau>:<lektion>:<nr eller ord>`.

export interface SrUnit {
  id: string
  area: SrArea
  level: CefrLevel
  title: string
  short: string
  steps: string[]
  table?: { head: string[]; rows: string[][] }
  /** Hele rækker, man skal kunne slå op: alle tal, alle måneder, alle personer. */
  lists: { title: string; rows: string[][] }[]
  examples: [string, string][]
  more: [string, string][]
  tip?: string
  /** Ordene i et tema: grundform og dansk. */
  words: [string, string][]
  items: SrItem[]
}

const bars = (line: string) => split(line.replace(/\[[^\]]*\]/g, (m) => m.replace(/\|/g, '¦'))).map((c) => c.replace(/¦/g, '|'))
export const slug = (s: string) => s.toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')

export function parseUnits(level: CefrLevel, source: string): SrUnit[] {
  return source.trim().split(/\n(?=@ )/).map((block) => {
    const lines = block.trim().split('\n').map((l) => l.trim()).filter(Boolean)
    const [id, area, title] = split(lines[0].slice(2))
    const u: SrUnit = { id, area: area as SrArea, level, title, short: '', steps: [], lists: [], examples: [], more: [], words: [], items: [] }
    const add = (key: string, da: string, sentence: string, explain: string, tip?: string, vocabulary?: [string, string]) => {
      const g = gap(sentence)
      const last = g.answers[g.answers.length - 1]
      const at = last.indexOf('<')
      // «<a eller b=b»: opgaven viser valget mellem to verber, og bøjningen efter svaret er den rigtiges.
      const [choice, right] = at >= 0 ? last.slice(at + 1).split('=').map((x) => x.trim()) : []
      const base = right ?? choice
      if (at >= 0) g.answers[g.answers.length - 1] = last.slice(0, at).trim()
      u.items.push({ id: `sr:${level.toLowerCase()}:${id}:${key}`, area: u.area, sub: id, level, da, task: g.task, answers: g.answers, display: g.answers[0], explain, tip, base, choice: right ? choice : undefined, vocabulary })
    }
    for (const line of lines.slice(1)) {
      const rest = line.slice(2).trim()
      const number = line.match(/^(\d+) (.*)$/)
      if (number) {
        const [da, sentence, explain, tip] = bars(number[2])
        add(number[1], da, sentence, explain ?? '', tip)
        continue
      }
      switch (line[0]) {
        case 'K': u.short = rest; break
        case 'S': u.steps.push(rest); break
        case 'H': u.table = { head: rest.split('|').map((c) => c.trim()), rows: [] }; break
        case 'L': u.lists.push({ title: rest, rows: [] }); break
        case 'R': (u.lists.at(-1) ?? u.table!).rows.push(rest.split('|').map((c) => c.trim())); break
        case 'X': { const [s, d] = split(rest); u.examples.push([s, d]); break }
        case 'M': { const [t, x] = split(rest); u.more.push([t, x]); break }
        case 'P': u.tip = rest; break
        case '=': {
          const [lemma, da, sentence, sr, note] = bars(rest)
          u.words.push([lemma, da])
          const form = gap(sr).answers[0]
          add(slug(lemma), sentence, sr, `${lemma[0].toUpperCase()}${lemma.slice(1)} betyder «${da}».${form.toLowerCase() !== lemma.toLowerCase() && !note ? ` I sætningen er det bøjet: ${form}.` : ''}${note ? ` ${note}` : ''}`, undefined, [lemma, da])
          break
        }
        default: throw new Error(`Ukendt linje: ${line}`)
      }
    }
    return u
  })
}

// Historierne skrives også som tekst:
//
//   # id | titel | foto:afsnit før billedet, foto:afsnit …
//   p afsnit på serbisk          « / » er ny linje (replikker)
//   > samme afsnit på dansk
//   N nøgleord | dansk | former i teksten, … | dansk sætning | ny sætning med [form] | forklaring
//   G form=dansk<grundform ; …   ord, der betyder noget særligt her
//   ? spørgsmål | svar
//   F hvad der er sandt, og hvad der er digtet
//   U titel | side på italiensk Wikipedia

export type SrChapter = Omit<Chapter, 'level' | 'glosses'> & {
  level: CefrLevel
  /** form → [dansk, grundform hvis den er en anden]. Alle ord i teksten skal have en forklaring (testet). */
  words: Record<string, string | [string, string]>
}

export function parseStories(level: CefrLevel, source: string): SrChapter[] {
  return source.trim().split(/\n(?=# )/).map((block) => {
    const lines = block.trim().split('\n').map((l) => l.trim()).filter(Boolean)
    const [id, title, photos] = split(lines[0].slice(2))
    const own: Record<string, string | [string, string]> = {}
    const c: SrChapter = {
      id, level, title, photos: photos.split(',').map((p) => { const [key, after] = p.trim().split(':'); return { key, after: Number(after) } }),
      paragraphs: [], translations: [], keys: [], questions: [], exercises: [], facts: '', sources: [],
      get words() {
        const out: Record<string, string | [string, string]> = { ...own }
        const keys = new Set(c.keys.flatMap((k) => k.forms))
        for (const w of wordsIn(c.paragraphs.join(' '))) {
          const key = w.toLowerCase()
          const g = glossOf(w)
          if (!(key in out) && !keys.has(key) && g) out[key] = g.lemma ? [g.da, g.lemma] : g.da
        }
        return out
      },
    }
    for (const line of lines.slice(1)) {
      const rest = line.slice(2).trim()
      switch (line[0]) {
        case 'p': c.paragraphs.push(rest.replace(/ \/ /g, '\n')); break
        case '>': c.translations.push(rest.replace(/ \/ /g, '\n')); break
        case 'N': {
          const [lemma, da, forms, exDa, ex, explain] = bars(rest)
          const g = gap(ex.replace(/\[(.)/, (_, x) => `[${x.toLowerCase()}`))
          c.keys.push({ lemma, da, forms: forms.split(',').map((f) => f.trim()) })
          c.exercises.push({ da: exDa, task: g.task, answers: g.answers, explain })
          break
        }
        case 'G': for (const e of rest.split(';')) { const [form, r] = e.split('='); const [da, lemma] = r.split('<'); own[form.trim()] = lemma ? [da.trim(), lemma.trim()] : da.trim() } break
        case '?': { const [q, a] = split(rest); c.questions.push({ q, a }); break }
        case 'F': c.facts = rest; break
        case 'U': { const [t, page] = split(rest); c.sources!.push({ title: `${t} (italiensk Wikipedia)`, url: `https://it.wikipedia.org/wiki/${page}` }); break }
        default: throw new Error(`Ukendt linje: ${line}`)
      }
    }
    return c
  })
}
