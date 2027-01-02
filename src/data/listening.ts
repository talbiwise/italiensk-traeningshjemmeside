import type { CefrLevel } from '../lib/levels'

// Lytteøvelser: man hører en sætning og skriver den. Teksten vises først efter svaret.
// Id `la:<gruppe>:<nr>`. Gruppens id og rækkefølgen må ikke ændres; nye sætninger tilføjes sidst i gruppen.

export interface Listening {
  id: string
  level: CefrLevel
  title: string
  /** Det, man skal lægge mærke til, før man svarer. Må ikke afsløre en sætning. */
  tip: string
  lines: { it: string; da: string; also: string[]; explain: string }[]
}

/** italiensk | dansk | forklaring | andre rigtige måder at skrive det på (/) */
const group = (id: string, title: string, tip: string, text: string): Listening => ({
  id, level: 'A0', title, tip,
  lines: text.trim().split('\n').map((l) => {
    const [it, da, explain, also] = l.split('|').map((c) => c.trim())
    if (!explain) throw new Error(`Mangler felter: ${l}`)
    return { it, da, explain, also: also ? also.split(' / ') : [] }
  }),
})

export const LISTENING: Listening[] = [
  group('orecchio', 'Ord, der ligner hinanden', 'Hør, om konsonanten er kort eller lang, og om c og g er hårde eller bløde.', `
Ho sete.|Jeg er tørstig.|Kort t: sete er tørst. Med langt t er det tallet syv.
Sono le sette.|Klokken er syv.|Langt t: sette er tallet syv.
La casa è grande.|Huset er stort.|Kort s: casa er et hus. Cassa med langt s er en kasse.
La cassa è chiusa.|Kassen er lukket.|Langt s: cassa. Ch i chiusa lyder som k.
Ho sonno.|Jeg er søvnig.|Langt n: sonno er søvn. Sono med kort n betyder «jeg er».
Mio nonno è qui.|Min bedstefar er her.|Langt n i nonno. Qui lyder «kui».
Il caffè è caldo.|Kaffen er varm.|To f’er og accent i caffè. Det lille è er «er».
Il gelato è buono.|Isen er god.|G er blødt foran e: «dje».
La chiesa è bella.|Kirken er smuk.|Ch lyder som k: chiesa.
La famiglia mangia il pesce.|Familien spiser fisken.|Gli lyder «lj», og sc foran e lyder «sj»: pesce.`),
  group('incontri', 'Hilsner og høflighed', 'Det er faste vendinger. Skriv dem, du kender, og gæt resten ud fra lyden.', `
Buongiorno, signora!|Goddag, frue!|Buongiorno skrives oftest i ét ord. Gn i signora lyder «nj».|buon giorno signora
Ciao, come stai?|Hej, hvordan har du det?|Come stai siger man til en ven. Til en fremmed: come sta?
Bene, grazie. E tu?|Godt, tak. Og dig?|E uden accent betyder «og».
Molto piacere!|Det glæder mig at møde dig!|Ordret «megen fornøjelse». C er blødt foran e.
Arrivederci!|Farvel!|To r’er, og c er blødt foran i.
Buonasera a tutti.|Godaften til alle.|Tutti har langt t.|buona sera a tutti
Mi dispiace.|Det er jeg ked af.|Ace til sidst lyder «atje».
Scusi, non capisco.|Undskyld, jeg forstår ikke.|Sc foran o er «sk»: capisco.
Un momento, per favore.|Et øjeblik, tak.|Per favore er «vær så venlig».
Grazie mille, a domani!|Mange tak, vi ses i morgen!|A domani er «til i morgen».`),
  group('conti', 'Tal, priser og klokken', 'Skriv tallet med bogstaver eller cifre. Tieren kommer først.', `
Sono dodici euro.|Det er tolv euro.|Dodici er 12. Due er 2, og dieci er 10.|sono 12 euro
Costa venti euro.|Det koster tyve euro.|Venti er 20.|costa 20 euro
Ho trentatré anni.|Jeg er treogtredive år.|Trentatré er 33, tredive først.|ho 33 anni
Sono le tre.|Klokken er tre.|Klokken er flertal: sono le.|sono le 3
È l’una.|Klokken er et.|Kun klokken et er ental: è l’una.
Abito al numero sedici.|Jeg bor i nummer seksten.|Sedici er 16. Sessanta er 60.|abito al numero 16
Il treno parte alle otto.|Toget kører klokken otte.|Alle otto er «klokken otte».|il treno parte alle 8
Sono sessanta euro.|Det er tres euro.|Sessanta med s i midten er 60.|sono 60 euro
Sono settanta euro.|Det er halvfjerds euro.|Settanta med t i midten er 70.|sono 70 euro
Siamo in quattro.|Vi er fire.|Quattro har to t’er.|siamo in 4`),
  group('uno-tanti', 'Én eller flere?', 'Hør efter det lille ord foran og den sidste vokal. De passer altid sammen.', `
Il libro è nuovo.|Bogen er ny.|Il og -o viser hankøn ental: il libro.
I libri sono nuovi.|Bøgerne er nye.|I og -i viser hankøn flertal: i libri.
La borsa è rossa.|Tasken er rød.|La og -a viser hunkøn ental: la borsa.
Le borse sono rosse.|Taskerne er røde.|Le og -e viser hunkøn flertal: le borse.
L’amico arriva.|Vennen kommer.|-o til sidst viser hankøn: l’amico.
L’amica arriva.|Veninden kommer.|-a til sidst viser hunkøn: l’amica.
Gli amici arrivano.|Vennerne kommer.|Gli viser hankøn flertal. C er blødt i amici.
Le amiche arrivano.|Veninderne kommer.|Le viser hunkøn flertal. H’et holder k-lyden i amiche.
Lo studente parla.|Studenten taler.|Lo bruges foran s + konsonant.
Compro una mela e due pere.|Jeg køber et æble og to pærer.|Una mela er én. Due pere er flere, og -a er blevet til -e.`),
  group('presentarsi', 'Fortæl om dig selv', 'Hør på verbets endelse: -o er jeg, -i er du.', `
Mi chiamo Anna.|Jeg hedder Anna.|Ch lyder som k: chiamo.
Sono danese.|Jeg er dansk.|Sono med ét n betyder «jeg er».
Abito in Danimarca.|Jeg bor i Danmark.|Lande får in.
Parlo un po’ d’italiano.|Jeg taler lidt italiensk.|Un po’ er en forkortelse af un poco, derfor apostroffen.|parlo un po' di italiano / parlo un po d'italiano / parlo un po di italiano
Lavoro in una scuola.|Jeg arbejder på en skole.|Lavoro ender på -o: jeg.
Ho due figli.|Jeg har to børn.|H høres ikke i ho. Gli lyder «lji».
Di dove sei?|Hvor er du fra?|Sei er her «du er» og ikke tallet seks.
Mia madre si chiama Maria.|Min mor hedder Maria.|Mia madre er uden artikel.
Quanti anni hai?|Hvor gammel er du?|Ordret «hvor mange år har du?». H høres ikke i hai.
Mi piace il mare.|Jeg kan lide havet.|Havet er én ting, så det er piace.`),
  group('al-banco', 'På baren og i butikken', 'Find først tallet og varen. Resten er som regel høflighed.', `
Un caffè, per favore.|En kaffe, tak.|Caffè har to f’er og accent.
Vorrei un cornetto.|Jeg vil gerne have en cornetto.|Vorrei har to r’er.
Quanto costa?|Hvad koster det?|Qu lyder «ku».
Il conto, per favore.|Regningen, tak.|Conto er regning.
Due birre e un’acqua.|To øl og en vand.|Birre er flertal af birra. Un’ med apostrof viser hunkøn.
Posso pagare con la carta?|Kan jeg betale med kort?|Posso har to s’er og betyder «kan jeg».
C’è il wifi?|Er der wifi?|C’è er én ting: «der er». Wifi siges «vaifai».|c'è il wi-fi / c'è il wi fi
Che cosa prendi?|Hvad tager du?|Prendi ender på -i: du.
Vorrei un chilo di mele.|Jeg vil gerne have et kilo æbler.|Mele er flertal af mela.
Basta così, grazie.|Det er alt, tak.|Così har accent på den sidste vokal.`),
  group('in-citta', 'I byen', 'Spørgeordet kommer tit først. Hør, om stemmen går op til sidst.', `
Dov’è la stazione?|Hvor er stationen?|Dov’è er dove + è.
Il bar è qui vicino.|Baren er her i nærheden.|Vicino betyder «tæt på».
A destra o a sinistra?|Til højre eller til venstre?|O betyder «eller».
Sempre dritto.|Hele tiden ligeud.|Dritto har to t’er.
A che ora apre?|Hvornår åbner det?|A che ora er «hvad tid».
Oggi il museo è chiuso.|I dag er museet lukket.|Ch lyder som k: chiuso.
Un biglietto per Mondello.|En billet til Mondello.|Gli lyder «lji» i biglietto, og der er to t’er.
Dove abiti?|Hvor bor du?|Abiti ender på -i: du.
C’è un bagno?|Er der et toilet?|Gn lyder «nj»: bagno.
Ci sono due fermate.|Der er to stoppesteder.|Flere ting: ci sono. Fermate er flertal af fermata.`),
]
