import { novella } from './types'

// A0 og A1: korte sætninger i presente. Testet: hvert ord har en forklaring.

export const NOVELLA_A0 = novella({
  id: 'a0-nora', level: 'A0', title: 'Nora a Palermo',
  intro: 'Nora er dansk og helt ny i Palermo. Korte sætninger om de første uger.',
  chapters: [
    {
      id: 'a0-nora-1', title: 'Il primo caffè',
      photos: [{ key: 'cornetto', after: 2 }, { key: 'kaffe-plads', after: 5 }],
      text: `Nora è danese. È a Palermo. Oggi è lunedì, ed è il primo giorno.
> Nora er dansk. Hun er i Palermo. I dag er det mandag, og det er den første dag.
Nora ha fame. Entra in un bar. «Buongiorno!» dice Nora. «Buongiorno!» dice Marco. Marco lavora al bar.
> Nora er sulten. Hun går ind på en bar. «Goddag!» siger Nora. «Goddag!» siger Marco. Marco arbejder på baren.
«Un caffè, per favore», dice Nora. «E un cornetto.» Il caffè è piccolo. Il cornetto è grande!
> «En kaffe, tak», siger Nora. «Og en cornetto.» Kaffen er lille. Cornettoen er stor!
«È buono?» chiede Marco. «Sì, è molto buono! Anche il caffè è buono», dice Nora.
> «Er den god?» spørger Marco. «Ja, den er meget god! Kaffen er også god», siger Nora.
«Quant’è?» chiede Nora. «Due euro», dice Marco. «E domani?» «Domani è martedì. Domani il bar è chiuso!»
> «Hvad bliver det?» spørger Nora. «To euro», siger Marco. «Og i morgen?» «I morgen er det tirsdag. I morgen er baren lukket!»
Nora è triste. Ma Marco ha un sacchetto per Nora. «Ecco un cornetto per domani», dice. «Grazie!» dice Nora. Nora ha un cornetto, e ha anche un amico.
> Nora er ked af det. Men Marco har en pose til Nora. «Her er en cornetto til i morgen», siger han. «Tak!» siger Nora. Nora har en cornetto, og hun har også en ven.`,
      keys: `il caffè = kaffen = caffè
il cornetto = cornettoen (italiensk morgenbrød) = cornetto, cornetti
il bar = baren, caféen = bar
buono = god (om smag) = buono, buona, buoni, buone
domani = i morgen = domani
dire = at sige = dire, dico, dici, dice, diciamo, dite, dicono`,
      glosses: `è=er / det er>essere; danese=dansk; a=i / til; oggi=i dag; lunedì=mandag; ed=og; e=og; il primo giorno=den første dag; ha fame=er sulten>avere fame; ha=har>avere; entra=går ind>entrare; in=på / i; un=en / et; buongiorno=goddag; lavora=arbejder>lavorare; al=på / ved; per favore=vær så venlig; il=den / det (artikel); piccolo=lille; grande=stor; chiede=spørger>chiedere; sì=ja; molto=meget; anche=også; quant’è=hvad bliver det; due=to; euro=euro; martedì=tirsdag; chiuso=lukket; triste=ked af det; ma=men; sacchetto=pose; per=til; ecco=her er; grazie=tak; amico=ven`,
      questions: `Hvad køber Nora på baren?|En kaffe og en cornetto.
Hvorfor kan Nora ikke komme i morgen?|Fordi baren er lukket om tirsdagen.
Hvad får Nora med hjem?|En cornetto til i morgen.`,
      exercises: `En kaffe, tak.|Un ___, per favore.|caffè
Cornettoen er varm.|Il ___ è caldo.|cornetto
Hvor er baren?|Dov’è il ___?|bar
Brødet er godt.|Il pane è ___.|buono|Det er il pane, hankøn ental. Derfor ender tillægsordet på -o: buono.
Vi ses i morgen!|A ___!|domani|A domani er en hilsen: «til i morgen».
Marco siger goddag.|Marco ___ buongiorno.|dice|Dire er uregelmæssigt. Her er det Marco, altså «han»: dice.|2: dico, dici, dice, diciamo, dite, dicono`,
    },
    {
      id: 'a0-nora-2', title: 'Al mercato',
      photos: [{ key: 'ballaro-gade', after: 1 }, { key: 'ballaro', after: 3 }],
      text: `Oggi è mercoledì. Nora va al mercato. Il mercato è grande e la gente parla forte.
> I dag er det onsdag. Nora går på markedet. Markedet er stort, og folk taler højt.
«Ciao, Nora!» dice una voce. È Marco, il ragazzo del bar. «Che cosa compri?» «Compro la frutta», dice Nora.
> «Hej, Nora!» siger en stemme. Det er Marco, fyren fra baren. «Hvad køber du?» «Jeg køber frugt», siger Nora.
C’è molta frutta: mele, arance, limoni e pesche. «Quanto costa un chilo di pesche?» chiede Nora. «Tre euro», dice il signore.
> Der er meget frugt: æbler, appelsiner, citroner og ferskner. «Hvad koster et kilo ferskner?» spørger Nora. «Tre euro», siger manden.
Nora mangia una pesca. È dolce ed è molto buona. La frutta è buona al mercato!
> Nora spiser en fersken. Den er sød, og den er meget god. Frugten er god på markedet!
Nora compra un chilo di pesche. Marco compra dieci limoni. «Dieci limoni?» chiede Nora. «Sì, per il bar. Domani c’è la granita!»
> Nora køber et kilo ferskner. Marco køber ti citroner. «Ti citroner?» spørger Nora. «Ja, til baren. I morgen er der granita!»
«Che cos’è la granita?» «È ghiaccio con il limone. È fredda, è dolce ed è buona con il caffè.» Nora ride. «Un dolce con il caffè? Va bene, a domani!»
> «Hvad er granita?» «Det er is med citron. Den er kold, den er sød, og den er god sammen med kaffe.» Nora ler. «Noget sødt til kaffen? Okay, vi ses i morgen!»`,
      keys: `il mercato = markedet = mercato, mercati
la frutta = frugt (som mad) = frutta
comprare = at købe = comprare, compro, compri, compra, compriamo, comprate, comprano
il limone = citronen = limone, limoni
la pesca = ferskenen = pesca, pesche
dolce = sød (un dolce: en kage, noget sødt) = dolce, dolci`,
      glosses: `oggi=i dag; è=er / det er>essere; mercoledì=onsdag; va=går>andare; al=på / til; il=den / det (artikel); la=den / det (artikel)>il; grande=stor; e=og; ed=og; la gente=folk (altid ental); parla=taler>parlare; forte=højt; ciao=hej; dice=siger>dire; una=en / et>un; voce=stemme; ragazzo=fyr; del=fra / af>di; bar=bar; che cosa=hvad; c’è=der er>esserci; molta=meget>molto; molto=meget; mele=æbler>la mela; arance=appelsiner>l’arancia; quanto costa=hvad koster>costare; un=en / et; chilo=kilo; di=af; chiede=spørger>chiedere; tre=tre; euro=euro; signore=mand / herre; mangia=spiser>mangiare; buona=god>buono; dieci=ti; sì=ja; per=til; domani=i morgen; a domani=vi ses i morgen; granita=knust is med smag; che cos’è=hvad er>essere; ghiaccio=is (frosset vand); con=med; fredda=kold>freddo; caffè=kaffe; ride=ler>ridere; va bene=okay`,
      questions: `Hvem møder Nora på markedet?|Marco fra baren.
Hvad koster et kilo ferskner?|Tre euro.
Hvorfor køber Marco ti citroner?|Han skal lave granita til baren.`,
      exercises: `Jeg går på markedet.|Vado al ___.|mercato
Frugten er frisk.|La ___ è fresca.|frutta|La frutta er frugt som mad og er altid ental.
Nora køber brød.|Nora ___ il pane.|compra|Det er Nora, altså «hun»: compra.|2: compro, compri, compra, compriamo, comprate, comprano
En citron, tak.|Un ___, per favore.|limone
En fersken, tak.|Una ___, per favore.|pesca
Appelsinen er sød.|L’arancia è ___.|dolce|Dolce er ens i hankøn og hunkøn.`,
    },
    {
      id: 'a0-nora-3', title: 'Al mare',
      photos: [{ key: 'mondello', after: 1 }, { key: 'arancine', after: 5 }],
      text: `È domenica. Nora e Marco sono a Mondello. C’è il sole e il mare è calmo.
> Det er søndag. Nora og Marco er i Mondello. Solen skinner, og havet er roligt.
«Che bello il mare!» dice Nora. «E l’acqua è blu!» «Sì, ma è fredda!» dice Marco.
> «Hvor er havet smukt!» siger Nora. «Og vandet er blåt!» «Ja, men det er koldt!» siger Marco.
Fa caldo. Il sole è alto. «Hai sete?» chiede Marco. «Ho l’acqua.» «Sì, grazie! E ho anche fame», dice Nora. «Ma ho la frutta: due pesche dolci dal mercato!»
> Det er varmt. Solen står højt. «Er du tørstig?» spørger Marco. «Jeg har vand.» «Ja tak! Og jeg er også sulten», siger Nora. «Men jeg har frugten: to søde ferskner fra markedet!»
Ma dov’è la frutta? La borsa è aperta. Un cane mangia le pesche! Il cane è piccolo e bianco, e ha molta fame.
> Men hvor er frugten? Tasken er åben. En hund spiser fersknerne! Hunden er lille og hvid, og den er meget sulten.
«Ciao, cane!» dice Nora. Marco ride. «Adesso il cane è contento, ma noi abbiamo fame. Compro due arancine!»
> «Hej, hund!» siger Nora. Marco ler. «Nu er hunden glad, men vi er sultne. Jeg køber to arancine!»
Nora e Marco mangiano le arancine davanti al mare. Anche il cane guarda le arancine. «No, basta!» dice Nora. Il sole è basso, l’acqua è calma e Nora è felice. Palermo è bella.
> Nora og Marco spiser arancinerne foran havet. Hunden ser også på arancinerne. «Nej, nu er det nok!» siger Nora. Solen står lavt, vandet er roligt, og Nora er lykkelig. Palermo er smuk.`,
      keys: `il mare = havet = mare
il sole = solen = sole
l’acqua = vandet = acqua
il cane = hunden = cane, cani
la fame = sulten (avere fame: være sulten) = fame
l’arancina = arancinaen (fyldt riskugle) = arancina, arancine`,
      glosses: `è=er / det er>essere; domenica=søndag; e=og; sono=er>essere; a=i / til; c’è=der er>esserci; calmo=roligt; calma=roligt>calmo; che bello=hvor smukt; dice=siger>dire; blu=blåt; sì=ja; ma=men; fredda=kold>freddo; fa caldo=det er varmt>fare caldo; alto=højt; hai sete=er du tørstig>avere sete; chiede=spørger>chiedere; ho=jeg har>avere; grazie=tak; anche=også; frutta=frugt; due=to; pesche=ferskner>la pesca; dolci=søde>dolce; dal=fra>da; mercato=marked; dov’è=hvor er>essere; la=den / det (artikel)>il; il=den / det (artikel); le=de (artikel)>il; borsa=taske; aperta=åben>aperto; un=en / et; mangia=spiser>mangiare; mangiano=spiser>mangiare; piccolo=lille; bianco=hvid; ha=har>avere; molta=meget>molto; ciao=hej; ride=ler>ridere; adesso=nu; contento=glad; noi=vi; abbiamo=har>avere; compro=jeg køber>comprare; davanti al=foran; guarda=ser på>guardare; no=nej; basta=nu er det nok; basso=lavt; felice=lykkelig; bella=smuk>bello`,
      questions: `Hvor er Nora og Marco?|I Mondello, ved stranden.
Hvem spiser fersknerne?|En lille hvid hund.
Hvad spiser Nora og Marco så?|To arancine.`,
      exercises: `Havet er smukt.|Il ___ è bello.|mare
Solen skinner.|C’è il ___.|sole|C’è il sole er ordret «der er solen».
Vandet er koldt.|L’___ è fredda.|acqua
Hunden er stor.|Il ___ è grande.|cane
Jeg er sulten.|Ho ___.|fame|Italiensk siger «jeg har sult»: ho fame.
En arancina, tak.|Un’___, per favore.|arancina|I Palermo er ordet hunkøn: un’arancina med apostrof.`,
    },
    {
      id: 'a0-nora-4', title: 'Un cane senza nome',
      photos: [{ key: 'katedral', after: 1 }, { key: 'gade-aften', after: 5 }],
      text: `È lunedì sera. Nora è in piazza, davanti alla cattedrale. C’è un cane piccolo e bianco. È il cane del mare!
> Det er mandag aften. Nora er på pladsen foran katedralen. Der er en lille hvid hund. Det er hunden fra havet!
«Ciao! Hai fame?» chiede Nora. Il cane ha sempre fame. Nora ha un’arancina. Il cane mangia l’arancina ed è contento.
> «Hej! Er du sulten?» spørger Nora. Hunden er altid sulten. Nora har en arancina. Hunden spiser arancinaen og er glad.
Arriva una signora. «È il tuo cane?» chiede. «No», dice Nora. «È un cane senza nome.» «Ma un nome è importante! Io mi chiamo Pina. E tu, come ti chiami?» «Mi chiamo Nora.»
> Der kommer en dame. «Er det din hund?» spørger hun. «Nej», siger Nora. «Det er en hund uden navn.» «Men et navn er vigtigt! Jeg hedder Pina. Og dig, hvad hedder du?» «Jeg hedder Nora.»
«Che nome va bene per il cane?» chiede Nora. «È piccolo, è bianco ed è dolce», dice la signora. «Cannolo!» Il cane guarda la signora. «Ti chiami Cannolo?» chiede Nora. Sì, il cane è molto contento.
> «Hvilket navn passer til hunden?» spørger Nora. «Den er lille, den er hvid, og den er sød», siger damen. «Cannolo!» Hunden ser på damen. «Hedder du Cannolo?» spørger Nora. Ja, hunden er meget glad.
«Io ho una casa grande», dice Pina. «Ma la casa è sempre vuota, e io sono sempre sola. Adesso Cannolo ha una casa!» Nora è contenta.
> «Jeg har et stort hus», siger Pina. «Men huset er altid tomt, og jeg er altid alene. Nu har Cannolo et hjem!» Nora er glad.
«Vieni a casa mia domani?» chiede Pina. «C’è l’acqua per Cannolo e il caffè per noi.» «Sì, volentieri!» dice Nora. Adesso Nora ha anche un’amica.
> «Kommer du hjem til mig i morgen?» spørger Pina. «Der er vand til Cannolo og kaffe til os.» «Ja, meget gerne!» siger Nora. Nu har Nora også en veninde.`,
      keys: `il nome = navnet = nome, nomi
la signora = damen, fruen = signora, signore
la casa = huset, hjemmet = casa, case
chiamarsi = at hedde = chiamarsi, mi chiamo, ti chiami, si chiama, ci chiamiamo, vi chiamate, si chiamano
contento = glad = contento, contenta, contenti, contente
sempre = altid = sempre`,
      glosses: `è=er / det er>essere; sono=jeg er>essere; lunedì sera=mandag aften; in=på / i; piazza=pladsen; davanti alla=foran; cattedrale=katedral; c’è=der er>esserci; un=en / et; una=en / et>un; cane=hund; piccolo=lille; grande=stor; bianco=hvid; e=og; ed=og; il=den / det (artikel); la=den / det (artikel)>il; del=fra / af>di; mare=hav; ciao=hej; hai fame=er du sulten>avere fame; ha=har>avere; ho=jeg har>avere; fame=sult; arancina=fyldt riskugle; mangia=spiser>mangiare; chiede=spørger>chiedere; arriva=der kommer>arrivare; tuo=din; no=nej; sì=ja; dice=siger>dire; senza=uden; ma=men; importante=vigtig; io=jeg; tu=du; come=hvordan / hvad; che=hvilken; va bene=passer>andare bene; per=til; dolce=sød; guarda=ser på>guardare; molto=meget; vuota=tom>vuoto; sola=alene>solo; adesso=nu; vieni=kommer du>venire; a casa mia=hjem til mig; domani=i morgen; acqua=vand; caffè=kaffe; noi=os; volentieri=meget gerne; anche=også; amica=veninde`,
      questions: `Hvor har Nora set hunden før?|Ved havet i Mondello.
Hvorfor hedder hunden Cannolo?|Den er lille, hvid og sød.
Hvem får hunden nu?|Pina, som har et stort hus og er alene.`,
      exercises: `Hvad er hendes navn?|Qual è il suo ___?|nome
Damen er venlig.|La ___ è gentile.|signora
Huset er stort.|La ___ è grande.|casa
Jeg hedder Nora.|___ Nora.|mi chiamo|Det er mig, altså jeg-formen: mi chiamo.|0: mi chiamo, ti chiami, si chiama, ci chiamiamo, vi chiamate, si chiamano
Hunden er glad.|Il cane è ___.|contento|Il cane er hankøn: contento. Om Nora: contenta.
Baren er altid åben.|Il bar è ___ aperto.|sempre|Sempre betyder «altid» og står lige efter verbet.`,
    },
    {
      id: 'a0-nora-5', title: 'La casa di Pina',
      photos: [{ key: 'la-cala', after: 2 }, { key: 'cannoli', after: 5 }],
      text: `È martedì. Nora va a casa di Pina. La casa è vicino al porto, al secondo piano.
> Det er tirsdag. Nora går hjem til Pina. Huset ligger tæt på havnen, på anden sal.
«Ciao, Nora!» dice la signora. «Ecco la cucina, ecco il bagno, e qui c’è la finestra sul mare.» «Che bella casa!» dice Nora. Cannolo è contento e corre dalla cucina alla finestra.
> «Hej, Nora!» siger damen. «Her er køkkenet, her er badeværelset, og her er vinduet ud mod havet.» «Sikke et dejligt hjem!» siger Nora. Cannolo er glad og løber fra køkkenet til vinduet.
In cucina c’è una foto: un uomo, una donna e due bambini. «È la tua famiglia?» chiede Nora. «Sì. Ho un figlio, Luca, e una figlia, Anna. Mia figlia abita a Milano, e mio figlio abita a Roma.»
> I køkkenet er der et billede: en mand, en kvinde og to børn. «Er det din familie?» spørger Nora. «Ja. Jeg har en søn, Luca, og en datter, Anna. Min datter bor i Milano, og min søn bor i Rom.»
«E la tua famiglia, dove abita?» chiede Pina. «La mia famiglia abita in Danimarca: mia madre, mio padre e mio fratello.» «Allora anche tu sei sola qui», dice Pina.
> «Og din familie, hvor bor den?» spørger Pina. «Min familie bor i Danmark: min mor, min far og min bror.» «Så er du også alene her», siger Pina.
Pina apre la finestra. In cucina c’è il profumo del caffè. «Io abito sola», dice, «ma oggi non sono sola.» Sul tavolo ci sono due cannoli.
> Pina åbner vinduet. I køkkenet dufter der af kaffe. «Jeg bor alene», siger hun, «men i dag er jeg ikke alene.» På bordet ligger der to cannoli.
«Un cannolo per te e un cannolo per me», dice Pina. «E per Cannolo?» chiede Nora. Il cane guarda il tavolo. Pina ride. «Hai ragione. Anche lui è della famiglia! Ho un cane, e ho una figlia nuova.»
> «En cannolo til dig og en cannolo til mig», siger Pina. «Og til Cannolo?» spørger Nora. Hunden ser på bordet. Pina ler. «Du har ret. Han hører også til familien! Jeg har en hund, og jeg har en ny datter.»`,
      keys: `la famiglia = familien = famiglia, famiglie
la cucina = køkkenet = cucina, cucine
la finestra = vinduet = finestra, finestre
abitare = at bo = abitare, abito, abiti, abita, abitiamo, abitate, abitano
la figlia = datteren = figlia, figlie
solo = alene = solo, sola, soli, sole`,
      glosses: `è=er / det er>essere; sei=er du>essere; sono=er (jeg er)>essere; martedì=tirsdag; va=går>andare; a casa di=hjem til; casa=hus / hjem; la=den / det (artikel)>il; il=den / det (artikel); vicino al=tæt på; porto=havn; al=på / til>a; secondo piano=anden sal; ciao=hej; dice=siger>dire; signora=dame; ecco=her er; bagno=badeværelse; e=og; qui=her; c’è=der er>esserci; ci sono=der er>esserci; sul=på / mod>su; mare=hav; che bella=sikke en dejlig>bello; contento=glad; corre=løber>correre; dalla=fra>da; alla=til>a; in=i; una=en / et>un; un=en / et; foto=billede; uomo=mand; donna=kvinde; due=to; bambini=børn>il bambino; tua=din>tuo; tu=du; chiede=spørger>chiedere; sì=ja; ho=jeg har>avere; figlio=søn; mia=min>mio; mio=min; a=i / til; dove=hvor; madre=mor; padre=far; fratello=bror; allora=så; anche=også; apre=åbner>aprire; profumo=duft; del=af>di; della=af>di; caffè=kaffe; io=jeg; ma=men; oggi=i dag; non=ikke; tavolo=bord; cannoli=cannoli (kager)>il cannolo; cannolo=kage med ricotta; per=til; te=dig; me=mig; cane=hund; guarda=ser på>guardare; ride=ler>ridere; hai ragione=du har ret>avere ragione; lui=han; nuova=ny>nuovo`,
      questions: `Hvor bor Pinas børn?|Datteren bor i Milano, og sønnen bor i Rom.
Hvem er i Noras familie?|Hendes mor, far og bror i Danmark.
Hvem er «den nye datter»?|Det er Nora.`,
      exercises: `Familien er stor.|La ___ è grande.|famiglia
Jeg er i køkkenet.|Sono in ___.|cucina|In cucina er uden artikel.
Vinduet er åbent.|La ___ è aperta.|finestra
Hvor bor du?|Dove ___?|abiti|Det er dig, altså du-formen: abiti.|1: abito, abiti, abita, abitiamo, abitate, abitano
Datteren hedder Anna.|La ___ si chiama Anna.|figlia|Sønnen er il figlio, datteren er la figlia.
Nora er alene.|Nora è ___.|sola|Nora er hunkøn: sola. Om en mand: solo.`,
    },
    {
      id: 'a0-nora-6', title: 'Buon compleanno!',
      photos: [{ key: 'kaffe-plads', after: 2 }, { key: 'cassata', after: 4 }],
      text: `È sabato. Oggi è il compleanno di Nora. Nora ha trent’anni! Ma nessuno dice «auguri».
> Det er lørdag. I dag er det Noras fødselsdag. Nora bliver tredive år! Men ingen siger «tillykke».
Nora va al bar. «Ciao, Marco. Che giorno è oggi?» «È sabato», dice Marco. E il compleanno? Niente. Nora beve un caffè e va a casa. È triste.
> Nora går på baren. «Hej, Marco. Hvilken dag er det i dag?» «Det er lørdag», siger Marco. Og fødselsdagen? Ingenting. Nora drikker en kaffe og går hjem. Hun er ked af det.
Alle otto c’è un messaggio di Pina: «Vieni subito! Cannolo non mangia!» Nora corre. La porta della casa è aperta. Nora apre la porta della cucina. Non c’è luce.
> Klokken otte er der en besked fra Pina: «Kom med det samme! Cannolo spiser ikke!» Nora løber. Døren til huset er åben. Nora åbner døren til køkkenet. Der er ikke noget lys.
«Auguri, Nora!» Ecco la luce, ed ecco Pina, Marco e il cane. «Buon compleanno!» Sul tavolo c’è una torta verde e bianca. È una cassata, la torta della Sicilia!
> «Tillykke, Nora!» Der er lyset, og der er Pina, Marco og hunden. «Tillykke med fødselsdagen!» På bordet står der en grøn og hvid kage. Det er en cassata, Siciliens kage!
«Ma Cannolo mangia?» chiede Nora. «Certo! Guarda la torta», dice Marco. Pina ha un regalo piccolo. È una chiave. «È la chiave della mia casa», dice. «La porta è sempre aperta per te. Qui hai una famiglia.»
> «Men spiser Cannolo?» spørger Nora. «Selvfølgelig! Se på kagen», siger Marco. Pina har en lille gave. Det er en nøgle. «Det er nøglen til mit hus», siger hun. «Døren er altid åben for dig. Her har du en familie.»
Nora guarda la chiave e non parla. «E questo è il mio regalo», dice Marco. È un cornetto! «Domani il bar è chiuso», dice. Nora ride. «Grazie per i regali. Auguri a me!» Il cane dorme davanti alla finestra.
> Nora ser på nøglen og siger ikke noget. «Og det her er min gave», siger Marco. Det er en cornetto! «I morgen er baren lukket», siger han. Nora ler. «Tak for gaverne. Tillykke til mig!» Hunden sover foran vinduet.`,
      keys: `il compleanno = fødselsdagen = compleanno, compleanni
auguri = tillykke = auguri
la porta = døren = porta, porte
la torta = kagen = torta, torte
il regalo = gaven = regalo, regali
la chiave = nøglen = chiave, chiavi`,
      glosses: `è=er / det er>essere; sabato=lørdag; oggi=i dag; il=den / det (artikel); la=den / det (artikel)>il; i=de (artikel)>il; di=af / fra; ha=har>avere; hai=har du>avere; trent’anni=tredive år; ma=men; nessuno=ingen; dice=siger>dire; va=går>andare; al=på / til>a; bar=bar; ciao=hej; che=hvilken; giorno=dag; e=og; ed=og; niente=ingenting; beve=drikker>bere; un=en / et; una=en / et>un; caffè=kaffe; a casa=hjem; casa=hus / hjem; triste=ked af det; alle otto=klokken otte; c’è=der er>esserci; messaggio=besked; vieni=kom>venire; subito=med det samme; non=ikke; mangia=spiser>mangiare; corre=løber>correre; della=til / af>di; aperta=åben>aperto; apre=åbner>aprire; cucina=køkken; luce=lys; ecco=der er / her er; cane=hund; buon=god / til lykke med>buono; sul=på>su; tavolo=bord; verde=grøn; bianca=hvid>bianco; cassata=siciliansk kage med ricotta; sicilia=Sicilien; chiede=spørger>chiedere; certo=selvfølgelig; guarda=ser på / se på>guardare; piccolo=lille; mia=min>mio; mio=min; sempre=altid; per=for; te=dig; qui=her; famiglia=familie; parla=taler>parlare; questo=det her; cornetto=italiensk morgenbrød; domani=i morgen; chiuso=lukket; ride=ler>ridere; grazie=tak; a me=til mig; dorme=sover>dormire; davanti alla=foran; finestra=vindue`,
      questions: `Hvorfor er Nora ked af det om morgenen?|Hun tror, at alle har glemt hendes fødselsdag.
Er der noget galt med Cannolo?|Nej. Beskeden var bare for at få Nora til at komme.
Hvad får Nora af Pina?|Nøglen til Pinas hus.`,
      exercises: `I dag er det min fødselsdag.|Oggi è il mio ___.|compleanno
Tillykke, Marco!|___, Marco!|auguri|Auguri er flertal: «gode ønsker». Man siger det til fødselsdage og højtider.
Døren er lukket.|La ___ è chiusa.|porta
Kagen er god.|La ___ è buona.|torta
Jeg har en gave til dig.|Ho un ___ per te.|regalo
Hvor er nøglen?|Dov’è la ___?|chiave`,
    },
  ],
})

