import { describe, expect, it } from 'vitest'
import { countRepetition, DAILY_GOAL, GOAL_KEY, goalLeft, goalText } from './goal'
import { isDue, review, type ProgressMap } from './srs'

const at = (d: number, h: number, m = 0) => new Date(2026, 11, d, h, m).getTime()

describe('dagligt mål', () => {
  it('en øvelse er klar hele dagen, ikke først på klokkeslættet', () => {
    const p = review(undefined, 'x', true, at(22, 21))
    expect(isDue(p, at(22, 23, 59))).toBe(false)
    expect(isDue(p, at(23, 0, 1))).toBe(true)
    expect(isDue(p, at(23, 7))).toBe(true)
  })
  it('tæller hver repetition én gang og begynder forfra næste dag', () => {
    let m: ProgressMap = { x: review(undefined, 'x', true, at(22, 21)) }
    const answer = (ok: boolean, now: number) => {
      const row = countRepetition(m, 'x', now)
      m = { ...m, x: review(m.x, 'x', ok, now), ...(row && { [GOAL_KEY]: row }) }
    }
    answer(false, at(23, 7))
    answer(true, at(23, 7, 1))
    answer(true, at(23, 7, 2))
    expect(m[GOAL_KEY].correct).toBe(1)
    expect(goalLeft(m, 100, at(23, 8))).toEqual({ today: DAILY_GOAL - 1, later: 100 - DAILY_GOAL + 1 })
    expect(goalLeft(m, 100, at(24, 8)).today).toBe(DAILY_GOAL)
    expect(countRepetition(m, 'ny', at(23, 8))).toBeUndefined()
  })
  it('siger, hvad der mangler', () => {
    expect(goalText({ today: 40, later: 64 })).toBe('40 øvelser til dagens mål. 64 flere venter til de næste dage.')
    expect(goalText({ today: 1, later: 0 })).toBe('1 øvelse til dagens mål.')
    expect(goalText({ today: 0, later: 64 })).toBe('Dagens mål er nået. 64 øvelser venter til de næste dage.')
    expect(goalText({ today: 0, later: 0 })).toMatch(/^Intet at gentage/)
  })
})
