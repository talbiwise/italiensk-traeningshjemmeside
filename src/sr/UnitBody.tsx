import { Say } from '../components/Say'
import { toCyrillic } from './script'
import type { SrUnit } from './dsl'

/** En lektion, som i en lærebog: kort fortalt, trin, tabel, eksempler, ordliste og detaljer, der kan foldes ud. */
export function UnitBody({ unit: u }: { unit: SrUnit }) {
  return (
    <>
      <p className="lesson-short">{u.short}</p>
      {u.steps.length > 0 && <ol className="plain">{u.steps.map((s) => <li key={s}>{s}</li>)}</ol>}
      {u.table && (
        <div className="table-wrap">
          <table className="forms">
            <thead><tr>{u.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
            <tbody>{u.table.rows.map((r) => <tr key={r.join('|')}>{r.map((c, i) => <td key={i} className={i === 0 ? 'muted' : ''} lang={i === 0 ? undefined : 'sr'}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      {u.lists.map((l) => (
        <div key={l.title}>
          <p><strong>{l.title}:</strong></p>
          <div className="table-wrap">
            <table className="forms">
              <tbody>{l.rows.map((r) => <tr key={r.join('|')}>{r.map((c, i) => <td key={i} className={i === 0 ? 'muted' : ''} lang={i === 0 ? undefined : 'sr'}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </div>
      ))}
      {u.examples.length > 0 && (
        <div className="prep-use">
          <p><strong>Eksempler:</strong></p>
          <ul>{u.examples.map(([s, da]) => <li key={s}><Say text={s} lang="sr">{s}</Say><span className="muted">{da}</span><span className="muted" lang="sr-Cyrl">{toCyrillic(s)}</span></li>)}</ul>
        </div>
      )}
      {u.words.length > 0 && (
        <details className="more" open={u.words.length <= 15}>
          <summary>Ordene ({u.words.length})</summary>
          <div className="table-wrap">
            <table className="ref-table sr-table"><tbody>{u.words.map(([s, da]) => <tr key={s}><td><Say text={s} lang="sr"><strong>{s}</strong></Say></td><td>{da}</td></tr>)}</tbody></table>
          </div>
        </details>
      )}
      {u.more.map(([t, x]) => <details className="more" key={t}><summary>{t}</summary><p>{x}</p></details>)}
    </>
  )
}