export const NOVELLA_A1 = novella({
  id: 'a1-clara', level: 'A1', title: 'Clara e Nino',
  intro: 'Clara lejer en lejlighed i Palermo. Nino på otte år bor ved siden af og ved alt om byen.',
  chapters: [
    {
      id: 'a1-clara-1', title: 'La guida più piccola della città',
      photos: [{ key: 'gade-aften', after: 1 }, { key: 'quattro-canti', after: 4 }],
      text: `Clara è danese e lavora al computer. Questo mese abita a Palermo, in un piccolo appartamento al terzo piano. La strada è stretta e la sera i vicini parlano da un balcone all’altro.
> Clara er dansk og arbejder ved computeren. Den her måned bor hun i Palermo i en lille lejlighed på tredje sal. Gaden er smal, og om aftenen taler naboerne sammen fra den ene altan til den anden.
Sabato mattina Clara esce di casa con una cartina in mano. Sulle scale c’è un bambino con un pallone. «Ciao! Io sono Nino e ho otto anni», dice. «Sei una turista?» «No, sono la tua vicina», risponde Clara.
> Lørdag morgen går Clara hjemmefra med et kort i hånden. På trappen sidder en dreng med en bold. «Hej! Jeg hedder Nino og er otte år», siger han. «Er du turist?» «Nej, jeg er din nabo», svarer Clara.
«Dove vai?» chiede Nino. «Cerco i Quattro Canti», dice Clara e guarda la cartina. Nino ride. «La cartina non serve e il telefono non serve! Io conosco tutte le strade. Sono la guida più piccola della città!»
> «Hvor skal du hen?» spørger Nino. «Jeg leder efter Quattro Canti», siger Clara og ser på kortet. Nino ler. «Du behøver ikke kortet, og du behøver ikke telefonen! Jeg kender alle gaderne. Jeg er byens mindste guide!»
La mamma di Nino è alla finestra. «Nino, un’ora, non di più!» «Va bene, mamma!» Nino cammina veloce. In ogni strada e a ogni angolo saluta qualcuno: il signore del bar, la signora con il cane, il ragazzo della frutta.
> Ninos mor står ved vinduet. «Nino, en time, ikke mere!» «Okay, mor!» Nino går hurtigt. I hver gade og på hvert hjørne hilser han på nogen: manden fra baren, damen med hunden, fyren med frugten.
Dopo dieci minuti arrivano in una piccola piazza con quattro palazzi uguali. «Ecco i Quattro Canti», dice Nino. «Quattro angoli! Ogni angolo ha una fontana. In ogni fontana c’è una stagione. Adesso cerchi tu: dov’è l’inverno?»
> Efter ti minutter kommer de til en lille plads med fire ens palæer. «Her er Quattro Canti», siger Nino. «Fire hjørner! Hvert hjørne har et springvand. I hvert springvand er der en årstid. Nu leder du: hvor er vinteren?»
Clara guarda e cerca. Trova un vecchio con il fuoco. «È lui! Ha freddo!» «Brava!» dice Nino. «Adesso la guida ha fame. Il gelato costa due euro.»
> Clara kigger og leder. Hun finder en gammel mand med ild. «Det er ham! Han fryser!» «Flot!» siger Nino. «Nu er guiden sulten. Isen koster to euro.»
Clara ride e mette la cartina nella borsa. Con una guida così, non serve più.
> Clara ler og lægger kortet i tasken. Med sådan en guide har hun ikke brug for det mere.`,
      keys: `la strada = gaden = strada, strade
la cartina = bykortet = cartina, cartine
la guida = guiden (også om en mand) = guida, guide
cercare = at lede efter = cercare, cerco, cerchi, cerca, cerchiamo, cercate, cercano
l’angolo = hjørnet = angolo, angoli
servire = at være til nytte, at være brug for = servire, servo, servi, serve, serviamo, servite, servono`,
      glosses: `è=er / det er>essere; danese=dansk; e=og; telefono=telefon; lavora=arbejder>lavorare; al=ved / på; computer=computer; questo mese=den her måned; abita=bor>abitare; a=i / til; in=i / på; un=en / et; una=en / et>un; piccolo=lille; piccola=lille>piccolo; più piccola=mindste>piccolo; appartamento=lejlighed; terzo piano=tredje sal; stretta=smal>stretto; la sera=om aftenen; i=de (artikel)>il; il=den / det (artikel); la=den / det (artikel)>il; le=de (artikel)>il; vicini=naboer>il vicino; vicina=nabo (kvinde)>il vicino; parlano=taler>parlare; da=fra; balcone=altan; all’altro=til den anden>altro; sabato mattina=lørdag morgen; esce=går ud>uscire; di casa=hjemmefra; con=med; in mano=i hånden; sulle scale=på trappen>la scala; c’è=der er>esserci; bambino=dreng / barn; pallone=bold; ciao=hej; io sono=jeg er>essere; ho otto anni=jeg er otte år>avere; dice=siger>dire; sei=er du>essere; turista=turist; no=nej; sono=jeg er>essere; tua=din>tuo; risponde=svarer>rispondere; dove=hvor; dov’è=hvor er>essere; tu=du; vai=skal du hen>andare; chiede=spørger>chiedere; quattro canti=Quattro Canti (de fire hjørner); quattro=fire; guarda=ser på / kigger>guardare; ride=ler>ridere; non=ikke; io=jeg; conosco=jeg kender>conoscere; tutte=alle>tutto; della=af / fra>di; del=fra / med>di; di=af; città=by; mamma=mor; alla finestra=ved vinduet; un’ora=en time; non di più=ikke mere; va bene=okay; cammina=går>camminare; veloce=hurtigt; ogni=hver; saluta=hilser på>salutare; qualcuno=nogen; signore=mand / herre; signora=dame / frue; bar=bar; cane=hund; ragazzo=fyr; frutta=frugt; dopo=efter; dieci=ti; minuti=minutter>il minuto; arrivano=kommer frem>arrivare; piazza=plads; palazzi=palæer>il palazzo; uguali=ens>uguale; ecco=her er; ha=har>avere; fontana=springvand; stagione=årstid; trova=finder>trovare; inverno=vinter; un vecchio=en gammel mand; fuoco=ild; lui=ham / han; ha freddo=fryser>avere freddo; brava=flot, dygtig>bravo; adesso=nu; ha fame=er sulten>avere fame; gelato=is; costa=koster>costare; due=to; euro=euro; mette=lægger>mettere; nella=i>in; borsa=taske; così=sådan; più=mere`,
      questions: `Hvorfor behøver Clara ikke kortet?|Nino kender alle gaderne og viser vej.
Hvordan kan Clara kende vinteren?|Han er en gammel mand med ild, fordi han fryser.
Hvad vil guiden have i løn?|En is til to euro.`,
      exercises: `Gaden er smal.|La ___ è stretta.|strada
Har du et kort over byen?|Hai una ___ della città?|cartina
Guiden taler dansk.|La ___ parla danese.|guida|La guida er hunkøn, også når det er en mand.
Clara leder efter en bar.|Clara ___ un bar.|cerca|Det er Clara, altså «hun»: cerca. Cercare har ingen præposition efter sig.|2: cerco, cerchi, cerca, cerchiamo, cercate, cercano
Apoteket er på hjørnet.|La farmacia è all’___.|angolo
Jeg har ikke brug for posen.|Il sacchetto non ___.|serve|Posen er subjekt: den «tjener ikke», altså serve. Formen passer til il sacchetto, ental.|2: servo, servi, serve, serviamo, servite, servono`,
    },
    {
      id: 'a1-clara-2', title: 'La barca del nonno',
      photos: [{ key: 'la-cala', after: 1 }, { key: 'monte-pellegrino', after: 4 }],
      text: `Domenica Nino bussa alla porta di Clara. «Oggi il nonno esce in barca. Vuoi venire?» Clara prende il cappello e la crema per il sole. Non ha una cartina: la guida è Nino!
> Søndag banker Nino på Claras dør. «I dag sejler bedstefar ud. Vil du med?» Clara tager hatten og solcremen. Hun har ikke noget kort: guiden er Nino!
Il nonno aspetta al porto. Si chiama Salvatore, ha settant’anni e le mani grandi. Cerca sempre gli occhiali, ma gli occhiali sono sulla sua testa. «Benvenuta a bordo!» dice. La barca è piccola e azzurra e ha un nome: «Rosalia».
> Bedstefar venter i havnen. Han hedder Salvatore, er halvfjerds og har store hænder. Han leder altid efter brillerne, men brillerne sidder på hans hoved. «Velkommen om bord!» siger han. Båden er lille og lyseblå og har et navn: «Rosalia».
Escono piano dal porto. Il vento è leggero e il mare è calmo. «Sai nuotare?» chiede Nino. «Sì», dice Clara. «E tu sai pescare?» «Certo! Io pesco i pesci più grandi di Palermo.» Il nonno sorride, ma non dice niente.
> De sejler langsomt ud af havnen. Vinden er let, og havet er roligt. «Kan du svømme?» spørger Nino. «Ja», siger Clara. «Og kan du fiske?» «Selvfølgelig! Jeg fanger de største fisk i Palermo.» Bedstefar smiler, men siger ikke noget.
Dalla barca la città è diversa. Le strade non si vedono più. Si vedono le case, le chiese e un grande monte. «È il Monte Pellegrino», dice il nonno. «Quando sono in mare e vedo il monte, so dov’è casa mia.»
> Fra båden er byen anderledes. Gaderne kan man ikke se mere. Man kan se husene, kirkerne og et stort bjerg. «Det er Monte Pellegrino», siger bedstefar. «Når jeg er på havet og ser bjerget, ved jeg, hvor jeg hører hjemme.»
Poi pescano. Passa mezz’ora, passa un’ora. Il vento è caldo e Clara ha sonno. «Anche il vento dorme», dice il nonno. «Ecco! Un pesce!» grida Nino. Tira, tira … e il pesce è lungo come un dito.
> Så fisker de. Der går en halv time, der går en time. Vinden er varm, og Clara er søvnig. «Selv vinden sover», siger bedstefaren. «Der! En fisk!» råber Nino. Han trækker og trækker … og fisken er lang som en finger.
Il nonno guarda il pesce, poi guarda Nino. «È il pesce più grande di oggi», dice serio. «Perché è l’unico.» Tutti ridono, e Nino lo ributta in mare.
> Bedstefar ser på fisken, og så ser han på Nino. «Det er dagens største fisk», siger han alvorligt. «For det er den eneste.» Alle ler, og Nino smider den tilbage i havet.
La sera tornano al porto. «E adesso che cosa mangiamo?» chiede Clara. Il nonno mette gli occhiali sul naso. «Dietro l’angolo c’è una pizzeria», dice. «Lì non serve pescare.»
> Om aftenen sejler de tilbage til havnen. «Og hvad skal vi så spise?» spørger Clara. Bedstefar sætter brillerne på næsen. «Rundt om hjørnet ligger der et pizzeria», siger han. «Dér behøver man ikke fiske.»`,
      keys: `la barca = båden = barca, barche
il porto = havnen = porto, porti
il vento = vinden = vento, venti
il pesce = fisken = pesce, pesci
pescare = at fiske = pescare, pesco, peschi, pesca, peschiamo, pescate, pescano
il nonno = bedstefaren = nonno, nonni`,
      glosses: `anche=også / selv; dorme=sover>dormire; domenica=søndag; bussa=banker>bussare; alla=på / til>a; porta=dør; di=af; oggi=i dag; esce=sejler ud / går ud>uscire; escono=sejler ud / går ud>uscire; in=i / på; vuoi=vil du>volere; venire=komme med; prende=tager>prendere; il=den / det (artikel); la=den / det (artikel)>il; gli=de (artikel)>il; i=de (artikel)>il; le=de (artikel)>il; cappello=hat; e=og; crema per il sole=solcreme; non=ikke; ha=har>avere; una=en / et>un; un=en / et; cartina=bykort; guida=guide; è=er / det er>essere; aspetta=venter>aspettare; al=i / ved; si chiama=hedder>chiamarsi; ha settant’anni=er halvfjerds år>avere; mani=hænder>la mano; grandi=store>grande; grande=stor; cerca=leder efter>cercare; sempre=altid; occhiali=briller (altid flertal); ma=men; sono=er>essere; sulla=på>su; sul=på>su; sua=hans / hendes>suo; testa=hoved; benvenuta=velkommen (til en kvinde)>benvenuto; a bordo=om bord; dice=siger>dire; piccola=lille>piccolo; azzurra=lyseblå>azzurro; nome=navn; piano=langsomt; dal=ud af / fra>da; dalla=fra>da; leggero=let; mare=hav; calmo=roligt; sai=kan du>sapere; nuotare=svømme; chiede=spørger>chiedere; sì=ja; tu=du; certo=selvfølgelig; io=jeg; più grandi=største>grande; più grande=største>grande; sorride=smiler>sorridere; non dice niente=siger ikke noget>dire; città=by; diversa=anderledes>diverso; strade=gader>la strada; si vedono=kan man se>vedere; più=mere; case=huse>la casa; chiese=kirker>la chiesa; monte=bjerg; quando=når; vedo=jeg ser>vedere; so=ved jeg>sapere; dov’è=hvor … er>essere; casa mia=mit hjem; poi=så; passa=der går>passare; mezz’ora=en halv time; un’ora=en time; caldo=varm; ha sonno=er søvnig>avere sonno; ecco=der! / her er; grida=råber>gridare; tira=trækker>tirare; lungo=lang; come=som; dito=finger; guarda=ser på>guardare; serio=alvorligt; perché=for / fordi; l’unico=den eneste; tutti=alle>tutto; ridono=ler>ridere; lo=den / det; ributta=smider tilbage>ributtare; la sera=om aftenen; tornano=vender tilbage>tornare; adesso=nu; che cosa=hvad; mangiamo=spiser vi>mangiare; mette=sætter>mettere; naso=næse; dietro l’angolo=rundt om hjørnet; c’è=ligger der / er der>esserci; pizzeria=pizzeria; lì=dér; serve=er det nødvendigt>servire`,
      questions: `Hvor er bedstefars briller?|På hans hoved.
Hvordan ved bedstefar, hvor hjemmet er, når han er på havet?|Han kan se Monte Pellegrino.
Hvorfor er Ninos fisk den største i dag?|Det er den eneste, de fanger.`,
      exercises: `Båden er hvid.|La ___ è bianca.|barca
Vi mødes i havnen.|Ci vediamo al ___.|porto
Vinden er kold.|Il ___ è freddo.|vento
I dag spiser vi fisk.|Oggi mangiamo il ___.|pesce
Jeg fisker med min bror.|___ con mio fratello.|pesco|Det er mig, altså jeg-formen: pesco.|0: pesco, peschi, pesca, peschiamo, pescate, pescano
Min bedstefar hedder Salvatore.|Mio ___ si chiama Salvatore.|nonno|Familie i ental er uden artikel: mio nonno.`,
    },
    {
      id: 'a1-clara-3', title: 'Una sera a teatro',
      photos: [{ key: 'teatro-massimo', after: 1 }, { key: 'teatro-massimo-aften', after: 5 }],
      text: `Clara ha due biglietti per il Teatro Massimo. La sua amica Sara, però, è a letto con la febbre. «Peccato», pensa Clara. «Con chi vado?» Poi sente un pallone sulle scale.
> Clara har to billetter til Teatro Massimo. Men hendes veninde Sara ligger i sengen med feber. «Hvor ærgerligt», tænker Clara. «Hvem skal jeg gå med?» Så hører hun en bold på trappen.
«A teatro? Io?» dice Nino. «Devo mettere la camicia?» «Sì, e anche le scarpe pulite», dice la mamma. Nino corre a casa. Dopo cinque minuti torna con la camicia bianca e i capelli bagnati. La camicia è grande, ma Nino è contento. Sembra un piccolo signore.
> «I teatret? Mig?» siger Nino. «Skal jeg have skjorte på?» «Ja, og også rene sko», siger hans mor. Nino løber hjem. Efter fem minutter kommer han tilbage med den hvide skjorte og vådt hår. Skjorten er stor, men Nino er glad. Han ligner en lille herre.
Il teatro è enorme. Davanti ci sono le scale e due leoni di bronzo. Sulle scale ci sono signore con vestiti lunghi e signori con la cravatta. «Il nonno conosce bene questo posto», dice Nino. «Vende il pesce a uno dei musicisti!»
> Teatret er kæmpestort. Foran er der trapper og to bronzeløver. På trappen står der damer med lange kjoler og herrer med slips. «Bedstefar kender godt det her sted», siger Nino. «Han sælger fisk til en af musikerne!»
Dentro è tutto rosso e oro. Trovano i loro posti e si siedono. Nino guarda in alto. «Quante luci!» Poi le luci si spengono e comincia la musica.
> Indenfor er alt rødt og guld. De finder deres pladser og sætter sig. Nino kigger op. «Hvor mange lys!» Så slukkes lysene, og musikken begynder.
Nel primo atto Nino è molto attento. Nel secondo atto il cantante canta piano, sempre più piano … e Nino chiude gli occhi. Clara sorride. Lui dorme con la testa sulla sua spalla, e la gente vicino a loro sorride anche. «Pensa al mare», pensa Clara.
> I første akt følger Nino godt med. I anden akt synger sangeren sagte, mere og mere sagte … og Nino lukker øjnene. Clara smiler. Han sover med hovedet på hendes skulder, og folk ved siden af dem smiler også. «Han tænker på havet», tænker Clara.
Alla fine tutti applaudono. Nino si sveglia e applaude più forte di tutti. «Bravo! Bravo!» grida, e anche Clara applaude. Fuori c’è un vento leggero e la piazza è piena di luci.
> Til sidst klapper alle. Nino vågner og klapper højere end alle andre. «Bravo! Bravo!» råber han, og Clara klapper også. Udenfor er der en let vind, og pladsen er fuld af lys.
«Allora, ti piace la musica?» chiede Clara. «Moltissimo!» dice Nino. «E che cosa ti piace di più?» Nino pensa un momento. «I posti», dice. «Sono più comodi del mio letto.»
> «Nå, kan du lide musikken?» spørger Clara. «Rigtig meget!» siger Nino. «Og hvad kan du bedst lide?» Nino tænker sig om et øjeblik. «Pladserne», siger han. «De er mere behagelige end min seng.»`,
      keys: `la camicia = skjorten = camicia, camicie
il posto = pladsen, stedet = posto, posti
la luce = lyset = luce, luci
la scala = trappen (ofte flertal: le scale) = scala, scale
pensare = at tænke = pensare, penso, pensi, pensa, pensiamo, pensate, pensano
applaudire = at klappe = applaudire, applaudo, applaudi, applaude, applaudiamo, applaudite, applaudono`,
      glosses: `grande=stor; ma=men; contento=glad; al=på / til>a; mare=hav; ha=har>avere; due=to; biglietti=billetter>il biglietto; per=til; il=den / det (artikel); la=den / det (artikel)>il; i=de (artikel)>il; gli=de (artikel)>il; le=de (artikel)>il; teatro=teater; sua=hendes / hans>suo; amica=veninde; però=men; è=er / det er>essere; a letto=i sengen; con=med; febbre=feber; peccato=hvor ærgerligt; chi=hvem; vado=skal jeg gå>andare; poi=så; sente=hører>sentire; un=en / et; una=en / et>un; pallone=bold; sulle=på>su; a=i / til; io=jeg; dice=siger>dire; devo=skal jeg>dovere; mettere=tage på; sì=ja; e=og; anche=også; scarpe=sko>la scarpa; pulite=rene>pulito; mamma=mor; corre=løber>correre; a casa=hjem; dopo=efter; cinque=fem; minuti=minutter>il minuto; torna=kommer tilbage>tornare; bianca=hvid>bianco; capelli=hår (altid flertal); bagnati=våde>bagnato; sembra=ligner>sembrare; piccolo=lille; signore=herre / damer; signori=herrer>il signore; enorme=kæmpestor; davanti=foran; ci sono=er der>esserci; leoni=løver>il leone; di bronzo=af bronze; vestiti=kjoler / tøj>il vestito; lunghi=lange>lungo; cravatta=slips; nonno=bedstefar; conosce=kender>conoscere; bene=godt; questo=det her; vende=sælger>vendere; pesce=fisk; uno=en; dei=af>di; musicisti=musikere>il musicista; dentro=indenfor; tutto=alt; rosso=rødt; oro=guld; trovano=finder>trovare; loro=deres / dem; si siedono=sætter sig>sedersi; guarda=kigger>guardare; in alto=op; quante=hvor mange>quanto; si spengono=slukkes>spegnersi; comincia=begynder>cominciare; musica=musik; nel=i>in; primo=første; atto=akt; molto=meget; attento=opmærksom; secondo=anden; cantante=sanger; canta=synger>cantare; piano=sagte; sempre più=mere og mere; chiude=lukker>chiudere; occhi=øjne>l’occhio; sorride=smiler>sorridere; lui=han; dorme=sover>dormire; testa=hoved; sulla=på>su; spalla=skulder; la gente=folk (altid ental); vicino a=ved siden af; alla fine=til sidst; tutti=alle>tutto; si sveglia=vågner>svegliarsi; più forte di=højere end; più=mere; bravo=flot, dygtig; grida=råber>gridare; fuori=udenfor; c’è=er der>esserci; vento=vind; leggero=let; piazza=plads (torv); piena di=fuld af>pieno di; allora=nå; ti piace=kan du lide>piacere; chiede=spørger>chiedere; moltissimo=rigtig meget; che cosa=hvad; di più=mest; momento=øjeblik; sono=er>essere; comodi=behagelige>comodo; del=end>di; mio=min; letto=seng`,
      questions: `Hvorfor går Nino med i teatret?|Claras veninde Sara har feber, så der er en billet i overskud.
Hvad gør Nino i anden akt?|Han falder i søvn på Claras skulder.
Hvad kan han bedst lide ved teatret?|Pladserne, for de er mere behagelige end hans seng.`,
      exercises: `Skjorten er ren.|La ___ è pulita.|camicia
Er pladsen ledig?|Il ___ è libero?|posto
Lyset er smukt her.|La ___ è bella qui.|luce
Jeg sidder på trappen.|Sono seduto sulle ___.|scale|Trappen i et hus er normalt flertal på italiensk: le scale. Sulle er su + le.
Jeg tænker på dig.|___ a te.|penso|Det er mig, altså jeg-formen: penso. Pensare a er «tænke på».|0: penso, pensi, pensa, pensiamo, pensate, pensano
Folk klapper.|La gente ___.|applaude|La gente er ental, så verbet er det også: applaude.|2: applaudo, applaudi, applaude, applaudiamo, applaudite, applaudono`,
    },
  ],
})
