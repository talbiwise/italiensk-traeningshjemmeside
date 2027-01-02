import { talks } from './types'

export const TALKS_A1 = talks('A1', [
  {
    id: 'pizzeria', photo: 'pizzeria', title: 'In pizzeria', da: 'Bestil en pizza', who: 'Cameriera',
    setting: 'I er to, der vil spise pizza. Du og tjeneren siger Lei.',
    turns: `Buonasera! In quanti siete?|Godaften! Hvor mange er I?|Sig, at I er to.|Buonasera! [Siamo] in due.|Godaften! Vi er to.|Antallet af personer siges med essere in: siamo in due.|siamo=vi er; in due=to personer|Siamo in + tal.|Buonasera, in due. // In due, grazie. // Due persone, grazie.
Fuori o dentro?|Ude eller inde?|Sig: udenfor, hvis der er plads.|Fuori, se [c’è] posto.|Udenfor, hvis der er plads.|Der er = c’è, når det er én ting. Posto er ental.|fuori=udenfor; se=hvis; c’è=der er; posto=plads|Se + c’è + det, du håber på.|Fuori, grazie. // Fuori, per favore.
Ecco il menù. Da bere?|Her er menuen. Noget at drikke?|Bestil en øl og en flaske vand.|Una birra e [una bottiglia] d’acqua, per favore.|En øl og en flaske vand, tak.|Bottiglia er hunkøn: una bottiglia. Efter mængden kommer di, her d’.|una birra=en øl; e=og; una bottiglia=en flaske; d’acqua=vand|Mængde + di + det, du vil have.|Una birra e dell’acqua, per favore. // Una birra e una bottiglia d’acqua.
E da mangiare?|Og at spise?|Sig, at du vil have en margherita uden basilikum.|[Vorrei / Prendo] una margherita senza basilico.|Jeg vil gerne have en margherita uden basilikum.|Vorrei er høfligt. Prendo (jeg tager) er også helt almindeligt.|vorrei=jeg vil gerne have; una margherita=en pizza med tomat og ost; senza=uden; basilico=basilikum|Senza + tingen, uden artikel.|Una margherita senza basilico, per favore. // Per me una margherita senza basilico.
Tutto bene? Vi piace?|Er alt godt? Kan I lide det?|Sig, at pizzaen er rigtig god.|Sì, la pizza è [buonissima / ottima / molto buona]!|Ja, pizzaen er rigtig god!|-issima betyder «rigtig», og pizza er hunkøn: buonissima.|sì=ja; la pizza=pizzaen; è=er; buonissima=rigtig god|Tillægsordet retter sig efter la pizza og ender på -a.|È buonissima! // Sì, molto buona! // Tutto buonissimo, grazie!`,
    end: 'Mi fa piacere! Buon appetito!|Det glæder mig! God appetit!',
    tip: 'I Italien får man normalt én pizza per person og spiser den med kniv og gaffel eller med fingrene. Der er tit en lille kuvertpris, il coperto.',
  },
  {
    id: 'colazione', photo: 'bar', title: 'La colazione in albergo', da: 'Morgenmad på hotellet', who: 'Receptionist',
    setting: 'Du spørger i receptionen om morgenmaden. I siger Lei.',
    turns: `Buonasera, mi dica.|Godaften, hvad kan jeg hjælpe med?|Spørg, hvornår der er morgenmad.|[A che ora] è la colazione?|Hvad tid er der morgenmad?|A che ora er «hvad tid». A’et skal med på italiensk.|a che ora=hvad tid; è=er; la colazione=morgenmaden|A che ora + verbum + det, det handler om.|Buonasera! A che ora è la colazione? // Quando è la colazione? // A che ora c’è la colazione?
Dalle sette alle dieci.|Fra klokken syv til ti.|Spørg, hvor det er.|E [dov’è / dove è]?|Og hvor er det?|Dov’è = dove + è. «Det» siges ikke.|e=og; dov’è=hvor er det|Ét spørgeord og è.|Dov’è? // E dove?
Al primo piano, in fondo al corridoio.|På første sal, for enden af gangen.|Sig, at du ikke spiser æg. Er det et problem?|Non mangio [le uova / uova]. È un problema?|Jeg spiser ikke æg. Er det et problem?|Uovo er uregelmæssigt: l’uovo, le uova.|non mangio=jeg spiser ikke; le uova=æg; un problema=et problem|Non foran verbet. Problema er hankøn.|Non mangio uova, va bene?
Nessun problema. C’è anche la frutta.|Intet problem. Der er også frugt.|Sig perfekt, og bed om at blive vækket klokken syv.|Perfetto. [Può] svegliarmi alle sette?|Perfekt. Kan De vække mig klokken syv?|Può er den høflige form af potere: «kan De». Mi hænger bagpå svegliare.|perfetto=perfekt; può=kan De; svegliarmi=vække mig; alle sette=klokken syv|Può + grundform. Mig (mi) sættes bagpå.|Perfetto. Mi può svegliare alle sette? // Può svegliarmi alle sette, per favore?`,
    end: 'Certo. Buonanotte!|Selvfølgelig. Godnat!',
    tip: 'Italiensk morgenmad er tit sød: cornetto, kager og kaffe. Brød med ost og skinke finder du mest på hoteller.',
  },
  {
    id: 'treno', photo: 'stazione', title: 'Alla stazione', da: 'Køb en togbillet til Cefalù', who: 'Bigliettaia',
    setting: 'Du står ved billetlugen på hovedbanegården. I siger Lei.',
    turns: `Buongiorno. Dove va?|Goddag. Hvor skal De hen?|Bed om en returbillet til Cefalù.|Un biglietto [di andata e ritorno / andata e ritorno] per Cefalù, per favore.|En returbillet til Cefalù, tak.|Di andata e ritorno er «ud og hjem». Målet siges med per.|un biglietto=en billet; di andata e ritorno=tur-retur; per=til|Billet + slags + per + by.|Buongiorno, andata e ritorno per Cefalù. // Andata e ritorno per Cefalù, per favore.
Per oggi?|Til i dag?|Sig ja, og spørg, hvornår det næste tog kører.|Sì. Quando [parte] il prossimo treno?|Ja. Hvornår kører det næste tog?|Partire er «afgå». Toget er «han», så det er parte.|sì=ja; quando=hvornår; parte=kører; il prossimo treno=det næste tog|Spørgeord, verbum og så toget.|Sì. A che ora parte il prossimo treno? // Sì, a che ora parte?
Alle undici e dieci, dal binario quattro.|Ti over elleve, fra spor fire.|Spørg, om man skal skifte.|Devo [cambiare]?|Skal jeg skifte?|Cambiare er «skifte». Efter devo står verbet i grundform.|devo=skal jeg; cambiare=skifte|Devo + grundform.|Bisogna cambiare? // Devo cambiare treno?
No, è diretto.|Nej, det er direkte.|Spørg, hvor længe turen varer.|Quanto [dura] il viaggio?|Hvor længe varer turen?|Durare er «vare». Il viaggio er ental: dura.|quanto=hvor længe; dura=varer; il viaggio=turen|Quanto + verbum + det, det handler om.|Quanto ci mette? // Quanto tempo ci vuole?
Circa un’ora.|Cirka en time.|Sig tak, og spørg, om du kan betale med kort.|Grazie. [Posso] pagare con la carta?|Tak. Kan jeg betale med kort?|Posso er «kan jeg» eller «må jeg». Derefter grundform.|grazie=tak; posso=kan jeg; pagare=betale; con la carta=med kort|Posso + grundform + con + kortet.|Grazie. Posso pagare con carta? // Grazie. Accettate la carta?`,
    end: 'Certo. Ecco il biglietto, buon viaggio!|Selvfølgelig. Her er billetten, god rejse!',
    tip: 'Har du en papirbillet til et regionaltog, skal den stemples i maskinen før afgang. Tjek altid tid og spor på tavlen på stationen.',
  },
  {
    id: 'vestiti', photo: 'toejbutik', title: 'Nel negozio di vestiti', da: 'Prøv en skjorte', who: 'Commessa',
    setting: 'Du er i en tøjbutik. I siger Lei.',
    turns: `Buongiorno, posso aiutarLa?|Goddag, kan jeg hjælpe Dem?|Sig, at du leder efter en skjorte.|Sì, [cerco / sto cercando] una camicia.|Ja, jeg leder efter en skjorte.|Cerco er «jeg leder efter», fra cercare. Der er ingen præposition på italiensk.|sì=ja; cerco=jeg leder efter; una camicia=en skjorte|Cerco + tingen direkte.|Cerco una camicia. // Buongiorno, cerco una camicia.
Di che colore?|I hvilken farve?|Sig: hvid eller lyseblå.|[Bianca] o azzurra.|Hvid eller lyseblå.|Farven retter sig efter la camicia, der er hunkøn: bianca.|bianca=hvid; o=eller; azzurra=lyseblå|Begge farver ender på -a. O er «eller».|Bianca o celeste.
Che taglia porta?|Hvilken størrelse bruger De?|Sig medium, og spørg, om du må prøve den.|La media. [La posso] provare?|Medium. Må jeg prøve den?|La posso provare: la står for la camicia. Den kan stå foran posso eller bagpå: posso provarla.|la media=medium; la posso=må jeg … den; provare=prøve|Posso + grundform. «Den» er la.|La media. Posso provarla? // Media. Posso provarla? // La M. Posso provarla?
Certo, il camerino è lì. Come va?|Selvfølgelig, prøverummet er der. Hvordan passer den?|Sig, at den er lidt stor. Har de en mindre?|È [un po’] grande. C’è una taglia più piccola?|Den er lidt stor. Findes den i en mindre størrelse?|Un po’ er «lidt» foran et tillægsord.|è=den er; un po’=lidt; grande=stor; c’è=er der; una taglia=en størrelse; più piccola=mindre|«Mindre» er più piccola, ordret «mere lille».|È un po’ grande. Avete una taglia più piccola? // È troppo grande. Avete una taglia più piccola?
Ecco la small.|Her er small.|Sig perfekt, du tager den.|Perfetta, la [prendo / compro]!|Perfekt, jeg tager den!|Prendo er «jeg tager». La er «den» om skjorten.|perfetta=perfekt; la=den; prendo=jeg tager|Pronomenet står foran verbet.|La prendo! // Perfetto, la prendo! // Va bene, la prendo.`,
    end: 'Ottima scelta! La cassa è lì.|Et godt valg! Kassen er derovre.',
    tip: 'Butikker holder tit lukket midt på dagen og har igen åbent om eftermiddagen. I sconti eller saldi er udsalg.',
  },
  {
    id: 'telefono-amico', photo: 'telefono', title: 'Usciamo stasera?', da: 'Aftal at gå ud', who: 'Marco',
    setting: 'Marco ringer. I siger tu.',
    turns: `Ciao! Che fai stasera?|Hej! Hvad laver du i aften?|Sig, at du ikke har planer. Hvorfor?|[Non ho] programmi. Perché?|Jeg har ingen planer. Hvorfor?|Non ho er «jeg har ikke», og non står altid foran. «Ingen» behøver ikke oversættes.|non ho=jeg har ikke; programmi=planer; perché=hvorfor|Non ho + navneord i flertal.|Niente, perché? // Niente di speciale. Perché?
Andiamo al cinema?|Skal vi gå i biografen?|Spørg, hvilken film der går.|Che film [c’è / danno / fanno]?|Hvilken film er der?|Che film er «hvilken film», og der er = c’è.|che film=hvilken film; c’è=er der|Che + navneord uden artikel.|Che film? // Cosa danno?
Una commedia italiana.|En italiensk komedie.|Sig, at det er en god idé, men at du forstår lidt italiensk.|Buona idea, ma [capisco] poco l’italiano.|God idé, men jeg forstår kun lidt italiensk.|Capire får -isc-: capisco. Poco er «kun lidt».|buona idea=god idé; ma=men; capisco=jeg forstår; poco=kun lidt; l’italiano=italiensk|Poco står lige efter verbet.|Buona idea! Ma capisco poco. // Va bene, ma non capisco tutto.
Ci sono i sottotitoli!|Der er undertekster!|Sig: Så kommer jeg. Hvad tid mødes vi?|Allora [vengo]! A che ora ci vediamo?|Så kommer jeg! Hvad tid ses vi?|Vengo er jeg-formen af venire. Man bruger venire, når man kommer hen til den anden.|allora=så; vengo=jeg kommer; a che ora=hvad tid; ci vediamo=vi ses|Ci vediamo betyder «vi ser hinanden».|Allora va bene! A che ora? // Allora vengo. A che ora?
Alle otto e mezza davanti al Politeama.|Klokken halv ni foran Politeama.|Gentag tiden, og sig «vi ses senere».|Otto [e mezza], perfetto. A dopo!|Halv ni, perfekt. Vi ses senere!|Halv ni er «otte og en halv»: le otto e mezza.|otto e mezza=halv ni; perfetto=perfekt; a dopo=vi ses senere|Italiensk tæller fra den hele time, dansk mod den næste.|Alle otto e mezza. A dopo! // Va bene, a dopo!`,
    end: 'A dopo!|Vi ses senere!',
    tip: 'Halv ni er le otto e mezza. Pas på, for danskere møder let en time for sent eller for tidligt.',
  },
  {
    id: 'taxi', photo: 'taxi', title: 'In taxi', da: 'Fra lufthavnen til byen', who: 'Tassista',
    setting: 'Du sætter dig ind i en taxa. I siger Lei.',
    turns: `Buongiorno, dove La porto?|Goddag, hvor skal jeg køre Dem hen?|Sig: Via Roma 50, tak.|[In] via Roma cinquanta, per favore.|Via Roma 50, tak.|«På» eller «til» en gade er in: in via Roma.|in=til; via=gade; cinquanta=halvtreds|In via + navn + nummer.|Via Roma cinquanta, per favore. // Buongiorno, in via Roma cinquanta.
Va bene. È la prima volta a Palermo?|Okay. Er det første gang i Palermo?|Sig ja, du bliver her i en måned.|Sì, [resto / rimango / sto] qui un mese.|Ja, jeg bliver her i en måned.|Resto er «jeg bliver», fra restare. Om varigheden kan per udelades.|sì=ja; resto=jeg bliver; qui=her; un mese=en måned|Verbum + sted + tid.|Sì. Resto un mese. // Sì, resto qui per un mese.
Ah, che fortuna! Le piace il mare?|Nå, hvor heldigt! Kan De lide havet?|Sig, at du elsker havet.|Sì, [amo / adoro] il mare!|Ja, jeg elsker havet!|Amo er «jeg elsker», fra amare. Artiklen skal med: il mare.|sì=ja; amo=jeg elsker; il mare=havet|Italiensk bruger artiklen om ting i almindelighed.|Sì, mi piace molto! // Sì, moltissimo!
Allora deve andare a Mondello.|Så skal De tage til Mondello.|Spørg, om det er langt væk.|È [lontano]?|Er det langt væk?|Lontano er «langt væk». Det modsatte er vicino.|è=er det; lontano=langt væk|È + tillægsord. «Det» siges ikke.|È lontano da qui? // È vicino?
No, mezz’ora in autobus. Eccoci arrivati!|Nej, en halv time med bus. Så er vi her!|Spørg, hvad det koster, og bed om en kvittering.|Quant’è? Vorrei una [ricevuta], per favore.|Hvad bliver det? Jeg vil gerne have en kvittering, tak.|Ricevuta er en kvittering og hunkøn: una ricevuta.|quant’è=hvad bliver det; vorrei=jeg vil gerne have; una ricevuta=en kvittering|To korte sætninger.|Quant’è? E una ricevuta, per favore. // Quanto pago? Vorrei una ricevuta.`,
    end: 'Ecco a Lei. Buon soggiorno!|Værsgo. Hav et godt ophold!',
    tip: 'Spørg altid om prisen, før du kører, eller bed om taxameteret (il tassametro). Der kan være en fast pris fra lufthavnen.',
  },
  {
    id: 'museo', photo: 'museo', title: 'Al museo', da: 'Køb billet til museet', who: 'Cassiera',
    setting: 'Du står ved kassen på et museum. I siger Lei.',
    turns: `Buongiorno!|Goddag!|Bed om to billetter.|Buongiorno! [Due biglietti], per favore.|Goddag! To billetter, tak.|Biglietto får -i i flertal: due biglietti.|due=to; biglietti=billetter; per favore=vær så venlig|Tal + ting + per favore.|Due biglietti. // Buongiorno, due biglietti.
Interi o ridotti?|Fuld pris eller nedsat?|Sig: en fuld pris og en nedsat.|[Uno] intero e uno ridotto.|En til fuld pris og en nedsat.|Et tal uden navneord efter hedder uno: un biglietto, men uno intero.|uno=en; intero=fuld pris; ridotto=nedsat|Begge retter sig efter biglietto, der er hankøn.|Un intero e un ridotto. // Un biglietto intero e uno ridotto.
Sono dodici euro in tutto.|Det er tolv euro i alt.|Spørg, hvornår museet lukker.|A che ora [chiude / chiudete] il museo?|Hvad tid lukker museet?|Il museo er «han»: chiude. Spørger man personalet, kan man sige chiudete.|a che ora=hvad tid; chiude=lukker; il museo=museet|A che ora + verbum + det, der lukker.|Quando chiude? // A che ora chiudete?
Alle sette. Lo zaino va nell’armadietto.|Klokken syv. Rygsækken skal i skabet.|Spørg, hvor skabene er.|[Dove sono] gli armadietti?|Hvor er skabene?|Skabene er flertal: dove sono, ikke dov’è.|dove sono=hvor er; gli armadietti=skabene|Sono i flertal. Gli foran vokal.|Dove sono? // E dove sono gli armadietti?
Lì, accanto al bagno.|Der, ved siden af toilettet.|Spørg, om man må tage billeder.|Si può [fare / scattare] foto?|Må man tage billeder?|At tage et billede er fare una foto, ordret «gøre».|si può=må man; fare foto=tage billeder|Si può + grundform betyder «må man».|Posso fare foto? // Si possono fare foto?`,
    end: 'Sì, ma senza flash.|Ja, men uden blitz.',
    tip: 'Mange statslige museer har gratis adgang den første søndag i måneden. Tjek museets egen side, før du går derhen.',
  },
  {
    id: 'spiaggia', photo: 'mondello', title: 'In spiaggia', da: 'Lej en solseng', who: 'Bagnino',
    setting: 'Du er på et strandanlæg. I siger Lei.',
    turns: `Buongiorno! Avete prenotato?|Goddag! Har I reserveret?|Sig nej. Er der en ledig parasol?|No. C’è un [ombrellone] libero?|Nej. Er der en ledig parasol?|Ombrellone er en parasol, ordret «en stor paraply».|c’è=er der; un ombrellone=en parasol; libero=ledig|C’è + én ting.|No, c’è posto? // No. Avete un ombrellone libero?
Sì, in terza fila. Quanti lettini?|Ja, på tredje række. Hvor mange solsenge?|Sig to, og spørg, hvad det koster om dagen.|[Due]. Quanto costa al giorno?|To. Hvad koster det om dagen?|Et tal kan stå alene som svar: due.|due=to; quanto costa=hvad koster det; al giorno=om dagen|«Om dagen» eller «per dag» er al giorno.|Due lettini. Quanto costa? // Due. Quant’è al giorno?
Venticinque euro.|Femogtyve euro.|Sig okay, og spørg, om vandet er koldt.|Va bene. L’acqua è [fredda]?|Okay. Er vandet koldt?|Acqua er hunkøn: fredda.|va bene=okay; l’acqua=vandet; è=er; fredda=koldt|Tillægsordet retter sig efter l’acqua.|Va bene. È fredda l’acqua? // Va bene. Com’è l’acqua?
No, oggi è perfetta!|Nej, i dag er det perfekt!|Spørg, hvor bruserne er.|Dove [sono] le docce?|Hvor er bruserne?|Le docce er flertal, så det er sono.|dove=hvor; sono=er; le docce=bruserne|La doccia bliver til le docce.|E le docce dove sono? // Dove sono le docce, per favore?`,
    end: 'Dietro il bar. Buona giornata!|Bag baren. Hav en god dag!',
    tip: 'Il lido er et betalingsanlæg med solsenge. La spiaggia libera er den frie strand, hvor man lægger sit eget håndklæde.',
  },
  {
    id: 'compleanno', photo: 'festa', title: 'Buon compleanno!', da: 'Til fødselsdag', who: 'Giulia',
    setting: 'Giulia har fødselsdag. I siger tu.',
    turns: `Ciao! Entra, entra!|Hej! Kom ind, kom ind!|Ønsk tillykke med fødselsdagen.|[Buon compleanno / Auguri / Tanti auguri], Giulia!|Tillykke med fødselsdagen, Giulia!|Buon compleanno er «god fødselsdag». Auguri kan bruges ved alle fester.|buon compleanno=tillykke med fødselsdagen|Buono bliver til buon foran compleanno.|Auguri! // Tanti auguri! // Buon compleanno!
Grazie! Che cos’è?|Tak! Hvad er det?|Sig, at det er en gave til hende.|È un [regalo] per te.|Det er en gave til dig.|Regalo er en gave. «Til dig» er per te.|è=det er; un regalo=en gave; per te=til dig|Efter per bruges te, ikke ti.|Un regalo per te! // È per te!
Che bello, un libro! Grazie mille!|Hvor dejligt, en bog! Mange tak!|Sig, at den er interessant, og spørg, hvor gammel hun bliver.|È interessante. [Quanti] anni compi?|Den er interessant. Hvor gammel bliver du?|Anni er hankøn flertal: quanti anni. Compiere bruges om at fylde år.|è interessante=den er interessant; quanti anni=hvor mange år; compi=fylder du|Man «fylder» år med compiere.|Quanti anni hai? // Quanti anni compi?
Trentadue! Vuoi la torta?|Toogtredive! Vil du have kage?|Sig ja tak, et lille stykke.|Sì, grazie, [un pezzo / una fetta] piccolo.|Ja tak, et lille stykke.|Un pezzo er «et stykke». Una fetta er «en skive», men så hedder det piccola.|sì, grazie=ja tak; un pezzo=et stykke; piccolo=lille|Tillægsordet kommer efter.|Sì, un pezzo piccolo. // Sì, una fetta piccola, grazie. // Volentieri, grazie!
Conosci i miei amici?|Kender du mine venner?|Sig nej. Hvem er pigen med den røde kjole?|No. Chi è la ragazza [con il / col] vestito rosso?|Nej. Hvem er pigen i den røde kjole?|Dansk siger «i kjolen», italiensk siger «med kjolen»: con il vestito.|chi è=hvem er; la ragazza=pigen; con il vestito rosso=med den røde kjole|Farven står efter vestito.|No, chi è la ragazza con il vestito rosso?`,
    end: 'È mia cugina. Vieni, te la presento!|Det er min kusine. Kom, jeg præsenterer dig for hende!',
    tip: 'I Italien er det fødselaren, der giver, når man går ud. Man siger aldrig tillykke før selve dagen, for det skulle bringe uheld.',
  },
  {
    id: 'farina', photo: 'portone', title: 'Hai un po’ di zucchero?', da: 'Lån noget af naboen', who: 'Paolo',
    setting: 'Du banker på hos naboen Paolo. I siger tu.',
    turns: `Ciao! Tutto bene?|Hej! Er alt godt?|Sig ja, du laver en kage, men du har ikke noget sukker.|Sì, faccio una torta, ma [non ho] zucchero.|Ja, jeg laver en kage, men jeg har ikke noget sukker.|Ved «ikke noget» falder artiklen væk: non ho zucchero.|faccio=jeg laver; una torta=en kage; ma=men; non ho=jeg har ikke; zucchero=sukker|Non ho + ting uden artikel.|Sì, ma non ho zucchero. // Faccio una torta, ma non ho lo zucchero.
Quanto te ne serve?|Hvor meget har du brug for?|Sig: 200 gram.|[Duecento] grammi.|To hundrede gram.|To hundrede skrives i ét ord: duecento.|duecento=to hundrede; grammi=gram|Cento ændrer sig ikke i flertal.|Due etti. // Duecento grammi, grazie.
Ecco. Hai anche le uova?|Værsgo. Har du også æg?|Sig ja, der er seks i køleskabet.|Sì, ci sono [sei uova] nel frigo.|Ja, der er seks æg i køleskabet.|Sei uova: uova er flertal af uovo, og «der er» om flere er ci sono.|ci sono=der er; sei uova=seks æg; nel frigo=i køleskabet|Ci sono + flertal. In + il = nel.|Sì, ne ho sei. // Sì, sei. // Sì, ho sei uova.
Che torta è?|Hvad er det for en kage?|Sig, at det er en citronkage. Kan han lide den?|È una torta [al limone / di limone]. Ti piace?|Det er en citronkage. Kan du lide den?|Smag siges med a: al limone.|una torta al limone=en citronkage; ti piace=kan du lide den|Ti piace? er «kan du lide?».|Al limone. Ti piace?
La adoro!|Jeg elsker den!|Sig: Så kommer jeg senere med et stykke.|Allora dopo ti [porto] un pezzo!|Så kommer jeg med et stykke til dig bagefter!|Portare er «komme med» eller «tage med». Jeg-formen er porto.|allora=så; dopo=bagefter; ti=til dig; porto=jeg kommer med; un pezzo=et stykke|Ti står foran verbet og er dativ: «til dig».|Allora ti porto un pezzo! // Dopo te ne porto un pezzo!`,
    end: 'Che gentile! A dopo!|Hvor er du sød! Vi ses senere!',
    tip: 'I små indkøb og opskrifter regner man i etti: un etto er 100 gram.',
  },
  {
    id: 'farmacia-breve', photo: 'farmacia', title: 'Ho mal di testa', da: 'Køb noget mod hovedpine', who: 'Farmacista',
    setting: 'Du er på apoteket. I siger Lei.',
    turns: `Buongiorno, mi dica.|Goddag, hvad kan jeg hjælpe med?|Sig, at du har ondt i hovedet.|Buongiorno, ho [mal di testa].|Goddag, jeg har ondt i hovedet.|Mal di testa er «ondt i hovedet»: mal di + kropsdel, og testa står uden artikel.|ho=jeg har; mal di testa=ondt i hovedet|Ho mal di + kropsdel.|Ho mal di testa.
Da quanto tempo?|Hvor længe?|Sig: siden i går.|[Da] ieri.|Siden i går.|Da bruges om noget, der begyndte i fortiden og stadig varer.|da=siden; ieri=i går|Da + tidspunktet, det begyndte.|Da ieri sera.
Ha anche la febbre?|Har De også feber?|Sig nej, men du er søvnig.|No, ma ho [sonno].|Nej, men jeg er søvnig.|Avere sonno er «være søvnig». Italiensk «har» søvn.|no=nej; ma=men; ho sonno=jeg er søvnig|Ho + sonno, uden artikel.|No, ma non dormo bene.
Prenda una compressa dopo i pasti.|Tag en tablet efter måltiderne.|Spørg: Hvor mange gange om dagen?|[Quante volte] al giorno?|Hvor mange gange om dagen?|Volta er hunkøn flertal: quante volte.|quante volte=hvor mange gange; al giorno=om dagen|Quanto retter sig efter volte.|Quante al giorno?
Massimo tre. Sono sei euro.|Højst tre. Det er seks euro.|Sig tak, og sig, at du betaler kontant.|Grazie. [Pago] in contanti.|Tak. Jeg betaler kontant.|Pago er jeg-formen af pagare. Kontant er in contanti, men «med kort» er con la carta.|grazie=tak; pago=jeg betaler; in contanti=kontant|In contanti er et fast udtryk.|Grazie. Ecco i contanti. // Grazie, pago in contanti.`,
    end: 'Ecco il resto. Si riposi!|Her er byttepengene. Hvil Dem godt!',
    tip: 'Apoteker har et grønt kors. Om natten og om søndagen er der altid et vagtapotek, farmacia di turno, og en seddel på døren viser hvilket.',
  },
  {
    id: 'parrucchiere', photo: 'parrucchiere', title: 'Dal parrucchiere', da: 'Bliv klippet', who: 'Parrucchiera',
    setting: 'Du har en tid hos frisøren. I siger Lei.',
    turns: `Buongiorno, ha un appuntamento?|Goddag, har De en tid?|Sig ja, klokken tre.|Sì, [alle] tre.|Ja, klokken tre.|Klokkeslæt er a + le = alle.|sì=ja; alle tre=klokken tre|Alle + tal.|Sì, alle tre, a nome Jensen. // Sì, ho un appuntamento alle tre.
Prego, si sieda. Come li facciamo?|Værsgo, sid ned. Hvordan skal det være?|Sig: kortere, tak.|Più [corti], per favore.|Kortere, tak.|Hår er flertal på italiensk, i capelli. Derfor corti.|più corti=kortere; per favore=vær så venlig|Più + tillægsord betyder «-ere».|Un po’ più corti, per favore. // Corti, per favore.
Anche davanti?|Også foran?|Sig nej, kun bagpå og i siderne.|No, [solo] dietro e ai lati.|Nej, kun bagpå og i siderne.|Solo er «kun» og ændrer sig ikke her.|no=nej; solo=kun; dietro=bagpå; ai lati=i siderne|Solo står foran det, det gælder.|No, solo dietro.
Così va bene?|Er det fint sådan?|Sig, at det er perfekt, mange tak.|Sì, è [perfetto], grazie mille!|Ja, det er perfekt, mange tak!|Det handler om det hele, ikke om en bestemt ting. Så er det hankøn ental: perfetto.|sì=ja; è perfetto=det er perfekt; grazie mille=mange tak|È + tillægsord.|Sì, benissimo, grazie! // Va benissimo, grazie!`,
    end: 'Le stanno molto bene!|Det klæder Dem rigtig godt!',
    tip: 'Mange frisører holder lukket om mandagen. Hår er altid flertal på italiensk: ho i capelli lunghi.',
  },
  {
    id: 'posta', photo: 'posta', title: 'All’ufficio postale', da: 'Send et postkort', who: 'Impiegato',
    setting: 'Du er på posthuset. I siger Lei.',
    turns: `Buongiorno, prego.|Goddag, værsgo.|Sig, at du vil sende et postkort til Danmark.|Vorrei [spedire / mandare / inviare] una cartolina in Danimarca.|Jeg vil gerne sende et postkort til Danmark.|Spedire er at sende med posten. Lande tager in.|vorrei=jeg vil gerne; spedire=sende; una cartolina=et postkort; in Danimarca=til Danmark|Vorrei + grundform. «Til» et land er in.|Buongiorno, vorrei spedire una cartolina in Danimarca.
Una sola?|Kun ét?|Sig nej, tre. Hvad koster frimærkerne?|No, tre. Quanto [costano / vengono] i francobolli?|Nej, tre. Hvad koster frimærkerne?|Frimærkerne er flertal: costano.|no, tre=nej, tre; quanto costano=hvad koster; i francobolli=frimærkerne|Verbet følger i francobolli.|No, tre. Quanto costa un francobollo?
Un euro e trenta l’uno.|En euro og tredive stykket.|Sig, at du tager tre frimærker.|[Prendo / Vorrei] tre francobolli, allora.|Så tager jeg tre frimærker.|Prendo er «jeg tager» og bruges, når man beslutter sig.|prendo=jeg tager; tre francobolli=tre frimærker; allora=så|Dansk «så» kan stå sidst på italiensk.|Allora prendo tre francobolli. // Ne prendo tre.
Ecco. La buca delle lettere è fuori.|Værsgo. Postkassen er udenfor.|Spørg, hvor mange dage det tager.|[Quanti] giorni ci vogliono?|Hvor mange dage tager det?|Giorni er hankøn flertal: quanti giorni.|quanti giorni=hvor mange dage; ci vogliono=tager det|Ci vogliono er «der er brug for» i flertal.|Quanto tempo ci vuole? // Quanti giorni?`,
    end: 'Circa dieci giorni.|Cirka ti dage.',
    tip: 'Man kan også købe frimærker i mange kiosker (tabaccheria). Postkasserne er røde.',
  },
  {
    id: 'presentare', photo: 'incontro', title: 'Ti presento …', da: 'Præsentér en ven', who: 'Giulia',
    setting: 'Du møder Giulia på gaden sammen med din ven Peter. I siger tu.',
    turns: `Ciao! Che sorpresa!|Hej! Sikke en overraskelse!|Hils, og præsentér din ven Peter.|Ciao Giulia! [Questo / Lui] è il mio amico Peter.|Hej Giulia! Det her er min ven Peter.|«Det her er» retter sig efter personen. Peter er hankøn: questo.|questo è=det her er; il mio amico=min ven|En ven har artikel: il mio amico. Kun familien er uden.|Ciao! Ti presento Peter. // Ciao Giulia, ti presento il mio amico Peter.
Piacere! Anche tu sei danese?|Rart at møde dig! Er du også dansk?|Svar for ham: han er svensk og taler ikke italiensk.|Lui è svedese e non [parla] italiano.|Han er svensk og taler ikke italiensk.|Parla er formen for han. Lui er med, fordi du peger på ham.|lui è=han er; svedese=svensk; non parla=taler ikke; italiano=italiensk|Non står foran verbet.|No, è svedese. Non parla italiano. // È svedese e non parla italiano.
Non fa niente! Dove andate?|Det gør ikke noget! Hvor skal I hen?|Sig, at I skal spise frokost.|[Andiamo] a pranzo.|Vi skal spise frokost.|Andiamo er «vi går». «At spise frokost» er andare a pranzo.|andiamo=vi går; a pranzo=til frokost|Andare a + måltid, uden artikel.|Andiamo a mangiare. // Andiamo a pranzare.
Conosco un posto buonissimo qui vicino.|Jeg kender et rigtig godt sted lige her.|Spørg, om hun kommer med.|Vieni [con noi]?|Kommer du med os?|Con noi er «med os». Efter con bruges den ubundne form.|vieni=kommer du; con noi=med os|Venire, fordi hun skal med jer.|Vuoi venire con noi? // Vieni anche tu?`,
    end: 'Volentieri! Andiamo!|Gerne! Lad os gå!',
    tip: 'Når man præsenterer nogen formelt, siger man Le presento … til den, man er De’s med.',
  },
])
