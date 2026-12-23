import type { Turn } from '../data/dialogues'
import { normalize, stripAccents } from './check'

/** compare = appen kender ikke svaret. Det kan godt være rigtigt, så det kaldes ikke en fejl. */
export type ReplyResult = 'match' | 'accent' | 'compare'

/** Tegnsætning er ligegyldig i et helt svar, også midt i sætningen. */
const plain = (s: string) => normalize(s.replace(/[.!?,;:…«»"-]+/g, ' '))

/** Alle hele svar, appen kender: forslaget, varianterne og forslaget med hvert godkendt ord i hullet. */
export function knownReplies(turn: Turn): string[] {
  return [turn.reply, ...(turn.alts ?? []), ...turn.answers.map((a) => turn.task.replace('___', a))]
}

export function checkReply(turn: Turn, input: string): ReplyResult {
  const given = plain(input)
  const known = knownReplies(turn).map(plain)
  if (known.includes(given)) return 'match'
  if (known.some((k) => stripAccents(k) === stripAccents(given))) return 'accent'
  return 'compare'
}
