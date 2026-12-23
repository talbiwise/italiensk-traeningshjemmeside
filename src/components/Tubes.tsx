import type { Stats } from '../lib/srs'

type Tone = 'done' | 'now' | 'new'

/** Ét rigatoni-rør med riller. Farven følger teksten (currentColor). */
export function Tube({ tone, className = '' }: { tone: Tone; className?: string }) {
  return (
    <svg className={`tube tube-${tone} ${className}`} viewBox="0 0 28 16" aria-hidden="true">
      <path d="M4 1H24C26 1 27 4 27 8S26 15 24 15H4C2 15 1 12 1 8S2 1 4 1Z" fill="currentColor" />
      <path d="M7 5H23M7 8H24M7 11H23" stroke="#000" strokeOpacity=".32" strokeWidth="1.3" strokeLinecap="round" />
      <ellipse cx="4.2" cy="8" rx="2" ry="4.6" fill="#000" fillOpacity=".55" />
    </svg>
  )
}

function Row({ done, now, n, label }: { done: number; now: number; n: number; label: string }) {
  return (
    <div className="tubes" role="img" aria-label={label} title={label}>
      {Array.from({ length: n }, (_, i) => <Tube key={i} tone={i < done ? 'done' : i < done + now ? 'now' : 'new'} />)}
    </div>
  )
}

/** Status som rør. Er bare én øvelse lært eller i gang, vises mindst ét rør. */
export function StatusTubes({ s, n = 10 }: { s: Stats; n?: number }) {
  const share = (x: number) => (x === 0 || s.total === 0 ? 0 : Math.max(1, Math.floor((x / s.total) * n)))
  const done = share(s.mastered)
  const now = Math.min(share(s.learning), n - done)
  return <Row done={done} now={now} n={n} label={`${s.mastered} lært, ${s.learning} i gang, ${s.fresh} nye`} />
}

/** Hvor langt man er i en runde eller samtale. */
export function StepTubes({ pos, total }: { pos: number; total: number }) {
  const n = Math.min(total, 8)
  const done = Math.min(n, Math.floor((pos / total) * n))
  return <Row done={done} now={done < n ? 1 : 0} n={n} label={`${Math.min(pos + 1, total)} af ${total}`} />
}
