import { useSyncExternalStore } from 'react'
import { normalize } from './check'
import type { Item } from './items'
import type { Lang } from './levels'
import { toCyrillic } from '../sr/script'

// Oplæsning med enhedens egne stemmer (Web Speech API). Virker også uden forbindelse, når stemmen ligger på enheden.
// iPhone har ingen serbisk stemme, så dér læser den kroatiske: samme lyde og samme latinske bogstaver.

type Voice = Pick<SpeechSynthesisVoice, 'name' | 'lang' | 'voiceURI'>

/** Sprogkoderne i den rækkefølge, de foretrækkes. Firefox på Android bruger tre bogstaver. */
const VOICE_LANGS: Record<Lang, string[][]> = { it: [['it', 'ita']], sr: [['sr', 'srp'], ['hr', 'hrv'], ['bs', 'bos']] }
/** Kan listen over stemmer ikke bruges, vælger enheden selv ud fra koden. */
const FALLBACK: Record<Lang, string> = { it: 'it-IT', sr: 'hr-HR' }

/** Apples gamle robotstemmer. De står først på listen, men er svære at forstå. */
const ROBOT = /eloquence|\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i
const GOOD = [/natural|premium|enhanced|neural/i, /federica|emma/i, /alice|luca|paola|lana/i, /google/i]

const primary = (v: Voice) => v.lang.toLowerCase().split(/[-_]/)[0]
const isRobot = (v: Voice) => ROBOT.test(`${v.voiceURI} ${v.name}`)
const rank = (v: Voice) => {
  if (isRobot(v)) return GOOD.length + 1
  const i = GOOD.findIndex((r) => r.test(`${v.name} ${v.voiceURI}`))
  return i < 0 ? GOOD.length : i
}

/** Den bedste stemme til sproget, eller undefined, når enheden ikke har nogen. */
export function pickVoice<V extends Voice>(voices: V[], lang: Lang): V | undefined {
  for (const codes of VOICE_LANGS[lang]) {
    const found = voices.filter((v) => codes.includes(primary(v))).sort((a, b) => rank(a) - rank(b))
    if (found.length) return found[0]
  }
  return undefined
}

/** En serbisk stemme får kyrillisk, medmindre den er lavet til latinsk. Andre stemmer får teksten, som den står. */
export const forVoice = (text: string, voice?: Voice) =>
  voice && ['sr', 'srp'].includes(primary(voice)) && !/latn/i.test(voice.lang) ? toCyrillic(text) : text

