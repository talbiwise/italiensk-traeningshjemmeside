import { describe, expect, it } from 'vitest'
import { ITEM_BY_ID } from '../lib/items'
import { numberNote } from './numberNotes'

const noteFor = (id: string) => {
  const i = ITEM_BY_ID.get(id)!
  return i.kind === 'verb' ? undefined : numberNote(`${i.kind === 'gap' ? i.source ?? '' : ''} ${i.task.replace('___', i.display)}`)?.word
}

describe('ental på dansk, flertal på italiensk', () => {
  it('trappen, håret og ferien forklares, hvor de står i sætningen', () => {
    for (const id of ['pp:su28', 'lw:palermo-2026-12-24-3:4', 'lw:a2-bologna-1:4']) expect(noteFor(id), id).toBe('le scale')
    for (const id of ['pp:c6', 'pr:r11']) expect(noteFor(id), id).toBe('i capelli')
    for (const id of ['pp:in41', 'lw:palermo-2026-12-24-5:5']) expect(noteFor(id), id).toBe('la gente')
  })
  it('siger ikke noget om andre ord', () => {
    for (const id of ['pp:su19', 'pp:a11', 'pr:c3']) expect(noteFor(id), id).toBeUndefined()
  })
})
