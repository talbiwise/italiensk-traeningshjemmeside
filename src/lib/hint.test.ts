import { describe, expect, it } from 'vitest'
import { FORM_ITEMS, ITEMS, ITEM_BY_ID, type Item } from './items'
import { hintFor } from './hint'
import { lookUp } from './wordHelp'
import { firstLetters } from './letters'
import { prepBase, normalize } from './check'
import { hasDoublePrep } from './prepFeedback'

const text = (item: Item) => {
  const h = hintFor(item)
  return [h.title, h.short, ...(h.steps ?? []), ...(h.choices ?? []).flatMap((c) => [c.when, c.example?.[0]]), ...(h.notes ?? [])].filter(Boolean).join(' | ')
}

describe('hjælp før svaret', () => {
  it('findes til alle øvelser og har noget at vælge ud fra', () => {
    for (const i of [...ITEMS, ...FORM_ITEMS]) {
      const h = hintFor(i)
      expect(h?.title, i.id).toBeTruthy()
      expect((h.steps?.length ?? 0) + (h.choices?.length ?? 0) + (h.table?.rows.length ?? 0), i.id).toBeGreaterThan(1)
    }
  })
  it('præpositioner: det rigtige er blandt mulighederne, men ikke det eneste, og hver har et eksempel', () => {
    for (const i of ITEMS) {
      if (i.area !== 'preposizioni' || i.sub === 'tunge') continue
      const h = hintFor(i)
      const words = h.choices!.map((c) => c.word.split(' ')[0])
      const right = i.answers.map((a) => prepBase(normalize(a))).filter(Boolean)
      expect(words.length, i.id).toBeGreaterThan(2)
      if (right.length) expect(right.some((r) => words.includes(r!)), `${i.id} ${right} / ${h.title}`).toBe(true)
      for (const c of h.choices!) expect(c.example, `${i.id} ${c.word}`).toBeDefined()
    }
  })
  it('afslører ikke bøjningen eller hele svaret', () => {
    for (const i of [...ITEMS, ...FORM_ITEMS]) {
      const h = hintFor(i)
      if (i.area === 'verbi' || i.area === 'riflessivi' || (i.kind === 'gap' && i.conj)) {
        const cells = (h.table?.rows ?? []).flatMap((r) => r.slice(1))
        for (const a of i.answers) expect(cells, i.id).not.toContain(a)
      }
      if (i.answers.some((a) => a.length > 5 && text(i).includes(a))) expect.fail(`${i.id}: ${i.answers} i ${text(i)}`)
    }
  })
  it('dækker svaret, når opgaven selv står i lektionens tabel', () => {
    const i = ITEMS.find((x) => x.kind === 'gap' && x.sub === 'essere' && x.task === '___ pronti?')!
    const cells = hintFor(i).table!.rows.flat()
    expect(cells).toContain('… pronti?')
    expect(cells).toContain('siete')
  })
  it('viser ordene i sætningen med dansk, uden svaret', () => {
    const missing = new Set<string>()
    for (const i of ITEMS) {
      if (i.kind === 'verb') continue
      for (const w of lookUp(i.task).missing) missing.add(w)
      const shown = (hintFor(i).words ?? []).map(([w]) => w)
      for (const a of i.answers) expect(shown, i.id).not.toContain(a.toLowerCase())
    }
    // En vending fra en samtale må ikke give en forkert betydning i en anden sætning.
    expect(lookUp('I miei amici sono stanchi.').words[0]).toEqual(['i miei', 'mine'])
    expect([...missing], 'mangler i src/data/wordList.ts').toEqual([])
  })
  it('første bogstaver', () => {
    expect(firstLetters('Ho mal di gola.')).toBe('H… m… d… g…')
    expect(firstLetters('Dobro. A Vi?')).toBe('D… A V…')
  })
})

describe('to præpositioner i træk', () => {
  it('svaret linker til afsnittet, når der er et ekstra di', () => {
    for (const id of ['pp:su6', 'pp:t11', 'pp:h2', 'pp:h5', 'pp:h7', 'pp:h14', 'pp:h25', 'pr:b7']) expect(hasDoublePrep(ITEM_BY_ID.get(id)!), id).toBe(true)
    for (const id of ['pp:su1', 'pp:di11', 'pp:h22', 'pr:b4']) expect(hasDoublePrep(ITEM_BY_ID.get(id)!), id).toBe(false)
  })
})
