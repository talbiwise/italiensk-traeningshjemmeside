import { describe, expect, it } from 'vitest'
import { TOPICS } from './grammar'
import { THEMES } from './words'
import { ALL_LEVELS } from '../lib/levels'

const all = [
  ...TOPICS.flatMap((t) => t.exercises.map((e, n) => ({ at: `gr:${t.id}:${n}`, e }))),
  ...THEMES.flatMap((t) => t.words.map((e) => ({ at: `ls:${e.id}`, e }))),
]
const plain = (s: string) => s.toLowerCase().replace(/\s+/g, ' ')

describe('grammatik og ordforråd', () => {
  it('har lukkede rækker, der er fuldstændige', () => {
    const words = (id: string) => THEMES.find((t) => t.id === id)!.words.map((w) => w.word).join(' ')
    expect(words('numeri')).toBe('zero uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove venti')
    expect(words('flere-tal')).toMatch(/trenta .*quaranta .*cinquanta .*sessanta .*settanta .*ottanta .*novanta .*cento .*mille .*un milione/)
    expect(words('ordenstal')).toMatch(/^primo secondo terzo quarto quinto sesto settimo ottavo nono decimo /)
    expect(words('giorni')).toMatch(/^lunedì martedì mercoledì giovedì venerdì sabato domenica /)
    expect(words('maaneder')).toMatch(/^gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre /)
  })
  it('har ord med hver sit id', () => {
    const ids = THEMES.flatMap((t) => t.words.map((w) => w.id))
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('har hver sit id', () => {
    expect(new Set(TOPICS.map((t) => t.id)).size).toBe(TOPICS.length)
    expect(new Set(THEMES.map((t) => t.id)).size).toBe(THEMES.length)
    for (const t of TOPICS) expect(THEMES.some((x) => x.id === t.id), t.id).toBe(false)
  })
  it('findes på alle niveauer', () => {
    for (const id of ALL_LEVELS) {
      expect(TOPICS.filter((t) => t.level === id).length, id).toBeGreaterThanOrEqual(7)
      expect(THEMES.filter((t) => t.level === id).length, id).toBeGreaterThanOrEqual(5)
    }
  })
  it('A0 har alle sine emner i rækkefølgen', () => {
    expect(TOPICS.filter((t) => t.level === 'A0').map((t) => t.id).join(' ')).toMatch(/^suoni alfabeto numeri-regola accento essere .* imperativo-a0$/)
    expect(THEMES.filter((t) => t.level === 'A0').map((t) => t.id).join(' ')).toMatch(/^saluti numeri flere-tal .* ordenstal$/)
  })
  it('har præcis ét hul, mindst ét svar og ingen dubletter i samme emne', () => {
    expect(all.filter(({ e }) => e.task.split('___').length !== 2 || !e.answers.length || e.answers.some((a) => !a || a !== a.trim())).map((x) => x.at)).toEqual([])
    for (const t of [...TOPICS.map((x) => x.exercises), ...THEMES.map((x) => x.words)]) expect(new Set(t.map((e) => e.task + e.da)).size).toBe(t.length)
  })
  it('nævner et rigtigt svar i forklaringen i grammatikken', () => {
    const bad = TOPICS.flatMap((t) => t.exercises.map((e, n) => ({ at: `gr:${t.id}:${n}`, e })))
      .filter(({ e }) => !e.answers.some((a) => plain(e.explain).includes(plain(a))))
    expect(bad.map((x) => `${x.at} ${x.e.answers[0]} – ${x.e.explain}`)).toEqual([])
  })
  it('har korte trin, eksempler og nok øvelser i hvert emne', () => {
    for (const t of TOPICS) {
      expect(t.short, t.id).toBeTruthy()
      expect(t.steps.length, t.id).toBeGreaterThanOrEqual(1)
      expect(t.steps.length, t.id).toBeLessThanOrEqual(4)
      expect(t.examples.length, t.id).toBeGreaterThanOrEqual(2)
      expect(t.exercises.length, t.id).toBeGreaterThanOrEqual(8)
    }
    for (const t of THEMES) expect(t.words.length, t.id).toBeGreaterThanOrEqual(12)
  })
})
