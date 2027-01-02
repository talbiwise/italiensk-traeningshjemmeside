import { talks } from './types'

export const TALKS_B1 = talks('B1', [
  {
    id: 'amministratore', photo: 'portone', title: 'Una riunione di condominio', da: 'Til beboermøde', who: 'Amministratrice',
    setting: 'Du deltager i et møde i opgangen. I siger Lei.',
    turns: `Qualcuno vuole dire qualcosa sull’ascensore?|Vil nogen sige noget om elevatoren?|Sig, at du synes, den bør repareres hurtigst muligt.|Penso che [si debba / si deva] riparare al più presto.|Jeg synes, den bør repareres hurtigst muligt.|Efter penso che kommer congiuntivo: si debba, «man bør».|penso che=jeg synes, at; si debba=man bør; riparare=reparere; al più presto=hurtigst muligt|Penso che + congiuntivo.|Secondo me va riparato subito. // Credo che si debba riparare subito.
Il preventivo è di quattromila euro.|Tilbuddet lyder på fire tusind euro.|Spørg, om det ikke er bedst at indhente et andet tilbud.|Non sarebbe meglio [chiedere] un altro preventivo?|Ville det ikke være bedre at bede om et andet tilbud?|Chiedere er «bede om» og tager ingen præposition foran tingen.|sarebbe meglio=ville det være bedre; chiedere=bede om; un altro=et andet; preventivo=tilbud|Sarebbe meglio + grundform.|Potremmo chiedere un altro preventivo?
Buona idea. Intanto chi abita all’ultimo piano?|God idé. Hvem bor imens på øverste etage?|Sig, at det er fru Lo Bianco, og at hun har svært ved at gå op ad trapperne.|La signora Lo Bianco, che [fa] fatica a salire le scale.|Fru Lo Bianco, som har svært ved at gå op ad trapperne.|«Have svært ved» er fare fatica a. Il hun-formen: fa.|che=som; fa fatica a=har svært ved; salire=gå op ad; le scale=trapperne|Fare fatica a + grundform.|La signora Lo Bianco, e per lei è difficile salire.
Qualcuno può aiutarla con la spesa?|Kan nogen hjælpe hende med indkøbene?|Sig, at du gerne gør det, så længe elevatoren ikke virker.|Lo faccio volentieri io, [finché] l’ascensore non funziona.|Det gør jeg gerne, så længe elevatoren ikke virker.|Finché er «så længe» eller «indtil».|lo faccio=jeg gør det; volentieri=gerne; finché=så længe; non funziona=ikke virker|Io efter verbet betyder «det gør jeg».|Ci penso io! // Posso aiutarla io.`,
    end: 'Grazie! Allora mettiamolo a verbale.|Tak! Så skriver vi det i referatet.',
    tip: 'L’amministratore er den, der administrerer ejendommen. Il condominio er både ejendommen og fællesskabet af beboere.',
  },
  {
    id: 'colloquio', photo: 'kontor', title: 'Un colloquio di lavoro', da: 'Til jobsamtale', who: 'Responsabile',
    setting: 'Du søger et sommerjob på et hotel. I siger Lei.',
    turns: `Mi parli un po’ di sé.|Fortæl lidt om Dem selv.|Sig, at du har arbejdet fem år på et hotel i Odense.|[Ho lavorato] cinque anni in un albergo a Odense.|Jeg har arbejdet fem år på et hotel i Odense.|Perioden er slut, så det er passato prossimo: ho lavorato.|ho lavorato=jeg har arbejdet; cinque anni=fem år; in un albergo=på et hotel|Per kan stå foran cinque anni, men behøver ikke.|Ho lavorato per cinque anni in un albergo.
Perché vorrebbe lavorare da noi?|Hvorfor vil De gerne arbejde hos os?|Sig: fordi du vil forbedre dit italiensk og møde mennesker.|Perché vorrei [migliorare] il mio italiano e conoscere gente.|Fordi jeg gerne vil forbedre mit italiensk og møde mennesker.|Migliorare er «forbedre» og «blive bedre».|perché=fordi; vorrei=jeg vil gerne; migliorare=forbedre; il mio italiano=mit italiensk; conoscere gente=møde mennesker|Vorrei + to grundformer.|Per migliorare il mio italiano.
Qual è il Suo punto di forza?|Hvad er Deres styrke?|Sig, at du bevarer roen, også når der er mange gæster.|Riesco a [restare / rimanere] calmo anche quando ci sono molti clienti.|Jeg kan bevare roen, også når der er mange gæster.|Riuscire a er «kunne, lykkes med». Restare er «forblive».|riesco a=jeg kan; restare calmo=bevare roen; anche quando=også når; molti clienti=mange gæster|En kvinde siger calma.|Sono paziente e calmo. // Riesco a restare calma anche quando c’è molta gente.
È disponibile anche nel fine settimana?|Er De også til rådighed i weekenden?|Sig ja, hvis du har to fridage om ugen.|Sì, a condizione che io [abbia] due giorni liberi alla settimana.|Ja, på betingelse af at jeg har to fridage om ugen.|A condizione che kræver congiuntivo: abbia.|a condizione che=på betingelse af at; abbia=har; due giorni liberi=to fridage; alla settimana=om ugen|Det er nemmere at sige se ho …, og det er også rigtigt.|Sì, se ho due giorni liberi. // Sì, certo.`,
    end: 'Mi sembra ragionevole. Le faremo sapere.|Det lyder rimeligt. De hører fra os.',
    tip: 'Le faremo sapere betyder «De hører fra os». Et CV hedder il curriculum.',
  },
  {
    id: 'discussione-citta', photo: 'scooter', title: 'Il centro senza auto?', da: 'Sig din mening om trafikken', who: 'Luca',
    setting: 'I taler om biler i midtbyen. I siger tu.',
    turns: `Secondo te, il centro dovrebbe essere solo per i pedoni?|Synes du, at midtbyen kun skulle være for fodgængere?|Sig ja, du synes, det er en god idé.|Sì, credo che [sia] una buona idea.|Ja, jeg tror, det er en god idé.|Credo che kræver congiuntivo: sia, ikke è.|credo che=jeg tror, at; sia=er (congiuntivo); una buona idea=en god idé|Secondo me tager derimod almindelig form: secondo me è.|Secondo me è una buona idea.
Ma i negozianti dicono che perdono clienti.|Men de handlende siger, at de mister kunder.|Sig, at du forstår dem, men at folk handler mere, når de går.|Li capisco, [però / ma] chi cammina compra di più.|Jeg forstår dem, men den, der går, køber mere.|Però er «men» og lidt stærkere end ma.|li capisco=jeg forstår dem; però=men; chi cammina=den, der går; compra di più=køber mere|Chi betyder «den, der» og tager ental.|È vero, ma la gente a piedi compra di più.
E chi abita lontano?|Og dem, der bor langt væk?|Sig, at der skulle være flere busser.|Ci [vorrebbero / dovrebbero essere] più autobus.|Der skulle være flere busser.|Ci vorrebbero er «der ville være brug for» i flertal.|ci vorrebbero=der skulle være; più autobus=flere busser|Autobus er ens i ental og flertal.|Dovrebbero esserci più autobus. // Bisognerebbe avere più autobus.
Magari! Arrivano sempre in ritardo.|Gid! De kommer altid for sent.|Sig, at det kun ændrer sig, hvis vi bruger dem.|Cambierà solo se li [usiamo / useremo / prendiamo].|Det ændrer sig kun, hvis vi bruger dem.|Efter se om noget, der kan ske, kan man bruge presente, usiamo, eller futuro.|cambierà=det vil ændre sig; solo se=kun hvis; li=dem; usiamo=vi bruger|Li står for gli autobus.|Se li usiamo di più, cambierà.`,
    end: 'Forse hai ragione. Domani vengo in bici!|Måske har du ret. I morgen kommer jeg på cykel!',
    tip: 'Når du er uenig, så begynd med at give lidt ret: È vero, però … eller Capisco, ma …',
  },
  {
    id: 'banca', photo: 'kontor', title: 'In banca', da: 'Kortet er spærret', who: 'Impiegata',
    setting: 'Hæveautomaten har taget dit kort. I siger Lei.',
    turns: `Buongiorno, come posso aiutarLa?|Goddag, hvordan kan jeg hjælpe Dem?|Sig, at automaten har beholdt dit kort.|Il bancomat si è [tenuto / mangiato] la mia carta.|Automaten har beholdt mit kort.|Tenersi er «beholde». Med si bruges essere: si è tenuto.|il bancomat=hæveautomaten; si è tenuto=har beholdt; la mia carta=mit kort|Man siger også, at automaten har «spist» kortet.|Il bancomat ha trattenuto la mia carta.
Ha sbagliato il codice?|Har De tastet koden forkert?|Sig, at du tror det: du har tastet den forkert tre gange.|Temo di sì: l’ho [sbagliato] tre volte.|Det er jeg bange for: jeg har tastet den forkert tre gange.|L’ står for il codice, hankøn: sbagliato.|temo di sì=det er jeg bange for; l’ho sbagliato=jeg har tastet den forkert; tre volte=tre gange|Di sì og di no efter verber, der siger en mening.|Credo di sì, tre volte.
Ha un documento?|Har De legitimation?|Giv dit pas. Spørg, hvornår du kan få kortet igen.|Ecco il passaporto. Quando potrò [riavere] la carta?|Her er passet. Hvornår kan jeg få kortet igen?|Ri- betyder «igen»: riavere, «få igen».|ecco=her er; il passaporto=passet; quando=hvornår; potrò=kan jeg (fremtid); riavere=få igen; la carta=kortet|Potrò er futuro af potere.|Ecco. Quando posso riavere la carta?
Domani mattina, dopo che avremo controllato.|I morgen formiddag, når vi har kontrolleret det.|Spørg, om du imens kan hæve penge her.|Nel frattempo posso [prelevare / ritirare] qui dei soldi?|Kan jeg imens hæve penge her?|At hæve penge er prelevare.|nel frattempo=imens; posso=kan jeg; prelevare=hæve; qui=her; dei soldi=penge|Soldi er altid flertal.|E intanto come faccio a prelevare?`,
    end: 'Sì, fino a duecento euro, con il passaporto.|Ja, op til to hundrede euro, med passet.',
    tip: 'Dopo che avremo controllato er futuro anteriore: noget, der skal være færdigt, før det næste sker.',
  },
  {
    id: 'medico-dieta', photo: 'laege', title: 'Uno stile di vita più sano', da: 'Få råd hos lægen', who: 'Dottore',
    setting: 'Du er til kontrol. I siger Lei.',
    turns: `Dorme bene?|Sover De godt?|Sig, at du ikke kan falde i søvn før klokken et.|No, non riesco ad [addormentarmi] prima dell’una.|Nej, jeg kan ikke falde i søvn før klokken et.|Addormentarsi er «falde i søvn». Om dig selv: addormentarmi.|non riesco ad=det lykkes mig ikke at; addormentarmi=falde i søvn; prima dell’una=før klokken et|Det refleksive ord sidder bag på grundformen.|No, faccio fatica ad addormentarmi.
Beve molto caffè?|Drikker De meget kaffe?|Sig, at du drikker fire kopper, og at du burde drikke mindre.|Quattro tazze. [Dovrei] berne di meno.|Fire kopper. Jeg burde drikke mindre af det.|Dovrei er condizionale af dovere: «jeg burde».|quattro tazze=fire kopper; dovrei=jeg burde; berne=drikke af det; di meno=mindre|Berne er bere + ne, «af det».|Quattro al giorno. So che è troppo.
Esatto. È importante che faccia anche un po’ di movimento.|Netop. Det er vigtigt, at De også rører Dem lidt.|Sig, at du plejede at løbe, før du fik ondt i knæet.|Prima [correvo], ma adesso mi fa male un ginocchio.|Før løb jeg, men nu har jeg ondt i et knæ.|En gammel vane: imperfetto, correvo.|prima=før; correvo=løb jeg; ma adesso=men nu; mi fa male=har jeg ondt i; un ginocchio=et knæ|Prima … ma adesso … stiller to tider op mod hinanden.|Correvo, ma ho smesso per il ginocchio.
Allora nuoti. Fa bene a tutto.|Så svøm. Det er godt for alt.|Sig, at du begynder i næste uge.|D’accordo, [comincio / inizio / comincerò] la settimana prossima.|Okay, jeg begynder i næste uge.|Comincio er «jeg begynder», fra cominciare. Presente kan bruges om en plan.|d’accordo=okay; comincio=jeg begynder; la settimana prossima=næste uge|Ingen præposition foran la settimana prossima.|Va bene, ci provo!`,
    end: 'Perfetto. Ci rivediamo fra un mese.|Perfekt. Vi ses igen om en måned.',
    tip: 'Fare bene a og fare male a betyder «være godt for» og «være dårligt for».',
  },
  {
    id: 'libro', photo: 'museo', title: 'Un libro da consigliare', da: 'Tal om en bog', who: 'Libraia',
    setting: 'Du er i en boghandel. I siger Lei.',
    turns: `Cerca qualcosa in particolare?|Leder De efter noget bestemt?|Sig: en roman, der foregår på Sicilien.|Un romanzo [ambientato / che si svolge] in Sicilia.|En roman, der foregår på Sicilien.|Ambientato er «der foregår», ordret «sat i et miljø».|un romanzo=en roman; ambientato=der foregår; in Sicilia=på Sicilien|Participium kan erstatte «der …».|Vorrei un romanzo sulla Sicilia.
Ha già letto «Il Gattopardo»?|Har De læst «Leoparden»?|Sig, at du har set filmen, men ikke læst bogen endnu.|Ho visto il film, ma il libro non l’ho [ancora] letto.|Jeg har set filmen, men bogen har jeg ikke læst endnu.|«Ikke endnu» er non … ancora.|ho visto=jeg har set; il film=filmen; il libro=bogen; non l’ho ancora letto=har jeg ikke læst endnu|Bogen står først og gentages med l’.|No, ho visto solo il film.
È un po’ impegnativo, ma ne vale la pena.|Den er lidt krævende, men det er det værd.|Spørg, hvad den handler om.|[Di che cosa / Di cosa / Di che] parla?|Hvad handler den om?|Parlare di er «handle om». Præpositionen står først: di che cosa.|di che cosa=om hvad; parla=handler den|Præposition + spørgeord.|Di che cosa tratta?
Di un principe che vede finire il suo mondo.|Om en fyrste, der ser sin verden gå under.|Sig, at det lyder spændende, og at du tager den.|Sembra avvincente, lo [prendo / compro].|Det lyder spændende, jeg tager den.|Prendo er «jeg tager». Lo er bogen.|sembra=det lyder; avvincente=spændende; lo prendo=jeg tager den|Sembra + tillægsord.|Interessante! Lo prendo.`,
    end: 'Poi mi dica se Le è piaciuto!|Sig bagefter, om De kunne lide den!',
    tip: 'Ne vale la pena betyder «det er det værd». Un giallo er en krimi.',
  },
  {
    id: 'incidente', photo: 'scooter', title: 'Un piccolo incidente', da: 'Forklar, hvad der skete', who: 'Vigile',
    setting: 'Du så en scooter køre ind i en bil. I siger Lei.',
    turns: `Lei ha visto che cosa è successo?|Så De, hvad der skete?|Sig ja, du var ved at gå over gaden.|Sì, stavo [attraversando] la strada.|Ja, jeg var ved at gå over gaden.|Stavo + -ando: attraversando. «Jeg var i gang med at …».|stavo attraversando=jeg var ved at gå over; la strada=gaden|Stare i imperfetto + gerundio.|Sì, attraversavo la strada.
E allora?|Og så?|Sig, at scooteren kørte, da lyset skiftede.|Il motorino è [partito] quando è cambiato il semaforo.|Scooteren kørte, da lyset skiftede.|Partire tager essere: è partito.|il motorino=scooteren; è partito=kørte; quando=da; è cambiato=skiftede; il semaforo=lyskrydset|To handlinger, der skete: passato prossimo.|È cambiato il semaforo e il motorino è partito.
Il semaforo era rosso?|Var der rødt?|Sig, at du ikke er sikker, men at det måske var gult.|Non sono [sicuro / sicura], ma forse era giallo.|Jeg er ikke sikker, men måske var det gult.|Sicuro er «sikker». En kvinde siger sicura.|non sono sicuro=jeg er ikke sikker; forse=måske; era giallo=var det gult|Forse tager almindelig form, ikke congiuntivo.|Non lo so, mi sembra che fosse giallo.
Qualcuno si è fatto male?|Er nogen kommet til skade?|Sig nej, heldigvis ikke. Kun bilen har fået en ridse.|No, per fortuna. Solo la macchina è [stata] graffiata.|Nej, heldigvis. Kun bilen er blevet ridset.|Passiv i førnutid: è stata graffiata, for bilen er hunkøn.|per fortuna=heldigvis; solo=kun; la macchina=bilen; è stata graffiata=er blevet ridset|Essere + stato + participium.|Per fortuna no! Solo un graffio alla macchina.`,
    end: 'Grazie, può lasciarmi un recapito?|Tak, må jeg få Deres kontaktoplysninger?',
    tip: 'Farsi male er «komme til skade». Un recapito er en adresse eller et telefonnummer.',
  },
  {
    id: 'litigio', photo: 'telefono', title: 'Facciamo pace?', da: 'Bliv gode venner igen', who: 'Giulia',
    setting: 'Du glemte en aftale med Giulia. I siger tu.',
    turns: `Ti ho aspettato per un’ora!|Jeg ventede på dig i en time!|Sig undskyld: du havde glemt det helt.|Scusami, me ne [ero] completamente dimenticato.|Undskyld, det havde jeg helt glemt.|Det var sket før: trapassato. Dimenticarsi tager essere: me ne ero dimenticato.|scusami=undskyld mig; me ne ero dimenticato=jeg havde glemt det; completamente=helt|En kvinde siger dimenticata.|Scusa, me ne sono dimenticato! // Scusami, l’avevo completamente dimenticato.
Potevi almeno rispondere al telefono.|Du kunne i det mindste tage telefonen.|Sig, at du har ret, og at du burde have ringet.|Hai ragione, avrei [dovuto] chiamarti.|Du har ret, jeg burde have ringet til dig.|«Burde have» er avrei dovuto + grundform.|hai ragione=du har ret; avrei dovuto=jeg burde have; chiamarti=ringet til dig|Det modsatte af, hvad der skete.|Hai ragione, scusa. Dovevo chiamarti.
Mi sono preoccupata.|Jeg blev bekymret.|Sig, at du er ked af det, og at det ikke sker igen.|Mi dispiace, non [succederà] più.|Jeg er ked af det, det sker ikke igen.|Et løfte står i futuro: succederà.|mi dispiace=jeg er ked af det; non succederà più=det sker ikke mere|Non … più er «ikke mere».|Mi dispiace tanto. Non lo faccio più.
Va bene, ma mi devi un gelato.|Okay, men du skylder mig en is.|Sig, at hun får to. Er I venner igen?|Anche due! [Facciamo] pace?|Endda to! Skal vi være venner igen?|Facciamo pace? er «skal vi være venner igen?», fra fare pace.|anche due=endda to; facciamo pace=skal vi være venner igen|Presente i vi-form er også et forslag.|Te ne offro due! Siamo di nuovo amici?`,
    end: 'Pace! Andiamo, hai detto due!|Venner! Kom, du sagde to!',
    tip: 'Avrei dovuto er «jeg burde have», avrei potuto er «jeg kunne have» og avrei voluto er «jeg ville gerne have».',
  },
  {
    id: 'ufficio-oggetti', photo: 'posta', title: 'Dov’è il mio pacco?', da: 'Find en forsvundet pakke', who: 'Impiegata',
    setting: 'Du har ventet længe på en pakke. I siger Lei.',
    turns: `Mi dica pure.|Ja, sig frem.|Sig, at pakken skulle være kommet for en uge siden.|Il pacco doveva [arrivare] una settimana fa.|Pakken skulle være kommet for en uge siden.|Doveva arrivare er «skulle være kommet»: dovere i imperfetto + grundform.|il pacco=pakken; doveva arrivare=skulle være kommet; una settimana fa=for en uge siden|Dansk har «være kommet», italiensk kun grundform.|Aspetto un pacco da una settimana.
Ha il numero di spedizione?|Har De forsendelsesnummeret?|Sig ja, her er det. På siden står der, at den er leveret.|Eccolo. Sul sito c’è [scritto] che è stato consegnato.|Her er det. På siden står der, at den er leveret.|«Der står» er c’è scritto, ordret «der er skrevet».|eccolo=her er det; sul sito=på siden; c’è scritto=står der; è stato consegnato=er leveret|C’è scritto che + resten.|Ecco. Il sito dice che è stato consegnato.
Forse l’ha preso un vicino.|Måske har en nabo taget imod den.|Sig, at du allerede har spurgt alle.|Ho già chiesto [a] tutti.|Jeg har allerede spurgt alle.|Chiedere a qualcuno: personen står i dativ med a.|ho già chiesto=jeg har allerede spurgt; a tutti=alle|Con et pronomen: gliel’ho già chiesto.|L’ho già chiesto a tutti i vicini.
Allora apriamo un reclamo.|Så opretter vi en klage.|Spørg, hvor lang tid det tager at få svar.|Quanto ci vorrà per [avere / ricevere] una risposta?|Hvor lang tid går der, før man får svar?|Per + grundform viser målet: per avere.|quanto ci vorrà=hvor lang tid tager det; per avere=for at få; una risposta=et svar|Ci vorrà er futuro af ci vuole.|Quanto tempo ci vuole?`,
    end: 'Di solito tre giorni. Le mando una mail.|Normalt tre dage. Jeg sender Dem en mail.',
    tip: 'Un reclamo er en klage, og una pubblicità er en reklame. Det er to ord, danskere let blander sammen.',
  },
  {
    id: 'festa-santa', photo: 'incontro', title: 'Il Festino', da: 'Spørg til en tradition', who: 'Signora Lo Bianco',
    setting: 'Naboen fortæller om Palermos store fest i juli. I siger Lei.',
    turns: `Lei conosce il Festino di Santa Rosalia?|Kender De Santa Rosalias fest?|Sig, at du har hørt om den, men aldrig set den.|Ne ho sentito [parlare], ma non l’ho mai visto.|Jeg har hørt om den, men aldrig set den.|«Høre om» er sentire parlare di. Ne står for «om den».|ne ho sentito parlare=jeg har hørt om den; non l’ho mai visto=jeg har aldrig set den|Ne … sentire parlare.|Sì, ma non ci sono mai stato.
Si festeggia in luglio, con un grande carro.|Man fejrer den i juli, med en stor vogn.|Spørg, hvorfor man fejrer netop hende.|Perché si [festeggia / celebra] proprio lei?|Hvorfor fejrer man netop hende?|Si festeggia er «man fejrer». Proprio fremhæver: «netop».|perché=hvorfor; si festeggia=fejrer man; proprio lei=netop hende|Si + verbum i ental.|Perché proprio Santa Rosalia?
Si racconta che abbia salvato la città dalla peste nel 1624.|Man fortæller, at hun reddede byen fra pesten i 1624.|Spørg, om alle går ud på gaden.|E [tutti] escono in strada?|Og går alle ud på gaden?|Tutti er «alle» og tager verbet i flertal.|e=og; tutti=alle; escono=går ud; in strada=på gaden|Escono er de-formen af uscire.|E ci va tutta la città?
Tutti! Si mangiano lumache e anguria fino a mezzanotte.|Alle! Man spiser snegle og vandmelon til midnat.|Sig, at du gerne ville komme tilbage i juli for at se det.|Mi piacerebbe [tornare] a luglio per vederlo.|Jeg ville gerne komme tilbage i juli for at se det.|Mi piacerebbe er «jeg ville gerne» og tager grundform: tornare.|mi piacerebbe=jeg ville gerne; tornare=komme tilbage; a luglio=i juli; per vederlo=for at se det|Mi piacerebbe + grundform.|Vorrei tornare a luglio!`,
    end: 'La aspettiamo! E si grida: Viva Palermo e Santa Rosalia!|Vi venter Dem! Og man råber: Leve Palermo og Santa Rosalia!',
    tip: 'Si racconta che og si dice che (man siger, at) bruges, når man ikke selv står inde for det. Derefter kommer tit congiuntivo.',
  },
  {
    id: 'cambio-programma', photo: 'aeroporto', title: 'Il volo è cancellato', da: 'Ombook en rejse', who: 'Impiegato',
    setting: 'Dit fly er aflyst. I siger Lei.',
    turns: `Mi dispiace, il volo è stato cancellato.|Jeg beklager, flyet er aflyst.|Spørg, hvilke muligheder du har.|Quali [possibilità / opzioni / alternative] ho?|Hvilke muligheder har jeg?|Ord på -à er ens i flertal: la possibilità, le possibilità.|quali=hvilke; possibilità=muligheder; ho=har jeg|Quali i flertal.|E adesso che cosa posso fare?
Può partire domani o avere il rimborso.|De kan rejse i morgen eller få pengene tilbage.|Spørg, hvem der betaler for hotellet.|Se parto domani, chi [paga] l’albergo?|Hvis jeg rejser i morgen, hvem betaler så hotellet?|Chi tager verbet i ental: paga.|se parto=hvis jeg rejser; domani=i morgen; chi paga=hvem betaler; l’albergo=hotellet|Pagare tager tingen direkte, uden «for».|L’albergo è a carico vostro?
Paghiamo noi, e anche la cena.|Det gør vi, og også middagen.|Sig, at du så foretrækker at rejse i morgen.|Allora [preferisco / preferirei] partire domani.|Så foretrækker jeg at rejse i morgen.|Preferire får -isc-: preferisco.|allora=så; preferisco=jeg foretrækker; partire=at rejse; domani=i morgen|Preferisco + grundform.|Allora parto domani.
Alle sette e dieci. Le va bene?|Klokken ti over syv. Passer det Dem?|Spørg, om der er en senere afgang, så du kan sove.|Non ce n’è uno [più tardi]? Così posso dormire.|Er der ikke et senere? Så kan jeg sove.|«Senere» er più tardi.|non ce n’è uno=er der ikke et; più tardi=senere; così=så; posso dormire=kan jeg sove|Ce n’è er c’è + ne, «af dem».|È troppo presto. C’è un volo più tardi?`,
    end: 'Alle undici, ultimo posto. È Suo!|Klokken elleve, sidste plads. Den er Deres!',
    tip: 'Ved aflyste fly i EU har man rettigheder. Spørg efter il rimborso (pengene tilbage) og l’assistenza (mad og hotel).',
  },
  {
    id: 'volontariato', photo: 'mondello', title: 'Puliamo la spiaggia', da: 'Meld dig til noget frivilligt', who: 'Chiara',
    setting: 'Chiara samler frivillige til at rydde op på stranden. I siger tu.',
    turns: `Domenica puliamo la spiaggia. Ti va di venire?|På søndag rydder vi op på stranden. Har du lyst til at komme?|Sig, at du har lyst, selv om du skal tidligt op.|Sì, mi va, [anche se] devo alzarmi presto.|Ja, det har jeg lyst til, selv om jeg skal tidligt op.|Anche se er «selv om» og tager almindelig form.|mi va=jeg har lyst; anche se=selv om; devo alzarmi=jeg skal op; presto=tidligt|Anche se + almindelig form.|Volentieri, anche se è presto!
Bravo! Siamo già in venti.|Flot! Vi er allerede tyve.|Spørg, om I får handsker, eller om du selv skal have dem med.|I guanti ce li [date] voi o li devo portare io?|Giver I os handskerne, eller skal jeg selv have dem med?|Ce li date: ce = til os, li = handskerne.|i guanti=handskerne; ce li date=giver I os dem; voi=I; li devo portare=skal jeg have dem med; io=jeg|To pronominer sammen: ci + li bliver ce li.|Devo portare i guanti?
Ce li abbiamo noi. Porta solo l’acqua.|Dem har vi. Tag kun vand med.|Spørg, hvad der er mest af.|Che cosa si trova [di più]?|Hvad finder man mest af?|«Mest» om et verbum er di più.|che cosa=hvad; si trova=finder man; di più=mest|Si trova i ental.|Che cosa trovate di solito?
Plastica e mozziconi. È incredibile quanti ce ne siano.|Plastik og cigaretskod. Det er utroligt, hvor mange der er.|Sig, at hvis alle hjalp lidt, ville det være nok.|Se tutti aiutassero un po’, [basterebbe].|Hvis alle hjalp lidt, ville det være nok.|Bastare er «være nok». Efter se + aiutassero kommer condizionale: basterebbe.|se tutti aiutassero=hvis alle hjalp; un po’=lidt; basterebbe=ville det være nok|Det er en forestilling, derfor ikke almindelig form.|Se ognuno facesse la sua parte, basterebbe.`,
    end: 'Esatto! A domenica, allora.|Netop! Vi ses på søndag.',
    tip: 'Ti va di …? er en afslappet måde at spørge på: «Har du lyst til at …?»',
  },
  {
    id: 'ristrutturare', photo: 'koekken', title: 'L’idraulico', da: 'Få en håndværker', who: 'Idraulico',
    setting: 'Håndværkeren ser på dit utætte rør. I siger Lei.',
    turns: `Allora, da quando perde?|Nå, hvor længe har det dryppet?|Sig: siden det regnede i lørdags.|[Da quando] ha piovuto sabato.|Siden det regnede i lørdags.|«Siden» + en hel sætning er da quando.|da quando=siden; ha piovuto=det regnede; sabato=i lørdags|Da quando + sætning.|Da sabato, dopo la pioggia.
Il tubo è vecchio, va cambiato.|Røret er gammelt, det skal skiftes.|Spørg, om det ikke kan repareres.|Non si può [riparare / aggiustare]?|Kan det ikke repareres?|Si può + grundform: «kan man». Riparare er «reparere».|non si può=kan man ikke; riparare=reparere|Passiv på dansk, si på italiensk.|È proprio necessario cambiarlo?
Si può, ma fra un mese siamo punto e a capo.|Det kan man, men om en måned er vi lige vidt.|Sig, at det så er bedre at skifte det. Hvad koster det?|Allora è meglio cambiarlo. Quanto mi [verrebbe / verrà / viene] a costare?|Så er det bedre at skifte det. Hvad ville det komme til at koste mig?|Venire a costare er «komme til at koste». Verrebbe gør det forsigtigt.|allora=så; è meglio=er det bedre; cambiarlo=skifte det; quanto=hvor meget; verrebbe a costare=ville det komme til at koste|Lo sidder bag på cambiare.|Va bene, cambiamolo. Quanto costa?
Centoventi, con la fattura.|Et hundrede og tyve, med faktura.|Sig okay, og spørg, hvornår han kan komme.|D’accordo. Quando [potrebbe / può] venire?|Okay. Hvornår kunne De komme?|Potrebbe er «kunne De» og høfligere end può.|d’accordo=okay; quando=hvornår; potrebbe venire=kunne De komme|Spørgeord + verbum.|Va bene. Quando viene?`,
    end: 'Domani alle otto. Chiuda l’acqua, stanotte!|I morgen klokken otte. Luk for vandet i nat!',
    tip: 'Va cambiato betyder «skal skiftes»: andare + participium siger, at noget er nødvendigt.',
  },
  {
    id: 'nostalgia', photo: 'mondello', title: 'L’ultimo giorno', da: 'Sig farvel til Palermo', who: 'Signora Lo Bianco',
    setting: 'Du skal rejse hjem. I siger Lei.',
    turns: `Allora parte domani. Che peccato!|Så De rejser i morgen. Hvor er det synd!|Sig, at tiden er gået hurtigt.|Sì, il tempo è [passato / volato] in fretta.|Ja, tiden er gået hurtigt.|Passare om tiden tager essere: è passato.|il tempo=tiden; è passato=er gået; in fretta=hurtigt|Også: il tempo è volato, «tiden er fløjet».|Sì, è passato tutto troppo in fretta.
Che cosa Le mancherà di più?|Hvad kommer De til at savne mest?|Sig, at du kommer til at savne havet og hendes caponata.|Mi [mancheranno] il mare e la Sua caponata.|Jeg kommer til at savne havet og Deres caponata.|To ting giver flertal: mancheranno. Personen, der savner, står i dativ: mi.|mi mancheranno=jeg kommer til at savne; il mare=havet; e=og; la Sua caponata=Deres caponata|Mancare er bygget som piacere.|Il mare e la Sua cucina!
Gliene do un vasetto! Torna, vero?|Jeg giver Dem et glas med! De kommer igen, ikke?|Sig, at du kommer tilbage, så snart du kan.|Torno [appena] posso.|Jeg kommer tilbage, så snart jeg kan.|Appena er «så snart».|torno=jeg kommer tilbage; appena=så snart; posso=jeg kan|Man siger også appena potrò.|Certo, appena posso! // Tornerò appena potrò.
Le lascio il mio numero.|Jeg giver Dem mit nummer.|Sig tak for alt, og at du vil skrive til hende.|Grazie di tutto. Le [scriverò / scrivo]!|Tak for alt. Jeg skriver til Dem!|Et løfte kan stå i futuro: scriverò. Le er «til Dem».|grazie di tutto=tak for alt; le scriverò=jeg vil skrive til Dem|Pronomenet foran verbet.|Grazie di tutto! La chiamerò.`,
    end: 'Buon viaggio, e si ricordi di noi!|God rejse, og glem os ikke!',
    tip: 'Mi manca Palermo betyder «jeg savner Palermo». Det, man savner, er subjekt på italiensk.',
  },
])
