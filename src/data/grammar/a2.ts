import { topics } from './types'

export const A2 = topics('A2', [
  {
    id: 'passato-imperfetto', title: 'Passato prossimo eller imperfetto?', sub: 'Ho mangiato eller mangiavo',
    short: 'Begge handler om fortiden. Passato prossimo fortæller, hvad der skete. Imperfetto fortæller, hvordan det var, og hvad man plejede.',
    steps: ['Skete det én gang, og blev det færdigt? Passato prossimo: ho perso il treno.', 'Beskriver du vejr, alder, følelser eller omgivelser? Imperfetto: faceva caldo.', 'Plejede man at gøre det? Imperfetto: andavo sempre al mare.', 'Var noget i gang, da noget andet skete? Det, der var i gang, er imperfetto, og det, der skete, er passato prossimo.'],
    table: `Spørg dig selv|Tid|Eksempel
Hvad skete der?|passato prossimo|È arrivato Luca.
Hvordan var det?|imperfetto|La casa era grande.
Hvad plejede man?|imperfetto|Giocavo a calcio.
Hvad var i gang?|imperfetto|Leggevo, quando …
Hvad afbrød det?|passato prossimo|… è suonato il telefono.
Hvor længe i alt?|passato prossimo|Ho vissuto lì due anni.`,
    examples: `Dormivo quando sei arrivato.|Jeg sov, da du kom.
Da piccolo avevo un cane.|Som lille havde jeg en hund.
Ieri abbiamo visto un film.|I går så vi en film.`,
    more: ['Ord som sempre, di solito, ogni giorno og da bambino peger på imperfetto.', 'Ord som ieri, una volta, all’improvviso og poi peger tit på passato prossimo.', 'Mentre (mens) får næsten altid imperfetto.', 'Nogle verber skifter betydning: sapevo (jeg vidste), ho saputo (jeg fik at vide); conoscevo (jeg kendte), ho conosciuto (jeg lærte at kende).'],
    ex: `I går spiste vi på restaurant. (mangiare)|Ieri ___ al ristorante.|abbiamo mangiato|Det skete én gang og er færdigt: abbiamo mangiato.
Som barn spiste jeg altid hos min mormor. (mangiare)|Da bambino ___ sempre da mia nonna.|mangiavo|Da bambino og sempre viser en vane: mangiavo.
Det var koldt, og det regnede. (fare)|___ freddo e pioveva.|faceva|Vejret er baggrund, ikke en begivenhed: faceva freddo.
Mens jeg læste, ringede telefonen. (leggere)|Mentre ___, è suonato il telefono.|leggevo|Læsningen var i gang, da noget andet skete. Efter mentre: leggevo.
Mens jeg sov, kom Luca hjem. (tornare)|Mentre dormivo, Luca ___ a casa.|è tornato|Hjemkomsten er det, der skete midt i søvnen: è tornato, med essere.
Huset var stort og havde en have. (essere)|La casa ___ grande e aveva un giardino.|era|En beskrivelse: era.
Jeg var ti år, da vi flyttede. (avere)|___ dieci anni quando ci siamo trasferiti.|avevo|Alder er altid baggrund: avevo.
Pludselig gik lyset ud. (andare via)|All’improvviso ___ via la luce.|è andata|All’improvviso viser en begivenhed: è andata via. Luce er hunkøn.
Hver sommer tog vi til havet. (andare)|Ogni estate ___ al mare.|andavamo|Hver sommer er en vane: andavamo.
Jeg boede i Rom i tre år. (vivere, afsluttet)|___ a Roma per tre anni.|ho vissuto / sono vissuto / sono vissuta|En afsluttet periode med per får passato prossimo: ho vissuto.
Jeg vidste ikke, at du var her. (sapere)|Non ___ che eri qui.|sapevo|At vide noget er en tilstand: sapevo. Ho saputo ville betyde «jeg fik at vide».
Hvor lærte du Marta at kende? (conoscere)|Dove ___ Marta?|hai conosciuto|Det skete på et bestemt tidspunkt: hai conosciuto. Conoscevi ville betyde «kendte du».`,
  },
  {
    id: 'participio-accordo', title: 'L’ho vista: participiet retter sig', sub: 'Når lo, la, li, le står foran avere',
    short: 'Med avere ændrer participiet sig normalt ikke: ho visto Anna. Men står lo, la, li eller le foran, retter det sig efter dem: l’ho vista.',
    steps: ['Hvad er det, man har gjort noget ved? Find køn og tal.', 'Sæt lo, la, li eller le foran avere. Lo og la bliver til l’.', 'Giv participiet samme endelse: -o, -a, -i eller -e.'],
    table: `Det drejer sig om|Uden pronomen|Med pronomen
il giornale|ho letto il giornale|l’ho letto
la lettera|ho letto la lettera|l’ho letta
i giornali|ho letto i giornali|li ho letti
le lettere|ho letto le lettere|le ho lette`,
    examples: `Le lettere? Le ho lette.|Brevene? Dem har jeg læst.
La porta? L’hai chiusa tu.|Døren? Den har du lukket.`,
    more: ['Li og le forkortes aldrig: li ho visti, le ho viste.', 'Ne virker på samme måde, når det er et antal: ne ho comprate tre.', 'Efter mi, ti, ci og vi er det frit: ci ha visto eller ci ha visti.', 'Dativ (gli, le) ændrer ikke participiet: le ho scritto (jeg har skrevet til hende).'],
    ex: `Nøglerne? Dem har jeg fundet. (trovare)|Le chiavi? Le ho ___.|trovate|Le er hunkøn flertal, så participiet får -e: trovate.
Pizzaen? Den har vi spist. (mangiare)|La pizza? L’abbiamo ___.|mangiata|L’ står for la pizza, hunkøn ental: mangiata.
Billetterne? Dem har Marco købt. (comprare)|I biglietti? Li ha ___ Marco.|comprati|Li er hankøn flertal: comprati.
Bogen? Den har jeg allerede læst. (leggere)|Il libro? L’ho già ___.|letto|L’ står for il libro, hankøn ental: letto.
Har du set Anna? Ja, jeg så hende i går. (vedere)|Hai visto Anna? Sì, l’ho ___ ieri.|vista|L’ står for Anna, altså hunkøn ental: vista.
Blomsterne? Dem har hun sat på bordet. (mettere)|I fiori? Li ha ___ sul tavolo.|messi|Il fiore er hankøn på italiensk, så li og messi.
Appelsinerne? Dem har jeg vasket. (lavare)|Le arance? Le ho ___.|lavate|Le er hunkøn flertal: lavate.
Jeg har set Anna. (vedere)|Ho ___ Anna.|visto|Her står der intet pronomen foran. Så ændrer participiet sig ikke: visto.
Jeg skrev til hende i går. (scrivere)|Le ho ___ ieri.|scritto|Her er le dativ (til hende), og dativ ændrer ikke participiet: scritto.
Vindruerne? Dem har vi glemt! (dimenticare)|L’uva? L’abbiamo ___!|dimenticata|L’uva er ental og hunkøn, selv om dansk har flertal: dimenticata.
Hvor mange æbler har du købt? – Tre. (comprare)|Quante mele hai comprato? – Ne ho ___ tre.|comprate|Ne står for et antal æbler, så participiet retter sig efter dem: comprate.`,
  },
  {
    id: 'stare-gerundio', title: 'Lige nu og lige om lidt', sub: 'sto mangiando, sto per uscire',
    short: 'Stare + gerundio siger, at noget sker netop nu: sto leggendo (jeg sidder og læser). Stare per + grundform siger, at det er lige ved at ske.',
    steps: ['Bøj stare: sto, stai, sta, stiamo, state, stanno.', 'I gang nu: lav gerundio. -are bliver til -ando, -ere og -ire bliver til -endo.', 'Lige om lidt: sæt per + grundform efter stare.', 'I fortiden bruger du stavo: stavo dormendo.'],
    table: `Verbum|Gerundio|Lige nu|Lige om lidt
parlare|parlando|sto parlando|sto per parlare
chiudere|chiudendo|sto chiudendo|sto per chiudere
aprire|aprendo|sto aprendo|sto per aprire`,
    table2: `#Uregelmæssig gerundio
Verbum|Gerundio
fare|facendo
dire|dicendo
bere|bevendo`,
    examples: `Sto lavorando.|Jeg er ved at arbejde.
Il treno sta per partire.|Toget kører lige om lidt.
Che cosa stai facendo?|Hvad er du i gang med?`,
    more: ['Om planer kan gerundio ikke bruges: jeg rejser i morgen hedder parto domani.', 'Almindelig presente kan tit bruges i stedet: che fai?', 'Pronomenet kan stå to steder: lo sto leggendo eller sto leggendolo.', 'Om tilstande som at sidde og ligge bruger man essere seduto og essere sdraiato, ikke gerundio.'],
    ex: `Jeg er ved at lave mad. (cucinare)|___ cucinando.|sto|Jeg-formen af stare: sto. Gerundio er allerede sat ind.
Hvad laver du lige nu? (fare)|Che cosa stai ___?|facendo|Fare er uregelmæssigt: facendo.
Børnene sover. (lige nu, dormire)|I bambini stanno ___.|dormendo|Verber på -ire får -endo: dormendo.
Vi er ved at spise. (mangiare)|Stiamo ___.|mangiando|Verber på -are får -ando: mangiando.
Filmen begynder lige om lidt.|Il film ___ cominciare.|sta per|Lige om lidt er stare per + grundform: sta per.
Jeg skulle lige til at gå ud, da du ringede.|___ uscire quando hai chiamato.|stavo per|Lige ved at ske i fortiden: stavo per + grundform.
Han var ved at læse, da jeg kom. (leggere)|___ quando sono arrivato.|stava leggendo|Noget i gang i fortiden: stava leggendo.
De er ved at drikke kaffe. (bere)|Stanno ___ un caffè.|bevendo|Bere danner gerundio af bev-: bevendo.
Hvad siger du? (lige nu, dire)|Che cosa stai ___?|dicendo|Dire danner gerundio af dic-: dicendo.
Skynd dig, bussen kører om et øjeblik!|Sbrigati, l’autobus ___ partire!|sta per|Den er ikke kørt endnu, men lige ved: sta per.`,
  },
  {
    id: 'imperativo', title: 'Bydeform til venner', sub: 'Guarda! Non correre! Andiamo!',
    short: 'Med bydeform beder du nogen om noget. Til én, du er dus med, er formen næsten som presente. Kun verber på -are skifter til -a.',
    steps: ['Til én (tu): verber på -are får -a (aspetta!), og resten får -i (prendi!, senti!).', 'Til flere (voi) og med sig selv (noi): samme form som presente.', 'Siger du «ikke» til én, bruger du non + grundform: non correre!', 'Siger du «ikke» til flere, sætter du bare non foran: non correte!'],
    table: `Verbum|tu|noi|voi|ikke (tu)
aspettare|aspetta!|aspettiamo!|aspettate!|non aspettare!
prendere|prendi!|prendiamo!|prendete!|non prendere!
sentire|senti!|sentiamo!|sentite!|non sentire!
finire|finisci!|finiamo!|finite!|non finire!`,
    table2: `#Uregelmæssige (tu)
Verbum|Bydeform
andare|va’ eller vai
fare|fa’ eller fai
dare|da’ eller dai
stare|sta’ eller stai
dire|di’
venire|vieni
essere|sii
avere|abbi`,
    examples: `Aspetta un momento!|Vent et øjeblik!
Non correre!|Lad være med at løbe!
Andiamo!|Lad os gå!`,
    more: ['Pronomenet hænges bagpå: aspettami!, prendilo!', 'Ved refleksive verber også: alzati!, sbrigatevi!', 'Dai! bruges hele tiden og betyder «kom nu!» eller «hold op!».', 'Senti og guarda bruges til at få nogens opmærksomhed.'],
    ex: `Hør her, Marco! (sentire)|___, Marco!|senti|Til én, du er dus med, får verber på -ire -i: senti.
Luk døren! (til en ven, chiudere)|___ la porta!|chiudi|Verber på -ere får -i: chiudi.
Kig på havet! (til en ven, guardare)|___ il mare!|guarda|Verber på -are får -a i bydeform: guarda, ikke guardi.
Lad os spise! (mangiare)|___!|mangiamo|«Lad os» er vi-formen: mangiamo.
Børn, kom her! (venire)|Bambini, ___ qui!|venite|Til flere er det samme form som presente: venite.
Ryg ikke! (til en ven, fumare)|Non ___!|fumare|Non til én får grundformen: non fumare.
Gør ikke det! (til flere, fare)|Non ___ così!|fate|Non til flere får den almindelige form: non fate.
Sig sandheden! (til en ven, dire)|___ la verità!|di'|Dire har den korte form di' med apostrof.
Hav tålmodighed! (til en ven, avere)|___ pazienza!|abbi|Avere er uregelmæssigt: abbi.
Vær sød! (til en ven, essere)|___ gentile!|sii|Essere er uregelmæssigt: sii.
Vent på mig! (til en ven, aspettare)|___!|aspettami|Pronomenet hænges bagpå bydeformen: aspetta + mi = aspettami.
Tag sporvognen! (til en ven, prendere)|___ il tram!|prendi|Verber på -ere får -i: prendi.`,
  },
  {
    id: 'imperativo-lei', title: 'Bydeform, når du siger De', sub: 'Scusi, senta, venga',
    short: 'Til folk, du er De’s med, bytter endelserne plads: verber på -are får -i, og de andre får -a. Scusi! kender du allerede.',
    steps: ['Tag jeg-formen i presente: prend-o, veng-o, finisc-o.', 'Sæt -i på, hvis verbet ender på -are. Ellers sæt -a på: prenda, venga, finisca.', '«Ikke» er bare non foran: non si preoccupi!', 'Pronomenet står foran, ikke bagpå: si accomodi, mi scusi.'],
    table: `Verbum|Til en ven (tu)|Høfligt (Lei)
scusare|scusa|scusi
aspettare|aspetta|aspetti
prendere|prendi|prenda
sentire|senti|senta
venire|vieni|venga
andare|vai|vada
fare|fai|faccia
dire|di’|dica`,
    examples: `Senta, scusi!|Hør, undskyld!
Prenda la seconda a destra.|Tag den anden til højre.
Si accomodi!|Sid endelig ned!`,
    more: ['Til flere bruger man voi, også høfligt: scusate, entrate.', 'Mi dica! siger ekspedienten, når det er din tur.', 'Formerne er de samme som congiuntivo presente, som kommer på B1.', 'Uregelmæssige: essere → sia, avere → abbia, dare → dia, stare → stia.'],
    ex: `Undskyld, hvor er banken? (til en fremmed, scusare)|___, dov’è la banca?|scusi / mi scusi|Høflig bydeform af et verbum på -are får -i: scusi.
Hør, må jeg spørge om noget? (til en fremmed, sentire)|___, posso chiederLe una cosa?|senta|Verber på -ire får -a, når man siger De: senta.
Gå ligeud, og drej så til højre. (til en fremmed, andare)|___ dritto e poi giri a destra.|vada|Andare: jeg-formen er vado, så den høflige form er vada.
Tag bus 101. (til en fremmed, prendere)|___ l’autobus 101.|prenda|Verber på -ere får -a: prenda.
Kom indenfor! (til en fremmed, venire)|___ dentro!|venga|Jeg-formen er vengo, så den høflige form er venga.
Vent et øjeblik. (til en fremmed, aspettare)|___ un momento.|aspetti|Verber på -are får -i: aspetti.
Hvad skal det være? (ekspedienten: «Sig mig!», dire)|Mi ___!|dica|Jeg-formen er dico, så den høflige form er dica.
Bare rolig, frue! (preoccuparsi)|Non si ___, signora!|preoccupi|Høflig form på -i, og pronomenet si står foran: non si preoccupi.
Sid ned! (til en fremmed, accomodarsi)|Si ___!|accomodi|Verber på -are får -i. Si står foran i den høflige form: si accomodi.
Hav det godt! (til en fremmed, stare)|Mi ___ bene!|stia|Stare er uregelmæssigt: stia.
Luk vinduet, tak. (til en fremmed, chiudere)|___ la finestra, per favore.|chiuda|Verber på -ere får -a: chiuda.`,
  },
  {
    id: 'comparativo', title: 'Større end, lige så god som', sub: 'più, meno, così … come',
    short: 'Italiensk bøjer ikke tillægsordet som «stor, større». Man sætter più (mere) eller meno (mindre) foran: più grande.',
    steps: ['Sæt più eller meno foran tillægsordet, og lad det rette sig som altid: più alta.', '«End» hedder di foran et navn, en ting eller et pronomen: più alto di Marco, di me.', '«End» hedder che, når du sammenligner to egenskaber, to verber eller to led med præposition.', '«Lige så … som» hedder così … come eller bare come: alto come te.'],
    table: `Sammenligner du|«End»|Eksempel
to personer eller ting|di|Roma è più grande di Siena.
to egenskaber ved det samme|che|È più furbo che bravo.
to verber|che|È meglio ridere che piangere.
to led med præposition|che|Piove più a Milano che a Roma.
to mængder|che|Ho più libri che film.`,
    table2: `Grundform|Højere grad|Dansk
buono|migliore|bedre
cattivo|peggiore|værre
bene (adverbium)|meglio|bedre
male (adverbium)|peggio|værre
grande|più grande, maggiore|større, ældre
piccolo|più piccolo, minore|mindre, yngre`,
    examples: `Roma è più grande di Siena.|Rom er større end Siena.
Sei alto come lui.|Du er lige så høj som ham.
Canti meglio di me.|Du synger bedre end mig.`,
    more: ['Di trækkes sammen med artiklen: più alto del padre.', 'Efter di bruges de ubundne pronominer: più vecchio di me.', 'Ældre søskende hedder fratello maggiore, yngre fratello minore.', 'Foran en hel sætning siger man di quanto eller di quello che: è più difficile di quanto pensassi.'],
    ex: `Palermo er større end Trapani.|Palermo è ___ grande di Trapani.|più|«Større» er più grande. Selve tillægsordet ændrer sig ikke.
Anna er højere end mig.|Anna è più alta ___ me.|di|«End» foran et pronomen er di: di me.
Toget er dyrere end bussen.|Il treno è più caro ___ autobus.|dell'|«End» foran en ting er di, og di + l’ bliver til dell'.
Det er mere behageligt at læse end at se fjernsyn.|È più piacevole leggere ___ guardare la TV.|che|To verber sammenlignes: che.
Denne vin er bedre. (buono)|Questo vino è ___.|migliore / più buono|Bedre om en ting er migliore. Om smag siger man også più buono.
I dag har jeg det bedre. (bene)|Oggi sto ___.|meglio|Det fortæller, hvordan jeg har det, altså til et verbum: meglio, ikke migliore.
Marco er lige så høj som sin far.|Marco è alto ___ suo padre.|come / quanto|«Lige så … som» er come. Così foran alto kan udelades.
Jeg drikker mere te end kaffe.|Bevo più tè ___ caffè.|che|To mængder af noget forskelligt sammenlignes: che.
Det er mindre koldt end i går.|Fa ___ freddo di ieri.|meno|«Mindre» foran et tillægsord er meno.
Der er flere turister i Rom end i Palermo.|Ci sono più turisti a Roma ___ a Palermo.|che|To led med præposition sammenlignes: che.
Min storebror bor i Milano. (grande)|Mio fratello ___ abita a Milano.|maggiore / più grande|Om alder siger man maggiore eller più grande.`,
  },
  {
    id: 'superlativo', title: 'Den største, og rigtig stor', sub: 'il più bello, bellissimo',
    short: 'Der er to måder. Il più bello er «den smukkeste» af flere. Bellissimo er «rigtig smuk», uden at sammenligne med noget.',
    steps: ['Den mest … af flere: artikel + più + tillægsord: la più bella.', '«I» eller «af» hedder her di: la più bella città d’Italia.', 'Rigtig …: tag sidste vokal af, og sæt -issimo på: caro → carissimo.', 'Lad begge dele rette sig efter det, du taler om: le spiagge più belle, carissima.'],
    table: `Grundform|Den mest|Rigtig
alto|il più alto|altissimo
caro|il più caro|carissimo
vecchio|il più vecchio|vecchissimo
buono|il migliore|ottimo, buonissimo
cattivo|il peggiore|pessimo, cattivissimo`,
    examples: `È il più alto della classe.|Han er den højeste i klassen.
La cena è stata buonissima.|Aftensmaden var rigtig god.
Hai fatto benissimo.|Det gjorde du rigtig godt.`,
    more: ['Står tillægsordet efter navneordet, gentages artiklen ikke: la spiaggia più bella.', 'Adverbier får også -issimo: benissimo, malissimo, tantissimo.', 'Ord på -co og -go får h: ricchissimo, lunghissimo.', '«Den mindst …» er il meno: il meno caro.'],
    ex: `Det er den smukkeste strand på Sicilien.|È la spiaggia ___ bella della Sicilia.|più|Artiklen står allerede foran spiaggia, så her kommer kun più.
Teatro Massimo er det største teater i Italien.|Il Teatro Massimo è ___ grande teatro d’Italia.|il più|Den mest … er artikel + più: il più grande.
Maden er rigtig god. (buono)|Il cibo è ___.|buonissimo / ottimo|Rigtig god: buonissimo. Ottimo betyder det samme.
Værelserne er rigtig små. (piccolo)|Le camere sono ___.|piccolissime|Camere er hunkøn flertal: piccolissime.
Hun er den yngste i familien.|È la più giovane ___ famiglia.|della|Efter «den mest» er «i» di: di + la = della.
Det er den bedste is i byen. (buono)|È il ___ gelato della città.|miglior / migliore / più buono|Den bedste er il migliore. Foran navneordet siger man tit miglior. Om smag siger man også il più buono.
Tusind tak, jeg har det rigtig godt. (bene)|Grazie mille, sto ___.|benissimo|Bene bliver til benissimo.
Gaden er rigtig lang. (lungo)|La strada è ___.|lunghissima|Strada er hunkøn ental, og h’et holder g hårdt: lunghissima.
Det er det billigste hotel. (mindst dyrt)|È l’albergo ___ caro.|meno|«Mindst dyrt» er meno caro. Artiklen står allerede foran albergo.
Det var den værste dag i mit liv. (cattivo)|È stato il giorno ___ della mia vita.|peggiore / più brutto|Den værste er il peggiore. Più brutto er også almindeligt.`,
  },
  {
    id: 'avverbi', title: 'Hurtigt, godt, roligt', sub: '-mente, bene og male',
    short: 'Et adverbium fortæller, hvordan man gør noget. Dansk sætter et -t på, italiensk sætter -mente på hunkønsformen: lenta → lentamente.',
    steps: ['Beskriver ordet en ting eller en person? Så er det et tillægsord: un treno lento.', 'Beskriver det, hvordan noget gøres? Så er det et adverbium: parla lentamente.', 'Tag hunkønsformen, og sæt -mente på: sicura → sicuramente.', 'Ender ordet på -le eller -re, falder e’et væk: normale → normalmente.'],
    table: `Tillægsord|Adverbium|Dansk
lento|lentamente|langsomt
vero|veramente|virkelig
gentile|gentilmente|venligt
regolare|regolarmente|regelmæssigt
buono|bene|godt
cattivo|male|dårligt`,
    examples: `Parla lentamente.|Hun taler langsomt.
Ho dormito male.|Jeg har sovet dårligt.
Sei veramente gentile.|Du er virkelig venlig.`,
    more: ['Nogle korte ord bruges som adverbium uden ændring: parla piano, forte, chiaro; lavora molto, sodo.', 'Hurtigt er velocemente, in fretta eller bare veloce.', 'Et adverbium ændrer aldrig endelse.', 'Adverbiet står som regel lige efter verbet.'],
    ex: `Kan De tale langsomt? (lento)|Può parlare ___?|lentamente / piano / lento|Hunkøn lenta + mente: lentamente. Man siger også piano.
Jeg har sovet godt. (buono)|Ho dormito ___.|bene|Godt om det, man gør, er bene, ikke buono.
Vinen er god. (buono)|Il vino è ___.|buono|Her beskrives en ting, altså et tillægsord: buono.
Hun synger dårligt. (cattivo)|Canta ___.|male|Dårligt om det, man gør, er male.
Jeg spiser normalt klokken otte. (normale)|___ mangio alle otto.|normalmente|Ord på -le mister e’et: normalmente.
Det er virkelig smukt. (vero)|È ___ bello.|veramente / davvero|Vera + mente: veramente. Davvero betyder det samme.
Han svarede venligt. (gentile)|Ha risposto ___.|gentilmente|Gentile mister e’et foran -mente: gentilmente.
Vi fandt let hotellet. (facile)|Abbiamo trovato ___ l’albergo.|facilmente|Facile mister e’et: facilmente.
Det er en langsom bus. (lento)|È un autobus ___.|lento|Her beskrives bussen, altså et tillægsord: lento.
Jeg forstår perfekt. (perfetto)|Capisco ___.|perfettamente|Perfetta + mente: perfettamente.`,
  },
  {
    id: 'bello-buono', title: 'Bello og buono foran navneordet', sub: 'bel tempo, buon appetito',
    short: 'Foran et navneord ændrer bello og buono form. Bello følger den bestemte artikel, og buono følger un og una i ental.',
    steps: ['Står ordet bagefter eller alene? Så er det den almindelige form: il mare è bello.', 'Bello foran: tænk på artiklen. Il → bel, lo → bello, l’ → bell’, i → bei, gli → begli.', 'Buono foran: tænk på un. Un → buon, uno → buono, una → buona.'],
    table: `#Bello følger artiklen
Artikel|Bello|Eksempel
il|bel|un bel posto
lo|bello|un bello specchio
l’|bell’|un bell’uomo
la|bella|una bella voce
i|bei|dei bei fiori
gli|begli|dei begli occhi
le|belle|delle belle giornate`,
    table2: `#Buono følger un
Artikel|Buono|Eksempel
un|buon|un buon libro
uno|buono|un buono stipendio
una|buona|una buona notizia`,
    examples: `Che bel posto!|Sikke et dejligt sted!
Buon viaggio!|God rejse!
Hai dei begli occhi.|Du har smukke øjne.`,
    more: ['Quello foran et navneord bøjes præcis som bello: quel posto, quei fiori, quegli occhi.', 'Buono i flertal er helt almindeligt: buoni amici, buone notizie.', 'Bello betyder også «dejlig» om oplevelser. Buono er om smag, kvalitet og karakter.', 'Foran vokal i hunkøn kan man skrive buon’: una buon’idea, eller buona idea.'],
    ex: `God appetit!|___ appetito!|buon|Appetito tager un, så buono bliver til buon.
Det er smukt vejr. (bello)|Fa ___ tempo.|bel|Il tempo → bel tempo.
Sikke en smuk by! (bello)|Che ___ città!|bella|La città → bella città.
Hun har smukke øjne. (bello)|Ha dei ___ occhi.|begli|Gli occhi → begli occhi.
Det er en god idé. (buono)|È una ___ idea.|buona / buon'|Una idea → buona idea. Man kan også skrive buon' med apostrof.
Der er smukke bjerge. (bello)|Ci sono dei ___ monti.|bei|I monti → bei monti.
Huset er smukt. (bello)|La casa è ___.|bella|Ordet står bagefter og har den almindelige form, hunkøn ental: bella.
God weekend!|___ fine settimana!|buon|Il fine settimana er hankøn: un fine settimana → buon.
Han er en flot mand. (bello)|È un ___uomo.|bell'|L’uomo → bell'uomo, med apostrof foran vokal.
Isen er god. (buono)|Il gelato è ___.|buono|Ordet står bagefter, så det er den almindelige form: buono.
Sikke nogle smukke blomster! (bello)|Che ___ fiori!|bei|I fiori → bei fiori. Fiore er hankøn på italiensk.`,
  },
  {
    id: 'qualche', title: 'Nogle, hver, alle, al', sub: 'qualche, alcuni, ogni, tutto',
    short: 'Qualche betyder «nogle», men ordet efter står i ental: qualche libro. Alcuni betyder det samme og tager flertal: alcuni libri.',
    steps: ['Qualche og ogni: altid ental bagefter.', 'Alcuni og alcune: altid flertal.', 'Tutto + artikel er «hele» i ental og «alle» i flertal: tutta la città, tutti i giorni.', 'Står ordet alene om personer, hedder det qualcuno (nogen), ognuno (hver) og tutti (alle).'],
    table: `Ord|Dansk|Eksempel
qualche|nogle (ental bagefter)|qualche parola
alcuni, alcune|nogle|alcune parole
ogni|hver|ogni estate
tutto il, tutta la|hele|tutta l’estate
tutti i, tutte le|alle|tutte le estati
qualcuno|nogen|Ha chiamato qualcuno.
qualcosa|noget|Vuoi qualcosa?
nessun(o)|ingen|nessuna risposta`,
    examples: `Resto qualche giorno.|Jeg bliver nogle dage.
Lavora tutto il giorno.|Hun arbejder hele dagen.
Ogni sera telefona.|Hver aften ringer han.`,
    more: ['Tutti alene tager flertal: tutti sono contenti.', 'Qualcosa di + tillægsord: qualcosa di buono. Qualcosa da + grundform: qualcosa da bere.', 'Altro: un altro caffè (en kaffe til), l’altro giorno (forleden).', '«Begge» er tutti e due eller entrambi.'],
    ex: `Jeg bliver her nogle dage. (giorno)|Resto qui qualche ___.|giorno|Efter qualche står ordet altid i ental: qualche giorno.
Nogle venner kommer i aften. (flertal)|___ amici vengono stasera.|alcuni / degli|Amici er flertal, så det må være alcuni. Qualche ville kræve ental.
Hver morgen løber jeg en tur.|___ mattina vado a correre.|ogni|Hver = ogni, og ordet efter står i ental.
Vi har været på stranden hele dagen.|Siamo stati in spiaggia ___ il giorno.|tutto|Hele dagen = tutto il giorno. Artiklen står efter tutto.
Alle butikkerne er lukkede.|___ i negozi sono chiusi.|tutti|Alle + navneord: tutti i. Negozi er hankøn flertal.
Hun har boet her hele livet.|Ha abitato qui ___ la vita.|tutta|Vita er hunkøn ental: tutta la vita.
Er der nogen?|C’è ___?|qualcuno / nessuno|Nogen om en person er qualcuno. Kalder man ud i et tomt rum, siger man også C’è nessuno?
Vil du have noget at drikke?|Vuoi ___ da bere?|qualcosa|Noget = qualcosa. Foran et verbum følger da.
Alle ved det. (alle mennesker)|Lo sanno ___.|tutti|Alle mennesker er bare tutti, uden artikel, og verbet står i flertal.
En kaffe til, tak!|Un ___ caffè, per favore!|altro|«En til» er un altro, ordret «en anden».
Nogle gange spiser vi ude. (volta)|___ volta mangiamo fuori.|qualche|Volta står i ental, så det er qualche volta.`,
  },
  {
    id: 'che-relativo', title: 'Manden, som jeg kender', sub: 'che binder to sætninger sammen',
    short: '«Som» og «der» hedder che. På dansk kan man udelade det («bogen, jeg læser»). Det kan man aldrig på italiensk.',
    steps: ['Find det ord, du fortæller mere om: il libro.', 'Sæt che lige efter: il libro che leggo.', 'Che ændrer sig aldrig, hverken for personer eller ting, én eller flere.', 'Er der en præposition med på dansk («som jeg taler med»), kan che ikke bruges. Det hedder cui og kommer på B1.'],
    table: `Dansk|Italiensk
damen, der synger|la signora che canta
filmen, (som) jeg så|il film che ho visto
det, (som) du siger|quello che dici
alt, (hvad) jeg ved|tutto quello che so
dem, der venter|quelli che aspettano`,
    examples: `La signora che canta è mia zia.|Damen, der synger, er min tante.
Non capisco quello che dici.|Jeg forstår ikke det, du siger.`,
    more: ['Ciò che betyder det samme som quello che, men er mere skriftligt.', 'Chi kan betyde «den, der»: chi dorme non piglia pesci (den, der sover, fanger ingen fisk).', 'Che betyder også «at»: so che hai ragione.', 'Der er normalt ikke komma foran che, når oplysningen er nødvendig.'],
    ex: `Bogen, jeg læser, er god.|Il libro ___ leggo è bello.|che|På dansk kan «som» udelades. På italiensk skal che altid med.
Pigen, der arbejder i baren, er fra Rom.|La ragazza ___ lavora al bar è di Roma.|che|Che bruges også om personer.
Jeg kan ikke lide det, du har gjort.|Non mi piace ___ hai fatto.|quello che / ciò che / quel che|«Det, (som)» er quello che. Che alene er ikke nok.
Byerne, vi har besøgt, er smukke.|Le città ___ abbiamo visitato sono belle.|che|Che er ens i ental og flertal.
Alt, hvad jeg ved, har jeg lært her.|___ so, l’ho imparato qui.|tutto quello che / tutto ciò che / tutto quel che|«Alt, hvad» er tutto quello che.
Dem, der kommer for sent, må vente udenfor.|___ arrivano tardi aspettano fuori.|quelli che|«Dem, der» er quelli che, og verbet står i flertal.
Jeg ved, at du har ret.|So ___ hai ragione.|che|Che betyder også «at», og det kan heller ikke udelades.
Den, der leder, finder.|___ cerca trova.|chi|«Den, der» om folk i almindelighed er chi, med verbet i ental.
Kjolen, Maria har på, er ny.|Il vestito ___ porta Maria è nuovo.|che|Che binder oplysningen til vestito. Subjektet må gerne stå bagefter.`,
  },
  {
    id: 'connettivi', title: 'Bind sætninger sammen', sub: 'perché, quindi, però, mentre, quando',
    short: 'Små bindeord gør korte sætninger til en fortælling. De viser grund, følge, modsætning og tid.',
    steps: ['Grund: perché midt i sætningen, siccome først.', 'Følge: quindi, così eller allora.', 'Modsætning: ma eller però. Anche se er «selv om».', 'Tid: quando (da, når), mentre (mens), prima, poi, dopo, alla fine.'],
    table: `Hvad viser det?|Ord|Dansk
grund|perché, siccome|fordi, eftersom
følge|quindi, così|derfor, så
modsætning|ma, però|men
modsætning|invece|derimod
indrømmelse|anche se|selv om
samtidig|mentre|mens
rækkefølge|prima, poi, infine|først, så, til sidst`,
    examples: `Resto a casa perché piove.|Jeg bliver hjemme, fordi det regner.
È caro, però è buono.|Det er dyrt, men det er godt.
Siccome è tardi, prendo un taxi.|Eftersom det er sent, tager jeg en taxa.`,
    more: ['Perché begynder normalt ikke en sætning, der forklarer noget. Brug siccome.', 'Però kan også stå sidst: è buono, è caro però.', 'Dopo bruges foran et navneord, dopo che foran en sætning.', 'Invece di + grundform er «i stedet for at».'],
    ex: `Jeg bliver hjemme, fordi jeg er syg.|Resto a casa ___ sono malato.|perché|Grunden kommer til sidst: perché.
Eftersom det regner, tager vi bussen.|___ piove, prendiamo l’autobus.|siccome / dato che / visto che|Grunden står først i sætningen: siccome. Perché bruges ikke dér.
Det er dyrt, men det er godt.|È caro, ___ è buono.|ma / però|Modsætning: ma. Però er lidt stærkere.
Jeg var træt, så jeg gik i seng.|Ero stanco, ___ sono andato a letto.|quindi / così / perciò / allora|Følgen af det første: quindi.
Mens jeg laver mad, dækker du bord.|___ io cucino, tu apparecchi.|mentre|To ting på samme tid: mentre.
Da jeg kom, sov de.|___ sono arrivato, dormivano.|quando|Et tidspunkt: quando. Dansk «da» og «når» er begge quando.
Vi går ud, selv om det er koldt.|Usciamo ___ fa freddo.|anche se|«Selv om» er anche se, i to ord.
Min bror elsker havet. Jeg foretrækker derimod bjergene.|Mio fratello ama il mare. Io ___ preferisco la montagna.|invece|«Derimod» er invece.
Først spiser vi, og så går vi ud.|Prima mangiamo e ___ usciamo.|poi / dopo|Rækkefølge: prima … poi.
Til sidst fandt vi hotellet.|___ abbiamo trovato l’albergo.|alla fine / infine / finalmente|«Til sidst» er alla fine. Finalmente har betydningen «endelig».
I stedet for at tage elevatoren går jeg på trappen.|___ di prendere l’ascensore, faccio le scale.|invece|«I stedet for at» er invece di + grundform.`,
  },
])
