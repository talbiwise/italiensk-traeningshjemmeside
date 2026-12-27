// Ord, der er ental på det ene sprog og flertal på det andet: trappen, men le scale.
// Forklaringen vises under svaret i alle øvelser, hvor ordet står i sætningen, og hele listen står på hjælpesiden.

export interface NumberNote {
  /** Ordet med artikel, som det normalt bruges. */
  word: string
  da: string
  /** Er det italienske ord flertal eller ental? */
  number: 'flertal' | 'ental'
  /** Hvorfor, og hvad den anden form betyder. */
  why: string
  /** Formen, som den står i sætningen. */
  match: RegExp
}

export const NUMBER_NOTES: NumberNote[] = [
  { word: 'le scale', da: 'trappen', number: 'flertal', match: /\bscale\b/i, why: 'Man tænker på de mange trin. La scala er en stige eller trappen som ét bygningsværk.' },
  { word: 'i capelli', da: 'håret', number: 'flertal', match: /\bcapelli\b/i, why: 'Man tænker på alle hårene. Un capello er ét enkelt hår.' },
  { word: 'le ferie', da: 'ferien', number: 'flertal', match: /\bferie\b/i, why: 'Man tænker på alle feriedagene. Ordet bruges kun i flertal.' },
  { word: 'le vacanze', da: 'ferien', number: 'flertal', match: /\bvacanze\b/i, why: 'Man tænker på alle feriedagene. Ental bruges også, især i in vacanza (på ferie).' },
  { word: 'i bagagli', da: 'bagagen', number: 'flertal', match: /\bbagagli\b/i, why: 'Man tænker på de enkelte tasker og kufferter. Il bagaglio bruges også, fx il bagaglio a mano (håndbagagen).' },
  { word: 'le posate', da: 'bestikket', number: 'flertal', match: /\bposate\b/i, why: 'Man tænker på kniv, gaffel og ske hver for sig.' },
  { word: 'le pulizie', da: 'rengøringen', number: 'flertal', match: /\bpulizie\b/i, why: 'Man tænker på de mange opgaver: fare le pulizie (gøre rent). La pulizia er renlighed eller én rengøring.' },
  { word: 'i dintorni', da: 'omegnen', number: 'flertal', match: /\bdintorni\b/i, why: 'Man tænker på alle stederne rundt om. Ordet bruges kun i flertal.' },
  { word: 'la gente', da: 'folk, mennesker', number: 'ental', match: /\bgente\b/i, why: 'Ordet betyder en hel gruppe, så verbet står i ental: la gente parla (folk taler).' },
  { word: 'l’uva', da: 'druerne', number: 'ental', match: /\buva\b/i, why: 'Ordet betyder druer som frugt, så verbet står i ental: l’uva è dolce (druerne er søde).' },
]

/** Første ord i sætningen, hvor dansk og italiensk har forskelligt tal. */
export const numberNote = (sentence: string): NumberNote | undefined => NUMBER_NOTES.find((n) => n.match.test(sentence))
