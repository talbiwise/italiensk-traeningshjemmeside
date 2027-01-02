import { MAX_BOX, type Progress, type ProgressMap } from './srs'

// Sprog og niveau. Valget gemmes som rækker i brugerens egen status, så det følger med på alle enheder:
// `lang:current` og `level:<sprog>`. Nummeret i listerne nedenfor står i `correct`, så rækkefølgen må ikke ændres.

export type Lang = 'it' | 'sr'
export type CefrLevel = 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1'

const LANGS: Lang[] = ['it', 'sr']
export const ALL_LEVELS: CefrLevel[] = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1']

export const LEVEL_INFO: Record<CefrLevel, { name: string; can: string }> = {
  A0: { name: 'Helt ny', can: 'Lyde, hilsner, tal og de første sætninger' },
  A1: { name: 'Begynder', can: 'Fortæl om dig selv, og klar enkle situationer' },
  A2: { name: 'Let øvet', can: 'Fortæl om i går, og klar hverdagen' },
  B1: { name: 'Selvstændig', can: 'Fortæl om planer og ønsker, og sig din mening' },
  B2: { name: 'Sikker', can: 'Diskutér, og læs længere tekster' },
  C1: { name: 'Avanceret', can: 'Forstå og brug sproget næsten frit' },
}

export interface Language {
  id: Lang
  label: string
  /** «på italiensk», «niveau i italiensk». */
  name: string
  sub: string
  /** Niveauer, der er skrevet øvelser til. De andre vises som «Kommer senere». */
  levels: CefrLevel[]
  /** Hvad man øver på hvert niveau. */
  content: Partial<Record<CefrLevel, string[]>>
}

export const LANGUAGES: Record<Lang, Language> = {
  it: {
    id: 'it', label: 'Italiensk', name: 'italiensk', sub: 'Øvelser og historier fra Palermo', levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'],
    content: {
      A0: ['Udtale, køn og il, lo, la', 'At være og at have', 'Hilsner, tal, familie og mad', '30 små samtaler og de første historier'],
      A1: ['Presente, flertal og tillægsord', 'Questo og quello, kan, skal og vil', 'De første præpositioner', 'Samtaler i butikker, på café og i byen'],
      A2: ['Passato prossimo og imperfetto', 'Pronominer i akkusativ og dativ', 'Bydeform, større og størst', 'Samtaler og historier om hverdagen'],
      B1: ['Futuro, condizionale og congiuntivo', 'Ne, ci og to pronominer sammen', 'Passiv, si og cui', 'Samtaler om bolig, arbejde og meninger'],
      B2: ['Congiuntivo i fortiden og passato remoto', 'Hvis jeg var, og hvis jeg havde', 'Samfund, økonomi og formelle mails', 'Samtaler, hvor du skal overbevise'],
      C1: ['Ordstilling, bindeord og stil', 'Faste vendinger og ordsprog', 'Debat, nuancer og ironi', 'Samtaler hos notaren og på konferencen'],
    },
  },
  sr: {
    id: 'sr', label: 'Serbisk', name: 'serbisk', sub: 'Øvelser og historier fra Beograd', levels: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'],
    content: { A0: ['30 bogstaver, latinsk og kyrillisk', 'Hilsner, tal, klokken, vejret, kroppen og tøj', 'Køn, flertal og de første endelser', 'Lytning: hør en sætning, og skriv den', '38 samtaler og 8 små historier'], A1: ['Nutid af alle slags verber, kan, vil og skal', 'Kasus: akkusativ, lokativ, genitiv og vokativ', 'Klokken, arbejde, bolig, tøj og transport', '32 samtaler, 50 lytteøvelser og en historie i 6 kapitler'], A2: ['Datid, fremtid og bydeform', 'Dativ, instrumentalis og kasus i flertal', 'Krop, vejr, rejser og restaurant', '32 samtaler, 50 lytteøvelser og en historie i 6 kapitler'], B1: ['Aspekt i fortællinger og «jeg ville»', 'Hvis, selv om, som og indirekte tale', 'Arbejde, bolig, nyheder, natur og følelser', '32 samtaler, 50 lytteøvelser og en historie i 6 kapitler'], B2: ['Passiv, futur II og verbets mange former', 'Aspektets nuancer og ordene, der binder sammen', 'Samfund, økonomi, kultur og psyke', '30 samtaler, 50 lytteøvelser og en historie i 6 kapitler'], C1: ['Førdatid og fortællerens tider', 'Skriftsprog, argumenter og finere nuancer', 'Ordsprog, udtryk, ijekavisk og kroatiske ord', '30 samtaler, 50 lytteøvelser og en historie i 6 kapitler'] },
  },
}

const LANG_KEY = 'lang:current'
const levelKey = (l: Lang) => `level:${l}`
/** Rækker, der ikke er øvelser. Har brugeren andre rækker end dem, er appen brugt før. */
const isSetting = (id: string) => id === LANG_KEY || id.startsWith('level:')

const row = (itemId: string, n: number): Progress => ({ itemId, box: MAX_BOX, due: Date.now() + 100 * 365 * 864e5, correct: n, wrong: 0 })

/** Det valgte sprog. Den, der brugte appen, før man kunne vælge, lærer italiensk. Undefined for en helt ny bruger. */
export function currentLang(p: ProgressMap): Lang | undefined {
  const r = p[LANG_KEY]
  if (r) return LANGS[r.correct] ?? 'it'
  return Object.keys(p).some((id) => !isSetting(id)) ? 'it' : undefined
}

/** Det valgte niveau. Er der kun ét at vælge imellem, er det dét. Undefined, når brugeren skal spørges. */
export function currentLevel(p: ProgressMap, lang: Lang): CefrLevel | undefined {
  const { levels } = LANGUAGES[lang]
  const chosen = p[levelKey(lang)] && ALL_LEVELS[p[levelKey(lang)].correct]
  if (chosen && levels.includes(chosen)) return chosen
  return levels.length === 1 ? levels[0] : undefined
}

export const langRow = (lang: Lang): Progress => row(LANG_KEY, LANGS.indexOf(lang))
export const levelRow = (lang: Lang, level: CefrLevel): Progress => row(levelKey(lang), ALL_LEVELS.indexOf(level))

export const lowerLevels = (lang: Lang, level: CefrLevel) => LANGUAGES[lang].levels.filter((l) => ALL_LEVELS.indexOf(l) < ALL_LEVELS.indexOf(level))
export const nextLevel = (lang: Lang, level: CefrLevel): CefrLevel | undefined => LANGUAGES[lang].levels.find((l) => ALL_LEVELS.indexOf(l) > ALL_LEVELS.indexOf(level))

/** Så stor en del af niveauet skal være lært, før appen foreslår det næste. */
export const READY = 0.7
