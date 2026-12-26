/** Tallene 0 til n-1 i tilfældig rækkefølge. */
export function shuffled(n: number, random = Math.random): number[] {
  const a = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Billedet på plads n, når der bladres i ring. n må gerne være negativ. */
export function slideAt(order: number[], n: number): number {
  return order[((n % order.length) + order.length) % order.length]
}

/** Hvor langt et stryg flytter: 1 er næste, -1 er forrige, 0 er tilbage på plads. */
export function swipeStep(dx: number, width: number): -1 | 0 | 1 {
  if (Math.abs(dx) < Math.min(60, width * 0.18)) return 0
  return dx < 0 ? 1 : -1
}
