import { expect, test } from 'vitest'
import { DIALOGUES, talkKey } from '../data/dialogues'
import { itemsIn } from './items'
import { metItems, TALK_ROUND, talkRound, talkRow } from './talkItems'

const talk = DIALOGUES.find((d) => d.turns.filter((t) => t.nr !== undefined).length > 3)!
const key = talkKey(talk.id)
const items = itemsIn('dialoghi', talk.id)
const old = talk.turns.filter((t) => t.nr === undefined).length

test('nye replikker øves først, når den længere samtale er gennemført', () => {
  expect(metItems(talk, items, {}, key)).toEqual([])
  const before = { ...talkRow(key, talk), correct: 0 }
  expect(metItems(talk, items, { [key]: before }, key)).toHaveLength(old)
  expect(metItems(talk, items, { [key]: talkRow(key, talk) }, key)).toHaveLength(items.length)
})

test('runden efter samtalen er kort og begynder med de svar, der ikke er øvet', () => {
  const practised = items[0]
  const round = talkRound(items, { [practised.id]: { ...talkRow(practised.id, talk) } })
  expect(round).toHaveLength(Math.min(TALK_ROUND, items.length))
  if (items.length > TALK_ROUND) expect(round).not.toContain(practised)
})
