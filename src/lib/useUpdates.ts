import { useEffect } from 'react'
import { reloadIfNewer } from './update'

/**
 * Ny version? Hentes ved sideskift, og når appen åbnes igen. Aldrig midt i en øvelse (`busy`),
 * så sessionen ikke afbrydes; så ventes der til næste sideskift (svarene er gemt løbende).
 */
export function useUpdates(busy: boolean) {
  useEffect(() => {
    if (busy) return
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
  }, [busy])
}
