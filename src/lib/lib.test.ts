import { beforeInfinitive, prepFeedback, splitArticulated } from './prepFeedback'
import { pronounFeedback } from './pronounFeedback'
import { describe, expect, it } from 'vitest'
import { FORM_ITEMS, ITEMS, ITEM_BY_ID } from './items'
import { checkAnswer, normalize, prepBase } from './check'
import { buildSession, review, roundRobin, INTERVAL_DAYS } from './srs'
import { VERBS } from '../data/verbs'
import { SENTENCES } from '../data/sentences'

const FORM_BY_ID = new Map(FORM_ITEMS.map((i) => [i.id, i]))
const get = (id: string) => {
  const i = ITEM_BY_ID.get(id) ?? FORM_BY_ID.get(id)
  if (!i) throw new Error('mangler ' + id)
  return i
}

describe('data', () => {
  it('har unikke id’er', () => {
    const all = [...ITEMS, ...FORM_ITEMS]
    expect(new Set(all.map((i) => i.id)).size).toBe(all.length)
  })
  it('bøjningsskemaet indgår ikke i status', () => {
    expect(ITEMS.some((i) => i.kind === 'verb')).toBe(false)
  })
  it('sætningerne er gyldige', () => {
    const verbs = new Map(VERBS.map((v) => [v.inf, v]))
    for (const [inf, tenses] of Object.entries(SENTENCES)) {
      const v = verbs.get(inf)
      expect(v, inf).toBeDefined()
      for (const [tense, list] of Object.entries(tenses)) {
        expect(['presente', 'passato', 'imperfetto', 'futuro', 'condizionale']).toContain(tense)
        for (const [p, it, da, g] of list) {
          const where = `${inf} ${tense}: ${it}`
          expect(it.split('___'), where).toHaveLength(2)
          expect(p, where).toBeGreaterThanOrEqual(0)
          expect(p, where).toBeLessThanOrEqual(5)
          expect(da.length, where).toBeGreaterThan(0)
          if (g) expect(tense === 'passato' && v!.aux === 'essere', where).toBe(true)
        }
      }
    }
    for (const i of ITEMS) {
      expect(i.answers.length, i.id).toBeGreaterThan(0)
      if (i.kind === 'sentence') expect(i.full.includes('___'), i.id).toBe(false)
    }
  })
  it('danner sætningssvar korrekt', () => {
    expect(get('vs:andare:passato:1').answers).toEqual(['è andato'])
    expect(get('vs:essere:passato:1').answers).toEqual(['è stata'])
    expect(get('vs:andare:passato:0').answers).toEqual(['sono andato', 'sono andata'])
    expect(get('vs:alzarsi:passato:0').display).toBe('mi sono alzato/a')
    expect(get('vs:alzarsi:presente:0').answers).toEqual(['mi alzo'])
    expect(get('vs:vedere:passato:0').answers).toEqual(['ho visto', 'ho veduto'])
    const s = get('vs:fare:futuro:1')
    expect(s.kind === 'sentence' && s.full).toBe('Domani farà bel tempo.')
  })
  it('har 6 former per verbum og tid', () => {
    for (const v of VERBS) {
      for (const t of ['presente', 'imperfetto', 'futuro', 'condizionale'] as const) {
        expect(v[t].trim().split(/\s+/), `${v.inf} ${t}`).toHaveLength(6)
      }
    }
  })
  it('alle hul-øvelser har præcis ét hul', () => {
    for (const i of ITEMS) if (i.kind === 'gap') expect(i.task.split('___'), i.id).toHaveLength(2)
  })
  it('danner passato prossimo korrekt', () => {
    expect(get('v:andare:passato:3').answers).toEqual(['siamo andati', 'siamo andate'])
    expect(get('v:mangiare:passato:0').answers).toEqual(['ho mangiato'])
    expect(get('v:alzarsi:passato:2').display).toBe('si è alzato/a')
    expect(get('v:vedere:passato:1').answers).toEqual(['hai visto', 'hai veduto'])
    expect(get('v:alzarsi:presente:0').answers).toEqual(['mi alzo'])
  })
})

