import { topics } from './types'

/** Flere A0-emner. De blandes ind mellem de første i `index.ts`. */
export const A0B = topics('A0', [
  {
    id: 'alfabeto', title: 'Alfabetet: stav dit navn', sub: 'a, bi, ci, di …',
    short: 'Det italienske alfabet har 21 bogstaver. J, k, w, x og y bruges kun i fremmede ord. Du får brug for navnene, når du skal stave dit navn på et hotel.',
    steps: ['Vokalerne hedder det, de lyder: a, e, i, o, u.', 'Mange konsonanter får et i bagpå: b er bi, c er ci, d er di, p er pi, t er ti.', 'Andre har deres eget navn: h er acca, q er cu, z er zeta.', 'To ens bogstaver hedder doppia: nn er doppia enne.'],
    table: `Bogstav|Hedder|Bogstav|Hedder
a|a|n|enne
b|bi|o|o
c|ci|p|pi
d|di|q|cu
e|e|r|erre
f|effe|s|esse
g|gi|t|ti
h|acca|u|u
i|i|v|vu
l|elle|z|zeta
m|emme||`,
    table2: `#De fremmede bogstaver
Bogstav|Hedder
j|i lunga
k|cappa
w|doppia vu
x|ics
y|ipsilon`,
    examples: `Come si scrive?|Hvordan staves det?
Tonny: ti, o, doppia enne, ipsilon.|Tonny: t, o, to n’er, y.
Con la acca?|Med h?`,
    more: ['Æ, ø og å findes ikke. Sig a-e for æ, o for ø og a for å, når du staver et dansk navn.', 'I telefonen bruger italienerne byer: A come Ancona, B come Bologna, T come Torino.', 'V hedder både vu og vi.'],
    ex: `Hvad hedder bogstavet h?|Il mio nome è con la ___.|acca|H hedder acca. Det høres aldrig i ordene, men det har et navn.
Hvad hedder bogstavet z?|Pizza si scrive con doppia ___.|zeta|Z hedder zeta, og pizza har to af dem: doppia zeta.
Hvad hedder bogstavet b?|Bar: ___, a, erre.|bi|B hedder bi. Mange konsonanter ender på i.
Hvad hedder bogstavet r?|Roma: ___, o, emme, a.|erre|R hedder erre, og det rulles med tungespidsen.
Hvad hedder bogstavet s?|Sole: ___, o, elle, e.|esse|S hedder esse.
Hvordan siger man, at der er to ens bogstaver?|Anna: a, ___ enne, a.|doppia|Doppia betyder «dobbelt»: doppia enne er nn.
Hvad hedder bogstavet t?|Torta: ___, o, erre, ti, a.|ti|T hedder ti.
Hvad hedder bogstavet k?|Karen si scrive con la ___.|cappa|K hedder cappa. Det er ikke et italiensk bogstav, men alle kender navnet.
Hvordan staves det?|Come si ___?|scrive|Come si scrive? er ordret «hvordan skriver man det?».
Hvad hedder bogstavet y?|Ida Nybo: enne, ___, bi, o.|ipsilon / i greca|Y hedder ipsilon.`,
  },
  {
    id: 'accento', title: 'Tryk, r, s, z og dobbelte bogstaver', sub: 'Sådan lyder du italiensk',
    short: 'Hver vokal siges tydeligt, også den sidste. Det ene sted, du skal lægge tryk, er som regel den næstsidste stavelse.',
    steps: ['Sig den sidste vokal højt og klart: libro, ikke «liber».', 'Læg tryk på den næstsidste stavelse: a-MI-co, ra-GAZ-za.', 'Er der accent på den sidste vokal, ligger trykket dér: cit-TÀ.', 'Hold dobbelte konsonanter dobbelt så længe, som om du tøver et øjeblik.'],
    table: `Bogstav|Lyder som|Eksempel
r|rullet med tungespidsen|Roma
s|som i «sol»|sole
s mellem vokaler|ofte summende, som en bi|rosa
z|ts eller dz|pizza, zero
qu|ku|quanto
v|v, aldrig w|vino`,
    table2: `#Ét bogstav gør en forskel
Ét|Dobbelt
sete (tørst)|sette (syv)
casa (hus)|cassa (kasse)
pala (skovl)|palla (bold)
sono (jeg er)|sonno (søvn)
caro (dyr)|carro (vogn)`,
    examples: `Ho sete.|Jeg er tørstig.
Sono le sette.|Klokken er syv.
La cassa è in casa.|Kassen er i huset.`,
    more: ['Nogle ord har trykket længere fremme: TAvola, MACchina, TElefono. Hør dem, og lær dem med lyden.', 'I Sicilien lyder mange dobbelte konsonanter endnu længere, og r høres tydeligt.', 'Accenten skrives kun på den sidste vokal. Andre steder skal man vide, hvor trykket er.'],
    ex: `Jeg er tørstig. (ét eller to t’er?)|Ho ___.|sete|Tørst er sete med ét t. Sette med to er tallet syv.
Klokken er syv. (ét eller to t’er?)|Sono le ___.|sette|Syv er sette med to t’er, der holdes længe. Sete er tørst.
Jeg er hjemme. (ét eller to s’er?)|Sono a ___.|casa|Hus og hjem er casa med ét s. Cassa er en kasse.
Jeg betaler ved kassen. (ét eller to s’er?)|Pago alla ___.|cassa|Kassen er cassa med to s’er. Casa er et hus.
Jeg er søvnig. (ét eller to n’er?)|Ho ___.|sonno|Søvn er sonno med to n’er. Sono betyder «jeg er».
Jeg er træt. (ét eller to n’er?)|___ stanca.|sono|«Jeg er» er sono med ét n. Sonno er søvn.
Barnet har en bold. (ét eller to l’er?)|Il bambino ha una ___.|palla|Bolden er palla med to l’er. En pala er en skovl.
Hvad koster det? (ku-lyd)|___ costa?|quanto|Lyden «ku» foran a skrives qu: quanto.
Skolen er stor. (ét eller to l’er?)|La ___ è grande.|scuola|Scuola har ét l, og trykket ligger på uo. Husk den sidste vokal.
I dag er det tirsdag. (husk accenten)|Oggi è ___.|martedì|Martedì har tryk på den sidste vokal, og derfor skrives der accent. Det gælder alle hverdagene.`,
  },
  {
    id: 'primi-verbi', title: 'De første verber: parlo, parli, parla', sub: 'Jeg taler, du bor, hun arbejder',
    short: 'På dansk hedder det «taler» til alle. På italiensk viser endelsen, hvem der gør det: parlo er «jeg taler», parli er «du taler».',
    steps: ['Tag verbet, som det står i ordbogen: parlare. Fjern -are.', 'Sæt endelsen på: -o for jeg, -i for du, -a for han, hun og De.', 'Er I flere, så er det -iamo for vi, -ate for I og -ano for de.', 'Lad «jeg» og «du» være underforstået. Endelsen siger det.'],
    table: `Hvem?|Endelse|parlare (tale)
io (jeg)|-o|parlo
tu (du)|-i|parli
lui, lei (han, hun)|-a|parla
noi (vi)|-iamo|parliamo
voi (I)|-ate|parlate
loro (de)|-ano|parlano`,
    examples: `Parlo un po’ d’italiano.|Jeg taler lidt italiensk.
Dove lavori?|Hvor arbejder du?
Nora abita a Palermo.|Nora bor i Palermo.`,
    more: ['Siger du De til én person, bruger du formen for hun: Lei parla inglese?', 'Ender stammen på i, er der kun ét i: mangiare → tu mangi, studiare → tu studi.', 'I «de»-formen ligger trykket tidligt: PARlano, ABitano.', 'Verber på -ere og -ire har næsten samme endelser. Dem får du på A1.'],
    ex: `Jeg taler dansk. (parlare)|___ danese.|parlo|Jeg-formen ender på -o: parlo.
Taler du engelsk? (parlare)|___ inglese?|parli|Du-formen ender på -i: parli.
Maria arbejder i en bar. (lavorare)|Maria ___ in un bar.|lavora|Maria er «hun», og den form ender på -a: lavora.
Jeg bor i Danmark. (abitare)|___ in Danimarca.|abito|Jeg-formen ender på -o: abito.
Hvor bor du? (abitare)|Dove ___?|abiti|Du-formen ender på -i: abiti.
Vi spiser klokken otte. (mangiare)|___ alle otto.|mangiamo|Vi-formen ender på -iamo. Mangiare har allerede et i, så der er kun ét: mangiamo.
De køber brød. (comprare)|___ il pane.|comprano|De-formen ender på -ano: comprano.
Taler I italiensk? (parlare)|___ italiano?|parlate|I-formen ender på -ate: parlate.
Marco køber frugt. (comprare)|Marco ___ la frutta.|compra|Marco er «han», og den form ender på -a: compra.
Jeg lærer italiensk. (studiare)|___ l’italiano.|studio|Jeg-formen ender på -o: studio. I’et hører til ordet og bliver stående.
Spiser du kød? (mangiare)|___ la carne?|mangi|Du-formen ender på -i, og der er kun ét i: mangi.
Hvor arbejder De? (lavorare, til en fremmed)|Dove ___?|lavora|Til én, man siger De til, bruger man formen for hun: lavora.`,
  },
  {
    id: 'verbi-utili', title: 'Seks verber, du får brug for med det samme', sub: 'vado, faccio, voglio, posso, bevo, capisco',
    short: 'De mest brugte verber er uregelmæssige. På A0 er det nok at kunne jeg, du og han/hun. Lær dem som små ord, ikke som regler.',
    steps: ['Find verbet i tabellen.', 'Vælg kolonnen: jeg, du eller han/hun.', 'Kommer der et andet verbum bagefter, står det i grundform: voglio mangiare.'],
    table: `Verbum|io (jeg)|tu (du)|lui, lei (han, hun)
andare (gå, tage hen)|vado|vai|va
fare (gøre, lave)|faccio|fai|fa
volere (ville have)|voglio|vuoi|vuole
potere (kunne, må)|posso|puoi|può
bere (drikke)|bevo|bevi|beve
capire (forstå)|capisco|capisci|capisce`,
    examples: `Vado al mare.|Jeg tager til havet.
Che cosa vuoi?|Hvad vil du have?
Posso pagare con la carta?|Kan jeg betale med kort?`,
    more: ['Voglio lyder bestemt. Beder du om noget i en butik, er vorrei (jeg vil gerne have) mere høfligt.', 'Posso? alene betyder «må jeg?», fx når du vil forbi eller sætte dig.', 'Alle seks former af verberne får du på A1.'],
    ex: `Jeg tager til Rom. (andare)|___ a Roma.|vado|Andare er uregelmæssigt: jeg tager hen = vado.
Hvor skal du hen? (andare)|Dove ___?|vai|Andare i du-formen er vai.
Nora går på markedet. (andare)|Nora ___ al mercato.|va|Andare for han og hun er va.
Hvad laver du? (fare)|Che cosa ___?|fai|Fare i du-formen er fai.
Jeg forstår ikke. (capire)|Non ___.|capisco|Jeg forstår er capisco. Sc lyder som «sk» foran o.
Vil du have en kaffe? (volere)|___ un caffè?|vuoi|Volere i du-formen er vuoi.
Må jeg komme ind? (potere)|___ entrare?|posso|Potere i jeg-formen er posso. Det betyder både «kan jeg» og «må jeg».
Jeg drikker vand. (bere)|___ l’acqua.|bevo|Bere i jeg-formen er bevo.
Marco drikker en øl. (bere)|Marco ___ una birra.|beve|Bere for han og hun er beve.
Forstår du italiensk? (capire)|___ l’italiano?|capisci|Capire i du-formen er capisci. Her lyder sc som «sj».
Det er koldt. (fare, om vejret)|___ freddo.|fa|Om vejret bruger italiensk fare: fa freddo.
Kan De gentage? (potere, til en fremmed)|___ ripetere?|può|Til én, man siger De til, bruger man formen for hun: può, med accent.`,
  },
  {
    id: 'frasi-fisse', title: 'Mi chiamo, mi piace, vorrei, c’è', sub: 'Fire vendinger, der bærer en samtale',
    short: 'Nogle vendinger er nemmest at lære hele. Med dem kan du sige dit navn, hvad du kan lide, bede om noget og sige, hvad der er.',
    steps: ['Dit navn: mi chiamo + navnet.', 'Noget, du kan lide: mi piace + én ting, mi piacciono + flere ting.', 'Noget, du gerne vil have: vorrei + tingen.', 'Noget, der findes: c’è + én ting, ci sono + flere ting.'],
    table: `Dansk|Jeg|Spørg en ven
hedde|mi chiamo|come ti chiami?
kan lide|mi piace|ti piace?
vil gerne have|vorrei|vuoi?
der er|c’è|c’è?`,
    examples: `Mi chiamo Ida.|Jeg hedder Ida.
Mi piace il mare.|Jeg kan lide havet.
C’è un bar qui vicino?|Er der en bar her i nærheden?`,
    more: ['Mi piace betyder ordret «det behager mig». Derfor retter piace sig efter tingen, ikke efter dig.', '«Jeg kan ikke lide» er non mi piace. Non står helt forrest.', 'Til en fremmed: Come si chiama? og Le piace?'],
    ex: `Jeg hedder Anna.|___ Anna.|mi chiamo|Mi chiamo er ordret «jeg kalder mig».
Hvad hedder du?|Come ___?|ti chiami|Til en ven: ti chiami. Til en fremmed: si chiama.
Jeg kan lide Palermo.|___ Palermo.|mi piace|Palermo er én ting, så det er mi piace.
Kan du lide kaffen?|___ il caffè?|ti piace|«Dig» er ti, og kaffen er én ting: ti piace.
Jeg kan lide hunde. (flere)|Mi ___ i cani.|piacciono|Hundene er flere, så verbet er i flertal: piacciono.
Jeg vil gerne have en is.|___ un gelato.|vorrei|Vorrei er den høflige måde at bede om noget på.
Er der en elevator?|___ un ascensore?|c'è|Én ting: c'è, som er ci + è.
Der er to hunde.|___ due cani.|ci sono|Flere ting: ci sono.
Jeg kan ikke lide mælk.|___ mi piace il latte.|non|Non står foran hele vendingen: non mi piace.
Hvad hedder De?|Come ___?|si chiama|Til en fremmed bruger man formen for hun: si chiama.`,
  },
  {
    id: 'numeri-regola', title: 'Tal fra 0 til 100', sub: 'undici, ventidue, trentuno',
    short: 'Lær 0 til 20 og tierne udenad. Resten bygger du selv: først tieren, så tallet, i ét ord. Tres og to er sessantadue.',
    steps: ['Sig tieren først: trenta (30).', 'Sæt tallet lige efter: trentadue (32).', 'Er tallet uno eller otto, falder tierens sidste vokal væk: trentuno, trentotto.', 'Ender tallet på tre, får det accent: trentatré.'],
    table: `0–10|11–20
0 zero|11 undici
1 uno|12 dodici
2 due|13 tredici
3 tre|14 quattordici
4 quattro|15 quindici
5 cinque|16 sedici
6 sei|17 diciassette
7 sette|18 diciotto
8 otto|19 diciannove
9 nove|20 venti
10 dieci|21 ventuno`,
    table2: `#Tierne
Tal|Italiensk
30|trenta
40|quaranta
50|cinquanta
60|sessanta
70|settanta
80|ottanta
90|novanta
100|cento`,
    examples: `Ho trentadue anni.|Jeg er toogtredive år.
Costa cinquanta euro.|Det koster halvtreds euro.
Abito al numero undici.|Jeg bor i nummer elleve.`,
    more: ['Dansk siger «to-og-tredive», italiensk siger «tredive-to». Tænk tallet, som det skrives med cifre.', 'Sessanta er 60 og settanta er 70. Hør efter s eller t i midten.', 'Hundreder sættes også sammen: duecento, trecentocinquanta. Mille bliver til mila i flertal: duemila.'],
    ex: `elleve|11: ___|undici|11 til 16 ender på -dici: undici.
fjorten|14: ___|quattordici|Quattro bliver til quattor-: quattordici.
sytten|17: ___|diciassette|Fra 17 vender det: dici + sette, skrevet diciassette.
toogtyve|22: ___|ventidue|Først tyve, så to, i ét ord: ventidue.
enogtredive|31: ___|trentuno|Trenta mister a’et foran uno: trentuno.
otteogtyve|28: ___|ventotto|Venti mister i’et foran otto: ventotto.
halvtreds|50: ___|cinquanta|Cinque bliver til cinquanta. De fleste tiere ender på -anta.
tres|60: ___|sessanta|60 er sessanta med s i midten. Settanta er 70.
halvfjerds|70: ___|settanta|70 er settanta, af sette (syv). Sessanta er 60.
femoghalvfems|95: ___|novantacinque|Først halvfems, så fem: novantacinque.
Jeg er fyrre år.|Ho ___ anni.|quaranta|Quattro bliver til quaranta (40).
treogtredive (husk accenten)|33: ___|trentatré|Tal, der ender på tre, får accent: trentatré.`,
  },
  {
    id: 'plurale-facile', title: 'Endelser: én eller flere', sub: 'un libro, due libri',
    short: 'Italiensk sætter ikke noget bagpå i flertal. Den sidste vokal skifter i stedet: libro bliver til libri, og pizza bliver til pizze.',
    steps: ['Ender ordet på -o? Så bliver det -i.', 'Ender det på -a? Så bliver det -e.', 'Ender det på -e? Så bliver det -i.', 'Har det accent til sidst, eller slutter det på en konsonant? Så ændrer det sig ikke.'],
    table: `Én|Flere|Dansk
un biglietto|due biglietti|billetter
una birra|due birre|øl
un fiore|due fiori|blomster
un caffè|due caffè|kaffe
un bar|due bar|barer`,
    examples: `Due biglietti, per favore.|To billetter, tak.
Tre pizze e due birre.|Tre pizzaer og to øl.
Ho due fratelli.|Jeg har to brødre.`,
    more: ['Ord på -ca og -ga får et h, så lyden holdes: amica → amiche.', 'Euro er ens i ental og flertal: un euro, dieci euro.', 'De små ord foran i flertal (i, gli, le) kommer i næste lektion.'],
    ex: `To billetter, tak. (biglietto)|Due ___, per favore.|biglietti|-o bliver til -i: biglietti.
Tre pizzaer, tak. (pizza)|Tre ___, per favore.|pizze|-a bliver til -e: pizze.
To kaffe, tak. (caffè)|Due ___, per favore.|caffè|Ord med accent til sidst ændrer sig ikke: caffè.
Jeg har to brødre. (fratello)|Ho due ___.|fratelli|-o bliver til -i: fratelli.
Fire øl, tak. (birra)|Quattro ___, per favore.|birre|-a bliver til -e: birre.
Jeg køber fem blomster. (fiore)|Compro cinque ___.|fiori|-e bliver til -i: fiori.
To hunde sover. (cane)|Due ___ dormono.|cani|-e bliver til -i: cani.
Jeg bliver her i tre nætter. (notte)|Resto qui tre ___.|notti|-e bliver til -i, også ved hunkønsord som la notte: notti.
Hun har to tasker. (borsa)|Ha due ___.|borse|-a bliver til -e: borse.
Seks æbler, tak. (mela)|Sei ___, per favore.|mele|-a bliver til -e: mele.`,
  },
  {
    id: 'endelser', title: 'Hankøn eller hunkøn? Se på endelsen', sub: '-o, -a, -e, -zione, -ore',
    short: 'Alle navneord har et køn, også ting. Du skal kende det, for artiklen og tillægsordet retter sig efter det. Den sidste vokal er dit bedste tegn.',
    steps: ['Ender ordet på -o? Så er det næsten altid hankøn.', 'Ender det på -a? Så er det næsten altid hunkøn.', 'Ender det på -e? Så se på de sidste bogstaver: -ore er hankøn, -zione er hunkøn. Ellers skal det læres.', 'Er det en person, følger kønnet som regel personen.'],
    table: `Endelse|Køn|Eksempel
-o|hankøn|libro, treno
-a|hunkøn|casa, borsa
-ore|hankøn|dottore, sapore
-zione, -sione|hunkøn|stazione, televisione
-tà|hunkøn|città, università
konsonant|hankøn|bar, film
-e ellers|lær det udenad|pane (han), chiave (hun)`,
    examples: `un treno, una strada|et tog, en gade
il pane, la chiave|brødet, nøglen
un film, una città|en film, en by`,
    more: ['På italiensk hedder hankøn maschile og hunkøn femminile. I ordbøger står der m. og f.', 'Undtagelser på -o: la mano (hånden), la foto, la radio, la moto. De er hunkøn.', 'Undtagelser på -a: il problema, il cinema, il programma, il clima. De er hankøn.', 'Ord på -ista er begge køn: il turista, la turista.', 'Lær altid et nyt ord med artiklen: ikke «chiave», men «la chiave».'],
    ex: `Er «treno» (tog) hankøn eller hunkøn? Skriv maschile eller femminile.|«Treno» è ___.|maschile / hankøn|Det ender på -o, så det er hankøn, maschile: il treno.
Er «borsa» (taske) hankøn eller hunkøn? Skriv maschile eller femminile.|«Borsa» è ___.|femminile / hunkøn|Det ender på -a, så det er hunkøn, femminile: la borsa.
Er «stazione» (station) hankøn eller hunkøn? Skriv maschile eller femminile.|«Stazione» è ___.|femminile / hunkøn|Ord på -zione er hunkøn, femminile: la stazione.
Er «dottore» (læge) hankøn eller hunkøn? Skriv maschile eller femminile.|«Dottore» è ___.|maschile / hankøn|Ord på -ore er hankøn, maschile: il dottore.
Er «mano» (hånd) hankøn eller hunkøn? Skriv maschile eller femminile.|«Mano» è ___.|femminile / hunkøn|Mano er en undtagelse. Det ender på -o, men er hunkøn, femminile: la mano.
Er «problema» (problem) hankøn eller hunkøn? Skriv maschile eller femminile.|«Problema» è ___.|maschile / hankøn|Problema er en undtagelse. Det ender på -a, men er hankøn, maschile: il problema.
Et hus er smukt. (endelsen)|Una cas___ è bella.|a|Una viser hunkøn, og hunkønsord ender som regel på a: casa.
Jeg har en bog. (endelsen)|Ho un libr___.|o|Un viser hankøn, og hankønsord ender som regel på o: libro.
Der kommer en dreng. (endelsen)|Arriva un ragazz___.|o|En dreng er hankøn: ragazzo ender på o.
Der kommer en pige. (endelsen)|Arriva una ragazz___.|a|En pige er hunkøn: ragazza ender på a.
Giulia er en veninde. (endelsen)|Giulia è un’amic___.|a|En veninde er hunkøn: amica ender på a. En ven er amico.
Min nøgle er her. (endelsen)|La chiav___ è qui.|e|Chiave ender på e. Artiklen la viser, at det er hunkøn.`,
  },
  {
    id: 'quattro-forme', title: 'Ét ord, fire former', sub: 'un libro, il libro, libri, i libri',
    short: 'Her samles det hele. Hvert navneord har fire former: en bog, bogen, bøger og bøgerne. Du vælger både det lille ord foran og endelsen.',
    steps: ['Er det hankøn eller hunkøn?', 'Er der én eller flere? Det afgør endelsen: -o og -e bliver -i, -a bliver -e.', 'Er det «en bog» eller «bogen»? Det afgør, hvilket lille ord der står foran.', 'Se på ordets første bogstav: vokal, s + konsonant eller z giver de særlige former.'],
    table: `en, et|-en, -et|flere|-ene, -erne
un treno|il treno|treni|i treni
uno zio|lo zio|zii|gli zii
un albero|l’albero|alberi|gli alberi
una porta|la porta|porte|le porte
un’isola|l’isola|isole|le isole
un fiore|il fiore|fiori|i fiori
una notte|la notte|notti|le notti`,
    table2: `#De små ord alene
Køn|en, et|-en, -et|-ene
hankøn|un|il|i
hankøn, s + konsonant, z|uno|lo|gli
hankøn, vokal|un|l’|gli
hunkøn|una|la|le
hunkøn, vokal|un’|l’|le`,
    examples: `C’è un treno. Il treno è vuoto.|Der er et tog. Toget er tomt.
Compro fiori.|Jeg køber blomster.
I fiori sono rossi.|Blomsterne er røde.`,
    more: ['Ubestemt flertal har ikke noget lille ord, ligesom på dansk: compro libri (jeg køber bøger).', 'Vil man sige «nogle», bruger man dei, degli eller delle: compro dei libri, degli zaini, delle mele.', 'Dei bruges, hvor bestemt flertal er i. Degli bruges ved gli, og delle ved le.'],
    ex: `Hvor er bogen? (libro)|Dov’è ___?|il libro|Hankøn, én bestemt bog: il libro.
Hvor er bøgerne? (libro)|Dove sono ___?|i libri|Flere bestemte bøger: il bliver til i, og -o bliver til -i: i libri.
Jeg har en taske. (borsa)|Ho ___.|una borsa|Hunkøn, én ubestemt: una borsa.
Taskerne er nye. (borsa)|___ sono nuove.|le borse|Flere bestemte i hunkøn: la bliver til le, og -a bliver til -e: le borse.
Studenten er her. (studente)|___ è qui.|lo studente|Hankøn med s + konsonant: lo studente.
Studenterne er her. (studente)|___ sono qui.|gli studenti|Lo bliver til gli, og -e bliver til -i: gli studenti.
Marco er en ven. (amico)|Marco è ___.|un amico|Hankøn foran vokal: un amico, uden apostrof.
Vennerne spiser. (amico)|___ mangiano.|gli amici|L’amico er hankøn foran vokal, så flertal får gli: gli amici.
Anna er en veninde. (amica)|Anna è ___.|un'amica|Hunkøn foran vokal: un'amica, med apostrof.
Veninderne spiser. (amica)|___ mangiano.|le amiche|Hunkøn flertal får altid le, og der skal et h ind for at holde k-lyden: le amiche.
Nøglen er på bordet. (chiave)|___ è sul tavolo.|la chiave|Chiave er hunkøn, selv om det ender på -e: la chiave.
Nøglerne er på bordet. (chiave)|___ sono sul tavolo.|le chiavi|La bliver til le, og -e bliver til -i: le chiavi.
Jeg køber en rygsæk. (zaino)|Compro ___.|uno zaino|Hankøn med z: uno zaino.
Rygsækkene er tunge. (zaino)|___ sono pesanti.|gli zaini|Lo zaino bliver til gli zaini, for ordet begynder med z.
Jeg køber billetter. (biglietto, uden «nogle»)|Compro ___.|biglietti / dei biglietti|Ubestemt flertal har intet foran: biglietti. Dei biglietti er «nogle billetter».
Hunden er lille. (cane)|___ è piccolo.|il cane|Cane er hankøn: il cane.
Hundene er små. (cane)|___ sono piccoli.|i cani|Il bliver til i, og -e bliver til -i: i cani.
Byen er smuk. (città)|___ è bella.|la città|Ord på -tà er hunkøn: la città.
Byerne er smukke. (città)|___ sono belle.|le città|Kun artiklen viser flertal, for ord med accent til sidst ændrer sig ikke: le città.
Barerne er lukkede. (bar)|___ sono chiusi.|i bar|Bar ender på en konsonant og ændrer sig ikke. Kun artiklen viser flertal: i bar.`,
  },
  {
    id: 'articoli-plurale', title: 'Bøgerne, husene: i, gli, le', sub: 'Den bestemte artikel i flertal',
    short: 'I flertal er der kun tre artikler: i og gli til hankøn, le til hunkøn.',
    steps: ['Find artiklen i ental.', 'Il bliver til i.', 'Lo og l’ (hankøn) bliver til gli.', 'La og l’ (hunkøn) bliver til le, også foran vokal.'],
    table: `Ental|Flertal|Eksempel
il|i|il treno → i treni
lo|gli|lo zio → gli zii
l’ (hankøn)|gli|l’albero → gli alberi
la|le|la porta → le porte
l’ (hunkøn)|le|l’isola → le isole`,
    examples: `I treni sono in ritardo.|Togene er forsinkede.
Gli alberi sono alti.|Træerne er høje.
Le isole sono belle.|Øerne er smukke.`,
    more: ['Gli bruges altid foran vokal, s + konsonant og z i hankøn flertal.', 'Der er ingen apostrof i flertal: le amiche, gli amici.', 'Ubestemt flertal («bøger») kan stå helt uden artikel, eller med dei, degli, delle: ho dei libri (jeg har nogle bøger).'],
    ex: `Bøgerne er på bordet.|___ libri sono sul tavolo.|i|Il libro → i libri. Hankøn foran almindelig konsonant.
Eleverne er i klassen.|___ studenti sono in classe.|gli|Lo studente → gli studenti. Lo bliver altid til gli.
Husene er dyre.|___ case sono care.|le|La casa → le case. Hunkøn flertal er altid le.
Vennerne kommer i aften.|___ amici arrivano stasera.|gli|L’amico er hankøn og begynder med en vokal, så flertal er gli.
Veninderne spiser sammen.|___ amiche mangiano insieme.|le|L’amica er hunkøn. I flertal er det le, også foran vokal, og uden apostrof.
Børnene leger i parken.|___ bambini giocano nel parco.|i|Il bambino → i bambini.
Rygsækkene er tunge.|___ zaini sono pesanti.|gli|Lo zaino → gli zaini, fordi ordet begynder med z.
Nøglerne er i tasken.|___ chiavi sono nella borsa.|le|La chiave er hunkøn → le chiavi.
Hundene gør.|___ cani abbaiano.|i|Il cane er hankøn → i cani.
Æggene er friske.|___ uova sono fresche.|le|Uovo skifter køn i flertal: le uova er hunkøn.`,
  },
])
