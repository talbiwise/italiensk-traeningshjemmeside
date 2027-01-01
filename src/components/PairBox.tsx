import { Say } from './Say'
import type { VerbPair } from '../data/verbPairs'

/** To verber eller præpositioner, der er lette at forveksle, stillet op under hinanden. */
export function PairBox({ pair }: { pair: VerbPair }) {
  return (
    <div className="prep-more prep-use">
      <p><strong>{pair.title}</strong> {pair.intro}</p>
      {pair.sides.map((s) => s && (
        <div key={s.verb}>
          <p><strong lang="it">{s.verb}</strong>: {s.takes}</p>
          <ul>
            {s.examples.map(([it, da]) => <li key={it}><Say text={it}>{it}</Say> <span className="muted">{da}</span></li>)}
          </ul>
        </div>
      ))}
      {pair.tip && <p>{pair.tip}</p>}
    </div>
  )
}
