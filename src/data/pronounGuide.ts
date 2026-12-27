import type { Phrase } from './prepositionGuide'

// Hjælpesiden om pronominer: det vigtigste først, detaljer foldet ud.

export interface GuideSection {
  id: string
  title: string
  /** Kort fortalt: det vigtigste i helt almindeligt sprog. */
  short: string
  /** Trin eller spørgsmål, man kan stille sig selv. */
  steps?: string[]
  examples: Phrase[]
  /** Resten. Foldes ud, når man vil vide mere. */
  more?: string[]
  tables?: { title: string; head?: string; rows: Phrase[] }[]
}

/** Fagordene forklaret i almindeligt sprog: [ord, forklaring]. */
export const PRONOUN_WORDS: Phrase[] = [
  ['pronomen', 'Et lille ord, der står i stedet for noget andet: «ham» i stedet for «Marco», «det» i stedet for «brødet».'],
  ['subjekt', 'Den, der gør noget: jeg ringer.'],
  ['akkusativ', 'Den eller det, der er direkte påvirket: jeg ser ham, jeg tager det.'],
  ['dativ', 'Den, der er indirekte påvirket, fx får noget: jeg giver ham en bog.'],
  ['bunden form', 'Kan ikke stå alene, men hænger på et verbum: ti vedo.'],
  ['ubunden form', 'Kan stå alene og har tryk: con te.'],
  ['refleksiv', 'Man gør noget ved sig selv: han vasker sig.'],
  ['possessiv', 'Viser, hvem der ejer noget: min, din, hans.'],
  ['participium', 'Formen efter har eller er: set, spist (visto, mangiato).'],
  ['gerundio', 'Formen på -ando og -endo: sto leggendo (jeg er i gang med at læse).'],
]

