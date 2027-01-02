import { useCallback, useRef, useState } from 'react'
import { pronounHelpSub } from './data/pronounUses'
import { FORM_ITEMS, itemsIn, ITEM_BY_ID, ITEMS, TENSES, type Area, type Item, type Tense } from './lib/items'
import { metItems, talkRound, talkRow } from './lib/talkItems'
import { buildSession, shuffle } from './lib/srs'
import { itemLevel } from './data/itemLevels'
import { COMMON_VERBS } from './data/tenses'
import { useUpdates } from './lib/useUpdates'
import { Frame, type LangAppProps } from './components/Frame'
import { Home, type Selection } from './components/Home'
import { MIXED_NOTE, Practice } from './components/Practice'
import { StatsView } from './components/StatsView'
import { TenseView } from './components/TenseView'
import { Reference } from './components/Reference'
import { Reader } from './components/Reader'
import { isLessonArea, lessonStarted, type LessonArea } from './lib/lessons'
import { LessonView } from './components/Lesson'
import { Conversation } from './components/Conversation'
import { DIALOGUES, DIALOGUE_BY_ID, talkKey } from './data/dialogues'
import { chapterLevel, CHAPTERS, CHAPTER_BY_ID, readKey } from './data/stories'
import { lemmaFor } from './data/lemmas'
import { STORY_PHOTOS, storyPhotoSrc } from './data/storyPhotos'
import { countRepetition } from './lib/goal'

type View =
  | { name: 'home' }
  | { name: 'stats' }
  | { name: 'tense'; tense: Tense }
  | { name: 'practice'; title: string; items: Item[]; key: number; warmup?: Tense; mixed?: boolean }
  | { name: 'reading'; chapterId: string }
  | { name: 'talk'; dialogueId: string }
  | { name: 'lesson'; area: LessonArea; id: string }

const introKey = (t: Tense) => `intro:${t}`

const photoOf = (key: string) => ({ photo: STORY_PHOTOS[key], src: storyPhotoSrc(key)! })

/** Opgave og svar til «Svære øvelser». */
function find(id: string) {
  const i = ITEM_BY_ID.get(id)
  return i && { task: i.kind === 'verb' ? `${i.verb} · ${i.tenseLabel} · ${i.person}` : i.area === 'ascolto' ? `Hør og skriv: ${i.da}` : i.task, answer: i.display }
}

