import { pronounHelpSub } from './data/pronounUses'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { reloadIfNewer } from './lib/update'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import { LocalStore, SupabaseStore, type Store } from './lib/store'
import { Outbox } from './lib/outbox'
import { FORM_ITEMS, ITEMS, TENSES, type Area, type Item, type Tense } from './lib/items'
import { buildSession, MAX_BOX, type Progress, type ProgressMap } from './lib/srs'
import { COMMON_VERBS } from './data/tenses'
import { Auth } from './components/Auth'
import { Home, type Selection } from './components/Home'
import { MIXED_NOTE, Practice } from './components/Practice'
import { StatsView } from './components/StatsView'
import { TenseView } from './components/TenseView'
import { Reference } from './components/Reference'
import { Tube } from './components/Tubes'
import { FlagLine } from './components/Flag'
import { Reader } from './components/Reader'
import { Conversation } from './components/Conversation'
import { DIALOGUES, DIALOGUE_BY_ID, talkKey } from './data/dialogues'
import { CHAPTERS, CHAPTER_BY_ID, readKey } from './data/stories'
import { countRepetition } from './lib/goal'

type View =
  | { name: 'home' }
  | { name: 'stats' }
  | { name: 'tense'; tense: Tense }
  | { name: 'practice'; title: string; items: Item[]; key: number; warmup?: Tense; mixed?: boolean }
  | { name: 'reading'; chapterId: string }
  | { name: 'talk'; dialogueId: string }

const introKey = (t: Tense) => `intro:${t}`

function shuffle<T>(a: T[]): T[] {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [authReady, setAuthReady] = useState(!supabase)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setAuthReady(true)
    })
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  const userId = session?.user.id
  const store: Store | null = useMemo(() => {
    if (!supabase) return new LocalStore()
    return userId ? new Outbox(new SupabaseStore(supabase, userId), `italiano-koe:${userId}`) : null
  }, [userId])

  if (!authReady) return <div className="app"><p className="muted">Indlæser …</p></div>
  if (supabase && !session) return <div className="app"><Auth client={supabase} /></div>
  return <Main store={store!} email={session?.user.email} />
}

