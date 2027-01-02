import { themes } from './types'

export const WORDS_A0C = themes('A0', [
  {
    id: 'flere-tal', title: 'Tal fra 20 til en million', sub: 'Tiere, hundreder og tusinder',
    tip: 'Lær tierne udenad. Resten sætter du sammen i ét ord, det største først: cento + venti + due = centoventidue. Der er ingen «og» som i «toogtyve». Foran uno og otto falder tierens sidste vokal væk: ventuno, ventotto.',
    words: `#numeri:8 ventuno|enogtyve|Min datter er enogtyve år.|Mia figlia ha ___ anni.|ventuno / ventun|Venti mister i’et foran uno: ventuno.
#flere-tal:12 ventidue|toogtyve|Hotellet har toogtyve værelser.|L’albergo ha ___ camere.|ventidue|Først tyve, så to.
#flere-tal:13 ventitré|treogtyve|Min søster er treogtyve år.|Mia sorella ha ___ anni.|ventitré|Tre får accent, når det står sidst i et længere tal.
#flere-tal:14 ventotto|otteogtyve|Februar har otteogtyve dage.|Febbraio ha ___ giorni.|ventotto|Venti mister i’et foran otto.
#flere-tal:8 trenta|tredive|Juni har tredive dage.|Giugno ha ___ giorni.|trenta
#flere-tal:15 quaranta|fyrre|Turen varer fyrre minutter.|Il viaggio dura ___ minuti.|quaranta
#numeri:9 quarantotto|otteogfyrre|Bogen koster otteogfyrre euro.|Il libro costa ___ euro.|quarantotto|Quaranta mister a’et foran otto. Tiere kommer først: fyrre-otte.
#flere-tal:9 cinquanta|halvtreds|Det koster halvtreds cent.|Costa ___ centesimi.|cinquanta
#flere-tal:16 sessanta|tres|En time har tres minutter.|Un’ora ha ___ minuti.|sessanta|Med s i midten, som i sei. Settanta er 70.
#flere-tal:17 settanta|halvfjerds|Min bedstemor er halvfjerds år.|Mia nonna ha ___ anni.|settanta|Med t i midten, som i sette. Sessanta er 60.
#flere-tal:18 ottanta|firs|Jeg vejer firs kilo.|Peso ___ chili.|ottanta|Af otto.
#flere-tal:19 novanta|halvfems|Filmen varer halvfems minutter.|Il film dura ___ minuti.|novanta|Af nove.
#numeri:10 cento|hundrede|Hotellet har hundrede værelser.|L’hotel ha ___ camere.|cento|Der siges ikke «et» foran: bare cento.
#flere-tal:20 centocinque|hundrede og fem|Jeg har værelse hundrede og fem.|Ho la camera ___.|centocinque|Ét ord og intet «og».
#flere-tal:21 duecento|to hundrede|Jeg vil gerne have to hundrede gram ost.|Vorrei ___ grammi di formaggio.|duecento|Cento ændrer sig ikke: duecento, trecento, quattrocento.
#flere-tal:22 cinquecento|fem hundrede|Der er fem hundrede meter til stranden.|La spiaggia è a ___ metri.|cinquecento
#numeri:11 mille|tusind|Huset koster tusind euro om måneden.|La casa costa ___ euro al mese.|mille|Et tusind er mille, men to tusind er duemila.
#flere-tal:23 duemila|to tusind|Byen er to tusind år gammel.|La città ha ___ anni.|duemila|Mille bliver til mila i flertal.
#flere-tal:24 diecimila|ti tusind|Bilen koster ti tusind euro.|La macchina costa ___ euro.|diecimila
#flere-tal:25 centomila|hundrede tusind|Huset koster hundrede tusind euro.|La casa costa ___ euro.|centomila
#flere-tal:26 un milione|en million|Byen har en million indbyggere.|La città ha ___ di abitanti.|un milione|Milione er et navneord, så det får un foran og di efter. To millioner er due milioni.`,
  },
  {
    id: 'maaneder', title: 'Månederne', sub: 'Fra januar til december',
    tip: 'Måneder skrives med lille, som på dansk. «I maj» er a maggio. Datoen siges med almindelige tal: il due maggio. Kun den første er anderledes: il primo maggio.',
    words: `gennaio|januar|I januar er det koldt.|A ___ fa freddo.|gennaio
febbraio|februar|Jeg rejser i februar.|Parto a ___.|febbraio|To b’er.
marzo|marts|Foråret begynder i marts.|La primavera comincia a ___.|marzo
aprile|april|Påsken er i april i år.|Quest’anno Pasqua è ad ___.|aprile|Foran a bliver a til ad: ad aprile.
maggio|maj|Den første maj er fridag.|Il primo ___ è festa.|maggio|To g’er, der lyder som «dj».
giugno|juni|Skolen slutter i juni.|La scuola finisce a ___.|giugno
luglio|juli|I juli er der fest i Palermo.|A ___ c’è una festa a Palermo.|luglio|Festen er for Santa Rosalia.
agosto|august|I august er alle ved havet.|Ad ___ sono tutti al mare.|agosto|Foran a bliver a til ad: ad agosto.
settembre|september|Vandet er varmt i september.|A ___ l’acqua è calda.|settembre
ottobre|oktober|Min fødselsdag er i oktober.|Il mio compleanno è a ___.|ottobre|Foran o er både a og ad i orden.
novembre|november|I november regner det meget.|A ___ piove molto.|novembre
dicembre|december|Julen er i december.|Natale è a ___.|dicembre
la stagione|årstiden|Foråret er en smuk årstid.|La primavera è una bella ___.|stagione
la primavera|foråret|Om foråret er der mange blomster.|In ___ ci sono molti fiori.|primavera|Årstider får in: in primavera.
l’estate|sommeren|Om sommeren er det varmt.|In ___ fa caldo.|estate|Estate er hunkøn: un’estate calda.
l’autunno|efteråret|Om efteråret regner det.|In ___ piove.|autunno
l’inverno|vinteren|Om vinteren er det koldt.|In ___ fa freddo.|inverno|Kun primavera og estate er hunkøn. Autunno og inverno er hankøn.`,
  },
  {
    id: 'ugen-og-uret', title: 'Dagen og klokken', sub: 'Morgen, middag, aften og nat',
    tip: 'Klokken er flertal: sono le tre. Kun klokken et, middag og midnat er ental: è l’una, è mezzogiorno. De 24 timer bruges i køreplaner: alle diciannove.',
    words: `#giorni:9 la mattina|morgenen, formiddagen|Om morgenen drikker jeg kaffe.|La ___ bevo un caffè.|mattina|Italiensk har ét ord for morgen og formiddag.
#ugen-og-uret:4 il pomeriggio|eftermiddagen|Om eftermiddagen er butikken lukket.|Il ___ il negozio è chiuso.|pomeriggio
#giorni:10 la sera|aftenen|Om aftenen ser vi fjernsyn.|La ___ guardiamo la televisione.|sera
#ugen-og-uret:3 la notte|natten|Natten er varm.|La ___ è calda.|notte
#ugen-og-uret:2 il giorno|dagen|Jeg drikker kaffe to gange om dagen.|Bevo il caffè due volte al ___.|giorno
#ugen-og-uret:5 mezzogiorno|klokken tolv om dagen|Vi spiser klokken tolv.|Mangiamo a ___.|mezzogiorno|Ordret «midt-dag».
#ugen-og-uret:6 mezzanotte|midnat|Det er midnat.|È ___.|mezzanotte
#ugen-og-uret:7 l’ora|timen, klokken|Hvad er klokken?|Che ___ è?|ora / ore|Man kan også sige Che ore sono?
#ugen-og-uret:8 il minuto|minuttet|Et minut, tak!|Un ___, per favore!|minuto / attimo / momento
#ugen-og-uret:12 il quarto|kvarteret|Klokken er kvart over tre.|Sono le tre e un ___.|quarto|Kvart i fire er le quattro meno un quarto.
#ugen-og-uret:13 mezzo|halv|Klokken er halv tre.|Sono le due e ___.|mezza / mezzo / trenta|Italiensk siger «to og en halv», hvor dansk siger «halv tre». Regn altid fra timen før.
#giorni:8 adesso|nu|Jeg kan ikke nu.|___ non posso.|adesso / ora|Ora betyder også «nu», men som navneord er l’ora «timen».
#ugen-og-uret:9 presto|tidligt|Jeg står tidligt op.|Mi alzo ___.|presto|A presto! betyder «vi ses snart».
#ugen-og-uret:10 tardi|sent|Det er sent.|È ___.|tardi
#ugen-og-uret:11 il mese|måneden|Jeg bliver her i en måned.|Resto qui un ___.|mese
#ugen-og-uret:14 l’anno|året|Hvert år tager jeg til Italien.|Ogni ___ vado in Italia.|anno|To n’er. Ano med ét n er noget helt andet.`,
  },
  {
    id: 'lande-sprog', title: 'Lande og sprog', sub: 'Hvor du er fra, og hvad du taler',
    tip: 'Lande får in: abito in Italia. Byer får a: abito a Palermo. Sprog og nationalitet skrives med lille: sono danese, parlo danese.',
    words: `la Danimarca|Danmark|Jeg bor i Danmark.|Abito in ___.|Danimarca
l’Italia|Italien|Italien er smukt.|L’___ è bella.|Italia
danese|dansk, dansker|Jeg er dansk.|Sono ___.|danese|Ens for mænd og kvinder.
italiano|italiensk, italiener|Marco er italiener.|Marco è ___.|italiano|Marco er hankøn: italiano. Om en kvinde: italiana.
inglese|engelsk|Taler De engelsk?|Parla ___?|inglese
tedesco|tysk|Jeg taler lidt tysk.|Parlo un po’ di ___.|tedesco
francese|fransk|Min veninde er fransk.|La mia amica è ___.|francese|Ord på -ese er ens for mænd og kvinder.
la Sicilia|Sicilien|Palermo er på Sicilien.|Palermo è in ___.|Sicilia
la lingua|sproget|Italiensk er et smukt sprog.|L’italiano è una bella ___.|lingua|Lingua betyder også «tunge».
il paese|landet, landsbyen|Hvilket land er du fra?|Di che ___ sei?|paese
la città|byen|Palermo er en stor by.|Palermo è una grande ___.|città|Accent på den sidste vokal.
straniero|udlænding, fremmed|Peter er udlænding.|Peter è ___.|straniero|Om en kvinde: straniera.
la Svezia|Sverige|Mine venner bor i Sverige.|I miei amici abitano in ___.|Svezia
la Norvegia|Norge|Der er meget sne i Norge.|In ___ c’è molta neve.|Norvegia
la Germania|Tyskland|Berlin er i Tyskland.|Berlino è in ___.|Germania
la Francia|Frankrig|Paris er i Frankrig.|Parigi è in ___.|Francia
la Spagna|Spanien|Madrid er i Spanien.|Madrid è in ___.|Spagna
l’Inghilterra|England|London er i England.|Londra è in ___.|Inghilterra
gli Stati Uniti|USA|Hun bor i USA.|Abita negli ___.|Stati Uniti / USA|Flertal, derfor negli.
l’Europa|Europa|Danmark er i Europa.|La Danimarca è in ___.|Europa
spagnolo|spansk|Carmen er spansk.|Carmen è ___.|spagnola|Om en mand: spagnolo.
svedese|svensk|Min bil er svensk.|La mia macchina è ___.|svedese|Ord på -ese er ens i hankøn og hunkøn.
americano|amerikansk|Filmen er amerikansk.|Il film è ___.|americano
la capitale|hovedstaden|Rom er Italiens hovedstad.|Roma è la ___ d’Italia.|capitale
l’isola|øen|Sicilien er en ø.|La Sicilia è un’___.|isola`,
  },
  {
    id: 'smaa-ord', title: 'De små ord', sub: 'og, men, med, her, også',
    tip: 'De små ord bliver brugt hele tiden. Kan du dem, kan du sætte to korte sætninger sammen til én god.',
    words: `e|og|En kaffe og en is.|Un caffè ___ un gelato.|e / ed|Uden accent. È med accent betyder «er».
ma|men|Det er lille, men smukt.|È piccolo ___ bello.|ma
o|eller|Kaffe eller te?|Caffè ___ tè?|o / oppure
con|med|En kaffe med mælk.|Un caffè ___ latte.|con / col|Foran en artikel bliver con stående: con il latte.
senza|uden|En te uden sukker.|Un tè ___ zucchero.|senza
anche|også|Jeg vil også gerne have en is.|___ io vorrei un gelato.|anche / anch'|Anche står lige foran det, det handler om.
molto|meget|Det er meget godt.|È ___ buono.|molto / tanto
poco|lidt, kun lidt|Jeg spiser kun lidt.|Mangio ___.|poco|Un po’ er «en smule». Poco er «ikke ret meget».
qui|her|Jeg er her.|Sono ___.|qui / qua
lì|der|Baren er der.|Il bar è ___.|lì / là|Med accent.
dopo|bagefter, efter|Vi spiser bagefter.|Mangiamo ___.|dopo / poi
sempre|altid|Nino er altid glad.|Nino è ___ contento.|sempre|Det står som regel lige efter verbet.
di|af, fra|Jeg er fra Aarhus.|Sono ___ Aarhus.|di|Essere di + by er «at være fra».
a|i, til (om byer)|Jeg bor i Palermo.|Abito ___ Palermo.|a|Byer får a.
in|i (om lande)|Jeg bor i Italien.|Abito ___ Italia.|in|Lande får in.
da|fra, siden|Toget fra Rom.|Il treno ___ Roma.|da
per|for, til|Det er til dig.|È ___ te.|per
perché|hvorfor, fordi|Jeg bliver, fordi det er smukt her.|Resto ___ qui è bello.|perché|Samme ord som «hvorfor».
quando|når, hvornår|Når det regner, bliver jeg hjemme.|___ piove, resto a casa.|quando
tutto|alt|Alt er klar.|___ è pronto.|tutto
niente|ingenting|Jeg ser ingenting.|Non vedo ___.|niente / nulla|Non bliver stående: italiensk siger «jeg ser ikke ingenting».
più|mere|Lidt mere vin?|Un po’ ___ di vino?|più|Med accent.
troppo|for meget, for|Det er for dyrt.|È ___ caro.|troppo
mai|aldrig|Jeg drikker aldrig øl.|Non bevo ___ la birra.|mai|Non foran verbet, mai efter.
ancora|stadig, endnu|Det regner stadig.|Piove ___.|ancora
già|allerede|Det er allerede sent.|È ___ tardi.|già
prima|før, først|Først spiser vi, så går vi ud.|___ mangiamo, poi usciamo.|prima
forse|måske|Måske kommer jeg i morgen.|___ vengo domani.|forse / magari
ecco|her er, værsgo|Her er billetterne!|___ i biglietti!|ecco
sopra|oven på, ovenpå|Katten er oven på bordet.|Il gatto è ___ il tavolo.|sopra / su
sotto|under|Hunden er under bordet.|Il cane è ___ il tavolo.|sotto
davanti|foran|Jeg står foran kirken.|Sono ___ alla chiesa.|davanti|Davanti får a efter sig: davanti alla chiesa.
dietro|bag|Haven er bag huset.|Il giardino è ___ la casa.|dietro
vicino|tæt på|Hotellet er tæt på havet.|L’albergo è ___ al mare.|vicino|Vicino får a efter sig: vicino al mare.
lontano|langt væk|Stationen er langt væk.|La stazione è ___.|lontano / lontana`,
  },
  {
    id: 'arbejde-foerst', title: 'Hvad laver du?', sub: 'De mest almindelige job',
    tip: 'Man kan sige sono insegnante eller faccio l’insegnante. Med sono er der ingen artikel, med faccio er den med.',
    words: `l’insegnante|læreren|Jeg er lærer.|Sono ___.|insegnante|Ens for mænd og kvinder. Der er ingen artikel efter sono.
lo studente|den studerende|Paolo er studerende.|Paolo è ___.|studente|Om en kvinde: studentessa.
il medico|lægen|Jeg skal bruge en læge.|Ho bisogno di un ___.|medico / dottore
l’infermiera|sygeplejersken|Sara er sygeplejerske.|Sara è ___.|infermiera|Om en mand: infermiere.
il cuoco|kokken|Kokken er fra Catania.|Il ___ è di Catania.|cuoco
il cameriere|tjeneren|Tjeneren er meget venlig.|Il ___ è molto gentile.|cameriere|Om en kvinde: cameriera.
l’impiegato|kontoransat|Luca er kontoransat.|Luca è ___.|impiegato|Om en kvinde: impiegata.
il commesso|ekspedienten|Hvor er ekspedienten?|Dov’è il ___?|commesso|Om en kvinde: la commessa.
la pensione|pensionen|Min far er på pension.|Mio padre è in ___.|pensione
il lavoro|arbejdet|Hvad arbejder du med?|Che ___ fai?|lavoro|Ordret «hvilket arbejde laver du?».
l’ufficio|kontoret|Kontoret er i centrum.|L’___ è in centro.|ufficio
la scuola|skolen|Skolen er lukket i dag.|La ___ è chiusa oggi.|scuola
il negoziante|butiksejeren|Butiksejeren åbner klokken ni.|Il ___ apre alle nove.|negoziante
l’autista|chaufføren|Min bror er buschauffør.|Mio fratello è ___ di autobus.|autista|Ord på -ista er ens for mænd og kvinder.
il poliziotto|politibetjenten|Politibetjenten er på pladsen.|Il ___ è in piazza.|poliziotto
l’ingegnere|ingeniøren|Anna er ingeniør.|Anna è ___.|ingegnere / ingegnera
l’avvocato|advokaten|Min onkel er advokat.|Mio zio è ___.|avvocato
l’artista|kunstneren|Giulia er kunstner.|Giulia è ___.|artista
l’operaio|arbejderen|Carlo er arbejder på en fabrik.|Carlo è ___ in una fabbrica.|operaio
il pescatore|fiskeren|Fiskeren sælger fisk.|Il ___ vende il pesce.|pescatore
il collega|kollegaen|Min kollega hedder Marco.|Il mio ___ si chiama Marco.|collega|Om en kvinde: la collega.
la ditta|firmaet|Firmaet er lille.|La ___ è piccola.|ditta / società
la classe|klassen|Der er ti i klassen.|In ___ ci sono dieci persone.|classe
il computer|computeren|Jeg arbejder ved computeren.|Lavoro al ___.|computer`,
  },
  {
    id: 'ordenstal', title: 'Første, anden, tredje', sub: 'Rækkefølge, etager og gange',
    tip: 'De første ti skal læres udenad. Fra elleve og op tager du tallet, fjerner den sidste vokal og sætter -esimo på: undici → undicesimo. Ordet retter sig efter det, det hører til: il primo giorno, la prima volta.',
    words: `#flere-tal:10 primo|første|Min første dag i Palermo.|Il mio ___ giorno a Palermo.|primo|Il giorno er hankøn: primo. I hunkøn: la prima volta.
#flere-tal:11 secondo|anden|Værelset er på anden sal.|La camera è al ___ piano.|secondo|Il piano er hankøn: secondo.
#ordenstal:0 terzo|tredje|Jeg bor på tredje sal.|Abito al ___ piano.|terzo
#ordenstal:1 quarto|fjerde|Det er den fjerde kaffe i dag!|È il ___ caffè di oggi!|quarto|Un quarto er også en fjerdedel og et kvarter.
#ordenstal:2 quinto|femte|Kontoret er på femte sal.|L’ufficio è al ___ piano.|quinto
#ordenstal:3 sesto|sjette|Juni er den sjette måned.|Giugno è il ___ mese.|sesto
#ordenstal:4 settimo|syvende|Søndag er den syvende dag.|La domenica è il ___ giorno.|settimo
#ordenstal:5 ottavo|ottende|August er den ottende måned.|Agosto è l’___ mese.|ottavo
#ordenstal:6 nono|niende|Det er niende gang!|È la ___ volta!|nona|Volta er hunkøn: nona. Ét n i midten. Nonno er «bedstefar».
#ordenstal:7 decimo|tiende|Det er min tiende dag her.|È il mio ___ giorno qui.|decimo
#ordenstal:8 undicesimo|ellevte|November er den ellevte måned.|Novembre è l’___ mese.|undicesimo|Undici uden i plus -esimo. Sådan laves også dodicesimo og ventesimo.
#ordenstal:9 ultimo|sidste|Det er den sidste bus.|È l’___ autobus.|ultimo
#ordenstal:10 prossimo|næste|Vi står af ved næste stop.|Scendiamo alla ___ fermata.|prossima|Fermata er hunkøn: prossima.`,
  },
  {
    id: 'personer', title: 'Jeg, du, hende og mit', sub: 'Alle personer og hvad de ejer',
    tip: 'Italiensk har seks personer: io, tu, lui/lei, noi, voi, loro. De nævnes kun, når der er tryk på dem. Til en fremmed bruger man Lei (De) og verbets form for «hun». Min og din har artikel foran: il mio libro.',
    words: `io|jeg|– Hvem er det? – Det er mig!|– Chi è? – Sono ___!|io|Italiensk siger «jeg er jeg», ikke «mig».
tu|du|Og du, hvad hedder du?|E ___, come ti chiami?|tu
lui|han|Han er fra Rom, og hun er fra Bari.|___ è di Roma e lei è di Bari.|lui
lei|hun|Han er italiener, og hun er dansk.|Lui è italiano e ___ è danese.|lei
Lei|De (til en fremmed)|Er De fra Palermo?|___ è di Palermo?|lei|Samme ord som «hun», og verbet er det samme. Det skrives tit med stort.
noi|vi|Vi er danske, og de er italienere.|___ siamo danesi e loro sono italiani.|noi
voi|I (flere)|Vi bliver her. Og I?|Noi restiamo qui. E ___?|voi
loro|de|Vi går, men de bliver.|Noi andiamo, ma ___ restano.|loro
il mio|min, mit (ting i hankøn)|Det er min bog.|È il ___ libro.|mio|Mio retter sig efter tingen: il mio libro, la mia borsa.
la mia|min, mit (ting i hunkøn)|Min taske er sort.|La ___ borsa è nera.|mia
il tuo|din, dit (ting i hankøn)|Hvor er din telefon?|Dov’è il ___ telefono?|tuo
la tua|din, dit (ting i hunkøn)|Dit hus er smukt.|La ___ casa è bella.|tua
il suo|hans, hendes (ting i hankøn)|Her er Anna og hendes hund.|Ecco Anna e il ___ cane.|suo|Suo betyder både «hans» og «hendes». Det retter sig efter hunden, ikke efter Anna.
la sua|hans, hendes (ting i hunkøn)|Her er Marco og hans cykel.|Ecco Marco e la ___ bicicletta.|sua|Cyklen er hunkøn, så det er sua, selv om Marco er en mand.
il nostro|vores (ting i hankøn)|Vores hotel er lille.|Il ___ albergo è piccolo.|nostro
la vostra|jeres (ting i hunkøn)|Hvor er jeres bil?|Dov’è la ___ macchina?|vostra
il loro|deres|Deres hund hedder Leo.|Il ___ cane si chiama Leo.|loro|Loro ændrer sig aldrig.
l’uomo|manden|Manden er på stranden.|L’___ è in spiaggia.|uomo|Uregelmæssigt i flertal: gli uomini.
la donna|kvinden|Kvinden taler dansk.|La ___ parla danese.|donna
il ragazzo|drengen, den unge mand|Drengen er tolv år.|Il ___ ha dodici anni.|ragazzo
la ragazza|pigen, den unge kvinde|Pigen læser en bog.|La ___ legge un libro.|ragazza
il signore|herren|Hr. Rossi er her.|Il ___ Rossi è qui.|signor|Foran et navn falder e’et væk: il signor Rossi.
la signora|damen|Fru Bruni er her.|La ___ Bruni è qui.|signora`,
  },
  {
    id: 'maaltider', title: 'Måltider og bord', sub: 'Morgenmad, frokost og det på bordet',
    tip: 'Italienerne spiser let om morgenen, frokost ved ettiden og aftensmad ved ottetiden eller senere. Il primo er pasta eller ris, og il secondo er kød eller fisk.',
    words: `la colazione|morgenmaden|Jeg spiser morgenmad i baren.|Faccio ___ al bar.|colazione|Italiensk siger «laver morgenmad»: fare colazione.
il pranzo|frokosten|Frokosten er klokken et.|Il ___ è all’una.|pranzo
la cena|aftensmaden|Aftensmaden er klar.|La ___ è pronta.|cena
il tavolo|bordet|Et bord til to, tak.|Un ___ per due, per favore.|tavolo
la sedia|stolen|Er denne stol fri?|È libera questa ___?|sedia
il menù|menukortet|Menukortet, tak.|Il ___, per favore.|menù / menu
il piatto|tallerkenen, retten|Tallerkenen er varm.|Il ___ è caldo.|piatto|Piatto er både tallerkenen og retten på den.
il bicchiere|glasset|Et glas vin, tak.|Un ___ di vino, per favore.|bicchiere
la bottiglia|flasken|En flaske vand.|Una ___ d’acqua.|bottiglia
la tazza|koppen|Jeg vil gerne have en kop te.|Vorrei una ___ di tè.|tazza
la forchetta|gaflen|Der mangler en gaffel.|Manca una ___.|forchetta
il coltello|kniven|Kniven er på bordet.|Il ___ è sul tavolo.|coltello
il cucchiaio|skeen|En ske til suppen.|Un ___ per la zuppa.|cucchiaio
il tovagliolo|servietten|Jeg vil gerne have en serviet.|Vorrei un ___.|tovagliolo
il dolce|desserten|Som dessert tager jeg en cannolo.|Come ___ prendo un cannolo.|dolce / dessert
la fame|sulten|Jeg er sulten!|Ho ___!|fame|Italiensk «har» sult.
la sete|tørsten|Jeg er tørstig.|Ho ___.|sete`,
  },
  {
    id: 'overlevelse', title: 'Når du ikke forstår', sub: 'Gentag, langsomt, hvad betyder det?',
    tip: 'Lær sætningerne hele. Med dem kan du holde en samtale i gang på italiensk i stedet for at skifte til engelsk. Tonen er vigtigere end udtalen: smil, og spørg igen.',
    words: `non capisco|jeg forstår ikke|Undskyld, jeg forstår ikke.|Scusi, non ___.|capisco / ho capito|Ho capito er «jeg har forstået». Begge dele kan bruges med non.
come si dice?|hvordan siger man?|Hvordan siger man «tak» på italiensk?|Come si ___ «tak» in italiano?|dice|Ordret «hvordan siger sig».
che cosa significa?|hvad betyder det?|Hvad betyder «chiuso»?|Che cosa ___ «chiuso»?|significa / vuol dire / vuole dire|Man kan også sige che cosa vuol dire?
può ripetere?|kan De gentage?|Undskyld, kan De gentage?|Scusi, può ___?|ripetere|Til en ven: puoi ripetere?
più piano|langsommere|Langsommere, tak.|Più ___, per favore.|piano / lentamente|Piano betyder også «etage» og «klaver».
non lo so|det ved jeg ikke|Det ved jeg desværre ikke.|Purtroppo non lo ___.|so|Lo er «det», og so er jeg-formen af sapere.
parla inglese?|taler De engelsk?|Undskyld, taler De engelsk?|Scusi, ___ inglese?|parla|Til en ven: parli inglese?
non parlo bene|jeg taler ikke så godt|Jeg taler ikke så godt italiensk.|Non parlo ___ l’italiano.|bene|Alternativt: parlo solo un po’ d’italiano.
può scrivere?|kan De skrive det?|Kan De skrive det her?|Può ___ qui?|scrivere / scriverlo|Godt ved adresser, priser og klokkeslæt.
mi può aiutare?|kan De hjælpe mig?|Undskyld, kan De hjælpe mig?|Scusi, mi può ___?|aiutare
un momento|et øjeblik|Et øjeblik, tak.|Un ___, per favore.|momento / attimo
ho bisogno di|jeg har brug for|Jeg har brug for en læge.|Ho ___ di un medico.|bisogno|Italiensk «har behov af»: avere bisogno di.
come si chiama questo?|hvad hedder det her?|Hvad hedder det her på italiensk?|Come si ___ questo in italiano?|chiama / dice|Peg på tingen, og spørg.
va bene così|det er fint sådan|Tak, det er fint sådan.|Grazie, va bene ___.|così|Det siger man også, når man ikke vil have mere, eller når man giver drikkepenge.`,
  },
])
