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

/** Safaris adresselinje svæver over de nederste ca. 75 px af siden. Resten er luft, så man ikke rammer den. */
const ADDRESS_BAR = 96

/** Hvor siden skal stå efter et svar: rullet lige nok til, at «Næste» er fri, men aldrig forbi opgaven øverst. Tal i sidens egne mål. */
export function answerScroll(buttonBottom: number, taskTop: number, windowHeight: number): number {
  return Math.max(0, Math.ceil(Math.min(buttonBottom + ADDRESS_BAR - windowHeight, taskTop)))
}

/** Holder «Næste» fri af adresselinjen, når svaret vises. */
export function useAboveAddressBar(button: RefObject<HTMLElement | null>, screen: RefObject<HTMLElement | null>, key: unknown, active: boolean) {
  useEffect(() => {
    if (!active) return
    const place = () => {
      const task = screen.current?.querySelector('.prompt')
      if (!button.current || !task) return
      window.scrollTo(0, answerScroll(button.current.getBoundingClientRect().bottom + window.scrollY, task.getBoundingClientRect().top + window.scrollY - 8, window.innerHeight))
    }
    place()
    // Tastaturet er ved at lukke, og iPhone flytter siden imens. Ret til, når det er færdigt, men ikke hvis brugeren selv er begyndt at rulle.
    const timer = window.setTimeout(place, 350)
    const stop = () => window.clearTimeout(timer)
    window.addEventListener('touchmove', stop, { passive: true, once: true })
    return () => {
      stop()
      window.removeEventListener('touchmove', stop)
    }
  }, [button, screen, key, active])
}
