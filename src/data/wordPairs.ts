// Ord, der ligner hinanden eller let forveksles, men betyder noget forskelligt (frutto og frutta).
// Vises under svaret i læsning og samtaler, også når svaret er rigtigt. Skriver brugeren et af de andre ord,
// siger svaret, hvad det ord betyder, i stedet for kun at rette et bogstav (src/lib/wordNote.ts).
// `lemmas` er nøgleordets grundform i historierne, så et nøgleord, der kommer igen i et nyt kapitel, får boksen med.
// `ids` er øvelser uden nøgleord (samtalerne). Testet: en øvelse har højst ét par.

export interface PairWord {
  /** Ordet, som det vises, med artikel ved navneord. */
  word: string
  da: string
  /** Former, som brugeren kan have skrevet (små bogstaver, uden artikel). */
  forms: string[]
  /** Italiensk og dansk. */
  example: [string, string]
}

export interface WordPair {
  title: string
  words: PairWord[]
  tip?: string
  lemmas?: string[]
  ids?: string[]
}

const w = (word: string, da: string, forms: string, it: string, exampleDa: string): PairWord =>
  ({ word, da, forms: forms.split(' '), example: [it, exampleDa] })

export const WORD_PAIRS: WordPair[] = [
  {
    title: 'Frutto eller frutta?',
    lemmas: ['il frutto', 'la frutta'],
    words: [
      w('il frutto, i frutti', 'den enkelte frugt, fx på træet', 'frutto frutti', 'L’albero ha molti frutti.', 'Træet har mange frugter.'),
      w('la frutta', 'frugt i det hele taget, som mad. Bruges i ental', 'frutta', 'Compro la frutta al mercato.', 'Jeg køber frugt på markedet.'),
    ],
    tip: 'Taler du om én bestemt slags eller ét stykke, er det un frutto.',
  },
  {
    title: 'Sogno eller sonno?',
    lemmas: ['il sogno'],
    words: [
      w('il sogno', 'drømmen', 'sogno sogni', 'Ho fatto un bel sogno.', 'Jeg havde en dejlig drøm.'),
      w('il sonno', 'søvnen. Avere sonno: være søvnig', 'sonno', 'Ho sonno, vado a letto.', 'Jeg er søvnig, jeg går i seng.'),
      w('il segno', 'tegnet, mærket', 'segno segni', 'È un buon segno.', 'Det er et godt tegn.'),
    ],
  },
  {
    title: 'Soffitta eller soffitto?',
    lemmas: ['la soffitta'],
    words: [
      w('la soffitta', 'loftet, altså rummet under taget', 'soffitta soffitte', 'Le valigie sono in soffitta.', 'Kufferterne er oppe på loftet.'),
      w('il soffitto', 'loftet i en stue, altså det, du ser, når du kigger op', 'soffitto soffitti', 'Il soffitto è bianco.', 'Loftet er hvidt.'),
    ],
    tip: 'Dansk har samme ord for de to ting, så her skal man vælge på italiensk.',
  },
  {
    title: 'Colpa eller colpo?',
    lemmas: ['la colpa'],
    words: [
      w('la colpa', 'skylden', 'colpa colpe', 'È colpa mia.', 'Det er min skyld.'),
      w('il colpo', 'slaget, stødet', 'colpo colpi', 'Ha preso un colpo in testa.', 'Han fik et slag i hovedet.'),
    ],
  },
  {
    title: 'In ritardo eller tardi?',
    lemmas: ['in ritardo'],
    words: [
      w('in ritardo', 'forsinket, senere end aftalt', 'ritardo', 'L’autobus è in ritardo.', 'Bussen er forsinket.'),
      w('tardi', 'sent på dagen eller for sent', 'tardi tardo', 'È tardi, andiamo a casa.', 'Det er sent, vi går hjem.'),
    ],
    tip: 'Ritardo er et navneord (forsinkelse), og derfor står det med in. Tardi står alene.',
  },
  {
    title: 'Quartiere eller quarto?',
    lemmas: ['il quartiere'],
    words: [
      w('il quartiere', 'kvarteret i en by', 'quartiere quartieri', 'È un quartiere vivace.', 'Det er et livligt kvarter.'),
      w('il quarto', 'en fjerdedel. Un quarto d’ora: et kvarter på uret', 'quarto quarti', 'Arrivo tra un quarto d’ora.', 'Jeg kommer om et kvarter.'),
    ],
    tip: 'Dansk siger «kvarter» om begge dele.',
  },
  {
    title: 'Oro eller ora?',
    lemmas: ['l’oro'],
    words: [
      w('l’oro', 'guldet. D’oro: af guld', 'oro ori', 'Ha un orologio d’oro.', 'Han har et ur af guld.'),
      w('l’ora', 'timen, klokkeslættet. Ora betyder også «nu»', 'ora ore', 'Aspetto da un’ora.', 'Jeg har ventet i en time.'),
    ],
  },
  {
    title: 'Contare eller cantare?',
    lemmas: ['contare'],
    words: [
      w('contare', 'tælle', 'conto conti conta contiamo contate contano contare', 'Conto i soldi.', 'Jeg tæller pengene.'),
      w('cantare', 'synge', 'canto canti canta cantiamo cantate cantano cantare', 'I bambini cantano.', 'Børnene synger.'),
      w('raccontare', 'fortælle', 'racconto racconti racconta raccontiamo raccontate raccontano raccontare', 'La nonna racconta una storia.', 'Bedstemor fortæller en historie.'),
    ],
  },
  {
    title: 'Fila eller filo?',
    lemmas: ['la fila'],
    words: [
      w('la fila', 'køen, rækken. La coda betyder også kø', 'fila file coda', 'Facciamo la fila.', 'Vi står i kø.'),
      w('il filo', 'tråden', 'filo fili', 'Mi serve un filo rosso.', 'Jeg skal bruge en rød tråd.'),
    ],
  },
  {
    title: 'Albero eller albergo?',
    lemmas: ['l’albero'],
    words: [
      w('l’albero', 'træet', 'albero alberi', 'L’albero è alto.', 'Træet er højt.'),
      w('l’albergo', 'hotellet', 'albergo alberghi', 'L’albergo è in centro.', 'Hotellet ligger i centrum.'),
    ],
  },
  {
    title: 'Dolce eller torta?',
    lemmas: ['il dolce'],
    words: [
      w('il dolce', 'dessert eller noget sødt i det hele taget', 'dolce dolci dessert', 'Come dolce prendo un cannolo.', 'Til dessert tager jeg en cannolo.'),
      w('la torta', 'en kage, fx en lagkage eller en tærte', 'torta torte', 'La torta è per il compleanno.', 'Kagen er til fødselsdagen.'),
    ],
    tip: 'En torta er et dolce, men et dolce er ikke altid en torta: gelato og cannoli er også dolci.',
  },
  {
    title: 'Torta eller torto?',
    lemmas: ['la torta'],
    words: [
      w('la torta', 'kagen', 'torta torte', 'Vorrei una fetta di torta.', 'Jeg vil gerne have et stykke kage.'),
      w('il torto', 'uretten. Avere torto: tage fejl', 'torto torti', 'Hai torto.', 'Du tager fejl.'),
      w('il dolce', 'dessert eller noget sødt i det hele taget', 'dolce dolci', 'Il dolce è buono.', 'Desserten er god.'),
    ],
  },
  {
    title: 'Suora eller sorella?',
    lemmas: ['la suora'],
    words: [
      w('la suora', 'nonnen. La monaca er en nonne, der lever i kloster', 'suora suore monaca monache', 'La suora prega.', 'Nonnen beder.'),
      w('la sorella', 'søsteren i familien', 'sorella sorelle', 'Mia sorella abita a Roma.', 'Min søster bor i Rom.'),
    ],
    tip: 'Foran et navn bliver suora til suor: suor Maria.',
  },
  {
    title: 'Gradino, scala eller grado?',
    lemmas: ['il gradino'],
    words: [
      w('il gradino', 'et enkelt trin', 'gradino gradini', 'Attento al gradino!', 'Pas på trinnet!'),
      w('la scala, le scale', 'trappen', 'scala scale', 'Salgo le scale.', 'Jeg går op ad trappen.'),
      w('il grado', 'graden, fx om varme', 'grado gradi', 'Oggi ci sono trenta gradi.', 'I dag er der tredive grader.'),
    ],
  },
  {
    title: 'Ossa, ossi eller osso?',
    lemmas: ['le ossa'],
    words: [
      w('le ossa', 'knoglerne i kroppen, set samlet', 'ossa', 'Mi fanno male le ossa.', 'Jeg har ondt i knoglerne.'),
      w('l’osso', 'én knogle eller ét kødben', 'osso', 'Il cane ha un osso.', 'Hunden har et kødben.'),
      w('gli ossi', 'løse kødben, fx til hunden', 'ossi', 'Gli ossi sono per il cane.', 'Benene er til hunden.'),
    ],
    tip: 'Ordet er hankøn i ental, men hunkøn i flertal: l’osso, le ossa. Det samme gælder il braccio, le braccia (armen, armene).',
  },
  {
    title: 'Piazza eller posto?',
    lemmas: ['la piazza'],
    words: [
      w('la piazza', 'pladsen eller torvet i en by', 'piazza piazze', 'La piazza è piena di gente.', 'Pladsen er fuld af mennesker.'),
      w('il posto', 'en plads at sidde på, eller et sted', 'posto posti', 'È libero questo posto?', 'Er denne plads ledig?'),
      w('la pizza', 'pizzaen', 'pizza pizze', 'Mangiamo una pizza.', 'Vi spiser en pizza.'),
    ],
  },
  {
    title: 'Fontana eller fonte?',
    lemmas: ['la fontana'],
    words: [
      w('la fontana', 'springvandet', 'fontana fontane', 'La fontana è in centro.', 'Springvandet er i centrum.'),
      w('la fonte', 'kilden, både om vand og oplysninger', 'fonte fonti', 'Qual è la fonte della notizia?', 'Hvad er kilden til nyheden?'),
    ],
  },
  {
    title: 'Statua eller stata?',
    lemmas: ['la statua'],
    words: [
      w('la statua', 'statuen', 'statua statue', 'La statua è antica.', 'Statuen er gammel.'),
      w('stata', '«været», participium af essere og stare', 'stata stato state stati', 'Sono stata a Palermo.', 'Jeg har været i Palermo (siger en kvinde).'),
    ],
  },
  {
    title: 'Quadro, pittura eller foto?',
    lemmas: ['il quadro'],
    words: [
      w('il quadro, il dipinto', 'maleriet, det enkelte billede', 'quadro quadri dipinto dipinti', 'Il quadro è di Caravaggio.', 'Maleriet er af Caravaggio.'),
      w('la pittura', 'malerkunsten eller malingen', 'pittura pitture', 'Studia pittura.', 'Hun læser malerkunst.'),
      w('la foto', 'fotoet. Hedder også le foto i flertal', 'foto fotografia', 'Faccio una foto.', 'Jeg tager et foto.'),
    ],
  },
  {
    title: 'Pacco eller pacchetto?',
    lemmas: ['il pacco'],
    words: [
      w('il pacco', 'pakken, fx med posten', 'pacco pacchi', 'È arrivato un pacco.', 'Der er kommet en pakke.'),
      w('il pacchetto', 'en lille pakke', 'pacchetto pacchetti', 'Un pacchetto di fazzoletti, per favore.', 'En pakke lommetørklæder, tak.'),
    ],
  },
  {
    title: 'Sala, stanza eller sale?',
    lemmas: ['la sala'],
    words: [
      w('la sala, le sale', 'salen, et stort rum', 'sala', 'La sala è grande.', 'Salen er stor.'),
      w('la stanza', 'værelset', 'stanza stanze', 'La mia stanza è piccola.', 'Mit værelse er lille.'),
      w('il sale', 'saltet', 'sale', 'Mi passi il sale?', 'Rækker du mig saltet?'),
    ],
  },
  {
    title: 'Pupo, pupazzo eller bambola?',
    lemmas: ['il pupo'],
    words: [
      w('il pupo', 'den sicilianske marionet', 'pupo pupi', 'I pupi hanno l’armatura.', 'Marionetterne har rustning på.'),
      w('il pupazzo', 'tøjdyret eller figuren', 'pupazzo pupazzi', 'Il bambino dorme con il suo pupazzo.', 'Barnet sover med sit tøjdyr.'),
      w('la bambola', 'dukken', 'bambola bambole', 'La bambola ha i capelli lunghi.', 'Dukken har langt hår.'),
    ],
  },
  {
    title: 'Spada eller spalla?',
    lemmas: ['la spada'],
    words: [
      w('la spada', 'sværdet', 'spada spade', 'Il pesce spada è buono.', 'Sværdfisken er god.'),
      w('la spalla', 'skulderen', 'spalla spalle', 'Mi fa male la spalla.', 'Jeg har ondt i skulderen.'),
    ],
  },
  {
    title: 'Cavaliere, cavallo eller cameriere?',
    lemmas: ['il cavaliere'],
    words: [
      w('il cavaliere', 'ridderen', 'cavaliere cavalieri', 'Il cavaliere è coraggioso.', 'Ridderen er modig.'),
      w('il cavallo', 'hesten', 'cavallo cavalli', 'Il cavallo corre.', 'Hesten løber.'),
      w('il cameriere', 'tjeneren', 'cameriere camerieri', 'Il cameriere porta il conto.', 'Tjeneren kommer med regningen.'),
    ],
  },
  {
    title: 'Piangere eller piacere?',
    lemmas: ['piangere'],
    words: [
      w('piangere', 'græde', 'piango piangi piange piangiamo piangete piangono piangere', 'Il bambino piange.', 'Barnet græder.'),
      w('piacere', 'kunne lide', 'piaccio piaci piace piacciono piacere', 'Mi piace il gelato.', 'Jeg kan lide is.'),
    ],
  },
  {
    title: 'Tornare eller venire?',
    lemmas: ['tornare'],
    words: [
      w('tornare', 'komme tilbage, komme hjem', 'torno torni torna tornato tornata tornati tornate tornare', 'Torno a casa alle sei.', 'Jeg kommer hjem klokken seks.'),
      w('venire', 'komme hen til den, man taler med', 'vengo vieni viene venuto venuta venuti venute venire', 'Vieni alla festa?', 'Kommer du til festen?'),
    ],
    tip: 'Er man på vej hjem til sit eget, bruger man tornare.',
  },
  {
    title: 'Portare eller prendere?',
    lemmas: ['portare'],
    ids: ['dl:vicina:5'],
    words: [
      w('portare', 'tage noget med hen til nogen, bære', 'porto porti porta portato portare', 'Porto io il vino.', 'Jeg tager vinen med.'),
      w('prendere', 'tage eller få fat i noget, eller bestille det', 'prendo prendi prende preso prendere', 'Prendo un caffè.', 'Jeg tager en kaffe.'),
    ],
    tip: 'Dansk siger «tage» om begge. Skal tingen følge med et sted hen, er det portare.',
  },
  {
    title: 'Salire eller scendere?',
    lemmas: ['salire'],
    ids: ['dl:autobus:4'],
    words: [
      w('salire', 'gå op, stige på', 'salgo sali sale saliamo salite salgono salire', 'Salgo sull’autobus.', 'Jeg stiger på bussen.'),
      w('scendere', 'gå ned, stige af', 'scendo scendi scende scendiamo scendete scendono scendere', 'Scendo alla prossima fermata.', 'Jeg stiger af ved næste stop.'),
      w('uscire', 'gå ud', 'esco esci esce usciamo uscite escono uscire', 'Esco di casa.', 'Jeg går hjemmefra.'),
    ],
  },
  {
    title: 'Addormentarsi eller dormire?',
    lemmas: ['addormentarsi'],
    words: [
      w('addormentarsi', 'falde i søvn', 'addormentato addormentata', 'Mi addormento subito.', 'Jeg falder i søvn med det samme.'),
      w('dormire', 'sove', 'dormito dormire', 'Ho dormito bene.', 'Jeg har sovet godt.'),
    ],
  },
  {
    title: 'Ramo eller rame?',
    lemmas: ['il ramo'],
    words: [
      w('il ramo, i rami', 'grenen, grenene', 'ramo rami', 'I rami sono lunghi.', 'Grenene er lange.'),
      w('il rame', 'kobberet', 'rame', 'La pentola è di rame.', 'Gryden er af kobber.'),
    ],
  },
  {
    title: 'Salutare eller salute?',
    lemmas: ['salutare'],
    words: [
      w('salutare', 'hilse på. Saluta: han eller hun hilser', 'saluto saluti saluta salutiamo salutate salutano salutare', 'Marta saluta tutti.', 'Marta hilser på alle.'),
      w('la salute', 'helbredet. Salute! siger man også, når man skåler', 'salute', 'Il pesce fa bene alla salute.', 'Fisk er godt for helbredet.'),
    ],
  },
  {
    title: 'Riunione, appuntamento eller incontro?',
    lemmas: ['la riunione'],
    words: [
      w('la riunione', 'et møde, hvor flere taler sammen, fx på arbejdet', 'riunione riunioni', 'Oggi ho una riunione.', 'I dag har jeg et møde.'),
      w('l’appuntamento', 'en aftale på et bestemt tidspunkt, fx hos lægen', 'appuntamento appuntamenti', 'Ho un appuntamento dal medico.', 'Jeg har en tid hos lægen.'),
      w('l’incontro', 'det, at man mødes', 'incontro incontri', 'È stato un incontro piacevole.', 'Det var et hyggeligt møde.'),
    ],
  },
  {
    title: 'Scrivania, tavolo eller tavola?',
    lemmas: ['la scrivania'],
    words: [
      w('la scrivania', 'skrivebordet', 'scrivania scrivanie', 'Lavoro alla scrivania.', 'Jeg arbejder ved skrivebordet.'),
      w('il tavolo', 'bordet som møbel, og bordet på en restaurant', 'tavolo tavoli', 'Vorrei un tavolo per due.', 'Jeg vil gerne have et bord til to.'),
      w('la tavola', 'spisebordet, når der er dækket. A tavola: til bords', 'tavola tavole', 'È pronto, a tavola!', 'Maden er klar, til bords!'),
    ],
  },
  {
    title: 'Compleanno eller anniversario?',
    lemmas: ['il compleanno'],
    words: [
      w('il compleanno', 'fødselsdagen', 'compleanno compleanni', 'Buon compleanno!', 'Tillykke med fødselsdagen!'),
      w('l’anniversario', 'årsdagen, fx for et bryllup', 'anniversario anniversari', 'È il nostro anniversario.', 'Det er vores bryllupsdag.'),
    ],
  },
  {
    title: 'Regalo eller regola?',
    lemmas: ['il regalo'],
    words: [
      w('il regalo', 'gaven', 'regalo regali', 'Grazie del regalo!', 'Tak for gaven!'),
      w('la regola', 'reglen', 'regola regole regolo', 'La regola è semplice.', 'Reglen er enkel.'),
    ],
  },
  {
    title: 'Busta eller borsa?',
    lemmas: ['la busta'],
    words: [
      w('la busta', 'kuverten. Også en pose i butikken', 'busta buste', 'Vuole una busta?', 'Vil De have en pose?'),
      w('la borsa', 'tasken', 'borsa borse', 'Il telefono è nella borsa.', 'Telefonen er i tasken.'),
      w('basta', 'det er nok', 'basta', 'Basta così, grazie.', 'Det er nok, tak.'),
    ],
  },
  {
    title: 'Cancello eller porta?',
    lemmas: ['il cancello'],
    words: [
      w('il cancello', 'lågen eller porten udenfor, ofte af jern', 'cancello cancelli', 'Il cancello del giardino è aperto.', 'Havelågen er åben.'),
      w('la porta', 'døren', 'porta porte', 'Chiudi la porta!', 'Luk døren!'),
      w('il portone', 'den store dør ind til en bygning', 'portone portoni', 'Il portone è chiuso di notte.', 'Hoveddøren er lukket om natten.'),
    ],
  },
  {
    title: 'Dubbio eller doppio?',
    lemmas: ['il dubbio'],
    words: [
      w('il dubbio', 'tvivlen', 'dubbio dubbi', 'Non c’è dubbio.', 'Det er der ingen tvivl om.'),
      w('doppio', 'dobbelt', 'doppio doppia', 'Un caffè doppio, per favore.', 'En dobbelt kaffe, tak.'),
    ],
  },
  {
    title: 'All’improvviso eller improvviso?',
    lemmas: ['all’improvviso'],
    words: [
      w('all’improvviso, improvvisamente', 'pludselig, om hvordan noget sker', 'all\'improvviso improvvisamente', 'All’improvviso si è fermato.', 'Pludselig standsede han.'),
      w('improvviso', 'pludselig som tillægsord, sammen med et navneord', 'improvviso improvvisa', 'Un temporale improvviso.', 'Et pludseligt tordenvejr.'),
    ],
  },
  {
    title: 'Frate eller fratello?',
    lemmas: ['il frate'],
    words: [
      w('il frate', 'munken', 'frate frati', 'Il frate vive in convento.', 'Munken bor i et kloster.'),
      w('il fratello', 'broren', 'fratello fratelli', 'Mio fratello vive a Roma.', 'Min bror bor i Rom.'),
    ],
  },
  {
    title: 'Vestito eller vestiti?',
    lemmas: ['il vestito'],
    words: [
      w('il vestito', 'jakkesættet eller kjolen', 'vestito', 'Porta un vestito elegante.', 'Han har et elegant jakkesæt på.'),
      w('i vestiti', 'tøjet i det hele taget. Står i flertal', 'vestiti', 'I vestiti sono nell’armadio.', 'Tøjet er i skabet.'),
    ],
  },
]
