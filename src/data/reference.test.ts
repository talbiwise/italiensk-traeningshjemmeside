import { describe, expect, it } from 'vitest'
import { ESSERE_GROUPS, IRREGULAR_VERBS, PREP_EXAMPLES, PREP_RULES, PRONOUN_TABLE } from './reference'
import { PREP_PHRASES, PREP_SHORT } from './prepositionGuide'
import { PREP_SUBS } from './prepositions'
import { PREP_USES } from './prepUses'
import { INFINITIVE_VERBS, VERB_CATEGORIES, VERB_RULE_TIP, revealsTip, isException } from './infinitiveVerbs'
import { PRONOUN_SUBS } from './pronouns'
import { PRONOUN_HELP, PRONOUN_SECTIONS } from './pronounGuide'
import { PRONOUN_USES, pronounHelpSub } from './pronounUses'
import { AGENT_PAIR, DA_TRA_PAIRS, VERB_PAIRS } from './verbPairs'
import { TENSE_INTROS } from './tenses'
import { ITEMS } from '../lib/items'

describe('opslagsdata', () => {
  it('har 50 forskellige uregelmæssige verber', () => {
    expect(IRREGULAR_VERBS).toHaveLength(50)
    expect(new Set(IRREGULAR_VERBS.map((v) => v.inf)).size).toBe(50)
  })

  it('presente har 6 former, når den er angivet', () => {
    for (const v of IRREGULAR_VERBS) {
      if (!v.presente) continue
      const forms = v.presente.includes(',') ? v.presente.split(',') : v.presente.split(' ')
      expect(forms, v.inf).toHaveLength(6)
    }
  })

  it('essere-verber i listen findes i essere-grupperne', () => {
    const all = new Set(ESSERE_GROUPS.flatMap((g) => g.verbs.map((v) => v.inf)))
    for (const v of IRREGULAR_VERBS.filter((v) => v.aux !== 'avere')) {
      expect(all.has(v.inf), v.inf).toBe(true)
    }
  })

  it('participiet er det samme i begge lister', () => {
    const essere = new Map(ESSERE_GROUPS.flatMap((g) => g.verbs.map((v) => [v.inf, v.participio])))
    for (const v of IRREGULAR_VERBS) {
      if (essere.has(v.inf)) expect(essere.get(v.inf), v.inf).toBe(v.participio)
    }
  })

  it('alle verber i tidernes tabeller har en dansk betydning', () => {
    const known = new Set(IRREGULAR_VERBS.map((v) => v.inf))
    for (const intro of Object.values(TENSE_INTROS)) {
      for (const [inf] of intro.irregular) expect(known.has(inf), inf).toBe(true)
    }
  })

  it('participierne i passato-tabellen svarer til listen', () => {
    const part = new Map(IRREGULAR_VERBS.map((v) => [v.inf, v.participio]))
    for (const [inf, form] of TENSE_INTROS.passato.irregular) expect(form, inf).toBe(part.get(inf))
  })
})

describe('refleksive verber', () => {
  it('har unikke id’er, ét hul og svar, der starter med det rigtige pronomen', async () => {
    const { buildReflexiveItems, REFL_SENTENCES } = await import('./reflexives')
    const items = buildReflexiveItems()
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length)
    for (const i of items) {
      expect(i.task.split('___'), i.id).toHaveLength(2)
      expect(i.answers.length, i.id).toBeGreaterThan(0)
      for (const a of i.answers) expect(a, i.id).toMatch(/\b(mi|ti|si|ci|vi)\b|(mi|ti|si|ci|vi)$/)
    }
    const s = REFL_SENTENCES.find((x) => x.id === 'pp3')!
    expect(items.find((i) => i.id === s.id)!.answers).toEqual(['si è seduta'])
    expect(items.find((i) => i.id === 'i1')!.answers).toEqual(['devo alzarmi', 'mi devo alzare'])
    expect(items.find((i) => i.id === 'pp1')!.answers).toEqual(['mi sono alzato', 'mi sono alzata'])
  })
})

