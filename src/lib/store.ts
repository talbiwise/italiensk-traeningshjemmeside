import type { SupabaseClient } from '@supabase/supabase-js'
import type { Progress, ProgressMap } from './srs'

export interface Attempt {
  itemId: string
  correct: boolean
  answer: string
  errorType?: string
}

export interface Store {
  load(): Promise<ProgressMap>
  save(p: Progress): Promise<void>
  log(a: Attempt): Promise<void>
}

// Bruges når Supabase ikke er sat op: gemmer kun i denne browser.
export class LocalStore implements Store {
  private key = 'italiano-progress'
  async load(): Promise<ProgressMap> {
    try {
      return JSON.parse(localStorage.getItem(this.key) ?? '{}')
    } catch {
      return {}
    }
  }
  async save(p: Progress) {
    const all = await this.load()
    all[p.itemId] = p
    localStorage.setItem(this.key, JSON.stringify(all))
  }
  async log() {}
}

interface ProgressRow {
  item_id: string
  box: number
  due: string
  correct: number
  wrong: number
  last_error: string | null
}

export class SupabaseStore implements Store {
  private client: SupabaseClient
  private userId: string
  constructor(client: SupabaseClient, userId: string) {
    this.client = client
    this.userId = userId
  }

  async load(): Promise<ProgressMap> {
    const map: ProgressMap = {}
    const page = 1000
    for (let from = 0; ; from += page) {
      const { data, error } = await this.client
        .from('progress')
        .select('item_id, box, due, correct, wrong, last_error')
        .range(from, from + page - 1)
      if (error) throw error
      for (const r of data as ProgressRow[]) {
        map[r.item_id] = {
          itemId: r.item_id, box: r.box, due: Date.parse(r.due),
          correct: r.correct, wrong: r.wrong, lastError: r.last_error ?? undefined,
        }
      }
      if (!data || data.length < page) break
    }
    return map
  }

  async save(p: Progress) {
    const { error } = await this.client.from('progress').upsert(
      {
        user_id: this.userId, item_id: p.itemId, box: p.box,
        due: new Date(p.due).toISOString(), correct: p.correct, wrong: p.wrong,
        last_error: p.lastError ?? null, updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,item_id' },
    )
    if (error) throw error
  }

  async log(a: Attempt) {
    const { error } = await this.client.from('attempts').insert({
      user_id: this.userId, item_id: a.itemId, correct: a.correct,
      answer: a.answer, error_type: a.errorType ?? null,
    })
    if (error) throw error
  }
}
