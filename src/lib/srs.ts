// Leitner-kasser: kasse 0 = øves nu, derefter 1, 3, 7, 14, 30 og 60 dage.
export const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30, 60]
export const MAX_BOX = INTERVAL_DAYS.length - 1
export const MASTERED_BOX = 4
const DAY = 24 * 60 * 60 * 1000

export interface Progress {
  itemId: string
  box: number
  due: number // ms
  correct: number
  wrong: number
  lastError?: string
}

export type ProgressMap = Record<string, Progress>

export function review(prev: Progress | undefined, itemId: string, correct: boolean, now: number, errorType?: string): Progress {
  const p: Progress = prev ? { ...prev } : { itemId, box: 0, due: now, correct: 0, wrong: 0 }
  if (correct) {
    p.box = Math.min(p.box + 1, MAX_BOX)
    p.correct++
  } else {
    p.box = 0
    p.wrong++
    p.lastError = errorType
  }
  p.due = now + INTERVAL_DAYS[p.box] * DAY
  return p
}

/**
 * Forfalder øvelsen i dag? Der regnes i hele dage (brugerens egen tid), så tallet ligger fast fra morgenen
 * og ikke vokser i løbet af dagen.
 */
export function isDue(p: Progress | undefined, now: number): boolean {
  if (!p) return false
  const d = new Date(now)
  return p.due < new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime()
}

export function shuffle<T>(a: T[]): T[] {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

/** Det eneste, planlægningen skal vide om en øvelse. Så virker den for alle sprog. */
export interface HasId { id: string }

export interface SessionOptions<T extends HasId> {
  /** Nye øvelser tages i den rækkefølge, de står i, og blandes først bagefter. */
  inOrder?: boolean
  size?: number
  maxNew?: number
  /** Fordel nye øvelser på skift mellem grupper (fx tider), så de blandes. */
  interleaveBy?: (item: T) => string
}

/** Tager ét element ad gangen fra hver gruppe på skift, i gruppernes oprindelige rækkefølge. */
export function roundRobin<T>(items: T[], key: (item: T) => string): T[] {
  const groups = new Map<string, T[]>()
  for (const i of items) {
    const k = key(i)
    if (!groups.has(k)) groups.set(k, [])
    groups.get(k)!.push(i)
  }
  const lists = [...groups.values()]
  const out: T[] = []
  for (let n = 0; out.length < items.length; n++) {
    for (const l of lists) if (n < l.length) out.push(l[n])
  }
  return out
}

/**
 * Vælger øvelser: først dem der skal gentages (kasse lavest først),
 * derefter nye. Er der intet, øves de svageste i forvejen.
 */
export function buildSession<T extends HasId>(items: T[], progress: ProgressMap, now: number, opts: SessionOptions<T> = {}): T[] {
  const size = opts.size ?? 20
  const maxNew = opts.maxNew ?? 8
  const due = items
    .filter((i) => isDue(progress[i.id], now))
    .sort((a, b) => progress[a.id].box - progress[b.id].box || progress[a.id].due - progress[b.id].due)
  const picked = due.slice(0, size)
  if (picked.length < size) {
    let fresh = items.filter((i) => !progress[i.id])
    if (opts.interleaveBy) fresh = roundRobin(fresh, opts.interleaveBy)
    // Nye øvelser tages i rækkefølge (grundlæggende først), men lidt blandet.
    // I én lektion tages de næste i rækkefølge, så rækker som tallene bliver lært fra en ende af.
    const pool = fresh.slice(0, opts.inOrder ? maxNew : maxNew * 3)
    picked.push(...shuffle(pool).slice(0, Math.min(maxNew, size - picked.length)))
  }
  if (picked.length === 0) {
    const ahead = items
      .filter((i) => progress[i.id])
      .sort((a, b) => progress[a.id].box - progress[b.id].box || progress[a.id].due - progress[b.id].due)
    picked.push(...ahead.slice(0, size))
  }
  return shuffle(picked)
}

export interface Stats {
  total: number
  fresh: number
  learning: number
  mastered: number
  due: number
}

export function stats(items: HasId[], progress: ProgressMap, now: number): Stats {
  const s: Stats = { total: items.length, fresh: 0, learning: 0, mastered: 0, due: 0 }
  for (const i of items) {
    const p = progress[i.id]
    if (!p) s.fresh++
    else if (p.box >= MASTERED_BOX) s.mastered++
    else s.learning++
    if (isDue(p, now)) s.due++
  }
  return s
}

export const counts = (s: Stats) => `${s.mastered} lært · ${s.learning} i gang · ${s.fresh} nye`
