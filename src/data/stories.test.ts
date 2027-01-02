import { BASE_FORMS, lemmaFor } from './lemmas'
import { describe, expect, it } from 'vitest'
import { ALL_LEVELS } from '../lib/levels'
import { chapterLevel, CHAPTERS, chaptersAt, STORIES } from './stories'
import { NOVELLA_BASE } from './novelle/types'
import { PALERMO_B1 } from './palermoB1'
import { conjForms, wrongPerson } from '../lib/conjugation'
import { STORY_PHOTOS, storyPhotoSrc } from './storyPhotos'

function count(text: string, forms: string[]): number {
  const t = text.toLowerCase().replace(/'/g, '’')
  let n = 0
  for (const f of new Set(forms.map((x) => x.toLowerCase().replace(/'/g, '’')))) {
    const re = new RegExp(`(^|[^a-zà-ÿ])${f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=$|[^a-zà-ÿ])`, 'g')
    n += [...t.matchAll(re)].length
  }
  return n
}

describe('noveller', () => {
  it('har unikke kapitel-id’er og én øvelse per nøgleord', () => {
    expect(new Set(CHAPTERS.map((c) => c.id)).size).toBe(CHAPTERS.length)
    for (const c of CHAPTERS) {
      expect(c.exercises.length, c.id).toBe(c.keys.length)
      for (const e of c.exercises) expect(e.task.split('___'), e.task).toHaveLength(2)
    }
  })

  it('hvert nøgleord står mindst 3 gange i sit kapitel', () => {
    for (const c of CHAPTERS) {
      const text = c.paragraphs.join(' ')
      for (const k of c.keys) expect(count(text, k.forms), `${c.id}: ${k.lemma}`).toBeGreaterThanOrEqual(3)
    }
  })

  it('mindst halvdelen af nøgleordene kommer igen i næste kapitel', () => {
    for (const s of STORIES) {
      for (let i = 0; i + 1 < s.chapters.length; i++) {
        const next = s.chapters[i + 1].paragraphs.join(' ')
        const again = s.chapters[i].keys.filter((k) => count(next, k.forms) > 0)
        expect(again.length, s.chapters[i].id).toBeGreaterThanOrEqual(s.chapters[i].keys.length / 2)
      }
    }
  })

  it('svaret i øvelsen er en form af nøgleordet', () => {
    for (const c of CHAPTERS) {
      c.exercises.forEach((e, i) => {
        const forms = c.keys[i].forms.map((f) => f.toLowerCase().replace(/’/g, "'"))
        expect(forms.some((f) => e.answers[0].toLowerCase() === f) || c.keys[i].lemma.includes(e.answers[0]), `${c.id} ${e.answers[0]}`).toBe(true)
      })
    }
  })

  it('et verbum som svar har forklaring og bøjning med seks former', () => {
    for (const c of CHAPTERS) {
      c.exercises.forEach((e, i) => {
        const verb = /^\S+(?:are|ere|ire|orre|urre|arsi|ersi|irsi)(?: \(\S+\))?$/.test(c.keys[i].lemma)
        expect(Boolean(e.conj), `${c.id}: ${c.keys[i].lemma}`).toBe(verb)
        if (e.answers[0] !== c.keys[i].lemma.split(' ').pop() && !/^(?:il|lo|la|i|gli|le|l’|in) ?/.test(c.keys[i].lemma)) expect(e.explain ?? c.keys[i].lemma.includes('improvviso'), `${c.id}: ${c.keys[i].lemma}`).toBeTruthy()
        if (!e.conj) return
        expect(e.explain, e.task).toContain(e.answers[0])
        const forms = conjForms(e.conj)
        expect(forms, e.task).toHaveLength(6)
        if (e.conj.person === undefined) return
        const stem = e.conj.tense === 'passato' ? e.answers[0].replace(/[oaie]$/, '') : e.answers[0]
        expect(forms[e.conj.person], e.task).toContain(stem)
      })
    }
  })

  it('siger, hvis brugeren skrev formen for en anden person', () => {
    const e = CHAPTERS.flatMap((c) => c.exercises).find((x) => x.answers[0] === 'ringrazio')!
    expect(wrongPerson(e.conj!, 'ringrazi', 'ringrazio')).toBe('Du skrev «ringrazi». Det er formen for «du». Her er det «jeg» → ringrazio.')
    expect(wrongPerson(e.conj!, 'rigrazi', 'ringrazio')).toMatch(/ligner ringrazi, som er formen for «du»/)
    expect(wrongPerson(e.conj!, 'ringrasio', 'ringrazio')).toBeUndefined()
  })

  it('Palermo-kapitler har niveau, dato, note om fakta og kilder', () => {
    for (const c of CHAPTERS.filter((x) => x.story.adaptive)) {
      expect(c.id, c.id).toMatch(/^palermo-\d{4}-\d{2}-\d{2}(?:-\d)?$/)
      expect(c.level, c.id).toBeTruthy()
      expect(c.date, c.id).toBe(c.id.slice('palermo-'.length, 'palermo-ÅÅÅÅ-MM-DD'.length))
      expect(c.facts, c.id).toBeTruthy()
      expect(c.sources?.length, c.id).toBeGreaterThan(0)
    }
  })

  it('Palermo-historierne på B1 har også note om fakta og kilder, og forstyrrer ikke den daglige serie', () => {
    for (const c of PALERMO_B1.chapters) {
      expect(c.facts, c.id).toBeTruthy()
      expect(c.sources?.length, c.id).toBeGreaterThan(0)
      expect(c.id.startsWith('palermo-'), c.id).toBe(false)
    }
  })

  it('hvert kapitel hører til ét niveau', () => {
    for (const s of STORIES) {
      const per = ALL_LEVELS.map((l) => chaptersAt(s, l))
      expect(per.flat().length, s.id).toBe(s.chapters.length)
      ALL_LEVELS.forEach((l, i) => expect(per[i].every((c) => (c.level ?? s.level) === l), s.id).toBe(true))
    }
    for (const l of ALL_LEVELS) expect(STORIES.flatMap((s) => chaptersAt(s, l)).length, l).toBeGreaterThanOrEqual(2)
  })

  it('på A0 og A1 har hvert ord en forklaring', () => {
    const NAMES = ['Nora', 'Pina', 'Cannolo', 'Luca', 'Anna', 'Milano', 'Roma', 'Danimarca', 'Marco', 'Palermo', 'Mondello', 'Clara', 'Nino', 'Sara', 'Salvatore', 'Rosalia', 'Pellegrino', 'Massimo', 'Lia', 'Ballarò', 'Pretoria', 'Copenaghen']
    const bad = CHAPTERS.filter((c) => chapterLevel(c) === 'A0' || chapterLevel(c) === 'A1').flatMap((c) => {
      let text = ` ${c.paragraphs.join(' ')} `
      for (const n of NAMES) text = text.replaceAll(n, ' ')
      text = ` ${text.toLowerCase().replace(/[^a-zà-ÿ’]+/g, '  ')} `
      const known = [...Object.keys(c.glosses), ...c.keys.flatMap((k) => k.forms)].sort((a, b) => b.length - a.length)
      for (const k of known) text = text.replaceAll(` ${k.toLowerCase().replace(/ /g, '  ')} `, '  ').replaceAll(` l’${k.toLowerCase()} `, '  ').replaceAll(` un’${k.toLowerCase()} `, '  ').replaceAll(` all’${k.toLowerCase()} `, '  ')
      return [...new Set(text.split(/ +/).filter(Boolean))].map((w) => `${c.id}: ${w}`)
    })
    expect(bad).toEqual([])
  })

  it('hvert afsnit har en dansk oversættelse', () => {
    for (const c of CHAPTERS) {
      expect(c.translations.length, c.id).toBe(c.paragraphs.length)
      for (const t of c.translations) expect(t.trim().length, c.id).toBeGreaterThan(0)
    }
  })

  it('hvert kapitel har mindst to billeder, som findes og har billedtekst', () => {
    for (const c of CHAPTERS) {
      expect(c.photos.length, c.id).toBeGreaterThanOrEqual(2)
      expect(new Set(c.photos.map((p) => p.key)).size, c.id).toBe(c.photos.length)
      for (const p of c.photos) {
        expect(STORY_PHOTOS[p.key], p.key).toBeTruthy()
        expect(p.after, `${c.id} ${p.key}`).toBeGreaterThanOrEqual(0)
        expect(p.after, `${c.id} ${p.key}`).toBeLessThanOrEqual(c.paragraphs.length)
      }
    }
  })

  it('hvert billede i lageret har en fil, og fotografen har et link', () => {
    for (const [key, p] of Object.entries(STORY_PHOTOS)) {
      expect(storyPhotoSrc(key), key).toBeTruthy()
      expect(p.caption, key).toBeTruthy()
      expect(Boolean(p.by), key).toBe(Boolean(p.url))
    }
  })

  it('viser grundformen til alle bøjede ord i ordforklaringerne', () => {
    const base = new Set([...BASE_FORMS, ...NOVELLA_BASE])
    const missing = CHAPTERS.flatMap((c) => Object.entries(c.glosses)
      .filter(([form, da]) => !lemmaFor(form, da) && !base.has(form.toLowerCase()))
      .map(([form]) => `${c.id}: ${form}`))
    expect(missing, 'skriv ordet i src/data/lemmas.ts, i LIST med grundform eller i BASE_FORMS').toEqual([])
    expect(lemmaFor('vuota', 'tom')).toBe('vuoto')
    expect(lemmaFor('hanno portato via', 'tog med sig')).toBe('portare via')
    expect(lemmaFor('strette', 'knugede')).toBe('stringere')
    expect(lemmaFor('strette', 'smalle')).toBe('stretto')
  })
})
