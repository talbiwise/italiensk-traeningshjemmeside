import { beforeEach, expect, it, vi } from 'vitest'
import { loadDraft, saveDraft } from './talkDraft'

const data = new Map<string, string>()
beforeEach(() => {
  data.clear()
  vi.stubGlobal('localStorage', { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v), removeItem: (k: string) => void data.delete(k) })
})

it('husker svarene i en samtale, til den er færdig', () => {
  saveDraft('it:vicina', ['Sì', 'Al terzo piano'])
  expect(loadDraft('it:vicina')).toEqual(['Sì', 'Al terzo piano'])
  expect(loadDraft('sr:vicina')).toEqual([])
  saveDraft('it:vicina', [])
  expect(loadDraft('it:vicina')).toEqual([])
})
it('tåler ødelagte data', () => {
  data.set('samtale:x', '{nej')
  expect(loadDraft('x')).toEqual([])
})