export const PRONOUN_SECTIONS: GuideSection[] = [
  {
    id: 'bundne',
    title: 'Bunden eller ubunden?',
    short: 'Italiensk har to slags ord for «dig». Ti er bundet: det hænger på verbet og har ikke tryk. Te er ubundet: det kan stå alene og har tryk.',
    steps: [
      'Står der en præposition foran (con, per, a, di …)? Brug den ubundne: con te.',
      'Vil du lægge tryk på personen, altså «DIG, ikke ham»? Brug den ubundne efter verbet: amo te.',
      'Ellers brug den bundne lige foran verbet: ti amo.',
    ],
    examples: [['Ti aspetto.', 'Jeg venter på dig. (helt almindeligt)'], ['Aspetto te, non lui.', 'Jeg venter på dig, ikke ham. (tryk)'], ['Vengo con te.', 'Jeg kommer med dig. (efter præposition)']],
  },
  {
    id: 'diretti',
    title: 'Akkusativ: ham, hende, den, det, dem',
    short: 'Brug akkusativ om den eller det, handlingen går direkte ud over. Jeg ser Marco → jeg ser ham → lo vedo. Ting har de samme former: jeg køber brødet → jeg køber det → lo compro.',
    steps: [
      'Find verbet, og spørg «hvem?» eller «hvad?». Tag det! … hvad? Il pane.',
      'Se på artiklen foran det italienske ord. Il pane har il, så det er hankøn ental.',
      'Vælg formen i tabellen: il → lo. Altså prendilo! Pas på: il bliver til lo, ikke til il.',
      'Lad dig ikke styre af dansk «den», «det» og «dem». «Brødet» og «kødet» er begge «det», men il pane → lo og la carne → la.',
    ],
    examples: [['Il pane? Lo compro io.', 'Brødet? Det køber jeg.'], ['La carne? La mangio dopo.', 'Kødet? Det spiser jeg bagefter.'], ['I biglietti? Li compro io.', 'Billetterne? Dem køber jeg.'], ['Le scarpe? Le compro domani.', 'Skoene? Dem køber jeg i morgen.']],
    more: [
      'Pronomenet ændrer ikke verbet. Verbet følger subjektet, som tit er underforstået: (io) ti ringrazio (jeg takker dig), men (tu) mi ringrazi (du takker mig).',
      'Er flertal blandet, bruges hankøn: Marco e Anna? Li conosco (dem kender jeg).',
      'Lo og la bliver normalt til l’ foran en vokal og foran ho, hai, ha: l’ho visto. Li og le forkortes aldrig.',
      'I passato prossimo får participiet samme endelse som pronomenet: l’ho comprata, li ho comprati, le ho comprate.',
      'Er «det» ikke en bestemt ting, men noget, man har sagt, hedder det altid lo: non lo so (det ved jeg ikke).',
      'Mi, ti og vi kan også forkortes (m’aspetti), men det behøver du ikke.',
      'Får eller lader du nogen gøre noget, står personen i akkusativ: la faccio entrare (jeg lader hende komme ind).',
      'Er der også en ting med, bliver personen dativ: gli faccio leggere il libro (jeg får ham til at læse bogen). Med navn bruges a: faccio leggere il libro a Marco. I passiv hedder det da: il libro è letto da Marco.',
    ],
  },
  {
    id: 'indiretti',
    title: 'Dativ: gli og le',
    short: 'Brug dativ om den, der får noget, eller som man siger noget til. På italiensk står der a foran personen: scrivo a Marco → gli scrivo.',
    steps: [
      'Sig sætningen med navnet på italiensk. Står der a foran personen? Så er det dativ.',
      'Er det en mand eller flere personer? Brug gli.',
      'Er det en kvinde? Brug le.',
      'Er det mig, dig, os eller jer? Så er formen den samme som i akkusativ: mi, ti, ci, vi.',
    ],
    examples: [['Vedo Maria. La vedo.', 'Jeg ser hende. (akkusativ, ingen a)'], ['Scrivo a Maria. Le scrivo.', 'Jeg skriver til hende. (dativ, der står a)'], ['Vedo Marco. Lo vedo.', 'Jeg ser ham. (akkusativ)'], ['Rispondo a Marco. Gli rispondo.', 'Jeg svarer ham. (dativ)']],
    more: [
      'Stol på italiensk, ikke på dansk. «Svare nogen» er rispondere a qualcuno, altså dativ. «Ringe til nogen» har to verber: telefonare a qualcuno tager dativ (le telefono), men chiamare qualcuno tager akkusativ (la chiamo).',
      'Le kan være to ting: le scrivo (til hende, dativ) og le vedo (dem, kun kvinder eller hunkønsord, akkusativ).',
      'Ved kropsdele viser dativ, hvem det går ud over: mi fa male la testa (jeg har ondt i hovedet).',
      'I passato prossimo ændrer participiet sig ikke efter dativ: le ho scritto.',
      'I formelt sprog kan «dem» hedde loro og stå efter verbet: scrivo loro.',
    ],
  },
  {
    id: 'betonati',
    title: 'Ubundne: io, me, te, lui …',
    short: 'De ubundne former er dem med tryk. Efter en præposition skal du altid bruge dem. Io og tu bruges om den, der gør noget, og me og te i resten af tilfældene.',
    steps: [
      'Er det den, der gør noget? Io, tu, lui, lei, noi, voi, loro. Udelad det, medmindre du vil lægge tryk på det.',
      'Er det efter en præposition eller efter come? Me, te, lui, lei, noi, voi, loro.',
    ],
    examples: [['Parlo italiano.', 'Jeg taler italiensk. (io er udeladt)'], ['Io cucino e tu lavi.', 'Jeg laver mad, og du vasker op. (modsætning)'], ['Anche noi veniamo.', 'Vi kommer også.'], ['Esco con loro.', 'Jeg går ud med dem.'], ['Balla come te.', 'Hun danser ligesom dig.']],
    more: [
      '«Det er mig» hedder sono io, og «er det dig?» hedder sei tu? Verbet følger personen.',
      'Svarer man uden verbum, bruges io: Chi vuole un gelato? Io!',
      '«Sig» med tryk hedder sé: pensa solo a sé (han tænker kun på sig selv).',
      'I udbrud: povero me! (stakkels mig!), beato te! (hvor er du heldig!).',
      'I gamle og formelle tekster kan du møde egli (han), ella (hun) og essi (de). Du behøver ikke bruge dem.',
      'Nogle steder siger man te i stedet for tu. Skriv selv tu.',
    ],
  },
  {
    id: 'plads',
    title: 'Hvor står pronomenet?',
    short: 'Som hovedregel står det lige foran verbet: lo vedo. Efter en grundform og i bydeform hænger det bagpå i samme ord: vederlo, prendilo!',
    steps: [
      'Er verbet bøjet, fx jeg ser eller jeg har set? Sæt pronomenet foran: lo vedo, l’ho visto.',
      'Er det en grundform? Fjern -e, og sæt det bagpå: vedere → vederlo.',
      'Siger du til nogen, at de skal gøre noget? Sæt det bagpå: prendilo!',
    ],
    examples: [['Lo compro.', 'Jeg køber den.'], ['Voglio comprarlo.', 'Jeg vil købe den.'], ['Lo voglio comprare.', 'Jeg vil købe den. (betyder det samme)'], ['Compralo!', 'Køb den!'], ['Non comprarlo!', 'Køb den ikke!']],
    more: [
      'Med dovere, potere, volere og sapere må du selv vælge pladsen: devo chiamarla eller la devo chiamare.',
      'Det samme gælder stare + gerundio: lo sto leggendo eller sto leggendolo.',
      'Det samme gælder, når du siger nej til «du»: non farlo eller non lo fare.',
      'Siger du De, står pronomenet foran: mi scusi, lo prenda.',
      'Efter de korte bydeformer da’, di’, fa’, sta’ og va’ fordobles bogstavet: dammi, dimmi, fallo. Kun gli fordobles ikke: dagli.',
      'Ecco (her er) får det også bagpå: eccolo, eccomi.',
    ],
  },
  {
    id: 'combinati',
    title: 'To pronominer sammen',
    short: '«Jeg giver dig den» har to pronominer. På italiensk kommer personen (dativ) først og tingen (akkusativ) bagefter: te lo do.',
    steps: [
      'Find personen: mi, ti, gli, le, ci eller vi.',
      'Find tingen: lo, la, li, le eller ne.',
      'Sæt dem sammen med personen først. Mi, ti, ci og vi skifter -i ud med -e: mi + lo → me lo.',
      'Gli og le bliver begge til glie- og skrives i ét ord: gli + lo → glielo.',
    ],
    examples: [['Mi dai il libro? Me lo dai?', 'Giver du mig bogen? Giver du mig den?'], ['Ti mando la foto. Te la mando.', 'Jeg sender dig billedet. Jeg sender dig det.'], ['Do le chiavi a Maria. Gliele do.', 'Jeg giver Maria nøglerne. Jeg giver hende dem.']],
    more: [
      'Glielo kan betyde «den» eller «det» til ham, til hende, til dem og til Dem. Sammenhængen viser hvem.',
      'De to ord følges altid ad, også når de hænger bagpå: vuoi darmelo?, dammelo!',
      'Ne står altid sidst: gliene do due (jeg giver ham to).',
      'Der er normalt højst to bundne pronominer ved ét verbum.',
      'Er det mig, dig, os eller jer, der bliver præsenteret for nogen, bruger man a: ti presento a lui (jeg præsenterer dig for ham).',
    ],
  },
  {
    id: 'cortesia',
    title: 'Høflig tiltale: Lei',
    short: 'Til voksne, du ikke kender, siger man Lei. Du taler til personen, som om du talte om «hun», også når det er en mand.',
    steps: [
      'Brug verbet i formen for han og hun: Lei è, Lei ha, Lei parla.',
      '«Dem» i akkusativ er La: La ringrazio.',
      '«Dem» i dativ er Le: Le piace Palermo?',
    ],
    examples: [['Come stai? / Come sta?', 'Hvordan har du det? / Hvordan har De det?'], ['Ti aiuto? / La aiuto?', 'Skal jeg hjælpe dig? / hjælpe Dem?'], ['Ti porto un caffè. / Le porto un caffè.', 'Jeg kommer med en kaffe til dig. / til Dem.'], ['Scusami! / Mi scusi!', 'Undskyld mig! (du / De)']],
    more: [
      'Brug Lei i butikker, hos lægen og på hoteller. Det er meget mere almindeligt end «De» på dansk. Unge siger hurtigt tu.',
      'Vil I være dus, kan du spørge: possiamo darci del tu?',
      'Tillægsord følger personens rigtige køn: signor Conti, Lei è stanco?',
      'Taler du til flere, så brug voi. Loro er meget formelt.',
      'I Syditalien kan ældre bruge voi til én person.',
      'Lei kan skrives med stort eller lille l.',
    ],
  },
  {
    id: 'riflessivi',
    title: 'Refleksive: mi, ti, si',
    short: 'Bruges, når man gør noget ved sig selv: jeg vasker mig → mi lavo. Pronomenet passer altid til den, der gør noget.',
    steps: [
      'Hvem gør noget? Jeg → mi, du → ti, han/hun/den/det → si, vi → ci, I → vi, de → si.',
      'Sæt det foran verbet: si lava, ci laviamo.',
    ],
    examples: [['Mi alzo alle sette.', 'Jeg står op klokken syv.'], ['Come si chiama?', 'Hvad hedder hun?'], ['Ci vediamo domani.', 'Vi ses i morgen.'], ['Qui si parla danese.', 'Her taler man dansk.']],
    more: [
      'Mange verber er refleksive på italiensk, men ikke på dansk: alzarsi (stå op), svegliarsi (vågne).',
      'Ci, vi og si kan også betyde «hinanden»: si conoscono (de kender hinanden).',
      'Efter en præposition hedder «hinanden» l’uno … l’altro: lavorano l’uno per l’altro.',
      'Kommer der lo, la, li, le eller ne bagefter, bliver -i til -e: me lo metto (jeg tager den på).',
      'Mødes si med mi, ti, ci, vi, gli eller le, står si sidst: mi si avvicina (han nærmer sig mig).',
    ],
  },
  {
    id: 'ne',
    title: 'Ne og ci',
    short: 'Ne betyder tit «af dem» eller «om det». Ci betyder tit «der» eller «derhen». De små ord springer man let over på dansk, men på italiensk skal de med.',
    steps: [
      'Svarer du med et tal eller en mængde? Brug ne: ne compro tre (jeg køber tre).',
      'Står der di + noget? Brug ne: parlo del film → ne parlo.',
      'Er det et sted? Brug ci: vado a Roma → ci vado.',
      'Står der a + en ting? Brug ci: penso al viaggio → ci penso.',
    ],
    examples: [['Quanti anni hai? Ne ho trenta.', 'Hvor gammel er du? Jeg er tredive.'], ['Ne vuoi un po’?', 'Vil du have lidt (af det)?'], ['Il mercato? Ci vado spesso.', 'Markedet? Der kommer jeg tit.'], ['Ci penso domani.', 'Det tænker jeg på i morgen.']],
    more: [
      'Er det bestemte ting, bruges lo, la, li, le: vuoi le olive? Sì, le voglio. Men vuoi delle olive? Sì, ne voglio.',
      'Ne kan også betyde «derfra»: ne torno adesso (jeg kommer derfra nu).',
      'Efter pensare a bruger man ikke ci om personer: penso a lei (jeg tænker på hende).',
      '«Der er» hedder c’è om én ting og ci sono om flere. Anna c’è? betyder «er Anna der?».',
      'I daglig tale siger man ce l’ho (den har jeg). Ci betyder ikke noget her.',
      'Foran lo, la, li, le og ne bliver ci til ce: ce lo porto (jeg bringer den derhen).',
      'Sammen med mi, ti og vi står stedets ci sidst: mi ci porti? (kører du mig derhen?)',
      'I højtideligt sprog kan vi stå i stedet for ci: vi ci troviamo bene (dér har vi det godt).',
    ],
  },
  {
    id: 'possessivi',
    title: 'Possessive: min, din, hans',
    short: 'Italienerne siger «den min bog»: il mio libro. Ordet retter sig efter tingen, ikke efter ejeren. Derfor er la sua casa både «hans hus» og «hendes hus».',
    steps: [
      'Hvem ejer? Min → mio, din → tuo, hans/hendes/sin → suo, vores → nostro, jeres → vostro, deres → loro.',
      'Hvilket køn og tal har tingen? La casa er hunkøn ental: la mia casa.',
      'Er det ét familiemedlem? Så væk med artiklen: mia madre.',
    ],
    examples: [['il mio letto', 'min seng'], ['le tue scarpe', 'dine sko'], ['Paolo ama il suo lavoro.', 'Paolo elsker sit arbejde.'], ['mio fratello', 'min bror (ingen artikel)'], ['i miei fratelli', 'mine brødre (flertal: med artikel)']],
    more: [
      'Suo er også høfligt «Deres». Skal det være helt klart, hvem ejeren er, siger man di lui eller di lei.',
      'Loro ændrer sig aldrig og har altid artikel: il loro padre, le loro scarpe.',
      'Artiklen kommer tilbage ved familie, når der står et tillægsord (la mia vecchia zia), og normalt ved kæleformer (la mia sorellina).',
      'Kærester regnes ikke som familie: il mio ragazzo, la mia fidanzata.',
      'Er det tydeligt, hvem ejeren er, nøjes man med artiklen: mi lavo le mani (jeg vasker mine hænder).',
      'I udbrud og efter essere står der tit ingen artikel: Dio mio!, la borsa è mia.',
      '«Egen» hedder proprio: con i miei propri occhi (med mine egne øjne).',
      'I miei alene kan betyde «mine forældre».',
    ],
    tables: [
      { title: 'Faste udtryk', head: 'Udtryk', rows: [['a casa mia', 'hjemme hos mig'], ['per conto mio', 'for min egen regning, på egen hånd'], ['da parte mia', 'fra mig, fra min side'], ['a tua disposizione', 'til din rådighed'], ['a nome mio', 'i mit navn'], ['colpa mia', 'min skyld']] },
    ],
  },
  {
    id: 'espressioni',
    title: 'Faste udtryk med la',
    short: 'I nogle udtryk står der et la, som ikke betyder noget. Lær hele udtrykket udenad, som du ville lære et enkelt ord.',
    examples: [['Ce la faccio.', 'Jeg klarer det. (farcela)'], ['Me la cavo.', 'Jeg klarer mig. (cavarsela)'], ['Ce l’ho con lui.', 'Jeg er sur på ham. (avercela con)'], ['Smettila!', 'Hold op! (smetterla)']],
    tables: [
      { title: 'Flere udtryk', head: 'Udtryk', rows: [['Se la prende. (prendersela)', 'Han bliver fornærmet.'], ['Facciamola finita! (farla finita)', 'Lad os få det overstået!'], ['Me la pagherai! (pagarla)', 'Det skal du få betalt!'], ['Se l’è bevuta. (bersela)', 'Hun hoppede på den.'], ['La sa lunga. (saperla lunga)', 'Han er snu.']] },
    ],
  },
]

