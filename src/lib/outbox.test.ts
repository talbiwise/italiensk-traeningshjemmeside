import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { Outbox, type Remote } from './outbox'
import type { Progress, ProgressMap } from './srs'
import type { Attempt } from './store'

const row = (itemId: string, box = 0): Progress => ({ itemId, box, due: 1, correct: 0, wrong: 1 })

class FakeServer implements Remote {
  online = true
  rows: ProgressMap = {}
  attempts: Attempt[] = []
  updated = new Map<string, number>()
  async load() { return { ...this.rows } }
  async save(p: Progress, at = 0) {
    if (!this.online) throw new TypeError('Load failed')
    this.rows[p.itemId] = p
    this.updated.set(p.itemId, at)
  }
  async log(a: Attempt) {
    if (!this.online) throw new TypeError('Load failed')
    this.attempts.push(a)
  }
}

beforeEach(() => {
  vi.useFakeTimers()
  const data = new Map<string, string>()
  vi.stubGlobal('localStorage', { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) })
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

it('sender svaret igen af sig selv, når forbindelsen er tilbage', async () => {
  const server = new FakeServer()
  const box = new Outbox(server, 'k')
  server.online = false
  await box.save(row('pp:di29'))
  await box.log({ itemId: 'pp:di29', correct: false, answer: 'da' })
  expect(server.rows).toEqual({})
  server.online = true
  await vi.advanceTimersByTimeAsync(60_000)
  expect(server.rows['pp:di29']).toEqual(row('pp:di29'))
  expect(server.attempts.map((a) => a.answer)).toEqual(['da'])
})

it('beholder svaret, selv om appen lukkes, og viser det i status næste gang', async () => {
  const server = new FakeServer()
  server.online = false
  await new Outbox(server, 'k').save(row('pp:a1', 2))
  vi.clearAllTimers()
  server.online = true
  const next = new Outbox(server, 'k')
  expect((await next.load())['pp:a1'].box).toBe(2)
  await next.flush()
  expect(server.rows['pp:a1'].box).toBe(2)
})

it('overskriver ikke et nyere svar fra en anden enhed', async () => {
  const server = new FakeServer()
  server.online = false
  await new Outbox(server, 'k').save(row('pp:a1', 0))
  vi.clearAllTimers()
  server.online = true
  await server.save(row('pp:a1', 3), Date.now() + 1000)
  const next = new Outbox(server, 'k')
  expect((await next.load())['pp:a1'].box).toBe(3)
  await next.flush()
  expect(server.rows['pp:a1'].box).toBe(3)
})

it('sender det nyeste, når der svares igen, mens det første er på vej', async () => {
  const server = new FakeServer()
  const box = new Outbox(server, 'k')
  const first = box.save(row('pp:a1', 0))
  vi.setSystemTime(Date.now() + 5)
  await Promise.all([first, box.save(row('pp:a1', 1))])
  await box.flush()
  expect(server.rows['pp:a1'].box).toBe(1)
})
