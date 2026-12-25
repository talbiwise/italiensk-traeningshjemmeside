import { useEffect, useRef, useState, type FormEvent } from 'react'
import { DIALOGUE_BY_ID, type Turn } from '../data/dialogues'
import { useAboveKeyboard } from '../lib/keyboard'
import { StepTubes } from './Tubes'
import { firstLetters } from '../lib/hint'
import { checkReply, type ReplyResult } from '../lib/reply'

const VERDICT: Record<ReplyResult, string> = {
  match: 'Rigtigt!',
  accent: 'Næsten: tjek accenterne',
  compare: 'Sammenlign med forslaget',
}

function Line({ who, it, da }: { who: string; it: string; da: string }) {
  return (
    <div className="bubble them">
      <span className="muted small">{who}</span>
      <p lang="it">{it}</p>
      <details className="small">
        <summary>Vis dansk</summary>
        <p>{da}</p>
      </details>
    </div>
  )
}

function Mine({ turn, text }: { turn: Turn; text: string }) {
  const result = checkReply(turn, text)
  return (
    <div className={result === 'match' ? 'bubble me match' : 'bubble me'}>
      <p lang="it">{text}</p>
      <p className={result === 'match' ? 'verdict-ok small' : 'verdict-near small'}>{VERDICT[result]}</p>
      {result !== 'match' && (
        <>
          <p><span className="muted small">Forslag:</span> <strong lang="it">{turn.reply}</strong></p>
          <p className="muted small">{turn.replyDa}</p>
        </>
      )}
    </div>
  )
}

interface Props {
  dialogueId: string
  /** Samtalen er gennemført før. */
  done: boolean
  onDone: () => void
  onBack: () => void
}

/** Spiller en samtale: den anden taler, og brugeren skriver selv hele svaret. */
export function Conversation({ dialogueId, done, onDone, onBack }: Props) {
  const d = DIALOGUE_BY_ID.get(dialogueId)!
  const [replies, setReplies] = useState<string[]>([])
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
      <h1 lang="it">{d.title}</h1>
      <p className="muted small">{d.setting}</p>

      <div className="chat">
        {d.turns.slice(0, replies.length + 1).map((t, i) => (
          <div key={i} className="chat-turn">
            <Line who={t.who ?? d.who} it={t.them} da={t.themDa} />
            {i < replies.length && <Mine turn={t} text={replies[i]} />}
          </div>
        ))}
        {!turn && <Line who={d.who} it={d.end.them} da={d.end.themDa} />}
      </div>

      {turn ? (
        <form onSubmit={submit}>
          <p className="cue"><strong>Din tur:</strong> {turn.cue}</p>
          <button type="button" className="link hint-toggle" aria-expanded={hint} onClick={() => setHint((h) => !h)}>{hint ? 'Skjul hjælp' : 'Vis hjælp'}</button>
          {hint && (
            <div className="hint" role="region" aria-label="Hjælp til spørgsmålet">
              <p><strong>Det kan du sige på dansk:</strong> {turn.replyDa}</p>
              <p className="small">Oversæt det stykke for stykke. Du må gerne sige det kortere eller med andre ord.</p>
              <details><summary>Vis de første bogstaver</summary><p lang="it">{firstLetters(turn.reply)}</p></details>
            </div>
          )}
          <input
            ref={inputRef}
            className="answer reply"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            lang="it"
            autoCapitalize="sentences"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            placeholder="Sig det højt, og skriv det"
            aria-label="Dit svar på italiensk"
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
