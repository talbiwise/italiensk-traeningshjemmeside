import type { Progress, ProgressMap } from './srs'
import type { Attempt, Store } from './store'

/** Det, køen skal kunne på serveren. SupabaseStore opfylder det. */
export interface Remote {
  load(): Promise<ProgressMap>
  save(p: Progress, at?: number): Promise<void>
  log(a: Attempt): Promise<void>
  updated: Map<string, number>
}

interface Queue {
  rows: Record<string, { p: Progress; at: number }>
  attempts: Attempt[]
}

const RETRY = [3000, 10_000, 30_000, 60_000]
const TIMEOUT = 15_000

/** Et kald, der hænger på en dårlig forbindelse, må ikke spærre for resten. */
function inTime<T>(work: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout>
  return Promise.race([
    work,
    new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new Error('Serveren svarer ikke')), TIMEOUT) }),
  ]).finally(() => clearTimeout(timer))
}

/**
 * Gemmer hvert svar på enheden først og sender det bagefter. Fejler det, bliver svaret liggende og sendes igen:
 * efter lidt tid, når forbindelsen kommer tilbage, og når appen åbnes næste gang.
 */
export class Outbox implements Store {
  private remote: Remote
  private key: string
  private memory: Queue = { rows: {}, attempts: [] }
  private sending: Promise<void> | null = null
  private timer: ReturnType<typeof setTimeout> | undefined
  private fails = 0
  private onWaiting: (n: number) => void = () => {}

  constructor(remote: Remote, key: string) {
    this.remote = remote
    this.key = key
  }

  private read(): Queue {
    try {
      const raw = localStorage.getItem(this.key)
      return raw ? (JSON.parse(raw) as Queue) : { rows: {}, attempts: [] }
    } catch {
      return this.memory
    }
  }

  private change(edit: (q: Queue) => void) {
    const q = this.read()
    edit(q)
    this.memory = q
    try {
      localStorage.setItem(this.key, JSON.stringify(q))
    } catch {
      // Er lageret fuldt eller spærret, holder køen kun, mens appen er åben.
    }
  }

  /** Lytter efter forbindelse og fortæller, hvor mange svar der venter efter en fejl. Returnerer oprydningen. */
  start(onWaiting: (n: number) => void): () => void {
    this.onWaiting = onWaiting
    const again = () => { if (document.visibilityState === 'visible') void this.flush() }
    window.addEventListener('online', again)
    document.addEventListener('visibilitychange', again)
    return () => {
      window.removeEventListener('online', again)
      document.removeEventListener('visibilitychange', again)
      clearTimeout(this.timer)
      this.onWaiting = () => {}
    }
  }

  async load(): Promise<ProgressMap> {
    const map = await this.remote.load()
    // Er der svaret på en anden enhed siden, gælder det nyeste.
    this.change((q) => {
      for (const [id, row] of Object.entries(q.rows)) if ((this.remote.updated.get(id) ?? 0) > row.at) delete q.rows[id]
    })
    for (const [id, row] of Object.entries(this.read().rows)) map[id] = row.p
    void this.flush()
    return map
  }

  async save(p: Progress) {
    this.change((q) => { q.rows[p.itemId] = { p, at: Date.now() } })
    await this.flush()
  }

  async log(a: Attempt) {
    this.change((q) => { q.attempts.push({ ...a, at: Date.now() }) })
    await this.flush()
  }

  flush(): Promise<void> {
    this.sending ??= this.send().finally(() => { this.sending = null })
    return this.sending
  }

  private async send() {
    clearTimeout(this.timer)
    try {
      for (;;) {
        const q = this.read()
        const row = Object.values(q.rows)[0]
        if (row) {
          await inTime(this.remote.save(row.p, row.at))
          // Er der svaret igen imens, skal det nye også sendes.
          this.change((now) => { if (now.rows[row.p.itemId]?.at === row.at) delete now.rows[row.p.itemId] })
        } else if (q.attempts.length) {
          await inTime(this.remote.log(q.attempts[0]))
          this.change((now) => { now.attempts.shift() })
        } else break
      }
      this.fails = 0
      this.onWaiting(0)
    } catch {
      const q = this.read()
      this.onWaiting(Object.keys(q.rows).length + q.attempts.length)
      this.timer = setTimeout(() => void this.flush(), RETRY[Math.min(this.fails++, RETRY.length - 1)])
    }
  }
}
