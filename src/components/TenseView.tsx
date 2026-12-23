import { AREAS, FORM_ITEMS, PERSONS, TENSES, type Tense } from '../lib/items'
import { TENSE_INTROS } from '../data/tenses'
import { IrregularTable } from './Reference'

const FORM_BY_ID = new Map(FORM_ITEMS.map((i) => [i.id, i.display]))

interface Props {
  tense: Tense
  introduced: boolean
  known: Tense[]
  onWarmup: () => void
  onSkip: () => void
  onPractice: () => void
  onBack: () => void
}

export function TenseView({ tense, introduced, known, onWarmup, onSkip, onPractice, onBack }: Props) {
  const intro = TENSE_INTROS[tense]
  const label = (t: Tense) => AREAS[0].subs[t]
  // Den nye tid står side om side med de kendte, i fast rækkefølge.
  const columns = TENSES.filter((t) => t === tense || known.includes(t))
  const verbs = tense === 'passato' ? ['parlare', 'andare', 'essere'] : ['parlare', 'andare']

  return (
    <div className="screen tense">
      <div className="area-head">
        <h1>{label(tense)}</h1>
        <button className="link" onClick={onBack}>← Tilbage</button>
      </div>

      <h3>Hvornår</h3>
      <ul className="plain">{intro.use.map((u) => <li key={u}>{u}</li>)}</ul>
      <h3>Sådan dannes den</h3>
      <ul className="plain">{intro.form.map((u) => <li key={u}>{u}</li>)}</ul>
      <h3>Vigtige uregelmæssige</h3>
      <IrregularTable tense={tense} />

      {verbs.map((v) => (
        <div className="table-wrap" key={v}>
          <table className="forms">
            <thead>
              <tr>
                <th>{v}</th>
                {columns.map((t) => (
                  <th key={t} className={t === tense ? 'current' : ''}>{label(t)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERSONS.map((p, i) => (
                <tr key={p}>
                  <td className="muted">{p}</td>
                  {columns.map((t) => (
                    <td key={t} className={t === tense ? 'current' : ''}>{FORM_BY_ID.get(`v:${v}:${t}:${i}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      {introduced ? (
        <div className="actions">
          <button className="primary" onClick={onPractice}>Øv kun denne tid</button>
          <button className="secondary" onClick={onWarmup}>Bøjningsskema</button>
        </div>
      ) : (
        <>
          <p className="muted small">
            Først en kort opvarmning med bøjningsskemaet. Bagefter kommer tiden med i de blandede sætningsøvelser.
          </p>
          <div className="actions">
            <button className="primary" onClick={onWarmup}>Opvarmning: bøjningsskema</button>
            <button className="secondary" onClick={onSkip}>Spring over – jeg kender tiden</button>
          </div>
        </>
      )}
    </div>
  )
}
