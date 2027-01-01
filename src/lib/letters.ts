/** «mal di gola» → «m… d… g…» */
export function firstLetters(text: string): string {
  return text.replace(/\p{L}+/gu, (w) => (w.length > 1 ? `${w[0]}…` : '…')).replace(/[.,!?;:]/g, '').trim()
}
