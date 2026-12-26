import { expect, it } from 'vitest'
import { ITEMS } from './items'
import { alsoRight } from './prepFeedback'

const item = (id: string) => ITEMS.find((i) => i.id === id)!

it('viser den mest almindelige form, når brugeren skriver en anden, der også er rigtig', () => {
  expect(alsoRight(item('pp:h2'), 'senza')).toEqual({ label: 'Mest almindeligt', answer: 'senza di' })
  expect(alsoRight(item('pp:h2'), 'senza di')).toBeUndefined()
  expect(alsoRight(item('pp:da23'), 'dalla')).toEqual({ label: 'Også rigtigt', answer: 'dal' })
  expect(alsoRight(item('pp:t3'), 'fra la')).toBeUndefined()
  expect(alsoRight(item('pp:h2'), 'con')).toBeUndefined()
})
