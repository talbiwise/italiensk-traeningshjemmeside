import { useState } from 'react'
import type { Progress, ProgressMap } from '../lib/srs'
import type { Store } from '../lib/store'
import { ERROR_LABELS, type CheckResult } from '../lib/check'
import { useRound } from '../lib/useRound'
import { Accents, RoundEnd, RoundHead } from '../components/Round'
import { Say, SlowToggle } from '../components/Say'
import { canSpeak } from '../lib/speech'
import { HintBox, WordList } from '../components/HintBox'
import { checkSr, partsOf, solvedCyrillic, solvedText, srHint, yours } from './check'
import { glossary } from './lexicon'
import { toCyrillic } from './script'
import { FORMS, PERSONS } from './verb'
import { SR_AREAS } from './items'
import { srEndPhoto } from './photos'
import type { SrItem } from './data'
import { SR_UNIT_BY_ID } from './units'
import { formsOf, type Forms } from './verbs'

const ACCENTS = ['č', 'ć', 'đ', 'š', 'ž']
const AREA = new Map(SR_AREAS.map((a) => [a.id, a]))

const KIND_TITLE = { short: 'At være', neg: 'Ikke at være', long: 'De lange former i korte svar' }

/** De seks former af «at være» med den rigtige fremhævet. */
const beForms = (verb: NonNullable<SrItem['verb']>): Forms => ({
  title: KIND_TITLE[verb.kind], rows: PERSONS.map(([p, da], i) => ({ who: `${p} (${da})`, form: FORMS[verb.kind][i], now: i === verb.person })),
})

function FormsBox({ forms }: { forms: Forms }) {
  return (
    <div className="prep-more">
      <p><strong>{forms.title}:</strong></p>
      <table className="forms">
        <tbody>{forms.rows.map((r) => <tr key={r.who} className={r.now ? 'current' : ''}><td className="muted">{r.who}</td><td lang="sr">{r.form}</td></tr>)}</tbody>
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
  // Kan man ikke lytte, oversætter man den danske sætning i stedet.
  const [quiet, setQuiet] = useState(!canSpeak)
  if (r.done || !item) return <RoundEnd photo={srEndPhoto(initial)} score={r.score} onExit={onExit} />

  const area = AREA.get(item.area)!
  const listening = item.area === 'slusanje'
  const unit = SR_UNIT_BY_ID.get(item.sub)
  const forms = item.verb ? beForms(item.verb) : item.base ? formsOf(item.base, item.display) : undefined
  const examples = item.more ?? unit?.examples.slice(0, 2) ?? []
  const [before, after] = item.task.split('___')
  const parts = result && partsOf(item, r.input, result)
  const skipped = result && !result.correct && !r.input.trim()
  const note = result && !result.correct && !skipped ? yours(item, r.input) : undefined
  const given = result && (parts
    ? <span className="gap filled">{parts.map((p, i) => <span key={i} className={p.ok ? 'part-ok' : 'part-bad'}>{listening && i > 0 ? ' ' : ''}{p.text}</span>)}</span>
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
        <div className="da">{listening && !result && !quiet ? 'Skriv det, du hører.' : item.da}</div>
        {listening
          ? <>
            {!result && !quiet && (
              <div className="listen">
                <Say text={item.display} lang="sr" label="Hør sætningen" />
                <SlowToggle />
                <button type="button" className="link" onClick={() => setQuiet(true)}>Jeg kan ikke lytte nu</button>
              </div>
            )}
            {!result && quiet && (
              <p className="hint">{canSpeak ? 'Skriv sætningen på serbisk. ' : 'Denne enhed kan ikke læse op. Skriv sætningen på serbisk i stedet.'}{canSpeak && <button type="button" className="link" onClick={() => setQuiet(false)}>Lyt igen</button>}</p>
            )}
            {given && <div className="task" lang="sr">{given}</div>}
          </>
          : item.read
          ? <><div className="task cyr" lang="sr-Cyrl">{item.task}</div>{given && <div className="task">{given}</div>}</>
          : <div className="task" lang="sr">{before}{given || <span className="gap">_____</span>}{after}</div>}
        {item.base && !result && <p className="muted">{item.choice ? 'Vælg mellem' : 'Grundform'}: <strong lang="sr">{item.choice ?? item.base}</strong></p>}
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
                    <li className="part-ok"><span aria-hidden="true">✓</span> <span><strong>Rigtigt:</strong> {listening ? 'ordene' : 'ordet'}</span></li>
                    <li className="part-bad"><span aria-hidden="true">✗</span> <span><strong>Ret:</strong> tegnet på bogstavet (č, ć, đ, š eller ž)</span></li>
                  </ul>
                )}
              </>
            )}
          <p>{!result.correct && 'Rigtigt svar: '}<strong className="right-word" lang="sr">{solvedText(item)}</strong>{!item.read && <span className="cyr-line" lang="sr-Cyrl">{solvedCyrillic(item)}</span>}</p>
          {note && <p>{note}</p>}
          <p className="explain">{item.explain}</p>
          {listening && <WordList words={glossary(item.display)} lang="sr" />}
          {forms && <FormsBox forms={forms} />}
          {unit && !item.vocabulary && <p className="small"><strong>Reglen:</strong> {unit.short}</p>}
          {examples.length > 0 && (
            <div className="prep-more prep-use">
              <p><strong>Flere eksempler:</strong></p>
              <ul>{examples.map(([s, da]) => <li key={s}><Say text={s} lang="sr">{s}</Say><span className="muted">{da}</span><span className="muted" lang="sr-Cyrl">{toCyrillic(s)}</span></li>)}</ul>
            </div>
          )}
          {!result.correct && <p><button className="link" onClick={() => onExplain(item)}>Se «{area.label}» på hjælpesiden</button></p>}
        </div>
      )}
      {result && <button ref={r.nextRef} className="primary wide" onClick={r.next}>Næste</button>}
    </div>
  )
}
