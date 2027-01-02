import { themes } from './types'

export const WORDS_A2 = themes('A2', [
  {
    id: 'salute', title: 'Kroppen og helbredet', sub: 'Når noget gør ondt',
    tip: 'Ondt i noget hedder avere mal di: ho mal di testa. Gør en bestemt del ondt, kan man sige mi fa male il ginocchio. Nødnummeret i Italien er 112.',
    words: `la testa|hovedet|Jeg har ondt i hovedet.|Ho mal di ___.|testa|Efter mal di står kropsdelen uden artikel.
lo stomaco|maven|Jeg har ondt i maven.|Ho mal di ___.|stomaco / pancia|Pancia er maven udenpå, og stomaco er mavesækken. Begge bruges om ondt i maven.
la gola|halsen|Jeg har ondt i halsen.|Ho mal di ___.|gola|La gola er halsen indeni. Udenpå hedder den il collo.
la schiena|ryggen|Min ryg gør ondt.|Mi fa male la ___.|schiena|Italiensk siger «ryggen gør mig ondt», uden «min».
il ginocchio|knæet|Knæene gør ondt.|Mi fanno male le ___.|ginocchia / ginocchi|Uregelmæssigt flertal: le ginocchia, hunkøn. I ginocchi findes også, men her står der le.
la mano|hånden|Giv mig hånden.|Dammi la ___.|mano|Hunkøn, selv om det ender på -o: la mano, le mani.
la febbre|feberen|Barnet har feber.|Il bambino ha la ___.|febbre|På italiensk har feber artikel: avere la febbre.
il raffreddore|forkølelsen|Jeg er forkølet.|Ho il ___.|raffreddore|Man «har» en forkølelse. Man kan også sige sono raffreddato.
la ricetta|recepten|Skal man have recept?|Ci vuole la ___?|ricetta|La ricetta er også en opskrift.
guarire|blive rask|Min far er blevet rask.|Mio padre è ___.|guarito|Guarire tager essere: è guarito.
stare male|have det dårligt|I går havde jeg det dårligt.|Ieri ___ male.|stavo / sono stato / sono stata|En tilstand i fortiden: stavo male.
il dolore|smerten|Smerten er væk.|Il ___ è passato.|dolore|Passare betyder her «gå over».
la tosse|hosten|Jeg har hoste.|Ho la ___.|tosse|Man siger avere la tosse, med artikel.
l’influenza|influenzaen|Hun er i seng med influenza.|È a letto con l’___.|influenza
la farmacia|apoteket|Der er et apotek på hjørnet.|C’è una ___ all’angolo.|farmacia|Et grønt kors viser vejen til en italiensk farmacia.
la medicina|medicinen|Jeg skal tage medicinen efter maden.|Devo prendere la ___ dopo i pasti.|medicina|Medicina er både medicin og faget medicin.
la compressa|tabletten|En tablet to gange om dagen.|Una ___ due volte al giorno.|compressa / pastiglia / pillola
il cerotto|plasteret|Har du et plaster?|Hai un ___?|cerotto
la crema solare|solcremen|Husk solcremen!|Non dimenticare la crema ___!|solare
scottarsi|blive solskoldet, brænde sig|Jeg er blevet solskoldet.|Mi sono ___.|scottato / scottata|Også «brænde sig» på noget varmt: mi sono scottato con il caffè.
il pronto soccorso|skadestuen|Hvor er skadestuen?|Dov’è il pronto ___?|soccorso|Ordret «hurtig hjælp».
l’ambulanza|ambulancen|Ring efter en ambulance!|Chiamate un’___!|ambulanza
la visita|undersøgelsen hos lægen, besøget|Jeg har tid hos lægen i morgen.|Domani ho una ___ dal medico.|visita
fare male|gøre ondt|Mine fødder gør ondt.|Mi ___ male i piedi.|fanno|I piedi er flertal, så verbet er fanno.
stanco|træt|Vi er trætte efter rejsen.|Siamo ___ dopo il viaggio.|stanchi / stanche|Hankøn flertal får h: stanchi.
malato|syg|Min datter er syg.|Mia figlia è ___.|malata|Hunkøn ental: malata.`,
  },
  {
    id: 'viaggio', title: 'På rejse', sub: 'Tog, fly og hotel',
    tip: 'Papirbilletter til regionaltog skal stemples i maskinen på perronen før afgang (convalidare). Spørg, hvis du er i tvivl, for der er bøde for at glemme det.',
    words: `il binario|sporet, perronen|Toget kører fra spor fem.|Il treno parte dal ___ cinque.|binario
il ritardo|forsinkelsen|Flyet er forsinket.|L’aereo è in ___.|ritardo|Essere in ritardo er at være forsinket. Tardi er «sent» om klokken.
la coincidenza|forbindelsen|Jeg har misset min forbindelse.|Ho perso la ___.|coincidenza|Coincidenza er også et tilfælde: che coincidenza!
la valigia|kufferten|Jeg skal pakke kufferten.|Devo fare la ___.|valigia|Pakke er fare la valigia, og pakke ud er disfare.
prenotare|bestille, reservere|Jeg har bestilt et værelse.|Ho ___ una camera.|prenotato|Om en plads eller et værelse bruger man prenotare. Ordinare er at bestille mad.
la camera doppia|dobbeltværelset|Et dobbeltværelse til tre nætter.|Una camera ___ per tre notti.|doppia / matrimoniale|Una doppia har som regel to senge, og una matrimoniale har én stor.
andata e ritorno|tur-retur|En returbillet til Cefalù.|Un biglietto di andata e ___ per Cefalù.|ritorno|Kun ud er solo andata.
scendere|stå af, gå ned|Hvor skal jeg stå af?|Dove devo ___?|scendere|Stå på er salire.
l’aereo|flyet|Flyet lander klokken otte.|L’___ atterra alle otto.|aereo
il passaporto|passet|Glem ikke passet!|Non dimenticare il ___!|passaporto
il soggiorno|opholdet|Jeg ønsker Dem et godt ophold.|Le auguro un buon ___.|soggiorno|Soggiorno er også stuen i et hus.
noleggiare|leje (bil, cykel)|Vi vil gerne leje en bil.|Vorremmo ___ una macchina.|noleggiare|Man lejer en bil med noleggiare, men en bolig med affittare.
il bagaglio|bagagen|Må jeg stille bagagen her?|Posso lasciare qui il ___?|bagaglio|Håndbagage er bagaglio a mano.
lo zaino|rygsækken|Jeg rejser kun med en rygsæk.|Viaggio solo con uno ___.|zaino|Foran z bruger man lo og uno.
la partenza|afgangen|Afgangen er klokken syv.|La ___ è alle sette.|partenza
l’arrivo|ankomsten|Ankomsten er forsinket.|L’___ è in ritardo.|arrivo
il volo|flyveturen|Flyveturen varer tre timer.|Il ___ dura tre ore.|volo
l’aeroporto|lufthavnen|Bussen til lufthavnen kører hver halve time.|L’autobus per l’___ parte ogni mezz’ora.|aeroporto
il finestrino|vinduet i tog, bil og fly|Jeg vil gerne sidde ved vinduet.|Vorrei un posto vicino al ___.|finestrino|Vinduet i et hus er la finestra.
la camera singola|enkeltværelset|Jeg vil gerne have et enkeltværelse.|Vorrei una camera ___.|singola
la chiave|nøglen|Her er nøglen til værelset.|Ecco la ___ della camera.|chiave
la colazione inclusa|morgenmad inkluderet|Er morgenmaden inkluderet?|La colazione è ___?|inclusa / compresa
la guida|guiden, rejsebogen|Guiden taler engelsk.|La ___ parla inglese.|guida|Ordet er hunkøn, også når guiden er en mand.
il traghetto|færgen|Færgen til Ustica er forsinket.|Il ___ per Ustica è in ritardo.|traghetto
guidare|køre bil|Jeg kan ikke lide at køre om natten.|Non mi piace ___ di notte.|guidare
la patente|kørekortet|Har du kørekort?|Hai la ___?|patente`,
  },
  {
    id: 'cucina', title: 'Mad og restaurant', sub: 'Menuen og køkkenet',
    tip: 'En italiensk menu går fra antipasto (forret) til primo (pasta eller ris), secondo (kød eller fisk) og contorno (tilbehør). Man behøver ikke bestille det hele. Il coperto er en fast pris per person for brød og borddækning.',
    words: `l’antipasto|forretten|Vi tager en forret til to.|Prendiamo un ___ per due.|antipasto
il contorno|tilbehøret|Som tilbehør vil jeg have en salat.|Come ___ vorrei un’insalata.|contorno|Tilbehør bestilles for sig og følger ikke med kødet.
il piatto|tallerkenen, retten|Hvad er den lokale specialitet? (typiske ret)|Qual è il ___ tipico?|piatto|Piatto er både tallerkenen og retten på den.
la forchetta|gaflen|Jeg mangler en gaffel.|Mi manca una ___.|forchetta
il coltello|kniven|Kniven skærer ikke.|Il ___ non taglia.|coltello
il cucchiaio|skeen|Kan jeg få en ske?|Posso avere un ___?|cucchiaio|En teske er un cucchiaino.
assaggiare|smage på|Vil du smage caponataen?|Vuoi ___ la caponata?|assaggiare / provare|Assaggiare er at smage på noget for at prøve det.
piccante|stærk, krydret|Er saucen stærk?|Il sugo è ___?|piccante|Forte er stærk om smag i almindelighed og kaffe, mens piccante er chilistærk.
salato|salt|Suppen er for salt.|La zuppa è troppo ___.|salata|Zuppa er hunkøn: salata.
cuocere|koge, stege, bage|Pastaen skal koge i ti minutter.|La pasta deve ___ dieci minuti.|cuocere|Cucinare er at lave mad. Cuocere er selve kogningen eller stegningen.
la mancia|drikkepengene|Vi har lagt drikkepenge.|Abbiamo lasciato la ___.|mancia|Drikkepenge er frivillige i Italien.
apparecchiare|dække bord|Kan du dække bord?|Puoi ___ la tavola?|apparecchiare|Det modsatte, at tage af bordet, er sparecchiare.
la ricetta|opskriften|Giver du mig opskriften?|Mi dai la ___?|ricetta|Samme ord som en recept fra lægen.
l’ingrediente|ingrediensen|Hvilke ingredienser skal der i?|Quali ___ ci vogliono?|ingredienti
la pentola|gryden|Kom vandet i gryden.|Metti l’acqua nella ___.|pentola
la padella|panden|Hvidløget er i panden.|L’aglio è nella ___.|padella
il forno|ovnen|Kagen er i ovnen.|La torta è in ___.|forno|In forno står uden artikel. Il forno er også et bageri.
tagliare|skære|Skær tomaterne i små stykker. (til en ven)|___ i pomodori a pezzetti.|taglia|Bydeform til én på -are: taglia.
mescolare|røre, blande|Rør godt!|___ bene! (tu)|mescola|Bydeform til én på -are: mescola.
aggiungere|tilsætte|Så skal man tilsætte salt.|Poi bisogna ___ il sale.|aggiungere
bollire|koge|Vandet koger.|L’acqua ___.|bolle|Bollire bøjes uden -isc-: bolle.
crudo|rå|Jeg spiser ikke rå fisk.|Non mangio il pesce ___.|crudo|Prosciutto crudo er lufttørret skinke.
amaro|bitter|Kaffen er for bitter.|Il caffè è troppo ___.|amaro|Caffè amaro er også kaffe uden sukker. Un amaro er en bitter likør.
la fetta|skiven|En skive brød, tak.|Una ___ di pane, per favore.|fetta
il cibo|maden|Maden på Sicilien er god.|Il ___ in Sicilia è buono.|cibo
avere sete|være tørstig|Jeg er meget tørstig.|Ho molta ___.|sete|Sete er hunkøn: molta sete.
sparecchiare|tage af bordet|Børnene tager af bordet.|I bambini ___ la tavola.|sparecchiano`,
  },
  {
    id: 'tempo', title: 'Vejret og årstiderne', sub: 'Det regner, det blæser',
    tip: 'Vejret «gør» man på italiensk: fa caldo, fa freddo, fa bel tempo. Solen og vinden «er der»: c’è il sole, c’è vento. Scirocco er den varme vind fra syd, som kan gøre luften i Palermo tung og støvet.',
    words: `piovere|regne|I morgen regner det.|Domani ___.|piove / pioverà|Verbet står altid i ental, for der er ikke nogen, der gør det.
la neve|sneen|Der er sne på Etna.|C’è la ___ sull’Etna.|neve
il vento|vinden|Det blæser meget i dag.|Oggi c’è molto ___.|vento|«Det blæser» hedder c’è vento.
il sole|solen|Solen skinner.|C’è il ___.|sole
la nuvola|skyen|Der er ikke en sky.|Non c’è una ___.|nuvola
il temporale|tordenvejret|I nat kom der et tordenvejr.|Stanotte c’è stato un ___.|temporale
caldo|varm, varmen|Det er for varmt i august.|Ad agosto fa troppo ___.|caldo|Om vejret er det fa caldo. Om en ting er det è caldo.
la primavera|foråret|Om foråret blomstrer mandeltræerne.|In ___ fioriscono i mandorli.|primavera|Årstider tager in: in primavera, in autunno.
l’estate|sommeren|Om sommeren er stranden fuld.|D’___ la spiaggia è piena.|estate|Man siger d’estate eller in estate. Estate er hunkøn.
l’inverno|vinteren|Vinteren er mild her.|Qui l’___ è mite.|inverno
l’umidità|fugtigheden|Problemet er fugtigheden.|Il problema è l’___.|umidità|Ord på -ità er hunkøn og har accent.
bagnato|våd|Mine sko er våde.|Ho le scarpe ___.|bagnate|Scarpe er hunkøn flertal: bagnate.
le previsioni|vejrudsigten|Hvad siger vejrudsigten?|Che cosa dicono le ___?|previsioni|Altid flertal: le previsioni del tempo.
la tempesta|stormen|Der er storm på havet.|C’è una ___ sul mare.|tempesta / burrasca
il ghiaccio|isen (frossent vand)|Uden is, tak.|Senza ___, per favore.|ghiaccio|Den is, man spiser, er il gelato.
il tramonto|solnedgangen|Solnedgangen er smuk herfra.|Il ___ è bello da qui.|tramonto
l’alba|solopgangen|Vi tog af sted ved solopgang.|Siamo partiti all’___.|alba
l’ombra|skyggen|Lad os sætte os i skyggen.|Sediamoci all’___.|ombra
asciutto|tør|Håndklædet er tørt.|L’asciugamano è ___.|asciutto
mite|mild|Klimaet er mildt om vinteren.|Il clima è ___ d’inverno.|mite
soleggiato|solrig|Det er en solrig dag.|È una giornata ___.|soleggiata
gelare|fryse til is|I nat har det frosset.|Stanotte è ___.|gelato / gelata|Verber om vejret kan få både essere og avere: ha gelato er også rigtigt.
lo scirocco|sciroccoen (varm sydenvind)|I dag blæser sciroccoen.|Oggi soffia lo ___.|scirocco|En varm vind fra Nordafrika. Den er almindelig på Sicilien.
brutto tempo|dårligt vejr|Det er dårligt vejr.|Fa ___ tempo.|brutto`,
  },
  {
    id: 'carattere', title: 'Mennesker og følelser', sub: 'Glad, vred, genert',
    tip: 'Simpatico betyder «rar» eller «behagelig», ikke «medfølende». Bravo er «dygtig» eller «et godt menneske», mens buono er «god» om hjertet eller om mad.',
    words: `contento|glad, tilfreds|Jeg er glad for at være her. (en kvinde taler)|Sono ___ di essere qui.|contenta / felice|En kvinde taler, så det er contenta. Felice er lidt stærkere.
triste|trist|Hvorfor er du trist?|Perché sei ___?|triste|Ens for mænd og kvinder.
arrabbiato|vred|Min mor er vred på mig.|Mia madre è ___ con me.|arrabbiata|Vred på nogen: arrabbiato con.
simpatico|rar, sympatisk|Naboerne er rare.|I vicini sono ___.|simpatici|Hankøn flertal på -ci uden h: simpatici.
timido|genert|Hun er lidt genert.|È un po’ ___.|timida|Hunkøn ental: timida.
geloso|jaloux|Luca er jaloux.|Luca è ___.|geloso
preoccupato|bekymret|Mine forældre er bekymrede.|I miei genitori sono ___.|preoccupati|Hankøn flertal: preoccupati.
la paura|frygten|Jeg er bange for hunde.|Ho ___ dei cani.|paura|Være bange er avere paura di: di + i = dei.
ridere|le, grine|Du får mig altid til at grine.|Mi fai sempre ___.|ridere|Fare + grundform: «få nogen til at».
piangere|græde|Babyen græder hele natten.|Il neonato ___ tutta la notte.|piange
la fiducia|tilliden|Jeg har tillid til dig.|Ho ___ in te.|fiducia|Tillid til nogen: fiducia in.
andare d’accordo|komme godt ud af det|Vi kommer godt ud af det med hinanden.|Andiamo d’___.|accordo|Essere d’accordo er «at være enig».
allegro|glad, munter|Giulia er altid glad.|Giulia è sempre ___.|allegra
serio|seriøs, alvorlig|Min chef er meget alvorlig.|Il mio capo è molto ___.|serio
pigro|doven|Om søndagen er jeg doven. (en mand taler)|La domenica sono ___.|pigro
generoso|gavmild|Mine bedsteforældre er gavmilde.|I miei nonni sono ___.|generosi
paziente|tålmodig|Læreren er tålmodig.|L’insegnante è ___.|paziente
nervoso|nervøs, irritabel|Hun er nervøs før eksamen.|È ___ prima dell’esame.|nervosa|Nervoso kan også betyde irritabel.
curioso|nysgerrig|Børn er nysgerrige.|I bambini sono ___.|curiosi
onesto|ærlig|Han er en ærlig mand.|È un uomo ___.|onesto
educato|velopdragen|Jeres sønner er velopdragne.|I vostri figli sono ___.|educati|Det betyder ikke «uddannet». Uddannet er istruito.
maleducato|uhøflig|Det var en uhøflig kunde. (en kvinde)|Era una cliente ___.|maleducata
coraggioso|modig|Du har været modig, Anna.|Sei stata ___, Anna.|coraggiosa
la gioia|glæden|Hun græder af glæde.|Piange di ___.|gioia|«Af» om følelser er her di: di gioia, di paura.
sorridere|smile|Hvorfor smiler du?|Perché ___?|sorridi
il carattere|personligheden|Min søster har en god karakter. (væremåde)|Mia sorella ha un bel ___.|carattere|Carattere er en persons væremåde. Karakterer i skolen hedder i voti.`,
  },
  {
    id: 'telefono', title: 'Telefon og internet', sub: 'Wifi, beskeder og problemer',
    tip: 'Man tager telefonen med pronto? Wifi udtales «uai-fai». At ringe til nogen er chiamare med akkusativ eller telefonare a med dativ.',
    words: `il cellulare|mobiltelefonen|Min mobil er løbet tør for strøm.|Il mio ___ è scarico.|cellulare / telefono / telefonino|Scarico er «afladet».
la rete|nettet, netværket|Der er ikke noget net her.|Qui non c’è ___.|rete / campo|Rete er netværket. Manglende dækning hedder også non c’è campo.
la password|adgangskoden|Hvad er adgangskoden til wifi?|Qual è la ___ del wifi?|password|Engelsk ord, hunkøn på italiensk.
il messaggio|beskeden|Jeg sender dig en besked.|Ti mando un ___.|messaggio
spedire|sende|Jeg har sendt pakken i går.|Ho ___ il pacco ieri.|spedito / mandato / inviato|Spedire er med post. Mandare er mere almindeligt om beskeder.
scaricare|hente, downloade|Du skal hente appen.|Devi ___ l’app.|scaricare
il caricatore|opladeren|Har du en oplader?|Hai un ___?|caricatore / caricabatterie|Caricabatterie er lige så almindeligt.
la presa|stikkontakten|Er der en stikkontakt?|C’è una ___?|presa
funzionare|virke|Internettet virker ikke.|Internet non ___.|funziona / va|Internet står uden artikel på italiensk.
cancellare|slette, aflyse|Jeg har slettet billederne ved en fejl.|Ho ___ le foto per sbaglio.|cancellato|Cancellare er også at aflyse. En fest aflyser man også med annullare.
il sito|hjemmesiden|Åbningstiderne står på hjemmesiden.|Gli orari sono sul ___.|sito
accendere|tænde|Kan du tænde lyset?|Puoi ___ la luce?|accendere|Det modsatte er spegnere, at slukke.
lo schermo|skærmen|Skærmen er gået i stykker.|Lo ___ si è rotto.|schermo
la batteria|batteriet|Batteriet er næsten fladt.|La ___ è quasi scarica.|batteria
la tastiera|tastaturet|Jeg kan ikke finde apostroffen på tastaturet.|Non trovo l’apostrofo sulla ___.|tastiera
squillare|ringe (om telefonen)|Telefonen ringer.|Il telefono ___.|squilla / suona
richiamare|ringe tilbage|Kan du ringe tilbage senere?|Puoi ___ più tardi?|richiamare / richiamarmi
la chiamata|opkaldet|Jeg har to ubesvarede opkald.|Ho due ___ perse.|chiamate
il file|filen|Jeg kan ikke åbne filen.|Non riesco ad aprire il ___.|file
salvare|gemme, redde|Har du gemt dokumentet?|Hai ___ il documento?|salvato
la stampante|printeren|Printeren virker ikke.|La ___ non funziona.|stampante
stampare|printe|Jeg skal printe billetten.|Devo ___ il biglietto.|stampare
spegnere|slukke|Sluk telefonen, tak! (til en ven)|___ il telefono, per favore!|spegni
cliccare|klikke|Klik her.|___ qui. (tu)|clicca
il navigatore|navigationen, GPS’en|Navigationen siger til højre.|Il ___ dice a destra.|navigatore
la ricarica|opladningen, taletidskortet|Jeg vil gerne have tyve euro taletid på.|Vorrei una ___ da venti euro.|ricarica`,
  },
])
