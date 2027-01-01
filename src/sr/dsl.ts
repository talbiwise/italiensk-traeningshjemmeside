import type { Dialogue } from '../data/dialogues'
import type { CefrLevel } from '../lib/levels'
import { glossary } from './lexicon'

// Samtalerne skrives som tekst, én linje per ting, så mange kan skrives og læses igennem hurtigt:
//
//   # id | titel | dansk titel | den anden | foto | situationen
//   T replik | dansk           den andens replik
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
        case 'T': { const [them, themDa] = split(rest); talk.turns.push({ them, themDa, cue: '', reply: '', replyDa: '', task: '', answers: [], explain: '' }); break }
        case 'C': turn.cue = rest; break
        case 'R': {
          const [sr, replyDa] = split(rest.replace(/\[[^\]]*\]/, (m) => m.replace(/\|/g, '¦')))
          const g = gap(sr.replace(/¦/g, '|'))
          Object.assign(turn, { reply: g.full, replyDa, task: g.task, answers: g.answers, help: { words: glossary(g.full), build: '' } })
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
