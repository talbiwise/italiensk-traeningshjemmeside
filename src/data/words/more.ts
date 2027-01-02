import { themes } from './types'

// Flere temaer til A0–B1, så hvert niveau dækker de emner, man møder i hverdagen.

export const WORDS_A0B = themes('A0', [
  {
    id: 'farver', title: 'Farver og ting', sub: 'Det, du ser omkring dig',
    tip: 'De fleste farver retter sig efter tingen: il libro rosso, la borsa rossa. Blu, rosa og viola ændrer sig aldrig.',
    words: `rosso|rød|Bogen er rød.|Il libro è ___.|rosso
bianco|hvid|Huset er hvidt.|La casa è ___.|bianca|La casa er hunkøn: bianca.
nero|sort|En sort kat.|Un gatto ___.|nero
giallo|gul|Solen er gul.|Il sole è ___.|giallo
blu|mørkeblå|Bilen er mørkeblå.|La macchina è ___.|blu|Blu ændrer sig aldrig.
la borsa|tasken|Hvor er tasken?|Dov’è la ___?|borsa
la chiave|nøglen|Her er nøglen.|Ecco la ___.|chiave|Ch udtales k.
il telefono|telefonen|Hvor er telefonen?|Dov’è il ___?|telefono|Mobilen hedder også il cellulare.
il libro|bogen|Bogen er ny.|Il ___ è nuovo.|libro
la macchina|bilen|Bilen er lille.|La ___ è piccola.|macchina / auto|Man siger også l’auto.
grande|stor|Byen er stor.|La città è ___.|grande|Ens i hankøn og hunkøn.
piccolo|lille|Hotellet er lille.|L’albergo è ___.|piccolo|L’albergo er hankøn.
verde|grøn|Døren er grøn.|La porta è ___.|verde|Farver på -e er ens i hankøn og hunkøn.
azzurro|lyseblå|Himlen er lyseblå.|Il cielo è ___.|azzurro / celeste|Det italienske landshold kaldes gli azzurri.
marrone|brun|Hunden er brun.|Il cane è ___.|marrone
grigio|grå|Himlen er grå i dag.|Il cielo è ___ oggi.|grigio
arancione|orange|Solen er orange.|Il sole è ___.|arancione / arancio
rosa|lyserød|En lyserød blomst.|Un fiore ___.|rosa|Rosa ændrer sig aldrig.
viola|lilla|Min cykel er lilla.|La mia bicicletta è ___.|viola|Viola ændrer sig aldrig.
il colore|farven|Hvilken farve er den?|Di che ___ è?|colore
la penna|kuglepennen|Har du en kuglepen?|Hai una ___?|penna
gli occhiali|brillerne|Hvor er mine briller?|Dove sono i miei ___?|occhiali
la bicicletta|cyklen|Cyklen er rød.|La ___ è rossa.|bicicletta / bici
il portafoglio|pungen|Pungen er i tasken.|Il ___ è nella borsa.|portafoglio`,
  },
  {
    id: 'steder', title: 'Steder i byen', sub: 'Hvor du skal hen',
    tip: 'Mange steder i Italien er små og har én slags varer: brød i il panificio, medicin i la farmacia og frimærker i la tabaccheria.',
    words: `la piazza|pladsen|Pladsen er stor.|La ___ è grande.|piazza
la strada|gaden|Gaden er lang.|La ___ è lunga.|strada|Foran et navn siger man via: via Roma.
il mare|havet|Havet er smukt.|Il ___ è bello.|mare
la spiaggia|stranden|Hvor er stranden?|Dov’è la ___?|spiaggia
il ristorante|restauranten|Restauranten er åben.|Il ___ è aperto.|ristorante
il supermercato|supermarkedet|Supermarkedet er lukket.|Il ___ è chiuso.|supermercato
la farmacia|apoteket|Hvor er apoteket?|Dov’è la ___?|farmacia|Trykket ligger på i: farmacìa. Accenten skrives ikke.
l’albergo|hotellet|Hotellet er smukt.|L’___ è bello.|albergo / hotel
la casa|huset, hjemmet|Jeg er hjemme.|Sono a ___.|casa|A casa er «hjemme», uden artikel.
l’autobus|bussen|Hvor er bussen?|Dov’è l’___?|autobus
aperto|åben|Museet er åbent.|Il museo è ___.|aperto
chiuso|lukket|Baren er lukket.|Il bar è ___.|chiuso
la stazione|stationen|Toget er på stationen.|Il treno è in ___.|stazione
la chiesa|kirken|Kirken er gammel.|La ___ è vecchia.|chiesa / cattedrale
il mercato|markedet|Markedet er på pladsen.|Il ___ è in piazza.|mercato
il museo|museet|Museet er åbent i dag.|Il ___ è aperto oggi.|museo
il bar|baren, caféen|Jeg drikker kaffe i baren.|Bevo un caffè al ___.|bar|Ens i flertal: due bar.
il negozio|butikken|Butikken er lukket.|Il ___ è chiuso.|negozio
l’ospedale|hospitalet|Hospitalet er langt væk.|L’___ è lontano.|ospedale
la banca|banken|Banken er åben.|La ___ è aperta.|banca
la posta|posthuset|Posthuset er i centrum.|La ___ è in centro.|posta
l’aeroporto|lufthavnen|Jeg er i lufthavnen.|Sono all’___.|aeroporto
il centro|centrum|Hotellet er i centrum.|L’albergo è in ___.|centro
il treno|toget|Toget er i Palermo.|Il ___ è a Palermo.|treno
il taxi|taxaen|Vi tager en taxa.|Prendiamo un ___.|taxi / tassì
il biglietto|billetten|En billet til Catania, tak.|Un ___ per Catania, per favore.|biglietto
il bagno|badeværelset, toilettet|Undskyld, hvor er toilettet?|Scusi, dov’è il ___?|bagno / gabinetto
la camera|værelset|Værelset er stort.|La ___ è grande.|camera / stanza
a destra|til højre|Baren er til højre.|Il bar è ___.|a destra / sulla destra
a sinistra|til venstre|Stationen er til venstre.|La stazione è ___.|a sinistra / sulla sinistra`,
  },
  {
    id: 'foerste-verber', title: 'De første verber', sub: 'Det, du gør hver dag',
    tip: 'Endelsen viser, hvem der gør det: -o er «jeg», og -i er «du». Derfor siger man sjældent io og tu.',
    words: `parlare|tale|Jeg taler lidt italiensk.|___ un po’ d’italiano.|parlo
abitare|bo|Jeg bor i Danmark.|___ in Danimarca.|abito / vivo
mangiare|spise|Jeg spiser en pizza.|___ una pizza.|mangio
bere|drikke|Jeg drikker en kaffe.|___ un caffè.|bevo / prendo|Uregelmæssigt: bevo, bevi, beve.
lavorare|arbejde|Jeg arbejder i dag.|___ oggi.|lavoro
capire|forstå|Jeg forstår ikke.|Non ___.|capisco|Capire får -isc-: capisco.
andare|gå, tage hen|Jeg tager hjem.|___ a casa.|vado / torno|Uregelmæssigt: vado, vai, va.
volere|ville have|Jeg vil gerne have en is.|___ un gelato.|vorrei|Vorrei er den høflige form. Voglio lyder mere som et krav.
comprare|købe|Jeg køber brød.|___ il pane.|compro
vedere|se|Jeg ser havet.|___ il mare.|vedo
studiare|læse, studere|Jeg læser italiensk.|___ italiano.|studio
dormire|sove|Jeg sover godt.|___ bene.|dormo
fare|lave, gøre|Jeg laver pasta.|___ la pasta.|faccio / preparo / cucino|Uregelmæssigt: faccio, fai, fa.
leggere|læse|Jeg læser en bog.|___ un libro.|leggo
scrivere|skrive|Jeg skriver et brev.|___ una lettera.|scrivo
ascoltare|lytte til|Jeg hører musik.|___ la musica.|ascolto|Ingen præposition: ascolto la musica.
guardare|se på|Jeg ser fjernsyn.|___ la televisione.|guardo
aspettare|vente på|Jeg venter på bussen.|___ l’autobus.|aspetto|Ingen præposition: aspetto l’autobus.
cercare|lede efter|Jeg leder efter stationen.|___ la stazione.|cerco|Ingen præposition: cerco la stazione.
prendere|tage|Jeg tager toget.|___ il treno.|prendo
pagare|betale|Jeg betaler regningen.|___ il conto.|pago
aprire|åbne|Jeg åbner vinduet.|___ la finestra.|apro
chiudere|lukke|Jeg lukker døren.|___ la porta.|chiudo
arrivare|ankomme, komme|Jeg ankommer i morgen.|___ domani.|arrivo
partire|rejse, tage af sted|Jeg rejser på lørdag.|___ sabato.|parto
venire|komme|Jeg kommer fra Danmark.|___ dalla Danimarca.|vengo|Uregelmæssigt: vengo, vieni, viene.
sapere|vide|Jeg ved det ikke.|Non lo ___.|so|Uregelmæssigt: so, sai, sa.
potere|kunne, måtte|Må jeg komme ind?|___ entrare?|posso
dovere|skulle, være nødt til|Jeg skal gå nu.|Adesso ___ andare.|devo|Uregelmæssigt: devo, devi, deve.
chiamarsi|hedde|Jeg hedder Ida.|___ Ida.|mi chiamo
cantare|synge|Jeg synger i bilen.|___ in macchina.|canto
camminare|gå (til fods)|Jeg går meget.|___ molto.|cammino`,
  },
  {
    id: 'hvordan-er-det', title: 'Hvordan er det?', sub: 'God, dårlig, varm og kold',
    tip: 'Buono bruges om smag og om mennesker. Bello er om det, man ser eller oplever. Bene er «godt» om, hvordan noget går.',
    words: `buono|god|Isen er god.|Il gelato è ___.|buono|Il gelato er hankøn: buono.
bello|smuk, dejlig|Det er en smuk by.|È una ___ città.|bella|Città er hunkøn: bella.
bene|godt|Jeg har det godt.|Sto ___.|bene|Man siger sto bene, ikke sono bene.
male|dårligt|Jeg har det dårligt.|Sto ___.|male
caldo|varm|Kaffen er varm.|Il caffè è ___.|caldo|Det ligner «kold», men betyder varm.
freddo|kold|Vandet er koldt.|L’acqua è ___.|fredda|L’acqua er hunkøn: fredda.
nuovo|ny|Telefonen er ny.|Il telefono è ___.|nuovo
vecchio|gammel|Bilen er gammel.|La macchina è ___.|vecchia
facile|let|Det er let!|È ___!|facile
difficile|svær|Det er svært.|È ___.|difficile
stanco|træt|Marco er træt.|Marco è ___.|stanco|En kvinde er stanca.
contento|glad|Giulia er glad.|Giulia è ___.|contenta / felice
alto|høj|Huset er højt.|La casa è ___.|alta|La casa er hunkøn: alta.
basso|lav|Bordet er lavt.|Il tavolo è ___.|basso
lungo|lang|Gaden er lang.|La strada è ___.|lunga
corto|kort|Filmen er kort.|Il film è ___.|corto / breve
giovane|ung|Min lærer er ung.|Il mio insegnante è ___.|giovane
brutto|grim, dårlig|I dag er vejret dårligt.|Oggi il tempo è ___.|brutto / cattivo
cattivo|dårlig, ond|Denne kaffe smager dårligt.|Questo caffè è ___.|cattivo
pieno|fuld|Glasset er fuldt.|Il bicchiere è ___.|pieno
vuoto|tom|Flasken er tom.|La bottiglia è ___.|vuota
veloce|hurtig|Toget er hurtigt.|Il treno è ___.|veloce / rapido
lento|langsom|Bussen er langsom.|L’autobus è ___.|lento
caro|dyr|Hotellet er dyrt.|L’albergo è ___.|caro / costoso|Caro betyder også «kær».
libero|fri, ledig|Er bordet ledigt?|È ___ il tavolo?|libero
occupato|optaget|Toilettet er optaget.|Il bagno è ___.|occupato
pulito|ren|Værelset er rent.|La camera è ___.|pulita
sporco|beskidt|Glasset er beskidt.|Il bicchiere è ___.|sporco
simpatico|flink, rar|Nino er flink.|Nino è ___.|simpatico / gentile
malato|syg|Barnet er sygt.|Il bambino è ___.|malato
forte|stærk|Kaffen er stærk.|Il caffè è ___.|forte
giusto|rigtig|Svaret er rigtigt.|La risposta è ___.|giusta / corretta
sbagliato|forkert|Nummeret er forkert.|Il numero è ___.|sbagliato`,
  },
])