describe('checkAnswer', () => {
  it('godtager rigtige svar uanset store bogstaver og mellemrum', () => {
    expect(checkAnswer(get('v:essere:futuro:0'), '  Sarò ').correct).toBe(true)
    expect(checkAnswer(get('v:andare:passato:0'), 'sono andata').correct).toBe(true)
    expect(checkAnswer(get('pr:c7'), 'gliel’ho').correct).toBe(true)
  })
  it('accentfejl tæller som fejl', () => {
    expect(checkAnswer(get('v:essere:futuro:0'), 'saro')).toEqual({ correct: false, errorType: 'accent' })
  })
  it('genkender forkert hjælpeverbum og endelse', () => {
    expect(checkAnswer(get('v:andare:passato:0'), 'ho andato').errorType).toBe('auxiliary')
    expect(checkAnswer(get('v:mangiare:passato:0'), 'sono mangiato').errorType).toBe('auxiliary')
    expect(checkAnswer(get('v:mangiare:passato:0'), 'ho mangiata').errorType).toBe('agreement')
    expect(checkAnswer(get('v:andare:passato:3'), 'siamo andato').errorType).toBe('agreement')
  })
  it('genkender præposition med/uden artikel', () => {
    expect(checkAnswer(get('pp:a6'), 'a').errorType).toBe('article')
    expect(checkAnswer(get('pp:in1'), 'nel').errorType).toBe('article')
    expect(checkAnswer(get('pp:a6'), 'in').errorType).toBe('other')
  })
})

describe('srs', () => {
  const now = 1_000_000_000_000
  const DAY = 86_400_000
  it('rykker op ved rigtigt og ned ved forkert', () => {
    let p = review(undefined, 'x', true, now)
    expect(p.box).toBe(1)
    expect(p.due).toBe(now + INTERVAL_DAYS[1] * DAY)
    p = review(p, 'x', true, now)
    expect(p.box).toBe(2)
    p = review(p, 'x', false, now, 'other')
    expect(p).toMatchObject({ box: 0, due: now, wrong: 1, lastError: 'other' })
  })
  it('blander nye øvelser på skift mellem grupper', () => {
    expect(roundRobin(['a1', 'a2', 'a3', 'b1', 'b2'], (x) => x[0])).toEqual(['a1', 'b1', 'a2', 'b2', 'a3'])
  })
  it('tager de næste i rækkefølge i en lektion', () => {
    const pool = ITEMS.filter((i) => i.sub === 'numeri')
    const ids = buildSession(pool, {}, now, { maxNew: 12, inOrder: true }).map((i) => i.id).sort()
    expect(ids).toEqual(pool.slice(0, 12).map((i) => i.id).sort())
  })
  it('tager forfaldne øvelser før nye', () => {
    const pool = ITEMS.filter((i) => i.area === 'preposizioni')
    const progress = { [pool[5].id]: { itemId: pool[5].id, box: 1, due: now - 1, correct: 1, wrong: 0 } }
    const s = buildSession(pool, progress, now, { size: 5, maxNew: 2 })
    expect(s.map((i) => i.id)).toContain(pool[5].id)
    expect(s).toHaveLength(3)
  })
})

