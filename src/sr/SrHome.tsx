import { useState } from 'react'
import { counts, stats, type ProgressMap } from '../lib/srs'
import { goalLeft, goalText } from '../lib/goal'
import { SR_GOAL, srGreeting } from './goal'
import type { CefrLevel } from '../lib/levels'
import { HeroGallery } from '../components/HeroGallery'
import { AreaRow, LangPill, Legend, LevelCard } from '../components/HomeParts'
import { StatusTubes } from '../components/Tubes'
import type { SrArea } from './data'
import { SR_AREAS, SR_ITEMS } from './items'
import { SR_CHAPTERS, SR_STORY } from './stories'
import { SR_TALKS } from './talks'
import { SR_CREDITS, SR_HERO, srAreaPhoto, srHeroSrc, srTalkPhoto } from './photos'

const OPEN_KEY = 'serbisk.openArea'

export interface SrSelection { area?: SrArea; sub?: string; size?: number }

const LICENSE: Record<string, string> = { 'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/', 'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/' }

export function SrHome({ level, progress, read, talked, onStart, onHelp, onTalk, onRead, onSettings, onLevel }: {
  level: CefrLevel
  progress: ProgressMap
  read: string[]
  talked: string[]
  onStart: (s: SrSelection) => void
  onHelp: (a: SrArea) => void
  onTalk: (id: string) => void
  onRead: (id: string) => void
  onSettings: () => void
  onLevel: (l: CefrLevel) => void
}) {
  const [now] = useState(() => Date.now())
  const [open, setOpen] = useState<SrArea | null>(() => sessionStorage.getItem(OPEN_KEY) as SrArea | null)
  const all = stats(SR_ITEMS, progress, now)
  const goal = goalLeft(progress, all.due, now, SR_GOAL)
  const started = all.fresh < all.total
  const talks = SR_TALKS.filter((d) => d.level === level)
  const nextTalk = talks.find((d) => !talked.includes(d.id))
  const talksDone = talks.filter((d) => talked.includes(d.id)).length

  /** Folder alle samtalerne ud og ruller derned. */
  function showTalks() {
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
        <h1>{srGreeting(new Date(now).getHours())}, Tonny!</h1>
        <p className="muted">{started ? goalText(goal) : 'Begynd med bogstaverne, og tag så de første ord. Lidt hver dag er nok.'}</p>
        {!started && <button className="primary wide" onClick={() => onStart({ area: 'slova', sub: 'snyder' })}>Lær de første bogstaver</button>}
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
            <span className="muted small">{talksDone} af {talks.length} klaret</span>
          </div>
          <p className="next-title" lang="sr">{nextTalk.title}</p>
          <p className="muted">{nextTalk.da} · {nextTalk.topic}</p>
          <button className="secondary wide" onClick={() => onTalk(nextTalk.id)}>Tag samtalen</button>
          <button className="link give-up" onClick={showTalks}>Se alle {talks.length} samtaler</button>
        </section>
      )}

      <LevelCard lang="sr" level={level} s={all} onNext={onLevel} />

      <div className="areas">
        {SR_AREAS.map((a) => {
          const items = SR_ITEMS.filter((i) => i.area === a.id)
          const ready = items.filter((i) => unlocked(a.id, i.sub))
          const s = stats(ready, progress, now)
          const sub = (id: string) => stats(items.filter((i) => i.sub === id), progress, now)
          return (
            <AreaRow key={a.id} id={a.id} photo={srAreaPhoto(a.id)} label={a.label} sub={a.sub} s={s} open={open === a.id} onToggle={() => toggle(a.id)}>
              <div className="area-actions">
                <button className="primary small" disabled={ready.length === 0} onClick={() => onStart({ area: a.id })}>
                  {a.id === 'razgovori' ? 'Øv svar' : a.id === 'citanje' ? 'Øv ord' : 'Øv alle'}{s.due > 0 ? ` (${s.due})` : ''}
                </button>
                <button className="link" onClick={() => onHelp(a.id)}>Hjælp</button>
              </div>
              {a.id === 'razgovori' && <p className="muted small">Vælg en samtale. Skriv selv dine svar, og øv dem så bagefter.</p>}
              {a.id === 'citanje' && <p className="muted small">{SR_STORY.intro} Læs et kapitel, og øv så nøgleordene.</p>}
              {ready.length > 0 && <p className="muted small">{counts(s)}</p>}
              {a.id === 'citanje' ? (
                <>
                  <h3 lang="sr">{SR_STORY.title}</h3>
                  <div className="chapter-list">
                    {SR_CHAPTERS.map((c, i) => (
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
                  {Object.entries(a.subs).map(([id, label]) => (
                    <button key={id} className="sub" onClick={() => onStart({ area: a.id, sub: id })}>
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
      <p className="muted small">Kasus og flere verber kommer på A1, som ikke er skrevet endnu.</p>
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
