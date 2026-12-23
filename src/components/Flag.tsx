/** Det italienske flag som et bølgende bånd i fuld bredde: grøn, hvid og rød side om side, som på flaget. */
export function FlagRibbon() {
  const wave = 'M0 14C50 -4 100 -4 150 12S250 30 300 14 360 0 390 6V58C360 52 350 52 300 66S200 80 150 64 50 48 0 66Z'
  return (
    <svg className="flag-ribbon" viewBox="0 0 390 78" preserveAspectRatio="none" role="img" aria-label="Det italienske flag">
      <defs>
        <clipPath id="flag-wave"><path d={wave} /></clipPath>
        <linearGradient id="flag-folds" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".3" />
          <stop offset=".17" stopColor="#fff" stopOpacity=".16" />
          <stop offset=".36" stopColor="#000" stopOpacity=".2" />
          <stop offset=".56" stopColor="#000" stopOpacity=".04" />
          <stop offset=".74" stopColor="#000" stopOpacity=".24" />
          <stop offset=".9" stopColor="#fff" stopOpacity=".14" />
          <stop offset="1" stopColor="#000" stopOpacity=".2" />
        </linearGradient>
      </defs>
      <g clipPath="url(#flag-wave)">
        <rect width="130.5" height="78" fill="#009246" />
        <rect x="130" width="130.5" height="78" fill="#f7f5ef" />
        <rect x="260" width="130" height="78" fill="#ce2b37" />
        <rect width="390" height="78" fill="url(#flag-folds)" />
      </g>
    </svg>
  )
}

/** Tynd stribe i flagets farver, brugt på de sider, hvor der skal være ro. */
export function FlagLine() {
  return <div className="flag-line" aria-hidden="true" />
}