/** «Kan lide»: vises i afsnittet om dativ. */
export const PIACERE = {
  title: 'Kan lide: mi piace',
  short: 'Med piacere står den, der kan lide noget, altid i dativ. Mi piace il mare betyder ordret «havet behager mig». Verbet følger derfor det, man kan lide: én ting eller et verbum → piace, flere ting → piacciono.',
  table: {
    head: ['', 'Én ting eller at …', 'Flere ting'],
    rows: [['jeg', 'mi'], ['du', 'ti'], ['han', 'gli'], ['hun', 'le'], ['vi', 'ci'], ['I', 'vi'], ['de', 'gli'], ['De (høfligt)', 'le']].map(([da, it]) => [da, `${it} piace`, `${it} piacciono`]),
  },
  examples: [
    ['Le piace il parco.', 'Hun kan lide parken.'], ['Le piacciono i parchi.', 'Hun kan lide parker.'], ['Ci piace cucinare.', 'Vi kan lide at lave mad.'],
    ['Ad Anna piace cucinare.', 'Anna kan lide at lave mad.'],
  ] as Phrase[],
  more: [
    'Med et navn eller et navneord bruger du a i stedet for pronomenet: a Marco piace il pesce, ai bambini piacciono i dolci.',
    'Vil du lægge tryk på personen, siger du a me, a te, a lui osv.: a me piace, ma a lui no (jeg kan lide det, men det kan han ikke).',
    'Nej: non står foran pronomenet: non mi piace aspettare (jeg kan ikke lide at vente).',
    'Er det en person, man kan lide, er den person subjekt: mi piaci (jeg kan lide dig), ti piaccio? (kan du lide mig?). Det siges mest, når man er lidt forelsket. Om en ven kan du sige mi sei simpatico eller mi sei simpatica.',
    'I passato prossimo bruges essere, og participiet følger det, man kan lide: il film mi è piaciuto, la città mi è piaciuta, i regali mi sono piaciuti.',
  ],
}

