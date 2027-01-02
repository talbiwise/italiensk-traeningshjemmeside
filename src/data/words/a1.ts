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
l’ascensore|elevatoren|Elevatoren virker ikke.|L’___ non funziona.|ascensore|Hankøn: un ascensore, uden apostrof.
l’appartamento|lejligheden|Lejligheden har tre værelser.|L’___ ha tre stanze.|appartamento
il divano|sofaen|Katten sover på sofaen.|Il gatto dorme sul ___.|divano
la lampada|lampen|Lampen står på bordet.|La ___ è sul tavolo.|lampada
lo specchio|spejlet|Spejlet er på badeværelset.|Lo ___ è in bagno.|specchio
il tappeto|tæppet|Tæppet er rødt.|Il ___ è rosso.|tappeto
la lavatrice|vaskemaskinen|Vaskemaskinen virker ikke.|La ___ non funziona.|lavatrice|Lavare er «vaske».
la doccia|bruseren, badet|Jeg tager et bad.|Faccio la ___.|doccia|Italiensk siger «laver bruser»: fare la doccia.
il balcone|altanen|Vi spiser på altanen.|Mangiamo sul ___.|balcone / terrazzo
il giardino|haven|Børnene leger i haven.|I bambini giocano in ___.|giardino
le scale|trappen|Jeg tager trappen.|Prendo le ___.|scale|Trappen er flertal på italiensk, når den går fra etage til etage.
il piano|etagen|Vi bor på tredje etage.|Abitiamo al terzo ___.|piano
il muro|muren, væggen|Væggen er hvid.|Il ___ è bianco.|muro
il tetto|taget|Der er en kat på taget.|C’è un gatto sul ___.|tetto
il cuscino|puden|Jeg vil gerne have en pude mere.|Vorrei un altro ___.|cuscino
la coperta|tæppet|Jeg fryser, jeg vil gerne have et tæppe.|Ho freddo, vorrei una ___.|coperta|En dyne hedder il piumone.
l’asciugamano|håndklædet|Der mangler et håndklæde.|Manca un ___.|asciugamano|Ordret «tør-hånd», af asciugare og mano.
il sapone|sæben|Der er ikke nogen sæbe på badeværelset.|In bagno non c’è il ___.|sapone
il vicino|naboen|Min nabo er meget venlig.|Il mio ___ è molto gentile.|vicino|Samme ord som «tæt på».
pulire|gøre rent|Om lørdagen gør jeg rent.|Il sabato ___ la casa.|pulisco`,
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
fresco|frisk|Er fisken frisk?|Il pesce è ___?|fresco|Fresco er også «køligt» om vejret.
la carota|guleroden|Et kilo gulerødder, tak.|Un chilo di ___, per favore.|carote
l’aglio|hvidløget|Jeg kan ikke lide hvidløg.|Non mi piace l’___.|aglio
la melanzana|auberginen|To auberginer til caponata.|Due ___ per la caponata.|melanzane
il peperone|peberfrugten|En rød peberfrugt.|Un ___ rosso.|peperone|Peberoncino er chili. Peperone er den søde peberfrugt.
la zucchina|squashen|Jeg køber tre squash.|Compro tre ___.|zucchine / zucchini
il fungo|svampen|Pizzaen er med svampe.|La pizza è con i ___.|funghi
la banana|bananen|Bananerne er gule.|Le ___ sono gialle.|banane
la pera|pæren|To pærer, tak.|Due ___, per favore.|pere
la pesca|ferskenen|En moden fersken.|Una ___ matura.|pesca|Pesca betyder også «fiskeri».
la fragola|jordbærret|Jordbærrene er søde.|Le ___ sono dolci.|fragole
l’uva|druerne|Druerne er hvide.|L’___ è bianca.|uva|Ental på italiensk: l’uva er alle druerne.
l’anguria|vandmelonen|Om sommeren spiser vi vandmelon.|In estate mangiamo l’___.|anguria|På Sicilien siger mange også il mellone.
il prosciutto|skinken|100 gram skinke, tak.|Un etto di ___, per favore.|prosciutto
la farina|melet|Jeg skal bruge mel til kagen.|Per la torta mi serve la ___.|farina
maturo|moden|Tomaterne er modne.|I pomodori sono ___.|maturi
pesare|veje|Hvor meget vejer den her melon?|Quanto ___ questo melone?|pesa
il sacchetto|posen|En pose, tak.|Un ___, per favore.|sacchetto / busta
la bancarella|boden|Boden med fisk er der.|La ___ del pesce è lì.|bancarella
la panetteria|bageren (butikken)|Jeg køber brød hos bageren.|Compro il pane in ___.|panetteria|Mange siger også il panificio.
la macelleria|slagteren (butikken)|Slagteren er lukket om mandagen.|La ___ è chiusa il lunedì.|macelleria
basta così|det er det hele|Nej tak, det er det hele.|No, grazie, ___.|basta così / basta`,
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
attraversare|gå over|Vi går over gaden.|___ la strada.|attraversiamo|Vi-formen: attraversiamo. Der er ingen præposition.
l’angolo|hjørnet|Baren er på hjørnet.|Il bar è all’___.|angolo
l’incrocio|krydset|Drej til højre ved krydset.|All’___ gira a destra.|incrocio
il semaforo|lyskrydset, trafiklyset|Stop ved trafiklyset.|Si fermi al ___.|semaforo
il ponte|broen|Floden er under broen.|Il fiume è sotto il ___.|ponte
il porto|havnen|Skibet er i havnen.|La nave è nel ___.|porto
il parcheggio|parkeringspladsen|Der er ikke plads på parkeringspladsen.|Non c’è posto nel ___.|parcheggio
la metropolitana|metroen|Vi tager metroen.|Prendiamo la ___.|metropolitana / metro
il tram|sporvognen|Sporvognen kører hvert tiende minut.|Il ___ passa ogni dieci minuti.|tram
la fontana|springvandet|Der er et springvand midt på pladsen.|In mezzo alla piazza c’è una ___.|fontana
il parco|parken|Vi går en tur i parken.|Facciamo una passeggiata nel ___.|parco
la biblioteca|biblioteket|Jeg læser på biblioteket.|Studio in ___.|biblioteca|Libreria er en boghandel, ikke et bibliotek.
la libreria|boghandlen|Jeg køber en roman i boghandlen.|Compro un romanzo in ___.|libreria
l’edicola|kiosken med aviser|Jeg køber avisen i kiosken.|Compro il giornale in ___.|edicola
il cinema|biografen|I aften går vi i biografen.|Stasera andiamo al ___.|cinema
il teatro|teatret|Teatro Massimo er et stort teater.|Il Massimo è un grande ___.|teatro
la polizia|politiet|Ring til politiet!|Chiami la ___!|polizia
girare|dreje|Drej til venstre, Marco!|___ a sinistra, Marco!|gira
di fronte|over for|Hotellet er over for stationen.|L’albergo è ___ alla stazione.|di fronte / davanti
la mappa|kortet|Jeg har et kort over byen.|Ho una ___ della città.|mappa / cartina / piantina
il quartiere|kvarteret|Det er et roligt kvarter.|È un ___ tranquillo.|quartiere`,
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
il camerino|prøverummet|Hvor er prøverummet?|Dov’è il ___?|camerino
il cappotto|frakken|Om vinteren har jeg en tung frakke på.|In inverno porto un ___ pesante.|cappotto
il maglione|sweateren|En varm sweater.|Un ___ caldo.|maglione
i jeans|cowboybukserne|Mine cowboybukser er gamle.|I miei ___ sono vecchi.|jeans
il cappello|hatten|Solen er stærk, tag en hat på.|Il sole è forte, metti il ___.|cappello
la sciarpa|halstørklædet|Et halstørklæde af uld.|Una ___ di lana.|sciarpa
i guanti|handskerne|Det er koldt, hvor er mine handsker?|Fa freddo, dove sono i miei ___?|guanti
la cintura|bæltet|Bæltet er for langt.|La ___ è troppo lunga.|cintura
le calze|strømperne|Et par strømper.|Un paio di ___.|calze / calzini
gli stivali|støvlerne|Jeg køber et par støvler.|Compro un paio di ___.|stivali
i sandali|sandalerne|Om sommeren går jeg med sandaler.|In estate porto i ___.|sandali
il costume da bagno|badetøjet|Badetøjet er i tasken.|Il ___ è nella borsa.|costume da bagno / costume
l’ombrello|paraplyen|Det regner, tag paraplyen.|Piove, prendi l’___.|ombrello
la tasca|lommen|Nøglerne er i min lomme.|Ho le chiavi in ___.|tasca
provare|prøve|Må jeg prøve de her bukser?|Posso ___ questi pantaloni?|provare / provarmi
stretto|stram, smal|Kjolen er for stram.|Il vestito è troppo ___.|stretto
largo|vid, bred|Bukserne er for vide.|I pantaloni sono troppo ___.|larghi
comodo|behagelig|De her sko er behagelige.|Queste scarpe sono ___.|comode
elegante|elegant|En elegant jakke.|Una giacca ___.|elegante
i saldi|udsalget|Udsalget begynder i januar.|I ___ cominciano a gennaio.|saldi|Flertal på italiensk.
la cassa|kassen|Man betaler ved kassen.|Si paga alla ___.|cassa`,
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
la doccia|brusebadet|Bruseren virker ikke.|La ___ non funziona.|doccia|La doccia er både bruseren og badet. «Jeg tager et bad» er faccio la doccia.
alzarsi|stå op|Jeg står op klokken syv.|___ alle sette.|mi alzo
lavarsi|vaske sig|Børnene vasker hænder.|I bambini ___ le mani.|si lavano|Refleksivt: «vasker sig hænderne».
vestirsi|tage tøj på|Hun tager hurtigt tøj på.|___ in fretta.|si veste
pranzare|spise frokost|Vi spiser frokost klokken et.|___ all’una.|pranziamo / mangiamo
cenare|spise aftensmad|De spiser aftensmad sent.|___ tardi.|cenano / mangiano
cucinare|lave mad|I aften laver jeg mad.|Stasera ___ io.|cucino
fare la spesa|købe ind|Om lørdagen køber vi ind.|Il sabato ___ la spesa.|facciamo
lavare i piatti|vaske op|Jeg laver maden, og du vasker op.|Io cucino e tu ___ i piatti.|lavi
uscire|gå ud|Om aftenen går de altid ud.|La sera ___ sempre.|escono
andare a letto|gå i seng|Jeg går i seng klokken elleve.|___ a letto alle undici.|vado
addormentarsi|falde i søvn|Jeg falder hurtigt i søvn.|___ subito.|mi addormento
la sveglia|vækkeuret|Vækkeuret ringer klokken seks.|La ___ suona alle sei.|sveglia
il tempo libero|fritiden|I min fritid læser jeg.|Nel ___ leggo.|tempo libero
essere in ritardo|være forsinket|Undskyld, jeg er forsinket!|Scusate, sono in ___!|ritardo
avere fretta|have travlt|Jeg kan ikke tale, jeg har travlt.|Non posso parlare, ho ___.|fretta`,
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
la gita|udflugten|I morgen tager vi på udflugt til Cefalù.|Domani facciamo una ___ a Cefalù.|gita|En gita er en tur på en dag eller to. Il viaggio er en længere rejse.
l’orario|arbejdstiden, køreplanen|Hvad er din arbejdstid?|Qual è il tuo ___ di lavoro?|orario
il capo|chefen|Min chef er venlig.|Il mio ___ è gentile.|capo
le ferie|ferien (fra arbejde)|Jeg har ferie i august.|Sono in ___ ad agosto.|ferie|Altid flertal. Skoleelever har vacanze.
lo sport|sporten|Hvilken sport dyrker du?|Che ___ fai?|sport
il calcio|fodbold|Hun spiller fodbold.|Gioca a ___.|calcio
la partita|kampen|Kampen begynder klokken ni.|La ___ comincia alle nove.|partita
la squadra|holdet|Palermos hold spiller i lyserødt.|La ___ del Palermo gioca in rosa.|squadra
la palestra|fitnesscentret|Jeg går i fitnesscenter to gange om ugen.|Vado in ___ due volte alla settimana.|palestra
correre|løbe|Jeg løber i parken.|___ nel parco.|corro
ballare|danse|De danser hele natten.|___ tutta la notte.|ballano
disegnare|tegne|Barnet tegner et hus.|Il bambino ___ una casa.|disegna
viaggiare|rejse|Jeg elsker at rejse.|Amo ___.|viaggiare
la chitarra|guitaren|Luca spiller guitar.|Luca suona la ___.|chitarra|Et instrument spiller man med suonare, en sport med giocare a.
la musica|musikken|Jeg lytter til musik.|Ascolto la ___.|musica
il concerto|koncerten|Koncerten er på lørdag.|Il ___ è sabato.|concerto
il gioco|spillet, legen|Det er et spil for børn.|È un ___ per bambini.|gioco
la passeggiata|gåturen|Vi går en tur ved havet.|Facciamo una ___ sul mare.|passeggiata
fotografare|fotografere|Jeg fotograferer kirkerne.|___ le chiese.|fotografo`,
  },
])
