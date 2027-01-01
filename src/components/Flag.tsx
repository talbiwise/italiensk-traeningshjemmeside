import { useId } from 'react'
import type { Lang } from '../lib/levels'

const WAVE = 'M0 14C50 -4 100 -4 150 12S250 30 300 14 360 0 390 6V58C360 52 350 52 300 66S200 80 150 64 50 48 0 66Z'

/** Sprogets flag som et bølgende bånd i fuld bredde. Italiens striber står side om side, Serbiens ligger over hinanden. */
export function FlagRibbon({ lang = 'it' }: { lang?: Lang }) {
  const id = useId()
  return (
    <svg className="flag-ribbon" viewBox="0 0 390 78" preserveAspectRatio="none" role="img" aria-label={lang === 'it' ? 'Det italienske flag' : 'Det serbiske flag'}>
      <defs>
        <clipPath id={`${id}wave`}><path d={WAVE} /></clipPath>
        <linearGradient id={`${id}folds`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".3" />
          <stop offset=".17" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".36" stopColor="#000" stopOpacity=".2" />
          <stop offset=".56" stopColor="#000" stopOpacity=".04" />
          <stop offset=".74" stopColor="#000" stopOpacity=".24" />
          <stop offset=".9" stopColor="#fff" stopOpacity=".14" />
          <stop offset="1" stopColor="#000" stopOpacity=".2" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}wave)`}>
        {lang === 'it' ? (
          <>
            <rect width="130.5" height="78" fill="#009246" />
            <rect x="130" width="130.5" height="78" fill="#f7f5ef" />
            <rect x="260" width="130" height="78" fill="#ce2b37" />
          </>
        ) : (
          <>
            <path d={WAVE} fill="#c6363c" />
            <path d={WAVE} transform="translate(0 17)" fill="#0c4076" />
            <path d={WAVE} transform="translate(0 34)" fill="#f7f5ef" />
          </>
        )}
        <rect width="390" height="78" fill={`url(#${id}folds)`} />
      </g>
    </svg>
  )
}

/** Tynd stribe i flagets farver, brugt på de sider, hvor der skal være ro. */
export function FlagLine({ lang = 'it' }: { lang?: Lang }) {
  return <div className={lang === 'it' ? 'flag-line' : 'flag-line sr'} aria-hidden="true" />
}
