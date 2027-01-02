import { useEffect } from 'react'
import type { LessonArea } from '../lib/lessons'
import { TOPIC_BY_ID, TOPICS } from '../data/grammar'
import type { Topic } from '../data/grammar/types'
import { THEME_BY_ID, THEMES, type Theme } from '../data/words'
import type { CefrLevel } from '../lib/levels'
import { Say } from './Say'

// Lektionerne i Grammatik og Ordforråd. De vises, første gang man åbner dem, og kan altid findes igen på hjælpesiden.

export function TopicBody({ topic: t }: { topic: Topic }) {
  return (
    <>
      <p className="lesson-short">{t.short}</p>
      {t.steps.length > 0 && <><h3>Sådan gør du</h3><ol className="plain">{t.steps.map((s) => <li key={s}>{s}</li>)}</ol></>}
      {t.tables.map((x, n) => (
        <div key={n}>
          {x.title && <h3>{x.title}</h3>}
          <div className="table-wrap">
            <table className="forms">
              <thead><tr>{x.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
              <tbody>{x.rows.map((r) => <tr key={r.join('|')}>{r.map((c, i) => <td key={i} className={i === 0 ? 'muted' : ''}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
      ))}
      <div className="prep-use">
        <p><strong>Eksempler:</strong></p>
        <ul>{t.examples.map(([it, da]) => <li key={it}><Say text={it}>{it}</Say> <span className="muted">{da}</span></li>)}</ul>
      </div>
      {t.more.length > 0 && <details className="more"><summary>Flere detaljer</summary><ul className="plain">{t.more.map((m) => <li key={m}>{m}</li>)}</ul></details>}
    </>
  )
}

export function ThemeBody({ theme: t }: { theme: Theme }) {
  return (
    <>
      <p className="lesson-short">{t.tip}</p>
      <div className="table-wrap">
        <table className="ref-table">
          <thead><tr><th>Italiensk</th><th>Dansk</th></tr></thead>
          <tbody>{t.words.map((w) => <tr key={w.word}><td><Say text={w.word}><strong>{w.word}</strong></Say></td><td>{w.meaning}</td></tr>)}</tbody>
        </table>
      </div>
    </>
  )
}

export function LessonView({ area, id, onStart, onBack }: { area: LessonArea; id: string; onStart: () => void; onBack: () => void }) {
  useEffect(() => { window.scrollTo(0, 0) }, [id])
  const topic = area === 'grammatica' ? TOPIC_BY_ID.get(id) : undefined
  const theme = area === 'lessico' ? THEME_BY_ID.get(id) : undefined
  return (
    <div className="screen tense">
      <div className="area-head">
        <h1>{(topic ?? theme)!.title}</h1>
        <button className="link" onClick={onBack}>← Tilbage</button>
      </div>
      {topic && <TopicBody topic={topic} />}
      {theme && <ThemeBody theme={theme} />}
      <button className="primary wide" onClick={onStart}>Start øvelserne</button>
      <p className="muted small">Du kan altid finde lektionen igen under «Hjælp».</p>
    </div>
  )
}

/** Alle lektioner på hjælpesiden, niveau for niveau. Den, man kommer fra, er foldet ud. */
export function LessonGuide({ area, focus }: { area: LessonArea; focus?: string }) {
  const list: (Topic | Theme)[] = area === 'grammatica' ? TOPICS : THEMES
  useEffect(() => {
    if (focus) document.getElementById(`lesson-${focus}`)?.scrollIntoView({ block: 'start' })
  }, [focus])
  const levels = [...new Set(list.map((t) => t.level))]
  const jump = (l: CefrLevel) => document.getElementById(`lessons-${l}`)?.scrollIntoView({ block: 'start' })
  return (
    <>
      <div className="jump">{levels.map((l) => <button key={l} className="link" onClick={() => jump(l)}>{l}</button>)}</div>
      {levels.map((l) => (
        <section key={l} id={`lessons-${l}`} className="card ref-section">
          <h2>{area === 'grammatica' ? 'Grammatik' : 'Ordforråd'} på {l}</h2>
          {list.filter((t) => t.level === l).map((t) => (
            <details key={t.id} id={`lesson-${t.id}`} className="more unit" open={t.id === focus}>
              <summary>{t.title}</summary>
              {'words' in t ? <ThemeBody theme={t} /> : <TopicBody topic={t} />}
            </details>
          ))}
        </section>
      ))}
    </>
  )
}