export const WORDS_A1B = themes('A1', [
  {
    id: 'kroppen', title: 'Kroppen', sub: 'Fra hoved til fod',
    tip: 'Flere kropsdele har en særlig flertalsform: il braccio bliver le braccia, il dito bliver le dita, og la mano bliver le mani.',
    words: `la testa|hovedet|Jeg har ondt i hovedet.|Ho mal di ___.|testa
l’occhio|øjet|Hun har grønne øjne.|Ha gli ___ verdi.|occhi|Flertal: gli occhi.
la bocca|munden|Luk munden op!|Apra la ___!|bocca
il naso|næsen|Jeg har en rød næse.|Ho il ___ rosso.|naso
i capelli|håret|Giulia har langt hår.|Giulia ha i ___ lunghi.|capelli|Hår er flertal på italiensk.
la mano|hånden|Giv mig hånden!|Dammi la ___!|mano|Ender på -o, men er hunkøn: la mano, le mani.
il braccio|armen|Jeg har ondt i armen.|Mi fa male il ___.|braccio|Flertal: le braccia.
la gamba|benet|Mine ben gør ondt.|Mi fanno male le ___.|gambe
il piede|foden|Vi går til fods.|Andiamo a ___.|piedi|A piedi, «til fods», er flertal.
la schiena|ryggen|Jeg har ondt i ryggen.|Ho mal di ___.|schiena
il dente|tanden|Jeg børster tænder.|Mi lavo i ___.|denti|Italiensk siger «jeg vasker mig tænderne».
il cuore|hjertet|Palermo er i mit hjerte.|Palermo è nel mio ___.|cuore
il viso|ansigtet|Jeg vasker ansigtet.|Mi lavo il ___.|viso / faccia
l’orecchio|øret|Jeg har ondt i øret.|Mi fa male l’___.|orecchio|Flertal: le orecchie.
il collo|halsen (udenpå)|Giraffen har en lang hals.|La giraffa ha il ___ lungo.|collo|Halsen indeni er la gola.
la gola|halsen (indeni)|Jeg har ondt i halsen.|Ho mal di ___.|gola
la spalla|skulderen|Han har tasken på skulderen.|Ha la borsa sulla ___.|spalla
il gomito|albuen|Jeg har slået albuen.|Ho battuto il ___.|gomito
il dito|fingeren|Ringen er på fingeren.|L’anello è al ___.|dito|Flertal: le dita.
la pancia|maven|Babyen har ondt i maven.|Il bambino ha mal di ___.|pancia / stomaco
lo stomaco|mavesækken|Min mave er i uorden.|Ho lo ___ sottosopra.|stomaco
il petto|brystet|Han har ondt i brystet.|Ha un dolore al ___.|petto
il ginocchio|knæet|Knæet gør ondt.|Mi fa male il ___.|ginocchio|Flertal: le ginocchia.
la pelle|huden|Solen er farlig for huden.|Il sole è pericoloso per la ___.|pelle
la barba|skægget|Min onkel har skæg.|Mio zio ha la ___.|barba
la lingua|tungen|Jeg har brændt tungen.|Mi sono bruciato la ___.|lingua|Lingua er også «sprog».
il sangue|blodet|Der er blod på skjorten.|C’è del ___ sulla camicia.|sangue`,
  },
  {
    id: 'vejret', title: 'Vejret og årstiderne', sub: 'Sol, regn og vind',
    tip: 'Om vejret bruger man fare: fa caldo, fa freddo, fa bel tempo. Sol og vind siges med c’è: c’è il sole, c’è vento.',
    words: `il sole|solen|Solen skinner i dag.|Oggi c’è il ___.|sole
la pioggia|regnen|Jeg kan ikke lide regnen.|Non mi piace la ___.|pioggia
piovere|regne|Det regner.|___.|piove
il vento|vinden|Det blæser.|C’è ___.|vento
la neve|sneen|Der er sne på Etna.|C’è la ___ sull’Etna.|neve
la nuvola|skyen|Der er mange skyer.|Ci sono molte ___.|nuvole
il caldo|varmen|Det er varmt i august.|Ad agosto fa ___.|caldo
la primavera|foråret|Om foråret er der blomster.|In ___ ci sono i fiori.|primavera
l’estate|sommeren|Om sommeren går vi til stranden.|In ___ andiamo al mare.|estate|Man siger også d’estate.
l’autunno|efteråret|Om efteråret regner det.|In ___ piove.|autunno
l’inverno|vinteren|Om vinteren er der færre turister.|In ___ ci sono meno turisti.|inverno|Man siger også d’inverno.
la temperatura|temperaturen|Temperaturen er tyve grader.|La ___ è di venti gradi.|temperatura
la nebbia|tågen|Man ser intet på grund af tågen.|Non si vede niente per la ___.|nebbia
il temporale|tordenvejret|Der kommer tordenvejr.|Arriva un ___.|temporale
il fulmine|lynet|Hunden er bange for lyn.|Il cane ha paura dei ___.|fulmini
nevicare|sne|Det sner i Alperne.|___ sulle Alpi.|nevica
sereno|klar, skyfri|Himlen er klar.|Il cielo è ___.|sereno
nuvoloso|skyet|I dag er det skyet.|Oggi è ___.|nuvoloso
umido|fugtig|Om sommeren er luften fugtig.|In estate l’aria è ___.|umida
il cielo|himlen|Himlen er blå.|Il ___ è azzurro.|cielo
il grado|graden|Det er tredive grader.|Ci sono trenta ___.|gradi
l’aria|luften|Luften er frisk.|L’___ è fresca.|aria
la luna|månen|I aften er der fuldmåne.|Stasera c’è la ___ piena.|luna
la stella|stjernen|Vi ser på stjernerne.|Guardiamo le ___.|stelle
fresco|kølig|Om aftenen er det køligt.|La sera fa ___.|fresco`,
  },
  {
    id: 'hyppighed', title: 'Hvor tit?', sub: 'Altid, nogle gange og aldrig',
    tip: 'Sempre, spesso og mai står lige efter verbet: vado spesso al mare. Mai kræver non foran verbet: non vado mai.',
    words: `sempre|altid|Jeg drikker altid kaffe om morgenen.|La mattina bevo ___ il caffè.|sempre
spesso|ofte|Vi går ofte i byen.|Usciamo ___.|spesso
qualche volta|nogle gange|Nogle gange laver jeg mad.|___ volta cucino io.|qualche|Qualche står altid med ental.
di solito|normalt|Normalt spiser vi klokken otte.|Di ___ mangiamo alle otto.|solito
mai|aldrig|Han kommer aldrig.|Non viene ___.|mai
quasi|næsten|Jeg kommer næsten altid til fods.|Vengo ___ sempre a piedi.|quasi
ogni giorno|hver dag|Jeg læser italiensk hver dag.|Studio italiano ___ giorno.|ogni|Ogni står altid med ental.
una volta|en gang|En gang om ugen svømmer jeg.|Una ___ alla settimana nuoto.|volta
prima|før, først|Først spiser vi, så går vi.|___ mangiamo, poi usciamo.|prima
poi|så, bagefter|Og hvad gør du så?|E ___ cosa fai?|poi / dopo
già|allerede|Er du her allerede?|Sei ___ qui?|già|Accenten skal med.
ancora|stadig, endnu|Jeg er stadig træt.|Sono ___ stanco.|ancora|En kvinde siger sono ancora stanca.
raramente|sjældent|Vi spiser sjældent ude.|Mangiamo ___ fuori.|raramente / di rado
a volte|somme tider|Somme tider går jeg til fods på arbejde.|___ vado al lavoro a piedi.|a volte / qualche volta / ogni tanto
subito|straks|Jeg kommer straks!|Arrivo ___!|subito
di nuovo|igen|Det regner igen.|Piove ___.|di nuovo / ancora
tra poco|om lidt|Vi spiser om lidt.|Mangiamo ___.|tra poco / fra poco
fa|for … siden|Jeg kom for to år siden.|Sono arrivata due anni ___.|fa|Fa står efter tiden: due anni fa.
scorso|sidste, forrige|Sidste år besøgte jeg Rom.|L’anno ___ ho visitato Roma.|scorso
la prossima settimana|næste uge|Jeg rejser i næste uge.|Parto la settimana ___.|prossima
durante|under, i løbet af|Jeg sover under filmen.|Dormo ___ il film.|durante
finalmente|endelig|Endelig er der sol!|___ c’è il sole!|finalmente
tutti i giorni|hver dag|Jeg taler italiensk hver dag.|Parlo italiano ___.|tutti i giorni / ogni giorno
fino a|indtil|Museet er åbent til klokken seks.|Il museo è aperto ___ alle sei.|fino`,
  },
  {
    id: 'mad-ude', title: 'På restaurant', sub: 'Fra menukort til regning',
    tip: 'Et fuldt italiensk måltid har antipasto, primo (pasta eller ris), secondo (kød eller fisk) med contorno og til sidst dolce. Du må gerne nøjes med én ret.',
    words: `il menù|menukortet|Kan jeg få menukortet?|Posso avere il ___?|menù / menu
l’antipasto|forretten|Vi tager en forret til to.|Prendiamo un ___ per due.|antipasto
il primo|første ret (pasta, ris)|Som første ret tager jeg pasta.|Come ___ prendo la pasta.|primo
il secondo|hovedretten|Som hovedret vil jeg gerne have fisk.|Come ___ vorrei il pesce.|secondo
il contorno|tilbehøret|Hvad er der af tilbehør?|Che cosa c’è di ___?|contorno
il dolce|desserten|Vil du have dessert?|Vuoi il ___?|dolce
il bicchiere|glasset|Et glas vin, tak.|Un ___ di vino, per favore.|bicchiere
la forchetta|gaflen|Jeg mangler en gaffel.|Mi manca la ___.|forchetta
il coltello|kniven|Kan jeg få en kniv?|Posso avere un ___?|coltello
il cucchiaio|skeen|En ske til isen, tak.|Un ___ per il gelato, per favore.|cucchiaio / cucchiaino|Cucchiaino er en teske.
prenotare|bestille (bord)|Jeg vil gerne bestille et bord.|Vorrei ___ un tavolo.|prenotare|Man «reserverer» bordet, men ordinare er at bestille mad.
la mancia|drikkepengene|Jeg lader drikkepengene ligge.|Lascio la ___.|mancia|Drikkepenge er frivillige i Italien.
ordinare|bestille|Vi vil gerne bestille.|Vorremmo ___.|ordinare
l’acqua frizzante|vandet med brus|En flaske vand med brus.|Una bottiglia di acqua ___.|frizzante / gassata / gasata|Uden brus: naturale.
i frutti di mare|skaldyrene|Spaghetti med skaldyr.|Spaghetti ai ___.|frutti di mare
il gambero|rejen|Jeg kan lide rejer.|Mi piacciono i ___.|gamberi
il tonno|tunen|Tunen er fra Sicilien.|Il ___ è siciliano.|tonno
la bistecca|bøffen|En bøf med salat.|Una ___ con l’insalata.|bistecca
la zuppa|suppen|Suppen er varm.|La ___ è calda.|zuppa / minestra
fritto|stegt i olie|Blandet stegt fisk.|___ misto di pesce.|fritto|Il fritto misto er en blanding af friturestegt fisk og skaldyr.
alla griglia|grillet|Grillet fisk til mig.|Per me pesce ___.|alla griglia / alla brace
vegetariano|vegetarisk|Er denne ret vegetarisk?|È ___ questo piatto?|vegetariano
allergico|allergisk|Min søn er allergisk over for valnødder.|Mio figlio è ___ alle noci.|allergico|Le noci er kun valnødder. Nødder i almindelighed er la frutta a guscio. Tåler man ikke nødder, er det dét, man skal sige.
la prenotazione|reservationen|Jeg har en reservation klokken otte.|Ho una ___ per le otto.|prenotazione
il coperto|kuvertprisen|Kuvertprisen er to euro.|Il ___ costa due euro.|coperto|Mange steder betaler man for brød og dækning per person.
all’aperto|udendørs|Et bord udendørs, tak.|Un tavolo ___, per favore.|all'aperto / fuori
buonissimo|rigtig god|Maden er rigtig god!|Il cibo è ___!|buonissimo / ottimo / squisito`,
  },
  {
    id: 'udseende', title: 'Hvordan ser de ud?', sub: 'Hår, øjne og væremåde',
    tip: 'Hår er flertal på italiensk: ha i capelli biondi. Man siger «har» om hår og øjne (ha gli occhi verdi) og «er» om højde og væremåde (è alta, è simpatica).',
    words: `biondo|blond|Sofia har blondt hår.|Sofia ha i capelli ___.|biondi|Capelli er hankøn flertal.
castano|brunhåret|Luca har brunt hår.|Luca ha i capelli ___.|castani|Om hår siger man castano, ikke marrone.
riccio|krøllet|Min datter har krøllet hår.|Mia figlia ha i capelli ___.|ricci
liscio|glat|Jeg har glat hår.|Ho i capelli ___.|lisci
calvo|skaldet|Min bedstefar er skaldet.|Mio nonno è ___.|calvo / pelato
magro|tynd|Hunden er meget tynd.|Il cane è molto ___.|magro
grasso|tyk|Katten er lidt tyk.|Il gatto è un po’ ___.|grasso
robusto|kraftig|Hans far er en kraftig mand.|Suo padre è un uomo ___.|robusto
carino|sød, køn|Barnet er sødt!|Il bambino è ___!|carino / dolce
gentile|venlig|Mine naboer er venlige.|I miei vicini sono ___.|gentili
allegro|munter|Nora er altid munter.|Nora è sempre ___.|allegra
serio|alvorlig|Læreren er alvorlig i dag.|Il professore è ___ oggi.|serio
divertente|sjov|Paolo er meget sjov.|Paolo è molto ___.|divertente / spiritoso
intelligente|klog|De er kloge børn.|Sono bambini ___.|intelligenti
antipatico|usympatisk|Naboen er usympatisk.|Il vicino è ___.|antipatico
pigro|doven|Min kat er doven.|Il mio gatto è ___.|pigro
tranquillo|rolig|Carlo er en rolig dreng.|Carlo è un ragazzo ___.|tranquillo / calmo
assomigliare|ligne|Anna ligner sin mor.|Anna ___ a sua madre.|assomiglia / somiglia`,
  },
  {
    id: 'dyr-natur', title: 'Dyr og natur', sub: 'Fra gården til vulkanen',
    tip: 'På Sicilien er vulkanen Etna så vigtig, at folk bare kalder den a muntagna, «bjerget». Om naturen siger man in montagna, in campagna og al mare.',
    words: `il cavallo|hesten|Hesten løber.|Il ___ corre.|cavallo
la mucca|koen|Koen giver mælk.|La ___ dà il latte.|mucca / vacca
il maiale|grisen|Grisen er i stalden.|Il ___ è nella stalla.|maiale / porco
la pecora|fåret|Ost lavet af fåremælk.|Formaggio di ___.|pecora|Deraf pecorino, osten.
la gallina|hønen|Hønen lægger æg.|La ___ fa le uova.|gallina
l’uccello|fuglen|En fugl synger i træet.|Un ___ canta sull’albero.|uccello
il coniglio|kaninen|Kaninen spiser en gulerod.|Il ___ mangia una carota.|coniglio
il topo|musen|Katten ser en mus.|Il gatto vede un ___.|topo
la zanzara|myggen|Der er mange myg i aften.|Stasera ci sono molte ___.|zanzare
l’albero|træet|Et gammelt træ.|Un vecchio ___.|albero
il fiore|blomsten|En blomst til dig.|Un ___ per te.|fiore
l’erba|græsset|Vi sidder i græsset.|Siamo seduti sull’___.|erba
la montagna|bjerget|Om vinteren tager vi op i bjergene.|In inverno andiamo in ___.|montagna
la collina|bakken|Landsbyen er på en bakke.|Il paese è su una ___.|collina
il fiume|floden|Floden er lang.|Il ___ è lungo.|fiume
il lago|søen|Gardasøen er stor.|Il ___ di Garda è grande.|lago
la campagna|landet|Mine bedsteforældre bor på landet.|I miei nonni vivono in ___.|campagna
il vulcano|vulkanen|Etna er en vulkan.|L’Etna è un ___.|vulcano
la sabbia|sandet|Sandet er varmt.|La ___ è calda.|sabbia
l’onda|bølgen|I dag er bølgerne høje.|Oggi le ___ sono alte.|onde`,
  },
  {
    id: 'hverdagsverber', title: 'Flere verber til hver dag', sub: 'Spørge, svare, finde og glemme',
    tip: 'Læg mærke til præpositionen: aiutare og chiamare har ingen, men telefonare, chiedere og rispondere har a. Verberne står her i forskellige personer, så se på den danske sætning.',
    words: `aiutare|hjælpe|Jeg hjælper min bror.|___ mio fratello.|aiuto
chiedere|spørge om, bede om|Hun beder om regningen.|___ il conto.|chiede
rispondere|svare|Du svarer aldrig!|Non ___ mai!|rispondi
trovare|finde|Jeg finder ikke nøglerne.|Non ___ le chiavi.|trovo
perdere|miste, tabe|Han mister altid sin telefon.|___ sempre il telefono.|perde
pensare|tænke|Hvad tænker du?|Che cosa ___?|pensi
mettere|lægge, sætte|Vi sætter flaskerne i køleskabet.|___ le bottiglie in frigo.|mettiamo
portare|bære, tage med|Jeg tager vin med.|___ il vino.|porto
mandare|sende|Jeg sender dig adressen.|Ti ___ l’indirizzo.|mando / invio
telefonare|ringe|Jeg ringer til Anna i aften.|Stasera ___ ad Anna.|telefono|Telefonare tager a. Chiamare har ingen præposition: chiamo Anna.
ricordare|huske|Husker du hans navn?|___ il suo nome?|ricordi
dimenticare|glemme|Jeg glemmer altid paraplyen.|___ sempre l’ombrello.|dimentico
usare|bruge|Bruger I internettet meget?|___ molto internet?|usate
vendere|sælge|De sælger fisk.|___ il pesce.|vendono
cambiare|skifte, veksle|Vi skifter tog i Messina.|___ treno a Messina.|cambiamo
entrare|gå ind|De går ind i kirken.|___ in chiesa.|entrano
restare|blive|Bliver du her?|___ qui?|resti / rimani
sperare|håbe|Jeg håber at komme tilbage.|___ di tornare.|spero|Sperare di + grundform, når det er den samme person.
credere|tro|Jeg tror på dig.|Ti ___.|credo
fumare|ryge|Her ryger man ikke.|Qui non si ___.|fuma`,
  },
  {
    id: 'oplysninger', title: 'Navn, adresse og fødselsdag', sub: 'Når du skal udfylde en blanket',
    tip: 'Il cognome er efternavnet og skal tit stå først. Datoer skrives dag, måned, år som på dansk. CAP er postnummeret og siges som ét ord: «kap».',
    words: `il nome|fornavnet, navnet|Skriv navnet her, tak.|Scriva qui il ___, per favore.|nome
il cognome|efternavnet|Hvad er Deres efternavn?|Qual è il Suo ___?|cognome
l’indirizzo|adressen|Min adresse er via Roma 10.|Il mio ___ è via Roma 10.|indirizzo
l’età|alderen|Skriv Deres alder.|Scriva la Sua ___.|età
la data di nascita|fødselsdatoen|Hvad er Deres fødselsdato?|Qual è la Sua data di ___?|nascita
il compleanno|fødselsdagen|I dag er det min fødselsdag.|Oggi è il mio ___.|compleanno
la nazionalità|nationaliteten|Nationalitet: dansk.|___: danese.|nazionalità / cittadinanza
sposato|gift|Carlo er gift.|Carlo è ___.|sposato|Om en kvinde: sposata.
divorziato|skilt|Mine forældre er skilt.|I miei genitori sono ___.|divorziati / separati
la professione|erhvervet|Erhverv: lærer.|___: insegnante.|professione / lavoro
la carta d’identità|identitetskortet|Jeg har mit identitetskort med.|Ho con me la carta d’___.|identità
il passaporto|passet|Her er mit pas.|Ecco il mio ___.|passaporto
il documento|legitimationen, papiret|Har De legitimation?|Ha un ___?|documento
il modulo|blanketten|Blanketten er på italiensk.|Il ___ è in italiano.|modulo
compilare|udfylde|Jeg udfylder blanketten.|___ il modulo.|compilo
la firma|underskriften|Der mangler en underskrift.|Manca la ___.|firma
il numero di telefono|telefonnummeret|Hvad er dit telefonnummer?|Qual è il tuo ___ di telefono?|numero
la posta elettronica|e-mailen|Jeg sender Dem en e-mail.|Le mando una ___.|mail / e-mail / email|I daglig tale siger alle una mail.`,
  },
])

