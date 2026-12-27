import { useState, type ReactNode } from 'react'
import { AREAS, ITEMS, type Area, type Tense } from '../lib/items'
import { stats, type Progress, type ProgressMap, type Stats } from '../lib/srs'
import { StatusTubes, Tube } from './Tubes'
import { goalLeft, goalText } from '../lib/goal'
import { HERO_PHOTOS } from '../data/heroPhotos'
import { HeroGallery } from './HeroGallery'
import { AREA_PHOTO, PHOTO_CREDITS, TALK_PHOTO } from '../data/photos'
import { daysLeft, greeting, tripRow, tripText, TRIP_KEY } from '../lib/trip'
import { MIXED_NOTE } from './Practice'
import { DIALOGUES } from '../data/dialogues'
import { chaptersAt, LEVELS, STORIES, type Level } from '../data/stories'

export interface Selection {
  area?: Area
  sub?: string
  label: string
  /** Højst så mange øvelser (en runde er ellers 20). */
  size?: number
}

/** Det senest åbne område huskes, til appen lukkes. */
const OPEN_KEY = 'italiano.openArea'

/** Et område på forsiden: en række, der foldes ud. */
function AreaRow({ id, label, sub, s, open, onToggle, children }: {
  id: Area
  label: string
  sub: string
  s: Stats
  open: boolean
  onToggle: () => void
  children: ReactNode
}) {
  return (
    <section className="area">
      <button className="area-row" aria-expanded={open} aria-controls={`area-${id}`} onClick={onToggle}>
        <img className="area-photo" src={AREA_PHOTO[id]} alt="" width="72" height="72" />
        <span className="area-text">
        <span className="area-title">
          <span>{label}</span>
          {s.due > 0 && <span className="due" aria-label={`${s.due} venter`}>{s.due}</span>}
          <svg className="chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
        <span className="muted">{sub}</span>
        <StatusTubes s={s} />
        </span>
      </button>
      {open && <div className="area-body" id={`area-${id}`}>{children}</div>}
    </section>
  )
}

const AREA_SUB: Record<Area, string> = {
  verbi: 'Tiderne i hele sætninger',
  riflessivi: 'mi, ti, si, ci, vi, si',
  pronomi: 'lo, la, gli, me, Lei, ne, ci, il mio',
  preposizioni: 'a, in, di, da, su, per, con, tra og de tunge',
  dialoghi: 'Hverdagen i Palermo',
  letture: 'Noveller og Storie di Palermo',
}

const counts = (s: Stats) => `${s.mastered} lært · ${s.learning} i gang · ${s.fresh} nye`

interface Props {
  progress: ProgressMap
  introduced: Tense[]
  onStart: (s: Selection) => void
  onTense: (t: Tense) => void
  onHelp: (area: Area) => void
  readChapters: string[]
  onRead: (chapterId: string) => void
  doneTalks: string[]
  onTalk: (dialogueId: string) => void
  onTrip: (p: Progress) => void
}

function TalkBody({ progress, now, doneTalks, onTalk, onStart, onHelp }: {
  progress: ProgressMap
  now: number
  doneTalks: string[]
  onTalk: (id: string) => void
  onStart: (s: Selection) => void
  onHelp: (area: Area) => void
}) {
  const all = ITEMS.filter((i) => i.area === 'dialoghi')
  const items = all.filter((i) => doneTalks.includes(i.sub))
  const s = stats(items, progress, now)
  return (
    <>
      <div className="area-actions">
        <button className="primary small" disabled={items.length === 0} onClick={() => onStart({ area: 'dialoghi', label: 'Svar fra samtaler' })}>
          Øv svar{s.due > 0 ? ` (${s.due})` : ''}
        </button>
        <button className="link" onClick={() => onHelp('dialoghi')}>Hjælp</button>
      </div>
      <p className="muted small">Hverdagen i Palermo. Skriv selv dine svar i samtalen, og øv dem så bagefter.</p>
      {items.length > 0 && <p className="muted small">{counts(s)}</p>}
      <div className="subs">
        {DIALOGUES.map((d) => {
          const done = doneTalks.includes(d.id)
          const ds = stats(all.filter((i) => i.sub === d.id), progress, now)
          return (
            <button key={d.id} className="sub" onClick={() => onTalk(d.id)}>
              <span className="sub-label">
                <span lang="it">{d.title}</span>
                {done && ds.due > 0 && <span className="due">{ds.due}</span>}
              </span>
              <span className="muted small">{d.da}</span>
              {done && <StatusTubes s={ds} n={5} />}
            </button>
          )
        })}
      </div>
    </>
  )
}

const LEVEL_KEY = 'italiano.readingLevel'

