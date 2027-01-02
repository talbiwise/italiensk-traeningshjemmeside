import { themes } from './types'

export const WORDS_A0 = themes('A0', [
  {
    id: 'saluti', title: 'Hils og vær høflig', sub: 'Goddag, tak, undskyld',
    tip: 'Man siger buongiorno til sidst på eftermiddagen og derefter buonasera. Buonanotte siger man kun, når nogen skal i seng. Ciao er til dem, man siger du til.',
    words: `buongiorno|goddag, godmorgen|Goddag, fru Bruni!|___, signora Bruni!|buongiorno / buon giorno|Ciao bruger man kun til folk, man siger du til.
buonasera|godaften|Godaften, et bord til to.|___, un tavolo per due.|buonasera / buona sera|Det siges fra sidst på eftermiddagen, når man kommer.
buonanotte|godnat|Godnat, sov godt!|___, dormi bene!|buonanotte / buona notte|Kun når man skal sove. Om aftenen hilser man med buonasera.
ciao|hej, farvel|Hej Marco, hvordan går det?|___ Marco, come va?|ciao|Ciao bruges både, når man kommer, og når man går.
arrivederci|farvel|Tak og farvel!|Grazie e ___!|arrivederci / arrivederLa|Ordret «på gensyn», og det passer også til folk, man er De’s med.
grazie|tak|Mange tak!|___ mille!|grazie|Ordret «tusind tak». E’et til sidst skal kunne høres.
prego|selv tak, værsgo|– Tak! – Selv tak!|– Grazie! – ___!|prego / di niente / figurati|Prego bruges også, når man byder nogen indenfor eller lader dem gå først.
per favore|vær så venlig|En kaffe, tak. (når man beder om noget)|Un caffè, ___.|per favore / per piacere|Dansk siger «tak», men når man beder om noget, siger man per favore og ikke grazie.
scusi|undskyld (til en, man siger De til)|Undskyld, hvor er stationen?|___, dov’è la stazione?|scusi / mi scusi|Til en ven siger man scusa.
mi dispiace|det er jeg ked af, beklager|Beklager, jeg ved det ikke.|___, non lo so.|mi dispiace / mi spiace|Scusi beder om opmærksomhed eller tilgivelse. Mi dispiace siger, at man er ked af det.
piacere|rart at møde dig|– Jeg hedder Anna. – Rart at møde dig!|– Sono Anna. – ___!|piacere|Ordet betyder «fornøjelse». Man siger det, når man giver hånd første gang.
a domani|vi ses i morgen|Farvel, vi ses i morgen!|Ciao, ___!|a domani|A bruges sådan med alle tidspunkter: a stasera, a lunedì.
sì|ja|– Er du dansk? – Ja!|– Sei danese? – ___!|sì|Med accent. Si uden accent betyder noget andet.
no|nej|Nej, desværre.|___, purtroppo.|no
salve|hej, goddag (kan bruges til alle)|Goddag, jeg har en reservation.|___, ho una prenotazione.|salve / buongiorno / buonasera|Praktisk, når du er i tvivl, om du skal sige ciao eller buongiorno.
come stai?|hvordan har du det?|Hej Sara, hvordan har du det?|Ciao Sara, ___?|come stai / come va
come sta?|hvordan har De det?|Goddag, fru Bruni, hvordan har De det?|Buongiorno, signora Bruni, ___?|come sta / come va
scusa|undskyld (til en, man siger du til)|Undskyld, Marco!|___, Marco!|scusa / scusami|Til en fremmed: scusi.
permesso|må jeg komme forbi?|Undskyld, må jeg komme forbi? Jeg skal af.|___? Devo scendere.|permesso / scusi|Det siger man også, når man træder ind i andres hjem.
certo|selvfølgelig|– Kan jeg betale med kort? – Selvfølgelig!|– Posso pagare con la carta? – ___!|certo / certamente / prego
va bene|okay, det er i orden|Okay, vi ses klokken otte.|___, ci vediamo alle otto.|va bene / d'accordo / okay / ok
benvenuti|velkommen (til flere)|Velkommen til Palermo, alle sammen!|___ a Palermo, a tutti!|benvenuti|Til én mand benvenuto, til én kvinde benvenuta.
a presto|vi ses snart|Hej hej, vi ses snart!|Ciao, ___!|a presto
buona giornata|hav en god dag|Tak, og hav en god dag!|Grazie e ___!|buona giornata|Det siger man, når man går. Buongiorno siger man, når man kommer.
buon appetito|velbekomme (før maden)|Værsgo og spis, velbekomme!|Ecco la pasta, ___!|buon appetito|Det siges, før man spiser, ikke bagefter.
salute|skål|Vi løfter glasset: Skål!|Alziamo il bicchiere: ___!|salute / cin cin / alla salute
auguri|tillykke|Det er din fødselsdag: Tillykke!|È il tuo compleanno: ___!|auguri / tanti auguri / buon compleanno
aiuto|hjælp|Hjælp! Min taske er væk!|___! Non trovo la mia borsa!|aiuto`,
  },
  {
    id: 'numeri', title: 'Tal fra 0 til 20', sub: 'Tæl fra nul til tyve',
    tip: 'Lær de 21 tal udenad, for alle andre tal er bygget af dem. Sig dem højt i rækkefølge, først forfra og så bagfra. Tallene ændrer sig ikke, undtagen uno: un caffè, una birra.',
    words: `#numeri:12 zero|nul|Det er nul grader.|Ci sono ___ gradi.|zero|Italiensk bruger flertal efter nul: zero gradi.
#numeri:0 uno|en, et|Et, to, tre!|___, due, tre!|uno|Når man tæller, hedder det uno. Foran et navneord bliver det til un, uno eller una.
#flere-tal:0 due|to|To kaffe, tak.|___ caffè, per favore.|due|Due er ens i hankøn og hunkøn.
#numeri:1 tre|tre|Vi er tre.|Siamo in ___.|tre|Essere in tre betyder, at man er tre personer.
#flere-tal:1 quattro|fire|Jeg bliver her i fire uger.|Resto qui ___ settimane.|quattro|To t’er, der holdes længe.
#flere-tal:2 cinque|fem|Fem æbler, tak.|___ mele, per favore.|cinque
#numeri:2 sei|seks|Klokken er seks.|Sono le ___.|sei|Sei betyder også «du er». Sammenhængen viser, hvilket det er.
#flere-tal:3 sette|syv|Ugen har syv dage.|La settimana ha ___ giorni.|sette|To t’er. Sete med ét t er tørst.
#numeri:3 otto|otte|Jeg vågner klokken otte.|Mi sveglio alle ___.|otto
#flere-tal:4 nove|ni|Markedet åbner klokken ni.|Il mercato apre alle ___.|nove
#numeri:4 dieci|ti|Det koster ti euro.|Costa ___ euro.|dieci|Euro hedder det samme i ental og flertal.
#flere-tal:5 undici|elleve|Klokken er elleve.|Sono le ___.|undici
#numeri:5 dodici|tolv|Børnene er tolv i alt.|I bambini sono ___ in tutto.|dodici
#flere-tal:6 tredici|tretten|Hendes søn er tretten år.|Suo figlio ha ___ anni.|tredici
#numeri:13 quattordici|fjorten|Toget kører fra spor fjorten.|Il treno parte dal binario ___.|quattordici|Quattro bliver til quattor-.
#numeri:6 quindici|femten|Bussen kommer om femten minutter.|L’autobus arriva tra ___ minuti.|quindici
#numeri:14 sedici|seksten|Jeg bor i nummer seksten.|Abito al numero ___.|sedici|Sei mister i’et: sedici.
#numeri:15 diciassette|sytten|Klokken er sytten.|Sono le ___.|diciassette|Herfra vender tallet: først dieci, så sette. To s’er og to t’er.
#flere-tal:7 diciotto|atten|Man skal være atten år.|Bisogna avere ___ anni.|diciotto|Fra 17 til 19 kommer dici først: diciassette, diciotto, diciannove.
#numeri:16 diciannove|nitten|Vi spiser klokken nitten.|Mangiamo alle ___.|diciannove|To n’er: dician-nove.
#numeri:7 venti|tyve|Jeg har boet her i tyve år.|Abito qui da ___ anni.|venti`,
  },
  {
    id: 'famiglia', title: 'Familien', sub: 'Mor, far, søn og datter',
    tip: 'Foran ét familiemedlem er der ingen artikel efter mio og mia: mia madre. I flertal kommer den med: i miei fratelli.',
    words: `la madre|moren|Min mor bor i Odense.|Mia ___ abita a Odense.|madre / mamma|Madre er neutralt. I daglig tale siger man mamma.
il padre|faren|Hendes far er læge.|Suo ___ è medico.|padre|Papà siger man mest til og om sin egen far.
il fratello|broren|Jeg har en bror.|Ho un ___.|fratello
la sorella|søsteren|Min søster hedder Louise.|Mia ___ si chiama Louise.|sorella
il figlio|sønnen|Vores søn er syv år.|Nostro ___ ha sette anni.|figlio|I flertal betyder i figli både «sønnerne» og «børnene».
la figlia|datteren|Deres datter læser i Rom.|La loro ___ studia a Roma.|figlia|Loro er en undtagelse: den har altid artikel, også ved ét familiemedlem.
il marito|ægtemanden|Hendes mand er italiener.|Suo ___ è italiano.|marito|Uomo er en mand, og marito er den, man er gift med.
la moglie|hustruen|Hans kone taler dansk.|Sua ___ parla danese.|moglie
i genitori|forældrene|Mine forældre er på ferie.|I miei ___ sono in vacanza.|genitori|Pas på: parenti betyder «slægtninge», ikke «forældre».
il nonno|bedstefaren|Min bedstefar er halvfems år.|Mio ___ ha novant’anni.|nonno|I flertal er i nonni «bedsteforældrene».
il bambino|barnet|Barnet sover.|Il ___ dorme.|bambino / bimbo|Et barn i almindelighed. Er det ens eget, siger man figlio.
l’amico|vennen|Paolo er en gammel ven.|Paolo è un vecchio ___.|amico
la nonna|bedstemoren|Min bedstemor hedder Rosa.|Mia ___ si chiama Rosa.|nonna
i nonni|bedsteforældrene|Mine bedsteforældre bor på landet.|I miei ___ abitano in campagna.|nonni
lo zio|onklen|Min onkel bor i Milano.|Mio ___ abita a Milano.|zio|Hankøn med z: lo zio, gli zii.
la zia|tanten|Min tante bor i Rom.|Mia ___ abita a Roma.|zia
il cugino|fætteren|Min fætter hedder Nino.|Mio ___ si chiama Nino.|cugino
la cugina|kusinen|Min kusine er tyve år.|Mia ___ ha vent’anni.|cugina
il nipote|barnebarnet, nevøen|Bedstefar leger med sit barnebarn Luca.|Il nonno gioca con suo ___ Luca.|nipote|Nipote er både barnebarn, nevø og niece. Artiklen viser kønnet: il nipote, la nipote.
i figli|børnene (ens egne)|De har tre børn.|Hanno tre ___.|figli / bambini
la bambina|den lille pige|Den lille pige sover.|La ___ dorme.|bambina / bimba
l’amica|veninden|Anna er en god veninde.|Anna è una buona ___.|amica
il fidanzato|kæresten (en mand)|Hendes kæreste hedder Paolo.|Il suo ___ si chiama Paolo.|fidanzato / ragazzo|Om en kvinde: la fidanzata.
la famiglia|familien|Min familie er stor.|La mia ___ è grande.|famiglia
il cane|hunden|Hunden er i haven.|Il ___ è in giardino.|cane
il gatto|katten|Katten sover på stolen.|Il ___ dorme sulla sedia.|gatto`,
  },
  {
    id: 'mangiare', title: 'Mad og drikke', sub: 'Det første, du bestiller',
    tip: 'Un caffè er altid en espresso. Vil du have mælk i, hedder det un macchiato eller un cappuccino, og det sidste drikker de fleste kun om formiddagen.',
    words: `l’acqua|vandet|Et glas vand, tak.|Un bicchiere d’___, per favore.|acqua|Hunkøn: l’acqua fredda.
il caffè|kaffen|Jeg vil gerne have en kaffe.|Vorrei un ___.|caffè|Beder du om un caffè, får du en espresso.
il tè|teen|Om eftermiddagen drikker hun en te.|Il pomeriggio beve un ___.|tè / thè|Accenten skiller det fra te, der betyder «dig».
il latte|mælken|Mælken er i køleskabet.|Il ___ è nel frigo.|latte|Bestiller du un latte på en bar, får du et glas mælk.
il pane|brødet|Brødet er friskt.|Il ___ è fresco.|pane
il formaggio|osten|Et brød med ost.|Un panino con il ___.|formaggio
la carne|kødet|Jeg spiser ikke kød.|Non mangio ___.|carne
il pesce|fisken|I dag spiser vi fisk.|Oggi mangiamo il ___.|pesce
la mela|æblet|Jeg spiser et æble.|Mangio una ___.|mela|Mela er frugten. Træet hedder melo.
il vino|vinen|Et glas vin.|Un bicchiere di ___.|vino
la birra|øllet|En kold øl, tak!|Una ___ fredda, per favore!|birra
il conto|regningen|Regningen, tak.|Il ___, per favore.|conto|Conto er også en konto i banken.
la pasta|pastaen|Pastaen er klar.|La ___ è pronta.|pasta
il gelato|isen|En is med chokolade.|Un ___ al cioccolato.|gelato
la frutta|frugten|Jeg køber frugt på markedet.|Compro la ___ al mercato.|frutta
la verdura|grøntsagerne|Grøntsagerne er friske.|La ___ è fresca.|verdura|Ental på italiensk, selv om det er mange grøntsager.
il pomodoro|tomaten|En salat med tomat.|Un’insalata con il ___.|pomodoro
l’insalata|salaten|Jeg spiser en salat.|Mangio un’___.|insalata
il pollo|kyllingen|Kylling med kartofler.|Il ___ con le patate.|pollo
il riso|risen|Jeg laver ris til aftensmad.|Faccio il ___ per cena.|riso
l’uovo|ægget|Et æg til morgenmad.|Un ___ a colazione.|uovo|I flertal skifter det køn: le uova.
il burro|smørret|Brød og smør.|Pane e ___.|burro
lo zucchero|sukkeret|Te uden sukker.|Tè senza ___.|zucchero
il sale|saltet|Der mangler salt.|Manca il ___.|sale
l’olio|olien|Salaten er med olie.|L’insalata è con l’___.|olio
il panino|sandwichen|Jeg spiser en sandwich i baren.|Mangio un ___ al bar.|panino
il cornetto|croissanten|En cappuccino og en croissant.|Un cappuccino e un ___.|cornetto
il succo|saften|Jeg drikker en appelsinjuice.|Bevo un ___ d’arancia.|succo`,
  },
  {
    id: 'giorni', title: 'Ugens dage', sub: 'Alle syv dage, i dag og i morgen',
    tip: 'Ugen begynder med lunedì. De fem hverdage ender på -dì, og trykket ligger på ì. Dagene skrives med lille. Lunedì betyder «på mandag», og il lunedì betyder «om mandagen», altså hver mandag.',
    words: `#giorni:0 lunedì|mandag|På mandag arbejder jeg.|___ lavoro.|lunedì|Ingen præposition: «på» siges ikke. Husk accenten.
#ugen-og-uret:0 martedì|tirsdag|I dag er det tirsdag.|Oggi è ___.|martedì|Accent på den sidste vokal.
#giorni:1 mercoledì|onsdag|Kurset er om onsdagen.|Il corso è il ___.|mercoledì|Med il betyder det hver onsdag.
#ugen-og-uret:1 giovedì|torsdag|Kurset er om torsdagen.|Il corso è il ___.|giovedì|Il foran dagen betyder «hver torsdag».
#giorni:2 venerdì|fredag|Vi ses på fredag.|Ci vediamo ___.|venerdì
#giorni:3 sabato|lørdag|Lørdag aften går vi ud.|___ sera usciamo.|sabato|Sabato og domenica har ingen accent.
#giorni:4 domenica|søndag|Museet er lukket om søndagen.|Il museo è chiuso la ___.|domenica|Søndag er den eneste ugedag i hunkøn: la domenica.
#giorni:5 oggi|i dag|I dag skinner solen.|___ c’è il sole.|oggi
#giorni:6 domani|i morgen|I morgen tager vi til stranden.|___ andiamo al mare.|domani
#giorni:12 dopodomani|i overmorgen|Jeg rejser i overmorgen.|Parto ___.|dopodomani|Dopo (efter) og domani (i morgen) i ét ord.
#giorni:7 ieri|i går|I går var det koldt.|___ faceva freddo.|ieri
#giorni:13 l’altro ieri|i forgårs|Festen var i forgårs, ikke i går.|La festa è stata ___, non ieri.|l'altro ieri / ieri l'altro / avantieri|Ordret «den anden i går».
#giorni:14 stamattina|i morges, her til formiddag|I morges var det koldt.|___ faceva freddo.|stamattina / questa mattina / stamani|Sta- er en kort form af questa.
#giorni:15 stasera|i aften|Hvad laver du i aften?|Che cosa fai ___?|stasera / questa sera
#giorni:11 la settimana|ugen|Jeg bliver her en uge.|Resto qui una ___.|settimana
#giorni:16 il fine settimana|weekenden|I weekenden hviler jeg mig.|Il ___ mi riposo.|fine settimana / weekend|Mange siger også il weekend.`,
  },
])
