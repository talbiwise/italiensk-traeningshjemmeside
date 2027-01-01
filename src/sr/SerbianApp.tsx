import { useCallback, useMemo, useRef, useState } from 'react'
import { buildSession, shuffle } from '../lib/srs'
import { countRepetition } from '../lib/goal'
import { useUpdates } from '../lib/useUpdates'
import { Frame, type LangAppProps } from '../components/Frame'
import { StatsView } from '../components/StatsView'
import { Reader } from '../components/Reader'
import { Conversation } from '../components/Conversation'
import { SR_GOAL } from './goal'
import { SrHome, type SrSelection } from './SrHome'
import { SrPractice } from './SrPractice'
import { SrHelp } from './SrHelp'
import { readSr } from './check'
import type { SrArea, SrItem } from './data'
import { SR_ITEM_BY_ID, SR_ITEMS } from './items'
import { srStoryPhoto } from './photos'
import { toCyrillic } from './script'
import { SR_CHAPTER_BY_ID, SR_CHAPTERS, SR_STORY, srLemma, srReadKey } from './stories'
import { SR_TALKS, srTalkKey } from './talks'

type View =
  | { name: 'home' }
  | { name: 'stats' }
  | { name: 'practice'; items: SrItem[]; key: number }
  | { name: 'reading'; id: string }
  | { name: 'talk'; id: string }

function find(id: string) {
  const i = SR_ITEM_BY_ID.get(id)
  return i && { task: i.task, answer: i.display }
}

const cyrillic = (p: string) => (
  <details className="cyr-block" lang="da">
    <summary>Kyrillisk</summary>
    <p lang="sr-Cyrl">{toCyrillic(p)}</p>
  </details>
)

/** Den serbiske del. Sprog, login og lagring ligger i App. */
export default function SerbianApp({ progress, store, level, saveRow, saveMarker, updateProgress, onSettings, onLevel, footer, notices }: LangAppProps) {
  const [view, setView] = useState<View>({ name: 'home' })
  const [help, setHelp] = useState<SrArea | null>(null)
  useUpdates(view.name === 'practice' || view.name === 'talk')
  const home = () => setView({ name: 'home' })

  // Øvelsen på skærmen, så «Hjælp» i toppen åbner det rigtige sted.
  const current = useRef<SrItem | undefined>(undefined)
  const onCurrent = useCallback((i: SrItem | undefined) => { current.current = i }, [])

  const read = SR_CHAPTERS.filter((c) => progress[srReadKey(c.id)]).map((c) => c.id)
  const talked = SR_TALKS.filter((d) => progress[srTalkKey(d.id)]).map((d) => d.id)

  function practice(items: SrItem[]) {
    setView({ name: 'practice', items, key: Date.now() })
  }

  function start({ area, sub, size = 20 }: SrSelection) {
    const pool = SR_ITEMS.filter((i) =>
      (!area || i.area === area) && (!sub || i.sub === sub)
      && (i.area !== 'razgovori' || talked.includes(i.sub))
      && (i.area !== 'citanje' || read.includes(i.sub)))
    practice(buildSession(pool, progress, Date.now(), { size: Math.min(size, 20), maxNew: area ? 8 : 0, interleaveBy: area && !sub ? (i) => i.sub : undefined }))
  }

  /** Markerer kapitlet eller samtalen som gennemført, og øver ordene derfra. */
  function finish(marker: string, area: SrArea, sub: string) {
    saveMarker(marker)
    practice(shuffle(SR_ITEMS.filter((i) => i.area === area && i.sub === sub)))
  }

  const chapter = view.name === 'reading' ? SR_CHAPTER_BY_ID.get(view.id)! : undefined
  const lemmaFor = useMemo(() => (chapter ? srLemma(chapter.id) : () => undefined), [chapter])
  const next = chapter && SR_CHAPTERS[chapter.index + 1]

  return (
    <Frame
      lang="sr"
      home={view.name === 'home'}
      notices={notices}
      onHome={home}
      onStats={() => setView({ name: 'stats' })}
      onHelp={() => setHelp(view.name === 'talk' ? 'razgovori' : view.name === 'reading' ? 'citanje' : current.current?.area ?? 'slova')}
    >
      {view.name === 'home' && (
        <SrHome
          level={level}
          progress={progress}
          read={read}
          talked={talked}
          onStart={start}
          onHelp={setHelp}
          onTalk={(id) => setView({ name: 'talk', id })}
          onRead={(id) => setView({ name: 'reading', id })}
          onSettings={onSettings}
          onLevel={onLevel}
        />
      )}
      {view.name === 'talk' && (
        <Conversation
          key={view.id}
          dialogue={SR_TALKS.find((d) => d.id === view.id)!}
          lang="sr"
          read={readSr}
          done={talked.includes(view.id)}
          onDone={() => finish(srTalkKey(view.id), 'razgovori', view.id)}
          onBack={home}
        />
      )}
      {chapter && (
        <Reader
          key={chapter.id}
          chapter={chapter}
          heading={`A0 · ${SR_STORY.title}`}
          lang="sr"
          lemmaFor={lemmaFor}
          photoOf={srStoryPhoto}
          below={cyrillic}
          read={read.includes(chapter.id)}
          onDone={() => finish(srReadKey(chapter.id), 'citanje', chapter.id)}
          onNext={next ? () => setView({ name: 'reading', id: next.id }) : undefined}
          onBack={home}
        />
      )}
      {view.name === 'stats' && <StatsView progress={progress} find={find} onBack={home} />}
      {view.name === 'practice' && (
        <SrPractice
          key={view.key}
          initial={view.items}
          progress={progress}
          store={store}
          onProgress={(p) => {
            const row = countRepetition(progress, p.itemId, Date.now(), SR_GOAL)
            updateProgress(p)
            if (row) saveRow(row)
          }}
          onExit={home}
          onExplain={(i) => setHelp(i.area)}
          onCurrent={onCurrent}
        />
      )}
      {view.name === 'home' && footer}
      {help && <SrHelp key={help} area={help} onClose={() => setHelp(null)} />}
    </Frame>
  )
}
