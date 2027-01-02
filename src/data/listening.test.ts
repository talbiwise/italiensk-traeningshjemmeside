import { describe, expect, it } from 'vitest'
import { checkAnswer } from '../lib/check'
import { hintFor } from '../lib/hint'
import { ITEMS } from '../lib/items'
import { partlyRight } from '../lib/partial'
import { spokenAnswer } from '../lib/speech'

const items = ITEMS.filter((i) => i.area === 'ascolto')
const byText = (s: string) => items.find((i) => i.display.startsWith(s))!

describe('lytteøvelser', () => {
  it('godtager sætningen med og uden tegn og store bogstaver', () => {
    for (const i of items) {
      for (const s of [i.display, `${i.display}.`, i.display.toLowerCase().replace(/[.,!?]/g, '')]) expect(checkAnswer(i, s).correct, `${i.id} ${s}`).toBe(true)
      expect(spokenAnswer(i, i.answers[0], true).toLowerCase(), i.id).toBe(i.display.toLowerCase())
    }
    expect(checkAnswer(byText('Ho trentatré'), 'ho 33 anni').correct).toBe(true)
  })
  it('viser, hvilket ord der er forkert', () => {
    const i = byText('Ho sete')
    expect(partlyRight(i, 'Ho sette', checkAnswer(i, 'Ho sette'))?.missing).toBe('det skal være «sete», ikke «sette»')
    expect(checkAnswer(byText('Il caffè'), 'il caffe è caldo').errorType).toBe('accent')
  })
  it('hjælpen viser det danske, men ikke sætningen', () => {
    for (const i of items) {
      const h = JSON.stringify({ ...hintFor(i), letters: '' }).toLowerCase()
      expect(h, i.id).toContain('på dansk')
      expect(h, i.id).not.toContain(i.answers[0].toLowerCase())
    }
  })
})
