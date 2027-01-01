import type { Progress, ProgressMap } from '../lib/srs'
import type { Store } from '../lib/store'
import { ERROR_LABELS, type CheckResult } from '../lib/check'
import { useRound } from '../lib/useRound'
import { Accents, RoundEnd, RoundHead } from '../components/Round'
import { Say } from '../components/Say'
import { HintBox } from '../components/HintBox'
import { checkSr, partsOf, solvedCyrillic, solvedText, srHint, yours } from './check'
import { toCyrillic } from './script'
import { FORMS, PERSONS } from './verb'
import { SR_AREAS } from './items'
import { srEndPhoto } from './photos'
import type { SrItem } from './data'

const ACCENTS = ['č', 'ć', 'đ', 'š', 'ž']
const AREA = new Map(SR_AREAS.map((a) => [a.id, a]))

const KIND_TITLE = { short: 'At være', neg: 'Ikke at være', long: 'De lange former i korte svar' }

/** De seks former af «at være» med den rigtige fremhævet. */
function BeBox({ verb }: { verb: NonNullable<SrItem['verb']> }) {
  return (
    <div className="prep-more">
      <p><strong>{KIND_TITLE[verb.kind]}:</strong></p>
      <table className="forms">
        <tbody>
          {PERSONS.map(([p, da], i) => (
            <tr key={p} className={i === verb.person ? 'current' : ''}><td className="muted">{p} ({da})</td><td lang="sr">{FORMS[verb.kind][i]}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function SrPractice({ initial, progress, store, onProgress, onExit, onExplain, onCurrent }: {
  initial: SrItem[]
  progress: ProgressMap
  store: Store
  onProgress: (p: Progress) => void
  onExit: () => void
  onExplain: (item: SrItem) => void
  onCurrent: (item: SrItem | undefined) => void
}) {
  const r = useRound<SrItem, CheckResult>({ initial, progress, store, check: checkSr, onProgress, onCurrent })
  const { item, result } = r
  if (r.done || !item) return <RoundEnd photo={srEndPhoto(initial)} score={r.score} onExit={onExit} />

  const area = AREA.get(item.area)!
  const [before, after] = item.task.split('___')
  const parts = result && partsOf(item, r.input, result)
  const skipped = result && !result.correct && !r.input.trim()
  const note = result && !result.correct && !skipped ? yours(item, r.input) : undefined
  const given = result && (parts
    ? <span className="gap filled">{parts.map((p, i) => <span key={i} className={p.ok ? 'part-ok' : 'part-bad'}>{p.text}</span>)}</span>
    : <span className={result.correct ? 'gap filled ok' : 'gap filled bad'}>{r.input.trim() || '_____'}</span>)

  return (
    <div className="screen practice" ref={r.screenRef}>
      <RoundHead pos={r.pos} total={r.queue.length} onExit={onExit} />
      <div className="prompt">
        <div className="area-tag">
          <p><span className="badge">{area.label}</span>{area.subs[item.sub] && <span className="muted">{area.subs[item.sub]}</span>}</p>
          {!result && (
            <span className="hint-actions">
              <button type="button" className="link" aria-expanded={r.hint === 'help'} onClick={() => r.setHint((h) => (h ? false : 'help'))}>{r.hint ? 'Skjul hjælp' : 'Vis hjælp'}</button>
            </span>
          )}
        </div>
        <div className="da">{item.da}</div>
        {item.read
          ? <><div className="task cyr" lang="sr-Cyrl">{item.task}</div>{given && <div className="task">{given}</div>}</>
          : <div className="task" lang="sr">{before}{given || <span className="gap">_____</span>}{after}</div>}
      </div>

      {!result && (
        <form onSubmit={r.submit}>
          {r.hint && <HintBox hint={srHint(item)} lang="sr" onMore={() => onExplain(item)} />}
          <input
            ref={r.inputRef}
            className="answer"
            value={r.input}
            onChange={(e) => r.setInput(e.target.value)}
            lang="sr"
            autoCapitalize="off"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            placeholder={item.read ? 'Med latinske bogstaver' : 'Dit svar'}
          />
          <Accents chars={ACCENTS} onChar={r.addChar} />
          <button ref={r.checkRef} className="primary wide" type="submit">Tjek</button>
          <button type="button" className="link give-up" onClick={r.reveal}>Jeg ved det ikke, vis svaret</button>
        </form>
      )}

      {result && (
        <div className={`feedback ${result.correct ? 'ok' : 'bad'}`}>
          <div className="feedback-say"><Say text={solvedText(item)} lang="sr" label={item.read || !item.task.includes('___') ? 'Hør ordet' : 'Hør sætningen'} /></div>
          {result.correct
            ? <p className="verdict">✓ Rigtigt!</p>
            : (
              <>
                <p className={result.errorType === 'accent' ? 'verdict partly' : 'verdict'}>{skipped ? 'Her er svaret' : result.errorType === 'accent' ? 'Næsten rigtigt' : item.verb ? ERROR_LABELS.other : 'Ikke rigtigt'}</p>
                {result.errorType === 'accent' && (
                  <ul className="partly-list">
                    <li className="part-ok"><span aria-hidden="true">✓</span> <span><strong>Rigtigt:</strong> ordet</span></li>
                    <li className="part-bad"><span aria-hidden="true">✗</span> <span><strong>Ret:</strong> tegnet på bogstavet (č, ć, đ, š eller ž)</span></li>
                  </ul>
                )}
              </>
            )}
          <p>{!result.correct && 'Rigtigt svar: '}<strong className="right-word" lang="sr">{solvedText(item)}</strong>{!item.read && <span className="cyr-line" lang="sr-Cyrl">{solvedCyrillic(item)}</span>}</p>
          {note && <p>{note}</p>}
          <p className="explain">{item.explain}</p>
          {item.verb && <BeBox verb={item.verb} />}
          {item.more && (
            <div className="prep-more prep-use">
              <p><strong>Flere eksempler:</strong></p>
              <ul>{item.more.map(([s, da]) => <li key={s}><Say text={s} lang="sr">{s}</Say><span className="muted">{da}</span><span className="muted" lang="sr-Cyrl">{toCyrillic(s)}</span></li>)}</ul>
            </div>
          )}
          {!result.correct && <p><button className="link" onClick={() => onExplain(item)}>Se «{area.label}» på hjælpesiden</button></p>}
        </div>
      )}
      {result && <button ref={r.nextRef} className="primary wide" onClick={r.next}>Næste</button>}
    </div>
  )
}
