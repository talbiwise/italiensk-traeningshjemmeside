import { describe, expect, it } from 'vitest'
import { daysLeft, greeting, tripRow, tripText } from './trip'
import { stats } from './srs'
import { ITEMS } from './items'

describe('rejsedato', () => {
  const at = (s: string) => new Date(s).getTime()
  it('tæller hele dage uanset klokkeslæt og sommertid', () => {
    const t = tripRow('2027-05-08')
    expect(daysLeft(t, at('2027-05-07T23:50:00'))).toBe(1)
    expect(daysLeft(t, at('2027-05-08T00:10:00'))).toBe(0)
    expect(daysLeft(t, at('2027-03-09T08:00:00'))).toBe(60)
    expect(tripText(60)).toBe('60 dage til Palermo')
  })
  it('tæller ikke som en øvelse', () => {
    const t = tripRow('2020-01-01')
    expect(stats(ITEMS, { [t.itemId]: t }, Date.now())).toMatchObject({ learning: 0, mastered: 0, due: 0 })
  })
  it('hilser efter klokken', () => {
    expect([greeting(8), greeting(18), greeting(2)]).toEqual(['Buongiorno', 'Buonasera', 'Buonasera'])
  })
})
