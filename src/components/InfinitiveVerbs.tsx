import { useState } from 'react'
import { INFINITIVE_VERBS, VERB_CATEGORIES, VERB_RULE, VERB_RULE_TIP, isException, revealsTip, type InfinitiveVerb } from '../data/infinitiveVerbs'

const TITLE = new Map(VERB_CATEGORIES.map((c) => [c.id, c.title]))

/** Huskereglen i tre linjer. Før svaret gives `task` med: undtagelsen nævnes ikke, når den selv er svaret. */
export function VerbRule({ task }: { task?: string }) {
  const tip = !task || !revealsTip(task)
  return (
    <div className="verb-rule">
      <ul>{VERB_RULE.map((r) => <li key={r.prep}><strong lang="it">{r.prep === '–' ? 'intet' : r.prep}</strong><span>{r.when}</span></li>)}</ul>
      <p>I tvivl? Gæt på di.{tip && <> Vigtigste undtagelse: <span lang="it">{VERB_RULE_TIP[0]}</span> ({VERB_RULE_TIP[1]}).</>}</p>
      {!tip && <p>Pas på: «prøve» hedder både provare og cercare, og de tager ikke det samme. Reglen gælder provare.</p>}
      <p className="muted small">Gælder efter et verbum. «For at» er per, og efter qualcosa, molto og niente er det da.</p>
    </div>
  )
}

function Rows({ rows, grouped }: { rows: InfinitiveVerb[]; grouped?: boolean }) {
  return (
    <div className="table-wrap">
      <table className="ref-table verb-preps">
        <thead><tr><th>Verbum</th><th>+</th><th>{grouped ? 'Dansk' : 'Dansk og kategori'}</th></tr></thead>
        <tbody>
          {rows.map((v) => (
            <tr key={v[0]}>
              <td lang="it">{v[0]}</td>
              <td lang="it"><strong>{v[1]}</strong></td>
              <td>{v[2]}{!grouped && <span className="verb-cat">{TITLE.get(v[3])}</span>}{isException(v) && <span className="verb-exception">Undtagelse</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** De 100 verber, enten alfabetisk med kategorien ved hvert verbum eller samlet efter kategori. */
export function InfinitiveVerbs() {
  const [grouped, setGrouped] = useState(false)
  return (
    <>
      <VerbRule />
      <div className="verb-switch" role="group" aria-label="Rækkefølge">
        <button className={grouped ? 'link' : 'link on'} aria-pressed={!grouped} onClick={() => setGrouped(false)}>Alfabetisk</button>
        <button className={grouped ? 'link on' : 'link'} aria-pressed={grouped} onClick={() => setGrouped(true)}>Efter kategori</button>
      </div>
      {!grouped && <Rows rows={INFINITIVE_VERBS} />}
      {grouped && VERB_CATEGORIES.map((c) => {
        const all = INFINITIVE_VERBS.filter((v) => v[3] === c.id)
        return (
          <div key={c.id}>
            <h3>{c.title}{c.prep && <>: <span className="verb-usual">{c.prep === '–' ? 'ingen præposition' : c.prep}</span></>}</h3>
            <Rows grouped rows={[...all.filter((v) => !isException(v)), ...all.filter(isException)]} />
          </div>
        )
      })}
    </>
  )
}