/** Ental og flertal i akkusativ om ting. */
export const THING_TABLE = {
  head: ['', 'Ental: den, det', 'Flertal: dem'],
  rows: [
    ['hankøn', 'il libro → lo', 'i libri → li'],
    ['hunkøn', 'la mela → la', 'le mele → le'],
  ],
}

/** Fra det italienske ords artikel til pronomenet i akkusativ. */
export const ARTICLE_TABLE = {
  head: ['Dansk', 'Artikel', 'Pronomen', 'Eksempel'],
  rows: [
    ['den, det', 'il, lo', 'lo', 'il pane'],
    ['den, det', 'la', 'la', 'la carne'],
    ['den, det', 'l’ (hankøn)', 'lo', 'l’olio'],
    ['den, det', 'l’ (hunkøn)', 'la', 'l’acqua'],
    ['dem', 'i, gli', 'li', 'i libri'],
    ['dem', 'le', 'le', 'le arance'],
  ],
}

export const COMBINED_TABLE = {
  head: ['', 'lo', 'la', 'li', 'le', 'ne'],
  rows: [['mi', 'me'], ['ti', 'te'], ['gli / le', 'glie'], ['ci', 'ce'], ['vi', 've'], ['si', 'se']].map(([from, to]) => [
    from, ...['lo', 'la', 'li', 'le', 'ne'].map((x) => (to === 'glie' ? to + x : `${to} ${x}`)),
  ]),
}

