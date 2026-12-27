import { expect, it } from 'vitest'
import { ITEMS } from './items'
import { alsoRight, answerPrep, prepFeedback } from './prepFeedback'

const item = (id: string) => ITEMS.find((i) => i.id === id)!

it('viser den mest almindelige form, når brugeren skriver en anden, der også er rigtig', () => {
  expect(alsoRight(item('pp:h2'), 'senza')).toEqual({ label: 'Mest almindeligt', answer: 'senza di' })
  expect(alsoRight(item('pp:h2'), 'senza di')).toBeUndefined()
  expect(alsoRight(item('pp:da23'), 'dalla')).toEqual({ label: 'Også rigtigt', answer: 'dal' })
  expect(alsoRight(item('pp:t3'), 'fra la')).toBeUndefined()
  expect(alsoRight(item('pp:h2'), 'con')).toBeUndefined()
})

it('reglen følger den præposition, brugeren skrev, når flere er rigtige', () => {
  const rule = (id: string, input: string) => prepFeedback(item(id), input, true).use!
  expect(rule('pp:p22', 'a').rule).toMatch(/med a \+ grundform/)
  expect(rule('pp:p35', 'a').rule).toMatch(/med a \+ grundform/)
  expect(rule('pp:p22', 'per').rule).toMatch(/hedder per/)
  expect(rule('pp:p34', 'a').label).toBe('Regel for «per»')
  expect(rule('pp:a1', 'a').label).toBeUndefined()
  expect(answerPrep(item('pp:p22'), 'a', true)).toBe('a')
  expect(answerPrep(item('pp:p22'), 'di', false)).toBe('per')
  // Ingen alternativ må pege på en regel, der ikke findes.
  for (const i of ITEMS.filter((x) => x.area === 'preposizioni')) for (const a of i.answers) expect(prepFeedback(i, a, true).use, `${i.id} ${a}`).toBeDefined()
})
