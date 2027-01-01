// Serbisk skrives med to alfabeter, og hvert bogstav svarer til ét i det andet.
// Øvelserne er skrevet med latinske bogstaver; den kyrilliske udgave regnes ud her.

/** same = ligner og lyder som på dansk, trap = ligner et latinsk bogstav, men er et andet, new = helt nyt. */
export type LetterKind = 'same' | 'trap' | 'new'

export interface Letter {
  cyr: string
  lat: string
  kind: LetterKind
  /** Lyden, forklaret med danske ord. */
  sound: string
  /** Et ord med bogstavet: latinsk og dansk. */
  word: [string, string]
  /** Det latinske bogstav, det ligner. */
  looks?: string
}

/** De 30 bogstaver i kyrillisk rækkefølge. */
export const LETTERS: Letter[] = [
  { cyr: 'А', lat: 'a', kind: 'same', sound: 'som a i «kaffe»', word: ['auto', 'bil'] },
  { cyr: 'Б', lat: 'b', kind: 'new', sound: 'b', word: ['brat', 'bror'] },
  { cyr: 'В', lat: 'v', kind: 'trap', looks: 'b', sound: 'v', word: ['voda', 'vand'] },
  { cyr: 'Г', lat: 'g', kind: 'new', sound: 'g som i «gå»', word: ['grad', 'by'] },
  { cyr: 'Д', lat: 'd', kind: 'new', sound: 'd som i «dag»', word: ['dan', 'dag'] },
  { cyr: 'Ђ', lat: 'đ', kind: 'new', sound: 'blødt dj, tungen ligger fladt mod ganen', word: ['đak', 'elev'] },
  { cyr: 'Е', lat: 'e', kind: 'same', sound: 'som æ i «lægge»', word: ['ekran', 'skærm'] },
  { cyr: 'Ж', lat: 'ž', kind: 'new', sound: 'som j i det franske «jour», et sj med stemme', word: ['žena', 'kvinde'] },
  { cyr: 'З', lat: 'z', kind: 'new', sound: 'et s med stemme, som en bi, der summer', word: ['zima', 'vinter'] },
  { cyr: 'И', lat: 'i', kind: 'new', sound: 'i', word: ['ime', 'navn'] },
  { cyr: 'Ј', lat: 'j', kind: 'same', sound: 'j som i «ja»', word: ['jaje', 'æg'] },
  { cyr: 'К', lat: 'k', kind: 'same', sound: 'k uden pust', word: ['kuća', 'hus'] },
  { cyr: 'Л', lat: 'l', kind: 'new', sound: 'l', word: ['leto', 'sommer'] },
  { cyr: 'Љ', lat: 'lj', kind: 'new', sound: 'l og j smeltet sammen', word: ['ljubav', 'kærlighed'] },
  { cyr: 'М', lat: 'm', kind: 'same', sound: 'm', word: ['majka', 'mor'] },
  { cyr: 'Н', lat: 'n', kind: 'trap', looks: 'h', sound: 'n', word: ['noć', 'nat'] },
  { cyr: 'Њ', lat: 'nj', kind: 'new', sound: 'n og j smeltet sammen, som i «cognac»', word: ['knjiga', 'bog'] },
  { cyr: 'О', lat: 'o', kind: 'same', sound: 'som å i «både»', word: ['oko', 'øje'] },
  { cyr: 'П', lat: 'p', kind: 'new', sound: 'p uden pust', word: ['pas', 'hund'] },
  { cyr: 'Р', lat: 'r', kind: 'trap', looks: 'p', sound: 'rullet r med tungespidsen', word: ['reka', 'flod'] },
  { cyr: 'С', lat: 's', kind: 'trap', looks: 'c', sound: 's', word: ['selo', 'landsby'] },
  { cyr: 'Т', lat: 't', kind: 'same', sound: 't uden pust', word: ['tata', 'far'] },
  { cyr: 'Ћ', lat: 'ć', kind: 'new', sound: 'blødt tj, lidt som i «tjekke», med tungen fladt mod ganen', word: ['kuća', 'hus'] },
  { cyr: 'У', lat: 'u', kind: 'trap', looks: 'y', sound: 'u', word: ['ulica', 'gade'] },
  { cyr: 'Ф', lat: 'f', kind: 'new', sound: 'f', word: ['film', 'film'] },
  { cyr: 'Х', lat: 'h', kind: 'trap', looks: 'x', sound: 'h, tit lidt hæst', word: ['hleb', 'brød'] },
  { cyr: 'Ц', lat: 'c', kind: 'new', sound: 'ts som i «pizza»', word: ['cena', 'pris'] },
  { cyr: 'Ч', lat: 'č', kind: 'new', sound: 'hårdt tj, tungen peger opad', word: ['čaj', 'te'] },
  { cyr: 'Џ', lat: 'dž', kind: 'new', sound: 'som j i det engelske «jeans»', word: ['džep', 'lomme'] },
  { cyr: 'Ш', lat: 'š', kind: 'new', sound: 'sj', word: ['šećer', 'sukker'] },
]

const TO_CYR = new Map(LETTERS.map((l) => [l.lat, l.cyr.toLowerCase()]))
const TO_LAT = new Map(LETTERS.map((l) => [l.cyr.toLowerCase(), l.lat]))

const isUpper = (c: string) => c !== c.toLowerCase()

/** «Ljubav» → «Љубав». Lj, nj og dž er ét bogstav på kyrillisk. */
export function toCyrillic(text: string): string {
  let out = ''
  for (let i = 0; i < text.length; i++) {
    const two = text.slice(i, i + 2)
    const pair = TO_CYR.get(two.toLowerCase())
    const one = pair && two.length === 2 ? pair : TO_CYR.get(text[i].toLowerCase())
    if (!one) { out += text[i]; continue }
    out += isUpper(text[i]) ? one.toUpperCase() : one
    if (pair && two.length === 2) i++
  }
  return out
}

/** Kyrillisk → latinsk. Andre tegn røres ikke, så teksten må gerne være blandet. */
export function toLatin(text: string): string {
  return [...text].map((c) => {
    const l = TO_LAT.get(c.toLowerCase())
    if (!l) return c
    return isUpper(c) ? l[0].toUpperCase() + l.slice(1) : l
  }).join('')
}

const LETTER_BY_CYR = new Map(LETTERS.map((l) => [l.cyr, l]))

/** Bogstaverne i ordet uden dubletter, i den rækkefølge de står. */
export function lettersIn(latin: string): Letter[] {
  return [...new Set(toCyrillic(latin).toUpperCase())].map((c) => LETTER_BY_CYR.get(c)).filter((l): l is Letter => Boolean(l))
}
