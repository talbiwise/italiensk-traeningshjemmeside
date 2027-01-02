import { describe, expect, it } from 'vitest'
import { TALKS } from '.'
import { DIALOGUES } from '../dialogues'

/** Egennavne og udråb behøver ingen forklaring. */
const NAMES = ['ah', 'oh', 'mm', 'eh', 'tonny', 'louise', 'mozart', 'giulia', 'jensen', 'odense', 'cefalù', 'roma', 'peter', 'palermo', 'marco', 'sara', 'paolo', 'anna', 'mondello', 'sicilia', 'danimarca', 'marco', 'tonny', 'luca']
const words = (s: string) => s.toLowerCase().replace(/’/g, '’ ').split(/[^a-zàèéìòù’]+/).filter((w) => w.length > 1)

describe('samtalerne i kort skriveform', () => {
  it('har hver sit id og mindst fire svar', () => {
    expect(new Set(DIALOGUES.map((t) => t.id)).size).toBe(DIALOGUES.length)
    for (const t of TALKS) expect(t.turns.length, t.id).toBeGreaterThanOrEqual(4)
  })
  it('nævner det rigtige svar i forklaringen', () => {
    const bad = TALKS.flatMap((t) => t.turns.filter((u) => !u.explain.toLowerCase().includes(u.answers[0].toLowerCase())).map((u) => `${t.id}: ${u.answers[0]} – ${u.explain}`))
    expect(bad).toEqual([])
  })
  it('har hjælp til alle ord i svaret på A0 og A1', () => {
    const bad = DIALOGUES.filter((t) => !('level' in t) || t.level === 'A0' || t.level === 'A1').flatMap((t) => t.turns.flatMap((u) => {
      const known = new Set((u.help?.words ?? []).flatMap(([w]) => words(w)))
      return words(u.reply).filter((w) => !known.has(w) && !NAMES.includes(w)).map((w) => `${t.id}: ${w} (${u.reply})`)
    }))
    expect(bad).toEqual([])
  })
  it('har ordforklaringer med både italiensk og dansk', () => {
    const bad = DIALOGUES.flatMap((t) => t.turns.flatMap((u) => u.help!.words.filter((w) => w.length !== 2 || !w[0] || !w[1]).map((w) => `${t.id}: ${w.join('=')}`)))
    expect(bad).toEqual([])
  })
})
