import { describe, expect, it } from 'vitest'
import { HERO_PHOTOS, heroPhotoSrc } from '../data/heroPhotos'
import { shuffled, slideAt, swipeStep } from './gallery'

describe('billederne øverst på forsiden', () => {
  it('blander alle billeder uden gentagelser', () => {
    expect([...shuffled(100)].sort((a, b) => a - b)).toEqual(Array.from({ length: 100 }, (_, i) => i))
  })

  it('kører i ring begge veje', () => {
    expect([-1, 0, 2, 3, -4].map((n) => slideAt([5, 6, 7], n))).toEqual([7, 5, 7, 5, 7])
  })

  it('skifter kun ved et tydeligt stryg', () => {
    expect(swipeStep(-120, 390)).toBe(1)
    expect(swipeStep(120, 390)).toBe(-1)
    expect(swipeStep(20, 390)).toBe(0)
  })

  it('har mindst 100 forskellige fotos med fil, fotograf, kilde og italiensk side', () => {
    expect(HERO_PHOTOS.length).toBeGreaterThanOrEqual(100)
    expect(new Set(HERO_PHOTOS.map((p) => p.key)).size).toBe(HERO_PHOTOS.length)
    expect(new Set(HERO_PHOTOS.map((p) => p.url)).size).toBe(HERO_PHOTOS.length)
    for (const p of HERO_PHOTOS) {
      expect(heroPhotoSrc(p.key), p.key).toBeTruthy()
      expect(p.caption && p.by, p.key).toBeTruthy()
      expect(p.url, p.key).toMatch(/^https:\/\/(www\.flickr\.com|commons\.wikimedia\.org)\//)
      expect(p.page, p.key).toMatch(/^https:\/\/it\.wikipedia\.org\/wiki\//)
    }
  })
})