export const WORDS_A2B = themes('A2', [
  {
    id: 'foelelser', title: 'Følelser', sub: 'Glad, bange og sur',
    tip: 'Mange følelser siges med avere: ho paura, ho voglia. Andre med essere: sono triste. Bliver man det, bruges tit et refleksivt verbum: mi arrabbio.',
    words: `felice|lykkelig|Jeg er lykkelig for at være her.|Sono ___ di essere qui.|felice / contento / contenta
triste|trist|Det er en trist historie.|È una storia ___.|triste
arrabbiarsi|blive sur|Bliv ikke sur!|Non ti ___!|arrabbiare
avere paura|være bange|Jeg er bange for at flyve.|Ho ___ di volare.|paura|Avere paura di + det, man er bange for.
preoccupato|bekymret|Min mor er bekymret.|Mia madre è ___.|preoccupata
sorpreso|overrasket|Luca er overrasket.|Luca è ___.|sorpreso
annoiarsi|kede sig|Jeg keder mig.|Mi ___.|annoio
avere voglia|have lyst|Jeg har lyst til en is.|Ho ___ di un gelato.|voglia|Avere voglia di + ting eller verbum.
sentirsi|føle sig|Hvordan føler du dig?|Come ti ___?|senti
ridere|grine|Du får mig til at grine.|Mi fai ___.|ridere
piangere|græde|Barnet græder.|Il bambino ___.|piange
innamorarsi|blive forelsket|Jeg er blevet forelsket i Palermo.|Mi sono ___ di Palermo.|innamorato / innamorata|Innamorarsi di, hvor dansk siger «i».
la tristezza|tristheden|Musikken er fuld af tristhed.|La musica è piena di ___.|tristezza
l’amore|kærligheden|Det er en sang om kærlighed.|È una canzone d’___.|amore
amare|elske|Jeg elsker denne by.|___ questa città.|amo|Til sin kæreste siger man ti amo. Til familie og venner siger man ti voglio bene.
odiare|hade|Han hader at vente.|___ aspettare.|odia|Efter odiare står grundformen uden præposition.
la noia|kedsomheden|Sikke en kedsomhed!|Che ___!|noia
noioso|kedelig|Filmen var kedelig.|Il film era ___.|noioso
emozionato|spændt, bevæget|Hun er spændt på rejsen.|È ___ per il viaggio.|emozionata
orgoglioso|stolt|Vi er stolte af dig.|Siamo ___ di te.|orgogliosi / orgogliose / fieri / fiere
deluso|skuffet|De var skuffede over hotellet.|Erano ___ dall’albergo.|delusi / deluse
solo|alene, ensom|Hun føler sig alene.|Si sente ___.|sola
tranquillo|rolig|Tag det roligt, det er ikke noget! (til en mand)|Stai ___, non è niente!|tranquillo
la sorpresa|overraskelsen|Jeg har en overraskelse til dig.|Ho una ___ per te.|sorpresa
mancare|mangle, blive savnet|Jeg savner dig.|Mi ___.|manchi|Ordret «du mangler mig»: den, man savner, er subjekt.
vergognarsi|skamme sig|Jeg skammer mig lidt.|Mi ___ un po’.|vergogno`,
  },
  {
    id: 'skole-sprog', title: 'At lære sprog', sub: 'Ord til timen',
    tip: 'Imparare er at lære noget, og insegnare er at lære fra sig. Dansk bruger «lære» om begge dele.',
    words: `imparare|lære|Jeg vil lære italiensk.|Voglio ___ l’italiano.|imparare
insegnare|undervise|Hun underviser i matematik.|___ matematica.|insegna
la parola|ordet|Jeg kender ikke det ord.|Non conosco questa ___.|parola
la frase|sætningen|Skriv en sætning.|Scrivi una ___.|frase
l’errore|fejlen|Der er en fejl.|C’è un ___.|errore / sbaglio
significare|betyde|Hvad betyder det?|Che cosa ___?|significa|Man siger også che cosa vuol dire?
tradurre|oversætte|Kan du oversætte det?|Puoi ___?|tradurre / tradurlo
ripetere|gentage|Kan De gentage det?|Può ___?|ripetere
il compito|opgaven, lektien|Har du lavet lektierne?|Hai fatto i ___?|compiti
l’esame|eksamenen|Jeg har eksamen i juni.|A giugno ho un ___.|esame
dimenticare|glemme|Jeg har glemt bogen.|Ho ___ il libro.|dimenticato / scordato
ricordare|huske|Jeg husker det ikke.|Non mi ___.|ricordo|At huske er tit refleksivt: mi ricordo.
la lezione|timen, lektionen|Timen begynder klokken ni.|La ___ comincia alle nove.|lezione
il corso|kurset|Jeg går på et italienskkursus.|Frequento un ___ d’italiano.|corso
capire|forstå|De forstår alt.|___ tutto.|capiscono|Capire får -isc-: capiscono.
spiegare|forklare|Kan du forklare reglen?|Puoi ___ la regola?|spiegare / spiegarmi
la regola|reglen|Det er en let regel.|È una ___ facile.|regola
la pronuncia|udtalen|Din udtale er god.|La tua ___ è buona.|pronuncia
l’esercizio|øvelsen|Vi laver en øvelse om dagen.|Facciamo un ___ al giorno.|esercizio
il dizionario|ordbogen|Jeg leder efter ordet i ordbogen.|Cerco la parola nel ___.|dizionario / vocabolario
la domanda|spørgsmålet|Må jeg stille et spørgsmål?|Posso fare una ___?|domanda|At stille et spørgsmål er fare una domanda.
la risposta|svaret|Svaret er rigtigt.|La ___ è giusta.|risposta
giusto|rigtig|Er det rigtigt?|È ___?|giusto
sbagliato|forkert|Adressen er forkert.|L’indirizzo è ___.|sbagliato
il voto|karakteren, stemmen|Hun har fået gode karakterer.|Ha preso dei bei ___.|voti|En karakter er un voto. Il carattere er en persons væremåde.
studiare|studere, læse lektier|Hvad studerer du?|Che cosa ___?|studi`,
  },
  {
    id: 'byliv', title: 'Byliv og penge', sub: 'Banken, posten og prisen',
    tip: 'Mange små steder tager kort, men det er rart at have lidt kontanter på markedet og i små barer.',
    words: `i soldi|pengene|Jeg har ikke nok penge.|Non ho abbastanza ___.|soldi|Altid flertal.
i contanti|kontanterne|Jeg betaler kontant.|Pago in ___.|contanti
la carta di credito|kreditkortet|Tager I kreditkort?|Accettate la ___ di credito?|carta
il resto|byttepengene|Behold byttepengene.|Tenga il ___.|resto
spendere|bruge (penge)|Jeg har brugt for meget.|Ho ___ troppo.|speso|Om tid siger man passare: ho passato un’ora.
risparmiare|spare|Jeg sparer op til rejsen.|___ per il viaggio.|risparmio
lo sconto|rabatten|Er der rabat til studerende?|C’è uno ___ per studenti?|sconto
economico|billig|Hotellet er billigt.|L’albergo è ___.|economico
caro|dyr|Den er for dyr.|È troppo ___.|caro / cara
il pacco|pakken|Jeg venter på en pakke.|Aspetto un ___.|pacco
la firma|underskriften|Der mangler en underskrift.|Manca la ___.|firma
la fila|køen|Der er en lang kø.|C’è una lunga ___.|fila / coda|At stå i kø er fare la fila.
il bancomat|hæveautomaten|Er der en hæveautomat i nærheden?|C’è un ___ qui vicino?|bancomat
la moneta|mønten|Jeg mangler en mønt til vognen.|Mi manca una ___ per il carrello.|moneta
la banconota|sedlen|Jeg har kun en seddel på halvtreds.|Ho solo una ___ da cinquanta.|banconota
il conto|regningen, kontoen|Jeg vil gerne åbne en konto.|Vorrei aprire un ___.|conto|Samme ord som regningen på restauranten.
il francobollo|frimærket|To frimærker til Danmark, tak.|Due ___ per la Danimarca, per favore.|francobolli
la busta|kuverten, posen|Har De brug for en pose?|Serve una ___?|busta|Una busta er både en kuvert og en pose i butikken.
la lettera|brevet|Jeg har fået et brev.|Ho ricevuto una ___.|lettera
la cartolina|postkortet|Jeg sender et postkort til min mor.|Mando una ___ a mia madre.|cartolina
il mercatino|loppemarkedet, det lille marked|Om søndagen er der loppemarked.|La domenica c’è il ___.|mercatino
lo scontrino|kassebonen|Behold kassebonen! (til en ven)|Conserva lo ___!|scontrino
il traffico|trafikken|Der er altid meget trafik.|C’è sempre molto ___.|traffico
il marciapiede|fortovet|Der holder en scooter på fortovet.|C’è uno scooter sul ___.|marciapiede
vietato|forbudt|Det er forbudt at parkere her.|Qui è ___ parcheggiare.|vietato
chiuso|lukket|Om mandagen er museet lukket.|Il lunedì il museo è ___.|chiuso`,
  },
])

