import type { ReactNode } from 'react'
import type { Stats } from '../lib/srs'
import { LANGUAGES, LEVEL_INFO, nextLevel, READY, type CefrLevel, type Lang } from '../lib/levels'
import { StatusTubes, Tube } from './Tubes'

// Forsidens dele, der er ens for alle sprog.

/** Et område på forsiden: en række, der foldes ud. `photo` er et billede eller et felt med et bogstav. */
export function AreaRow({ id, label, sub, photo, s, open, onToggle, children }: {
  id: string
  label: string
  sub: string
  photo: string
  s: Stats
  open: boolean
  onToggle: () => void
  children: ReactNode
}) {
  return (
    <section className="area">
      <button className="area-row" aria-expanded={open} aria-controls={`area-${id}`} onClick={onToggle}>
        <img className="area-photo" src={photo} alt="" width="72" height="72" />
        <span className="area-text">
          <span className="area-title">
            <span>{label}</span>
            {s.due > 0 && <span className="due" aria-label={`${s.due} venter`}>{s.due}</span>}
            <svg className="chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <span className="muted">{sub}</span>
          <StatusTubes s={s} />
        </span>
      </button>
      {open && <div className="area-body" id={`area-${id}`}>{children}</div>}
    </section>
  )
}

/** Knappen over hilsenen: viser sprog og niveau og åbner valget. */
export function LangPill({ lang, level, onClick }: { lang: Lang; level: CefrLevel; onClick: () => void }) {
  return (
    <button className="lang-pill" onClick={onClick} aria-label={`${LANGUAGES[lang].label}, niveau ${level}. Skift sprog eller niveau`}>
      <span>{LANGUAGES[lang].label} · {level}</span>
      <svg className="chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  )
}

/** Hvor meget af det valgte niveau der er lært. Foreslår det næste niveau, når det meste sidder fast. */
export function LevelCard({ lang, level, s, onNext }: { lang: Lang; level: CefrLevel; s: Stats; onNext: (l: CefrLevel) => void }) {
  const next = nextLevel(lang, level)
  const ready = s.total > 0 && s.mastered / s.total >= READY
  return (
    <section className="card level-card">
      <div className="area-head">
        <h2>Dit niveau: {level}</h2>
        <span className="muted small">{s.mastered} af {s.total} lært</span>
      </div>
      <p className="muted">{LEVEL_INFO[level].name}. {LEVEL_INFO[level].can}.</p>
      <StatusTubes s={s} />
      {ready && next && (
        <>
          <p>Du har lært det meste på {level}. Har du lyst til at gå videre?</p>
          <button className="secondary wide" onClick={() => onNext(next)}>Gå til {next}</button>
        </>
      )}
    </section>
  )
}

/** Knapperne A1, A2 … i et område: vis også stoffet fra de niveauer, man har været igennem. */
export function LevelTabs({ levels, value, onChange }: { levels: CefrLevel[]; value: CefrLevel; onChange: (l: CefrLevel) => void }) {
  if (levels.length < 2) return null
  return (
    <div className="level-switch" role="group" aria-label="Vis niveau">
      {levels.map((l) => (
        <button key={l} aria-pressed={l === value} className={l === value ? 'tab active' : 'tab'} onClick={() => onChange(l)}>{l}</button>
      ))}
    </div>
  )
}

export function Legend() {
  return (
    <p className="muted small legend">
      <Tube tone="done" /> lært (kan huskes i 14+ dage) <Tube tone="now" /> i gang <Tube tone="new" /> ny
    </p>
  )
}
