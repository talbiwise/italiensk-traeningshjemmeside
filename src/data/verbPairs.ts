// To verber med (næsten) samme betydning, der styrer forskelligt. Vises under svaret, så forskellen er til at se.
// `ids` er øvelsernes fulde id'er. Testet: øvelserne findes, og en øvelse har højst ét par.

export interface VerbPairSide {
  verb: string
  /** Hvad verbet kræver, fx «a + person: dativ». */
  takes: string
  /** Italiensk og dansk: først med navneord, derefter eventuelt med pronomen. */
  examples: [string, string][]
}

export interface VerbPair {
  title: string
  intro: string
  sides: [VerbPairSide, VerbPairSide]
  tip?: string
  ids: string
}

export const VERB_PAIRS: VerbPair[] = [
  {
    title: 'Telefonare eller chiamare?',
    intro: 'Begge betyder «ringe til», men kun telefonare har a.',
    sides: [
      { verb: 'telefonare', takes: 'a + person (dativ)', examples: [['Telefono a Giulia.', 'Jeg ringer til Giulia.'], ['Le telefono.', 'Jeg ringer til hende.']] },
      { verb: 'chiamare', takes: 'ingen præposition (akkusativ)', examples: [['Chiamo Giulia.', 'Jeg ringer til Giulia.'], ['La chiamo.', 'Jeg ringer til hende.']] },
    ],
    tip: 'Tænk på dansk: du ringer til Giulia (telefonare a), men du kalder Giulia op (chiamare). I daglig tale er chiamare det mest almindelige: ti chiamo domani.',
    ids: 'pp:a30 pr:d4 pr:i1 pr:f2 pr:m3 pr:l8',
  },
  {
    title: 'Piacere eller amare?',
    intro: 'Piacere betyder «kan lide». Amare er stærkere, «elske», og sætningen bygges omvendt.',
    sides: [
      { verb: 'piacere', takes: 'a + den, der kan lide noget (dativ)', examples: [['A Marco piace il pesce.', 'Marco kan lide fisk.'], ['Gli piace il pesce.', 'Han kan lide fisk.']] },
      { verb: 'amare', takes: 'personen er subjekt, ingen a', examples: [['Marco ama il pesce.', 'Marco elsker fisk.'], ['Lo ama.', 'Han elsker den.']] },
    ],
    ids: 'pp:a32 pr:i6 pr:i7 pr:l7',
  },
  {
    title: 'Avere bisogno di eller servire?',
    intro: 'Begge siger, at man har brug for noget, men de bygges forskelligt.',
    sides: [
      { verb: 'avere bisogno', takes: 'di + det, man har brug for', examples: [['Marco ha bisogno di aiuto.', 'Marco har brug for hjælp.'], ['Ne ha bisogno.', 'Han har brug for det.']] },
      { verb: 'servire', takes: 'a + den, der har brug for det (dativ)', examples: [['A Marco serve aiuto.', 'Marco har brug for hjælp.'], ['Gli serve aiuto.', 'Han har brug for hjælp.']] },
    ],
    ids: 'pp:di6 pr:n6 pr:i18',
  },
  {
    title: 'Cercare di eller provare a?',
    intro: 'Foran et verbum i grundform betyder begge «prøve at», men de har hver sin præposition.',
    sides: [
      { verb: 'cercare', takes: 'di + grundform', examples: [['Cerco di dormire.', 'Jeg prøver at sove.']] },
      { verb: 'provare', takes: 'a + grundform', examples: [['Provo a dormire.', 'Jeg prøver at sove.']] },
    ],
    ids: 'pp:di15',
  },
]

export const VERB_PAIR_BY_ID = new Map(VERB_PAIRS.flatMap((p) => p.ids.split(' ').map((id) => [id, p] as const)))
