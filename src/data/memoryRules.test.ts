import { describe, expect, it } from 'vitest'
import { ITEMS } from '../lib/items'
import { beforeInfinitive } from '../lib/prepFeedback'
import { memoryRule, RULES_BY_AREA } from './memoryRules'

const bare = (id: string) => id.slice(id.indexOf(':') + 1)
const rule = (id: string) => memoryRule(ITEMS.find((i) => i.id === id)!)?.id

describe('huskeregler', () => {
  it('er korte: højst fire linjer', () => {
    for (const r of Object.values(RULES_BY_AREA).flat()) {
      expect(r.lines.length, r.id).toBeLessThanOrEqual(4)
      for (const [word, when] of r.lines) expect(when.length, `${r.id} ${word}`).toBeLessThanOrEqual(100)
    }
  })

  it('peger kun på pronominøvelser, der findes, og hver øvelse har højst én regel', () => {
    const known = new Set(ITEMS.filter((i) => i.area === 'pronomi').map((i) => bare(i.id)))
    const ids = (RULES_BY_AREA.pronomi as unknown as { id: string; ids: string }[]).flatMap((r) => r.ids.split(' '))
    expect(ids.filter((id) => !known.has(id))).toEqual([])
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('i præpositioner nævner reglen den præposition, der er svaret', () => {
    for (const i of ITEMS) {
      const r = i.area === 'preposizioni' ? memoryRule(i) : undefined
      if (!r || i.sub === 'tunge') continue
      expect(r.lines.some(([w]) => w.split(' ')[0] === i.sub), `${i.id} ${r.id}`).toBe(true)
    }
  })

  it('foran grundform vises reglen om a, di og intet kun, når verbet bestemmer', () => {
    for (const i of ITEMS) {
      if (i.area !== 'preposizioni' || !beforeInfinitive(i)) continue
      if (i.sub === 'da') expect(memoryRule(i)?.id, i.id).toBe('niente')
      if (i.sub === 'per') expect(memoryRule(i)?.id, i.id).toBe('for-at')
    }
    for (const id of ['pp:di25', 'pp:di26', 'pp:di43']) expect(rule(id)).toBe('tillaegsord')
    for (const id of ['pp:a9', 'pp:a42', 'pp:di7', 'pp:di15']) expect(rule(id)).toBeUndefined()
  })

  it('findes ikke, hvor ingen regel gør det nemmere', () => {
    expect(rule('pp:a8')).toBeUndefined()
    expect(rule('pp:a6')).toBeUndefined()
    expect(rule('pr:e6')).toBeUndefined()
    for (const i of ITEMS) {
      if (i.area === 'letture' || i.area === 'dialoghi') expect(memoryRule(i), i.id).toBeUndefined()
      if (i.kind === 'sentence' && i.sub === 'presente' && ['essere', 'andare', 'capire'].includes(i.verb)) expect(memoryRule(i), i.id).toBeUndefined()
    }
  })

  it('imperfetto-reglen giver det rigtige svar', () => {
    const ends = ['vo', 'vi', 'va', 'vamo', 'vate', 'vano']
    for (const i of ITEMS) {
      if (i.kind !== 'sentence' || i.sub !== 'imperfetto' || !memoryRule(i)) continue
      const base = i.verb.replace(/rsi$/, '').replace(/re$/, '')
      expect(i.answers[0].split(' ').pop(), i.id).toBe(base + ends[i.p])
    }
  })
})
