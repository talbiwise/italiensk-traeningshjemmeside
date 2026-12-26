import { describe, expect, it } from 'vitest'
import { ITEM_BY_ID, ITEMS } from './items'
import { mixedUp, pairsFor } from './wordNote'
import { VERB_PAIR_BY_ID } from '../data/verbPairs'
import { WORD_PAIRS } from '../data/wordPairs'
import { CHAPTERS } from '../data/stories'
import { checkAnswer } from './check'

const item = (id: string) => ITEM_BY_ID.get(id)!

describe('ord, der let forveksles', () => {
  it('forklarer frutta, når svaret er frutto', () => {
    const m = mixedUp(item('lw:palermo-2026-12-24:1'), 'Frutta')
    expect(m?.typed).toBe('frutta')
    expect(m?.word.da).toContain('frugt i det hele taget')
  })

  it('tåler, at artiklen er skrevet med', () => {
    expect(mixedUp(item('lw:b1-palermo-1:0'), 'il sonno')?.word.word).toBe('il sonno')
  })

  it('siger ikke «et andet ord» om en anden form af det rigtige ord', () => {
    expect(mixedUp(item('lw:palermo-2026-12-24:1'), 'frutti')).toBeUndefined()
    expect(mixedUp(item('lw:palermo-2026-12-24:3'), 'suora')).toBeUndefined()
  })

  it('har højst ét par per øvelse, og alle henvisninger findes', () => {
    for (const i of ITEMS) {
      const n = pairsFor(i.id).length
      expect(n, i.id).toBeLessThanOrEqual(1)
      if (n) expect(VERB_PAIR_BY_ID.has(i.id), i.id).toBe(false)
    }
    const lemmas = new Set(CHAPTERS.flatMap((c) => c.keys.map((k) => k.lemma)))
    for (const p of WORD_PAIRS) {
      expect(p.lemmas?.some((l) => lemmas.has(l)) || p.ids?.length, p.title).toBeTruthy()
      for (const id of p.ids ?? []) expect(ITEM_BY_ID.has(id), id).toBe(true)
    }
  })

  it('kalder aldrig et godtaget svar for et andet ord, og svaret står selv i boksen', () => {
    for (const i of ITEMS) {
      const p = pairsFor(i.id)[0]
      if (!p) continue
      for (const w of p.words) for (const f of w.forms) {
        if (checkAnswer(i, f).correct) expect(mixedUp(i, f), `${i.id} ${f}`).toBeUndefined()
      }
      const forms = p.words.flatMap((w) => w.forms)
      expect(i.answers.some((a) => forms.includes(a.toLowerCase().replace(/’/g, "'"))), `${i.id}: ${i.answers}`).toBe(true)
    }
  })
})
