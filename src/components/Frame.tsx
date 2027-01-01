import { SpeechNotice } from './Say'
import type { ReactNode } from 'react'
import type { CefrLevel, Lang } from '../lib/levels'
import type { Progress, ProgressMap } from '../lib/srs'
import type { Store } from '../lib/store'
import { FlagLine } from './Flag'
import { Tube } from './Tubes'

/** Det, App giver videre til hvert sprog. */
export interface LangAppProps {
  progress: ProgressMap
  store: Store
  level: CefrLevel
  /** Gemmer en række og viser den med det samme. */
  saveRow: (p: Progress) => void
  /** Gemmer en markør (kapitel læst, samtale gennemført …), hvis den ikke findes. Den forfalder aldrig. */
  saveMarker: (id: string) => void
  /** Viser en række, der allerede er gemt. */
  updateProgress: (p: Progress) => void
  onSettings: () => void
  onLevel: (l: CefrLevel) => void
  footer: ReactNode
  notices: ReactNode
}

/** Rammen om alle sider: navn, menu, flaget og beskeder. */
export function Frame({ lang, home, notices, onHome, onHelp, onStats, children }: {
  lang?: Lang
  home?: boolean
  notices?: ReactNode
  onHome?: () => void
  onHelp?: () => void
  onStats?: () => void
  children: ReactNode
}) {
  return (
    <div className={home ? 'app on-cover' : 'app'}>
      <header>
        <button className="logo link" onClick={onHome}><Tube tone="done" className="logo-tube" />Rigatonny</button>
        <nav>
          {onHelp && <button className="link" onClick={onHelp}>Hjælp</button>}
          {onStats && <button className="link" onClick={onStats}>Svære øvelser</button>}
        </nav>
      </header>
      {!home && lang && <FlagLine lang={lang} />}
      {notices}
      {children}
      <SpeechNotice />
    </div>
  )
}
