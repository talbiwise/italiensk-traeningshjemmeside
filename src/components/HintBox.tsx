import type { Hint } from '../lib/hint'
import type { Lang } from '../lib/levels'
import { Say } from './Say'

/** Ord med dansk betydning, som man kan trykke på og høre. */
export function WordList({ words, lang }: { words: [string, string][]; lang: Lang }) {
  return <ul className="word-list">{words.map(([w, da]) => <li key={w}><Say text={w} lang={lang}>{w}</Say> <span className="muted">{da}</span></li>)}</ul>
}

/** Hjælp til netop det spørgsmål, vist under opgaven, mens man svarer. */
export function HintBox({ hint, onMore, lang = 'it' }: { hint: Hint; onMore?: () => void; lang?: Lang }) {
  return (
    <div className="hint" role="region" aria-label="Hjælp til spørgsmålet">
      <p><strong>{hint.title}</strong></p>
      {hint.short && <p>{hint.short}</p>}
      {hint.steps && <ol className="plain">{hint.steps.map((s) => <li key={s}>{s}</li>)}</ol>}
      {hint.choices && (
        <dl>
          {hint.choices.map((c) => (
            <div key={c.word}>
              <dt lang={lang}>{c.word}</dt>
              <dd>{c.when}{c.example && <><span className="ex"><Say text={c.example[0]} lang={lang}>{c.example[0]}</Say></span><span className="muted small">{c.example[1]}</span></>}</dd>
            </div>
          ))}
        </dl>
      )}
      {hint.words && hint.words.length > 0 && <><p><strong>Ordene i sætningen:</strong></p><WordList words={hint.words} lang={lang} /></>}
      {hint.table && (
        <div className="table-wrap">
          <table className="forms">
            <thead><tr>{hint.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
            <tbody>{hint.table.rows.map((r) => <tr key={r.join('|')}>{r.map((c, i) => <td key={i} className={i === 0 ? 'muted' : ''}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      {hint.notes?.map((n) => <p key={n} className="small">{n}</p>)}
      {hint.letters && <details><summary>Vis de første bogstaver</summary><p lang={lang}>{hint.letters}</p></details>}
      {onMore && <button type="button" className="link small" onClick={onMore}>Åbn hele hjælpesiden</button>}
    </div>
  )
}
