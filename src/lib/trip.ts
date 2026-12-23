import { MAX_BOX, type Progress } from './srs'

/**
 * Rejsedatoen gemmes som en række i brugerens egen status (`trip:palermo`, datoen står i `due`),
 * så den følger med på alle enheder og ikke ligger i det offentlige repo.
 */
export const TRIP_KEY = 'trip:palermo'
const DAY = 864e5

const noon = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime()

export function tripRow(isoDate: string): Progress {
  return { itemId: TRIP_KEY, box: MAX_BOX, due: new Date(`${isoDate}T12:00:00`).getTime(), correct: 0, wrong: 0 }
}

/** Hele dage til rejsen (0 = i dag, negativ = rejst). */
export function daysLeft(trip: Progress, now: number): number {
  return Math.round((noon(new Date(trip.due)) - noon(new Date(now))) / DAY)
}

export function tripText(days: number): string {
  if (days > 1) return `${days} dage til Palermo`
  if (days === 1) return 'I morgen går turen til Palermo'
  if (days === 0) return 'I dag går turen til Palermo'
  return 'Du er rejst til Palermo'
}

export function greeting(hour: number): string {
  return hour >= 5 && hour < 14 ? 'Buongiorno' : 'Buonasera'
}
