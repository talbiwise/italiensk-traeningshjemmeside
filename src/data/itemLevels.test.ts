import { describe, expect, it } from 'vitest'
import { ITEMS, TENSES } from '../lib/items'
import { currentLang, currentLevel, LANGUAGES, langRow, levelRow, lowerLevels, nextLevel } from '../lib/levels'
import { DIALOGUES } from './dialogues'
import { itemLevel, TALK_LEVEL } from './itemLevels'
import { PREP_USES } from './prepUses'
import source from './itemLevels.ts?raw'

describe('niveauer', () => {
  it('hver italiensk øvelse har et niveau, der kan vælges, og alle niveauer har øvelser', () => {
    const count: Record<string, number> = {}
    for (const i of ITEMS) {
      const l = itemLevel(i)
      expect(LANGUAGES.it.levels, i.id).toContain(l)
      count[l] = (count[l] ?? 0) + 1
    }
    for (const l of LANGUAGES.it.levels) expect(count[l], l).toBeGreaterThan(150)
    expect(Object.keys(TALK_LEVEL).sort()).toEqual(DIALOGUES.map((d) => d.id).sort())
    expect(TENSES).toHaveLength(5)
  })

  it('præpositionernes niveau peger på regler, der findes', () => {
    const first = new Set(PREP_USES.map((u) => u.ids.split(' ')[0]))
    const keys = [...source.matchAll(/new Set\('([^']+)'/g)].flatMap((m) => m[1].split(' '))
    expect(keys.filter((k) => !first.has(k))).toEqual([])
  })

  it('en bruger fra før niveauerne lærer italiensk og bliver spurgt om niveau; en ny bruger vælger sprog', () => {
    const old = { 'goal:repetition': { itemId: 'goal:repetition', box: 6, due: 0, correct: 3, wrong: 0 } }
    expect(currentLang(old)).toBe('it')
    expect(currentLevel(old, 'it')).toBeUndefined()
    expect(currentLang({})).toBeUndefined()
    const sr = langRow('sr')
    expect(currentLang({ ...old, [sr.itemId]: sr })).toBe('sr')
    expect(currentLevel(old, 'sr')).toBeUndefined()
    const b1 = levelRow('it', 'B1')
    expect(currentLevel({ [b1.itemId]: b1 }, 'it')).toBe('B1')
    expect(nextLevel('it', 'A2')).toBe('B1')
    expect(nextLevel('it', 'C1')).toBeUndefined()
    expect(lowerLevels('it', 'B1')).toEqual(['A0', 'A1', 'A2'])
  })
})
