import { useEffect, type RefObject } from 'react'

/** iPhones bjælke med pile og flueben svæver over siden lige over tastaturet. */
const BAR = 62

/** Hvor langt siden skal rulles, før knappen er fri af tastatur og bjælke. 0 = den er fri, eller tastaturet er lukket. */
export function hiddenBy(buttonBottom: number, view: { height: number; offsetTop: number }, windowHeight: number): number {
  if (windowHeight - view.height < 150) return 0
  return Math.max(0, Math.ceil(buttonBottom - (view.offsetTop + view.height - BAR)))
}

/** Holder knappen synlig over tastaturet, også når sætningen fylder flere linjer. `key` skifter ved en ny opgave. */
export function useAboveKeyboard(button: RefObject<HTMLElement | null>, key: unknown, active: boolean) {
  useEffect(() => {
    const view = window.visualViewport
    if (!view || !active) return
    const adjust = () => {
      if (!button.current) return
      const by = hiddenBy(button.current.getBoundingClientRect().bottom, view, window.innerHeight)
      if (!by) return
      // Er siden kortere end skærmen, kan den ikke rulle. Plads svarende til tastaturet løser det.
      document.body.style.paddingBottom = `${Math.round(window.innerHeight - view.height)}px`
      window.scrollBy({ top: by })
    }
    // Lidt ventetid, så iPhones egen rulning til feltet er færdig først.
    let timer = window.setTimeout(adjust, 80)
    const onResize = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(adjust, 80)
    }
    view.addEventListener('resize', onResize)
    return () => {
      window.clearTimeout(timer)
      view.removeEventListener('resize', onResize)
      document.body.style.paddingBottom = ''
    }
  }, [button, key, active])
}
