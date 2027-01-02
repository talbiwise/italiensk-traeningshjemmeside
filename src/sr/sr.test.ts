import { describe, expect, it } from 'vitest'
import { ITEMS } from '../lib/items'
import { checkReply } from '../lib/reply'
import { LANGUAGES } from '../lib/levels'
import { checkSr, partsOf, readSr, solvedText, srHint, yours } from './check'
import { SR_AREAS, SR_ITEM_BY_ID, SR_ITEMS } from './items'
import { LETTERS, lettersIn, toCyrillic, toLatin } from './script'
import { glossOf } from './lexicon'
import { SR_CHAPTERS } from './stories'
import { SR_TALKS } from './talks'
import { SR_UNITS } from './units'
import { formsOf, SR_VERBS } from './verbs'
import { SR_HERO, srAreaPhoto, srEndPhoto, srHeroSrc, srStoryPhoto, srTalkPhoto } from './photos'

const item = (id: string) => SR_ITEM_BY_ID.get(id)!
const words = (s: string) => s.toLowerCase().match(/\p{L}+/gu) ?? []

describe('de to alfabeter', () => {
  it('har 30 bogstaver og kan oversættes begge veje', () => {
    expect(LETTERS).toHaveLength(30)
    expect(toCyrillic('Ljubav, njihov džep i đak!')).toBe('Љубав, њихов џеп и ђак!')
    expect(toLatin('Љубав, њихов џеп и ђак!')).toBe('Ljubav, njihov džep i đak!')
    for (const i of SR_ITEMS) expect(toLatin(toCyrillic(i.display)), i.id).toBe(i.display)
    for (const l of LETTERS) expect(toLatin(toCyrillic(l.word[0])), l.cyr).toBe(l.word[0])
  })
  it('ordene i hver gruppe bruger de rigtige bogstaver', () => {
    for (const i of SR_ITEMS.filter((x) => x.read)) {
      const kinds = new Set(lettersIn(i.display).map((l) => l.kind))
      if (i.sub === 'kendte') expect([...kinds], i.id).toEqual(['same'])
      if (i.sub === 'snyder') { expect(kinds.has('trap'), i.id).toBe(true); expect(kinds.has('new'), i.id).toBe(false) }
      if (i.sub === 'nye') expect(kinds.has('new'), i.id).toBe(true)
    }
    const shown = new Set(SR_ITEMS.filter((x) => x.read).flatMap((i) => lettersIn(i.display).map((l) => l.lat)))
    expect(LETTERS.map((l) => l.lat).filter((l) => !shown.has(l))).toEqual([])
  })
})

describe('serbiske øvelser', () => {
  it('har unikke id’er, som ikke blandes med de italienske', () => {
    expect(new Set(SR_ITEMS.map((i) => i.id)).size).toBe(SR_ITEMS.length)
    expect(SR_ITEMS.every((i) => i.id.startsWith('sr:'))).toBe(true)
    expect(ITEMS.some((i) => i.id.startsWith('sr:'))).toBe(false)
  })
  it('har ét hul, en forklaring, et niveau og en del, der vises', () => {
    for (const i of SR_ITEMS) {
      expect(i.task.split('___').length, i.id).toBe(i.read ? 1 : 2)
      expect(i.explain.length, i.id).toBeGreaterThan(8)
      expect(LANGUAGES.sr.levels, i.id).toContain(i.level)
      const a = SR_AREAS.find((x) => x.id === i.area)!
      if (Object.keys(a.subs).length > 0) expect(a.subs[i.sub], i.id).toBeTruthy()
      for (const s of [i.task, ...i.answers]) expect(s, i.id).not.toMatch(i.read ? /[wxyq]/i : /[wxyqåæø]/i)
    }
  })
  it('hjælpen røber ikke svaret', () => {
    for (const i of SR_ITEMS.filter((x) => !x.read && x.sub !== 'lyde')) {
      const h = srHint(i)
      const own = words(i.display)
      if (i.verb) expect(h.table!.rows.flat(), i.id).not.toContain(i.display)
      else if (own.length === 1 && own[0].length > 2 && glossOf(own[0])?.da !== own[0]) expect(words(h.short ?? ''), i.id).not.toContain(own[0])
    }
  })
  it('tjekker svar: begge alfabeter, tegn og afskrift', () => {
    expect(checkSr(item('sr:po:noc'), 'noć').correct).toBe(true)
    expect(checkSr(item('sr:po:noc'), 'Ноћ.').correct).toBe(true)
    expect(checkSr(item('sr:po:noc'), 'noc').errorType).toBe('accent')
    expect(checkSr(item('sr:po:noc'), 'noč').errorType).toBe('accent')
    expect(checkSr(item('sr:po:vidjenja'), 'vidjenja').errorType).toBe('accent')
    expect(partsOf(item('sr:po:noc'), 'noc', { correct: false, errorType: 'accent' })!.map((p) => p.ok)).toEqual([true, true, false])
    expect(checkSr(item('sr:sl:reka'), 'река').correct).toBe(false)
    expect(checkSr(item('sr:sl:reka'), 'reka').correct).toBe(true)
    expect(yours(item('sr:sl:reka'), 'peka')).toContain('Р')
    expect(yours(item('sr:bi:sam:iz-danske'), 'si')).toBe('«si» er formen for «du». Her er det «jeg».')
    expect(yours(item('sr:bi:pitanja:da-jesam'), 'sam')).toContain('korte form')
    const heard = item('sr:la:uho-mnozina:1') // Knjige su nove.
    expect(checkSr(heard, 'knjige su nove').correct).toBe(true)
    expect(checkSr(item('sr:la:uho-brojevi:2'), 'Sada je 7 sati.').correct).toBe(true)
    expect(partsOf(heard, 'knjige nove', { correct: false })!.map((p) => p.ok)).toEqual([true, true])
    expect(partsOf(heard, 'knjiga su nova', { correct: false })!.map((p) => p.ok)).toEqual([false, true, false])
    expect(JSON.stringify({ ...srHint(heard), letters: '' })).not.toMatch(/knjige/i)
    expect(solvedText(item('sr:po:dan'))).toBe('Dobar dan!')
    expect(solvedText(item('sr:ro:grad'))).toBe('jedan grad')
  })
})