export const WORDS_B1B = themes('B1', [
  {
    id: 'forhold', title: 'Venner og forhold', sub: 'At lære hinanden at kende',
    tip: 'Ti voglio bene siger man til venner og familie. Ti amo er til den, man er forelsket i.',
    words: `fidarsi|stole på|Jeg stoler på dig.|Mi ___ di te.|fido|Fidarsi di, hvor dansk siger «på».
andare d’accordo|komme godt ud af det|Vi kommer godt ud af det med hinanden.|Andiamo d’___.|accordo
litigare|skændes|De skændtes i går.|Ieri hanno ___.|litigato
conoscere|kende, møde for første gang|Vi mødte hinanden på en fest.|Ci siamo ___ a una festa.|conosciuti / conosciute|I passato prossimo betyder conoscersi «lære hinanden at kende».
frequentare|omgås, gå på|Hvem kommer du sammen med?|Chi ___?|frequenti
il coetaneo|den jævnaldrende|Han har få jævnaldrende venner.|Ha pochi amici ___.|coetanei
sposarsi|blive gift|De bliver gift i juni.|Si ___ a giugno.|sposano
volere bene|holde af|Jeg holder meget af dig.|Ti ___ molto bene.|voglio
la fiducia|tilliden|Jeg har tillid til hende.|Ho ___ in lei.|fiducia
condividere|dele|Vi deler lejlighed.|___ l’appartamento.|condividiamo / dividiamo
perdonare|tilgive|Kan du tilgive mig?|Mi puoi ___?|perdonare
affezionato|knyttet til|Jeg er knyttet til den her by.|Sono ___ a questa città.|affezionato / affezionata / legato / legata
l’amicizia|venskabet|Vores venskab har varet i tyve år.|La nostra ___ dura da vent’anni.|amicizia|Noget, der stadig varer, står i presente med da.
il fidanzato|kæresten, den forlovede|Hendes kæreste hedder Dario.|Il suo ___ si chiama Dario.|fidanzato / ragazzo
lasciarsi|gå fra hinanden|De gik fra hinanden i fjor.|Si sono ___ l’anno scorso.|lasciati
divorziare|blive skilt|Mine forældre er blevet skilt.|I miei genitori hanno ___.|divorziato|Divorziare tager avere.
abbracciare|omfavne|Hun omfavnede sin bror.|Ha ___ suo fratello.|abbracciato
il bacio|kysset|Giv mormor et kys! (til et barn)|Da’ un ___ alla nonna!|bacio
chiedere scusa|sige undskyld|Han har ikke sagt undskyld.|Non ha chiesto ___.|scusa
fare pace|blive gode venner igen|De er blevet gode venner igen.|Hanno fatto ___.|pace
il rispetto|respekten|Uden respekt er der intet venskab.|Senza ___ non c’è amicizia.|rispetto
sincero|oprigtig|Hun er en oprigtig veninde.|È un’amica ___.|sincera
la compagnia|selskabet|Tak for selskabet!|Grazie della ___!|compagnia
trovarsi bene|føle sig godt tilpas|Jeg har det godt sammen med dem.|Mi ___ bene con loro.|trovo`,
  },
  {
    id: 'historie-kultur', title: 'Historie og kultur', sub: 'Når du besøger byen',
    tip: 'Århundreder siges på to måder: il Settecento er 1700-tallet, og det samme er il diciottesimo secolo. Il Duecento er altså 1200-tallet.',
    words: `il secolo|århundredet|Kirken er fra det 12. århundrede.|La chiesa è del dodicesimo ___.|secolo
risalire|gå tilbage til|Bygningen går tilbage til 1600-tallet.|L’edificio ___ al Seicento.|risale
il re|kongen|Kongen boede i paladset.|Il ___ abitava nel palazzo.|re|Ens i flertal: i re.
la guerra|krigen|Paladset blev ødelagt under krigen.|Il palazzo fu distrutto durante la ___.|guerra
il quadro|maleriet|Hvem har malet det maleri?|Chi ha dipinto questo ___?|quadro / dipinto
lo scultore|billedhuggeren|Billedhuggeren var fra Palermo.|Lo ___ era di Palermo.|scultore
la mostra|udstillingen|Udstillingen slutter søndag.|La ___ finisce domenica.|mostra
il patrimonio|kulturarven|Det er en del af UNESCOs kulturarv.|Fa parte del ___ dell’UNESCO.|patrimonio
restaurare|restaurere|De er ved at restaurere facaden.|Stanno ___ la facciata.|restaurando
l’opera|værket, operaen|Det er hans vigtigste værk.|È la sua ___ più importante.|opera
il dominio|herredømmet|Under arabisk herredømme voksede byen.|Sotto il ___ arabo la città crebbe.|dominio
la leggenda|sagnet|Ifølge sagnet sover der en skat her.|Secondo la ___, qui c’è un tesoro.|leggenda
il palazzo|palæet, ejendommen|Palæet tilhørte en fyrste.|Il ___ apparteneva a un principe.|palazzo
il castello|slottet, borgen|Borgen ligger ved havet.|Il ___ è sul mare.|castello
il mosaico|mosaikken|Mosaikkerne er af guld.|I ___ sono d’oro.|mosaici
l’architetto|arkitekten|Arkitekten var fra Palermo.|L’___ era di Palermo.|architetto
dipingere|male (kunst)|Hvem malede dette billede?|Chi ha ___ questo quadro?|dipinto
la statua|statuen|Statuen er af marmor.|La ___ è di marmo.|statua
antico|gammel, antik|Det er et meget gammelt tempel.|È un tempio molto ___.|antico
la scoperta|opdagelsen|Det var en vigtig opdagelse.|È stata una ___ importante.|scoperta
la regina|dronningen|Dronningen boede her.|La ___ abitava qui.|regina
conquistare|erobre|Normannerne erobrede Sicilien.|I Normanni hanno ___ la Sicilia.|conquistato
la tradizione|traditionen|Det er en gammel tradition.|È una vecchia ___.|tradizione
la festa patronale|byens helgenfest|I Palermo er helgenfesten i juli.|A Palermo la festa ___ è a luglio.|patronale|Il Festino for Santa Rosalia er den 14. juli.`,
  },
  {
    id: 'rejseproblemer', title: 'Når noget går galt', sub: 'Forsinkelser, skader og klager',
    tip: 'Ho perso il treno er «jeg nåede ikke toget», og ho perso il passaporto er «jeg har mistet passet». Samme verbum, to danske ord.',
    words: `il ritardo|forsinkelsen|Toget er en time forsinket.|Il treno ha un’ora di ___.|ritardo
lo sciopero|strejken|I morgen er der strejke.|Domani c’è ___.|sciopero
annullare|aflyse|De har aflyst flyet.|Hanno ___ il volo.|annullato / cancellato
il rimborso|refusionen|Jeg beder om at få pengene tilbage.|Chiedo il ___.|rimborso
lamentarsi|klage|Kunderne klager.|I clienti si ___.|lamentano
il guasto|fejlen på en maskine|Der er en fejl på elevatoren.|C’è un ___ all’ascensore.|guasto
smarrito|bortkommet|Kontoret for hittegods.|L’ufficio oggetti ___.|smarriti
l’assicurazione|forsikringen|Har du en rejseforsikring?|Hai un’___ di viaggio?|assicurazione
rubare|stjæle|De har stjålet min pung.|Mi hanno ___ il portafoglio.|rubato
denunciare|anmelde|Jeg vil anmelde et tyveri.|Vorrei ___ un furto.|denunciare
il passaporto|passet|Jeg har mistet mit pas.|Ho perso il ___.|passaporto
rimandare|udskyde|Vi udskyder rejsen.|___ il viaggio.|rimandiamo / rinviamo
il ladro|tyven|Tyven er stukket af.|Il ___ è scappato.|ladro
il portafoglio|pungen|De har stjålet min pung.|Mi hanno rubato il ___.|portafoglio
la denuncia|anmeldelsen|Jeg vil gerne lave en anmeldelse.|Vorrei fare una ___.|denuncia
il consolato|konsulatet|Ring til konsulatet! (til en ven)|Chiama il ___!|consolato
l’oggetto smarrito|den glemte ting|Hvor er hittegodskontoret?|Dov’è l’ufficio oggetti ___?|smarriti
la gomma a terra|punkteringen|Vi er punkteret.|Abbiamo una ___ a terra.|gomma
il carro attrezzi|kranbilen|Vi må ringe efter en kranbil.|Dobbiamo chiamare il carro ___.|attrezzi
l’incidente|ulykken|Der har været en ulykke på motorvejen.|C’è stato un ___ in autostrada.|incidente
perdersi|fare vild|Vi er faret vild.|Ci siamo ___.|persi / perse
bloccato|sidde fast, blokeret|Vi sidder fast i trafikken.|Siamo ___ nel traffico.|bloccati / bloccate
l’emergenza|nødsituationen|I nødstilfælde ring 112.|In caso di ___ chiamate il 112.|emergenza
il reclamo|klagen|Jeg vil gerne indgive en klage.|Vorrei presentare un ___.|reclamo`,
  },
])
