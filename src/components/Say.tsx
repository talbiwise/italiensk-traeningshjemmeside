import { useEffect, useId, type ReactNode } from 'react'
import type { Lang } from '../lib/levels'
import { canSpeak, closeNotice, setSlow, speak, stopIf, stopSpeech, useSpeech } from '../lib/speech'

export function SpeakerIcon({ on }: { on: boolean }) {
  return (
    <svg className="speaker" viewBox="0 0 24 24" aria-hidden="true">
      {on
        ? <rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor" />
        : <><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></>}
    </svg>
  )
}

interface Props {
  text: string
  lang?: Lang
  /** Synlig tekst på knappen, fx «Hør sætningen». */
  label?: string
  /** Selve ordene. Så er det dem, man trykker på, med en lille højttaler efter. */
  children?: ReactNode
  /** Fast nøgle, når stykket også læses som en del af en hel historie. */
  id?: string
}

/** Læser et ord eller en sætning op, når man trykker. Et tryk mere stopper. */
export function Say({ text, lang = 'it', label, children, id }: Props) {
  const own = useId()
  const key = id ?? `${own}:${text}`
  const on = useSpeech().key === key
  useEffect(() => () => stopIf(key), [key])
  if (!canSpeak) return children ? <span lang={lang}>{children}</span> : null
  return (
    <button
      type="button"
      className={`say ${children ? 'say-text' : label ? 'say-label' : ''} ${on ? 'on' : ''}`}
      aria-label={on ? 'Stop oplæsning' : label ?? `Læs op: ${text}`}
      onClick={() => (on ? stopSpeech() : speak([{ key, text }], lang))}
    >
      {children && <span lang={lang}>{children}</span>}
      {children ? '\u2060' : ''}<SpeakerIcon on={on} />
      {label && <span>{on ? 'Stop' : label}</span>}
    </button>
  )
}

/** Langsom oplæsning til og fra. Gælder alt, der læses op på enheden. */
export function SlowToggle() {
  const { slow } = useSpeech()
  if (!canSpeak) return null
  return <button type="button" className="link" aria-pressed={slow} onClick={() => { stopSpeech(); setSlow(!slow) }}>{slow ? '✓ Langsomt' : 'Langsomt'}</button>
}

/** Besked, når der ikke kan læses op. */
export function SpeechNotice() {
  const { notice } = useSpeech()
  return notice ? <button type="button" className="gloss-bar speech-notice" role="alert" onClick={closeNotice}>{notice} <span className="muted small">Tryk for at lukke</span></button> : null
}
