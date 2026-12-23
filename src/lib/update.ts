// Finder ud af, om der er udgivet en ny version, mens siden har været åben, og henter den.
// version.json skrives ved hver build (vite.config.ts); findes den ikke (fx under udvikling), sker der intet.
declare const __BUILD_ID__: string

const TRIED = 'italiano-reloaded-for'

/** Id'et på en nyere udgivelse, eller null hvis siden allerede er den nyeste. */
export async function newerVersion(): Promise<string | null> {
  if (import.meta.env.DEV) return null
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}version.json?t=${Date.now()}`, { cache: 'no-store' })
    if (!res.ok) return null
    const { id } = (await res.json()) as { id?: string }
    return typeof id === 'string' && id !== __BUILD_ID__ ? id : null
  } catch {
    return null
  }
}

/**
 * Henter den nye version. GitHub Pages lader browseren gemme index.html i 10 minutter, så adressen får
 * versionen på (?v=…), som tvinger en frisk side. Hver version forsøges kun én gang, så siden aldrig
 * genindlæser i ring.
 */
export async function reloadIfNewer(): Promise<void> {
  const id = await newerVersion()
  if (!id || sessionStorage.getItem(TRIED) === id) return
  sessionStorage.setItem(TRIED, id)
  window.location.replace(`${import.meta.env.BASE_URL}?v=${encodeURIComponent(id)}`)
}
