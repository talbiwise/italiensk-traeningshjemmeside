import { expect, it } from 'vitest'
import { answerScroll, hiddenBy } from './keyboard'

it('ruller kun, når tastaturet er åbent, og knappen er dækket', () => {
  expect(hiddenBy(520, { height: 560, offsetTop: 0 }, 850)).toBe(22)
  expect(hiddenBy(440, { height: 560, offsetTop: 0 }, 850)).toBe(0)
  expect(hiddenBy(840, { height: 850, offsetTop: 0 }, 850)).toBe(0)
})

it('ruller efter et svar kun så langt, at «Næste» er fri af adresselinjen, og aldrig forbi opgaven', () => {
  expect(answerScroll(600, 150, 740)).toBe(0)
  expect(answerScroll(700, 150, 740)).toBe(56)
  expect(answerScroll(1200, 150, 740)).toBe(150)
})
