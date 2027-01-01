import { describe, expect, it } from 'vitest'
import { ITEMS } from './items'
import { forVoice, pickVoice, sentenceAt, sentences, spoken, spokenAnswer } from './speech'
import { CHAPTERS } from '../data/stories'

const v = (name: string, lang: string, voiceURI = name) => ({ name, lang, voiceURI })

describe('stemmer', () => {
  it('vælger en rigtig stemme før Apples robotstemmer', () => {
    expect(pickVoice([v('Eddy (italiensk (Italien))', 'it-IT'), v('Bedstemor', 'it-IT', 'com.apple.eloquence.it-IT.Grandma'), v('Alice', 'it-IT')], 'it')?.name).toBe('Alice')
  })
  it('bruger serbisk før kroatisk, og kroatisk når serbisk mangler', () => {
    expect(pickVoice([v('Lana', 'hr-HR'), v('Sophie', 'sr-RS')], 'sr')?.name).toBe('Sophie')
    expect(pickVoice([v('Sara', 'da-DK'), v('Lana', 'hr-HR')], 'sr')?.name).toBe('Lana')
    expect(pickVoice([v('Sara', 'da-DK')], 'sr')).toBeUndefined()
  })
  it('kender Androids måder at skrive sprogkoder på', () => {
    expect(pickVoice([v('x', 'it_IT')], 'it')).toBeDefined()
    expect(pickVoice([v('x', 'srp-SRB-f000')], 'sr')).toBeDefined()
  })
  it('giver kun en serbisk stemme kyrillisk', () => {
    expect(forVoice('Ljubav', v('Sophie', 'sr-RS'))).toBe('Љубав')
    expect(forVoice('Ljubav', v('x', 'sr-Latn-RS'))).toBe('Ljubav')
    expect(forVoice('Ljubav', v('Lana', 'hr-HR'))).toBe('Ljubav')
  })
})

describe('tekst til oplæsning', () => {
  it('renser teksten', () => {
    expect(spoken('mi sono alzato/a')).toBe('mi sono alzato')
    expect(spoken('«L’arancia» (ental)')).toBe("L'arancia")
    expect(spoken('– Ciao! – dice Anna.')).toBe('Ciao!, dice Anna.')
  })
  it('deler i sætninger uden at dele ved forkortelser', () => {
    expect(sentences('Ciao! Come stai? Il sig. Rossi è a S. Giovanni. Bene.').map((s) => s.text)).toEqual(['Ciao!', 'Come stai?', 'Il sig. Rossi è a S. Giovanni.', 'Bene.'])
    expect(sentences('Zdravo.\nJa sam Ida.')).toHaveLength(2)
    expect(sentenceAt('Ciao! Come stai?', 7)).toBe('Come stai?')
  })
  it('mister ingen ord i historierne', () => {
    const letters = (s: string) => s.replace(/[^\p{L}\d]/gu, '')
    for (const c of CHAPTERS) for (const p of c.paragraphs) expect(letters(sentences(p).map((s) => s.text).join(''))).toBe(letters(p))
  })
  it('læser hele sætningen med svaret', () => {
    for (const i of ITEMS) expect(spoken(spokenAnswer(i)), i.id).toMatch(/^[^/()_]+$/)
  })
  it('læser brugerens egen form, når den også er rigtig', () => {
    const i = ITEMS.find((x) => x.kind === 'gap' && x.answers[0] === 'tra' && x.answers.includes('fra'))!
    expect(spokenAnswer(i, 'fra', true).toLowerCase()).toContain('fra ')
    expect(spokenAnswer(i, 'fra', false).toLowerCase()).toContain('tra ')
  })
})
