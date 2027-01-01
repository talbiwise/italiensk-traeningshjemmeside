import { useState } from 'react'
import { ALL_LEVELS, LANGUAGES, LEVEL_INFO, type CefrLevel, type Lang } from '../lib/levels'
import { FlagRibbon } from './Flag'

/** Valg af sprog. Vises første gang, og på siden «Sprog og niveau». */
function LangCards({ current, onPick }: { current?: Lang; onPick: (l: Lang) => void }) {
  return (
    <div className="lang-cards">
      {Object.values(LANGUAGES).map((l) => (
        <button key={l.id} className={l.id === current ? 'lang-card on' : 'lang-card'} aria-pressed={l.id === current} onClick={() => onPick(l.id)}>
          <span className="lang-flag"><FlagRibbon lang={l.id} /></span>
          <span className="lang-name">{l.label}{l.id === current && <span className="chosen">Valgt</span>}</span>
          <span className="muted small">{l.sub}</span>
          <span className="muted small">{l.levels.length > 1 ? `Niveau ${l.levels[0]} til ${l.levels[l.levels.length - 1]}` : `Niveau ${l.levels[0]}. De næste kommer senere`}</span>
        </button>
      ))}
    </div>
  )
}

function LevelList({ lang, current, onPick }: { lang: Lang; current?: CefrLevel; onPick: (l: CefrLevel) => void }) {
  const { levels, content } = LANGUAGES[lang]
  return (
    <ul className="level-list">
      {ALL_LEVELS.map((l) => {
        const info = LEVEL_INFO[l]
        const open = levels.includes(l)
        const on = l === current
        return (
          <li key={l}>
            <button className={on ? 'level-row on' : 'level-row'} disabled={!open} aria-pressed={on} onClick={() => onPick(l)}>
              <span className="level-id">{l}</span>
              <span className="level-text">
                <span className="level-name">{info.name}{on && <span className="chosen">Valgt</span>}{!open && <span className="muted small">Kommer senere</span>}</span>
                <span className="muted small">{open ? content[l]!.join(' · ') : info.can}</span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

/** Første gang: vælg sprog, og så niveau. */
export function FirstLang({ onPick }: { onPick: (l: Lang) => void }) {
  return (
    <div className="screen choose">
      <h1>Hvad vil du lære?</h1>
      <p className="muted">Du kan skifte når som helst. Hvert sprog husker sin egen status.</p>
      <LangCards onPick={onPick} />
    </div>
  )
}

export function FirstLevel({ lang, onPick, onBack }: { lang: Lang; onPick: (l: CefrLevel) => void; onBack: () => void }) {
  return (
    <div className="screen choose">
      <h1>Hvor langt er du i {LANGUAGES[lang].name}?</h1>
      <p className="muted">Niveauet bestemmer, hvad du får af nye øvelser, historier og samtaler. Det, du allerede er i gang med, beholder du, og du kan skifte når som helst.</p>
      <LevelList lang={lang} onPick={onPick} />
      <button className="link" onClick={onBack}>← Vælg et andet sprog</button>
    </div>
  )
}

/** «Sprog og niveau», åbnet fra forsiden. Et andet sprog viser dets niveauer, før der skiftes. */
export function Settings({ lang, levelOf, onSave, onBack }: {
  lang: Lang
  levelOf: (l: Lang) => CefrLevel | undefined
  onSave: (lang: Lang, level: CefrLevel) => void
  onBack: () => void
}) {
  const [pick, setPick] = useState(lang)
  return (
    <div className="screen choose">
      <div className="area-head">
        <h1>Sprog og niveau</h1>
        <button className="link" onClick={onBack}>← Tilbage</button>
      </div>
      <LangCards current={pick} onPick={setPick} />
      <h2>Niveau i {LANGUAGES[pick].name}</h2>
      <LevelList lang={pick} current={levelOf(pick)} onPick={(l) => onSave(pick, l)} />
      <p className="muted small">Skifter du niveau, kommer der nye øvelser til. Det, du er i gang med, bliver i dagens repetition.</p>
    </div>
  )
}
