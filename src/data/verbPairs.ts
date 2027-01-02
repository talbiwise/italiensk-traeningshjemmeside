// To verber med (næsten) samme betydning, der styrer forskelligt, og da over for tra om tid og steder.
// Vises under svaret, også når det er rigtigt, så forskellen er til at se.
// `ids` er øvelsernes fulde id'er. Testet: øvelserne findes, og en øvelse har højst ét par.

export interface VerbPairSide {
  /** Verbet eller præpositionen. */
  verb: string
  /** Hvad verbet kræver, fx «a + person: dativ», eller hvornår præpositionen bruges. */
  takes: string
  /** Italiensk og dansk: først med navneord, derefter eventuelt med pronomen. */
  examples: [string, string][]
}

export interface VerbPair {
  title: string
  intro: string
  sides: [VerbPairSide, VerbPairSide, VerbPairSide?]
  tip?: string
  /** Vis kun boksen, når brugeren tog fejl af præpositionen. Mangler der bare en artikel, er den ikke relevant. */
  onlyWrong?: boolean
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
  {
    title: 'Da eller tra om tid?',
    intro: 'Spørg dig selv: Er det hele perioden, eller er det ét tidspunkt et sted i den?',
    sides: [
      { verb: 'da … a', takes: 'hele perioden, fra start til slut', examples: [['Il mercato è aperto dalle sette alle due.', 'Markedet har åbent fra syv til to (hele tiden).']] },
      { verb: 'tra … e', takes: 'ét tidspunkt et sted imellem', examples: [['Passo al mercato tra le sette e le due.', 'Jeg kigger forbi markedet engang mellem syv og to.']] },
    ],
    tip: 'Kig på ordet, der binder de to tider sammen: a, al eller alle («til») hører til da, og e («og») hører til tra. Fra betyder det samme som tra.',
    ids: 'pp:da22 pp:da43 pp:da44 pp:da45 pp:da46 pp:da48 pp:da49 pp:da50 pp:t4 pp:t21 pp:t22',
  },
  {
    title: 'Da eller tra om fremtiden?',
    intro: 'Begge kan pege frem. Spørg dig selv: Står der, hvornår det starter, eller hvor lang tid der går?',
    sides: [
      { verb: 'da + tidspunkt', takes: 'starten («fra»), og så fortsætter det', examples: [['Da lunedì lavoro a casa.', 'Fra mandag arbejder jeg hjemme.']] },
      { verb: 'tra + et stykke tid', takes: 'så længe går der, før det sker («om»)', examples: [['Tra due giorni lavoro a casa.', 'Om to dage arbejder jeg hjemme.']] },
    ],
    tip: 'Domani, lunedì og le sette er tidspunkter. Due giorni, un’ora og un mese er stykker tid.',
    ids: 'pp:da39 pp:da47',
  },
  {
    title: 'Da eller tra om steder?',
    intro: 'Spørg dig selv: Er det stedet, man kommer fra, eller ligger noget imellem to steder?',
    sides: [
      { verb: 'da … a', takes: 'fra ét sted til et andet', examples: [['Cammino dal porto al mercato.', 'Jeg går fra havnen til markedet.']] },
      { verb: 'tra … e', takes: 'imellem to steder eller ting', examples: [['Abito tra il porto e il mercato.', 'Jeg bor mellem havnen og markedet.']] },
    ],
    tip: 'A («til») hører til da, og e («og») hører til tra. Pas på: italiensk fra betyder «mellem» ligesom tra.',
    onlyWrong: true,
    ids: 'pp:da9 pp:da19 pp:da30 pp:t3 pp:t10 pp:t13 pp:t19',
  },
  {
    title: 'Da, tra eller per om tid?',
    intro: 'Spørg dig selv: Er det i gang endnu, sker det først senere, eller er det hele varigheden?',
    sides: [
      { verb: 'da', takes: 'det begyndte før og er i gang endnu («i» eller «siden»)', examples: [['Lavoro qui da un mese.', 'Jeg har arbejdet her i en måned (og gør det stadig).']] },
      { verb: 'tra', takes: 'det sker først senere («om»)', examples: [['Comincio a lavorare tra un mese.', 'Jeg begynder at arbejde om en måned.']] },
      { verb: 'per', takes: 'hvor længe det varede eller skal vare («i»)', examples: [['Ho lavorato lì per un mese.', 'Jeg arbejdede der i en måned (det er slut).']] },
    ],
    tip: 'Her ser da tilbage til begyndelsen, og tra ser frem fra nu. Men er det en start i fremtiden, bruges også da: da domani (fra i morgen). Fra betyder det samme som tra.',
    ids: 'pp:da3 pp:da12 pp:da13 pp:da26 pp:da27 pp:da28 pp:t1 pp:t2 pp:t8 pp:t12 pp:t14 pp:t16 pp:p3 pp:p10 pp:p21 pp:p31 dl:farmacia:1 dl:dove-abiti:0 dl:scusa-ritardo:3',
  },
  {
    title: 'Da eller a om den, der gør det?',
    intro: 'Kig på verbet: Er det passiv, eller er det fare + grundform?',
    sides: [
      { verb: 'da', takes: 'altid i passiv («af»)', examples: [['La bici è riparata da Marco.', 'Cyklen bliver repareret af Marco.']] },
      { verb: 'a', takes: 'oftest efter fare + grundform + en ting (dativ)', examples: [['Faccio riparare la bici a Marco.', 'Jeg får Marco til at reparere cyklen.'], ['Gli faccio riparare la bici.', 'Jeg får ham til at reparere cyklen.']] },
    ],
    tip: 'Efter fare kan da også bruges, især når a kan misforstås: Faccio scrivere una lettera da Anna. Med a Anna kunne brevet være til hende.',
    ids: 'pp:da18 pp:da38',
  },
  {
    title: 'A eller per foran grundform?',
    intro: 'Kig på det første verbum: Er det bevægelse?',
    sides: [
      { verb: 'a', takes: 'efter bevægelse: andare, venire, uscire, tornare, passare', examples: [['Torno a prendere la borsa.', 'Jeg går tilbage og henter tasken.']] },
      { verb: 'per', takes: '«for at» efter andre verber', examples: [['Studio per imparare.', 'Jeg læser for at lære.']] },
    ],
    tip: 'Per kan også stå efter bevægelse, når formålet er det vigtige: esco per comprare il latte.',
    ids: 'pp:a42 pp:a43 pp:p22 pp:p35',
  },
  {
    title: 'A eller da: hvem får, og hvem giver?',
    intro: 'Begge handler om en person og en gave, men retningen er modsat.',
    sides: [
      { verb: 'dare, regalare, mandare', takes: 'a + den, der får (dativ)', examples: [['Mando un libro a Paolo.', 'Jeg sender en bog til Paolo.'], ['Gli mando un libro.', 'Jeg sender ham en bog.']] },
      { verb: 'ricevere', takes: 'da + den, der giver', examples: [['Ricevo un libro da Paolo.', 'Jeg får en bog af Paolo.']] },
    ],
    ids: 'pp:da37 pp:a5 pp:a12 pp:a37 pp:a38',
  },
  {
    title: 'A eller con om en ting?',
    intro: 'Siger det, hvilken slags ting det er, eller hvad der er på den?',
    sides: [
      { verb: 'a', takes: 'mønster eller type, uden artikel. Dansk har tit ét ord', examples: [['una gonna a fiori', 'en blomstret nederdel']] },
      { verb: 'con', takes: 'en del eller noget ekstra', examples: [['una gonna con le tasche', 'en nederdel med lommer']] },
    ],
    tip: 'Con le righe («med striberne») kan også siges, især når striberne beskrives: con le righe blu. Men «stribet» er normalt a righe.',
    ids: 'pp:a44',
  },
]

/** Da over for a ved agens, på hjælpesiden under begge præpositioner. */
export const AGENT_PAIR = VERB_PAIRS.find((p) => p.ids.includes('pp:da18'))!

/** Den, der får (a), over for den, der giver (da), på hjælpesiden under begge præpositioner. */
export const GIVE_PAIR = VERB_PAIRS.find((p) => p.ids.includes('pp:da37'))!

/** A over for con om mønstre og dele, på hjælpesiden under begge præpositioner. */
export const PATTERN_PAIR = VERB_PAIRS.find((p) => p.ids.includes('pp:a44'))!

/** Da over for tra på hjælpesiden: den om fremtiden først, resten foldet ud. */
export const DA_TRA_PAIRS = VERB_PAIRS.filter((p) => /^Da(?: eller|,) tra/.test(p.title)).sort((a, b) => Number(b.title.includes('fremtiden')) - Number(a.title.includes('fremtiden')))

export const VERB_PAIR_BY_ID = new Map(VERB_PAIRS.flatMap((p) => p.ids.split(' ').map((id) => [id, p] as const)))
