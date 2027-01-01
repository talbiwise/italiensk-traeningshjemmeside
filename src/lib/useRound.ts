import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useAboveAddressBar, useAboveKeyboard } from './keyboard'
import { review, type HasId, type Progress, type ProgressMap } from './srs'
import type { Store } from './store'

const MAX_RETRIES = 2

interface Options<T extends HasId, R> {
  initial: T[]
  progress: ProgressMap
  store: Store
  check: (item: T, input: string) => R
  onProgress: (p: Progress) => void
  /** false = opvarmning: svarene gemmes ikke og påvirker ikke status. */
  record?: boolean
  /** Kaldes én gang, når runden er gennemført. */
  onDone?: () => void
  /** Fortæller, hvilken øvelse der vises, og om den er besvaret (til «Hjælp» i toppen). */
  onCurrent?: (item: T | undefined, answered: boolean) => void
}

/** En runde, ens for alle sprog: kø, svar, lagring og de forkerte igen senere i runden. */
export function useRound<T extends HasId, R extends { correct: boolean; errorType?: string }>({ initial, progress, store, check, onProgress, record = true, onDone, onCurrent }: Options<T, R>) {
  const [queue, setQueue] = useState<T[]>(initial)
  const [pos, setPos] = useState(0)
  const [input, setInput] = useState('')
  const [result, setResult] = useState<R | null>(null)
  const [score, setScore] = useState({ answered: 0, correct: 0 })
  const [hint, setHint] = useState<false | 'help' | 'rule'>(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const checkRef = useRef<HTMLButtonElement>(null)
  const screenRef = useRef<HTMLDivElement>(null)

  const item: T | undefined = queue[pos]
  const done = pos >= queue.length
  const answered = result !== null
  useAboveKeyboard(checkRef, pos, !answered && !hint)
  useAboveAddressBar(nextRef, screenRef, pos, answered)
  useEffect(() => {
    onCurrent?.(item, answered)
    return () => onCurrent?.(undefined, false)
  }, [item, answered, onCurrent])

  const retries = useRef<Record<string, number>>({})
  const doneCalled = useRef(false)
  useEffect(() => {
    if (done && !doneCalled.current) {
      doneCalled.current = true
      onDone?.()
    }
  }, [done, onDone])

  useEffect(() => {
    if (result) nextRef.current?.focus({ preventScroll: true })
    else inputRef.current?.focus()
  }, [result, pos])

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!item || result || !input.trim()) return
    answer(item, input, check(item, input))
  }

  /** «Jeg ved det ikke»: viser svaret. Øvelsen tæller som ikke kunnet og kommer igen. */
  function reveal() {
    if (!item || result) return
    setInput('')
    answer(item, '', check(item, ''))
  }

  function answer(item: T, input: string, r: R) {
    setResult(r)
    setScore((s) => ({ answered: s.answered + 1, correct: s.correct + (r.correct ? 1 : 0) }))
    if (record) {
      const p = review(progress[item.id], item.id, r.correct, Date.now(), r.errorType)
      onProgress(p)
      // Går det galt, ligger svaret i køen (outbox.ts) og sendes igen.
      store.save(p).catch(() => {})
      store.log({ itemId: item.id, correct: r.correct, answer: input, errorType: r.errorType }).catch(() => {})
    }
    if (!r.correct && (retries.current[item.id] ?? 0) < MAX_RETRIES) {
      // Forkerte svar kommer igen om lidt i samme runde (højst to gange).
      retries.current[item.id] = (retries.current[item.id] ?? 0) + 1
      setQueue((q) => {
        const copy = [...q]
        copy.splice(Math.min(pos + 4, copy.length), 0, item)
        return copy
      })
    }
  }

  function next() {
    setResult(null)
    setInput('')
    setHint(false)
    setPos((p) => p + 1)
  }

  function addChar(c: string) {
    const el = inputRef.current
    if (!el) return setInput((v) => v + c)
    const start = el.selectionStart ?? input.length
    const end = el.selectionEnd ?? input.length
    const v = input.slice(0, start) + c + input.slice(end)
    setInput(v)
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(start + c.length, start + c.length)
    })
  }

  return { queue, pos, item, done, input, setInput, result, score, hint, setHint, inputRef, nextRef, checkRef, screenRef, submit, reveal, next, addChar }
}
