import { useState } from 'react'
import { counts, stats, type ProgressMap } from '../lib/srs'
import { goalLeft, goalText } from '../lib/goal'
import { SR_GOAL, srGreeting } from './goal'
import { lowerLevels, type CefrLevel } from '../lib/levels'
import { HeroGallery } from '../components/HeroGallery'
import { AreaRow, LangPill, Legend, LevelCard, LevelTabs } from '../components/HomeParts'
import { StatusTubes } from '../components/Tubes'
import type { SrArea } from './data'
import { SR_AREAS, SR_ITEMS } from './items'
import { SR_UNITS } from './units'
import { SR_CHAPTERS, SR_SERIES } from './stories'
import { SR_TALKS } from './talks'
import { SR_CREDITS, SR_HERO, srAreaPhoto, srHeroSrc, srTalkPhoto } from './photos'

const OPEN_KEY = 'serbisk.openArea'

export interface SrSelection { area?: SrArea; sub?: string; level?: CefrLevel; size?: number }

const LICENSE: Record<string, string> = { 'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/', 'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/' }

export function SrHome({ level, progress, read, talked, onStart, onHelp, onTalk, onUnit, onRead, onSettings, onLevel }: {
  level: CefrLevel
  progress: ProgressMap
  read: string[]
  talked: string[]
  onStart: (s: SrSelection) => void
  onHelp: (a: SrArea) => void
  onTalk: (id: string) => void
  /** Åbner en lektion. De dele, der ikke har en forklaring for sig, begynder med øvelserne. */
  onUnit: (area: SrArea, id: string) => void
  onRead: (id: string) => void
  onSettings: () => void
  onLevel: (l: CefrLevel) => void
}) {
  const [now] = useState(() => Date.now())
  const [open, setOpen] = useState<SrArea | null>(() => sessionStorage.getItem(OPEN_KEY) as SrArea | null)
  const [shown, setShown] = useState(level)
  const visible = [...lowerLevels('sr', level), level]
  const mine = SR_ITEMS.filter((i) => i.level === level)
  const all = stats(SR_ITEMS, progress, now)
  const goal = goalLeft(progress, all.due, now, SR_GOAL)
  const started = all.fresh < all.total
  const beginner = !started && level === 'A0'
  const nextUnit = !beginner ? SR_UNITS.find((u) => u.level === level && u.items.some((i) => !progress[i.id])) : undefined
  const tried = nextUnit ? nextUnit.items.filter((i) => progress[i.id]).length : 0
  const talks = SR_TALKS.filter((d) => d.level === shown)
  const chapters = SR_CHAPTERS.filter((c) => c.level === shown)
  const own = SR_TALKS.filter((d) => d.level === level)
  const nextTalk = own.find((d) => !talked.includes(d.id))
  const talksDone = own.filter((d) => talked.includes(d.id)).length

  /** Folder alle samtalerne ud og ruller derned. */
  function showTalks() {
    setShown(level)
    setOpen('razgovori')
    sessionStorage.setItem(OPEN_KEY, 'razgovori')
    requestAnimationFrame(() => document.getElementById('area-razgovori')?.parentElement?.scrollIntoView({ block: 'start' }))
  }

  function toggle(id: SrArea) {
    const next = open === id ? null : id
    setOpen(next)
    if (next) sessionStorage.setItem(OPEN_KEY, next)
    else sessionStorage.removeItem(OPEN_KEY)
  }

  const unlocked = (area: SrArea, sub: string) => (area === 'razgovori' ? talked.includes(sub) : area === 'citanje' ? read.includes(sub) : true)

  return (
    <div className="home">
      <HeroGallery photos={SR_HERO} src={srHeroSrc} label="Billeder fra Serbien" more="Læs mere på serbisk" lang="sr" />
      <section className="hero">
        <LangPill lang="sr" level={level} onClick={onSettings} />
        <h1>{srGreeting(new Date(now).getHours())}!</h1>
        <p className="muted">{started ? goalText(goal) : beginner ? 'Begynd med bogstaverne, og tag så de første ord. Lidt hver dag er nok.' : 'Begynd med den første lektion herunder. Lidt hver dag er nok.'}</p>
        {beginner && <button className="primary wide" onClick={() => onUnit('slova', 'kendte')}>Lær de første bogstaver</button>}
        {all.due > 0 && (
          <button className={goal.today > 0 ? 'primary wide' : 'secondary wide'} onClick={() => onStart({ size: goal.today || undefined })}>
            {goal.today > 0 ? 'Start dagens repetition' : 'Tag en runde mere'}
          </button>
        )}
      </section>

      {nextTalk && (
        <section className="card next-talk">
          <img className="card-photo" src={srTalkPhoto(nextTalk.photo)} alt="" width="1024" height="666" loading="lazy" />
          <div className="area-head">
            <h2>Næste samtale</h2>
            <span className="muted small">{talksDone} af {own.length} klaret</span>
          </div>
          <p className="next-title" lang="sr">{nextTalk.title}</p>
          <p className="muted">{nextTalk.da} · {nextTalk.topic}</p>
          <button className="secondary wide" onClick={() => onTalk(nextTalk.id)}>Tag samtalen</button>
          <button className="link give-up" onClick={showTalks}>Se alle {own.length} samtaler</button>
        </section>
      )}

      {nextUnit && (
        <section className="card">
          <div className="area-head">
            <h2>{tried > 0 ? 'Fortsæt lektionen' : 'Næste lektion'}</h2>
            <span className="muted small">{SR_AREAS.find((a) => a.id === nextUnit.area)!.label}</span>
          </div>
          <p className="next-title">{nextUnit.title}</p>
          <p className="muted">{tried > 0 ? `${tried} af ${nextUnit.items.length} øvelser prøvet` : nextUnit.short}</p>
          <button className="secondary wide" onClick={() => (tried > 0 ? onStart({ area: nextUnit.area, sub: nextUnit.id, level }) : onUnit(nextUnit.area, nextUnit.id))}>{tried > 0 ? 'Fortsæt øvelserne' : 'Åbn lektionen'}</button>
        </section>
      )}

      <LevelCard lang="sr" level={level} s={stats(mine, progress, now)} onNext={onLevel} />
      <LevelTabs levels={visible} value={shown} onChange={setShown} />

      <div className="areas">
        {SR_AREAS.map((a) => {
          const items = SR_ITEMS.filter((i) => i.area === a.id && i.level === shown)
          if (items.length === 0) return null
          const subs = Object.entries(a.subs).filter(([id]) => items.some((i) => i.sub === id))
          const ready = items.filter((i) => unlocked(a.id, i.sub))
          const s = stats(ready, progress, now)
          const sub = (id: string) => stats(items.filter((i) => i.sub === id), progress, now)
          return (
            <AreaRow key={a.id} id={a.id} photo={srAreaPhoto(a.id)} label={a.label} sub={a.sub} s={s} open={open === a.id} onToggle={() => toggle(a.id)}>
              <div className="area-actions">
                <button className="primary small" disabled={ready.length === 0} onClick={() => onStart({ area: a.id, level: shown })}>
                  {a.id === 'razgovori' ? 'Øv svar' : a.id === 'citanje' ? 'Øv ord' : 'Øv alle'}{s.due > 0 ? ` (${s.due})` : ''}
                </button>
                <button className="link" onClick={() => onHelp(a.id)}>Hjælp</button>
              </div>
              {a.id === 'razgovori' && <p className="muted small">Vælg en samtale. Skriv selv dine svar, og øv dem så bagefter.</p>}
              {a.id === 'citanje' && <p className="muted small">{SR_SERIES[shown]?.intro} Læs et kapitel, og øv så nøgleordene.</p>}
              {ready.length > 0 && <p className="muted small">{counts(s)}</p>}
              {a.id === 'citanje' ? (
                <>
                  <h3 lang="sr">{SR_SERIES[shown]?.title}</h3>
                  <div className="chapter-list">
                    {chapters.map((c, i) => (
                      <button key={c.id} className="sub" onClick={() => onRead(c.id)}>
                        <span className="sub-label"><span lang="sr">{i + 1}. {c.title}</span>{read.includes(c.id) && sub(c.id).due > 0 && <span className="due">{sub(c.id).due}</span>}</span>
                        {read.includes(c.id) ? <StatusTubes s={sub(c.id)} n={4} /> : <span className="muted small">Ikke læst</span>}
                      </button>
                    ))}
                  </div>
                </>
              ) : a.id === 'razgovori' ? (
                [...new Set(talks.map((d) => d.topic))].map((topic) => (
                  <div key={topic}>
                    <h3>{topic}</h3>
                    <div className="chapter-list">
                      {talks.filter((d) => d.topic === topic).map((d) => (
                        <button key={d.id} className="sub" onClick={() => onTalk(d.id)}>
                          <span className="sub-label"><span>{d.da}</span>{talked.includes(d.id) && sub(d.id).due > 0 && <span className="due">{sub(d.id).due}</span>}</span>
                          <span className="muted small" lang="sr">{d.title}</span>
                          {talked.includes(d.id) && <StatusTubes s={sub(d.id)} n={d.turns.length} />}
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="subs">
                  {subs.map(([id, label]) => (
                    <button key={id} className="sub" onClick={() => (sub(id).fresh === sub(id).total ? onUnit(a.id, id) : onStart({ area: a.id, sub: id, level: shown }))}>
                      <span className="sub-label">{label}{sub(id).due > 0 && <span className="due">{sub(id).due}</span>}</span>
                      <StatusTubes s={sub(id)} n={5} />
                    </button>
                  ))}
                </div>
              )}
            </AreaRow>
          )
        })}
      </div>
      <Legend />
      <details className="credits muted small">
        <summary>Om billederne</summary>
        <p>Rigtige fotos fra Serbien, alle beskåret, brugt efter licensen <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>, hvis der ikke står andet. I historierne står fotografen under hvert billede.</p>
        <ul className="plain">
          {SR_HERO.map((p) => (
            <li key={p.key}><a href={p.url} target="_blank" rel="noreferrer">{p.caption}</a>, foto: {p.by}{p.license && <> (<a href={LICENSE[p.license]} target="_blank" rel="noreferrer">{p.license}</a>)</>}</li>
          ))}
          {SR_CREDITS.map((c) => <li key={c.url}><a href={c.url} target="_blank" rel="noreferrer">{c.what}</a>, foto: {c.by}</li>)}
        </ul>
      </details>
    </div>
  )
}