function ReadingBody({ progress, now, readChapters, onRead, onStart, onHelp }: {
  progress: ProgressMap
  now: number
  readChapters: string[]
  onRead: (id: string) => void
  onStart: (s: Selection) => void
  onHelp: (area: Area) => void
}) {
  const [level, setLevel] = useState<Level>(() => (localStorage.getItem(LEVEL_KEY) as Level) || 'A2')
  const choose = (l: Level) => {
    setLevel(l)
    localStorage.setItem(LEVEL_KEY, l)
  }
  const items = ITEMS.filter((i) => i.area === 'letture' && readChapters.includes(i.sub))
  const s = stats(items, progress, now)
  return (
    <>
      <div className="area-actions">
        <button className="primary small" disabled={items.length === 0} onClick={() => onStart({ area: 'letture', label: 'Ord fra læsning' })}>
          Øv ord{s.due > 0 ? ` (${s.due})` : ''}
        </button>
        <button className="link" onClick={() => onHelp('letture')}>Hjælp</button>
      </div>
      <p className="muted small">Noveller med de samme personer. Læs et kapitel, og øv så nøgleordene.</p>
      <div className="level-switch" role="tablist">
        {LEVELS.map((l) => (
          <button key={l.id} role="tab" aria-selected={level === l.id} className={level === l.id ? 'tab active' : 'tab'} onClick={() => choose(l.id)}>
            {l.label}
          </button>
        ))}
      </div>
      <p className="muted small">{LEVELS.find((l) => l.id === level)?.note}</p>
      {items.length > 0 && <p className="muted small">{counts(s)}</p>}
      {STORIES.filter((st) => chaptersAt(st, level).length > 0).map((st) => (
        <div key={st.id}>
          <h3 lang="it">{st.title}</h3>
          <p className="muted small">{st.intro}</p>
          <div className="chapter-list">
            {chaptersAt(st, level).map((c) => {
              const isRead = readChapters.includes(c.id)
              const cs = stats(ITEMS.filter((it) => it.area === 'letture' && it.sub === c.id), progress, now)
              return (
                <button key={c.id} className="sub" onClick={() => onRead(c.id)}>
                  <span className="sub-label">
                    <span lang="it">{st.chapters.indexOf(c) + 1}. {c.title}</span>
                    {isRead && cs.due > 0 && <span className="due">{cs.due}</span>}
                  </span>
                  {isRead ? <StatusTubes s={cs} n={6} /> : <span className="muted small">Ikke læst</span>}
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </>
  )
}

/** Nedtælling til rejsen. Uden dato kan den sættes her. */
function Trip({ progress, now, onTrip }: { progress: ProgressMap; now: number; onTrip: (p: Progress) => void }) {
  const trip = progress[TRIP_KEY]
  const [edit, setEdit] = useState(false)
  const [date, setDate] = useState('')
  if (edit) {
    return (
      <form className="trip-form" onSubmit={(e) => { e.preventDefault(); if (date) { onTrip(tripRow(date)); setEdit(false) } }}>
        <label htmlFor="trip">Hvornår rejser du?</label>
        <input id="trip" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        <button className="primary small" type="submit">Gem</button>
      </form>
    )
  }
  return (
    <button className="trip" onClick={() => setEdit(true)} title="Skift rejsedato">
      {trip ? tripText(daysLeft(trip, now)) : 'Sæt datoen for rejsen til Palermo'}
    </button>
  )
}

export function Home({ progress, introduced, onStart, onTense, onHelp, readChapters, onRead, doneTalks, onTalk, onTrip }: Props) {
  const [now] = useState(() => Date.now())
  const [open, setOpen] = useState<Area | null>(() => sessionStorage.getItem(OPEN_KEY) as Area | null)
  const all = stats(ITEMS, progress, now)
  const goal = goalLeft(progress, all.due, now)
  const nextTalk = DIALOGUES.find((d) => !doneTalks.includes(d.id))

  function toggle(id: Area) {
    const next = open === id ? null : id
    setOpen(next)
    if (next) sessionStorage.setItem(OPEN_KEY, next)
    else sessionStorage.removeItem(OPEN_KEY)
  }

  return (
    <div className="home">
      <HeroGallery />
      <section className="hero">
        <Trip progress={progress} now={now} onTrip={onTrip} />
        <h1>{greeting(new Date(now).getHours())}, Tonny!</h1>
        <p className="muted">
          {goalText(goal)}
        </p>
        {all.due > 0 && (
          <button className={goal.today > 0 ? 'primary wide' : 'secondary wide'} onClick={() => onStart({ label: 'Repetition', size: goal.today || undefined })}>
            {goal.today > 0 ? 'Start dagens repetition' : 'Tag en runde mere'}
          </button>
        )}
      </section>

      {nextTalk && (
        <section className="card next-talk">
          <img className="card-photo" src={TALK_PHOTO[nextTalk.id]} alt="" width="1024" height="666" loading="lazy" />
          <div className="area-head">
            <h2>Næste samtale</h2>
            <span className="muted small">{doneTalks.length} af {DIALOGUES.length} klaret</span>
          </div>
          <p className="next-title" lang="it">{nextTalk.title}</p>
          <p className="muted">{nextTalk.da}</p>
          <button className={goal.today > 0 ? 'secondary wide' : 'primary wide'} onClick={() => onTalk(nextTalk.id)}>Tag samtalen</button>
        </section>
      )}

      <div className="areas">
        {AREAS.map((area) => {
          const isVerbs = area.id === 'verbi'
          const areaItems = ITEMS.filter((i) => i.area === area.id && (!isVerbs || introduced.includes(i.sub as Tense)))
          const s = stats(areaItems, progress, now)
          const disabled = isVerbs && introduced.length === 0
          return (
            <AreaRow key={area.id} id={area.id} label={area.label} sub={AREA_SUB[area.id]} s={s} open={open === area.id} onToggle={() => toggle(area.id)}>
              {area.id === 'dialoghi' ? (
                <TalkBody progress={progress} now={now} doneTalks={doneTalks} onTalk={onTalk} onStart={onStart} onHelp={onHelp} />
              ) : area.id === 'letture' ? (
                <ReadingBody progress={progress} now={now} readChapters={readChapters} onRead={onRead} onStart={onStart} onHelp={onHelp} />
              ) : (
                <>
                  <div className="area-actions">
                    <button
                      className="primary small"
                      disabled={disabled}
                      onClick={() => onStart({ area: area.id, label: isVerbs ? 'Verber (blandet)' : area.label })}
                    >
                      {isVerbs ? 'Øv blandet' : 'Øv alle'}{s.due > 0 ? ` (${s.due})` : ''}
                    </button>
                    <button className="link" onClick={() => onHelp(area.id)}>Hjælp</button>
                  </div>
                  {isVerbs && (
                    <p className="muted small">
                      {disabled
                        ? 'Start med en tid nedenfor: først en kort introduktion, så kommer den med i sætningsøvelserne.'
                        : MIXED_NOTE}
                    </p>
                  )}
                  {areaItems.length > 0 && <p className="muted small">{counts(s)}</p>}
                  <div className="subs">
                    {Object.entries(area.subs).map(([sub, label]) => {
                      const started = !isVerbs || introduced.includes(sub as Tense)
                      const ss = stats(ITEMS.filter((i) => i.area === area.id && i.sub === sub), progress, now)
                      return (
                        <button
                          key={sub}
                          className="sub"
                          onClick={() =>
                            isVerbs ? onTense(sub as Tense) : onStart({ area: area.id, sub, label: `${area.label}: ${label}` })
                          }
                        >
                          <span className="sub-label">
                            {label}
                            {started && ss.due > 0 && <span className="due">{ss.due}</span>}
                          </span>
                          {started ? <StatusTubes s={ss} n={5} /> : <span className="muted small">Ikke startet</span>}
                        </button>
                      )
                    })}
                  </div>
                </>
              )}
            </AreaRow>
          )
        })}
      </div>
      <p className="muted small legend">
        <Tube tone="done" /> lært (kan huskes i 14+ dage) <Tube tone="now" /> i gang <Tube tone="new" /> ny
      </p>
      <details className="credits muted small">
        <summary>Om billederne</summary>
        <p>Rigtige fotos fra Palermo, brugt efter licensen <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>:</p>
        <ul className="plain">
          {PHOTO_CREDITS.map((c) => (
            <li key={c.url}><a href={c.url} target="_blank" rel="noreferrer">{c.what}</a>, foto: {c.by} ({c.changed})</li>
          ))}
        </ul>
        <details>
          <summary>Billederne øverst på forsiden</summary>
          <p>Rigtige fotos, alle beskåret, brugt efter licensen <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>, hvis der ikke står andet. Et tryk på billedet åbner en italiensk side om motivet.</p>
          <ul className="plain">
            {HERO_PHOTOS.map((p) => (
              <li key={p.key}>
                <a href={p.url} target="_blank" rel="noreferrer">{p.caption}</a>, foto: {p.by}
                {p.license && <> (<a href={`https://creativecommons.org/licenses/by-sa/${p.license.slice(-3)}/`} target="_blank" rel="noreferrer">{p.license}</a>)</>}
                {p.changed && ` (${p.changed})`}
              </li>
            ))}
          </ul>
        </details>
        <p>I historierne står fotografen under hvert billede. De fotos har samme licens, hvis der ikke står andet, og er beskåret.</p>
        <p>De andre billeder er lavet med AI (Recraft). De er inspireret af Palermo og viser ikke bestemte steder.</p>
      </details>
    </div>
  )
}
