import { endPhoto } from '../data/photos'
import { useState, type ReactNode } from 'react'
import { AREAS, type Item } from '../lib/items'
import { checkAnswer, ERROR_LABELS, type CheckResult } from '../lib/check'
import { partlyRight, type Part } from '../lib/partial'
import { answerPrep, beforeInfinitive, alsoRight, hasDoublePrep, prepFeedback } from '../lib/prepFeedback'
import { pronounFeedback } from '../lib/pronounFeedback'
import { PRONOUN_HELP } from '../data/pronounGuide'
import { pronounHelpSub } from '../data/pronounUses'
import { conjForms, PERSONS_DA, PERSONS_IT, wrongPerson } from '../lib/conjugation'
import type { Conjugation } from '../data/stories'
import { VERB_PAIR_BY_ID } from '../data/verbPairs'
import { PairBox } from './PairBox'
import { hasRule } from '../data/memoryRules'
import { RuleBox } from './RuleBox'
import { INFINITIVE_VERBS_TITLE } from '../data/infinitiveVerbs'
import { numberNote } from '../data/numberNotes'
import type { WordPair } from '../data/wordPairs'
import { mixedUp, wordPairFor } from '../lib/wordNote'
import type { Progress, ProgressMap } from '../lib/srs'
import { useRound } from '../lib/useRound'
import type { Store } from '../lib/store'
import { Accents, RoundEnd, RoundHead } from './Round'
import { Say, SlowToggle } from './Say'
import { canSpeak, spokenAnswer } from '../lib/speech'
import { TOPIC_BY_ID } from '../data/grammar'
import { HintBox } from './HintBox'
import { hintFor } from '../lib/hint'

const ACCENTS = ['à', 'è', 'é', 'ì', 'ò', 'ù', "'"]

interface Props {
  title: string
  initial: Item[]
  progress: ProgressMap
  store: Store
  onProgress: (p: Progress) => void
  onExit: () => void
  /** false = opvarmning: svarene gemmes ikke og påvirker ikke status. */
  record?: boolean
  /** Kaldes én gang, når runden er gennemført. */
  onDone?: () => void
  /** Ekstra tekst på slutskærmen. */
  endNote?: string
  /**
   * Åbner hjælpesiden for den aktuelle øvelse uden at afbryde runden. `at` er afsnittet:
   * «answer» = ved svaret, «area» = øverst i området, så svaret ikke afsløres, «double» = to præpositioner i træk.
   */
  onExplain?: (item: Item, at: 'answer' | 'area' | 'double', prep?: string) => void
  /** Fortæller, hvilken øvelse der vises, og om den er besvaret (til «Hjælp» i toppen). */
  onCurrent?: (item: Item | undefined, answered: boolean) => void
}

export const MIXED_NOTE = 'Blandet øvelse føles sværere end én tid ad gangen – men du husker mere bagefter.'

const wrongPrepOf = (item: Item | undefined, result: CheckResult | null) => item?.area === 'preposizioni' && result?.errorType === 'other'

/** Hele sætningen med svaret fremhævet, med stort bogstav når hullet begynder en sætning. */
function Solved({ task, answer }: { task: string; answer: string }) {
  const [before, after] = task.split('___')
  const start = /(^|[.!?]\s+)$/.test(before)
  return <span lang="it">{before}<strong className="right-word">{start ? answer[0].toUpperCase() + answer.slice(1) : answer}</strong>{after}</span>
}

interface Given {
  text: string
  ok: boolean
  /** Delvist rigtigt svar: det rigtige vises grønt, resten rødt. */
  parts?: Part[]
}

/** Hullet: tomt, eller med brugerens svar efter tjek. */
function Gap({ given }: { given?: Given }) {
  if (!given) return <span className="gap">_____</span>
  if (given.parts) return <span className="gap filled">{given.parts.map((p, i) => <span key={i} className={p.ok ? 'part-ok' : 'part-bad'}>{p.text}</span>)}</span>
  return <span className={given.ok ? 'gap filled ok' : 'gap filled bad'}>{given.text || '_____'}</span>
}

const AREA_LABEL = new Map(AREAS.map((a) => [a.id, a.label]))

/**
 * Området øvelsen hører til, og fx tiden eller samtalen. Vises på alle øvelser, så man kan se det i den blandede
 * repetition. Delen (`sub`) vises ikke for præpositioner og pronominer, for den kan afsløre svaret.
 */
