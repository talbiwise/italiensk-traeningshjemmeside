import { useEffect, useRef, useState, type PointerEvent } from 'react'
import type { HeroPhoto } from '../data/heroPhotos'
import type { Lang } from '../lib/levels'
import { shuffled, slideAt, swipeStep } from '../lib/gallery'
import { FlagRibbon } from './Flag'

/** Så længe vises hvert billede, og så længe venter vi, efter at brugeren selv har bladret. */
const NEXT_MS = 8000
const AFTER_SWIPE_MS = 20000

/**
 * Billederne øverst på forsiden: skifter selv, kan bladres med fingeren eller pilene, og et tryk åbner en side om motivet.
 * Kun billedet, der vises, og naboerne hentes, så forsiden ikke bliver tung på mobilen.
 */
export function HeroGallery({ photos, src, label, more, lang }: {
  photos: HeroPhoto[]
  src: (key: string) => string
  /** Fx «Billeder fra Palermo». */
  label: string
  /** Fx «Læs mere på italiensk». */
  more: string
  lang: Lang
}) {
  const [order] = useState(() => shuffled(photos.length))
  const [n, setN] = useState(0)
  const [drag, setDrag] = useState<number | null>(null)
  const [touched, setTouched] = useState(false)
  const start = useRef<{ x: number; id: number } | null>(null)
  const moved = useRef(false)

  const dragging = drag !== null
  useEffect(() => {
    if (dragging || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => {
      if (document.hidden) return
      setTouched(false)
      setN((v) => v + 1)
    }, touched ? AFTER_SWIPE_MS : NEXT_MS)
    return () => clearInterval(t)
  }, [n, touched, dragging])

  function step(d: number) {
    setTouched(true)
    setN((v) => v + d)
  }
  function down(e: PointerEvent) {
    moved.current = false
    if (e.pointerType === 'mouse' && e.button !== 0) return
    start.current = { x: e.clientX, id: e.pointerId }
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    if (start.current?.id !== e.pointerId) return
    const dx = e.clientX - start.current.x
    if (!moved.current && Math.abs(dx) < 8) return
    if (!moved.current) e.currentTarget.setPointerCapture(e.pointerId)
    moved.current = true
    setDrag(dx)
  }
  function up(e: PointerEvent<HTMLDivElement>) {
    if (start.current?.id !== e.pointerId) return
    const dx = e.clientX - start.current.x
    start.current = null
    setDrag(null)
    if (moved.current && e.type === 'pointerup') {
      const d = swipeStep(dx, e.currentTarget.clientWidth)
      if (d) step(d)
    }
  }

  const current = photos[slideAt(order, n)]
  return (
    <div className="cover gallery" role="group" aria-roledescription="billedkarrusel" aria-label={label}>
      <div className="gallery-view" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <div className={dragging ? 'gallery-track dragging' : 'gallery-track'} style={{ transform: `translateX(calc(${-n * 100}% + ${drag ?? 0}px))` }}>
          {[n - 1, n, n + 1].map((i) => {
            const p = photos[slideAt(order, i)]
            return (
              <a
                key={i}
                className="gallery-slide"
                style={{ left: `${i * 100}%` }}
                href={p.page}
                target="_blank"
                rel="noreferrer"
                draggable={false}
                aria-hidden={i !== n}
                tabIndex={i === n ? 0 : -1}
                aria-label={`${p.caption}. ${more}`}
                onClick={(e) => {
                  if (moved.current) e.preventDefault()
                  moved.current = false
                }}
              >
                <img src={src(p.key)} alt={p.caption} width="960" height="738" draggable={false} />
              </a>
            )
          })}
        </div>
      </div>
      <div className="gallery-bar">
        <p className="gallery-caption">
          <a href={current.page} target="_blank" rel="noreferrer">{current.caption} <span aria-hidden="true">↗</span></a>
          <span>Foto: {current.by}</span>
        </p>
        <button className="gallery-arrow" aria-label="Forrige billede" onClick={() => step(-1)}>‹</button>
        <button className="gallery-arrow" aria-label="Næste billede" onClick={() => step(1)}>›</button>
      </div>
      <FlagRibbon lang={lang} />
    </div>
  )
}
