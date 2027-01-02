import { groups } from './types'

const group = groups('A2')

export const LISTENING_A2 = [
  group('ieri', 'Hvad skete der?', 'Hør, om det er ho, hai, ha eller sono, sei, è foran. Det afgør også endelsen på participiet.', `
Ho dormito male.|Jeg har sovet dårligt.|Dormire tager avere: ho dormito.
Siamo arrivati tardi.|Vi kom sent.|Arrivare tager essere, så participiet får flertal: arrivati.
Maria è uscita alle nove.|Maria gik ud klokken ni.|Uscire tager essere: è uscita, for Maria er hunkøn.|maria è uscita alle 9
Che cosa hai fatto ieri?|Hvad lavede du i går?|Fare → fatto, med to t’er.
Non ho capito niente.|Jeg forstod ingenting.|Non og niente hører sammen.
Hanno preso il treno.|De tog toget.|Prendere → preso. H høres ikke i hanno.
Sono nato a Copenaghen.|Jeg er født i København.|Nascere tager essere: nato for hankøn.
Le ragazze sono partite stamattina.|Pigerne rejste i morges.|Partite med -e, for det er flere kvinder.
Hai già mangiato?|Har du allerede spist?|Già står mellem hjælpeverbum og participium.
Ho messo le chiavi nella borsa.|Jeg lagde nøglerne i tasken.|Mettere → messo, med to s’er.`),
  group('una-volta', 'Sådan var det før', 'Hør v’et i endelsen: -avo, -evo, -ivo er «jeg», -ava, -eva, -iva er «han» eller «hun».', `
Da bambino abitavo in campagna.|Som barn boede jeg på landet.|-avo viser «jeg» i imperfetto.
Mia nonna cucinava benissimo.|Min bedstemor lavede fantastisk mad.|-ava viser «hun». To n’er i nonna.
Ogni estate andavamo al mare.|Hver sommer tog vi til havet.|-avamo viser «vi». En vane er imperfetto.
Faceva freddo e pioveva.|Det var koldt, og det regnede.|Baggrund og vejr er imperfetto.
Avevo fame, così ho mangiato un panino.|Jeg var sulten, så jeg spiste en sandwich.|Avevo er baggrund, ho mangiato er det, der skete.
Mentre dormivo, è suonato il telefono.|Mens jeg sov, ringede telefonen.|Mentre tager imperfetto. Det, der bryder ind, er passato prossimo.
Non sapevo la risposta.|Jeg kendte ikke svaret.|Sapere → sapevo.
Da giovane suonava la chitarra.|Som ung spillede han guitar.|Ch foran i lyder k. To r’er i chitarra.
Quanti anni avevi?|Hvor gammel var du?|-evi viser «du».
C’erano molte persone in piazza.|Der var mange mennesker på pladsen.|C’è bliver til c’era, og i flertal til c’erano.`),
  group('lo-la-li', 'Lo, la, li, le foran verbet', 'Det lille ord foran verbet kan næsten forsvinde i lyden. Foran ho og ha bliver det til l’.', `
Lo prendo io.|Den tager jeg.|Lo er akkusativ, hankøn ental.
La conosci?|Kender du hende?|La er akkusativ, hunkøn ental.
Li vedo ogni giorno.|Jeg ser dem hver dag.|Li er akkusativ, hankøn flertal.
Le compro domani.|Jeg køber dem i morgen.|Le er her akkusativ, hunkøn flertal.
Non lo so.|Det ved jeg ikke.|Lo er «det».
Mi puoi aiutare?|Kan du hjælpe mig?|Mi kan stå foran puoi.
Gli telefono stasera.|Jeg ringer til ham i aften.|Telefonare a: gli er dativ.
Le ho scritto un messaggio.|Jeg har skrevet en besked til hende.|Scrivere a: le er dativ, og participiet ændrer sig ikke.
Ci ha invitati a cena.|Han har inviteret os til middag.|Ci er «os» i akkusativ. Participiet kan følge det.
Vi aspettiamo al bar.|Vi venter på jer på baren.|Vi er «jer», og -iamo er «vi».`),
  group('dal-medico', 'Hos lægen og på apoteket', 'Hør, om det er mi fa (én ting gør ondt) eller mi fanno (flere ting).', `
Mi fa male la testa.|Jeg har ondt i hovedet.|Hovedet er ental: fa male.
Mi fanno male le gambe.|Jeg har ondt i benene.|Benene er flertal: fanno, med to n’er.
Da quanto tempo ha la febbre?|Hvor længe har De haft feber?|Da + presente om noget, der stadig er i gang.
Ho mal di gola da due giorni.|Jeg har haft ondt i halsen i to dage.|Da: det er stadig i gang.|ho mal di gola da 2 giorni
Prenda queste compresse.|Tag de her tabletter.|Prenda er bydeform til en, man siger De til.
Due volte al giorno, dopo i pasti.|To gange om dagen, efter måltiderne.|Al giorno er «om dagen».|2 volte al giorno dopo i pasti
Sono allergico alle noci.|Jeg er allergisk over for valnødder.|Allergico a + le = alle. Nødder i almindelighed er la frutta a guscio.
Ha bisogno di una ricetta.|De har brug for en recept.|Avere bisogno di. Ricetta er både recept og opskrift.
Deve restare a letto.|De skal blive i sengen.|Deve + grundform.
Spero di guarire presto.|Jeg håber, jeg snart bliver rask.|Sperare di + grundform, når det er den samme person.`),
  group('in-viaggio', 'Tog, fly og hotel', 'I en besked er tid, spor og sted det vigtigste. Skriv det ned først.', `
Il treno per Catania parte dal binario tre.|Toget til Catania kører fra spor tre.|Dal = da + il. Per er mod målet.|il treno per catania parte dal binario 3
Il volo è in ritardo di un’ora.|Flyet er en time forsinket.|In ritardo di + tid.
Andata e ritorno, per favore.|Tur og retur, tak.|Andata er «ud», ritorno er «hjem».
Ho prenotato una camera doppia.|Jeg har bestilt et dobbeltværelse.|Prenotare er at bestille plads.
La colazione è compresa?|Er morgenmaden inkluderet?|Compresa følger la colazione.
Devo scendere alla prossima?|Skal jeg af ved den næste?|Scendere: sc foran e er «sj». Underforstået fermata.
Ho perso la coincidenza.|Jeg nåede ikke min forbindelse.|Perdere → perso. Coincidenza er et togskifte.
Quanto ci vuole per arrivare?|Hvor lang tid tager det at komme derhen?|Ci vuole er «det kræver».
Scusi, questo posto è libero?|Undskyld, er den her plads ledig?|Posto er en plads, posta er post.
Abbiamo lasciato i bagagli in albergo.|Vi har efterladt bagagen på hotellet.|Lasciare med sj-lyd. Gli lyder «lji» i bagagli.`),
  group('a-tavola', 'På restaurant', 'Tjeneren spørger hurtigt. Hør spørgeordet og det første verbum.', `
Avete prenotato?|Har I bestilt bord?|Avete viser «I».
Come primo prendo la pasta alla norma.|Som første ret tager jeg pasta alla norma.|Primo er den første ret, ofte pasta.
E da bere?|Og at drikke?|Da + grundform: «noget at drikke».
Un litro di vino della casa.|En liter af husets vin.|Di + la = della.|1 litro di vino della casa
Che cosa ci consiglia?|Hvad anbefaler De os?|Gli lyder «lj» i consiglia.
Il pesce è freschissimo.|Fisken er helt frisk.|-issimo betyder «meget». Ch holder k-lyden.
Posso avere un’altra forchetta?|Må jeg få en gaffel til?|Un’altra er «en til» i hunkøn.
Era tutto buonissimo.|Det hele smagte fantastisk.|Era er imperfetto af è.
Il conto lo pago io.|Regningen betaler jeg.|Lo gentager il conto. Det er almindeligt i talesprog.
Il dolce lo prendiamo dopo.|Desserten tager vi bagefter.|Lo gentager il dolce.`),
  group('confronti', 'Mere, mindre og lige så', 'Hør efter più og meno, og om der står di eller che bagefter.', `
Palermo è più calda di Milano.|Palermo er varmere end Milano.|Foran et navn er «end» di.
Questo vino costa meno dell’altro.|Den her vin koster mindre end den anden.|Di + l’ = dell’.
È il gelato più buono della città.|Det er byens bedste is.|Il … più er «den mest».
Mio fratello è alto come me.|Min bror er lige så høj som jeg.|Come me: «som mig».
Oggi sto meglio.|I dag har jeg det bedre.|Meglio hører til verbet. Gli lyder «lj».
Il secondo film era peggiore.|Den anden film var dårligere.|Peggiore hører til navneordet. To g’er.
Preferisco leggere che guardare la tv.|Jeg vil hellere læse end se tv.|Mellem to verber er «end» che.|preferisco leggere che guardare la tivù
È la spiaggia più bella dell’isola.|Det er øens smukkeste strand.|Di + l’ = dell’.
Ci vado meno spesso di prima.|Jeg kommer der sjældnere end før.|Ci er «derhen».
Lei parla italiano molto meglio di me.|Hun taler meget bedre italiensk end jeg.|Meglio di me: «end mig».`),
]
