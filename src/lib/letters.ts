/** «mal di gola» → «m… d… g…». Ord på ét bogstav står helt, ellers er der intet at gå efter: «A Vi?» → «A V…». */
export function firstLetters(text: string): string {
  // Er hele svaret ét bogstav, ville bogstavet være svaret.
  if (/^\P{L}*\p{L}\P{L}*$/u.test(text)) return '…'
  return text.replace(/\p{L}+/gu, (w) => (w.length > 1 ? `${w[0]}…` : w)).replace(/[.,!?;:]/g, '').trim()
}