function Main({ store, email }: { store: Store; email?: string }) {
  const [progress, setProgress] = useState<ProgressMap | null>(null)
  const [error, setError] = useState(false)
  const [view, setView] = useState<View>({ name: 'home' })

  // Svar, der ikke kunne sendes, venter i telefonen og sendes, når der er forbindelse igen.
  const [waiting, setWaiting] = useState(0)
  useEffect(() => (store instanceof Outbox ? store.start(setWaiting) : undefined), [store])

  // Ny version? Hentes ved sideskift, og når appen åbnes igen. Aldrig midt i en øvelse,
  // så sessionen ikke afbrydes; så ventes der til næste sideskift (svarene er gemt løbende).
  const viewName = view.name
  useEffect(() => {
    if (viewName === 'practice' || viewName === 'talk') return
    reloadIfNewer()
    // iPhone-apps på hjemmeskærmen sender ikke altid visibilitychange, når de vækkes; derfor også focus,
    // pageshow og et tjek hvert 5. minut.
    const onVisible = () => { if (document.visibilityState === 'visible') reloadIfNewer() }
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('focus', onVisible)
    window.addEventListener('pageshow', onVisible)
    const timer = window.setInterval(onVisible, 5 * 60 * 1000)
    return () => {
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('focus', onVisible)
      window.removeEventListener('pageshow', onVisible)
      window.clearInterval(timer)
    }
  }, [viewName])
  // Forklaringen lægger sig oven på den aktuelle visning, så en igangværende runde ikke går tabt.
  const [explain, setExplain] = useState<{ area: Area; tense?: Tense; prep?: string } | null>(null)

  // Øvelsen på skærmen, så «Hjælp» i toppen også åbner det rigtige sted.
  const current = useRef<{ item: Item; answered: boolean } | null>(null)
  const onCurrent = useCallback((item: Item | undefined, answered: boolean) => { current.current = item ? { item, answered } : null }, [])

  function explainItem(item: Item, at: 'answer' | 'area' | 'double' = 'answer', prep?: string) {
    if (at === 'double') return setExplain({ area: 'preposizioni', prep: 'doppie' })
    // Ved et bøjet verbum i en læseøvelse er det verbesiden med den rigtige tid, der hjælper.
    if (item.kind === 'gap' && item.conj) return setExplain({ area: 'verbi', tense: item.conj.tense })
    // Før svaret åbnes området øverst: afsnittet ville afsløre præpositionen eller kasus.
    if (at === 'area' && item.area !== 'verbi') return setExplain({ area: item.area })
    setExplain({ area: item.area, tense: item.area === 'verbi' ? (item.sub as Tense) : undefined, prep: item.area === 'preposizioni' ? prep ?? item.sub : item.area === 'pronomi' ? pronounHelpSub(item) : undefined })
  }

  function openHelp() {
    const c = current.current
    if (view.name === 'practice' && c) return explainItem(c.item, c.answered ? 'answer' : 'area')
    if (view.name === 'talk') return setExplain({ area: 'dialoghi' })
    if (view.name === 'reading') return setExplain({ area: 'letture' })
    setExplain({ area: 'verbi', tense: view.name === 'tense' ? view.tense : undefined })
  }

  useEffect(() => {
    let timer: number | undefined
    let stopped = false
    const load = () => {
      store.load().then((p) => {
        if (stopped) return
        setProgress(p)
        setError(false)
      }).catch(() => {
        if (stopped) return
        setError(true)
        timer = window.setTimeout(load, 5000)
      })
    }
    load()
    return () => {
      stopped = true
      window.clearTimeout(timer)
    }
  }, [store])

  const introduced = progress ? TENSES.filter((t) => progress[introKey(t)]) : []
  const readChapters = progress ? CHAPTERS.filter((c) => progress[readKey(c.id)]).map((c) => c.id) : []
  const doneTalks = progress ? DIALOGUES.filter((d) => progress[talkKey(d.id)]).map((d) => d.id) : []

  function start(sel: Selection) {
    if (!progress) return
    const pool = ITEMS.filter(
      (i) =>
        (!sel.area || i.area === sel.area) &&
        (!sel.sub || i.sub === sel.sub) &&
        // Verber øves kun i de tider, der er introduceret.
        (i.area !== 'verbi' || introduced.includes(i.sub as Tense)) &&
        // Svar fra samtaler øves kun, når samtalen er gennemført.
        (i.area !== 'dialoghi' || doneTalks.includes(i.sub)) &&
        // Ord fra læsning øves kun fra kapitler, der er læst.
        (i.area !== 'letture' || readChapters.includes(i.sub)),
    )
    const verbs = sel.area === 'verbi'
    const items = buildSession(pool, progress, Date.now(), {
      size: Math.min(sel.size ?? 20, 20),
      maxNew: sel.area ? 8 : 0,
      // Nye øvelser fordeles på skift mellem delene (tider, præpositioner …), så det ikke kun er de første.
      interleaveBy: sel.area && !sel.sub ? (i) => i.sub : undefined,
    })
    setView({ name: 'practice', title: sel.label, items, key: Date.now(), mixed: verbs && !sel.sub && introduced.length > 1 })
  }

  function warmup(t: Tense) {
    const pool = FORM_ITEMS.filter((i) => i.sub === t && COMMON_VERBS.includes(i.verb))
    const items = shuffle(pool).slice(0, 10)
    setView({ name: 'practice', title: `Opvarmning: ${t === 'passato' ? 'passato prossimo' : t}`, items, key: Date.now(), warmup: t })
  }

  /** Gemmer en markør-række (tid introduceret, kapitel læst, samtale gennemført). Den forfalder aldrig. */
  function saveMarker(itemId: string) {
    if (progress?.[itemId]) return
    const p: Progress = { itemId, box: MAX_BOX, due: Date.now() + 100 * 365 * 864e5, correct: 0, wrong: 0 }
    saveRow(p)
  }

  function saveRow(p: Progress) {
    updateProgress(p)
    store.save(p).catch(() => {})
  }

  function markIntroduced(t: Tense) {
    saveMarker(introKey(t))
  }

  /** Markerer kapitlet som læst og starter en runde med kapitlets ord. */
  function finishChapter(chapterId: string) {
    saveMarker(readKey(chapterId))
    const c = CHAPTER_BY_ID.get(chapterId)!
    const items = shuffle(ITEMS.filter((i) => i.area === 'letture' && i.sub === chapterId))
    setView({ name: 'practice', title: `Ord: ${c.title}`, items, key: Date.now() })
  }

  /** Markerer samtalen som gennemført og starter en runde med dens svar. */
  function finishTalk(id: string) {
    saveMarker(talkKey(id))
    const items = shuffle(ITEMS.filter((i) => i.area === 'dialoghi' && i.sub === id))
    setView({ name: 'practice', title: DIALOGUE_BY_ID.get(id)!.title, items, key: Date.now() })
  }

  function updateProgress(p: Progress) {
    setProgress((m) => ({ ...m, [p.itemId]: p }))
  }

  const home = view.name === 'home' && progress !== null
  return (
    <div className={home ? 'app on-cover' : 'app'}>
      <header>
        <button className="logo link" onClick={() => setView({ name: 'home' })}><Tube tone="done" className="logo-tube" />Rigatonny</button>
        <nav>
          <button className="link" onClick={openHelp}>Hjælp</button>
          <button className="link" onClick={() => setView({ name: 'stats' })}>Svære øvelser</button>
        </nav>
      </header>
      {!home && <FlagLine />}
      {!supabase && <p className="muted small demo">Demo: din status gemmes kun i denne browser.</p>}
      {error && <p className="muted">Ingen forbindelse lige nu. Prøver igen om lidt …</p>}
      {!progress && !error && <p className="muted">Indlæser din status …</p>}
      {progress && view.name === 'home' && (
        <Home
          progress={progress}
          introduced={introduced}
          onStart={start}
          onTense={(t) => setView({ name: 'tense', tense: t })}
          onHelp={(area) => setExplain({ area })}
          readChapters={readChapters}
          doneTalks={doneTalks}
          onTrip={saveRow}
          onTalk={(dialogueId) => setView({ name: 'talk', dialogueId })}
          onRead={(chapterId) => setView({ name: 'reading', chapterId })}
        />
      )}
      {progress && view.name === 'talk' && (
        <Conversation
          key={view.dialogueId}
          dialogueId={view.dialogueId}
          done={doneTalks.includes(view.dialogueId)}
          onDone={() => finishTalk(view.dialogueId)}
          onBack={() => setView({ name: 'home' })}
        />
      )}
      {progress && view.name === 'reading' && (() => {
        const c = CHAPTER_BY_ID.get(view.chapterId)!
        const next = c.story.chapters[c.index + 1]
        return (
          <Reader
            key={c.id}
            chapterId={c.id}
            read={readChapters.includes(c.id)}
            onDone={() => finishChapter(c.id)}
            onNext={next ? () => setView({ name: 'reading', chapterId: next.id }) : undefined}
            onBack={() => setView({ name: 'home' })}
          />
        )
      })()}
      {progress && view.name === 'tense' && (
        <TenseView
          tense={view.tense}
          introduced={introduced.includes(view.tense)}
          known={introduced}
          onWarmup={() => warmup(view.tense)}
          onSkip={() => {
            markIntroduced(view.tense)
            setView({ name: 'home' })
          }}
          onPractice={() => start({ area: 'verbi', sub: view.tense, label: `Verber: ${view.tense === 'passato' ? 'passato prossimo' : view.tense}` })}
          onBack={() => setView({ name: 'home' })}
        />
      )}
      {progress && view.name === 'stats' && <StatsView progress={progress} onBack={() => setView({ name: 'home' })} />}
      {progress && view.name === 'practice' && (
        <Practice
          key={view.key}
          title={view.title}
          initial={view.items}
          progress={progress}
          store={store}
          onProgress={(p) => {
            const row = countRepetition(progress, p.itemId, Date.now())
            updateProgress(p)
            if (row) saveRow(row)
          }}
          onExit={() => setView({ name: 'home' })}
          record={!view.warmup}
          onDone={view.warmup ? () => markIntroduced(view.warmup!) : undefined}
          onExplain={explainItem}
          onCurrent={onCurrent}
          endNote={view.mixed ? MIXED_NOTE : view.warmup ? 'Tiden er nu med i de blandede sætningsøvelser.' : undefined}
        />
      )}
      {supabase && view.name === 'home' && (
        <footer className="muted small">
          {email} <button className="link" onClick={() => supabase!.auth.signOut()}>Log ud</button>
        </footer>
      )}
      {waiting > 0 && <p className="muted small" role="status">Ingen forbindelse lige nu. Dine svar er gemt på denne enhed og sendes automatisk.</p>}
      {explain && <Reference area={explain.area} tense={explain.tense} prep={explain.prep} onClose={() => setExplain(null)} />}
    </div>
  )
}
