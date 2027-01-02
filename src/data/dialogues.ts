// Samtaler fra hverdagen i Palermo, skrevet af Claude til brugeren.
// Først spilles samtalen: den anden siger noget, og brugeren skriver selv hele svaret (tæller ikke i status).
// Derefter øves ét hul fra hvert svar (område `dialoghi`), og de kommer igen i den daglige repetition.
// Samtalernes id'er og rækkefølgen af replikker må ikke ændres: status i databasen er knyttet til dem
// (øvelser: `dl:<samtale>:<nr>`, gennemført: `talk:<samtale>`). En ny replik kan stå hvor som helst, når den får sit eget `nr`.
// Brugerens svar er skrevet, så de passer uanset brugerens køn.

import { TALKS } from './talks'
import { TALKS_FIRST } from './talks/first'

export interface Turn {
  /** Fast nummer i øvelsens id, når replikken er sat ind senere. Ellers er det pladsen blandt dem uden nummer (`turnNumbers`). */
  nr?: number
  /** Hvem der taler, hvis det skifter undervejs. Ellers bruges samtalens `who`. */
  who?: string
  /** Den andens replik og dens danske oversættelse. */
  them: string
  themDa: string
  /** Hvad brugeren skal sige, på dansk. */
  cue: string
  /** Forslag til svar og dets danske oversættelse. */
  reply: string
  replyDa: string
  /** Andre hele svar, der også er rigtige. */
  alts?: string[]
  /** Svaret med ___ . Sættes answers[0] ind, får man `reply` (testet). */
  task: string
  answers: string[]
  explain: string
  /** Hjælp til den, der ikke kender ordene endnu: ordene med dansk, og kort om, hvordan svaret er bygget. */
  help?: { words: [string, string][]; build?: string }
}

export interface Dialogue {
  id: string
  title: string
  da: string
  who: string
  /** Kort om situationen, og om man siger tu eller Lei. */
  setting: string
  turns: Turn[]
  /** Den andens afsluttende replik. */
  end: { them: string; themDa: string }
  /** Godt at vide i praksis. */
  tip: string
}

/** Numrene i øvelsernes id'er. Replikker uden `nr` tælles for sig, så nye kan sættes ind midt i en samtale, uden at status flytter sig. */
export function turnNumbers(turns: Turn[]): number[] {
  let n = 0
  return turns.map((t) => t.nr ?? n++)
}

/** Alle samtaler: de otte første og dem i src/data/talks. */
export const DIALOGUES: Dialogue[] = [
  ...TALKS_FIRST,
  ...TALKS,
]

export const DIALOGUE_BY_ID = new Map(DIALOGUES.map((d) => [d.id, d]))

/** Markør-række, der viser, at samtalen er gennemført. */
export const talkKey = (id: string) => `talk:${id}`

export const TALK_RULES: string[] = [
  'Sig svaret højt, før du skriver det. Det er dét, du skal kunne i Palermo.',
  'Tryk på højttaleren for at høre, hvad den anden siger. Prøv at lytte, før du læser. Når du har svaret, kan du også høre svaret.',
  'Når du skriver hele svaret selv, findes der mange rigtige måder at sige det på. Appen kender kun nogle af dem, så sammenlign med forslaget. Denne del tæller ikke i din status.',
  'Bagefter øver du ét hul fra hvert svar. De svar tæller, og de kommer igen i Dagens repetition.',
  'Brug Lei til voksne, du ikke kender: prende, vuole, può, scusi. Brug tu til venner, børn og dem, der selv siger tu: prendi, vuoi, puoi, scusa.',
]

/** Sætninger, der redder en samtale, når man går i stå. */
export const RESCUE_PHRASES: [it: string, da: string][] = [
  ['Scusi, non ho capito.', 'Undskyld, det forstod jeg ikke.'],
  ['Può ripetere, per favore?', 'Kan De gentage det?'],
  ['Può parlare più lentamente?', 'Kan De tale langsommere?'],
  ['Che cosa significa …?', 'Hvad betyder …?'],
  ['Come si dice … in italiano?', 'Hvordan siger man … på italiensk?'],
  ['Me lo può scrivere?', 'Kan De skrive det ned til mig?'],
  ['Un momento, per favore.', 'Et øjeblik.'],
  ['Sto imparando l’italiano.', 'Jeg er ved at lære italiensk.'],
  ['Possiamo parlare in italiano?', 'Kan vi tale italiensk?'],
]