/** Gør teksten klar til at blive sagt: uden parenteser, skråstreger og citationstegn, som nogle stemmer læser højt. */
export function spoken(text: string): string {
  return text
    .replace(/\([^)]*\)/g, '')
    .replace(/\s+\/\s+/g, ', ')
    .replace(/(\p{L})\/-?\p{L}+/gu, '$1')
    .replace(/[«»“”"*]/g, '')
    .replace(/’/g, "'")
    .replace(/^\s*[–—-]\s*/gm, '')
    .replace(/\s+[–—]\s+/g, ', ')
    .replace(/_+/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim()
}

const BREAK = /([.!?…]+[»”"')]*)\s+(?=[«“"–-]?\s*\p{Lu})|\n+/gu
const ABBREVIATION = /(^|[^\p{L}])(\p{Lu}|sig|sig\.ra|dott|prof)$/iu

/** Sætningerne med deres plads i teksten. Lange stykker ad gangen får nogle browsere til at gå i stå. */
export function sentences(text: string): { start: number; end: number; text: string }[] {
  const out: { start: number; end: number; text: string }[] = []
  let start = 0
  const add = (end: number) => {
    const s = text.slice(start, end)
    if (/[\p{L}\d]/u.test(s)) out.push({ start, end, text: s.trim() })
  }
  for (const m of text.matchAll(BREAK)) {
    if (m[1] === '.' && ABBREVIATION.test(text.slice(start, m.index))) continue
    add(m.index + (m[1]?.length ?? 0))
    start = m.index + m[0].length
  }
  add(text.length)
  return out
}

export const sentenceAt = (text: string, pos: number) => sentences(text).find((s) => pos >= s.start && pos < s.end)?.text ?? text

/** Hele sætningen med svaret sat ind. Har brugeren svaret rigtigt med en anden form, er det den, der læses. */
export function spokenAnswer(item: Item, input = '', correct = false): string {
  const answer = item.area !== 'ascolto' && correct && !item.answers.slice(0, 1).concat(item.display).some((a) => normalize(a) === normalize(input)) ? input.trim() : item.display
  if (item.kind === 'verb' || !item.task.includes('___')) return answer
  const [before, after] = item.task.split('___')
  return before + (/(^|[.!?]\s+)$/.test(before) ? answer[0].toUpperCase() + answer.slice(1) : answer) + after
}

// --- Afspilning ---

const SLOW_KEY = 'speech:slow'
const RATE = { normal: 0.95, slow: 0.65 }

interface State {
  /** Det stykke, der læses op lige nu. */
  key?: string
  /** Hele historien, når det er den, der læses. */
  group?: string
  notice?: string
  slow: boolean
}

function savedSlow() {
  try { return localStorage.getItem(SLOW_KEY) === '1' } catch { return false }
}

let state: State = { slow: savedSlow() }
const listeners = new Set<() => void>()
const set = (s: Partial<State>) => {
  state = { ...state, ...s }
  listeners.forEach((l) => l())
}
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => { listeners.delete(l) }
}
export const useSpeech = () => useSyncExternalStore(subscribe, () => state)

const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : undefined
export const canSpeak = Boolean(synth) && typeof SpeechSynthesisUtterance !== 'undefined'
// Nogle browsere henter først listen, når man spørger.
synth?.getVoices()
if (synth) window.addEventListener('pagehide', () => synth.cancel())

// Holdes i live her: Chrome glemmer ellers, at de er færdige.
let utterances: SpeechSynthesisUtterance[] = []
let watch: ReturnType<typeof setInterval> | undefined

function finish(notice?: string) {
  clearInterval(watch)
  utterances = []
  set({ key: undefined, group: undefined, notice })
}

export function stopSpeech() {
  if (!synth || !state.key) return
  finish()
  synth.cancel()
}

/** Stopper kun, hvis det er dette stykke, der læses. */
export const stopIf = (key: string) => { if (state.key === key) stopSpeech() }
export const stopGroup = (group: string) => { if (state.group === group) stopSpeech() }

export const closeNotice = () => set({ notice: undefined })

export function setSlow(slow: boolean) {
  try { localStorage.setItem(SLOW_KEY, slow ? '1' : '0') } catch { /* privat tilstand: gælder kun nu */ }
  set({ slow })
}

/** Læser stykkerne op i rækkefølge. Skal kaldes fra et tryk, ellers siger iPhone ingenting. */
export function speak(parts: { key: string; text: string }[], lang: Lang, group?: string) {
  if (!synth) return
  const voices = synth.getVoices()
  const voice = pickVoice(voices, lang)
  const apple = /iPhone|iPad|Macintosh/.test(navigator.userAgent)
  if (synth.speaking || synth.pending) synth.cancel()
  if (!voice && voices.length > 0 && !apple) {
    return finish(`Denne browser har ingen ${lang === 'it' ? 'italiensk' : 'serbisk eller kroatisk'} stemme. Prøv på telefonen eller i Microsoft Edge.`)
  }
  const queue: SpeechSynthesisUtterance[] = []
  for (const p of parts) {
    for (const s of sentences(spoken(p.text))) {
      const u = new SpeechSynthesisUtterance(forVoice(s.text, voice))
      if (voice) u.voice = voice
      u.lang = voice ? voice.lang.replace('_', '-') : FALLBACK[lang]
      u.rate = state.slow ? RATE.slow : RATE.normal
      u.onstart = () => { if (utterances === queue && state.key !== p.key) set({ key: p.key }) }
      u.onerror = (e) => {
        if (utterances !== queue || e.error === 'canceled' || e.error === 'interrupted') return
        finish('Oplæsningen virkede ikke. Prøv igen, og tjek, at der er lyd og forbindelse.')
        synth.cancel()
      }
      queue.push(u)
    }
  }
  if (!queue.length) return finish()
  queue[queue.length - 1].onend = () => { if (utterances === queue) finish() }
  clearInterval(watch)
  utterances = queue
  set({ key: parts[0].key, group, notice: undefined })
  queue.forEach((u) => synth.speak(u))
  // Safari glemmer af og til at sige til, når den er færdig. Så ville knappen blive stående på «Stop».
  let idle = 0
  watch = setInterval(() => {
    idle = synth.speaking || synth.pending ? 0 : idle + 1
    if (idle >= 4) finish()
  }, 500)
}
