import type { SentenceTense } from './sentences'

// Introduktion til hver tid: hvornår den bruges, hvordan den dannes, og de vigtigste uregelmæssige former.

export interface TenseIntro {
  use: string[]
  form: string[]
  /** Kolonneoverskrift for formen i tabellen over uregelmæssige verber. */
  irregularHead: string
  /** [grundform, form]. Dansk betydning hentes fra listen over de 50 uregelmæssige verber. */
  irregular: [string, string][]
  irregularNote?: string
}

export const TENSE_INTROS: Record<SentenceTense, TenseIntro> = {
  presente: {
    use: [
      'Det, der sker nu: Leggo il giornale.',
      'Vaner og det, der altid gælder: Ogni giorno vado al lavoro.',
      'Ofte også nær fremtid: Domani parto.',
    ],
    form: [
      '-are: -o, -i, -a, -iamo, -ate, -ano (parlo, parli, parla …)',
      '-ere: -o, -i, -e, -iamo, -ete, -ono (prendo, prendi, prende …)',
      '-ire: -o, -i, -e, -iamo, -ite, -ono (dormo, dormi, dorme …)',
      'Mange -ire-verber får -isc- i ental og 3. person flertal: finisco, finisci, finisce, finiamo, finite, finiscono.',
    ],
    irregularHead: 'io',
    irregular: [
      ['essere', 'sono'],
      ['avere', 'ho'],
      ['andare', 'vado'],
      ['fare', 'faccio'],
      ['venire', 'vengo'],
      ['dire', 'dico'],
      ['stare', 'sto'],
      ['dare', 'do'],
      ['uscire', 'esco'],
      ['bere', 'bevo'],
      ['rimanere', 'rimango'],
      ['potere', 'posso'],
      ['volere', 'voglio'],
      ['dovere', 'devo'],
      ['sapere', 'so'],
    ],
  },
  passato: {
    use: [
      'Afsluttede handlinger i fortiden: Ieri sono andato al cinema.',
      'Svarer ofte til dansk "har gjort" eller "gjorde".',
    ],
    form: [
      'Hjælpeverbum i presente (avere eller essere) + participium.',
      'Participium: -are → -ato, -ere → -uto, -ire → -ito (parlato, avuto, dormito).',
      'De fleste verber tager avere: ho mangiato. Participiet bøjes ikke.',
      'Bevægelse og tilstandsændring (andare, venire, partire, arrivare, tornare, uscire, rimanere, stare, essere) og alle refleksive verber tager essere. Så bøjes participiet efter subjektet: è andato / è andata / sono andati / sono andate.',
    ],
    irregularHead: 'Participium',
    irregular: [
      ['fare', 'fatto'],
      ['dire', 'detto'],
      ['vedere', 'visto'],
      ['prendere', 'preso'],
      ['mettere', 'messo'],
      ['leggere', 'letto'],
      ['scrivere', 'scritto'],
      ['bere', 'bevuto'],
      ['essere', 'stato'],
      ['stare', 'stato'],
      ['venire', 'venuto'],
      ['rimanere', 'rimasto'],
    ],
  },
  imperfetto: {
    use: [
      'Baggrund og beskrivelser i fortiden: Era una bella giornata.',
      'Vaner i fortiden ("plejede at"): Da piccolo andavo al mare.',
      'Noget, der var i gang, da noget andet skete: Mentre mangiavo, ha squillato il telefono.',
      'Passato prossimo fortæller, hvad der skete. Imperfetto fortæller, hvordan det var.',
    ],
    form: [
      'Næsten altid regelmæssig: tag grundformen, fjern -re, og tilføj -vo, -vi, -va, -vamo, -vate, -vano.',
      'parlare → parlavo, prendere → prendevo, dormire → dormivo.',
    ],
    irregularHead: 'io',
    irregular: [
      ['essere', 'ero'],
      ['fare', 'facevo'],
      ['dire', 'dicevo'],
      ['bere', 'bevevo'],
    ],
    irregularNote: 'essere: ero, eri, era, eravamo, eravate, erano.',
  },
  futuro: {
    use: [
      'Fremtid: Domani andrò dal medico.',
      'Formodning: Saranno le otto (klokken er nok otte).',
      'På dansk siger man ofte bare nutid: "I morgen går jeg til lægen".',
    ],
    form: [
      'Grundformen uden -e + -ò, -ai, -à, -emo, -ete, -anno.',
      '-are bliver til -er-: parlare → parlerò.',
      '-care/-gare får h: cercare → cercherò. -ciare/-giare mister i: mangiare → mangerò.',
    ],
    irregularHead: 'io',
    irregular: [
      ['essere', 'sarò'],
      ['avere', 'avrò'],
      ['fare', 'farò'],
      ['stare', 'starò'],
      ['dare', 'darò'],
      ['dire', 'dirò'],
      ['andare', 'andrò'],
      ['venire', 'verrò'],
      ['potere', 'potrò'],
      ['volere', 'vorrò'],
      ['dovere', 'dovrò'],
      ['sapere', 'saprò'],
      ['vedere', 'vedrò'],
      ['bere', 'berrò'],
      ['rimanere', 'rimarrò'],
    ],
  },
  condizionale: {
    use: [
      'Høflige ønsker og spørgsmål: Vorrei un caffè. Potresti aiutarmi?',
      'Råd: Dovresti riposarti (du burde).',
      'Det, der ville ske: Al tuo posto non lo farei.',
    ],
    form: [
      'Samme stamme som futuro + -ei, -esti, -ebbe, -emmo, -este, -ebbero.',
      'parlerò → parlerei, sarò → sarei, vorrò → vorrei.',
    ],
    irregularHead: 'io',
    irregular: [
      ['essere', 'sarei'],
      ['avere', 'avrei'],
      ['fare', 'farei'],
      ['andare', 'andrei'],
      ['venire', 'verrei'],
      ['potere', 'potrei'],
      ['volere', 'vorrei'],
      ['dovere', 'dovrei'],
      ['sapere', 'saprei'],
      ['vedere', 'vedrei'],
      ['bere', 'berrei'],
      ['rimanere', 'rimarrei'],
    ],
    irregularNote: 'De samme stammer som i futuro.',
  },
}

// De mest almindelige verber bruges til opvarmning med bøjningsskemaet.
export const COMMON_VERBS = ['essere', 'avere', 'fare', 'andare', 'venire', 'stare', 'dire', 'potere', 'volere', 'dovere', 'parlare', 'mangiare']