function AreaTag({ item, action }: { item: Item; action?: ReactNode }) {
  const detail = item.kind === 'gap' ? item.badge : item.tenseLabel
  return (
    <div className="area-tag">
      <p>
        <span className="badge">{AREA_LABEL.get(item.area)}</span>
        {detail && <span className="muted">{detail}</span>}
      </p>
      {action}
    </div>
  )
}

/** Lytteøvelse: sætningen kan kun høres. Kan man ikke lytte, får man den danske sætning i stedet. */
function ListenPrompt({ item, given, action }: { item: Item & { kind: 'gap' }; given?: Given; action?: ReactNode }) {
  const [quiet, setQuiet] = useState(!canSpeak)
  return (
    <div className="prompt">
      <AreaTag item={item} action={action} />
      {given || quiet ? <div className="da">{item.da}</div> : <div className="da">Skriv det, du hører.</div>}
      {!given && quiet && <p className="hint">{canSpeak ? 'Skriv sætningen på italiensk.' : 'Denne enhed kan ikke læse op. Skriv sætningen på italiensk i stedet.'}</p>}
      {!given && !quiet && (
        <div className="listen">
          <Say text={item.display} label="Hør sætningen" />
          <SlowToggle />
          <button type="button" className="link" onClick={() => setQuiet(true)}>Jeg kan ikke lytte nu</button>
        </div>
      )}
      {given && <div className="task"><Gap given={given} /></div>}
    </div>
  )
}

export function Prompt({ item, given, action }: { item: Item; given?: Given; action?: ReactNode }) {
  if (item.kind === 'verb') {
    const reflexive = item.verb.endsWith('si')
    return (
      <div className="prompt">
        <AreaTag item={item} action={action} />
        <div className="verb">
          {item.verb} <span className="muted">({item.verbDa})</span>
        </div>
        <div className="person">{item.person} {given ? <Gap given={given} /> : '…'}</div>
        <p className="hint">
          {item.sub === 'passato' ? 'Skriv hjælpeverbum + participium. ' : ''}
          {reflexive ? 'Skriv med refleksivt pronomen (mi, ti, si …).' : ''}
        </p>
      </div>
    )
  }
  if (item.kind === 'sentence') {
    const [b, a] = item.task.split('___')
    return (
      <div className="prompt">
        <AreaTag item={item} action={action} />
        <div className="small muted">
          {item.verb} ({item.verbDa})
        </div>
        <div className="da">{item.da}</div>
        <div className="task">
          {b}
          <Gap given={given} />
          {a}
        </div>
      </div>
    )
  }
  if (item.area === 'ascolto') return <ListenPrompt key={item.id} item={item} given={given} action={action} />
  const [before, after] = item.task.split('___')
  return (
    <div className="prompt">
      <AreaTag item={item} action={action} />
      {item.source && <div className="source">{item.source}</div>}
      <div className="da">{item.da}</div>
      <div className="task">
        {before}
        <Gap given={given} />
        {after}
      </div>
    </div>
  )
}

