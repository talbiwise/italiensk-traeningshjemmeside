import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Chapter } from '../data/stories'
import type { StoryPhoto } from '../data/storyPhotos'
import type { Lang } from '../lib/levels'
import { canSpeak, sentenceAt, speak, stopGroup, stopSpeech, useSpeech } from '../lib/speech'
import { Say, SlowToggle, SpeakerIcon } from './Say'

interface Gloss {
  da: string
  key: boolean
  lemma?: string
}

const WORD = /\p{L}+/gu
const JOINERS = new Set([' ', '’', "'"])
const MAX_PHRASE = 8

interface Piece {
  text: string
  /** Pladsen i afsnittet, så sætningen omkring ordet kan findes. */
  at: number
  gloss?: Gloss
}

/** Deler et afsnit op i stykker; ord og faste udtryk med forklaring bliver egne stykker. */
function splitParagraph(text: string, glosses: Map<string, Gloss>): Piece[] {
  const words = [...text.matchAll(WORD)].map((m) => ({ start: m.index!, end: m.index! + m[0].length }))
  const pieces: Piece[] = []
  let pos = 0
  let i = 0
  while (i < words.length) {
    let match: { n: number; gloss: Gloss } | null = null
    for (let n = Math.min(MAX_PHRASE, words.length - i); n >= 1; n--) {
      const last = words[i + n - 1]
      let joined = true
      for (let k = i; k < i + n - 1; k++) {
        if (!JOINERS.has(text.slice(words[k].end, words[k + 1].start))) joined = false
      }
      if (!joined) continue
      const phrase = text.slice(words[i].start, last.end).toLowerCase()
      const g = glosses.get(phrase) ?? glosses.get(phrase.replace(/'/g, '’'))
      if (g) {
        match = { n, gloss: g }
        break
      }
    }
    if (match) {
      if (words[i].start > pos) pieces.push({ at: pos, text: text.slice(pos, words[i].start) })
      const end = words[i + match.n - 1].end
      pieces.push({ at: words[i].start, text: text.slice(words[i].start, end), gloss: match.gloss })
      pos = end
      i += match.n
    } else {
      i++
    }
  }
  if (pos < text.length) pieces.push({ at: pos, text: text.slice(pos) })
  return pieces
}

interface Props {
  chapter: Omit<Chapter, 'level'> & { index: number }
  /** Fx «A2 · Storie di Palermo». */
  heading: string
  lang: Lang
  lemmaFor: (form: string, da: string) => string | undefined
  photoOf: (key: string) => { photo: StoryPhoto; src: string }
  /** Ekstra under hvert afsnit, fx den kyrilliske udgave. */
  below?: (paragraph: string) => ReactNode
  read: boolean
  onDone: () => void
  onNext?: () => void
  onBack: () => void
}

/** Et billede i historien med billedtekst og fotograf (eller at det er lavet med AI). */
function StoryFigure({ photo, src, first }: { photo: StoryPhoto; src: string; first: boolean }) {
  const notes = [photo.license, photo.changed].filter(Boolean).join(', ')
  return (
    <figure className="story-photo" lang="da">
      <img src={src} alt={photo.caption} width="960" height="640" loading={first ? 'eager' : 'lazy'} />
      <figcaption className="muted small">
        {photo.caption}.{' '}
        {photo.by ? <>Foto: <a href={photo.url} target="_blank" rel="noreferrer">{photo.by}</a>{notes && ` (${notes})`}</> : 'Lavet med AI'}
      </figcaption>
    </figure>
  )
}

/** Hele kapitlet med italiensk og dansk afsnit for afsnit – ligesom hjælpesiden lægger den sig oven på. */
function TranslationView({ lang, title, paragraphs, translations, start, onClose }: {
  lang: Lang
  title: string
  paragraphs: string[]
  translations: string[]
  start: number
  onClose: () => void
}) {
  const startRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    startRef.current?.scrollIntoView({ block: 'start' })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Oversættelse">
      <div className="app">
        <div className="ref-head">
          <h1>Oversættelse</h1>
          <button className="primary small" onClick={onClose}>Luk</button>
        </div>
        <p className="muted small" lang={lang}>{title}</p>
        {paragraphs.map((p, i) => (
          <div key={i} ref={i === start ? startRef : undefined} className={`tr-pair ${i === start ? 'current' : ''}`}>
            <p className="tr-it" lang={lang}>{p} <Say text={p} lang={lang} label="Læs op" /></p>
            <p className="tr-da">{translations[i]}</p>
          </div>
        ))}
        <button className="primary" onClick={onClose}>Tilbage til teksten</button>
      </div>
    </div>
  )
}

export function Reader({ chapter, heading, lang, lemmaFor, photoOf, below, read, onDone, onNext, onBack }: Props) {
  const [selected, setSelected] = useState<{ text: string; gloss: Gloss; sentence: string } | null>(null)
  const [translateFrom, setTranslateFrom] = useState<number | null>(null)

  // Begynd øverst ved titlen og det første billede, også når forsiden var rullet ned.
  // Klammerne er nødvendige: nye browsere lader scrollTo returnere et løfte, og React ville kalde det som oprydning og vise en tom side.
  useEffect(() => { window.scrollTo(0, 0) }, [chapter.id])

  const glossMap = useMemo(() => {
    const m = new Map<string, Gloss>()
    for (const [form, da] of Object.entries(chapter.glosses)) m.set(form.toLowerCase(), { da, key: false, lemma: lemmaFor(form, da) })
    for (const k of chapter.keys) for (const f of k.forms) m.set(f.toLowerCase(), { da: k.da, key: true, lemma: k.lemma })
    return m
  }, [chapter, lemmaFor])

  const paragraphs = useMemo(() => chapter.paragraphs.map((p) => splitParagraph(p, glossMap)), [chapter, glossMap])

  const speech = useSpeech()
  const partKey = (i: number) => `${chapter.id}:${i}`
  const readingAll = speech.group === chapter.id
  useEffect(() => () => stopGroup(chapter.id), [chapter.id])

  const photosAfter = (n: number) =>
    chapter.photos.filter((p) => p.after === n).map((p) => <StoryFigure key={p.key} {...photoOf(p.key)} first={n === 0} />)

  return (
    <div className="screen reader">
      <div className="area-head">
        <span className="muted small">
          {heading}{chapter.date ? ` · ${chapter.date}` : ''}
        </span>
        <button className="link" onClick={onBack}>← Tilbage</button>
      </div>
      <h1 lang={lang}>
        {chapter.index + 1}. {chapter.title}
      </h1>
      <p className="muted small">
        Tryk på et understreget ord for at se betydningen. <span className="key-sample">Nøgleord</span> kommer igen flere gange. Forstår du ikke et helt afsnit, så tryk «Oversæt» efter det.
      </p>
      {canSpeak && (
        <div className="read-aloud">
          <button
            className="secondary"
            onClick={() => (readingAll ? stopSpeech() : speak(chapter.paragraphs.map((text, i) => ({ key: partKey(i), text })), lang, chapter.id))}
          >
            <SpeakerIcon on={readingAll} /> {readingAll ? 'Stop' : 'Læs historien op'}
          </button>
          <SlowToggle />
        </div>
      )}

      <div className="story" lang={lang}>
        {photosAfter(0)}
        {paragraphs.map((pieces, pi) => (
          <Fragment key={pi}>
            <p className={speech.key === partKey(pi) ? 'speaking' : undefined}>
              {pieces.map((piece, i) =>
                piece.gloss ? (
                  <button
                    key={i}
                    className={`w ${piece.gloss.key ? 'key' : ''} ${selected?.text === piece.text ? 'sel' : ''}`}
                    onClick={() => setSelected({ text: piece.text, gloss: piece.gloss!, sentence: sentenceAt(chapter.paragraphs[pi], piece.at) })}
                  >
                    {piece.text}
                  </button>
                ) : (
                  <span key={i}>{piece.text}</span>
                ),
              )}{' '}
              <button className="link small tr-btn" onClick={() => setTranslateFrom(pi)} aria-label={`Oversæt afsnit ${pi + 1}`}>
                Oversæt
              </button>{' '}
              <Say id={partKey(pi)} text={chapter.paragraphs[pi]} lang={lang} label="Læs op" />
            </p>
            {below?.(chapter.paragraphs[pi])}
            {photosAfter(pi + 1)}
          </Fragment>
        ))}
      </div>

      {translateFrom !== null && (
        <TranslationView
          lang={lang}
          title={chapter.title}
          paragraphs={chapter.paragraphs}
          translations={chapter.translations}
          start={translateFrom}
          onClose={() => setTranslateFrom(null)}
        />
      )}

      {selected && (
        <div className="gloss-bar" role="status" onClick={() => setSelected(null)}>
          <strong lang={lang}>{selected.text}</strong> = {selected.gloss.da}
          {selected.gloss.lemma && selected.gloss.lemma.toLowerCase() !== selected.text.toLowerCase() && (
            <span className="gloss-lemma">Grundform: <strong lang={lang}>{selected.gloss.lemma}</strong></span>
          )}
          <span className="muted small"> Tryk for at lukke</span>
          <div className="gloss-say" onClick={(e) => e.stopPropagation()}>
            <Say text={selected.text} lang={lang} label="Hør ordet" />
            <Say text={selected.sentence} lang={lang} label="Hør sætningen" />
          </div>
        </div>
      )}

      <h3>Spørgsmål til kapitlet</h3>
      <p className="muted small">Svar for dig selv først, og tryk så for at se svaret.</p>
      {chapter.questions.map((q) => (
        <details key={q.q} className="question">
          <summary>{q.q}</summary>
          <p>{q.a}</p>
        </details>
      ))}

      {chapter.facts && (
        <>
          <h3>Hvad er sandt?</h3>
          <p className="small">{chapter.facts}</p>
          {chapter.sources && chapter.sources.length > 0 && (
            <ul className="small sources">
              {chapter.sources.map((src) => (
                <li key={src.url}><a href={src.url} target="_blank" rel="noreferrer">{src.title}</a></li>
              ))}
            </ul>
          )}
        </>
      )}

      <h3>Nøgleord</h3>
      <div className="table-wrap">
        <table className="ref-table">
          <thead><tr><th>{lang === 'it' ? 'Italiensk' : 'Serbisk'}</th><th>Dansk</th></tr></thead>
          <tbody>
            {chapter.keys.map((k) => (
              <tr key={k.lemma}>
                <td><Say text={k.lemma} lang={lang}><strong>{k.lemma}</strong></Say></td>
                <td>{k.da}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="actions">
        <button className="primary" onClick={onDone}>
          {read ? 'Øv ordene igen' : 'Jeg har læst kapitlet – øv ordene'}
        </button>
        {read && onNext && <button className="link" onClick={onNext}>Næste kapitel →</button>}
      </div>
    </div>
  )
}
