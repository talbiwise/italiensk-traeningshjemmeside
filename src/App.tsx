import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import { LocalStore, SupabaseStore, type Store } from './lib/store'
import { Outbox } from './lib/outbox'
import { MAX_BOX, type Progress, type ProgressMap } from './lib/srs'
import { currentLang, currentLevel, LANGUAGES, langRow, levelRow, type CefrLevel, type Lang } from './lib/levels'
import { Auth } from './components/Auth'
import { FirstLang, FirstLevel, Settings } from './components/Choose'
import { Frame } from './components/Frame'

/** Er der udgivet en ny version, siden siden blev åbnet, findes den gamle fil ikke mere. Så hentes siden forfra, én gang. */
const loaded = <T,>(m: T): T => {
  sessionStorage.removeItem('rigatonny.chunk')
  return m
}

function orReload(e: unknown): never {
  if (!sessionStorage.getItem('rigatonny.chunk')) {
    sessionStorage.setItem('rigatonny.chunk', '1')
    window.location.reload()
  }
  throw e
}

// Kun det valgte sprog hentes.
const ItalianApp = lazy(() => import('./ItalianApp').then(loaded, orReload))
const SerbianApp = lazy(() => import('./sr/SerbianApp').then(loaded, orReload))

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

/** Henter brugerens status, og viser valget af sprog og niveau eller det valgte sprog. */
function Main({ store, email }: { store: Store; email?: string }) {
  const [progress, setProgress] = useState<ProgressMap | null>(null)
  const [error, setError] = useState(false)
  const [settings, setSettings] = useState(false)
  // Sproget, mens det vælges første gang. Gemmes først sammen med niveauet.
  const [picked, setPicked] = useState<Lang | null>(null)

  // Svar, der ikke kunne sendes, venter i telefonen og sendes, når der er forbindelse igen.
  const [waiting, setWaiting] = useState(0)
  useEffect(() => (store instanceof Outbox ? store.start(setWaiting) : undefined), [store])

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

  function updateProgress(p: Progress) {
    setProgress((m) => ({ ...m, [p.itemId]: p }))
  }

  function saveRow(p: Progress) {
    updateProgress(p)
    store.save(p).catch(() => {})
  }

  function saveMarker(itemId: string) {
    if (progress?.[itemId]) return
    saveRow({ itemId, box: MAX_BOX, due: Date.now() + 100 * 365 * 864e5, correct: 0, wrong: 0 })
  }

  function choose(lang: Lang, level: CefrLevel) {
    saveRow(langRow(lang))
    saveRow(levelRow(lang, level))
    setPicked(null)
    setSettings(false)
    window.scrollTo(0, 0)
  }

  const notices = (
    <>
      {!supabase && <p className="muted small demo">Demo: din status gemmes kun i denne browser.</p>}
      {error && <p className="muted">Ingen forbindelse lige nu. Prøver igen om lidt …</p>}
      {waiting > 0 && <p className="muted small" role="status">Ingen forbindelse lige nu. Dine svar er gemt på denne enhed og sendes automatisk.</p>}
    </>
  )
  if (!progress) return <Frame notices={notices}>{!error && <p className="muted">Indlæser din status …</p>}</Frame>

  const lang = picked ?? currentLang(progress)
  const level = lang && currentLevel(progress, lang)
  const pickLang = (l: Lang) => {
    // Er der kun ét niveau, er der ikke noget at spørge om.
    if (LANGUAGES[l].levels.length === 1) choose(l, LANGUAGES[l].levels[0])
    else setPicked(l)
  }
  if (!lang || picked) {
    return (
      <Frame notices={notices}>
        {picked ? <FirstLevel lang={picked} onPick={(l) => choose(picked, l)} onBack={() => setPicked(null)} /> : <FirstLang onPick={pickLang} />}
      </Frame>
    )
  }
  if (settings) {
    return (
      <Frame lang={lang} notices={notices} onHome={() => setSettings(false)}>
        <Settings lang={lang} levelOf={(l) => currentLevel(progress, l)} onSave={choose} onBack={() => setSettings(false)} />
      </Frame>
    )
  }
  if (!level) {
    return (
      <Frame lang={lang} notices={notices}>
        <FirstLevel lang={lang} onPick={(l) => choose(lang, l)} onBack={() => setSettings(true)} />
      </Frame>
    )
  }

  const LangApp = lang === 'it' ? ItalianApp : SerbianApp
  return (
    <Suspense fallback={<Frame lang={lang}><p className="muted">Indlæser …</p></Frame>}>
      <LangApp
        progress={progress}
        store={store}
        level={level}
        saveRow={saveRow}
        saveMarker={saveMarker}
        updateProgress={updateProgress}
        onSettings={() => { setSettings(true); window.scrollTo(0, 0) }}
        onLevel={(l) => choose(lang, l)}
        notices={notices}
        footer={supabase && (
          <footer className="muted small">
            {email} <button className="link" onClick={() => supabase!.auth.signOut()}>Log ud</button>
          </footer>
        )}
      />
    </Suspense>
  )
}
