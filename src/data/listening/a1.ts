import { groups } from './types'

const group = groups('A1')

export const LISTENING_A1 = [
  group('chi-fa', 'Hvem gør det?', 'Personen nævnes sjældent. Hør endelsen på verbet: -iamo er vi, -ate, -ete og -ite er I, -ano og -ono er de.', `
Prendiamo l’autobus.|Vi tager bussen.|-iamo viser «vi».
Dove abitate?|Hvor bor I?|-ate viser «I».
I bambini dormono.|Børnene sover.|-ono viser «de»: dormire → dormono.
Leggo il giornale.|Jeg læser avisen.|-o viser «jeg». Dobbelt g foran o er hårdt.
Aprite la finestra?|Åbner I vinduet?|-ite viser «I»: aprire → aprite.
Lavorano in centro.|De arbejder i centrum.|-ano viser «de». Trykket ligger på vo.
Perché non rispondi?|Hvorfor svarer du ikke?|-i viser «du». Perché har accent på é.
Finisco alle cinque.|Jeg slutter klokken fem.|Finire får -isc-: finisco, med sk-lyd foran o.|finisco alle 5
Che cosa bevete?|Hvad drikker I?|-ete viser «I»: bere → bevete.
Partono domani mattina.|De rejser i morgen tidlig.|-ono viser «de»: partire → partono.`),
  group('irregolari', 'De små, hurtige verber', 'De uregelmæssige verber er korte og bliver sagt hurtigt. Hør, om konsonanten er dobbelt.', `
Vado a casa.|Jeg tager hjem.|Andare: vado er «jeg».
Vengono anche loro.|De kommer også.|Venire: vengono er «de».
Devo andare.|Jeg skal af sted.|Dovere: devo. Derefter grundform.
Possiamo entrare?|Må vi komme ind?|Potere: possiamo, med to s’er.
Non vuole mangiare.|Hun vil ikke spise.|Volere: vuole er «han» eller «hun».
Sai che ore sono?|Ved du, hvad klokken er?|Sapere: sai er «du».
Fanno una passeggiata.|De går en tur.|Fare: fanno har to n’er. Ordret «laver en gåtur».
Esco alle otto.|Jeg går ud klokken otte.|Uscire: esco, med sk-lyd foran o.|esco alle 8
Stiamo bene, grazie.|Vi har det godt, tak.|Stare bruges om, hvordan man har det.
Mi dai una mano?|Giver du mig en hånd?|Dare: dai er «du». La mano er hunkøn.`),
  group('mattina', 'En almindelig dag', 'Hør efter mi, ti, si og ci foran verbet. De hører til de refleksive verber.', `
Mi alzo alle sette.|Jeg står op klokken syv.|Mi passer til «jeg»: mi alzo.|mi alzo alle 7
A che ora ti svegli?|Hvornår vågner du?|Ti passer til «du». Gli lyder «lji».
Si veste in fretta.|Han tager tøj på i en fart.|Si passer til «han» og «hun». To t’er i fretta.
Ci vediamo domani.|Vi ses i morgen.|Ci passer til «vi».
Faccio la doccia.|Jeg tager et bad.|Fare la doccia er et fast udtryk. To c’er i begge ord.
Vado al lavoro a piedi.|Jeg går på arbejde.|A piedi er «til fods».
La sera guardo la tv.|Om aftenen ser jeg tv.|La sera betyder «om aftenen». Tv siges «tivù».|la sera guardo la tivù
Di solito ceno tardi.|Jeg plejer at spise sent til aften.|Di solito er «som regel».
Mi lavo i denti.|Jeg børster tænder.|Ordret «jeg vasker mig tænderne».
Vado a letto presto.|Jeg går tidligt i seng.|A letto er uden artikel. To t’er.`),
  group('quale', 'Den her og den der', 'Hør den sidste vokal i questo og quello, og om ordet er klippet over foran det næste.', `
Questo è mio fratello.|Det her er min bror.|Questo retter sig efter hankøn.
Quanto costa questa borsa?|Hvad koster den her taske?|Questa er hunkøn som borsa.
Queste scarpe sono comode.|De her sko er behagelige.|Queste er hunkøn flertal.
Vorrei quello rosso.|Jeg vil gerne have den røde der.|Alene hedder det quello.
Quel ristorante è caro.|Den restaurant der er dyr.|Foran ristorante bliver quello til quel, som il.
Chi è quella ragazza?|Hvem er hende pigen der?|Quella er hunkøn. Ragazza har to z’er.
Quei libri sono miei.|De bøger der er mine.|Quei svarer til artiklen i.
Quell’albergo è vicino.|Hotellet der er tæt på.|Foran vokal: quell’ med apostrof.
Questi sono i miei amici.|Det her er mine venner.|Questi er hankøn flertal.
Preferisco questa qui.|Jeg foretrækker den her.|Questa qui er «den her lige her».`),
  group('mia-casa', 'Hvor er det?', 'Hør, om det er c’è eller ci sono, og find det lille ord, der fortæller hvor.', `
Le chiavi sono sul tavolo.|Nøglerne er på bordet.|Su + il = sul.
Il gatto è sotto il letto.|Katten er under sengen.|Sotto og letto har begge to t’er.
C’è un parcheggio qui vicino?|Er der en parkeringsplads i nærheden?|Ch lyder k, og gg foran i er blødt.
Nel frigo non c’è niente.|Der er ikke noget i køleskabet.|In + il = nel. Non og niente hører sammen.
Ci sono due camere da letto.|Der er to soveværelser.|Flere ting: ci sono.
Il bagno è in fondo a destra.|Badeværelset er for enden til højre.|In fondo er «for enden».
L’appartamento è al terzo piano.|Lejligheden er på tredje sal.|A + il = al.|l'appartamento è al 3 piano
La banca è accanto alla posta.|Banken er ved siden af posthuset.|Accanto a + la = accanto alla.
Dalla finestra si vede il mare.|Fra vinduet kan man se havet.|Da + la = dalla. Si vede er «man ser».
Il cinema è davanti alla stazione.|Biografen ligger foran stationen.|Davanti a + la = davanti alla.`),
  group('spesa', 'Indkøb og mængder', 'Hør tallet først, så mængden, så varen.', `
Mezzo chilo di pane, per favore.|Et halvt kilo brød, tak.|Efter en mængde kommer di.
Due etti di prosciutto.|To hundrede gram skinke.|Un etto er hundrede gram. Sc foran i er «sj».|2 etti di prosciutto
Vorrei una bottiglia d’acqua.|Jeg vil gerne have en flaske vand.|Di bliver til d’ foran vokal.
Altro? – No, basta così.|Andet? – Nej, det var det.|Così har accent på den sidste vokal.
Le fragole quanto costano?|Hvad koster jordbærrene?|Flere ting: costano, ikke costa.
Posso provare questa giacca?|Må jeg prøve den her jakke?|Posso + grundform. To c’er i giacca.
È troppo stretta.|Den er for stram.|Stretta er hunkøn, fx la giacca.
Che taglia porta?|Hvilken størrelse bruger De?|Gli lyder «lj» i taglia.
Pago in contanti.|Jeg betaler kontant.|In contanti er et fast udtryk.
Mi dà lo scontrino?|Giver De mig bonen?|Dà har accent, så det ikke ligner da (fra).`),
  group('tempo-libero', 'Fritid og vejret', 'Hør på piace eller piacciono: det følger det, man kan lide.', `
Ti piacciono i film italiani?|Kan du lide italienske film?|Flere film: piacciono. Film er ens i flertal.
Non mi piace alzarmi presto.|Jeg kan ikke lide at stå tidligt op.|Et verbum er ental: piace.
Oggi piove.|I dag regner det.|Italiensk har intet ord for «det» her.
Fa molto caldo.|Det er meget varmt.|Om vejret bruger man fare.
Nel fine settimana gioco a calcio.|I weekenden spiller jeg fodbold.|Giocare a bruges om sport.
Mia sorella suona il pianoforte.|Min søster spiller klaver.|Suonare bruges om musik.
Andiamo al mare domenica?|Skal vi tage til havet på søndag?|Domenica uden artikel er «på søndag».
D’estate vado in Sicilia.|Om sommeren tager jeg til Sicilien.|D’estate er «om sommeren».
Che tempo fa a Palermo?|Hvordan er vejret i Palermo?|Tempo er både «tid» og «vejr».
Sto leggendo un bel libro.|Jeg er ved at læse en god bog.|Stare + -endo er noget, der sker lige nu.`),
  group('telefonate', 'Aftaler og beskeder', 'Hør først dag og tidspunkt. Det er det vigtigste i en aftale.', `
Pronto, chi parla?|Hallo, hvem taler jeg med?|Pronto siger man, når man tager telefonen.
Sei libera venerdì sera?|Har du tid fredag aften?|Libera er sagt til en kvinde. Accent i venerdì.
Ci vediamo alle otto e mezza.|Vi ses klokken halv ni.|Otto e mezza er 8.30, altså dansk «halv ni».|ci vediamo alle 8 e mezza
Mi dispiace, non posso.|Jeg er ked af det, jeg kan ikke.|Posso har to s’er.
Facciamo sabato?|Skal vi sige lørdag?|Facciamo er «vi gør» og bruges om forslag.
Arrivo tra dieci minuti.|Jeg kommer om ti minutter.|Tra + et stykke tid er «om».|arrivo tra 10 minuti
Sono le nove meno un quarto.|Klokken er kvart i ni.|Meno er «minus».|sono le 9 meno un quarto
Ti chiamo dopo.|Jeg ringer til dig senere.|Ti er akkusativ: chiamare qualcuno.
Qual è il tuo numero?|Hvad er dit nummer?|Qual è skrives uden apostrof.
Va bene, a più tardi.|Okay, vi ses senere.|Più har accent.`),
]
