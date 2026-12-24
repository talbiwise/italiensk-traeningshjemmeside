import { describe, expect, it } from 'vitest'
import { checkAnswer, normalize } from './check'
import { FORM_ITEMS, ITEMS, ITEM_BY_ID } from './items'
import { partlyRight } from './partial'

const byId = new Map([...ITEM_BY_ID, ...FORM_ITEMS.map((i) => [i.id, i] as const)])
const get = (id: string) => byId.get(id)!
const partly = (id: string, input: string) => partlyRight(get(id), input, checkAnswer(get(id), input))
const text = (id: string, input: string) => {
  const p = partly(id, input)
  return p && `${p.right} | ${p.missing} | ${p.parts.map((x) => (x.ok ? x.text : `[${x.text}]`)).join('')}`
}
const byAnswer = (answer: string) => ITEMS.find((i) => i.area === 'preposizioni' && i.sub !== 'tunge' && i.answers.length === 1 && i.display === answer)!.id

describe('delvist rigtige svar', () => {
  it('præposition og artikel vurderes hver for sig', () => {
    expect(text(byAnswer('della'), 'di')).toBe('præpositionen di | artiklen la mangler | di[ + la]')
    expect(text(byAnswer('della'), 'del')).toBe('præpositionen di | artiklen skal være la, ikke il | de[l]')
    expect(text(byAnswer('della'), 'di la')).toBe('præpositionen di og artiklen la | de to skal trækkes sammen til ét ord | di la[ → della]')
    expect(text(byAnswer('della'), 'alla')).toBe('artiklen la | præpositionen skal være di, ikke a | [a]lla')
    expect(text(byAnswer('in'), 'nel')).toBe('præpositionen in | her skal der ikke være artikel | ne[l]')
    expect(text(byAnswer('della'), 'a')).toBeUndefined()
  })
  it('verber: accent, hjælpeverbum, endelse, person og tid', () => {
    expect(text('v:essere:futuro:0', 'saro')).toBe('alle bogstaverne | accenten | sar[o]')
    expect(text('v:mangiare:passato:0', 'sono mangiato')).toBe('participiet mangiato | hjælpeverbet skal være avere: ho, ikke sono | [sono ]mangiato')
    expect(text('v:mangiare:passato:0', 'hai mangiato')).toMatch(/hjælpeverbet avere \| formen af avere skal være ho, ikke hai/)
    expect(text('v:andare:passato:3', 'siamo andato')).toBe('hjælpeverbet siamo og verbet | endelsen på participiet skal være -i, ikke -o | siamo andat[o]')
    expect(text('v:andare:presente:0', 'vai')).toBe('verbet og tiden | personen skal være io (jeg), ikke tu (du) | [vai]')
    expect(text('v:andare:futuro:0', 'vado')).toBe('verbet og personen | tiden skal være futuro, ikke presente | [vado]')
  })
  it('pronominer og flere ord', () => {
    expect(text('pr:c2', 'glielo')).toBe('«glie» | det skal være «la», ikke «lo» | glie[lo]')
    expect(text('pr:c4', 'ti lo')).toBe('«lo» | det skal være «te», ikke «ti» | [ti ]lo')
    expect(text('pr:po1', 'mio')).toBe('«mio» | «il» mangler | [il + ]mio')
    expect(text('pr:c4', 'lo te')).toBe('ordene | rækkefølgen | [lo te]')
    expect(text('rf:p1', 'ti alzo')).toBe('«alzo» | det skal være «mi», ikke «ti» | [ti ]alzo')
    expect(text('pr:d1', 'gli')).toBeUndefined()
  })
  it('rører ikke rigtige svar og viser altid hele brugerens svar', () => {
    for (const i of [...ITEMS, ...FORM_ITEMS]) {
      for (const a of i.answers) expect(partlyRight(i, a, checkAnswer(i, a)), i.id).toBeUndefined()
      for (const g of ['di', 'della', 'nel', 'mi', 'il mio', 'glielo', 'ho', 'siamo andato', i.answers[0].slice(0, -1), `${i.answers[0]} x`]) {
        const p = partlyRight(i, g, checkAnswer(i, g))
        if (!p) continue
        expect(`${p.right}${p.missing}`, `${i.id} ${g}`).not.toMatch(/undefined|«»/)
        expect(p.parts.map((x) => x.text).join(''), `${i.id} ${g}`).toContain(normalize(g))
      }
    }
  })
})
