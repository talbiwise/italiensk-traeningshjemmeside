import { themes } from './types'

export const WORDS_A1 = themes('A1', [
  {
    id: 'casa', title: 'Hjemmet', sub: 'Værelser og møbler',
    tip: 'Stanza og camera betyder begge «værelse». Camera er oftest soveværelset eller et hotelværelse. I en opgang hedder stuen pianterreno og første sal primo piano, som på dansk.',
    words: `la cucina|køkkenet|Vi spiser i køkkenet.|Mangiamo in ___.|cucina|Cucina er også «madlavning» og «køkken» i betydningen mad: la cucina siciliana.
il bagno|badeværelset|Hvor er toilettet?|Dov’è il ___?|bagno|Man spørger efter il bagno, også på en restaurant.
la camera da letto|soveværelset|Der er en lampe i soveværelset.|C’è una lampada nella ___ da letto.|camera / stanza|Da viser, hvad rummet bruges til: at sove i.
il soggiorno|stuen|Fjernsynet er i stuen.|La televisione è in ___.|soggiorno / salotto|Salotto bruges også. Soggiorno kan også være et ophold.
il letto|sengen|Katten sover på sengen.|Il gatto dorme sul ___.|letto|Letto er også «læst» af leggere.
la sedia|stolen|Der mangler en stol.|Manca una ___.|sedia
il tavolo|bordet|Nøglerne ligger på bordet.|Le chiavi sono sul ___.|tavolo|Tavolo er møblet. La tavola er det dækkede bord: a tavola!
la finestra|vinduet|Kan du åbne vinduet?|Puoi aprire la ___?|finestra|Et bilvindue hedder il finestrino.
la porta|døren|Døren er lukket.|La ___ è chiusa.|porta
l’armadio|skabet|Jakken er i skabet.|La giacca è nell’___.|armadio|I flertal: gli armadi, med ét i.
il frigorifero|køleskabet|Mælken er i køleskabet.|Il latte è nel ___.|frigorifero / frigo|Frigo er den korte form og helt almindelig.
l’ascensore|elevatoren|Elevatoren virker ikke.|L’___ non funziona.|ascensore|Hankøn: un ascensore, uden apostrof.`,
  },
  {
    id: 'mercato', title: 'Frugt, grønt og indkøb', sub: 'På markedet og i butikken',
    tip: 'På markedet køber man al chilo (per kilo) eller i etti (100 gram). Fare la spesa er at købe ind til huset, og fare spese eller shopping er tøj og andet.',
    words: `la frutta|frugten|Jeg køber frugt på markedet.|Compro la ___ al mercato.|frutta|Frutta er frugt i almindelighed og altid ental. En enkelt frugt er un frutto.
la verdura|grøntsagerne|Børn spiser for få grøntsager.|I bambini mangiano poca ___.|verdura|Ental på italiensk, selv om dansk har flertal.
il pomodoro|tomaten|Et kilo tomater, tak.|Un chilo di ___, per favore.|pomodori|Her er der mange: il pomodoro → i pomodori.
la patata|kartoflen|Vi laver kartofler i ovnen.|Facciamo le ___ al forno.|patate|Flertal, for artiklen er le: la patata → le patate.
la cipolla|løget|Jeg skærer et løg.|Taglio una ___.|cipolla
l’arancia|appelsinen|Appelsinerne fra Sicilien er søde.|Le ___ siciliane sono dolci.|arance|I’et falder væk i flertal: l’arancia → le arance. L’arancina er noget helt andet: en friteret riskugle.
il limone|citronen|Te med citron.|Tè al ___.|limone|Smag og tilsætning udtrykkes med a: al limone.
l’uovo|ægget|Der er seks æg i køleskabet.|Nel frigo ci sono sei ___.|uova|Uregelmæssigt: l’uovo (hankøn) → le uova (hunkøn).
la bottiglia|flasken|En flaske vand.|Una ___ d’acqua.|bottiglia
la spesa|indkøbet|Om lørdagen køber vi ind.|Il sabato facciamo la ___.|spesa|Fare la spesa er at købe dagligvarer.
il prezzo|prisen|Prisen er for høj.|Il ___ è troppo alto.|prezzo|Il pezzo uden r betyder «stykket».
fresco|frisk|Er fisken frisk?|Il pesce è ___?|fresco|Fresco er også «køligt» om vejret.`,
  },
  {
    id: 'citta', title: 'I byen', sub: 'Find vej',
    tip: 'Ligger noget på en gade, hedder det in: in via Roma. På en plads hedder det også in: in piazza Verdi. Via er almindelig i adresser, mens strada er gaden eller vejen som ting.',
    words: `la piazza|pladsen|Vi mødes på pladsen.|Ci vediamo in ___.|piazza|Piazza er hunkøn. Il piazzale er en stor, åben plads.
la stazione|stationen|Stationen er tæt på.|La ___ è vicina.|stazione
la fermata|stoppestedet|Hvor er stoppestedet?|Dov’è la ___ dell’autobus?|fermata|Stazione er til tog, fermata er til bus og sporvogn.
il biglietto|billetten|En billet til Cefalù, tak.|Un ___ per Cefalù, per favore.|biglietto
la chiesa|kirken|Kirken er fra år 1143.|La ___ è del 1143.|chiesa
il museo|museet|Museet åbner klokken ni.|Il ___ apre alle nove.|museo
a destra|til højre|Drej til højre ved lyskrydset.|Gira a ___ al semaforo.|destra
a sinistra|til venstre|Apoteket er til venstre.|La farmacia è a ___.|sinistra
dritto|ligeud|Gå ligeud i fem minutter.|Vai ___ per cinque minuti.|dritto / diritto|Man siger også sempre dritto, «hele tiden ligeud».
vicino|tæt på|Baren er tæt på stationen.|Il bar è ___ alla stazione.|vicino|Vicino a betyder «tæt på». Il vicino er også «naboen».
lontano|langt væk|Er stranden langt væk?|La spiaggia è ___?|lontana / lontano|Det retter sig efter stranden: lontana. Som i «er det langt?» kan man også sige lontano.
attraversare|gå over|Vi går over gaden.|___ la strada.|attraversiamo|Vi-formen: attraversiamo. Der er ingen præposition.`,
  },
  {
    id: 'vestiti', title: 'Tøj og farver', sub: 'I tøjbutikken',
    tip: 'Størrelsen på tøj er la taglia, og på sko er det il numero. Provare er at prøve: Posso provare questa camicia?',
    words: `la camicia|skjorten|Jeg vil gerne prøve skjorten.|Vorrei provare la ___.|camicia
la maglietta|T-shirten|En hvid T-shirt.|Una ___ bianca.|maglietta|La maglia er en trøje.
i pantaloni|bukserne|Bukserne er for lange.|I ___ sono troppo lunghi.|pantaloni|Altid flertal: et par bukser er un paio di pantaloni.
la gonna|nederdelen|Nederdelen er smuk.|La ___ è bella.|gonna
il vestito|kjolen, jakkesættet|Hun har en rød kjole på.|Porta un ___ rosso.|vestito / abito|Vestito er en kjole til kvinder og et jakkesæt til mænd. I vestiti er tøj i almindelighed.
la giacca|jakken|Tag jakken på, det er koldt.|Metti la ___, fa freddo.|giacca
la scarpa|skoen|Skoene er behagelige.|Le ___ sono comode.|scarpe|Flertal: la scarpa → le scarpe.
la taglia|størrelsen|Hvilken størrelse bruger De?|Che ___ porta?|taglia|Om sko spørger man: che numero porta?
nero|sort|En sort taske.|Una borsa ___.|nera|Borsa er hunkøn: nero → nera.
verde|grøn|Grønne øjne.|Gli occhi ___.|verdi|Ord på -e får -i i flertal: verde → verdi.
azzurro|lyseblå|Himlen er blå.|Il cielo è ___.|azzurro / blu|Italiensk har to ord for blå: azzurro er himmelblå, og blu er mørkeblå.
il camerino|prøverummet|Hvor er prøverummet?|Dov’è il ___?|camerino`,
  },
  {
    id: 'giornata', title: 'Min dag', sub: 'Fra morgen til aften',
    tip: 'Måltiderne hedder la colazione (morgenmad), il pranzo (frokost) og la cena (aftensmad). I Palermo spiser mange først aftensmad klokken ni.',
    words: `svegliarsi|vågne|Jeg vågner klokken syv.|Mi ___ alle sette.|sveglio|Jeg-formen: mi sveglio. Svegliarsi er at vågne, og alzarsi er at stå op.
la colazione|morgenmaden|Vi spiser morgenmad på en bar.|Facciamo ___ al bar.|colazione|Man «gør» morgenmad: fare colazione.
il pranzo|frokosten|Frokosten er klar.|Il ___ è pronto.|pranzo
la cena|aftensmaden|Hvad skal vi have til aftensmad?|Che cosa c’è per ___?|cena|La scena med s betyder «scenen».
cominciare|begynde|Filmen begynder klokken ni.|Il film ___ alle nove.|comincia / inizia|Film er ental: comincia. Iniziare betyder det samme.
finire|slutte, blive færdig|Jeg får fri klokken fem.|___ di lavorare alle cinque.|finisco / smetto|Finire er med -isc-: finisco.
tornare|komme tilbage, tage hjem|Hun kommer hjem sent.|___ a casa tardi.|torna / ritorna|Hun-formen: torna. Herfra og dertil siger man ikke «hjem», men a casa.
riposarsi|hvile sig|Om eftermiddagen hviler vi os.|Il pomeriggio ci ___.|riposiamo|Vi-formen: ci riposiamo.
presto|tidligt, snart|Jeg står tidligt op.|Mi alzo ___.|presto|Presto er både «tidligt» og «snart»: a presto! (vi ses snart).
tardi|sent|Det er sent.|È ___.|tardi|Tardi er klokken. Er man forsinket, hedder det in ritardo.
insieme|sammen|Vi spiser altid sammen.|Mangiamo sempre ___.|insieme
la doccia|brusebadet|Jeg tager et bad.|Faccio la ___.|doccia|Man «gør» et bad: fare la doccia. La doccia er hunkøn.`,
  },
  {
    id: 'lavoro', title: 'Arbejde og fritid', sub: 'Hvad laver du?',
    tip: 'Man spørger Che lavoro fai? Svaret er sono + erhverv uden artikel (sono insegnante) eller faccio + artikel (faccio l’insegnante).',
    words: `il lavoro|arbejdet|Jeg leder efter et arbejde.|Cerco un ___.|lavoro
l’ufficio|kontoret|Jeg er på kontoret hele dagen.|Sono in ___ tutto il giorno.|ufficio|To f’er og uden artikel efter in.
il medico|lægen|Jeg skal til lægen.|Devo andare dal ___.|medico / dottore|Il dottore bruges også, mest når man taler til lægen.
l’insegnante|læreren|Min kone er lærer.|Mia moglie è ___.|insegnante|Samme form til mænd og kvinder. I grundskolen siger man maestro og maestra.
il collega|kollegaen|En kollega fra Milano.|Un ___ di Milano.|collega|Hankøn på -a: il collega, i colleghi. En kvinde er la collega.
la riunione|mødet|Mødet er klokken ti.|La ___ è alle dieci.|riunione|Et møde på arbejde. At mødes med en ven er un appuntamento eller bare vedersi.
guadagnare|tjene penge|Hun tjener godt.|___ bene.|guadagna|Hun-formen: guadagna.
leggere|læse|Jeg læser avisen om morgenen.|La mattina ___ il giornale.|leggo|Jeg-formen: leggo, med hårdt g.
giocare|spille, lege|De spiller fodbold om søndagen.|La domenica ___ a calcio.|giocano|Spil og sport: giocare a. De-formen: giocano.
suonare|spille et instrument|Spiller du klaver?|___ il pianoforte?|suoni|Musik er suonare, og spil er giocare. Du-formen: suoni.
nuotare|svømme|Jeg kan lide at svømme i havet.|Mi piace ___ nel mare.|nuotare|Efter mi piace står verbet i grundform.
la gita|udflugten|I morgen tager vi på udflugt til Cefalù.|Domani facciamo una ___ a Cefalù.|gita|En gita er en tur på en dag eller to. Il viaggio er en længere rejse.`,
  },
])
