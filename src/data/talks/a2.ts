import { talks } from './types'

export const TALKS_A2 = talks('A2', [
  {
    id: 'weekend', photo: 'incontro', title: 'Com’è andato il weekend?', da: 'Fortæl om din weekend', who: 'Giulia',
    setting: 'Det er mandag. I siger tu.',
    turns: `Allora, cosa hai fatto nel weekend?|Nå, hvad har du lavet i weekenden?|Sig, at du har været i Cefalù.|[Sono stato / Sono stata / Sono andato / Sono andata] a Cefalù.|Jeg har været i Cefalù.|Essere tager selv essere: sono stato. En kvinde siger sono stata.|sono stato=jeg har været; a Cefalù=i Cefalù|Essere + participium, der følger dit køn.|Sono andato al mare. // Sabato sono andato a Cefalù.
Bello! Che tempo faceva?|Dejligt! Hvordan var vejret?|Sig, at solen skinnede, men at det blæste.|C’era il sole, ma [tirava / c’era] vento.|Solen skinnede, men det blæste.|Vejret er baggrund, så det er imperfetto: tirava vento, «det blæste».|c’era il sole=solen skinnede; ma=men; tirava vento=det blæste|To verber i imperfetto.|C’era il sole, ma faceva freddo. // Faceva bello, ma c’era vento.
E cosa avete fatto?|Og hvad lavede I?|Sig, at I gik op på klippen og spiste fisk.|[Siamo saliti / Siamo salite] sulla rocca e abbiamo mangiato il pesce.|Vi gik op på klippen og spiste fisk.|Salire, når man selv bevæger sig, tager essere: siamo saliti.|siamo saliti=vi gik op; sulla rocca=på klippen; abbiamo mangiato=vi spiste; il pesce=fisk|To afsluttede handlinger: passato prossimo.|Abbiamo visitato la rocca e mangiato pesce.
Ti è piaciuto?|Kunne du lide det?|Sig ja, meget, men at der var for mange turister.|Sì, molto, ma c’erano [troppi] turisti.|Ja, meget, men der var for mange turister.|Troppo retter sig efter turisti: troppi.|molto=meget; c’erano=der var; troppi=for mange; turisti=turister|C’erano, fordi turister er flertal.|Tantissimo! Ma c’era troppa gente.
La prossima volta vengo anch’io!|Næste gang kommer jeg med!|Sig, at du ringer til hende, når du tager af sted igen.|Certo! Ti [chiamo / telefono] quando ci torno.|Selvfølgelig! Jeg ringer til dig, når jeg tager derhen igen.|Ti chiamo er «jeg ringer til dig». Ci betyder «derhen».|ti chiamo=jeg ringer til dig; quando=når; ci torno=jeg tager derhen igen|Presente er nok efter quando her.|Va bene! Ti chiamo io.`,
    end: 'Ci conto!|Det regner jeg med!',
    tip: 'Passato prossimo fortæller, hvad der skete. Imperfetto maler baggrunden: vejret, stemningen og det, man plejede.',
  },
  {
    id: 'da-bambino', photo: 'famiglia', title: 'Quando ero piccolo', da: 'Fortæl om din barndom', who: 'Signora Lo Bianco',
    setting: 'Naboen viser dig gamle billeder. I siger Lei.',
    turns: `Questa sono io a sei anni! E Lei, dove abitava da bambino?|Det er mig, da jeg var seks! Og De, hvor boede De som barn?|Sig, at du boede på landet.|[Abitavo / Vivevo] in campagna.|Jeg boede på landet.|Det var en tilstand over lang tid: abitavo, imperfetto.|abitavo=jeg boede; in campagna=på landet|Imperfetto i jeg-formen ender på -vo.|Da bambino abitavo in campagna. // Da bambina abitavo in campagna.
Avevate animali?|Havde I dyr?|Sig ja, I havde en hund og to katte.|Sì, [avevamo] un cane e due gatti.|Ja, vi havde en hund og to katte.|«Vi havde» er avevamo. Trykket ligger på -va-.|avevamo=vi havde; un cane=en hund; e=og; due gatti=to katte|Avevamo + ting.|Sì, un cane e due gatti.
Che bello! E cosa faceva d’estate?|Hvor dejligt! Og hvad lavede De om sommeren?|Sig, at I altid tog til havet.|Andavamo [sempre] al mare.|Vi tog altid til havet.|Noget, man plejede, står i imperfetto. Sempre kommer efter verbet.|andavamo=vi tog; sempre=altid; al mare=til havet|Verbum + sempre + sted.|D’estate andavamo sempre al mare.
Anche noi! Una volta mi sono persa sulla spiaggia.|Også os! Engang blev jeg væk på stranden.|Spørg, hvad der så skete.|Davvero? E poi cosa [è successo]?|Virkelig? Og hvad skete der så?|Succedere tager essere: cosa è successo?|davvero=virkelig; e poi=og så; cosa=hvad; è successo=skete der|Én hændelse: passato prossimo.|Oddio! E poi? // E poi che cosa è successo?`,
    end: 'Mi ha trovata mio fratello, mentre mangiavo un gelato!|Min bror fandt mig, mens jeg spiste en is!',
    tip: 'Mentre (mens) følges næsten altid af imperfetto: mentre mangiavo …',
  },
  {
    id: 'ricetta', photo: 'koekken', title: 'Come si fa la caponata?', da: 'Få en opskrift', who: 'Signora Lo Bianco',
    setting: 'Naboen lærer dig at lave caponata. I siger Lei.',
    turns: `Oggi facciamo la caponata. Le piacciono le melanzane?|I dag laver vi caponata. Kan De lide auberginer?|Sig, at du elsker dem. Hvad skal der bruges?|Le adoro! Che cosa [ci vuole / serve]?|Jeg elsker dem! Hvad skal der bruges?|Ci vuole er «der skal bruges» om én ting, ci vogliono om flere.|le adoro=jeg elsker dem; che cosa=hvad; ci vuole=skal der bruges|Le står for auberginerne.|Sì, molto! Cosa serve?
Melanzane, sedano, pomodoro, olive e capperi.|Auberginer, selleri, tomat, oliven og kapers.|Spørg, om du skal skære auberginerne i tern.|Devo [tagliare] le melanzane a cubetti?|Skal jeg skære auberginerne i tern?|Tagliare er «skære». Efter devo står grundformen.|devo=skal jeg; tagliare=skære; le melanzane=auberginerne; a cubetti=i tern|A cubetti fortæller formen.|Le taglio a cubetti?
Sì, e poi le friggiamo. Attento all’olio!|Ja, og så steger vi dem. Pas på olien!|Spørg, hvor længe de skal stege.|Per quanto tempo devono [friggere / cuocere]?|Hvor længe skal de stege?|Friggere er «stege i olie». Devono er «de skal».|per quanto tempo=hvor længe; devono=skal de; friggere=stege|Devono passer til auberginerne i flertal.|Quanto tempo ci vuole? // Quanto devono cuocere?
Finché sono dorate. Assaggi!|Til de er gyldne. Smag!|Sig, at der mangler lidt salt.|È buono, ma [manca] un po’ di sale.|Det er godt, men der mangler lidt salt.|Manca er «der mangler» om én ting, mancano om flere.|è buono=det er godt; ma=men; manca=der mangler; un po’ di sale=lidt salt|Det, der mangler, kommer efter.|Buonissima! Ma manca il sale.
Ha ragione! E un cucchiaio di zucchero e aceto.|De har ret! Og en skefuld sukker og eddike.|Spørg, om man spiser den varm eller kold.|Si [mangia] calda o fredda?|Spiser man den varm eller kold?|Si mangia er «man spiser». Caponata er hunkøn: calda, fredda.|si mangia=spiser man; calda=varm; o=eller; fredda=kold|Si + verbum i ental.|È meglio calda o fredda?`,
    end: 'Fredda! Il giorno dopo è ancora più buona.|Kold! Dagen efter er den endnu bedre.',
    tip: 'Ci vuole og ci vogliono bruges også om tid: ci vuole un’ora, ci vogliono dieci minuti.',
  },
  {
    id: 'noleggio', photo: 'scooter', title: 'Noleggiare una bici', da: 'Lej en cykel', who: 'Noleggiatore',
    setting: 'Du vil leje en cykel for en dag. I siger tu.',
    turns: `Ciao! Per quanto tempo ti serve?|Hej! Hvor længe har du brug for den?|Sig, at du har brug for den hele dagen.|Mi serve per [tutto il giorno / tutta la giornata].|Jeg har brug for den hele dagen.|Artiklen står mellem tutto og ordet: tutto il giorno.|mi serve=jeg har brug for; per=i; tutto il giorno=hele dagen|Mi serve er bygget som mi piace.|Per tutto il giorno. // Fino a stasera.
Sono quindici euro. Lasci un documento?|Det er femten euro. Lægger du et ID-kort?|Spørg, om hjelmen er med i prisen.|Sì. Il casco è [compreso / incluso]?|Ja. Er hjelmen med i prisen?|Compreso er «med i prisen». Casco er hankøn.|il casco=hjelmen; è=er; compreso=med i prisen|Tillægsordet følger il casco.|Certo. C’è anche il casco?
Certo. Questa è più leggera di quella.|Selvfølgelig. Den her er lettere end den der.|Sig, at du så tager den her.|Allora prendo [questa].|Så tager jeg den her.|Bici er hunkøn: questa.|allora=så; prendo=jeg tager; questa=den her|Questa kan stå alene.|Va bene questa. // Prendo la più leggera.
Devi riportarla entro le sette.|Du skal aflevere den inden klokken syv.|Spørg, hvad du skal gøre, hvis den punkterer.|E se [buco / foro] una gomma?|Og hvis jeg punkterer?|Bucare una gomma er «at punktere». Jeg-formen er buco.|e se=og hvis; buco=jeg punkterer; una gomma=et dæk|Se + presente om noget, der kan ske.|Cosa faccio se buco? // E se c’è un problema?
Mi chiami e vengo io. Ecco il numero.|Så ringer du til mig, og jeg kommer. Her er nummeret.|Sig mange tak, og at du kommer tilbage klokken seks.|Grazie mille! [Torno] alle sei.|Mange tak! Jeg kommer tilbage klokken seks.|Torno er jeg-formen af tornare. Presente kan bruges om en aftale.|grazie mille=mange tak; torno=jeg kommer tilbage; alle sei=klokken seks|Verbum + alle + tid.|Perfetto, a dopo!`,
    end: 'Buon giro!|God tur!',
    tip: 'La bici er en forkortelse af la bicicletta og er derfor hunkøn. I flertal: le bici.',
  },
  {
    id: 'medico', photo: 'laege', title: 'Dal medico', da: 'Forklar, hvad du fejler', who: 'Dottoressa',
    setting: 'Du er hos lægen. I siger Lei.',
    turns: `Buongiorno, che cosa si sente?|Goddag, hvad fejler De?|Sig, at du har feber og ondt i halsen.|Ho la febbre e mi [fa] male la gola.|Jeg har feber og ondt i halsen.|Halsen er én ting: mi fa male la gola. Ved flere ting hedder det fanno.|ho la febbre=jeg har feber; e=og; mi fa male=det gør ondt; la gola=halsen|Ordret: «halsen gør mig ondt».|Ho la febbre e mal di gola.
Da quando sta male?|Hvornår begyndte det?|Sig: siden i forgårs.|[Dall’altro ieri / Da due giorni].|Siden i forgårs.|I forgårs er l’altro ieri. Da + l’ bliver til dall’: dall’altro ieri.|dall’altro ieri=siden i forgårs|Da fortæller, hvornår noget begyndte.|Da due giorni.
È allergico a qualche medicina?|Er De allergisk over for noget medicin?|Sig: ja, penicillin.|Sì, [alla] penicillina.|Ja, penicillin.|«Allergisk over for» er allergico a. A + la bliver til alla.|alla penicillina=over for penicillin|Du behøver ikke gentage allergico.|Sì, sono allergico alla penicillina. // Sì, sono allergica alla penicillina.
Allora Le do uno sciroppo. Deve riposare.|Så giver jeg Dem en mikstur. De skal hvile Dem.|Spørg, om du må gå ud.|[Posso] uscire?|Må jeg gå ud?|Posso er «må jeg» eller «kan jeg».|posso=må jeg; uscire=gå ud|Posso + grundform.|Devo restare a casa? // Posso andare fuori?
Meglio di no, fino a venerdì.|Helst ikke før på fredag.|Spørg, hvor mange gange om dagen du skal tage miksturen.|Quante volte al giorno devo [prendere] lo sciroppo?|Hvor mange gange om dagen skal jeg tage miksturen?|At tage medicin er prendere.|quante volte=hvor mange gange; al giorno=om dagen; devo=skal jeg; prendere=tage; lo sciroppo=miksturen|Lo sciroppo, fordi ordet begynder med lyden sj (sc).|Quante volte al giorno lo prendo?`,
    end: 'Tre, dopo i pasti. Guarisca presto!|Tre, efter måltiderne. God bedring!',
    tip: 'Mi fa male la testa og ho mal di testa betyder det samme. Ved flertal: mi fanno male i piedi.',
  },
  {
    id: 'polizia', photo: 'portone', title: 'Una denuncia', da: 'Anmeld en stjålet taske', who: 'Poliziotto',
    setting: 'Din taske er blevet stjålet. I siger Lei.',
    turns: `Buongiorno, mi dica.|Goddag, hvad drejer det sig om?|Sig, at nogen har stjålet din taske.|Mi hanno [rubato / preso] la borsa.|Nogen har stjålet min taske.|«Nogen» siges tit med de-formen: mi hanno rubato, «de har stjålet fra mig».|mi hanno rubato=nogen har stjålet fra mig; la borsa=tasken|Mi er dativ. «Min» siges ikke.|Mi hanno rubato la borsa al mercato.
Dove e quando è successo?|Hvor og hvornår skete det?|Sig: på bussen, for en time siden.|Sull’autobus, un’ora [fa].|På bussen, for en time siden.|«For … siden» er fa, og det står efter tiden.|sull’autobus=på bussen; un’ora fa=for en time siden|Tid + fa.|Un’ora fa, sull’autobus.
Che cosa c’era nella borsa?|Hvad var der i tasken?|Sig: pungen, nøglerne og telefonen.|C’erano il portafoglio, [le chiavi] e il telefono.|Der var pungen, nøglerne og telefonen.|Nøgle er la chiave, flertal le chiavi.|c’erano=der var; il portafoglio=pungen; le chiavi=nøglerne; e=og; il telefono=telefonen|C’erano, fordi der er flere ting.|Il portafoglio, le chiavi e il telefono.
Ha visto qualcuno?|Har De set nogen?|Sig nej, du har ikke set nogen.|No, non ho visto [nessuno].|Nej, jeg har ikke set nogen.|«Ikke nogen» er non … nessuno, altså to nægtelser.|non ho visto=jeg har ikke set; nessuno=nogen (ingen)|Non foran, nessuno bagefter.|No, nessuno. // No, non me ne sono accorto.
Va bene. Firmi qui. Ha bloccato la carta?|Godt. Skriv under her. Har De spærret kortet?|Sig, at du gør det med det samme.|No, lo [faccio] subito.|Nej, det gør jeg med det samme.|«Gøre» er fare, og jeg-formen er faccio. Lo er «det».|lo faccio=jeg gør det; subito=med det samme|Pronomen + verbum + tid.|Lo faccio adesso!`,
    end: 'Bene. Ecco la copia per l’assicurazione.|Godt. Her er kopien til forsikringen.',
    tip: 'En anmeldelse hedder una denuncia, og man siger fare la denuncia. Nødnummeret i Italien er 112.',
  },
  {
    id: 'telefono-rotto', photo: 'telefono', title: 'Il telefono non funziona', da: 'Få repareret telefonen', who: 'Tecnico',
    setting: 'Du er hos en, der reparerer telefoner. I siger Lei.',
    turns: `Salve, qual è il problema?|Hej, hvad er problemet?|Sig, at telefonen er faldet, og at skærmen er gået i stykker.|Il telefono è caduto e lo schermo si è [rotto].|Telefonen er faldet, og skærmen er gået i stykker.|Rotto er participium af rompere. «Gå i stykker» er rompersi og tager essere.|è caduto=er faldet; lo schermo=skærmen; si è rotto=er gået i stykker|To ting, to gange essere.|Si è rotto lo schermo. // È caduto e adesso non funziona.
Si accende?|Kan den tænde?|Sig ja, men batteriet er hurtigt fladt.|Sì, ma la batteria si [scarica] subito.|Ja, men batteriet bliver hurtigt fladt.|Scaricarsi er «blive afladet».|ma=men; la batteria=batteriet; si scarica=bliver fladt; subito=straks|Batteriet er ental: si scarica.|Sì, ma la batteria dura poco.
Lo schermo costa ottanta euro.|Skærmen koster firs euro.|Spørg, hvornår den er færdig.|Quando [sarà / è] pronto?|Hvornår er den færdig?|Sarà er futuro af essere og passer godt til et spørgsmål om senere.|quando=hvornår; sarà=er den (fremtid); pronto=færdig|Il telefono er hankøn: pronto.|Quanto tempo ci vuole? // Quando posso ritirarlo?
Domani pomeriggio.|I morgen eftermiddag.|Spørg, om det kan blive i dag, for du skal rejse.|Non si può fare oggi? Domani [parto].|Kan det ikke lade sig gøre i dag? Jeg rejser i morgen.|Partire er «rejse af sted», og jeg-formen er parto.|non si può=kan man ikke; fare=gøre; oggi=i dag; domani=i morgen; parto=jeg rejser|Presente om noget, der er sikkert.|È possibile oggi? Domani devo partire.
Ci provo. Ripassi alle sei.|Jeg prøver. Kom igen klokken seks.|Sig, at han er meget venlig, og at I ses klokken seks.|Molto gentile, [ci vediamo] alle sei!|Meget venligt, vi ses klokken seks!|Ci vediamo er «vi ses», ordret «vi ser os».|molto gentile=meget venligt; ci vediamo=vi ses; alle sei=klokken seks|Bruges om alle aftaler.|Grazie, a dopo!`,
    end: 'A dopo!|Vi ses senere!',
    tip: 'Funzionare bruges om maskiner. Om mennesker siger man lavorare.',
  },
  {
    id: 'check-out', photo: 'hotel', title: 'Un piccolo reclamo', da: 'Klag over værelset', who: 'Direttrice',
    setting: 'Der er problemer med værelset. I siger Lei.',
    turns: `Buongiorno, tutto bene in camera?|Goddag, er alt godt på værelset?|Sig, at airconditionen desværre ikke virker.|Purtroppo l’aria condizionata non [funziona / va].|Desværre virker airconditionen ikke.|Funzionare er «virke» om ting: non funziona.|purtroppo=desværre; l’aria condizionata=airconditionen; non funziona=virker ikke|Purtroppo gør klagen venlig.|Non proprio. L’aria condizionata non funziona.
Mi dispiace molto! C’è altro?|Det er jeg ked af! Er der andet?|Sig, at der heller ikke er varmt vand.|Sì, non c’è [neanche / nemmeno] l’acqua calda.|Ja, der er heller ikke varmt vand.|«Heller ikke» er neanche. Non skal også være der.|non c’è=der er ikke; neanche=heller ikke; l’acqua calda=det varme vand|Non + verbum + neanche.|E non c’è acqua calda.
Mando subito qualcuno.|Jeg sender nogen med det samme.|Spørg, om det er muligt at skifte værelse.|Sarebbe possibile [cambiare] camera?|Ville det være muligt at skifte værelse?|Cambiare er «skifte». Sarebbe gør spørgsmålet høfligt.|sarebbe possibile=ville det være muligt; cambiare=skifte; camera=værelse|Sarebbe possibile + grundform.|Potrei cambiare camera?
Certo, Le do la venti. È più grande.|Selvfølgelig, De får nummer tyve. Det er større.|Sig tak, og spørg, om der er udsigt til havet.|Grazie! Ha la [vista] sul mare?|Tak! Har det udsigt til havet?|Udsigt er vista, og «til» er su: vista sul mare.|ha=har det; la vista=udsigt; sul mare=til havet|Su + il bliver til sul.|Grazie mille! Si vede il mare?`,
    end: 'Sì, e anche il monte Pellegrino!|Ja, og også Monte Pellegrino!',
    tip: 'Begynd en klage med purtroppo eller mi dispiace, ma … Det virker bedre end at være skrap.',
  },
  {
    id: 'invito-cena', photo: 'koekken', title: 'Vieni a cena?', da: 'Tag imod en invitation', who: 'Marco',
    setting: 'Marco inviterer dig hjem. I siger tu.',
    turns: `Sabato faccio una cena. Vieni?|På lørdag laver jeg middag. Kommer du?|Sig, at du meget gerne vil. Skal du tage noget med?|Con piacere! [Porto] qualcosa?|Med glæde! Skal jeg tage noget med?|Portare er «tage med», og her spørger man bare i presente: porto qualcosa?|con piacere=med glæde; porto=skal jeg tage med; qualcosa=noget|«Skal jeg …?» om et tilbud er ofte bare presente.|Volentieri! Devo portare qualcosa? // Volentieri! Cosa posso portare?
Il dolce, se vuoi.|Desserten, hvis du vil.|Sig, at du så laver en dansk kage.|Allora [faccio / preparo] un dolce danese.|Så laver jeg en dansk kage.|Faccio er «jeg laver». Om mad kan man også sige preparo.|allora=så; faccio=jeg laver; un dolce=en dessert; danese=dansk|Nationaliteten står efter.|Va bene, porto un dolce danese!
Fantastico! C’è qualcosa che non mangi?|Fantastisk! Er der noget, du ikke spiser?|Sig, at du spiser alt undtagen lever.|Mangio tutto, [tranne / eccetto] il fegato.|Jeg spiser alt undtagen lever.|«Undtagen» er tranne.|mangio=jeg spiser; tutto=alt; tranne=undtagen; il fegato=lever|Tranne + ting med artikel.|Mangio di tutto, ma non mi piace il fegato.
Neanche a me piace! Alle otto e mezza?|Det kan jeg heller ikke lide! Klokken halv ni?|Sig, at det passer perfekt. Hvem kommer ellers?|Perfetto. [Chi] altro viene?|Perfekt. Hvem kommer ellers?|«Hvem ellers» er chi altro.|perfetto=perfekt; chi altro=hvem ellers; viene=kommer|Chi tager verbet i ental.|Va benissimo! Chi viene?`,
    end: 'Giulia, Luca e i miei cugini. Sarà divertente!|Giulia, Luca og mine fætre og kusiner. Det bliver sjovt!',
    tip: 'Spiser man ude hos andre, er klokken otte tidligt. Kom gerne fem til ti minutter efter aftalt tid.',
  },
  {
    id: 'consiglio', photo: 'museo', title: 'Che cosa mi consigli?', da: 'Få råd om seværdigheder', who: 'Impiegata',
    setting: 'Du er på turistkontoret. I siger Lei.',
    turns: `Buongiorno! Che cosa Le interessa?|Goddag! Hvad interesserer Dem?|Sig, at du vil se noget mindre kendt.|Vorrei vedere [qualcosa] di meno conosciuto.|Jeg vil gerne se noget mindre kendt.|«Noget» + tillægsord kræver di: qualcosa di conosciuto.|vorrei=jeg vil gerne; vedere=se; qualcosa di=noget; meno=mindre; conosciuto=kendt|Qualcosa di + tillægsord i hankøn ental.|Qualcosa di particolare, per favore.
Conosce lo Spasimo? È una chiesa senza tetto.|Kender De lo Spasimo? Det er en kirke uden tag.|Sig nej, men at det lyder interessant.|No, ma [sembra / pare] interessante!|Nej, men det lyder interessant!|Sembra er «det ser ud til at være» og bruges også, hvor dansk siger «det lyder».|ma=men; sembra=det virker; interessante=interessant|Sembra + tillægsord.|No, non la conosco. Dov’è?
È alla Kalsa, a dieci minuti.|Det er i Kalsa, ti minutter herfra.|Spørg, om det er bedst at tage derhen om morgenen.|È [meglio] andarci la mattina?|Er det bedst at tage derhen om morgenen?|«Bedre» om noget, man gør, er meglio, ikke migliore. Ci er «derhen».|è meglio=er det bedre; andarci=tage derhen; la mattina=om morgenen|È meglio + grundform.|Quando è meglio andarci?
Sì, c’è meno gente.|Ja, der er færre mennesker.|Bed om et kort.|Perfetto. Mi [darebbe / dà / può dare] una cartina?|Perfekt. Vil De give mig et kort?|Darebbe er «ville De give»: høfligt. Dà er også i orden.|perfetto=perfekt; mi=mig; darebbe=ville De give; una cartina=et kort|Mi + verbum + ting.|Grazie! Ha una cartina?`,
    end: 'Eccola. Buona visita!|Her er det. Godt besøg!',
    tip: 'Consigliare tager dativ: mi consiglia un ristorante? betyder «kan De anbefale mig en restaurant?»',
  },
  {
    id: 'trasloco', photo: 'portone', title: 'Le chiavi di casa', da: 'Overtag en lejlighed', who: 'Proprietario',
    setting: 'Du får nøglerne til den lejlighed, du har lejet. I siger Lei.',
    turns: `Ecco le chiavi. Questa apre il portone.|Her er nøglerne. Den her åbner porten.|Spørg, hvad den anden er til.|E [l’altra] a cosa serve?|Og hvad er den anden til?|«Den anden» er l’altra, for la chiave er hunkøn.|e=og; l’altra=den anden; a cosa serve=hvad er den til|Servire a er «bruges til».|E quella? // A che cosa serve l’altra?
È per la cassetta della posta.|Den er til postkassen.|Spørg, hvor man smider skraldet ud.|Dove si [butta / getta] la spazzatura?|Hvor smider man skraldet ud?|Si butta er «man smider ud».|dove=hvor; si butta=smider man ud; la spazzatura=skraldet|Si + ental, fordi skraldet er ental.|Dove metto la spazzatura?
I bidoni sono in fondo alla strada.|Spandene står for enden af gaden.|Spørg, hvordan man tænder for vandvarmeren.|Come si [accende] lo scaldabagno?|Hvordan tænder man vandvarmeren?|At tænde er accendere, og at slukke er spegnere.|come=hvordan; si accende=tænder man; lo scaldabagno=vandvarmeren|Come si + verbum.|Come accendo lo scaldabagno?
Con questo pulsante. Lo spenga quando parte.|Med den her knap. Sluk den, når De rejser.|Sig okay, og at du skriver, hvis der er problemer.|Va bene. Le [scrivo] se c’è un problema.|Okay. Jeg skriver til Dem, hvis der er et problem.|Scrivo er «jeg skriver». Scrivere tager dativ, så «til Dem» er Le.|va bene=okay; le scrivo=jeg skriver til Dem; se=hvis; c’è=der er; un problema=et problem|Le + verbum + se …|D’accordo. La chiamo se c’è un problema.`,
    end: 'Certo. Si trovi bene!|Selvfølgelig. Hav det godt her!',
    tip: 'Le scrivo er dativ (til Dem), men La chiamo er akkusativ, for chiamare tager akkusativ.',
  },
  {
    id: 'lezione-prova', photo: 'incontro', title: 'Da quanto studi italiano?', da: 'Tal om at lære sprog', who: 'Insegnante',
    setting: 'Du er til første time på en sprogskole. I siger tu.',
    turns: `Da quanto tempo studi italiano?|Hvor længe har du læst italiensk?|Sig: i cirka et år.|[Da] circa un anno.|I cirka et år.|Du læser stadig, så det er da. Per bruges om en afsluttet periode.|da=i (siden); circa=cirka; un anno=et år|Da + periode, der stadig er i gang.|Studio italiano da un anno.
Complimenti! Perché hai cominciato?|Flot! Hvorfor begyndte du?|Sig: fordi du ville forstå folk i Palermo.|Perché [volevo] capire la gente a Palermo.|Fordi jeg ville forstå folk i Palermo.|Et ønske, der varede ved, står i imperfetto: volevo.|perché=fordi; volevo=jeg ville; capire=forstå; la gente=folk; a Palermo=i Palermo|Volevo + grundform.|Perché mi piace Palermo. // Per parlare con la gente.
Che cosa trovi più difficile?|Hvad synes du er sværest?|Sig, at pronominerne er sværere end verberne.|I pronomi sono più difficili [dei] verbi.|Pronominerne er sværere end verberne.|«End» foran et navneord er di. Di + i bliver til dei.|i pronomi=pronominerne; sono=er; più difficili=sværere; dei verbi=end verberne|Più + tillægsord + di.|I pronomi! // Per me i pronomi.
È normale. Parli con qualcuno?|Det er normalt. Taler du med nogen?|Sig, at du øver dig lidt hver dag.|Sì, mi [esercito / alleno] un po’ ogni giorno.|Ja, jeg øver mig lidt hver dag.|«At øve sig» er esercitarsi: mi esercito.|mi esercito=jeg øver mig; un po’=lidt; ogni giorno=hver dag|Ogni står altid med ental.|Sì, ogni giorno con il mio vicino.`,
    end: 'È il modo migliore!|Det er den bedste måde!',
    tip: 'Da quanto tempo + presente spørger til noget, der stadig er i gang. Dansk bruger førnutid: «har læst».',
  },
  {
    id: 'ballaro-street', photo: 'mercato', title: 'Che cosa è buono?', da: 'Smag på gademad', who: 'Venditore',
    setting: 'Du er på markedet med en ven. Sælgeren siger tu.',
    turns: `Assaggia! Le hai mai provate le arancine?|Smag! Har du nogensinde prøvet arancine?|Sig nej, det er første gang.|No, è la [prima volta].|Nej, det er første gang.|Volta er hunkøn: la prima volta.|è=det er; la prima volta=første gang|Ordenstallet står foran.|No, mai! // No, non le ho mai provate.
Al ragù o al burro?|Med kødsovs eller med smør og skinke?|Spørg, hvilken han bedst kan lide.|Quale ti [piace] di più?|Hvilken kan du bedst lide?|Quale er ental, så det er piace. «Mest» er di più.|quale=hvilken; ti piace=kan du lide; di più=mest|Ti piace di più er «du kan bedst lide».|Quale mi consigli?
Al ragù, senza dubbio.|Kødsovs, uden tvivl.|Sig, at du så tager to, en til din ven.|Allora ne [prendo] due, una per il mio amico.|Så tager jeg to, en til min ven.|Når der kommer et tal alene, skal ne med: ne prendo due.|allora=så; ne prendo due=jeg tager to (af dem); una=en; per il mio amico=til min ven|Ne + verbum + tal.|Due al ragù, per favore.
Attenzione, scottano!|Pas på, de er brandvarme!|Sig, at de er de bedste, du har smagt.|Sono le [migliori] che ho mai mangiato!|Det er de bedste, jeg nogensinde har spist!|«De bedste» er le migliori i flertal.|sono=det er; le migliori=de bedste; che=som; ho mai mangiato=jeg nogensinde har spist|Le migliori che … er «de bedste, som …».|Sono buonissime!`,
    end: 'Lo so! Torna domani!|Det ved jeg! Kom igen i morgen!',
    tip: 'I Palermo er de runde og hunkøn: l’arancina. I Catania er de spidse og hankøn: l’arancino. Sig det rigtige det rigtige sted!',
  },
  {
    id: 'viaggio-programma', photo: 'stazione', title: 'Facciamo una gita?', da: 'Planlæg en udflugt', who: 'Sara',
    setting: 'I taler om en udflugt på lørdag. I siger tu.',
    turns: `Sabato andiamo ad Agrigento?|Skal vi tage til Agrigento på lørdag?|Sig, at det ville være dejligt. Hvordan kommer I derhen?|[Sarebbe] bello! Come ci andiamo?|Det ville være dejligt! Hvordan kommer vi derhen?|Sarebbe er condizionale af essere: «det ville være».|sarebbe=det ville være; bello=dejligt; come=hvordan; ci andiamo=kommer vi derhen|Ci står for «til Agrigento».|Volentieri! Come ci arriviamo?
In treno, ci vogliono circa due ore.|Med tog, det tager cirka to timer.|Spørg, om I skal købe billetterne på forhånd.|[Dobbiamo] comprare i biglietti prima?|Skal vi købe billetterne på forhånd?|Dobbiamo er vi-formen af dovere.|dobbiamo=skal vi; comprare=købe; i biglietti=billetterne; prima=på forhånd|Dobbiamo + grundform.|È meglio comprare i biglietti prima?
Li compro io online.|Jeg køber dem på nettet.|Sig, at du så tager mad med.|Allora io [porto / preparo] il pranzo.|Så tager jeg frokosten med.|Io porto er «jeg tager med». Io er med, fordi du stiller dig over for Sara: hun køber billetterne.|allora=så; io porto=jeg tager med; il pranzo=frokosten|Subjektet siges kun for at fremhæve.|E io penso al pranzo.
Porta anche un cappello: non c’è ombra!|Tag også en hat med: der er ingen skygge!|Sig, at du ikke glemmer det. Hvor mødes I?|Non lo [dimentico / scordo]. Dove ci troviamo?|Det glemmer jeg ikke. Hvor mødes vi?|Dimentico er «jeg glemmer». Lo er «det».|non lo dimentico=jeg glemmer det ikke; dove=hvor; ci troviamo=mødes vi|Ci troviamo er «vi finder hinanden».|Va bene! Dove ci vediamo?`,
    end: 'In stazione, alle otto. Puntuale!|På stationen klokken otte. Præcis!',
    tip: 'Ad i stedet for a bruges tit foran et ord, der begynder med a: ad Agrigento.',
  },
  {
    id: 'regalo', photo: 'toejbutik', title: 'Un regalo per mia madre', da: 'Find en gave', who: 'Commessa',
    setting: 'Du leder efter en gave. I siger Lei.',
    turns: `Posso consigliarLe qualcosa?|Kan jeg anbefale Dem noget?|Sig, at du leder efter en gave til din mor.|Sì, cerco un regalo per [mia] madre.|Ja, jeg leder efter en gave til min mor.|Familie i ental er uden artikel: mia madre.|cerco=jeg leder efter; un regalo=en gave; per=til; mia madre=min mor|Per + mia madre.|Cerco qualcosa per mia madre.
Che cosa le piace?|Hvad kan hun lide?|Sig, at hun elsker farver.|Le [piacciono] i colori.|Hun kan lide farver.|Farver er flertal: piacciono. Le er «hende» i dativ.|le piacciono=hun kan lide; i colori=farver|Le + piacciono + flertal.|Adora i colori. // Ama i colori.
Questa ceramica è fatta a mano qui in Sicilia.|Den her keramik er lavet i hånden her på Sicilien.|Sig, at den er smuk. Kan du sende den til Danmark?|È bellissima! Si può [spedire / mandare] in Danimarca?|Den er smuk! Kan man sende den til Danmark?|At sende en pakke er spedire.|è bellissima=den er meget smuk; si può=kan man; spedire=sende; in Danimarca=til Danmark|Si può + grundform.|Che bella! La potete spedire in Danimarca?
Certo. Le faccio un pacchetto regalo?|Selvfølgelig. Skal jeg pakke den ind?|Sig ja tak, og om hun kan fjerne prisen.|Sì, grazie. Può [togliere / levare] il prezzo?|Ja tak. Kan De fjerne prisen?|At fjerne er togliere.|può=kan De; togliere=fjerne; il prezzo=prisen|Può + grundform.|Sì, grazie, e senza il prezzo, per favore.`,
    end: 'Già fatto! Sua madre sarà contenta.|Det er allerede gjort! Deres mor bliver glad.',
    tip: 'Le piace betyder både «hun kan lide» og «De kan lide». Sammenhængen viser, hvem det er.',
  },
])