describe('lektionerne', () => {
  it('har forklaring, eksempler og øvelser, og røber ikke svarene', () => {
    expect(new Set(SR_UNITS.map((u) => `${u.area}:${u.id}`)).size).toBe(SR_UNITS.length)
    for (const u of SR_UNITS) {
      expect(u.short.length, u.id).toBeGreaterThan(20)
      expect(u.items.length, u.id).toBeGreaterThanOrEqual(8)
      expect(u.examples.length, u.id).toBeGreaterThanOrEqual(1)
      expect(SR_AREAS.some((a) => a.id === u.area && a.subs[u.id]), u.id).toBe(true)
      const solved = new Set(u.items.map((i) => solvedText(i).toLowerCase()))
      for (const [s, da] of u.examples) { expect(solved.has(s.toLowerCase()), `${u.id}: ${s}`).toBe(false); expect(da, s).toBeTruthy() }
      if (u.table) for (const r of u.table.rows) expect(r.length, u.id).toBe(u.table.head.length)
      for (const i of u.items) {
        const own = words(i.display)
        if (own.length === 1 && own[0].length > 3 && !i.vocabulary) expect(words(`${i.tip ?? ''} ${u.tip ?? ''}`), i.id).not.toContain(own[0])
        if (i.base && SR_VERBS.has(i.base)) expect(formsOf(i.base, i.display), i.id).toBeTruthy()
      }
    }
  })
  it('ordene i et tema findes i ordlisten', () => {
    for (const u of SR_UNITS) for (const [w] of u.words) expect(glossOf(w), w).toBeTruthy()
  })
})

describe('hele rækker', () => {
  const unit = (area: string, id: string) => SR_UNITS.find((u) => u.area === area && u.id === id)!
  const shown = (u: (typeof SR_UNITS)[number]) => words(JSON.stringify([u.table, u.lists, u.words]))
  const asked = (u: (typeof SR_UNITS)[number]) => u.items.flatMap((i) => i.answers.flatMap(words))
  const has = (list: string[], all: string) => expect(all.split(' ').filter((w) => !list.includes(w))).toEqual([])
  it('tal, dage og måneder er komplette både i tabellen og i øvelserne', () => {
    const numbers = [unit('reci', 'brojevi'), unit('reci', 'veliki-brojevi')]
    const all = 'nula jedan dva tri četiri pet šest sedam osam devet deset jedanaest dvanaest trinaest četrnaest petnaest šesnaest sedamnaest osamnaest devetnaest dvadeset trideset četrdeset pedeset šezdeset sedamdeset osamdeset devedeset sto dvesta trista četiristo petsto šesto sedamsto osamsto devetsto hiljadu'
    has(numbers.flatMap(shown), all)
    has(numbers.flatMap(asked), all)
    const days = 'ponedeljak utorak sreda četvrtak petak subota nedelja'
    has(shown(unit('reci', 'dani')), days)
    has(asked(unit('reci', 'dani')).concat('sredu', 'subotu').map((w) => ({ sredu: 'sreda', subotu: 'subota', nedelju: 'nedelja' })[w] ?? w), days)
    const months = 'januar februar mart april maj jun jul avgust septembar oktobar novembar decembar'
    has(shown(unit('reci', 'meseci')), months)
    expect(months.split(' ').filter((m) => !asked(unit('reci', 'meseci')).some((w) => w.startsWith(m.slice(0, m.length > 4 ? -2 : undefined))))).toEqual([])
  })
  it('at være øves i alle personer', () => {
    const be = SR_ITEMS.filter((i) => i.area === 'biti').flatMap((i) => i.answers)
    has(be, 'sam si je smo ste su nisam nisi nije nismo niste nisu jesam jesi jeste jesmo jesu')
  })
})

