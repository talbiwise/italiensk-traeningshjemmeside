import { ERROR_LABELS, type ErrorType } from '../lib/check'
import type { ProgressMap } from '../lib/srs'

/** `find` giver opgaven og svaret for en øvelse, eller undefined hvis rækken ikke hører til sproget. */
export function StatsView({ progress, find, onBack }: {
  progress: ProgressMap
  find: (id: string) => { task: string; answer: string } | undefined
  onBack: () => void
}) {
  const list = Object.values(progress).filter((p) => find(p.itemId))
  const hardest = list
    .filter((p) => p.wrong > 0)
    .sort((a, b) => b.wrong / (b.correct + b.wrong) - a.wrong / (a.correct + a.wrong) || b.wrong - a.wrong)
    .slice(0, 20)

  const errorCounts: Partial<Record<ErrorType, number>> = {}
  for (const p of list) {
    if (p.lastError && p.box < 2) {
      const e = p.lastError as ErrorType
      errorCounts[e] = (errorCounts[e] ?? 0) + 1
    }
  }

  return (
    <div className="screen">
      <div className="area-head">
        <h1>Det du har svært ved</h1>
        <button className="link" onClick={onBack}>← Tilbage</button>
      </div>

      {Object.keys(errorCounts).length > 0 && (
        <>
          <h3>Typiske fejl lige nu</h3>
          <ul className="plain">
            {Object.entries(errorCounts)
              .sort((a, b) => b[1] - a[1])
              .map(([e, n]) => (
                <li key={e}>{ERROR_LABELS[e as ErrorType]}: <strong>{n}</strong></li>
              ))}
          </ul>
        </>
      )}

      <h3>Sværeste øvelser</h3>
      {hardest.length === 0 ? (
        <p className="muted">Ingen fejl endnu.</p>
      ) : (
        <table className="hard">
          <thead>
            <tr><th>Øvelse</th><th>Svar</th><th>Rigtige/forkerte</th></tr>
          </thead>
          <tbody>
            {hardest.map((p) => {
              const item = find(p.itemId)!
              return (
                <tr key={p.itemId}>
                  <td>{item.task}</td>
                  <td><strong>{item.answer}</strong></td>
                  <td>{p.correct}/{p.wrong}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}
