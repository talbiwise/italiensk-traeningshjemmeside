import { talks } from './types'

export const TALKS_A0 = talks('A0', [
  {
    id: 'ciao', photo: 'incontro', title: 'Ciao!', da: 'Hils på en ny ven', who: 'Giulia',
    setting: 'Du møder Giulia til en fest. I er jævnaldrende og siger tu.',
    turns: `Ciao! Io sono Giulia.|Hej! Jeg er Giulia.|Hils, og sig, at du hedder Tonny.|Ciao! [Mi chiamo] Tonny.|Hej! Jeg hedder Tonny.|Mi chiamo betyder ordret «jeg kalder mig». Man kan også bare sige sono.|ciao=hej; mi chiamo=jeg hedder|Mi chiamo + navnet. Der er ikke brug for et ord for «jeg».|Ciao! Sono Tonny. // Ciao, io sono Tonny. // Ciao, sono Tonny.
Piacere! Di dove sei?|Rart at møde dig! Hvor er du fra?|Sig «rart at møde dig», og sig, at du er dansk.|Piacere! Sono [danese].|Rart at møde dig! Jeg er dansk.|Danese er både «dansk» og «dansker». Ordet er ens for mænd og kvinder og skrives med lille.|piacere=rart at møde dig; sono=jeg er; danese=dansk|Man siger helst «jeg er dansk» i stedet for «jeg er fra Danmark».|Piacere! Vengo dalla Danimarca. // Piacere, sono danese.
Ah, bello! Parli italiano?|Nå, dejligt! Taler du italiensk?|Sig: lidt.|Sì, [un po’ / un poco].|Ja, lidt.|Un po’ er «lidt». Apostroffen viser, at poco er forkortet.|sì=ja; un po’=lidt|Et kort svar er nok.|Un po’. // Solo un po’. // Sì, parlo un po’ d’italiano.
Complimenti! E come stai?|Flot! Og hvordan har du det?|Sig, at du har det godt, sig tak, og spørg igen.|Bene, grazie. [E tu]?|Godt, tak. Og du?|E tu? er «og du?». Siger man De, hedder det e Lei?|bene=godt; grazie=tak; e=og; tu=du|Du behøver ikke sige «jeg har det»: bene er nok.|Sto bene, grazie. E tu? // Bene, e tu? // Benissimo, grazie. E tu?`,
    end: 'Bene anch’io! Andiamo a bere qualcosa!|Også godt! Lad os få noget at drikke!',
    tip: 'Blandt unge og til private fester siger man tu med det samme. Det er almindeligt at give to kindkys, når man kender hinanden lidt.',
  },
  {
    id: 'buongiorno', photo: 'portone', title: 'Buongiorno, signora!', da: 'Hils på naboen', who: 'Signora Lo Bianco',
    setting: 'Du møder en ældre nabo i opgangen. I siger Lei til hinanden.',
    turns: `Buongiorno!|Goddag!|Hils pænt igen på fruen.|[Buongiorno], signora!|Goddag, frue!|Buongiorno siger man til alle, man er De’s med. Ciao er for uformelt her.|buongiorno=goddag; signora=frue|Hilsen + signora. Navnet må gerne komme efter.|Buongiorno! // Buongiorno, signora Lo Bianco!
Come sta?|Hvordan har De det?|Sig, at du har det godt, sig tak, og spørg: og De?|Bene, grazie. [E Lei]?|Godt, tak. Og De?|E Lei? er det høflige «og De?». Lei skrives tit med stort.|bene=godt; grazie=tak; e Lei=og De|Lei bruges til én person, uanset køn.|Sto bene, grazie. E Lei? // Molto bene, grazie. E Lei? // Bene, e Lei?
Bene, grazie. Lei abita qui?|Godt, tak. Bor De her?|Sig ja, på anden sal.|Sì, abito [al] secondo piano.|Ja, jeg bor på anden sal.|«På anden sal» er al secondo piano: a + il = al.|sì=ja; abito=jeg bor; al secondo piano=på anden sal|Abito er jeg-formen af abitare.|Sì, al secondo piano.
Ah, che piacere! Io sono la signora Lo Bianco.|Nå, hvor hyggeligt! Jeg er fru Lo Bianco.|Sig, at det er rart at møde hende.|[Piacere], signora.|Rart at møde Dem, frue.|Piacere siger man, når man hilser på nogen første gang.|piacere=rart at møde Dem; signora=frue|Ét ord er nok.|Piacere! // Molto piacere. // Piacere, signora Lo Bianco.
Allora, buona giornata!|Så hav en god dag!|Sig tak, ønsk det samme, og sig farvel.|Grazie, [anche / altrettanto] a Lei. Arrivederci!|Tak, i lige måde. Farvel!|Anche a Lei er «også til Dem». Altrettanto betyder «i lige måde» og bruges alene.|grazie=tak; anche a Lei=også til Dem; arrivederci=farvel|A står foran Lei, for hun «får» ønsket.|Grazie, altrettanto! Arrivederci! // Grazie, arrivederci! // Grazie, anche a Lei!`,
    end: 'Arrivederci!|Farvel!',
    tip: 'I en italiensk opgang hilser man altid. Buona giornata siger man, når man går, og buona serata om aftenen.',
  },
  {
    id: 'un-caffe', photo: 'bar', title: 'Un caffè, per favore', da: 'Den første kaffe', who: 'Barista',
    setting: 'Du står ved disken i en bar. I siger Lei.',
    turns: `Buongiorno! Mi dica.|Goddag! Hvad skulle det være?|Hils, og bed om en kaffe.|Buongiorno! Un caffè, [per favore / per piacere].|Goddag! En kaffe, tak.|Per favore siger man, når man beder om noget. Grazie er først bagefter.|buongiorno=goddag; un caffè=en kaffe; per favore=vær så venlig|Nævn det, du vil have, og læg per favore til.|Un caffè, per favore. // Buongiorno, vorrei un caffè. // Buongiorno, un caffè per favore.
Un cornetto?|En cornetto?|Sig ja tak.|[Sì], grazie.|Ja tak.|Sì har accent. Uden accent er si et pronomen.|sì=ja; grazie=tak|På italiensk siger man også «ja tak».|Sì, per favore. // Sì, volentieri.
Alla crema o al cioccolato?|Med creme eller chokolade?|Vælg chokolade.|[Al] cioccolato, per favore.|Med chokolade, tak.|Smag siges med a: a + il = al cioccolato.|al cioccolato=med chokolade; per favore=vær så venlig|Gentag bare det, du vælger.|Al cioccolato. // Al cioccolato, grazie.
Ecco a Lei.|Værsgo.|Sig tak, og spørg, hvad det koster.|Grazie. [Quant’è / Quanto è]?|Tak. Hvad bliver det?|Quant’è? er «hvor meget er det?» og spørger om det hele.|grazie=tak; quant’è=hvad bliver det|Quanto + è bliver til quant’è.|Grazie. Quanto costa? // Grazie. Quanto pago? // Grazie, quant’è?`,
    end: 'Due euro e cinquanta, grazie.|To euro og halvtreds, tak.',
    tip: 'Un caffè er en espresso. De fleste drikker den stående ved disken, hvor den tit er billigere end ved bordet.',
  },
  {
    id: 'non-capisco', photo: 'incontro', title: 'Non capisco', da: 'Når du ikke forstår', who: 'Passante',
    setting: 'En fremmed taler til dig på gaden. I siger Lei.',
    turns: `Scusi, sa dov’è la fermata del 101?|Undskyld, ved De, hvor stoppestedet for 101 er?|Sig undskyld, du forstår ikke.|Mi dispiace, non [capisco / ho capito].|Beklager, jeg forstår det ikke.|Non capisco: non står lige foran verbet. Capisco er jeg-formen af capire.|mi dispiace=beklager; non=ikke; capisco=jeg forstår|Non + verbum. «Det» siges ikke.|Scusi, non capisco. // Scusi, non ho capito.
Ah, Lei non è di qui?|Nå, De er ikke herfra?|Sig nej, du er dansk.|No, [sono] danese.|Nej, jeg er dansk.|Sono er «jeg er». Jeg siges ikke.|no=nej; sono=jeg er; danese=dansk|Nationaliteten står uden «en».|No, sono danese. Mi dispiace.
Va bene, parlo piano. Dov’è la fermata?|Det er i orden, jeg taler langsomt. Hvor er stoppestedet?|Sig, at du ikke ved det.|Non lo [so].|Det ved jeg ikke.|So er jeg-formen af sapere, at vide. Lo er «det».|non=ikke; lo=det; so=jeg ved|Lær det som én helhed: non lo so.|Mi dispiace, non lo so.
Grazie lo stesso!|Tak alligevel!|Sig selv tak, og sig farvel.|[Prego / Di niente]. Arrivederci!|Selv tak. Farvel!|Prego er svaret på grazie.|prego=selv tak; arrivederci=farvel|To korte ord er nok.|Prego! // Di niente, arrivederci!`,
    end: 'Buona giornata!|God dag!',
    tip: 'Siger du non ho capito, gentager folk det gerne. Può parlare più piano? betyder «kan De tale langsommere?».',
  },
  {
    id: 'dove-bagno', photo: 'bar', title: 'Dov’è il bagno?', da: 'Spørg efter toilettet', who: 'Cameriere',
    setting: 'Du sidder på en café og har brug for toilettet. I siger Lei.',
    turns: `Prego?|Ja, værsgo?|Sig undskyld, og spørg, hvor toilettet er.|Scusi, [dov’è / dove è] il bagno?|Undskyld, hvor er toilettet?|Dove + è trækkes sammen: dov’è.|scusi=undskyld; dov’è=hvor er; il bagno=toilettet|Spørgeord + det, du leder efter.|Scusi, il bagno?
In fondo a destra.|Nede bagved til højre.|Gentag: til højre?|[A] destra?|Til højre?|«Til højre» er a destra.|a destra=til højre|At gentage er den nemmeste måde at tjekke på.|A destra, sì?
Sì. La chiave è qui.|Ja. Nøglen er her.|Sig mange tak.|Grazie [mille / tante]!|Mange tak!|Grazie mille er ordret «tusind tak».|grazie mille=mange tak|Mille er tallet tusind.|Molte grazie! // Mille grazie!
Prego. Vuole altro?|Selv tak. Ønsker De andet?|Sig nej tak, regningen, tak.|No, grazie. [Il conto], per favore.|Nej tak. Regningen, tak.|Il conto er regningen. Artiklen skal med.|no, grazie=nej tak; il conto=regningen; per favore=vær så venlig|Nævn det, du vil have, og læg per favore til.|No, grazie. Solo il conto, per favore. // No grazie, il conto per favore.`,
    end: 'Subito!|Med det samme!',
    tip: 'På skilte står der bagno, toilette eller servizi. Uomini er herrer, og donne er damer.',
  },
  {
    id: 'la-famiglia', photo: 'famiglia', title: 'La mia famiglia', da: 'Vis et familiebillede', who: 'Giulia',
    setting: 'Du viser Giulia et billede på telefonen. I siger tu.',
    turns: `Che bella foto! Chi è?|Sikke et flot billede! Hvem er det?|Sig, at det er din søster.|È [mia] sorella.|Det er min søster.|Sorella er hunkøn, så det er mia. Ét familiemedlem har ingen artikel.|è=det er; mia=min; sorella=søster|È + mia + familiemedlem.|Questa è mia sorella. // Mia sorella.
Come si chiama?|Hvad hedder hun?|Sig, at hun hedder Louise.|[Si chiama] Louise.|Hun hedder Louise.|Mi chiamo er «jeg hedder», og si chiama er «han eller hun hedder».|si chiama=hun hedder|Si chiama + navnet. «Hun» siges ikke.|Louise.
E lui?|Og ham?|Sig, at det er din far.|È [mio] padre.|Det er min far.|Padre er hankøn: mio padre, uden artikel.|è=det er; mio=min; padre=far|Samme mønster som før, men hankøn.|Lui è mio padre. // Mio padre.
Hai fratelli?|Har du brødre eller søskende?|Sig ja, du har en bror.|Sì, [ho] un fratello.|Ja, jeg har en bror.|Ho er «jeg har». H’et høres ikke.|sì=ja; ho=jeg har; un fratello=en bror|Ho + un + navneord.|Sì, uno. // Sì, un fratello.`,
    end: 'Siete una bella famiglia!|I er en dejlig familie!',
    tip: 'Hai fratelli? kan både betyde «har du brødre?» og «har du søskende?». I fratelli dækker også en blanding af brødre og søstre.',
  },
  {
    id: 'quanti-anni', photo: 'famiglia', title: 'Quanti anni hai?', da: 'Tal med et barn', who: 'Matteo',
    setting: 'Naboens lille søn er nysgerrig. I siger tu.',
    turns: `Ciao! Come ti chiami?|Hej! Hvad hedder du?|Sig dit navn, og spørg: og du?|Tonny. [E tu]?|Tonny. Og du?|E tu? sender spørgsmålet tilbage.|e=og; tu=du|Kort og godt: navnet og e tu?|Mi chiamo Tonny. E tu? // Sono Tonny, e tu?
Io sono Matteo. Ho sei anni!|Jeg er Matteo. Jeg er seks år!|Sig: Seks år? Du er stor!|Sei anni? [Sei] grande!|Seks år? Du er stor!|Sei betyder både «seks» og «du er». Her er det «du er».|sei anni=seks år; sei=du er; grande=stor|Sei + tillægsord. «Du» siges ikke.|Sei grande!
Sì! Hai un cane?|Ja! Har du en hund?|Sig nej, men du har en kat.|No, ma ho [un] gatto.|Nej, men jeg har en kat.|Gatto er hankøn: un gatto.|no=nej; ma=men; ho=jeg har; un gatto=en kat|Ma er «men».|No, ho un gatto.
Come si chiama?|Hvad hedder den?|Sig, at den hedder Mozart.|[Si chiama] Mozart.|Den hedder Mozart.|Si chiama bruges også om dyr og ting: «den hedder».|si chiama=den hedder|Samme form for han, hun og den.|Mozart.`,
    end: 'Che nome buffo! Ciao ciao!|Sikke et sjovt navn! Hej hej!',
    tip: 'Til børn siger man altid tu. Alder siges med avere: ho sei anni, ordret «jeg har seks år».',
  },
  {
    id: 'numero', photo: 'telefono', title: 'Il numero di telefono', da: 'Byt telefonnumre', who: 'Giulia',
    setting: 'I vil ses igen. I siger tu.',
    turns: `Ci vediamo domani? Hai un cellulare?|Skal vi ses i morgen? Har du en mobil?|Sig ja, selvfølgelig.|Sì, [certo / certamente].|Ja, selvfølgelig.|Certo er «selvfølgelig» og bruges hele tiden.|sì=ja; certo=selvfølgelig|To ord er nok.|Certo! // Sì!
Qual è il tuo numero?|Hvad er dit nummer?|Sig: fyrre, tolv, tyve, tredive.|Quaranta, dodici, venti, [trenta].|Fyrre, tolv, tyve, tredive.|Trenta er tredive, og tre er tre.|quaranta=fyrre; dodici=tolv; venti=tyve; trenta=tredive|Man kan sige to cifre ad gangen som på dansk, eller ét ad gangen.
Perfetto. Ti chiamo domani.|Perfekt. Jeg ringer til dig i morgen.|Spørg: Hvornår?|[Quando / A che ora]?|Hvornår?|Quando er «hvornår». Vil man have klokkeslættet, siger man a che ora?|quando=hvornår|Et spørgeord kan stå alene.|Domani quando?
Alle dieci, va bene?|Klokken ti, er det i orden?|Sig, at det er fint, og sig «vi ses i morgen».|Va bene. [A domani]!|Det er fint. Vi ses i morgen!|A domani er «til i morgen», altså «vi ses i morgen».|va bene=det er fint; a domani=vi ses i morgen|A + tidspunkt: a domani, a stasera.|Perfetto, a domani! // Sì, a domani!`,
    end: 'A domani, ciao!|Vi ses i morgen, hej!',
    tip: 'Det danske landenummer hedder il prefisso og er +45. Plus siges più.',
  },
  {
    id: 'panificio', photo: 'panificio', title: 'Al panificio', da: 'Køb brød', who: 'Panettiera',
    setting: 'Du er hos bageren om morgenen. I siger Lei.',
    turns: `Buongiorno, desidera?|Goddag, hvad ønsker De?|Hils, og bed om et brød.|Buongiorno, [vorrei] del pane.|Goddag, jeg vil gerne have noget brød.|Vorrei er «jeg vil gerne have» og er den høflige måde at bede om noget på.|buongiorno=goddag; vorrei=jeg vil gerne have; del pane=noget brød|Vorrei + det, du vil have. Del er «noget».|Buongiorno, del pane per favore. // Buongiorno, vorrei il pane. // Buongiorno! Vorrei un pane.
Questo o questo?|Det her eller det her?|Sig: det her, tak.|[Questo], per favore.|Det her, tak.|Questo er «det her» om noget i hankøn. Pane er hankøn.|questo=det her; per favore=vær så venlig|Peg, og sig questo.|Questo qui, per favore. // Questo, grazie.
Altro?|Andet?|Bed om to cornetti.|Sì, due [cornetti].|Ja, to cornetter.|Cornetto får -i i flertal: due cornetti.|sì=ja; due=to; cornetti=croissanter|Efter et tal står ordet i flertal.|Sì, anche due cornetti. // Due cornetti, per favore. // Sì, due cornetti, per favore.
Bene. Basta così?|Fint. Er det det hele?|Sig ja, det er det. Spørg, hvad det koster.|Sì, basta così. [Quant’è / Quanto è]?|Ja, det er det hele. Hvad bliver det?|Quant’è? spørger om det samlede beløb.|sì=ja; basta così=det er det hele; quant’è=hvad bliver det|Gentag hendes ord: basta così.|Sì, grazie. Quant’è? // Sì, basta così. Quanto pago?`,
    end: 'Tre euro e venti.|Tre euro og tyve.',
    tip: 'I Palermo er brødet tit drysset med sesamfrø, på siciliansk giuggiulena. Bageren hedder il panificio eller il forno.',
  },
  {
    id: 'tabaccheria', photo: 'tabaccheria', title: 'Un biglietto per l’autobus', da: 'Køb en busbillet', who: 'Tabaccaio',
    setting: 'Du er i en kiosk med et stort T på skiltet. I siger Lei.',
    turns: `Buonasera!|Godaften!|Hils, og bed om to busbilletter.|Buonasera! Due [biglietti] per l’autobus, per favore.|Godaften! To billetter til bussen, tak.|Biglietto får -i i flertal: due biglietti.|buonasera=godaften; due=to; biglietti=billetter; per l’autobus=til bussen|Tal + ting + per favore.|Due biglietti dell’autobus, per favore. // Buonasera! Due biglietti, per favore.
Ecco. Altro?|Værsgo. Andet?|Sig nej tak, det er det hele.|No, grazie. [Basta] così.|Nej tak. Det er det hele.|Basta er «det er nok», og basta così er «det er det hele».|no, grazie=nej tak; basta così=det er det hele|Basta così kan bruges i alle butikker.|No, basta così, grazie. // No, grazie.
Paga con la carta?|Betaler De med kort?|Sig ja, med kort.|Sì, [con] la carta.|Ja, med kort.|Con er «med». Italiensk siger «med kortet».|sì=ja; con=med; la carta=kortet|Gentag spørgsmålets ord.|Sì, con la carta, grazie. // Sì, grazie.
Prego, qui.|Værsgo, her.|Sig tak, og ønsk en god aften.|Grazie. Buona [serata]!|Tak. Hav en god aften!|Buona serata siger man, når man går. Buonasera er, når man kommer.|grazie=tak; buona serata=hav en god aften|Serata er aftenen som oplevelse.|Grazie, buonasera! // Grazie, arrivederci! // Grazie mille, buona serata!`,
    end: 'Anche a Lei!|I lige måde!',
    tip: 'Kiosken med et T over døren hedder la tabaccheria. Her kan man tit købe både busbilletter, frimærker og taletid.',
  },
  {
    id: 'che-giorno', photo: 'telefono', title: 'Che fai sabato?', da: 'Lav en aftale', who: 'Giulia',
    setting: 'Giulia ringer. I siger tu.',
    turns: `Pronto, ciao! Sono Giulia.|Hallo, hej! Det er Giulia.|Hils, og spørg, hvordan hun har det.|Ciao Giulia! [Come stai / Come va]?|Hej Giulia! Hvordan har du det?|Come stai? er «hvordan har du det?». Come va? er «hvordan går det?».|ciao=hej; come stai=hvordan har du det|Spørgeordet først, så verbet.|Ciao! Come stai? // Ciao Giulia, tutto bene?
Bene! Che fai sabato?|Godt! Hvad laver du på lørdag?|Sig: ikke noget. Hvorfor?|[Niente / Nulla]. Perché?|Ikke noget. Hvorfor?|Niente er «ikke noget». Som svar kan det stå alene.|niente=ikke noget; perché=hvorfor|To korte svar lige efter hinanden.|Niente, perché?
Andiamo al mare?|Skal vi tage til stranden?|Sig: Ja, gerne! Hvornår?|Sì, [volentieri]! A che ora?|Ja, gerne! Hvad tid?|Volentieri er «gerne» og er det naturlige ja til en invitation.|sì=ja; volentieri=gerne; a che ora=hvad tid|A che ora? spørger om klokkeslættet.|Sì, certo! Quando? // Volentieri! A che ora? // Sì, volentieri! Quando?
Alle nove, in stazione.|Klokken ni, på stationen.|Gentag klokken ni, og sig «vi ses på lørdag».|[Alle] nove, va bene. A sabato!|Klokken ni, fint. Vi ses på lørdag!|Klokkeslæt er a + le = alle.|alle nove=klokken ni; va bene=det er fint; a sabato=vi ses på lørdag|Gentag tiden, så I er sikre.|Va bene, alle nove. A sabato! // Perfetto, a sabato!`,
    end: 'A sabato, ciao!|Vi ses på lørdag, hej!',
    tip: 'Man tager telefonen med pronto. Det betyder egentlig «klar».',
  },
  {
    id: 'che-cos-e', photo: 'mercato', title: 'Che cos’è?', da: 'Peg på markedet', who: 'Venditrice',
    setting: 'Du ser noget, du ikke kender, på markedet. I siger Lei.',
    turns: `Prego, mi dica!|Værsgo, sig frem!|Peg, og spørg, hvad det er.|Che [cos’è / cosa è]?|Hvad er det?|Cosa + è trækkes sammen: che cos’è?|che cos’è=hvad er det|Det er hele spørgsmålet. Peg samtidig.|Scusi, che cos’è? // Cos’è? // Cos’è questo?
È un fico d’India. È dolce!|Det er en kaktusfigen. Den er sød!|Spørg: Hvad koster den?|[Quanto costa / Quanto viene]?|Hvad koster den?|Quanto costa er «hvor meget koster den». Om flere ting hedder det quanto costano.|quanto=hvor meget; costa=den koster|Quanto + verbum.|Quant’è? // E quanto costa?
Cinquanta centesimi. Vuole provare?|Halvtreds cent. Vil De prøve?|Sig ja tak, én.|Sì, [uno], grazie.|Ja, én, tak.|Fico er hankøn. Når tallet står alene, hedder det uno.|sì=ja; uno=én; grazie=tak|Foran et navneord ville det være un: un fico.|Sì, grazie. // Sì, per favore.
Allora, è buono?|Nå, er den god?|Sig, at den er meget god.|Sì, è [molto] buono!|Ja, den er meget god!|Molto er «meget» og ændrer sig ikke foran et tillægsord.|sì=ja; è=den er; molto=meget; buono=god|Buono ender på -o, fordi fico er hankøn.|È buonissimo! // Molto buono! // Sì, è buono!`,
    end: 'Ha visto? Arrivederci!|Der kan De se! Farvel!',
    tip: 'Kaktusfigner har bitte små torne i skallen. Lad sælgeren skrælle dem for dig.',
  },
  {
    id: 'hotel-arrivo', photo: 'hotel', title: 'Buonasera, ho una prenotazione', da: 'Ankomst på hotellet', who: 'Receptionist',
    setting: 'Du kommer til hotellet om aftenen. I siger Lei.',
    turns: `Buonasera, prego.|Godaften, værsgo.|Hils, og sig, at du har en reservation.|Buonasera, [ho] una prenotazione.|Godaften, jeg har en reservation.|Ho er «jeg har». Una prenotazione er det, man har bestilt i forvejen.|buonasera=godaften; ho=jeg har; una prenotazione=en reservation|Ho + en ting.|Buonasera. Ho prenotato una camera. // Ho una prenotazione.
Il Suo nome?|Deres navn?|Sig dit efternavn: Jensen.|[Mi chiamo / Sono] Jensen.|Jeg hedder Jensen.|Mi chiamo er «jeg hedder». Man kan også nøjes med navnet.|mi chiamo=jeg hedder|Navnet alene er også et fint svar.|Jensen.
Ecco, due notti. Il passaporto, per favore.|Her er det, to nætter. Passet, tak.|Ræk det frem, og sig værsgo.|[Ecco / Prego].|Værsgo.|Ecco er «her er det» og siges, når man rækker noget frem.|ecco=værsgo, her er det|Ét ord er nok.|Ecco a Lei. // Eccolo. // Sì, ecco.
Grazie. La camera è la dodici.|Tak. Værelset er nummer tolv.|Gentag tallet, og spørg, hvor det er.|Dodici. E [dov’è / dove è]?|Tolv. Og hvor er det?|Dov’è er dove + è. «Det» siges ikke.|dodici=tolv; e=og; dov’è=hvor er det|Gentag tal højt, så du er sikker.|Dov’è? // Grazie. Dov’è?
Al primo piano. Ecco la chiave.|På første sal. Her er nøglen.|Sig mange tak og godnat.|Grazie mille. [Buonanotte / Buona notte]!|Mange tak. Godnat!|Buonanotte siger man kun, når nogen skal sove.|grazie mille=mange tak; buonanotte=godnat|Skal du ud igen, siger du buona serata.|Grazie, buonanotte! // Grazie mille!`,
    end: 'Buonanotte!|Godnat!',
    tip: 'Hoteller i Italien skal registrere gæsterne, så de beder altid om pas eller id. Byen kan også opkræve en lille turistskat per nat.',
  },
  {
    id: 'mi-piace', photo: 'gelato', title: 'Che gelato vuoi?', da: 'Køb is med en ven', who: 'Giulia',
    setting: 'I står foran isbutikken. I siger tu.',
    turns: `Ti piace il gelato?|Kan du lide is?|Sig: Ja, meget!|Sì, [molto / tanto / moltissimo]!|Ja, meget!|Molto er «meget». Her hører det til verbet piace.|sì=ja; molto=meget|Mi piace er «jeg kan lide», men molto er nok som svar.|Sì, mi piace molto! // Sì, tantissimo!
Che gusto vuoi?|Hvilken smag vil du have?|Sig: citron og chokolade.|[Limone / Al limone] e cioccolato.|Citron og chokolade.|Limone er citron. Om smag siger man også al limone.|limone=citron; e=og; cioccolato=chokolade|E uden accent er «og».|Limone e cioccolato, grazie.
Cono o coppetta?|Vaffel eller bæger?|Vælg vaffel.|Un [cono], per favore.|En vaffel, tak.|Cono er hankøn: un cono. Coppetta er hunkøn: una coppetta.|un cono=en vaffel; per favore=vær så venlig|Gentag det ord, du vælger.|Cono. // Cono, grazie.
Pago io!|Jeg betaler!|Sig: Nej, jeg betaler!|No, pago [io]!|Nej, jeg betaler!|Io kommer med og står sidst, fordi der er tryk på «jeg».|no=nej; pago=jeg betaler; io=jeg|Pago er nok til «jeg betaler». Io til sidst betyder «jeg, ikke du».|No no, pago io! // No, io!`,
    end: 'Va bene, grazie! La prossima volta pago io.|Okay, tak! Næste gang betaler jeg.',
    tip: 'På Sicilien spiser mange is i en brioche, også om morgenen. Det hedder brioche con gelato.',
  },
  {
    id: 'dove-abiti', photo: 'incontro', title: 'Dove abiti?', da: 'Fortæl lidt om dig selv', who: 'Marco',
    setting: 'Du sidder ved siden af Marco på en bænk. I siger tu.',
    turns: `Sei in vacanza?|Er du på ferie?|Sig ja, i fire uger.|Sì, [per] quattro settimane.|Ja, i fire uger.|Per viser, hvor længe noget varer.|sì=ja; per=i; quattro=fire; settimane=uger|Per + tid. Settimana får -e i flertal.|Sì, quattro settimane.
Che bello! E dove abiti in Danimarca?|Hvor dejligt! Og hvor bor du i Danmark?|Sig, at du bor i Odense.|[Abito / Vivo] a Odense.|Jeg bor i Odense.|Abito er jeg-formen af abitare. Foran byer står a.|abito=jeg bor; a=i|A + by. «Jeg» siges ikke.|A Odense. // Vivo a Odense.
È una città grande?|Er det en stor by?|Sig nej, den er lille, men smuk.|No, è piccola, [ma / però] bella.|Nej, den er lille, men smuk.|Ma er «men».|no=nej; è=den er; piccola=lille; ma=men; bella=smuk|Città er hunkøn, så piccola og bella ender på -a.|No, è piccola ma bella. // No, è piccola.
Che lavoro fai?|Hvad arbejder du med?|Sig, at du arbejder på et kontor.|Lavoro [in] un ufficio.|Jeg arbejder på et kontor.|«På et kontor» er in un ufficio.|lavoro=jeg arbejder; in=på; un ufficio=et kontor|Lavoro er både «jeg arbejder» og «arbejde».|In un ufficio. // Lavoro in ufficio.`,
    end: 'Allora, buone vacanze a Palermo!|Jamen så god ferie i Palermo!',
    tip: 'Kender du ikke ordet for dit arbejde, kan du sige lavoro in … og stedet: in un ospedale, in una scuola, in banca.',
  },
])
