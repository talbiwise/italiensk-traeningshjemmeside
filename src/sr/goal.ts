import type { Goal } from '../lib/goal'

/** Dagligt mål for serbisk. Mindre end det italienske, så begge sprog kan være med samme dag. */
export const SR_GOAL: Goal = { key: 'goal:repetition:sr', size: 20 }

export const srGreeting = (hour: number) => (hour >= 5 && hour < 10 ? 'Dobro jutro' : hour >= 10 && hour < 18 ? 'Dobar dan' : 'Dobro veče')