describe('ordlisten', () => {
  it('har dansk til hvert ord i øvelserne, så hjælpen kan bruges fra begyndelsen', () => {
    for (const i of SR_ITEMS.filter((x) => !x.read && x.sub !== 'lyde')) {
      const own = i.answers.flatMap(words)
      expect(words(i.task).filter((w) => !glossOf(w) && !own.includes(w)), i.id).toEqual([])
    }
  })
})

describe('serbiske samtaler', () => {
  it('har alt med, og svarene passer til hjælp og forklaring', () => {
    expect(new Set(SR_TALKS.map((d) => d.id)).size).toBe(SR_TALKS.length)
    for (const d of SR_TALKS) {
      expect(d.turns.length, d.id).toBeGreaterThanOrEqual(3)
      for (const s of [d.title, d.da, d.who, d.setting, d.end.them, d.end.themDa, d.tip]) expect(s?.length, d.id).toBeGreaterThan(1)
      for (const t of d.turns) {
        for (const s of [t.them, t.themDa, t.cue, t.replyDa, t.explain]) expect(s?.length, `${d.id}: ${t.reply}`).toBeGreaterThan(1)
        expect(t.alts ?? [], `${d.id}: ${t.reply}`).not.toContain(t.reply)
        for (const s of [t.them, t.reply, ...(t.alts ?? [])]) expect(s, d.id).not.toMatch(/[wxyqåæø|[\]]/i)
      }
    }
  })
  it('har hjælp til hvert svar: alle ord med dansk, og hvordan det er bygget', () => {
    for (const t of SR_TALKS.flatMap((d) => d.turns)) {
      const listed = new Set(t.help!.words.map(([w]) => w.toLowerCase()))
      expect(words(t.reply).filter((w) => !listed.has(w)), t.reply).toEqual([])
      expect(t.help!.build!.length, t.reply).toBeGreaterThan(15)
      expect(t.help!.build!.toLowerCase(), t.reply).not.toContain(t.reply.toLowerCase().replace(/[.!?]$/, ''))
    }
  })
  it('hullet passer til svaret, og svaret godtages på begge alfabeter', () => {
    for (const d of SR_TALKS) {
      for (const t of d.turns) {
        const a = t.task.startsWith('___') ? t.answers[0][0].toUpperCase() + t.answers[0].slice(1) : t.answers[0]
        const full = t.task.replace(/([.!?] )___/, (_, p) => p + t.answers[0][0].toUpperCase() + t.answers[0].slice(1)).replace('___', a)
        expect(full.toLowerCase(), d.id).toBe(t.reply.toLowerCase())
        expect(checkReply(t, readSr(toCyrillic(t.reply))), t.reply).toBe('match')
      }
      expect(srTalkPhoto(d.photo), d.id).toBeTruthy()
    }
  })
})

describe('serbiske historier', () => {
  const count = (c: (typeof SR_CHAPTERS)[number], forms: string[]) => words(c.paragraphs.join(' ')).filter((w) => forms.includes(w)).length
  it('nøgleord står mindst 3 gange, og halvdelen kommer igen i næste kapitel', () => {
    SR_CHAPTERS.forEach((c, i) => {
      for (const k of c.keys) expect(count(c, k.forms), `${c.id} ${k.lemma}`).toBeGreaterThanOrEqual(3)
      const next = SR_CHAPTERS[i + 1]
      if (next?.level === c.level) expect(c.keys.filter((k) => count(next, k.forms) > 0).length, c.id).toBeGreaterThanOrEqual(c.keys.length / 2)
    })
  })
  it('hvert afsnit er oversat, hvert ord har en forklaring, og svaret er en form af nøgleordet', () => {
    for (const c of SR_CHAPTERS) {
      expect(c.translations).toHaveLength(c.paragraphs.length)
      const known = new Set([...Object.keys(c.words), ...c.keys.flatMap((k) => k.forms)].flatMap((f) => [f, ...words(f)]))
      expect(words(c.paragraphs.join(' ')).filter((w) => !known.has(w)), c.id).toEqual([])
      const text = c.paragraphs.join(' ').toLowerCase()
      expect(Object.keys(c.words).filter((w) => !text.includes(w)), c.id).toEqual([])
      expect(c.exercises).toHaveLength(c.keys.length)
      c.exercises.forEach((e, i) => { expect(c.keys[i].forms, e.task).toContain(e.answers[0]); expect(e.explain, e.task).toBeTruthy() })
      expect(c.facts && c.sources?.length, c.id).toBeTruthy()
      expect(c.photos.length, c.id).toBeGreaterThanOrEqual(2)
      for (const p of c.photos) { expect(srStoryPhoto(p.key).photo?.by, p.key).toBeTruthy(); expect(srStoryPhoto(p.key).src, p.key).toBeTruthy() }
    }
  })
  it('alle billeder findes', () => {
    for (const p of SR_HERO) expect(srHeroSrc(p.key), p.key).toBeTruthy()
    for (const a of SR_AREAS) { expect(srAreaPhoto(a.id), a.id).toBeTruthy(); expect(srEndPhoto([{ area: a.id }]), a.id).toBeTruthy() }
  })
})
