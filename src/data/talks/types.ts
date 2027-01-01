import type { CefrLevel } from '../../lib/levels'
import type { Dialogue, Turn } from '../dialogues'

// Samtaler i kort skriveform. Hver linje er én replik og brugerens svar, med | mellem felterne:
// den anden siger | dansk | hvad brugeren skal sige | svaret med [hullet / andre svar i hullet] | dansk |
// forklaring af hullet | ord=dansk; ord=dansk | sådan bygges det | andre hele svar, adskilt af //
// De sidste to felter må udelades. Et felt med «Navn: …» forrest skifter, hvem der taler.

export interface Talk extends Dialogue {
  level: CefrLevel
  /** Billedet: nøgle i TALK_PHOTOS. */
  photo: string
}

interface Source extends Omit<Talk, 'level' | 'turns' | 'end'> {
  turns: string
  /** Den andens sidste replik | dansk */
  end: string
}

function turn(line: string): Turn {
  const c = line.split('|').map((x) => x.trim())
  if (c.length < 7 || c.length > 9) throw new Error(`Forventede syv til ni felter: ${line}`)
  const gap = /\[([^\]]+)\]/.exec(c[3])
  if (!gap) throw new Error(`Hullet mangler: ${line}`)
  const answers = gap[1].split(' / ')
  const who = /^([^:]{2,24}): (.+)$/.exec(c[0])
  return {
    ...(who && { who: who[1] }),
    them: who ? who[2] : c[0], themDa: c[1], cue: c[2],
    reply: c[3].replace(gap[0], answers[0]), replyDa: c[4],
    task: c[3].replace(gap[0], '___'), answers: [answers[0][0].toLowerCase() + answers[0].slice(1), ...answers.slice(1)],
    explain: c[5],
    help: { words: c[6].split(';').map((w) => w.trim().split('=') as [string, string]), ...(c[7] && { build: c[7] }) },
    ...(c[8] && { alts: c[8].split('//').map((x) => x.trim()) }),
  }
}

export const talks = (level: CefrLevel, list: Source[]): Talk[] => list.map((t) => {
  const [them, themDa] = t.end.split('|').map((x) => x.trim())
  return { ...t, level, turns: t.turns.trim().split('\n').map((l) => turn(l.trim())), end: { them, themDa } }
})