/** Verbets seks former med den aktuelle person fremhævet. */
function ConjBox({ conj }: { conj: Conjugation }) {
  return (
    <div className="prep-more">
      <p><strong>Bøjning, {conj.tense === 'passato' ? 'passato prossimo' : 'presente'}:</strong></p>
      <table className="forms">
        <tbody>
          {conjForms(conj).map((form, i) => (
            <tr key={PERSONS_DA[i]} className={i === conj.person ? 'current' : ''}><td className="muted">{PERSONS_IT[i]} ({PERSONS_DA[i]})</td><td lang="it">{form}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** To ord, der ligner hinanden, stillet op under hinanden. */
function WordPairBox({ pair }: { pair: WordPair }) {
  return (
    <div className="prep-more prep-use">
      <p><strong>{pair.title}</strong></p>
      <ul>
        {pair.words.map((w) => (
          <li key={w.word}>
            <span><Say text={w.word}><strong>{w.word}</strong></Say>: {w.da}.</span>
            <Say text={w.example[0]}>{w.example[0]}</Say>
            <span className="muted">{w.example[1]}</span>
          </li>
        ))}
      </ul>
      {pair.tip && <p>{pair.tip}</p>}
    </div>
  )
}

export function Practice({ title, initial, progress, store, onProgress, onExit, record = true, onDone, endNote, onExplain, onCurrent }: Props) {
  const { queue, pos, item, done, input, setInput, result, score, hint, setHint, inputRef, nextRef, checkRef, screenRef, submit, reveal, next, addChar } =
    useRound<Item, CheckResult>({ initial, progress, store, check: checkAnswer, onProgress, record, onDone, onCurrent })

  const pair = item && VERB_PAIR_BY_ID.get(item.id)
  const wordPair = item && wordPairFor(item)
  // «Jeg ved det ikke»: svaret vises uden at rette på noget.
  const skipped = !!result && !result.correct && !input.trim()
  const mixed = item && result && !result.correct ? mixedUp(item, input) : undefined
  const partly = item && result && !skipped ? partlyRight(item, input, result) : undefined
  const number = item && item.kind !== 'verb' ? numberNote(`${item.kind === 'gap' ? item.source ?? '' : ''} ${item.task.replace('___', item.display)}`) : undefined
  const showPair = pair && (!pair.onlyWrong || wrongPrepOf(item, result))
  const other = item && item.area !== 'ascolto' && result?.correct ? alsoRight(item, input) : undefined
  const helpPrep = item?.area === 'preposizioni' ? answerPrep(item, input, result?.correct ?? false) : undefined
  const wrongPrep = !skipped && wrongPrepOf(item, result)
  const topic = item?.area === 'grammatica' ? TOPIC_BY_ID.get(item.sub) : undefined

  if (done || !item) {
    return <RoundEnd photo={endPhoto(initial)} score={score} record={record} note={endNote} onExit={onExit} />
  }

  return (
    <div className="screen practice" ref={screenRef}>
      <RoundHead pos={pos} total={queue.length} onExit={onExit} />
      {!record && <p className="muted small practice-title">{title}</p>}

      <Prompt
        item={item}
        given={result ? { text: input.trim(), ok: result.correct, parts: partly?.parts } : undefined}
        action={!result && (
          <span className="hint-actions">
            {hasRule(item) && <button type="button" className="link" aria-expanded={hint === 'rule'} onClick={() => setHint((h) => (h === 'rule' ? false : 'rule'))}>{hint === 'rule' ? 'Skjul regel' : 'Huskeregel'}</button>}
            <button type="button" className="link" aria-expanded={hint === 'help'} onClick={() => setHint((h) => (h === 'help' ? false : 'help'))}>{hint === 'help' ? 'Skjul hjælp' : 'Vis hjælp'}</button>
          </span>
        )}
      />

      {!result && <form onSubmit={submit}>
        {hint === 'rule' && (
          <div className="hint" role="region" aria-label="Huskeregel">
            <RuleBox item={item} before />
          </div>
        )}
        {hint === 'help' && <HintBox hint={hintFor(item)} onMore={onExplain && (() => onExplain(item, 'area'))} />}
        <input
          ref={inputRef}
          className="answer"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          lang="it"
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          placeholder={item.area === 'ascolto' ? 'Skriv sætningen' : item.area === 'preposizioni' ? 'Præposition, evt. med artikel' : 'Dit svar'}
        />
        <Accents chars={ACCENTS} onChar={addChar} />
        <button ref={checkRef} className="primary wide" type="submit">Tjek</button>
        <button type="button" className="link give-up" onClick={reveal}>Jeg ved det ikke, vis svaret</button>
      </form>}

      {result && (
        <div className={`feedback ${result.correct ? 'ok' : 'bad'}`}>
          <div className="feedback-say"><Say text={spokenAnswer(item, input, result.correct)} label={item.kind === 'verb' ? 'Hør formen' : 'Hør sætningen'} /></div>
          {result.correct ? (
            <>
              <p className="verdict">✓ Rigtigt!</p>
              {other && item.kind === 'gap' && <p>{other.label}: <Solved task={item.task} answer={other.answer} /></p>}
            </>
          ) : (
            <>
              <p className={partly && !wrongPrep ? 'verdict partly' : 'verdict'}>{skipped ? 'Her er svaret' : partly && !wrongPrep ? 'Næsten rigtigt' : wrongPrep ? 'Forkert præposition' : (item.area === 'lessico' || item.area === 'ascolto') && result.errorType === 'other' ? 'Ikke rigtigt' : ERROR_LABELS[result.errorType ?? 'other']}</p>
              {partly && (
                <ul className="partly-list">
                  <li className="part-ok"><span aria-hidden="true">✓</span> <span><strong>Rigtigt:</strong> {partly.right}</span></li>
                  <li className="part-bad"><span aria-hidden="true">✗</span> <span><strong>Ret:</strong> {mixed ? 'det er et andet ord' : partly.missing}</span></li>
                </ul>
              )}
              <p>Rigtigt svar: {item.kind !== 'verb' && item.task.includes('___')
                ? <Solved task={item.task} answer={item.display} />
                : <strong>{item.display}</strong>}</p>
              {mixed && <p>Du skrev <strong lang="it">{mixed.typed}</strong>. Det ord findes, men det betyder noget andet: {mixed.word.da}.</p>}
            </>
          )}
          <p className="explain">{item.explain}</p>
          {number && <p><strong lang="it">{number.word}</strong> er {number.number} på italiensk, selv om dansk siger «{number.da}». {number.why}</p>}
          {item.kind === 'gap' && item.conj && (
            <>
              {!result.correct && !skipped && wrongPerson(item.conj, input, item.display) && <p>{wrongPerson(item.conj, input, item.display)}</p>}
              <ConjBox conj={item.conj} />
            </>
          )}
          {showPair && <PairBox pair={pair} />}
          {wordPair && <WordPairBox pair={wordPair} />}
          {(item.area === 'preposizioni' || item.area === 'pronomi') && (() => {
            const fb = (item.area === 'pronomi' ? pronounFeedback : prepFeedback)(item, input, result.correct)
            return (
              <div className="prep-more">
                {fb.contraction && <p>{fb.contraction}</p>}
                {fb.yours && !skipped && !(partly && item.area === 'preposizioni' && fb.yours.startsWith('Præpositionen')) && <p>{fb.yours}</p>}
                {fb.use && showPair && (
                  <details className="small">
                    <summary>Regel og flere eksempler</summary>
                    <p>{fb.use.rule}</p>
                    <ul className="plain">{fb.use.examples.map(([it, da]) => <li key={it}><Say text={it}>{it}</Say> <span className="muted">{da}</span></li>)}</ul>
                  </details>
                )}
                {fb.use && !showPair && (
                  <div className="prep-use">
                    <p><strong>{fb.use.label ?? 'Regel'}:</strong> {fb.use.rule}</p>
                    <ul>
                      {fb.use.examples.map(([it, da]) => <li key={it}><Say text={it}>{it}</Say> <span className="muted">{da}</span></li>)}
                    </ul>
                  </div>
                )}
                {fb.rules && (
                  <details className="small">
                    <summary>{fb.ruleTitle}</summary>
                    <ul className="plain">{fb.rules.map((r) => <li key={r}>{r}</li>)}</ul>
                  </details>
                )}
              </div>
            )
          })()}
          {topic && (
            <details className="more">
              <summary>Reglen: {topic.title}</summary>
              <p>{topic.short}</p>
              <ul className="plain">{topic.examples.slice(0, 3).map(([it, da]) => <li key={it}><Say text={it}>{it}</Say> <span className="muted">{da}</span></li>)}</ul>
            </details>
          )}
          {hasRule(item) && (
            <details className="more">
              <summary>Huskeregel</summary>
              <RuleBox item={item} />
              {onExplain && item.area === 'preposizioni' && beforeInfinitive(item) && <p><button className="link" onClick={() => onExplain(item, 'answer', 'verber')}>{INFINITIVE_VERBS_TITLE}</button></p>}
            </details>
          )}
          {onExplain && hasDoublePrep(item) && (
            <p><button className="link" onClick={() => onExplain(item, 'double')}>Se «To præpositioner i træk» på hjælpesiden</button></p>
          )}
          {onExplain && (!result.correct || item.area === 'preposizioni' || item.area === 'pronomi') && (
            <p><button className="link" onClick={() => onExplain(item, 'answer', helpPrep)}>{item.area === 'preposizioni' ? `Se «${helpPrep === 'tra' ? 'tra / fra' : helpPrep === 'tunge' ? 'tunge præpositioner' : helpPrep}» på hjælpesiden` : item.area === 'pronomi' ? `Se «${PRONOUN_HELP[pronounHelpSub(item)].label}» på hjælpesiden` : topic ? `Se «${topic.title}» på hjælpesiden` : 'Se hjælpesiden'}</button></p>
          )}
        </div>
      )}
      {result && <button ref={nextRef} className="primary wide" onClick={next}>Næste</button>}
    </div>
  )
}
