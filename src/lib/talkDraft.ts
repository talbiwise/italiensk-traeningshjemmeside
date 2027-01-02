// En samtale kan være lang, så svarene huskes på enheden, til den er færdig. Så kan man gå fra den og fortsætte senere.

const key = (id: string) => `samtale:${id}`

export function loadDraft(id: string): string[] {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(key(id)) ?? '[]')
    return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : []
  } catch { return [] }
}

/** Gemmer svarene, eller sletter dem, når listen er tom. */
export function saveDraft(id: string, replies: string[]) {
  try {
    if (replies.length) localStorage.setItem(key(id), JSON.stringify(replies))
    else localStorage.removeItem(key(id))
  } catch { /* privat tilstand: samtalen huskes ikke */ }
}
