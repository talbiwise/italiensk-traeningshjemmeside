import { describe, expect, it } from 'vitest'
import { ITEMS } from '../lib/items'
import { beforeInfinitive, prepFeedback } from '../lib/prepFeedback'
import { VERB_RULE } from './infinitiveVerbs'
import { memoryRule, RULES_BY_AREA } from './memoryRules'

const bare = (id: string) => id.slice(id.indexOf(':') + 1)
const rule = (id: string) => memoryRule(ITEMS.find((i) => i.id === id)!)?.id

describe('huskeregler', () => {
  it('er få og korte: højst seks linjer', () => {
    expect(Object.values(RULES_BY_AREA).map((r) => r.length)).toEqual([5, 1, 5, 4])
    for (const r of Object.values(RULES_BY_AREA).flat()) {
      expect(r.lines.length, r.id).toBeLessThanOrEqual(6)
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

  it('foran grundform vises altid reglen om verber', () => {
    for (const i of ITEMS) {
      if (i.area === 'preposizioni' && beforeInfinitive(i)) expect(memoryRule(i), i.id).toBeUndefined()
    }
  })

  it('følger det, der står efter hullet', () => {
    expect(['pp:a16', 'pp:da37', 'pp:di1'].map(rule)).toEqual(['person', 'person', 'person'])
    expect(['pp:h18', 'pp:da18', 'pp:c7'].map(rule)).toEqual(['person', 'person', 'person'])
    expect(prepFeedback(ITEMS.find((i) => i.id === 'pp:h18')!, 'al', false).yours).toContain('artiklen er allerede med')
    expect(['pp:a1', 'pp:p26', 'pp:t3'].map(rule)).toEqual(['sted', 'sted', 'sted'])
    expect(['pp:da43', 'pp:t4', 'pp:da39', 'pp:p10'].map(rule)).toEqual(['tid', 'tid', 'tid', 'tid'])
    expect(['pp:di3', 'pp:c17'].map(rule)).toEqual(['ting', 'ting'])
  })

  it('eksemplerne i præpositionsreglerne er ikke selv en øvelse', () => {
    const lines = [...RULES_BY_AREA.preposizioni.flatMap((r) => r.lines.map(([, when]) => when)), ...VERB_RULE.map((r) => r.when)]
    const examples = lines.flatMap((l) => l.split(/[.:] |, /).slice(1)).filter((e) => e.includes(' '))
    for (const i of ITEMS) {
      if (i.area !== 'preposizioni' || !('task' in i)) continue
      const full = i.task.replace('___', i.answers[0]).toLowerCase()
      expect(examples.filter((e) => full.includes(e)), i.id).toEqual([])
    }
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