export const POSSESSIVE_TABLE = {
  head: ['', 'il …', 'la …', 'i …', 'le …'],
  rows: [
    ['min', 'mio', 'mia', 'miei', 'mie'],
    ['din', 'tuo', 'tua', 'tuoi', 'tue'],
    ['hans/hendes', 'suo', 'sua', 'suoi', 'sue'],
    ['vores', 'nostro', 'nostra', 'nostri', 'nostre'],
    ['jeres', 'vostro', 'vostra', 'vostri', 'vostre'],
    ['deres', 'loro', 'loro', 'loro', 'loro'],
  ],
}

/** Øvelsens del → afsnittet på hjælpesiden og navnet i linket. */
export const PRONOUN_HELP: Record<string, { section: string; label: string }> = {
  diretti: { section: 'diretti', label: 'akkusativ' },
  indiretti: { section: 'indiretti', label: 'dativ' },
  riflessivi: { section: 'riflessivi', label: 'refleksive pronominer' },
  combinati: { section: 'combinati', label: 'to pronominer sammen' },
  ne: { section: 'ne', label: 'ne og ci' },
  ci: { section: 'ne', label: 'ne og ci' },
  infinito: { section: 'plads', label: 'pronomenets plads' },
  betonati: { section: 'betonati', label: 'ubundne former' },
  imperativo: { section: 'plads', label: 'pronomenets plads' },
  cortesia: { section: 'cortesia', label: 'høflig tiltale' },
  espressioni: { section: 'espressioni', label: 'faste udtryk' },
  possessivi: { section: 'possessivi', label: 'possessive pronominer' },
}