describe('præpositioner', () => {
  const now = Date.now()
  const pool = ITEMS.filter((i) => i.area === 'preposizioni')
  it('har mindst 15 øvelser per præposition og unikke id’er', () => {
    expect(new Set(pool.map((i) => i.id)).size).toBe(pool.length)
    for (const sub of ['a', 'in', 'di', 'da', 'su', 'per', 'con', 'tra', 'tunge']) {
      expect(pool.filter((i) => i.sub === sub).length, sub).toBeGreaterThanOrEqual(15)
    }
    for (const i of pool) if (i.kind === 'gap') expect(i.task.split('___'), i.id).toHaveLength(2)
  })
  it('artiklen står aldrig synligt efter hullet, for den afslører præpositionen', () => {
    for (const i of pool) if (i.kind === 'gap') expect(i.task, i.id).not.toMatch(/___ ?(?:(?:il|lo|la|i|gli|le) |l['’])/i)
    expect(checkAnswer(get('pp:c5'), 'con la').correct).toBe(true)
    expect(checkAnswer(get('pp:c5'), 'con').errorType).toBe('article')
    expect(checkAnswer(get('pp:p4'), 'per l’').correct).toBe(true)
    expect(checkAnswer(get('pp:t3'), 'fra la').correct).toBe(true)
  })
  it('nye øvelser kommer fra alle præpositioner, ikke kun de første', () => {
    const subs = new Set<string>()
    for (let n = 0; n < 20; n++) {
      for (const i of buildSession(pool, {}, now, { maxNew: 8, interleaveBy: (x) => x.sub })) subs.add(i.sub)
    }
    expect([...subs].sort()).toEqual(['a', 'con', 'da', 'di', 'in', 'per', 'su', 'tra', 'tunge'])
  })
  it('ord på -ista godtager begge køn, når sætningen ikke viser kønnet', () => {
    for (const a of ['dal', 'dalla']) expect(checkAnswer(get('pp:da23'), a).correct, a).toBe(true)
    expect(prepFeedback(get('pp:da23'), 'dalla', true).contraction).toBe('Sammentrækning: dalla = da + la')
    // Kun sammentrækninger med synlig ental-artikel lige foran et ord på -ista er tvetydige.
    for (const i of pool) {
      if (i.kind !== 'gap' || !/___ \w+ista\b/.test(i.task) || !/^(al|del|dal|sul|nel)(la)?$/.test(i.display)) continue
      expect(i.answers.length, i.id).toBeGreaterThan(1)
    }
  })
  it('skelner mellem da … a (hele perioden) og tra … e (et tidspunkt imellem)', () => {
    const yours = (id: string, input: string) => prepFeedback(get(`pp:${id}`), input, false).yours
    expect(yours('da43', 'fra le')).toMatch(/Dansk «fra» hedder da/)
    expect(yours('da43', 'tra le')).toMatch(/følges af e: tra le otto e le dodici/)
    expect(yours('da45', 'tra')).toMatch(/tra marzo e maggio/)
    expect(yours('t4', 'dalle')).toMatch(/starten på en hel periode/)
    // Den, der står efter hullet, skal passe: a/al/alle efter da, og e efter tra.
    for (const id of ['da43', 'da44', 'da45', 'da46', 'da48', 'da49', 'da50']) expect((get(`pp:${id}`) as { task: string }).task, id).toMatch(/ (?:a|al|alle) /)
    for (const id of ['t4', 't21', 't22']) expect((get(`pp:${id}`) as { task: string }).task, id).toMatch(/ e le /)
  })
  it('tunge præpositioner: godtager varianter og forklarer det, der mangler', () => {
    const h = (id: string, input: string) => prepFeedback(get(`pp:${id}`), input, checkAnswer(get(`pp:${id}`), input).correct)
    for (const a of ['sotto il', 'sotto al']) expect(checkAnswer(get('pp:h3'), a).correct, a).toBe(true)
    expect(checkAnswer(get('pp:h8'), 'davanti').errorType).toBe('article')
    expect(h('h8', 'davanti').yours).toBe('Du har fat i det rigtige ord, «davanti», men her hedder det «davanti al».')
    expect(h('h8', 'davanti al').contraction).toBe('Sammentrækning: davanti al = davanti a + il')
    expect(h('h8', 'al').yours).toMatch(/i biografen/)
    expect(h('h22', 'prima delle').contraction).toBe('Sammentrækning: prima delle = prima di + le')
    expect(h('h3', 'sopra il').yours).toBe('Du skrev «sopra il». «sopra» betyder «over». Det passer ikke her.')
    expect(h('h16', 'in').yours).toBe('Du skrev «in». Det kan også bruges her, men så hedder det «nel».')
    expect(h('h16', 'nel').contraction).toBe('Sammentrækning: nel = in + il')
    expect(h('a1', 'a').use?.examples.length).toBeGreaterThan(1)
  })
  it('forklarer sammentrækning og den forkerte præposition', () => {
    expect(splitArticulated('nella')).toBe('in + la')
    expect(splitArticulated('sullo')).toBe('su + lo')
    expect(splitArticulated('agli')).toBe('a + gli')
    expect(splitArticulated('per')).toBeUndefined()
    const fb = prepFeedback(get('pp:a13'), 'in', false)
    expect(fb.yours).toBe('Du skrev «in». Det bruges mest om lande og landsdele, transportmidler uden artikel (in macchina) og at være inde i noget. Det passer ikke her.')
    expect(fb.rules?.[0]).toBe('byer og små øer (a Roma, a Ustica)')
    expect(prepFeedback(get('pp:p26'), 'in', false).yours).toMatch(/normalt tager in: andiamo in Sicilia\. Men partire/)
    expect(prepFeedback(get('pp:p2'), 'a', false).yours).toMatch(/Byer tager normalt a.*Men partire/)
    expect(prepFeedback(get('pp:p12'), 'a', false).yours).toMatch(/a efter bestemte verber.*andare og venire/)
    expect(prepFeedback(get('pp:a18'), 'per', false).yours).toMatch(/per «for at»/)
    expect(ITEMS.filter((i) => i.id.startsWith('pp:') && beforeInfinitive(i)).map((i) => i.id.slice(3)).join(' ')).toBe(
      'a9 a18 a19 a40 a41 a42 a43 di7 di15 di16 di24 di25 di26 di27 di28 di29 di41 di43 di44 da7 da16 da31 da34 p6 p7 p12 p22 p24 p35')
    expect(get('pp:in20').answers).toEqual(['nel', 'sul'])
    expect(prepFeedback(get('pp:in20'), 'sul', true).contraction).toBe('Sammentrækning: sul = su + il')
    expect(prepFeedback(get('pp:a19'), 'da', false).yours).toMatch(/Marco selv er det, der skal flyttes/)
    expect(prepFeedback(get('pp:a18'), 'da', false).yours).toMatch(/hører til ordet lige før/)
    expect(prepFeedback(get('pp:p25'), 'il', true).contraction).toBe('Her står kun artiklen «il», uden præposition.')
    expect(prepFeedback(get('pp:a18'), 'di', false).contraction).toBeUndefined()
    expect(prepFeedback(get('pp:di5'), 'sul', false).yours).toMatch(/leggo qualcosa su Palermo.*parlare tager normalt di/)
    expect(prepFeedback(get('pp:in10'), 'con', false).yours).toBe('Du skrev «con». Det kan også bruges her, men så hedder det «con il».')
    expect(prepFeedback(get('pp:in15'), "d'", true).contraction).not.toMatch(/artiklen/)
    // En særlig note til et forkert svar må aldrig stå ved en præposition, der også godtages.
    for (const i of ITEMS) {
      if ('wrong' in i && i.wrong) for (const w of Object.keys(i.wrong)) expect(i.answers.map((a) => prepBase(normalize(a))), i.id).not.toContain(w)
    }
    const park = prepFeedback(get('pp:p18'), 'tra', false)
    expect(park.contraction).toBe('per + il skrives hver for sig.')
    expect(park.yours).toContain('«mellem»')
    expect(prepFeedback(get('pp:c5'), 'con', false).yours).toBe('Præpositionen «con» er rigtig, men artiklen mangler.')
    expect(prepFeedback(get('pp:p11'), 'in la', false).yours).toMatch(/^Du skrev «in la» \(skrives sammen: nella\)\. «in» bruges/)
    // Et bestemt transportmiddel: reglens svar (in) får ret først, og «nella» forklares for sig.
    expect(prepFeedback(get('pp:c5'), 'in', false).yours).toMatch(/^Du skrev «in»\. Det er rigtigt tænkt/)
    expect(prepFeedback(get('pp:c17'), 'in', false).yours).toContain('hvilket tog')
    expect(prepFeedback(get('pp:c5'), 'in la', false).yours).toMatch(/^Du skrev «in la» \(skrives sammen: nella\)\. Nella mia macchina/)
    expect(prepFeedback(get('pp:in19'), 'in la', false).yours).toBe('Du skrev «in la», men det skrives sammen: nella.')
    expect(prepFeedback(get('pp:c4'), 'col', true).contraction).toBe('Sammentrækning: col = con + il')
    expect(prepFeedback(get('pp:p1'), 'per', true).contraction).toBeUndefined()
    expect(prepFeedback(get('pp:p18'), 'nella', false).yours).toMatch(/^Du skrev «nella» \(in \+ la\)\. «in» bruges/)
    expect(prepFeedback(get('pp:in19'), 'nella', true).contraction).toBe('Sammentrækning: nella = in + la')
  })
})

describe('pronominer', () => {
  const yours = (id: string, input: string) => pronounFeedback(get(`pr:${id}`), input, checkAnswer(get(`pr:${id}`), input).correct).yours
  it('forklarer det pronomen, brugeren skrev', () => {
    expect(yours('i2', 'la')).toMatch(/«la» er akkusativ, hunkøn ental.*Her skal det være «le»/)
    expect(yours('c1', 'gli lo')).toBe('Du skrev «gli lo». Gli + lo skrives i ét ord: glielo.')
    expect(yours('c1', 'glie lo')).toBe('Du skrev «glie lo». Det skrives i ét ord: glielo.')
    expect(yours('c4', 'ti lo')).toBe('Du skrev «ti lo». Ti bliver til te foran lo: te lo.')
    expect(yours('c4', 'lo ti')).toMatch(/Rækkefølgen er omvendt/)
    expect(yours('c4', 'me lo')).toBe('Du skrev «me lo». «me lo» er mi + lo. Her skal det være «te lo».')
    expect(yours('b1', 'mi')).toMatch(/sammen med et verbum/)
    expect(yours('b1', 'me')).toBeUndefined()
  })
  it('forklarer fejl med piacere', () => {
    expect(yours('i20', 'lo piace')).toBe('Du skrev «lo piace». «lo» er akkusativ, men med piacere står personen i dativ → gli.')
    expect(yours('i24', 'gli piacciono')).toMatch(/følger det, man kan lide, ikke personen/)
    expect(yours('i25', 'mi piace')).toMatch(/flertal, så verbet hedder piacciono/)
    expect(yours('i25', 'piacciono')).toMatch(/Pronomenet mangler/)
    expect(yours('i30', 'ha piaciuto')).toMatch(/essere, ikke avere/)
    expect(yours('i21', 'a te piace')).toBeUndefined()
  })
  it('forklarer fejl i possessive pronominer', () => {
    expect(yours('po11', 'il mio')).toBe('Du skrev «il mio». Ordet er rigtigt, men her skal der ingen artikel stå: mio.')
    expect(yours('po1', 'mio')).toMatch(/artiklen mangler: il mio/)
    expect(yours('po5', 'il suo')).toMatch(/passe til det, der ejes: la sua/)
    expect(yours('po7', 'la vostra')).toMatch(/«vostra» betyder jeres/)
    expect(yours('po3', 'mie')).toMatch(/passe til det, der ejes: i miei/)
    expect(yours('po22', 'il')).toBeUndefined()
  })
  it('godtager begge pladser og begge skrivemåder', () => {
    for (const [id, a] of [['m11', 'comprarlo'], ['m11', 'lo comprare'], ['d17', 'l’aspetto'], ['d17', 'lo aspetto'], ['l5', 'Lei'], ['e5', 'ce l’hai']]) {
      expect(checkAnswer(get(`pr:${id}`), a).correct, `${id} ${a}`).toBe(true)
    }
    expect(checkAnswer(get('pr:b16'), 'se').errorType).toBe('accent')
  })
})

describe('checkAnswer i sætninger', () => {
  it('genkender hjælpeverbum og køn i sætninger', () => {
    expect(checkAnswer(get('vs:andare:passato:1'), 'è andato').correct).toBe(true)
    expect(checkAnswer(get('vs:andare:passato:1'), 'ha andato').errorType).toBe('auxiliary')
    expect(checkAnswer(get('vs:essere:passato:1'), 'è stato').errorType).toBe('agreement')
  })
})