describe('præpositioner på hjælpesiden', () => {
  it('har et afsnit med regel for hver præposition, og udtrykkene hører til et af dem', () => {
    const keys = PREP_EXAMPLES.map((e) => e.prep.split('/')[0])
    expect([...keys, 'tunge'].sort()).toEqual(Object.keys(PREP_SUBS).sort())
    for (const k of keys) expect(PREP_RULES.some((r) => r.startsWith(`${k}:`)), k).toBe(true)
    expect(Object.keys(PREP_SHORT).sort()).toEqual([...keys].sort())
    for (const k of Object.keys(PREP_PHRASES)) expect(keys).toContain(k)
  })
  it.each([['preposizioni', PREP_USES], ['pronomi', PRONOUN_USES]] as const)('hver øvelse i %s har netop én regel med mindst to andre eksempler', (area, uses) => {
    const ids = uses.flatMap((u) => u.ids.split(' '))
    expect(new Set(ids).size).toBe(ids.length)
    const pool = ITEMS.filter((i) => i.area === area)
    expect([...ids].sort()).toEqual(pool.map((i) => i.id.slice(3)).sort())
    const tasks = new Set(pool.map((i) => ('task' in i ? i.task.replace('___', i.display) : '')))
    for (const u of uses) {
      expect(u.examples.length, u.rule).toBeGreaterThanOrEqual(2)
      for (const [it] of u.examples) expect(tasks.has(it), it).toBe(false)
    }
  })
  it('bruger samme fagord overalt', () => {
    const files = import.meta.glob(['../**/*.{ts,tsx}', '!../**/*.test.ts'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>
    expect(Object.keys(files).length).toBeGreaterThan(20)
    for (const [file, text] of Object.entries(files)) {
      expect(text.match(/forholdsord|udsagnsord|stedord|substantiv|adjektiv|infinitiv(?!e)\p{L}*|infinitiven\p{L}*/giu), file).toBeNull()
    }
  })
})

describe('pronominer på hjælpesiden', () => {
  it('viser den og det ved både lo og la, og dem ved både li og le', () => {
    for (const p of ['li', 'le']) expect(PRONOUN_TABLE.rows.some((r) => r[1] === p && /dem/.test(r[0])), p).toBe(true)
    for (const p of ['lo', 'la']) expect(PRONOUN_TABLE.rows.some((r) => r[1] === p && /den, det/.test(r[0])), p).toBe(true)
  })
  it('hver del af pronominerne har et afsnit', () => {
    const sections = PRONOUN_SECTIONS.map((s) => s.id)
    for (const sub of Object.keys(PRONOUN_SUBS)) expect(sections, sub).toContain(PRONOUN_HELP[sub]?.section)
  })
  it('alle øvelser har netop ét hul', () => {
    for (const i of ITEMS) if (i.area === 'pronomi' && i.kind === 'gap') expect(i.task.split('___'), i.id).toHaveLength(2)
  })
})

describe('forklaringer', () => {
  it('hver forklaring til pronominer, refleksive verber og præpositioner nævner det rigtige svar', () => {
    const norm = (x: string) => x.toLowerCase().replace(/’/g, "'")
    for (const i of ITEMS.filter((x) => ['pronomi', 'riflessivi', 'preposizioni'].includes(x.area))) {
      expect(norm(i.explain), i.id).toContain(norm(i.answers[0]))
    }
  })
})

describe('verbumpar', () => {
  it('hjælpesiden viser da over for tra, med fremtiden først', () => {
    expect(DA_TRA_PAIRS.map((p) => p.title)).toEqual(['Da eller tra om fremtiden?', 'Da eller tra om tid?', 'Da eller tra om steder?', 'Da, tra eller per om tid?'])
  })
  it('alle øvelser om agens i passiv viser da over for a', () => {
    const passive = ITEMS.filter((i) => i.kind === 'gap' && i.area === 'preposizioni' && /agens/.test(i.explain ?? ''))
    expect(passive.map((i) => i.id).sort()).toEqual(AGENT_PAIR.ids.split(' ').sort())
  })
  it('hvert par hører til øvelser, der findes, og en øvelse har højst ét par', () => {
    const items = new Map(ITEMS.map((i) => [i.id, i]))
    const ids = VERB_PAIRS.flatMap((p) => p.ids.split(' '))
    for (const id of ids) expect(items.has(id), id).toBe(true)
    expect(new Set(ids).size).toBe(ids.length)
  })
  it('alle øvelser med da, tra eller per om tid forklarer forskellen', () => {
    const shown = new Map(VERB_PAIRS.flatMap((p) => p.ids.split(' ').map((id) => [id, p.title] as const)))
    const N = '(?:un[ao]?|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|quanto|\\d+)'
    const time = new RegExp(`___ ?(?:${N}[ ’]?(?:minut|or[ae]|giorn[oi]|settiman|mes|ann|tempo)|mezz’ora|poco|domani|mezzogiorno|lunedì a |marzo|(?:una|sette|otto|cinque|dieci) (?:alle|e le)|sette\\.|\\d+)`)
    let n = 0
    for (const i of ITEMS) {
      if (i.kind !== 'gap' || !/^(?:da|dal|dalle|dall'|tra|fra|per)(?: |$)/.test(i.display) || !time.test(i.task)) continue
      n++
      expect(shown.get(i.id), `${i.id} ${i.task}`).toMatch(/om (tid|fremtiden)\?$/)
    }
    expect(n).toBe([...shown.values()].filter((x) => /om (tid|fremtiden)\?$/.test(x)).length)
  })
  it('alle øvelser med telefonare, og med chiamare om at ringe til nogen, viser forskellen', () => {
    const shown = new Set(VERB_PAIRS[0].ids.split(' '))
    for (const i of ITEMS) {
      if (i.kind !== 'gap' || !['preposizioni', 'pronomi'].includes(i.area)) continue
      if (/ring(er|e)? til|ring til/i.test(i.da)) expect(shown.has(i.id), i.id).toBe(true)
    }
  })
})

describe('pronominer forklarer det, man selv skal vælge', () => {
  const pool = ITEMS.filter((i) => i.area === 'pronomi' && i.kind === 'gap')
  const PRON = '(?:mi|ti|si|ci|vi|lo|la|li|le|gli|ne|me|te|se|ce|ve|glie)'
  const onlyPronoun = (a: string) => new RegExp(`^${PRON}(?: ?${PRON})*$`).test(a)
  const place = /hæftes|(?:pronomenet|pronominerne|begge)[^.:]*(?:står|stå|sættes) (?:foran|bagpå)/i

  it('reglen og forklaringen handler ikke om pladsen, når den er givet i opgaven', () => {
    for (const i of pool.filter((x) => onlyPronoun(x.answers[0]))) {
      const use = PRONOUN_USES.find((u) => u.ids.split(' ').includes(i.id.slice(3)))!
      expect(use.rule, i.id).not.toMatch(place)
      if (i.sub !== 'espressioni') expect(i.explain, i.id).not.toMatch(place)
      expect(pronounHelpSub(i), i.id).not.toMatch(/infinito|imperativo/)
    }
  })
  it('forklaringen siger køn og tal, når svaret er lo, la, li eller le', () => {
    for (const i of pool) {
      if (!('source' in i) || !i.source || !/(?:^|\W|glie|me|te|ce|ve|se)(?:lo|la|li|le)$/.test(i.answers[0]) || i.id === 'pr:d18') continue
      expect(i.explain, i.id).toMatch(/hankøn|hunkøn|en mand|en kvinde|De/i)
    }
  })
})

describe('100 verber foran et andet verbum', () => {
  it('er 100, alfabetiske og uden gentagelser', () => {
    const verbs = INFINITIVE_VERBS.map(([v]) => v)
    expect(verbs).toHaveLength(100)
    expect(new Set(verbs).size).toBe(100)
    expect(verbs).toEqual([...verbs].sort((a, b) => a.localeCompare(b, 'it')))
  })
  it('huskereglens undtagelse passer med tabellen', () => {
    const [verb, prep] = VERB_RULE_TIP[0].split(' ')
    const row = INFINITIVE_VERBS.find(([v]) => v === verb)!
    expect(row[1]).toBe(prep)
    expect(isException(row)).toBe(true)
    expect(revealsTip('Cerco ___ dormire.')).toBe(true)
    expect(revealsTip('Esco ___ comprare il latte.')).toBe(false)
  })
  it('har en kategori ved hvert verbum, og kun få undtagelser', () => {
    for (const c of VERB_CATEGORIES) expect(INFINITIVE_VERBS.filter((v) => v[3] === c.id).length, c.title).toBeGreaterThan(3)
    expect(INFINITIVE_VERBS.filter(isException).map(([v]) => v)).toEqual(['avere', 'cercare', 'divertirsi', 'insistere', 'rinunciare', 'sforzarsi', 'tentare'])
  })
  it('siger det samme som øvelserne', () => {
    const prep = new Map(INFINITIVE_VERBS.map(([v, p]) => [v, p.split(' / ')]))
    for (const [v, p] of [['imparare', 'a'], ['cominciare', 'a'], ['aiutare', 'a'], ['continuare', 'a'], ['riuscire', 'a'], ['venire', 'a'], ['andare', 'a'], ['uscire', 'a'], ['uscire', 'per'],
      ['finire', 'di'], ['cercare', 'di'], ['decidere', 'di'], ['dimenticare', 'di'], ['sperare', 'di'], ['chiedere', 'di'], ['dire', 'di'], ['ricordarsi', 'di'], ['avere voglia', 'di'], ['smettere', 'di']]) {
      expect(prep.get(v), v).toContain(p)
    }
  })
})