/** Den italienske del. Sprog, login og lagring ligger i App. */
export default function ItalianApp({ progress, store, level, saveRow, saveMarker, updateProgress, onSettings, onLevel, footer, notices }: LangAppProps) {
  const [view, setView] = useState<View>({ name: 'home' })
  useUpdates(view.name === 'practice' || view.name === 'talk')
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
    if (isLessonArea(item.area)) return setExplain({ area: item.area, prep: item.sub })
    if (at === 'area' && item.area !== 'verbi') return setExplain({ area: item.area })
    setExplain({ area: item.area, tense: item.area === 'verbi' ? (item.sub as Tense) : undefined, prep: item.area === 'preposizioni' ? prep ?? item.sub : item.area === 'pronomi' ? pronounHelpSub(item) : undefined })
  }

  function openHelp() {
    const c = current.current
    if (view.name === 'practice' && c) return explainItem(c.item, c.answered ? 'answer' : 'area')
    if (view.name === 'talk') return setExplain({ area: 'dialoghi' })
    if (view.name === 'lesson') return setExplain({ area: view.area, prep: view.id })
    if (view.name === 'reading') return setExplain({ area: 'letture' })
    setExplain({ area: 'verbi', tense: view.name === 'tense' ? view.tense : undefined })
  }

  const introduced = TENSES.filter((t) => progress[introKey(t)])
  const readChapters = CHAPTERS.filter((c) => progress[readKey(c.id)]).map((c) => c.id)
  const doneTalks = DIALOGUES.filter((d) => progress[talkKey(d.id)]).map((d) => d.id)

  function start(sel: Selection) {
    const met = new Set(DIALOGUES.flatMap((d) => metItems(d, itemsIn('dialoghi', d.id), progress, talkKey(d.id))).map((i) => i.id))
    const pool = ITEMS.filter(
      (i) =>
        (!sel.area || i.area === sel.area) &&
        (!sel.sub || i.sub === sel.sub) &&
        (!sel.level || itemLevel(i) === sel.level) &&
        // Verber øves kun i de tider, der er introduceret.
        (i.area !== 'verbi' || introduced.includes(i.sub as Tense)) &&
        // Svar fra samtaler øves kun, når samtalen er gennemført.
        (i.area !== 'dialoghi' || met.has(i.id)) &&
        // Ord fra læsning øves kun fra kapitler, der er læst.
        (i.area !== 'letture' || readChapters.includes(i.sub)) &&
        // «Øv alle» i Grammatik og Ordforråd tager de lektioner, der er begyndt.
        (!isLessonArea(i.area) || !!sel.sub || lessonStarted(i.area, i.sub, progress)),
    )
    const verbs = sel.area === 'verbi'
    const items = buildSession(pool, progress, Date.now(), {
      size: Math.min(sel.size ?? 20, 20),
      maxNew: !sel.area ? 0 : isLessonArea(sel.area) && sel.sub ? 12 : 8,
      inOrder: isLessonArea(sel.area) && !!sel.sub,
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
    const talk = DIALOGUE_BY_ID.get(id)!
    saveRow(talkRow(talkKey(id), talk))
    const items = talkRound(itemsIn('dialoghi', id), progress)
    setView({ name: 'practice', title: talk.title, items, key: Date.now() })
  }

  return (
    <Frame lang="it" home={view.name === 'home'} notices={notices} onHome={() => setView({ name: 'home' })} onHelp={openHelp} onStats={() => setView({ name: 'stats' })}>
      {view.name === 'home' && (
        <Home
          progress={progress}
          introduced={introduced}
          onStart={start}
          onTense={(t) => setView({ name: 'tense', tense: t })}
          onHelp={(area) => setExplain({ area })}
          readChapters={readChapters}
          doneTalks={doneTalks}
          level={level}
          onSettings={onSettings}
          onLevel={onLevel}
          onTrip={saveRow}
          onLesson={(area, id) => setView({ name: 'lesson', area, id })}
          onTalk={(dialogueId) => setView({ name: 'talk', dialogueId })}
          onRead={(chapterId) => setView({ name: 'reading', chapterId })}
        />
      )}
      {view.name === 'lesson' && (
        <LessonView area={view.area} id={view.id} onStart={() => start({ area: view.area, sub: view.id, label: '' })} onBack={() => setView({ name: 'home' })} />
      )}
      {view.name === 'talk' && (
        <Conversation
          key={view.dialogueId}
          dialogue={DIALOGUE_BY_ID.get(view.dialogueId)!}
          done={doneTalks.includes(view.dialogueId)}
          onDone={() => finishTalk(view.dialogueId)}
          onBack={() => setView({ name: 'home' })}
        />
      )}
      {view.name === 'reading' && (() => {
        const c = CHAPTER_BY_ID.get(view.chapterId)!
        const next = c.story.chapters[c.index + 1]
        return (
          <Reader
            key={c.id}
            chapter={c}
            heading={`${chapterLevel(c)} · ${c.story.title}`}
            lang="it"
            lemmaFor={lemmaFor}
            photoOf={photoOf}
            read={readChapters.includes(c.id)}
            onDone={() => finishChapter(c.id)}
            onNext={next ? () => setView({ name: 'reading', chapterId: next.id }) : undefined}
            onBack={() => setView({ name: 'home' })}
          />
        )
      })()}
      {view.name === 'tense' && (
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
      {view.name === 'stats' && <StatsView progress={progress} find={find} onBack={() => setView({ name: 'home' })} />}
      {view.name === 'practice' && (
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
      {view.name === 'home' && footer}
      {explain && <Reference area={explain.area} tense={explain.tense} prep={explain.prep} onClose={() => setExplain(null)} />}
    </Frame>
  )
}
