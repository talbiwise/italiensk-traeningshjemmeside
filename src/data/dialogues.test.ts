import { describe, expect, it } from 'vitest'
import { DIALOGUES, turnNumbers } from './dialogues'
import { TALK_TOPICS } from './talks'
import { endPhoto, TALK_PHOTO } from './photos'
import { checkReply } from '../lib/reply'
import { ITEMS } from '../lib/items'
import { checkAnswer } from '../lib/check'

const lower = (s: string) => s.toLowerCase()

describe('samtaler', () => {
  it('hullet med første svar giver forslaget, og forklaringen nævner svaret', () => {
    for (const d of DIALOGUES) {
      for (const t of d.turns) {
        expect(t.task.split('___'), t.task).toHaveLength(2)
        expect(lower(t.task.replace('___', t.answers[0])), d.id).toBe(lower(t.reply))
        expect(lower(t.explain), t.task).toContain(lower(t.answers[0]))
      }
    }
  })

  it('har én øvelse per replik med fast id', () => {
    const items = ITEMS.filter((i) => i.area === 'dialoghi')
    expect(items.map((i) => i.id)).toEqual(DIALOGUES.flatMap((d) => turnNumbers(d.turns).map((n) => `dl:${d.id}:${n}`)))
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length)
    for (const i of items) for (const a of i.answers) expect(checkAnswer(i, a).correct, `${i.id} ${a}`).toBe(true)
  })

  it('godtager forslag og varianter uanset tegnsætning, men kalder ikke andre svar forkerte', () => {
    const t = DIALOGUES[0].turns[0]
    expect(checkReply(t, "buongiorno vorrei un caffè e un'arancina alla carne")).toBe('match')
    expect(checkReply(t, 'Buongiorno, prendo un caffè e un’arancina alla carne.')).toBe('match')
    expect(checkReply(t, 'Buongiorno! Vorrei un caffe e un’arancina alla carne.')).toBe('accent')
    expect(checkReply(t, 'Salve, un caffè.')).toBe('compare')
    for (const d of DIALOGUES) for (const x of d.turns) for (const a of [x.reply, ...(x.alts ?? [])]) expect(checkReply(x, a), a).toBe('match')
  })

  it('hver samtale står under ét emne på forsiden', () => {
    const ids = TALK_TOPICS.flatMap(([, x]) => x.split(' '))
    expect([...ids].sort()).toEqual(DIALOGUES.map((d) => d.id).sort())
  })

  it('har et billede til hver samtale', () => {
    expect(Object.keys(TALK_PHOTO).sort()).toEqual(DIALOGUES.map((d) => d.id).sort())
    for (const [id, src] of Object.entries(TALK_PHOTO)) expect(src, id).toBeTruthy()
  })

  it('slutbilledet passer til runden', () => {
    const d = (sub: string) => ({ area: 'dialoghi' as const, sub })
    const p = { area: 'preposizioni' as const, sub: 'a' }
    expect(endPhoto([d('mercato'), d('mercato')])).toBe(TALK_PHOTO.mercato)
    expect(endPhoto([d('mercato'), d('bar')])).toContain('slut-dialoghi')
    expect(endPhoto([p])).toContain('slut-preposizioni')
    expect(endPhoto([p, d('bar')])).toContain('rigatoni')
  })
})
