import { topics } from './types'

export const A1 = topics('A1', [
  {
    id: 'plurale', title: 'Flertal: reglerne og undtagelserne', sub: 'amico → amici, parco → parchi, uovo → uova',
    short: 'Dansk sætter «-er» eller «-e» bagpå. Italiensk skifter den sidste vokal ud. Hvilken det bliver, afhænger af endelsen i ental.',
    steps: ['Ender ordet på -o eller -e, bliver det -i: libro → libri, cane → cani.', 'Ender et hunkønsord på -a, bliver det -e: casa → case.', 'Ender det på -ca eller -ga, skal der et h ind, så lyden holdes: amica → amiche.', 'Har ordet accent til sidst, eller ender det på en konsonant, ændrer det sig ikke: due caffè, due bar.'],
    table: `Ental|Flertal|Eksempel
-o|-i|treno → treni
-a (hunkøn)|-e|strada → strade
-e|-i|notte → notti
-ca, -ga|-che, -ghe|barca → barche
-co, -go|oftest -chi, -ghi|parco → parchi
-io|-i|negozio → negozi
accent eller konsonant|uændret|città → città`,
    examples: `due treni|to tog
tre strade|tre gader
Le notti sono fredde.|Nætterne er kolde.`,
    more: [
      'Hankønsord på -a får -i: il problema → i problemi.',
      'Nogle ord på -co får -ci: amico → amici, medico → medici.',
      'Nogle få skifter køn i flertal: l’uovo → le uova, il braccio → le braccia, il dito → le dita.',
      'Helt uregelmæssige: l’uomo → gli uomini. Forkortede ord er uændrede: la foto → le foto.',
      'Ender ordet på -cia eller -gia med konsonant foran, falder i’et væk: arancia → arance.',
    ],
    ex: `Jeg læser to bøger. (libro)|Leggo due ___.|libri|Ord på -o får -i i flertal: libro → libri.
Der er tre huse. (casa)|Ci sono tre ___.|case|Hunkønsord på -a får -e: casa → case.
De har to hunde. (cane)|Hanno due ___.|cani|Ord på -e får -i, uanset køn: cane → cani.
Jeg har mange veninder. (amica)|Ho molte ___.|amiche|Der skal et h ind foran e for at holde k-lyden: amica → amiche.
Mine venner bor i Rom. (amico)|I miei ___ abitano a Roma.|amici|Amico er en af undtagelserne på -co: amici, med blød lyd og uden h.
To kaffe, tak! (caffè)|Due ___, per favore!|caffè|Ord med accent på sidste vokal ændrer sig ikke: due caffè.
Butikkerne er åbne. (negozio)|I ___ sono aperti.|negozi|Ord på -io får kun ét i, når trykket ikke ligger på i’et: negozio → negozi.
Vi har store problemer. (problema)|Abbiamo grandi ___.|problemi|Problema er hankøn, selv om det ender på -a. Så bliver det -i: problemi.
Jeg køber seks æg. (uovo)|Compro sei ___.|uova|Uovo er uregelmæssigt: l’uovo er hankøn i ental, men le uova er hunkøn i flertal.
Mændene spiller kort. (uomo)|Gli ___ giocano a carte.|uomini|Uomo er uregelmæssigt: l’uomo → gli uomini.
Der er to strande. (spiaggia)|Ci sono due ___.|spiagge|-gia efter konsonant bliver til -ge: spiagge.
To lange gader. (strada)|Due ___ lunghe.|strade|-a bliver til -e: strade.
Aviserne er på bordet. (giornale)|I ___ sono sul tavolo.|giornali|-e bliver til -i: giornali.
Der er mange parker i byen. (parco)|In città ci sono molti ___.|parchi|-co bliver oftest til -chi: parchi.
To hoteller ved havet. (albergo)|Due ___ sul mare.|alberghi|-go bliver oftest til -ghi: alberghi.
Lægerne er på hospitalet. (medico)|I ___ sono in ospedale.|medici|Medico er en undtagelse uden h: medici.
Hænderne er kolde. (mano)|Le ___ sono fredde.|mani|La mano er hunkøn på -o, og flertal er le mani.
Mine fingre gør ondt. (dito)|Mi fanno male le ___.|dita|Il dito skifter køn i flertal: le dita.`,
  },
  {
    id: 'aggettivi', title: 'Tillægsord: rød, stor, glad', sub: 'rosso, rossa, rossi, rosse',
    short: 'Et tillægsord fortæller, hvordan noget er. Det retter sig efter det, det beskriver, og står som regel bagefter: una casa bianca.',
    steps: ['Find det, der beskrives. Er det hankøn eller hunkøn, én eller flere?', 'Ender tillægsordet på -o, har det fire former: -o, -a, -i, -e.', 'Ender det på -e, har det kun to: -e i ental og -i i flertal.'],
    table: `Slags|Hankøn|Hunkøn
på -o, ental|piccolo|piccola
på -o, flertal|piccoli|piccole
på -e, ental|felice|felice
på -e, flertal|felici|felici`,
    examples: `una borsa piccola|en lille taske
due ragazze felici|to glade piger
I negozi sono chiusi.|Butikkerne er lukkede.`,
    more: [
      'Er der både mænd og kvinder, bruger man hankøn flertal: Luca e Anna sono stanchi.',
      'Nogle få korte ord står tit foran: bello, buono, grande, piccolo, nuovo, vecchio, bravo.',
      'Farver på -a og fremmede farver ændrer sig ikke: rosa, viola, blu.',
      'Ord på -co og -go får h i hunkøn flertal: bianche, lunghe.',
      'Nationaliteter skrives med lille: danese, italiano.',
    ],
    ex: `Bilen er rød. (rosso)|La macchina è ___.|rossa|Macchina er hunkøn ental, så rosso bliver til rossa.
Vinduerne er åbne. (aperto)|Le finestre sono ___.|aperte|Finestre er hunkøn flertal: aperte.
Jeg bor i et stort hus. (grande)|Abito in una casa ___.|grande|Grande ender på -e og er ens i hankøn og hunkøn ental.
Gaderne er lange. (lungo)|Le strade sono ___.|lunghe|Strade er hunkøn flertal. H’et holder g hårdt foran e: lunghe.
Bøgerne er interessante. (interessante)|I libri sono ___.|interessanti|Ord på -e får -i i flertal: interessanti.
Luca og Maria er trætte. (stanco)|Luca e Maria sono ___.|stanchi|En mand og en kvinde sammen giver hankøn flertal: stanchi, med h for at holde k-lyden.
Jeg vil gerne have en kold øl. (freddo)|Vorrei una birra ___.|fredda|Birra er hunkøn ental: fredda. Tillægsordet står efter navneordet.
Maria er dansk. (danese)|Maria è ___.|danese|Danese ender på -e og er ens for mænd og kvinder.
Skoene er hvide. (bianco)|Le scarpe sono ___.|bianche|Scarpe er hunkøn flertal. Der skal h til for at holde k-lyden: bianche.
Priserne er høje. (alto)|I prezzi sono ___.|alti|Prezzi er hankøn flertal: alti.
Gaderne er smalle. (stretto)|Le strade sono ___.|strette|Strade er hunkøn flertal: strette.
Det er en dansk avis. (danese)|È un giornale ___.|danese|Ord på -e er ens i hankøn og hunkøn: danese.
Mine sko er beskidte. (sporco)|Le mie scarpe sono ___.|sporche|Scarpe er hunkøn flertal, og h holder k-lyden: sporche.
Drengene er flinke. (gentile)|I ragazzi sono ___.|gentili|-e bliver til -i i flertal: gentili.
To hvide skjorter. (bianco)|Due camicie ___.|bianche|Camicie er hunkøn flertal, og h holder k-lyden: bianche.
Min far og min mor er glade. (contento)|Mio padre e mia madre sono ___.|contenti|En blandet gruppe er hankøn flertal: contenti.`,
  },
  {
    id: 'questo-quello', title: 'Den her og den der', sub: 'questo og quello',
    short: 'Questo er «den her», tæt på dig. Quello er «den der», længere væk. Begge retter sig efter det, man peger på.',
    steps: ['Tæt på: questo, questa, questi, queste.', 'Længere væk foran et navneord: quello bøjes som artiklen. Il → quel, lo → quello, la → quella, l’ → quell’, i → quei, gli → quegli, le → quelle.', 'Står ordet alene, er der kun fire former: quello, quella, quelli, quelle.'],
    table: `#Foran et navneord
Artikel|Den her|Den der
il mare|questo mare|quel mare
lo sport|questo sport|quello sport
l’albergo|quest’albergo|quell’albergo
la porta|questa porta|quella porta
i piatti|questi piatti|quei piatti
gli anni|questi anni|quegli anni
le chiavi|queste chiavi|quelle chiavi`,
    examples: `Questa porta è chiusa.|Den her dør er lukket.
Quel piatto è buono.|Den ret dér er god.
Preferisco quelli.|Jeg foretrækker dem dér.`,
    more: [
      'Foran vokal i ental kan questo og questa forkortes til quest’. Man må også skrive questo fuldt ud.',
      '«Det her er …» retter sig efter det, man præsenterer: questa è mia sorella.',
      'Man kan forstærke med qui og lì: questo qui, quello lì.',
      'Om en periode, man er i, bruger man questo: questa settimana (i denne uge). Stamattina, stasera og stanotte er sammentrækninger af questa.',
      'Quello che betyder «det, som»: fai quello che vuoi.',
    ],
    ex: `Den her vin er god.|___ vino è buono.|questo|Vino er hankøn ental, og vinen er tæt på: questo.
Den her gade er smal.|___ strada è stretta.|questa|Strada er hunkøn ental: questa.
De her pladser er ledige.|___ posti sono liberi.|questi|Posti er hankøn flertal: questi.
De her appelsiner er søde.|___ arance sono dolci.|queste|Arance er hunkøn flertal: queste. I flertal er der ingen apostrof.
Den her lejlighed er lys. (appartamento)|___ è luminoso.|quest'appartamento / questo appartamento|Foran vokal i ental kan questo forkortes: quest'appartamento. Questo appartamento er også rigtigt.
Der er mange kager, men jeg tager den her.|Ci sono molte torte, ma prendo ___.|questa / questa qui / questa qua|Questa står alene, men retter sig stadig efter torta, der er hunkøn ental.
Det her er let.|___ è facile.|questo|Når «det her» ikke er en bestemt ting, bruges hankøn ental: questo.
Det her er mine venner.|___ sono i miei amici.|questi|«Det her» retter sig efter dem, man præsenterer: amici er hankøn flertal, altså questi.
Det her er min kone.|___ è mia moglie.|questa|«Det her» retter sig efter den, man præsenterer: moglie er hunkøn, altså questa.
Den der bar er lukket.|___ bar è chiuso.|quel|Quello følger artiklen foran et navneord: il bar → quel bar.
Den der kirke er gammel.|___ chiesa è antica.|quella|La chiesa → quella chiesa.
Den der rygsæk er min.|___ zaino è mio.|quello|Lo zaino → quello zaino.
De der drenge er italienere.|___ ragazzi sono italiani.|quei|I ragazzi → quei ragazzi.
De der studerende taler dansk.|___ studenti parlano danese.|quegli|Gli studenti → quegli studenti.
De der billeder er smukke.|___ foto sono belle.|quelle|Le foto → quelle foto. Foto er hunkøn og ændrer sig ikke.
Det der træ er meget højt. (albero)|___ è molto alto.|quell'albero|L’albero → quell'albero, med apostrof foran vokal.
Jeg tager ikke den her vin, men den der.|Non prendo questo vino, prendo ___.|quello / quello lì / quello là|Her står quello alene og har kun fire former. Vino er hankøn ental: quello, ikke quel.
De her sko er dyre. Dem der er billige.|Queste scarpe sono care. ___ sono economiche.|quelle / quelle lì / quelle là|Quelle står alene og retter sig efter scarpe, der er hunkøn flertal.
Den der mand er min lærer. (uomo)|___ è il mio insegnante.|quell'uomo|L’uomo → quell'uomo, med apostrof foran vokal.
Den der ø er smuk. (isola)|___ è bella.|quell'isola|L’isola → quell'isola, også i hunkøn.
De der nøgler er mine.|___ chiavi sono mie.|quelle|Le chiavi → quelle chiavi.
De der træer er gamle.|___ alberi sono vecchi.|quegli|Gli alberi → quegli alberi.
Jeg vil gerne have den her is.|Vorrei ___ gelato.|questo|Gelato er hankøn ental: questo.
De her æbler er gode.|___ mele sono buone.|queste|Mele er hunkøn flertal: queste.`,
  },
  {
    id: 'verbi-tre', title: 'Verber i presente: tre grupper', sub: '-are, -ere, -ire og finisco',
    short: 'Et verbum ender på -are, -ere eller -ire. Skær endelsen af, og sæt personens endelse på. Så kan du bøje langt de fleste verber.',
    steps: ['Skær -are, -ere eller -ire af: lavor-, ved-, part-.', 'Jeg får altid -o, du altid -i og vi altid -iamo.', 'Mange verber på -ire får -isc- ind foran endelsen, undtagen ved vi og I.', 'Lær sammen med verbet, om det er som partire eller som finire.'],
    table: `Person|lavorare|vedere|partire|finire
io|lavoro|vedo|parto|finisco
tu|lavori|vedi|parti|finisci
lui, lei|lavora|vede|parte|finisce
noi|lavoriamo|vediamo|partiamo|finiamo
voi|lavorate|vedete|partite|finite
loro|lavorano|vedono|partono|finiscono`,
    examples: `Lavoro in centro.|Jeg arbejder i centrum.
Il film finisce tardi.|Filmen slutter sent.
Partono domani.|De rejser i morgen.`,
    more: [
      'Som finire: capire, preferire, pulire, spedire, costruire.',
      'Som partire: dormire, aprire, sentire, offrire, seguire.',
      'Verber på -care og -gare får h foran i: cerchi, cerchiamo, paghi, paghiamo.',
      'Verber på -iare har kun ét i: mangi, mangiamo, studi.',
      'Trykket i «de»-formen ligger tidligt: laVOrano, PARtono.',
    ],
    ex: `Jeg arbejder på et kontor. (lavorare)|___ in un ufficio.|lavoro|Jeg får altid -o: lavorare → lavoro.
Bor du i Palermo? (abitare)|___ a Palermo?|abiti|Du får altid -i: abitare → abiti.
Hun ser havet fra vinduet. (vedere)|___ il mare dalla finestra.|vede|Hun får -e ved verber på -ere: vede.
Vi spiser klokken otte. (mangiare)|___ alle otto.|mangiamo|Vi får altid -iamo. Mangiare har i forvejen et i, så der kommer ikke et mere: mangiamo.
Forstår du italiensk? (capire)|___ l’italiano?|capisci|Capire er et af verberne med -isc-: capisci.
Filmen slutter klokken ti. (finire)|Il film ___ alle dieci.|finisce|Finire får -isc- ved han, hun og ting: finisce.
Vi foretrækker toget. (preferire)|___ il treno.|preferiamo|Ved vi er der ikke -isc-: preferiamo.
Børnene sover. (dormire)|I bambini ___.|dormono|Dormire er uden -isc-, og «de» får -ono: dormono.
Leder du efter noget? (cercare)|___ qualcosa?|cerchi|Foran i skal der h til for at holde k-lyden: cerchi.
Hvad tager I? (prendere)|Che cosa ___?|prendete|I får -ete ved verber på -ere: prendete.
De taler for hurtigt. (parlare)|___ troppo veloce.|parlano|De får -ano ved verber på -are: parlano.
Betaler du med kort? (pagare)|___ con la carta?|paghi|Foran i skal der h til for at holde g hårdt: paghi.
Hvor arbejder I? (lavorare)|Dove ___?|lavorate|I får -ate ved verber på -are: lavorate.
Arbejder du i morgen? (lavorare)|___ domani?|lavori|Du får altid -i: lavori.
Marta arbejder på et hotel. (lavorare)|Marta ___ in un albergo.|lavora|Hun får -a ved verber på -are: lavora.
Vi arbejder sammen. (lavorare)|___ insieme.|lavoriamo|Vi får altid -iamo: lavoriamo.
Jeg ser ikke skiltet. (vedere)|Non ___ il cartello.|vedo|Jeg får altid -o: vedo.
Kan du se havet? (vedere)|___ il mare?|vedi|Du får altid -i: vedi. Italiensk siger bare «ser du».
Vi ser vores venner på lørdag. (vedere)|Sabato ___ i nostri amici.|vediamo|Vi får altid -iamo: vediamo.
Ser I kirken? (vedere)|___ la chiesa?|vedete|I får -ete ved verber på -ere: vedete.
De ser en film. (vedere)|___ un film.|vedono|De får -ono ved verber på -ere: vedono.
Jeg rejser i morgen. (partire)|___ domani.|parto|Jeg får altid -o: parto.
Hvornår rejser du? (partire)|Quando ___?|parti|Du får altid -i: parti.
Toget kører klokken ni. (partire)|Il treno ___ alle nove.|parte|Han, hun og ting får -e ved verber på -ire: parte.
Vi rejser i aften. (partire)|___ stasera.|partiamo|Vi får altid -iamo: partiamo.
Hvornår rejser I? (partire)|Quando ___?|partite|I får -ite ved verber på -ire: partite.
Turisterne rejser på søndag. (partire)|I turisti ___ domenica.|partono|De får -ono ved verber på -ire: partono.
Jeg er færdig klokken fem. (finire)|___ alle cinque.|finisco|Finire får -isc- i jeg-formen: finisco.
Hvornår er du færdig? (finire)|A che ora ___?|finisci|Finire får -isc- i du-formen: finisci.
Vi er færdige om ti minutter. (finire)|___ tra dieci minuti.|finiamo|Ved vi er der ikke -isc-: finiamo.
Hvornår er I færdige? (finire)|A che ora ___?|finite|Ved I er der ikke -isc-: finite.
Timerne slutter klokken to. (finire)|Le lezioni ___ alle due.|finiscono|De får -isc- og -ono: finiscono.
Jeg gør rent i dag. (pulire)|Oggi ___ la casa.|pulisco|Pulire går som finire: pulisco.
Vi betaler regningen. (pagare)|___ il conto.|paghiamo|Foran i skal der h til for at holde g hårdt: paghiamo.
Vi leder efter et hotel. (cercare)|___ un albergo.|cerchiamo|Foran i skal der h til for at holde k-lyden: cerchiamo.
Jeg sover dårligt. (dormire)|___ male.|dormo|Dormire går som partire, uden -isc-: dormo.`,
  },
  {
    id: 'ce', title: 'Der er: c’è og ci sono', sub: 'Noget findes et sted',
    short: '«Der er» hedder c’è om én ting og ci sono om flere. Dansk bruger det samme i begge tilfælde.',
    steps: ['Tæl det, der er: én eller flere?', 'Én: c’è. Flere: ci sono.', 'Skal det være «ikke», står non foran: non c’è.', 'Spørger du, hvor en bestemt ting er, bruger du bare è eller sono: dov’è il bagno?'],
    table: `Dansk|Én|Flere
der er|c’è|ci sono
der er ikke|non c’è|non ci sono
er der?|c’è?|ci sono?
der var|c’era|c’erano`,
    examples: `C’è un bar in piazza.|Der er en bar på pladsen.
Ci sono molti turisti.|Der er mange turister.
Non c’è tempo.|Der er ikke tid.`,
    more: ['C’è kan også betyde, at nogen er til stede: C’è Marco? (er Marco der?)', 'Ord i ental, der betyder mange, tager c’è: c’è molta gente.', '«Hvad er der i vejen?» hedder che cosa c’è?', 'È uden ci fortæller, hvordan noget er: il bar è chiuso.'],
    ex: `Der er en bar på hjørnet.|___ un bar all’angolo.|c'è|Én bar: c'è, som er ci + è.
Der er to hoteller i gaden.|___ due alberghi nella via.|ci sono|To hoteller er flertal: ci sono.
Er der en læge?|___ un medico?|c'è|Én læge: c'è. Spørgsmålet har samme ordstilling.
Der er ikke nogen problemer.|Non ___ problemi.|ci sono|Problemi er flertal: non ci sono.
Der er mange mennesker i dag.|___ molta gente oggi.|c'è|La gente er ental på italiensk, selv om det er mange: c'è.
Er der stadig billetter?|___ ancora biglietti?|ci sono|Biglietti er flertal: ci sono.
Der er ikke mere mælk.|Non ___ più latte.|c'è|Mælk kan ikke tælles og er ental: non c'è.
Der er en dansk og to italienere.|___ un danese e due italiani.|ci sono / c'è|Tilsammen er de flere: ci sono. I tale siger mange også c'è, når det første er ental.
Undskyld, er Paolo der?|Scusi, ___ Paolo?|c'è|Her spørger man, om nogen er til stede: c'è.
Restauranten er lukket. (er der?)|Il ristorante ___ chiuso.|è|Her fortælles, hvordan restauranten er. Så er det bare è, uden ci.
Der var en gang en konge. (eventyr)|___ una volta un re.|c'era|Om fortiden siger man c'era om én ting. Sådan begynder alle eventyr.
Der var mange mennesker. (persone)|___ molte persone.|c'erano|Om fortiden siger man c'erano om flere.
Er der nogen? (ordret «hvem er der»)|Chi ___?|c'è|Chi er ental: chi c'è?
Der er fem kirker i kvarteret.|Nel quartiere ___ cinque chiese.|ci sono|Fem kirker er flertal: ci sono.`,
  },
  {
    id: 'modali', title: 'Kan, skal, vil', sub: 'potere, dovere, volere og sapere',
    short: 'De tre verber står foran et andet verbum i grundform, som på dansk: posso entrare (jeg kan komme ind).',
    steps: ['Vælg verbet: potere = kan eller må, dovere = skal, volere = vil.', 'Bøj det efter personen.', 'Sæt det næste verbum i grundform, uden ord imellem.', 'Er det noget, man har lært, hedder «kan» sapere: so nuotare.'],
    table: `Person|potere|dovere|volere|sapere
io|posso|devo|voglio|so
tu|puoi|devi|vuoi|sai
lui, lei|può|deve|vuole|sa
noi|possiamo|dobbiamo|vogliamo|sappiamo
voi|potete|dovete|volete|sapete
loro|possono|devono|vogliono|sanno`,
    examples: `Posso entrare?|Må jeg komme ind?
Dobbiamo partire.|Vi skal af sted.
Sai nuotare?|Kan du svømme?`,
    more: [
      '«Må» hedder potere, når man har lov. «Må ikke» er non potere.',
      '«Skal» om en plan hedder ikke dovere: domani vado a Roma (jeg skal til Rom i morgen).',
      'Voglio er meget direkte. I en butik siger man vorrei.',
      'Sapere er at vide noget. At kende en person eller et sted hedder conoscere: conosco Anna.',
    ],
    ex: `Må jeg åbne vinduet?|___ aprire la finestra?|posso|At have lov er potere, og jeg = posso.
Vi skal købe billetter.|___ comprare i biglietti.|dobbiamo|Noget nødvendigt er dovere, og vi = dobbiamo.
Vil du komme med os?|___ venire con noi?|vuoi|At ville er volere, og du = vuoi.
Hun kan ikke komme i aften.|Stasera non ___ venire.|può|Hun har ikke mulighed for det: potere, og hun = può. Husk accenten.
Kan du lave mad?|___ cucinare?|sai|Det er noget, man har lært: sapere, og du = sai. Puoi cucinare? ville betyde «har du mulighed for at lave mad?»
De vil ikke vente.|Non ___ aspettare.|vogliono|At ville er volere, og de = vogliono.
I skal dreje til venstre.|___ girare a sinistra.|dovete|Noget nødvendigt er dovere, og I = dovete.
Jeg ved ikke, hvor han bor.|Non ___ dove abita.|so|At vide er sapere, og jeg = so. So har ingen accent.
Kan vi betale med kort?|___ pagare con la carta?|possiamo|Her spørger man, om det er muligt: potere, og vi = possiamo.
Jeg skal stå tidligt op.|___ alzarmi presto.|devo|Noget nødvendigt er dovere, og jeg = devo.
De kan ikke svømme.|Non ___ nuotare.|sanno|At svømme er noget, man lærer: sapere, og de = sanno, med to n’er.
Kender du Palermo? (conoscere)|___ Palermo?|conosci|Et sted eller en person «kender» man: conoscere, og du = conosci. Sapere er at vide noget.
Kan du hjælpe mig?|Mi ___ aiutare?|puoi|At kunne i betydningen «har du mulighed for» er potere, og du = puoi.
Ja, I må gerne blive her.|Sì, ___ stare qui.|potete|At have lov er potere, og I = potete.
Børnene må ikke gå ind.|I bambini non ___ entrare.|possono|Ikke have lov er non potere, og de = possono.
Du skal stemple billetten.|___ convalidare il biglietto.|devi|Noget nødvendigt er dovere, og du = devi.
Paolo skal arbejde på lørdag.|Paolo ___ lavorare sabato.|deve|Noget nødvendigt er dovere, og han = deve.
De skal vente en time.|___ aspettare un’ora.|devono|Noget nødvendigt er dovere, og de = devono.
Jeg vil lære italiensk.|___ imparare l’italiano.|voglio|At ville er volere, og jeg = voglio.
Anna vil købe et hus.|Anna ___ comprare una casa.|vuole|At ville er volere, og hun = vuole.
Vi vil se Etna.|___ vedere l’Etna.|vogliamo|At ville er volere, og vi = vogliamo.
Vil I spise ude?|___ mangiare fuori?|volete|At ville er volere, og I = volete.
Luca kan spille klaver. (har lært det)|Luca ___ suonare il pianoforte.|sa|Noget, man har lært, er sapere, og han = sa. Uden accent.
Vi ved det ikke.|Non lo ___.|sappiamo|At vide er sapere, og vi = sappiamo med to p’er.
Ved I, hvor stationen er?|___ dov’è la stazione?|sapete|At vide er sapere, og I = sapete.`,
  },
  {
    id: 'ore', title: 'Klokken og datoen', sub: 'sono le tre, il due maggio',
    short: 'Klokken er flertal på italiensk, fordi man tænker på timerne: sono le tre. Kun klokken et er ental: è l’una.',
    steps: ['Sig timen med le: sono le nove.', 'Læg minutterne til med e: sono le nove e venti.', 'Er der under en halv time til næste time, kan du trække fra med meno: sono le dieci meno dieci.', 'Datoen er et almindeligt tal med il: il dodici marzo.'],
    table: `Klokken|Italiensk
3.00|sono le tre
1.00|è l’una
4.15|sono le quattro e un quarto
5.30|sono le cinque e mezza
6.45|sono le sette meno un quarto
12.00|è mezzogiorno
24.00|è mezzanotte`,
    examples: `Che ore sono?|Hvad er klokken?
Il treno parte alle sei e venti.|Toget kører klokken tyve over seks.
Oggi è il nove gennaio.|I dag er det den niende januar.`,
    more: [
      '«Klokken otte» om, hvornår noget sker, er alle otto. Klokken et er all’una.',
      'Halv ni er otte og en halv på italiensk: sono le otto e mezza. Pas på, for dansk tæller den anden vej.',
      'Kun den første i måneden er et ordenstal: il primo maggio.',
      'I køreplaner bruger man 24 timer: alle diciotto.',
      'Måneder og ugedage skrives med lille.',
    ],
    ex: `Klokken er tre.|___ le tre.|sono|Timerne er flertal: sono le tre.
Klokken er et.|___ l’una.|è|Kun klokken et er ental: è l’una.
Klokken er halv ni.|Sono le ___ e mezza.|otto|Italiensk siger «otte og en halv»: le otto e mezza. Dansk tæller frem mod ni.
Klokken er kvart over fire.|Sono le quattro e ___.|un quarto / quindici|«Kvart over» er e un quarto. Man kan også sige e quindici.
Klokken er kvart i syv.|Sono le sette ___ un quarto.|meno|«I» er meno, altså minus: le sette meno un quarto.
Hvad er klokken?|Che ___ sono?|ore|Che ore sono? Man kan også sige che ora è?
Det er middag, klokken tolv.|È ___.|mezzogiorno|Klokken tolv om dagen hedder mezzogiorno, og verbet står i ental.
I dag er det den femte maj. (5)|Oggi è il ___ maggio.|cinque|Datoen er et almindeligt tal, ikke «femte»: il cinque maggio.
Det er den første juni.|È il ___ giugno.|primo|Den første er undtagelsen, hvor man bruger ordenstal: il primo giugno.
Toget kører klokken et.|Il treno parte ___una.|all'|A + l’ bliver til all': all'una. De andre timer har alle: alle due.
Klokken er ti minutter over ni.|Sono le nove e ___.|dieci|Minutterne lægges til med e: le nove e dieci.
Klokken er tyve minutter over tre.|Sono le tre e ___.|venti|Minutterne lægges til med e: le tre e venti.
Klokken er fem minutter i otte.|Sono le otto meno ___.|cinque|«I» er meno: le otto meno cinque.
Klokken er femogtyve minutter over seks.|Sono le sei e ___.|venticinque|Minutterne lægges til med e: venticinque.
Klokken er halv et.|È mezzogiorno e ___.|mezzo / mezza|Italiensk siger «middag og en halv». Man kan også sige mezzogiorno e mezza.
Klokken er halv to.|È l’una e ___.|mezza / mezzo / trenta|Italiensk siger «et og en halv»: l'una e mezza.
Klokken er præcis tolv om natten.|È ___.|mezzanotte|Klokken tolv om natten hedder mezzanotte og er ental.
Hvad tid begynder filmen?|___ comincia il film?|a che ora|«Hvad tid» om, hvornår noget sker, er a che ora.
Filmen begynder klokken ni.|Il film comincia ___ nove.|alle|A + le = alle: alle nove.
Jeg arbejder fra ni til fem.|Lavoro ___ nove alle cinque.|dalle|Hele perioden er da … a, og da + le = dalle.
Jeg er født den tredje april.|Sono nato ___ tre aprile.|il|Datoen får il og intet ord for «den … i»: il tre aprile.
Hvilken dag er det i dag?|Che ___ è oggi?|giorno|Man spørger med giorno: Che giorno è oggi?
I dag er det mandag den ottende.|Oggi è lunedì ___.|otto|Med ugedagen foran falder il væk, og datoen er et almindeligt tal: lunedì otto.`,
  },
  {
    id: 'molto', title: 'Meget, mange, lidt', sub: 'molto, poco, troppo, tanto',
    short: 'Molto betyder både «meget» og «mange». Foran et navneord bøjes det. Foran et tillægsord eller efter et verbum ændrer det sig ikke.',
    steps: ['Kommer der et navneord efter? Så ret endelsen efter det: molti libri, molta acqua.', 'Kommer der et tillægsord? Så er det altid molto: molto bella.', 'Hører det til et verbum? Så er det også altid molto: lavora molto.', 'Poco, troppo og tanto gør på samme måde.'],
    table: `Foran navneord|Dansk|Foran tillægsord|Dansk
molto pane|meget brød|molto caro|meget dyr
molta pasta|meget pasta|molto cara|meget dyr
molti turisti|mange turister|molto cari|meget dyre
molte barche|mange både|molto care|meget dyre`,
    examples: `Ho pochi soldi.|Jeg har få penge.
La pasta è troppo salata.|Pastaen er for salt.
Dormi poco.|Du sover for lidt.`,
    more: ['Poco uden artikel er «for lidt» eller «ikke ret meget». Un po’ di er «lidt»: un po’ di zucchero.', 'Troppo er «for meget» og «for»: troppo tardi.', 'Poche har h, for at k-lyden holdes: poche persone.', 'Molto bene er «meget godt».'],
    ex: `Jeg har mange venner.|Ho ___ amici.|molti / tanti|Amici er hankøn flertal, så molto bliver til molti.
Huset er meget smukt.|La casa è ___ bella.|molto / tanto|Foran et tillægsord ændrer ordet sig ikke: molto bella, ikke molta.
Der er mange kirker i Palermo.|A Palermo ci sono ___ chiese.|molte / tante|Chiese er hunkøn flertal: molte.
De arbejder meget.|Lavorano ___.|molto / tanto|Efter et verbum er det altid molto.
Der er for mange biler.|Ci sono ___ macchine.|troppe|«For mange» er troppo, og macchine er hunkøn flertal: troppe.
Der er få mennesker på stranden. (persone)|In spiaggia ci sono ___ persone.|poche|Persone er hunkøn flertal. H’et holder k-lyden: poche.
Kaffen er for varm.|Il caffè è ___ caldo.|troppo|Foran et tillægsord betyder troppo «for» og ændrer sig ikke.
Vi har ikke meget tid.|Non abbiamo ___ tempo.|molto / tanto|Tempo er hankøn ental: molto tempo.
Lidt vand, tak.|Un ___ d’acqua, per favore.|po'|«Lidt af noget» er un po' di. Apostroffen viser, at poco er forkortet.
Skoene er meget dyre.|Le scarpe sono ___ care.|molto / tanto|Care er et tillægsord, så molto ændrer sig ikke, selv om skoene er flertal.
Jeg spiser meget frugt.|Mangio ___ frutta.|molta / tanta|Frutta er hunkøn ental: molta.
Jeg har lidt tid. (kun lidt)|Ho ___ tempo.|poco|Tempo er hankøn ental, og poco er «kun lidt».
Der er få turister om vinteren.|In inverno ci sono ___ turisti.|pochi|Turisti er hankøn flertal. H’et holder k-lyden: pochi.
Der er for meget salt.|C’è ___ sale.|troppo|Sale er hankøn ental: troppo.
Der er for meget støj. (confusione)|C’è ___ confusione.|troppa|Confusione er hunkøn ental: troppa.
Der er for mange turister.|Ci sono ___ turisti.|troppi|Turisti er hankøn flertal: troppi.
Vi har kun lidt mælk.|Abbiamo ___ latte.|poco|Latte er hankøn ental: poco.
Hun taler lidt. (kun lidt)|Parla ___.|poco|Efter et verbum er det altid poco.`,
  },
  {
    id: 'partitivo', title: 'Noget brød, nogle æbler', sub: 'del, della, dei … og mængder',
    short: 'Vil du have «noget» eller «nogle» uden at sige hvor meget, bruger du di + artikel: del pane, delle mele.',
    steps: ['Find ordets bestemte artikel: il pane.', 'Læg di foran, og træk sammen: di + il = del.', 'Nævner du en mængde, er det kun di uden artikel: un chilo di pane.', 'Siger du «ikke noget», falder ordet helt væk: non ho pane.'],
    table: `Artikel|Med di|Eksempel
il|del|del riso
lo|dello|dello zucchero
la|della|della pasta
l’|dell’|dell’olio
i|dei|dei limoni
gli|degli|degli spinaci
le|delle|delle olive`,
    table2: `Mængde|Dansk
un chilo di|et kilo
un etto di|100 gram
una bottiglia di|en flaske
un bicchiere di|et glas
una fetta di|en skive
un pezzo di|et stykke`,
    examples: `Compro del riso.|Jeg køber noget ris.
Vorrei un etto di prosciutto.|Jeg vil gerne have 100 gram skinke.
Non abbiamo olio.|Vi har ikke noget olie.`,
    more: ['Man kan tit udelade det: compro pane e latte.', 'Un po’ di betyder «lidt»: un po’ di formaggio.', 'Qualche og alcuni betyder også «nogle», men kun om ting, man kan tælle.'],
    ex: `Jeg køber noget brød.|Compro ___ pane.|del / un po' di|Il pane, så di + il = del. Un po' di er «lidt».
Vi spiser noget pasta.|Mangiamo ___ pasta.|della|La pasta, så di + la = della.
Vil du have noget vand?|Vuoi ___acqua?|dell'|L’acqua, så di + l’ = dell'.
Jeg har købt nogle æbler.|Ho comprato ___ mele.|delle|Le mele, så di + le = delle.
Der er nogle studerende udenfor.|Fuori ci sono ___ studenti.|degli|Gli studenti, så di + gli = degli.
Et kilo appelsiner, tak.|Un chilo ___ arance, per favore.|di / d'|Efter en mængde står der kun di, uden artikel. Dansk har ikke noget ord her.
En flaske vin.|Una bottiglia ___ vino.|di|Efter en mængde: di uden artikel.
Jeg vil gerne have noget sukker.|Vorrei ___ zucchero.|dello|Lo zucchero, så di + lo = dello.
Vi har nogle gode venner i Rom.|Abbiamo ___ buoni amici a Roma.|dei|Artiklen følger det næste ord: i buoni amici, så di + i = dei.
100 gram ost, tak.|Un ___ di formaggio, per favore.|etto|I Italien bestiller man i etti: et etto er 100 gram.
Jeg køber noget salat.|Compro ___insalata.|dell'|L’insalata, så di + l’ = dell'.
Har du noget olie?|Hai ___olio?|dell'|L’olio, så di + l’ = dell', også i hankøn.
Jeg køber nogle tomater.|Compro ___ pomodori.|dei|I pomodori, så di + i = dei.
Jeg har nogle danske venner.|Ho ___ amici danesi.|degli|Gli amici, så di + gli = degli.
Et glas vand.|Un bicchiere ___acqua.|d'|Efter en mængde er det di, og foran vokal bliver det til d'.
En skive ost.|Una ___ di formaggio.|fetta|En skive er una fetta.
Et stykke kage.|Un ___ di torta.|pezzo / pezzetto|Et stykke er un pezzo.`,
  },
  {
    id: 'mai', title: 'Aldrig, intet, ingen', sub: 'non … mai, niente, nessuno, più',
    short: 'Italiensk siger «ikke» to gange: non mangio niente. Ordret er det «jeg spiser ikke intet», men det er sådan, det hedder.',
    steps: ['Sæt non foran verbet.', 'Sæt mai, niente, nessuno eller più efter verbet.', 'Begynder sætningen med nessuno eller niente, falder non væk: nessuno parla.'],
    table: `Ord|Dansk|Eksempel
non … mai|aldrig|Non esce mai.
non … niente|ikke noget|Non vedo niente.
non … nessuno|ingen, ikke nogen|Non viene nessuno.
non … più|ikke mere|Non abito più qui.
non … ancora|ikke endnu|Non è ancora pronto.
non … né … né|hverken … eller|Non bevo né tè né caffè.`,
    examples: `Non esce mai la sera.|Hun går aldrig ud om aftenen.
Nessuno risponde.|Ingen svarer.
Non fumo più.|Jeg ryger ikke mere.`,
    table2: `Hvor tit?|Dansk
sempre|altid
di solito|som regel
spesso|tit
qualche volta, a volte|somme tider
raramente|sjældent
mai|aldrig`,
    more: ['Mai i et spørgsmål uden non betyder «nogensinde»: Sei mai stato a Roma?', 'Niente og nulla betyder det samme.', 'Nessuno foran et navneord bøjes som uno: nessun problema, nessuna idea.', 'Sempre og spesso står som regel lige efter verbet: mangio sempre alle otto.'],
    ex: `Jeg drikker aldrig vin.|Non bevo ___ vino.|mai|Aldrig er non … mai, og mai står efter verbet.
Jeg forstår ikke noget.|Non capisco ___.|niente / nulla|«Ikke noget» er non … niente. Der er to nægtelser på italiensk.
Ingen ved det.|___ lo sa.|nessuno|Nessuno står først, så der kommer ikke non foran verbet.
Jeg arbejder ikke her mere.|Non lavoro ___ qui.|più|«Ikke mere» er non … più. Husk accenten.
Der er ikke nogen hjemme.|Non c’è ___ a casa.|nessuno|«Ikke nogen» om personer er non … nessuno.
Vi spiser tit ude.|Mangiamo ___ fuori.|spesso|Tit = spesso, og det står lige efter verbet. Her er ingen nægtelse.
Hun drikker altid te om morgenen.|La mattina beve ___ il tè.|sempre|Altid = sempre, lige efter verbet.
Jeg er ikke klar endnu.|Non sono ___ pronta.|ancora|«Ikke endnu» er non … ancora. Uden non betyder ancora «stadig» eller «igen».
Jeg spiser hverken kød eller fisk.|Non mangio né carne ___ pesce.|né|Hverken … eller er né … né, begge med accent.
Har du nogensinde spist panelle?|Hai ___ mangiato le panelle?|mai|I et spørgsmål uden non betyder mai «nogensinde».
Intet problem!|___ problema!|nessun|Nessuno bøjes som uno foran et navneord: un problema → nessun problema.`,
  },
  {
    id: 'verbi-irregolari', title: 'De verber, du bruger hele tiden', sub: 'andare, fare, venire, stare, dare, dire, uscire, bere',
    short: 'De mest almindelige verber er uregelmæssige. De skal læres én for én, men du bruger dem så tit, at de hurtigt sidder fast.',
    steps: ['Find verbet i tabellen.', 'Læg mærke til, at «vi» og «I» tit er mere regelmæssige end resten.', 'Fare bruges i mange faste udtryk, hvor dansk har et andet verbum: fare colazione (spise morgenmad).'],
    table: `Person|andare|venire|fare|stare
io|vado|vengo|faccio|sto
tu|vai|vieni|fai|stai
lui, lei|va|viene|fa|sta
noi|andiamo|veniamo|facciamo|stiamo
voi|andate|venite|fate|state
loro|vanno|vengono|fanno|stanno`,
    table2: `Person|dare|dire|uscire|bere
io|do|dico|esco|bevo
tu|dai|dici|esci|bevi
lui, lei|dà|dice|esce|beve
noi|diamo|diciamo|usciamo|beviamo
voi|date|dite|uscite|bevete
loro|danno|dicono|escono|bevono`,
    examples: `Come stai?|Hvordan har du det?
Faccio la spesa.|Jeg køber ind.
Vengono da Milano.|De kommer fra Milano.`,
    more: ['Dà (giver) har accent, for at skille det fra præpositionen da.', 'Andare er væk herfra, venire er herhen eller sammen med den, man taler til: vengo con te.', 'Stare bruges om, hvordan man har det, og om at blive et sted.', 'Fare: fare la doccia (tage bad), fare una foto, fare una domanda, fare attenzione.'],
    ex: `Hvor skal du hen? (andare)|Dove ___?|vai|Andare er uregelmæssigt, og du = vai.
Jeg har det godt, tak. (stare)|___ bene, grazie.|sto|Om hvordan man har det, bruger man stare. Jeg = sto.
Hvad laver I i aften? (fare)|Che cosa ___ stasera?|fate|At lave noget er fare, og I = fate.
De går i skole. (andare)|___ a scuola.|vanno|De = vanno, med to n’er.
Kommer du til festen? (venire)|___ alla festa?|vieni|Venire, og du = vieni.
Vi spiser morgenmad klokken syv. (fare)|___ colazione alle sette.|facciamo|«Spise morgenmad» er fare colazione, og vi = facciamo.
Hun siger altid sandheden. (dire)|___ sempre la verità.|dice|Dire, og hun = dice.
Jeg går ud med hunden. (uscire)|___ con il cane.|esco|Uscire begynder med e, når trykket ligger forrest. Jeg = esco.
Hvad drikker du? (bere)|Che cosa ___?|bevi|Bere bøjes, som om det hed bevere. Du = bevi.
Han giver hunden vand. (dare)|___ l’acqua al cane.|dà|Dare, og han = dà med accent.
De har det godt. (stare)|___ bene.|stanno|Stare, og de = stanno.
Jeg kommer fra Danmark. (venire)|___ dalla Danimarca.|vengo|Venire, og jeg = vengo.
Jeg tager på markedet. (andare)|___ al mercato.|vado|Andare, og jeg = vado.
Hvor går Anna hen? (andare)|Dove ___ Anna?|va|Andare, og hun = va.
Vi tager til stranden. (andare)|___ al mare.|andiamo|Andare, og vi = andiamo.
Tager I til Catania? (andare)|___ a Catania?|andate|Andare, og I = andate.
Marco kommer klokken otte. (venire)|Marco ___ alle otto.|viene|Venire, og han = viene.
Vi kommer også. (venire)|___ anche noi.|veniamo|Venire, og vi = veniamo.
Kommer I med bussen? (venire)|___ in autobus?|venite|Venire, og I = venite.
Mine forældre kommer i morgen. (venire)|I miei genitori ___ domani.|vengono|Venire, og de = vengono.
Jeg køber ind om lørdagen. (fare la spesa)|Il sabato ___ la spesa.|faccio|Købe ind er fare la spesa, og jeg = faccio.
Hvad laver du? (fare)|Che cosa ___?|fai|Fare, og du = fai.
Det er varmt i dag. (fare)|Oggi ___ caldo.|fa|Om vejret bruger man fare: fa caldo.
Børnene larmer. (fare rumore)|I bambini ___ rumore.|fanno|At larme er fare rumore, og de = fanno.
Hvordan har din mor det? (stare)|Come ___ tua madre?|sta|Stare, og hun = sta.
Vi har det fint. (stare)|___ bene.|stiamo|Stare, og vi = stiamo.
Hvordan har I det? (stare)|Come ___?|state|Stare, og I = state.
Hvordan har du det? (stare)|Come ___?|stai|Stare, og du = stai.
Jeg giver dig mit nummer. (dare)|Ti ___ il mio numero.|do|Dare, og jeg = do, uden accent.
Giver du mig saltet? (dare)|Mi ___ il sale?|dai|Dare, og du = dai.
Vi giver hunden mad. (dare)|___ da mangiare al cane.|diamo|Dare, og vi = diamo.
Hvad giver I hende til fødselsdagen? (dare)|Che cosa le ___ per il compleanno?|date|Dare, og I = date.
De giver os nøglen i morgen. (dare)|Ci ___ la chiave domani.|danno|Dare, og de = danno, med to n’er.
Jeg siger ingenting. (dire)|Non ___ niente.|dico|Dire, og jeg = dico med k-lyd.
Hvad siger du? (dire)|Che cosa ___?|dici|Dire, og du = dici med tj-lyd.
Vi siger tak. (dire)|___ grazie.|diciamo|Dire, og vi = diciamo.
Hvad siger I? (dire)|Che cosa ___?|dite|Dire, og I = dite. Det er uregelmæssigt.
De siger, at det regner. (dire)|___ che piove.|dicono|Dire, og de = dicono med k-lyd.
Går du ud i aften? (uscire)|___ stasera?|esci|Uscire, og du = esci.
Sara går ud klokken otte. (uscire)|Sara ___ alle otto.|esce|Uscire, og hun = esce.
Vi går ud sammen. (uscire)|___ insieme.|usciamo|Uscire, og vi = usciamo. Her begynder det med u.
Hvornår går I ud? (uscire)|Quando ___?|uscite|Uscire, og I = uscite.
De går aldrig ud. (uscire)|Non ___ mai.|escono|Uscire, og de = escono.
Jeg drikker en te. (bere)|___ un tè.|bevo|Bere, og jeg = bevo.
Nora drikker ikke kaffe. (bere)|Nora non ___ caffè.|beve|Bere, og hun = beve.
Vi drikker et glas vin. (bere)|___ un bicchiere di vino.|beviamo|Bere, og vi = beviamo.
Drikker I øl? (bere)|___ birra?|bevete|Bere, og I = bevete.
Danskere drikker meget kaffe. (bere)|I danesi ___ molto caffè.|bevono|Bere, og de = bevono.`,
  },
  {
    id: 'articoli-nomi', title: 'Med eller uden artikel?', sub: 'l’Italia, mia madre, il lunedì',
    short: 'Italiensk bruger «den bestemte form», hvor dansk ofte ikke gør: L’Italia è bella. Her er de steder, hvor de to sprog er uenige.',
    steps: ['Lande og landsdele har artikel, byer har ikke: la Danimarca, men Roma.', 'Taler du om noget i almindelighed, skal artiklen med: amo il mare.', 'Ét familiemedlem med mio eller tuo er uden: mia sorella.', 'Ugedage får artikel, når det er hver uge: il sabato.'],
    table: `Med artikel|Uden artikel
la Francia, la Toscana|Milano, Cefalù
amo la musica|ho fame, ho sete
il signor Neri arriva|Buongiorno, signor Neri!
la domenica (hver søndag)|domenica (på søndag)
i miei zii, la mia casa|mio zio
ho gli occhi verdi|parlo inglese (også med)`,
    examples: `Amo la musica.|Jeg elsker musik.
La Francia è grande.|Frankrig er stort.
Mio zio arriva sabato.|Min onkel kommer på lørdag.`,
    more: ['Efter in står lande uden artikel: vivo in Francia.', 'Kroppen har artikel, hvor dansk siger «min»: mi lavo le mani.', 'Loro har altid artikel, også om familien: la loro madre.', 'Kælenavne som mamma og papà kan både have og mangle artikel: la mia mamma.'],
    ex: `Italien er smukt.|___ è bella.|l'Italia|Lande har artikel: l'Italia. Byer har ikke.
Jeg elsker kaffe.|Amo ___ caffè.|il|Man taler om kaffe i almindelighed. Så skal artiklen med: il.
Vi bor i Danmark.|Abitiamo ___ Danimarca.|in|Lande har normalt artikel, men efter in falder den væk: in Danimarca.
Fru Bruni er hjemme.|___ signora Bruni è a casa.|la|Man taler om hende, ikke til hende. Så er artiklen med: la.
Jeg lærer italiensk.|Studio ___italiano.|l'|Sprog har artikel: l'italiano. Efter parlare kan den udelades.
Om søndagen sover jeg længe.|___ domenica dormo fino a tardi.|la|Hver søndag: la domenica. Uden artikel ville det betyde «på søndag».
Jeg vasker hænder.|Mi lavo ___ mani.|le|Kroppens dele har artikel. Mano er hunkøn: la mano, le mani.
Danmark er et lille land.|___ Danimarca è un paese piccolo.|la|Lande har artikel: la Danimarca.
Mit hus er lille. (min)|___ casa è piccola.|la mia|Mit hus er ikke et familiemedlem, så artiklen er med: la mia casa.
Min søster bor i Aarhus. (min)|___ sorella abita ad Aarhus.|mia|Ét familiemedlem er uden artikel: mia sorella.
Mine brødre bor i Rom. (mine)|___ fratelli abitano a Roma.|i miei|I flertal kommer artiklen med, også om familien: i miei fratelli.
Min lillebror er fem år. (min)|___ fratellino ha cinque anni.|il mio|En kæleform som fratellino får artikel: il mio fratellino.
Frankrig ligger tæt på Italien.|___ Francia è vicino all’Italia.|la|Lande har artikel: la Francia.
Goddag, hr. Neri! (skriv navnet med hr.)|Buongiorno, ___ Neri!|signor|Når man taler til nogen, er der ingen artikel: signor Neri.
Om mandagen er museet lukket.|___ lunedì il museo è chiuso.|il|Hver mandag: il lunedì.
Jeg har grønne øjne.|Ho ___ occhi verdi.|gli|Kroppens dele har artikel: gli occhi.`,
  },
  {
    id: 'articolate', title: 'Al, dal, del, nel, sul: to ord bliver til ét', sub: 'Alle 35 sammentrækninger',
    short: 'Fem præpositioner smelter sammen med artiklen bagefter: a, da, di, in og su. «På markedet» er a + il mercato, altså al mercato.',
    steps: ['Find ordets bestemte artikel: il mercato, la stazione, gli amici.', 'Sæt præpositionen foran, og træk sammen efter tabellen.', 'Di bliver til de-, og in bliver til ne-: di + il = del, in + il = nel.', 'Begynder artiklen med l, får ordet to l’er: a + la = alla. Men a + il = al med ét.'],
    table: `artikel|a|da|di|in|su
il|al|dal|del|nel|sul
lo|allo|dallo|dello|nello|sullo
l’|all’|dall’|dell’|nell’|sull’
la|alla|dalla|della|nella|sulla
i|ai|dai|dei|nei|sui
gli|agli|dagli|degli|negli|sugli
le|alle|dalle|delle|nelle|sulle`,
    examples: `Vado al mare.|Jeg tager til havet.
Le chiavi sono nella borsa.|Nøglerne er i tasken.
Torno dagli amici.|Jeg tager tilbage til vennerne.`,
    more: ['Con, per, tra og fra trækkes ikke sammen: con il treno, per la strada, tra gli alberi.', 'Er der ingen artikel, er der heller ingen sammentrækning: a casa, in centro, di Marco.', 'Hvilken præposition der skal bruges, øver du under «Præpositioner». Her handler det kun om formen.'],
    ex: `Jeg går på markedet.|Vado ___ mercato.|al|A + il = al.
Vi går i zoologisk have.|Andiamo ___ zoo.|allo|A + lo = allo.
Jeg er i lufthavnen.|Sono ___aeroporto.|all'|A + l’ = all'.
Vi er på stationen.|Siamo ___ stazione.|alla|A + la = alla.
Jeg skriver til mine naboer.|Scrivo ___ vicini.|ai|A + i = ai.
Jeg siger tak til vennerne.|Dico grazie ___ amici.|agli|A + gli = agli.
Toget kører klokken tre.|Il treno parte ___ tre.|alle|A + le = alle.
Jeg kommer hjem fra baren.|Torno ___ bar.|dal|Da + il = dal.
Lyset kommer fra spejlet.|La luce arriva ___ specchio.|dallo|Da + lo = dallo.
Bussen kører fra lufthavnen.|L’autobus parte ___aeroporto.|dall'|Da + l’ = dall'.
Jeg kommer fra Danmark.|Vengo ___ Danimarca.|dalla|Da + la = dalla.
Om søndagen spiser vi hos mine bedsteforældre.|La domenica mangiamo ___ nonni.|dai|Da + i = dai.
De kommer fra USA.|Vengono ___ Stati Uniti.|dagli|Da + gli = dagli.
Jeg arbejder fra klokken ni.|Lavoro ___ nove.|dalle|Da + le = dalle.
Hvad er prisen på brødet?|Qual è il prezzo ___ pane?|del|Di + il = del.
Farven på rygsækken er smuk.|Il colore ___ zaino è bello.|dello|Di + lo = dello.
Hotellets dør er lukket.|La porta ___albergo è chiusa.|dell'|Di + l’ = dell'.
Husets nøgler er her.|Le chiavi ___ casa sono qui.|della|Di + la = della.
Børnenes værelse er stort.|La camera ___ bambini è grande.|dei|Di + i = dei.
Træernes blade er grønne.|Le foglie ___ alberi sono verdi.|degli|Di + gli = degli.
Pigernes mor er dansk.|La madre ___ ragazze è danese.|delle|Di + le = delle.
Mælken er i køleskabet.|Il latte è ___ frigo.|nel|In + il = nel.
Bogen er i rygsækken.|Il libro è ___ zaino.|nello|In + lo = nello.
Der er salt i vandet.|C’è sale ___acqua.|nell'|In + l’ = nell'.
Nøglerne er i tasken.|Le chiavi sono ___ borsa.|nella|In + la = nella.
Der er mange mennesker i parkerne.|C’è molta gente ___ parchi.|nei|In + i = nei.
Der er gode senge på hotellerne.|Ci sono buoni letti ___ alberghi.|negli|In + gli = negli.
I gaderne er der lys.|___ strade c’è la luce.|nelle|In + le = nelle.
Glasset er på bordet.|Il bicchiere è ___ tavolo.|sul|Su + il = sul.
Der står et nummer på rygsækken.|C’è un numero ___ zaino.|sullo|Su + lo = sullo.
Jeg er på bussen.|Sono ___autobus.|sull'|Su + l’ = sull'.
Katten er på stolen.|Il gatto è ___ sedia.|sulla|Su + la = sulla.
Der er sne på bjergene.|C’è la neve ___ monti.|sui|Su + i = sui.
Der er fugle i træerne.|Ci sono uccelli ___ alberi.|sugli|Su + gli = sugli.
Blomsterne er på stolene.|I fiori sono ___ sedie.|sulle|Su + le = sulle.`,
  },
  {
    id: 'possessivi', title: 'Min, din, vores: il mio, la tua, i nostri', sub: 'Alle former',
    short: 'Ordet retter sig efter tingen, ikke efter ejeren: Marcos taske og Annas taske er begge la sua borsa.',
    steps: ['Hvem ejer det? Det giver ordet: mio, tuo, suo, nostro, vostro, loro.', 'Hvad ejer de? Tingens køn og tal giver endelsen: la mia borsa, i miei libri.', 'Sæt artiklen foran: il, la, i eller le.', 'Ét familiemedlem står uden artikel: mia madre.'],
    table: `#Én ting
Ejer|Hankøn|Hunkøn
jeg|il mio|la mia
du|il tuo|la tua
han, hun|il suo|la sua
vi|il nostro|la nostra
I|il vostro|la vostra
de|il loro|la loro`,
    table2: `#Flere ting
Ejer|Hankøn|Hunkøn
jeg|i miei|le mie
du|i tuoi|le tue
han, hun|i suoi|le sue
vi|i nostri|le nostre
I|i vostri|le vostre
de|i loro|le loro`,
    examples: `La mia camera è al primo piano.|Mit værelse er på første sal.
I nostri vicini sono gentili.|Vores naboer er venlige.
Dove sono le tue scarpe?|Hvor er dine sko?`,
    more: ['Uregelmæssige i hankøn flertal: i miei, i tuoi, i suoi.', 'Loro ændrer sig aldrig og har altid artikel, også om familien: il loro padre.', 'Til en fremmed bruger man suo: Qual è il Suo nome?', 'Efter essere kan artiklen udelades, når man kun siger, hvem der ejer det: questa borsa è mia.'],
    ex: `Det er min bog. (min)|È ___ libro.|il mio|Libro er hankøn ental: il mio.
Det er min taske. (min)|È ___ borsa.|la mia|Borsa er hunkøn ental: la mia.
Mine briller er væk. (mine)|___ occhiali non ci sono più.|i miei|Occhiali er hankøn flertal: i miei.
Mine nøgler er her. (mine)|___ chiavi sono qui.|le mie|Chiavi er hunkøn flertal: le mie.
Hvad er dit nummer? (dit)|Qual è ___ numero?|il tuo|Numero er hankøn ental: il tuo.
Dit hus er smukt. (dit)|___ casa è bella.|la tua|Casa er hunkøn ental: la tua.
Dine venner er flinke. (dine)|___ amici sono simpatici.|i tuoi|Amici er hankøn flertal: i tuoi.
Dine sko er beskidte. (dine)|___ scarpe sono sporche.|le tue|Scarpe er hunkøn flertal: le tue.
Marco leder efter sin telefon. (sin)|Marco cerca ___ telefono.|il suo|Telefono er hankøn ental: il suo.
Anna leder efter sin taske. (sin)|Anna cerca ___ borsa.|la sua|Borsa er hunkøn ental: la sua. Det er tasken, der bestemmer, ikke Anna.
Luca ringer til sine venner. (sine)|Luca chiama ___ amici.|i suoi|Amici er hankøn flertal: i suoi.
Nora finder ikke sine nøgler. (sine)|Nora non trova ___ chiavi.|le sue|Chiavi er hunkøn flertal: le sue.
Vores tog er forsinket. (vores)|___ treno è in ritardo.|il nostro|Treno er hankøn ental: il nostro.
Vores værelse er stort. (vores)|___ camera è grande.|la nostra|Camera er hunkøn ental: la nostra.
Vores naboer er danske. (vores)|___ vicini sono danesi.|i nostri|Vicini er hankøn flertal: i nostri.
Vores cykler er gamle. (vores)|___ biciclette sono vecchie.|le nostre|Biciclette er hunkøn flertal: le nostre.
Jeres hotel er tæt på havet. (jeres)|___ albergo è vicino al mare.|il vostro|Albergo er hankøn ental: il vostro.
Hvor er jeres bil? (jeres)|Dov’è ___ macchina?|la vostra|Macchina er hunkøn ental: la vostra.
Jeres børn er søde. (jeres)|___ figli sono simpatici.|i vostri|I flertal er artiklen med, også om familien: i vostri figli.
Her er jeres billeder. (jeres)|Ecco ___ fotografie.|le vostre|Fotografie er hunkøn flertal: le vostre.
Deres hus er på landet. (deres)|___ casa è in campagna.|la loro|Casa er hunkøn, og loro ændrer sig ikke: la loro.
Deres hund hedder Bruno. (deres)|___ cane si chiama Bruno.|il loro|Cane er hankøn, og loro ændrer sig ikke: il loro.
Deres børn går i skole. (deres)|___ figli vanno a scuola.|i loro|Hankøn flertal: i loro.
Deres døtre bor i Rom. (deres)|___ figlie abitano a Roma.|le loro|Hunkøn flertal: le loro.
Min mor er læge. (min)|___ madre è medico.|mia|Ét familiemedlem er uden artikel: mia.
Hvad er Deres navn? (til en fremmed)|Qual è ___ nome?|il suo|Til en fremmed bruger man suo, og nome er hankøn: il suo.`,
  },
  {
    id: 'passato-intro', title: 'I går: ho mangiato, sono andato', sub: 'Det første om fortiden',
    short: 'Skal du fortælle, hvad du har gjort, bruger du to ord, som på dansk: ho mangiato (jeg har spist). Italiensk bruger det også, hvor dansk siger «jeg spiste».',
    steps: ['Første ord er «har» (avere) eller «er» (essere), bøjet efter personen.', 'Andet ord er participiet: -are → -ato, -ere → -uto, -ire → -ito.', 'Ved at tage hen, komme og blive bruges «er»: sono andato.', 'Efter essere retter endelsen sig efter personen: Anna è andata.'],
    table: `Person|mangiare|andare
io|ho mangiato|sono andato, -a
tu|hai mangiato|sei andato, -a
lui, lei|ha mangiato|è andato, -a
noi|abbiamo mangiato|siamo andati, -e
voi|avete mangiato|siete andati, -e
loro|hanno mangiato|sono andati, -e`,
    table2: `#De korte, du skal lære udenad
Verbum|Participium
fare|fatto
vedere|visto
prendere|preso
leggere|letto
scrivere|scritto
aprire|aperto
essere|stato (med essere)
venire|venuto (med essere)`,
    examples: `Ieri ho comprato il pane.|I går købte jeg brød.
Siamo andati al mare.|Vi tog til stranden.
Che cosa hai fatto ieri?|Hvad lavede du i går?`,
    more: ['En mand siger sono andato, og en kvinde siger sono andata.', 'Refleksive verber bruger altid essere: mi sono alzato, si è svegliata.', 'Ieri er i går, ieri sera er i aftes, og la settimana scorsa er i sidste uge.', 'Hvornår det er avere eller essere, og de andre tider i fortiden, kommer på A2.'],
    ex: `I går spiste jeg en pizza. (mangiare)|Ieri ___ una pizza.|ho mangiato|Jeg har = ho, og mangiare bliver til mangiato: ho mangiato.
Har du købt billetterne? (comprare)|___ i biglietti?|hai comprato|Du har = hai, og comprare bliver til comprato: hai comprato.
Marco solgte bilen. (vendere)|Marco ___ la macchina.|ha venduto|Han har = ha, og -ere bliver til -uto: ha venduto.
Vi har sovet godt. (dormire)|___ bene.|abbiamo dormito|Vi har = abbiamo, og -ire bliver til -ito: abbiamo dormito.
Har I forstået? (capire)|___?|avete capito|I har = avete, og capire bliver til capito: avete capito.
De har talt med lægen. (parlare)|___ con il medico.|hanno parlato|De har = hanno, og parlare bliver til parlato: hanno parlato.
Hvad lavede du i går? (fare)|Che cosa ___ ieri?|hai fatto|Fare er uregelmæssigt: fatto. Du har = hai: hai fatto.
Jeg har set havet. (vedere)|___ il mare.|ho visto / ho veduto|Vedere er uregelmæssigt: visto. Jeg har = ho: ho visto.
Vi tog bussen. (prendere)|___ l’autobus.|abbiamo preso|Prendere er uregelmæssigt: preso. Vi har = abbiamo: abbiamo preso.
Anna tog til Rom. (andare)|Anna ___ a Roma.|è andata|Andare bruger essere, og Anna er en kvinde: è andata.
Paolo er taget på markedet. (andare)|Paolo ___ al mercato.|è andato|Andare bruger essere, og Paolo er en mand: è andato.
Vi var i Palermo i sidste uge. (essere, blandet gruppe)|La settimana scorsa ___ a Palermo.|siamo stati / eravamo|Essere bliver til stato med essere foran, og vi er flere: siamo stati.
Mine venner kom i går. (venire)|I miei amici ___ ieri.|sono venuti|Venire bruger essere, og vennerne er hankøn flertal: sono venuti.
Hun skrev et brev. (scrivere)|___ una lettera.|ha scritto|Scrivere er uregelmæssigt: scritto. Hun har = ha: ha scritto.
De åbnede butikken klokken ni. (aprire)|___ il negozio alle nove.|hanno aperto|Aprire er uregelmæssigt: aperto. De har = hanno: hanno aperto.
Jeg stod op klokken seks. (alzarsi, en mand)|___ alle sei.|mi sono alzato|Refleksive verber bruger essere, og mi står forrest. En mand: mi sono alzato.
Giulia vågnede sent. (svegliarsi)|Giulia ___ tardi.|si è svegliata|Refleksive verber bruger essere, og Giulia er en kvinde: si è svegliata.
Vi har hygget os. (divertirsi, blandet gruppe)|___ molto.|ci siamo divertiti|Refleksive verber bruger essere, og vi er flere: ci siamo divertiti.
Hun tog hjem. (tornare)|___ a casa.|è tornata|Tornare bruger essere, og hun er en kvinde: è tornata.
Jeg har læst bogen. (leggere)|___ il libro.|ho letto|Leggere er uregelmæssigt: letto. Jeg har = ho: ho letto.`,
  },
])
