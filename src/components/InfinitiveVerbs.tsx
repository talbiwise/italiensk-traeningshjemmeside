import { useState } from 'react'
import { INFINITIVE_VERBS, VERB_CATEGORIES, isException, type InfinitiveVerb } from '../data/infinitiveVerbs'

const TITLE = new Map(VERB_CATEGORIES.map((c) => [c.id, c.title]))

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
      <p><strong>Huskeregel:</strong> <strong>a</strong> peger frem mod handlingen (gå hen, begynde, lære). <strong>di</strong> står ved det, man siger, tænker eller føler, og når man slutter. Kunne, skulle og ville har ingenting (–). Reglen har undtagelser, og de er markeret.</p>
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
