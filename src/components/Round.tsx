import { StepTubes } from './Tubes'

// Dele af en runde, der er ens for alle sprog.

export function RoundHead({ pos, total, onExit }: { pos: number; total: number; onExit: () => void }) {
  return (
    <div className="practice-head">
      <button className="link" onClick={onExit}>← Stop</button>
      <StepTubes pos={pos} total={total} />
      <span className="muted small">{pos + 1} af {total}</span>
    </div>
  )
}

/** Knapper til de bogstaver, tastaturet ikke har. */
export function Accents({ chars, onChar }: { chars: string[]; onChar: (c: string) => void }) {
  return (
    <div className="accents">
      {chars.map((c) => <button type="button" key={c} onClick={() => onChar(c)}>{c}</button>)}
    </div>
  )
}

export function RoundEnd({ photo, score, record = true, note, onExit }: {
  photo?: string
  score: { answered: number; correct: number }
  record?: boolean
  note?: string
  onExit: () => void
}) {
  const pct = score.answered ? Math.round((score.correct / score.answered) * 100) : 0
  return (
    <div className="screen done">
      {photo && <img className="card-photo" src={photo} alt="" />}
      <h2>Runden er slut</h2>
      <p className="big">{pct}% rigtige</p>
      <p className="muted">
        {score.correct} af {score.answered} svar var rigtige.{' '}
        {record
          ? 'De forkerte kommer igen snart, de rigtige først om nogle dage.'
          : 'Opvarmningen tæller ikke med i din status.'}
      </p>
      {note && <p className="note">{note}</p>}
      <button className="primary" onClick={onExit}>Tilbage til oversigten</button>
    </div>
  )
}
