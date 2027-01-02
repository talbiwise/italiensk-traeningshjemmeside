import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { Dialogue, Turn } from '../data/dialogues'
import type { Lang } from '../lib/levels'
import { useAboveKeyboard } from '../lib/keyboard'
import { Say, SlowToggle } from './Say'
import { WordList } from './HintBox'
import { StepTubes } from './Tubes'
import { firstLetters } from '../lib/letters'
import { loadDraft, saveDraft } from '../lib/talkDraft'
import { checkReply, type ReplyResult } from '../lib/reply'

const VERDICT: Record<ReplyResult, string> = {
  match: 'Rigtigt!',
  accent: 'Næsten: tjek accenterne',
  compare: 'Sammenlign med forslaget',
}

function Line({ who, it, da, lang }: { who: string; it: string; da: string; lang: Lang }) {
  return (
    <div className="bubble them">
      <span className="muted small">{who}</span>
      <p lang={lang}>{it} <Say text={it} lang={lang} /></p>
      <details className="small">
        <summary>Vis dansk</summary>
        <p>{da}</p>
      </details>
    </div>
  )
}

function Mine({ turn, text, lang, read }: { turn: Turn; text: string; lang: Lang; read: (s: string) => string }) {
  const result = checkReply(turn, read(text))
  return (
    <div className={result === 'match' ? 'bubble me match' : 'bubble me'}>
      <p lang={lang}>{text}{result === 'match' && <> <Say text={turn.reply} lang={lang} /></>}</p>
      <p className={result === 'match' ? 'verdict-ok small' : 'verdict-near small'}>{VERDICT[result]}</p>
      {result !== 'match' && (
        <>
          <p><span className="muted small">Forslag:</span> <strong lang={lang}>{turn.reply}</strong> <Say text={turn.reply} lang={lang} /></p>
          <p className="muted small">{turn.replyDa}</p>
        </>
      )}
    </div>
  )
}

interface Props {
  dialogue: Dialogue
  lang?: Lang
  /** Oversætter det skrevne, før det tjekkes, fx fra kyrillisk til latinsk. */
  read?: (s: string) => string
  /** Samtalen er gennemført før. */
  done: boolean
  onDone: () => void
  onBack: () => void
}

const same = (s: string) => s

/** Spiller en samtale: den anden taler, og brugeren skriver selv hele svaret. */
export function Conversation({ dialogue: d, lang = 'it', read = same, done, onDone, onBack }: Props) {
  const draft = `${lang}:${d.id}`
  // En færdig samtale gemmes ikke, så den begynder altid forfra.
  const [replies, setReplies] = useState<string[]>(() => loadDraft(draft).slice(0, d.turns.length - 1))
  const [resumed, setResumed] = useState(replies.length > 0)
  const [input, setInput] = useState('')
  const [hint, setHint] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const sendRef = useRef<HTMLButtonElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  const turn = d.turns[replies.length]
  useAboveKeyboard(sendRef, replies.length, !!turn && !hint)

  useEffect(() => {
    if (replies.length === 0) return
    inputRef.current?.focus({ preventScroll: true })
    bottomRef.current?.scrollIntoView({ block: 'end', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [replies.length])

  useEffect(() => saveDraft(draft, replies.length < d.turns.length ? replies : []), [draft, replies, d.turns.length])

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!input.trim()) return
    setReplies((r) => [...r, input.trim()])
    setInput('')
    setHint(false)
  }

  return (
    <div className="screen talk">
      <div className="area-head">
        <button className="link" onClick={onBack}>← Tilbage</button>
        <StepTubes pos={replies.length} total={d.turns.length} />
      </div>
      <h1 lang={lang}>{d.title}</h1>
      <p className="muted small">{d.setting}</p>
      <SlowToggle />
      {resumed && turn && (
        <p className="small">Du fortsætter, hvor du slap. <button type="button" className="link" onClick={() => { setReplies([]); setResumed(false) }}>Begynd forfra</button></p>
      )}

      <div className="chat">
        {d.turns.slice(0, replies.length + 1).map((t, i) => (
          <div key={i} className="chat-turn">
            <Line who={t.who ?? d.who} it={t.them} da={t.themDa} lang={lang} />
            {i < replies.length && <Mine turn={t} text={replies[i]} lang={lang} read={read} />}
          </div>
        ))}
        {!turn && <Line who={d.who} it={d.end.them} da={d.end.themDa} lang={lang} />}
      </div>

      {turn ? (
        <form onSubmit={submit}>
          <p className="cue"><strong>Din tur:</strong> {turn.cue}</p>
          <button type="button" className="link hint-toggle" aria-expanded={hint} onClick={() => setHint((h) => !h)}>{hint ? 'Skjul hjælp' : 'Vis hjælp'}</button>
          {hint && (
            <div className="hint" role="region" aria-label="Hjælp til spørgsmålet">
              <p><strong>Det kan du sige på dansk:</strong> {turn.replyDa}</p>
              {turn.help ? (
                <>
                  <p><strong>Ordene, du skal bruge:</strong></p>
                  <WordList words={turn.help.words} lang={lang} />
                  {turn.help.build && <p><strong>Sådan bygges det:</strong> {turn.help.build}</p>}
                </>
              ) : <p className="small">Oversæt det stykke for stykke. Du må gerne sige det kortere eller med andre ord.</p>}
              <details><summary>Vis de første bogstaver</summary><p lang={lang}>{firstLetters(turn.reply)}</p></details>
              <details><summary>Vis forslaget</summary><p lang={lang}>{turn.reply}</p></details>
            </div>
          )}
          <input
            ref={inputRef}
            className="answer reply"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            lang={lang}
            autoCapitalize="sentences"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            placeholder="Sig det højt, og skriv det"
            aria-label={lang === 'it' ? 'Dit svar på italiensk' : 'Dit svar på serbisk'}
          />
          <button ref={sendRef} className="primary wide" type="submit" disabled={!input.trim()}>Svar</button>
        </form>
      ) : (
        <>
          <p className="note"><strong>Godt at vide:</strong> {d.tip}</p>
          <div className="actions">
            <button className="primary" onClick={onDone}>{done ? 'Øv svarene igen' : 'Øv svarene'}</button>
            <button className="secondary" onClick={() => setReplies([])}>Tag samtalen igen</button>
          </div>
        </>
      )}
      <div ref={bottomRef} />
    </div>
  )
}
