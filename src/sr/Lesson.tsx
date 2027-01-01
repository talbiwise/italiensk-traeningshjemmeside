import { useEffect } from 'react'
import type { SrUnit } from './dsl'
import { UnitBody } from './UnitBody'

/** Lektionen vises, første gang man åbner den: først forklaringen, så øvelserne. */
export function Lesson({ unit, onStart, onBack }: { unit: SrUnit; onStart: () => void; onBack: () => void }) {
  useEffect(() => { window.scrollTo(0, 0) }, [unit.id])
  return (
    <div className="screen tense">
      <div className="area-head">
        <h1>{unit.title}</h1>
        <button className="link" onClick={onBack}>← Tilbage</button>
      </div>
      <UnitBody unit={unit} />
      <button className="primary wide" onClick={onStart}>Start øvelserne</button>
      <p className="muted small">Du kan altid finde lektionen igen under «Hjælp».</p>
    </div>
  )
}
