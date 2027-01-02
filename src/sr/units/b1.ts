import { parseUnits } from '../dsl'

// Lektionerne på B1: aspekt i brug, kondicional, bevægelsesverber, flertal i alle kasus, ledsætninger og ordforråd til at fortælle og mene noget.

export const UNITS_B1 = parseUnits('B1', `
@ vid-vreme | glagoli | Aspekt i fortællinger
K Når du fortæller, giver det uafsluttede verbum baggrunden (hvad der var i gang), og det afsluttede verbum driver historien frem (hvad der så skete): Čitala sam kad je zazvonio telefon.
S Baggrund, længe, flere gange: uafsluttet.
S Det næste, der sker, én gang: afsluttet.
S To ting på samme tid: begge uafsluttet. En kæde af handlinger: alle afsluttede.
H situation | i gang | det, der skete
R jeg sov, da du kom | spavala sam | došao si
R vi gik tur, og så regnede det | šetali smo | počela je kiša
X Dok je on kuvao, ja sam postavljala sto. | Mens han lavede mad, dækkede jeg bord. (kvinde)
X Ustao je, obukao se i izašao. | Han stod op, tog tøj på og gik ud.
M Tidsord | Dugo (længe), stalno (hele tiden), često (tit) og svaki dan trækker mod uafsluttet. Odjednom (pludselig), najzad (endelig) og za pet minuta (på fem minutter) trækker mod afsluttet.
M Dva sata og za dva sata | Čitala sam knjigu dva sata: «i to timer». Pročitala sam knjigu za dva sata: «på to timer», altså færdig.
P Er det baggrund eller vane, eller er det et skridt videre i historien?
1 Da jeg kom ind, sov alle. (kvinde) | Kad sam ušla, svi su [spavali<spavati eller zaspati=spavati]. | De var i gang med at sove: baggrund.
2 Pludselig faldt alle i søvn. | Odjednom su svi [zaspali<spavati eller zaspati=zaspati]. | Odjednom (pludselig) viser noget nyt, der sker: afsluttet.
3 Jeg skrev opgaven på en time. (mand) | [Napisao<pisati eller napisati=napisati] sam zadatak za sat vremena. | Za sat vremena er «på en time»: den blev færdig.
4 Jeg skrev på opgaven i en time. (mand) | [Pisao<pisati eller napisati=pisati] sam zadatak sat vremena. | Uden za er det «i en time»: han var i gang.
5 Mens vi spiste, ringede telefonen. (blandet gruppe) | Dok smo [jeli<jesti eller pojesti=jesti], zazvonio je telefon. | Efter dok (mens) kommer det, der var i gang.
6 Hver morgen købte han avis. | Svakog jutra je [kupovao<kupovati eller kupiti=kupovati] novine. | En vane i datid: uafsluttet.
7 Den morgen købte han to aviser. | Tog jutra je [kupio<kupovati eller kupiti=kupiti] dvoje novina. | Én bestemt morgen og ét køb: afsluttet.
8 Hun tog nøglen, låste døren og gik. | Uzela je ključ, zaključala vrata i [otišla<odlaziti eller otići=otići]. | En kæde af handlinger: alle er afsluttede.
9 Vi har ledt efter dig hele dagen! (blandet gruppe) | Ceo dan smo te [tražili<tražiti eller potražiti=tražiti]! | Ceo dan er et tidsrum: uafsluttet.
10 Endelig har jeg forstået det! (kvinde) | Najzad sam [shvatila<shvatati eller shvatiti=shvatiti]! | Najzad (endelig) viser, at det skete nu: afsluttet.
11 Han fortalte den samme historie igen og igen. | Stalno je [pričao<pričati eller ispričati=pričati] istu priču. | Stalno (hele tiden) gentager: uafsluttet.

@ faze | glagoli | Begynde, holde op, blive ved
K Efter početi (begynde), prestati (holde op) og nastaviti (fortsætte) står altid et uafsluttet verbum, for noget kan kun begynde, hvis det varer: počeo je da čita.
S Bøj «begynde», «holde op» eller «fortsætte».
S Sæt da.
S Sæt det uafsluttede verbum i nutid, i samme person.
H dansk | serbisk
R begynde at | početi da
R holde op med at | prestati da
R fortsætte med at | nastaviti da
R lige være ved at | samo što nije
X Nastavili smo da pričamo. | Vi fortsatte med at snakke. (blandet gruppe)
X Počinje da pada sneg. | Det begynder at sne.
M Prestani! | «Hold op!» er prestani! til én og prestanite! til flere.
M Med navneord | I stedet for et verbum kan der stå et navneord: početi s poslom (begynde på arbejdet), prekinuti razgovor (afbryde samtalen).
P Det andet verbum er altid det, der varer. Hvem gør det?
1 Hun begyndte at græde. | Počela je da [plače<plakati eller zaplakati=plakati]. | Efter početi står det uafsluttede verbum, og personen er «hun».
2 Holdt du op med at ryge? (til en mand) | Jesi li [prestao<prestati] da pušiš? | Prestati er «holde op»: en mand -o.
3 Fortsæt med at læse. (høfligt) | [Nastavite<nastaviti] da čitate. | Bydeform med -te.
4 De begyndte at bygge huset i maj. (mænd eller blandet) | Počeli su da [grade<graditi eller sagraditi=graditi] kuću u maju. | Efter početi står det uafsluttede verbum: gradim, grade.
5 Det holdt op med at regne. | Prestala je da [pada<padati eller pasti=padati] kiša. | Efter prestati står det uafsluttede verbum: regnen pada.
6 Jeg begynder at forstå dig. | [Počinjem<počinjati] da te razumem. | Nutid af «begynde»: počinjem. Te står lige efter da.
7 Hold op med at larme! (til en ven) | [Prestani<prestati] da praviš buku! | Bydeform af prestati: prestani.
8 Vi begyndte at lære sproget for et år siden. (blandet gruppe) | Počeli smo da [učimo<učiti eller naučiti=učiti] jezik pre godinu dana. | At lære er en proces: uafsluttet efter početi.
9 Han blev ved med at tale. | Nastavio je da [govori<govoriti eller reći=govoriti]. | Nastaviti kræver det uafsluttede verbum.
10 Hvornår begyndte I at arbejde her? | Kad ste [počeli<početi] da radite ovde? | I er flere: -li.

@ kretanje | glagoli | Gå ind, gå ud, komme frem
K Af ići laver serbisk en hel familie med små ord foran: ući (gå ind), izaći (gå ud), otići (gå væk), doći (komme), preći (gå over), proći (gå forbi). Det lille ord fortæller retningen.
S Find retningen: u- ind, iz- ud, od- væk, do- hen til, pre- over, pro- forbi eller igennem.
S Én gang og færdig: ući, izaći, otići …
S Vane eller i gang: ulaziti, izlaziti, odlaziti …
H retning | færdigt | vane, i gang
R hen til | doći | dolaziti
R væk | otići | odlaziti
R ind | ući | ulaziti
R ud | izaći | izlaziti
R over | preći | prelaziti
R forbi, igennem | proći | prolaziti
R op på | popeti se | penjati se
R ned | sići | silaziti
R frem til | stići | stizati
R tilbage | vratiti se | vraćati se
X Popeli smo se na kulu. | Vi gik op i tårnet. (blandet gruppe)
X Siđite na sledećoj stanici. | Stå af ved næste station.
M Præpositionen gentager retningen | Ući u sobu (ind i), izaći iz sobe (ud af), preći preko mosta (over), proći pored crkve (forbi), proći kroz park (igennem).
M Det samme med nositi | Doneti (tage med hertil), odneti (tage med væk), uneti (bære ind), izneti (bære ud), preneti (overføre).
P Hvilken retning går det, og sker det én gang eller som en vane?
1 Han kom ind på værelset uden at banke på. | [Ušao<ući] je u sobu bez kucanja. | U- er «ind»: ušao, ušla.
2 De gik ud af huset klokken otte. (mænd eller blandet) | [Izašli<izaći] su iz kuće u osam. | Iz- er «ud», og præpositionen er også iz.
3 Hun går hjemmefra klokken syv hver dag. | Svaki dan [izlazi<izlaziti eller izaći=izlaziti] iz kuće u sedam. | Hver dag er en vane: izlaziti.
4 Vi gik over broen. (blandet gruppe) | [Prešli<preći] smo preko mosta. | Pre- er «over»: prešao, prešli.
5 Bussen kører forbi skolen. | Autobus [prolazi<prolaziti eller proći=prolaziti] pored škole. | Den plejer at køre der: prolaziti.
6 Hvornår er I kommet frem? | Kad ste [stigli<stići]? | Stići er «nå frem»: stigao, stigli.
7 Hun er lige gået. | Upravo je [otišla<otići]. | Od- er «væk»: otišao, otišla.
8 Kom indenfor, vær så venlig! (høfligt) | [Uđite<ući], izvolite! | Bydeform af ući: uđi, uđite.
9 Tag paraplyen med! (til en ven) | [Ponesi<poneti] kišobran! | Poneti er «tage med, når man går»: ponesi.
10 Tiden går hurtigt. | Vreme brzo [prolazi<prolaziti eller proći=prolaziti]. | Det gælder altid: uafsluttet.
11 Vi kørte igennem skoven. (blandet gruppe) | [Prošli<proći] smo kroz šumu. | Pro- er «igennem»: prošao, prošli.

@ kondicional | glagoli | Kondicional: jeg ville
K «Jeg ville» er bih + formen på -o, -la, -li: radio bih, radila bih. De små ord er bih, bi, bi, bismo, biste, bi, og de står på anden plads.
S Lav formen på -o, -la eller -li, som i datid.
S Sæt bih, bi, bi, bismo, biste eller bi på anden plads.
S Nej: ne foran det lille ord: ne bih radila.
H person | mand | kvinde
R jeg | pevao bih | pevala bih
R du | pevao bi | pevala bi
R han, hun | pevao bi | pevala bi
R vi | pevali bismo | pevale bismo
R I, De | pevali biste | pevale biste
R de | pevali bi | pevale bi
X Ja bih pevala, ali ne znam reči. | Jeg ville synge, men jeg kender ikke ordene. (kvinde)
X Da li biste otvorili prozor? | Ville De åbne vinduet?
M Høfligt | Hteo bih, htela bih og želeo bih, želela bih er «jeg vil gerne» på en pæn måde. Voleo bih, volela bih er «jeg ville gerne, jeg ville ønske».
M Kad bi | «Hvis» om noget, der kun er en tanke, er kad bi: Kad bih imala vremena, čitala bih više.
P Det lille ord skifter med personen og står på anden plads. Den anden form er den fra datid.
1 Jeg ville gerne bestille. (mand) | Hteo [bih] da naručim. | Det lille ord for «jeg» er bih.
2 Hvad ville du gøre? (til en kvinde) | Šta [bi] ti uradila? | Det lille ord for «du» er bi.
3 Vi ville gerne komme. (blandet gruppe) | Rado [bismo] došli. | Det lille ord for «vi» er bismo.
4 Ville De hjælpe mig? | Da li [biste] mi pomogli? | Det lille ord for De er biste. Det kommer før mi.
5 Hun ville bo ved havet. | Ona bi [živela<živeti] na moru. | En kvinde: -la, som i datid.
6 Jeg ville ikke sige det. (kvinde) | Ne bih to [rekla<reći]. | En kvinde: rekla.
7 De ville arbejde mindre. (mænd eller blandet) | Oni [bi] manje radili. | Det lille ord for «de» er bi.
8 Hvis jeg havde penge, ville jeg rejse. (mand) | Kad bih imao novca, [putovao<putovati] bih. | Efter kad bih kommer også kondicional i hovedsætningen.
9 Jeg ville ønske, at du var her. (kvinde) | [Volela<voleti] bih da si ovde. | Voleti i kondicional er «ville ønske».
10 Kunne I tale lidt lavere? | Da li biste [mogli<moći] malo tiše da govorite? | En høflig bøn: biste + mogli.
11 Hvor ville du helst bo? (til en mand) | Gde bi najradije [živeo<živeti]? | En mand: -eo.

@ se-pasiv | glagoli | Her tales dansk: se som «man»
K Med se + han-formen kan du sige «man»: Ovde se govori danski. Det, der tales, sælges eller laves, er subjekt, så verbet følger det: prodaje se stan, prodaju se stanovi.
S Find det, der bliver gjort noget ved.
S Er det ental, så brug han-formen. Er det flertal, så de-formen.
S Sæt se på anden plads.
H dansk | serbisk
R det siges | kaže se
R man ser havet | vidi se more
R man må ikke | ne sme se
R det ved man ikke | ne zna se
X Ovde se ne puši. | Her ryger man ikke.
X Kako se pravi ajvar? | Hvordan laver man ajvar?
M Čovek | Man kan også bruge čovek, «et menneske»: Čovek nikad ne zna. «Man ved aldrig.»
M I datid | Prodavao se stan. Govorilo se o tome: «man talte om det», med -lo, når der ikke er noget subjekt.
P Find det, der bliver gjort noget ved: er det ental eller flertal? Se står på anden plads.
1 Her taler man serbisk. | Ovde se [govori<govoriti] srpski. | Srpski er ental: govori.
2 Hus til salg. | [Prodaje<prodavati] se kuća. | Huset er subjekt i ental: prodaje.
3 Billetter sælges i kiosken. | Karte se [prodaju<prodavati] na kiosku. | Billetterne er flertal: prodaju.
4 Hvordan skriver man dit navn? | Kako se [piše<pisati] tvoje ime? | Navnet er ental: piše.
5 Det siges, at han er rig. | [Kaže|Priča<kazati] se da je bogat. | «Det siges» er kaže se.
6 Herfra ser man hele byen. | Odavde se [vidi<videti] ceo grad. | Byen er subjekt i ental: vidi.
7 Museerne lukker klokken fem. | Muzeji se [zatvaraju<zatvarati] u pet. | Museerne er flertal: -ju.
8 Det gør man ikke! | To se ne [radi<raditi]! | To er ental: radi. En fast vending.
9 I Danmark spiser man tidligt. | U Danskoj se rano [jede<jesti]. | Uden subjekt står verbet i han-formen.
10 Man talte meget om det. | O tome se mnogo [pričalo|govorilo<pričati]. | Datid uden subjekt ender på -lo.
11 De to ord udtales ens. | Te dve reči se isto [izgovaraju<izgovarati]. | To ord er flertal: -ju.

@ sebe-svoj | recenice | Sig selv og sin egen
K Svoj er «sin, min, din …», når ejeren er sætningens subjekt: Volim svoj posao. Sebe er «mig selv, dig selv, sig selv» for alle personer.
S Ejer subjektet tingen? Brug svoj.
S Ejer en anden den? Brug njegov, njen, tvoj …
S Sebe: akkusativ og genitiv sebe, dativ og lokativ sebi, instrumentalis sobom.
H kasus | sebe
R genitiv, akkusativ | sebe
R dativ, lokativ | sebi
R instrumentalis | sobom
X Marko vozi svoj auto. | Marko kører sin egen bil.
X Marko vozi njegov auto. | Marko kører hans (en anden mands) bil.
X Nosi kišobran sa sobom. | Han har en paraply med.
M Ikke om subjektet selv | Svoj kan ikke være en del af subjektet: Moja sestra dolazi, aldrig svoja.
M Jedan drugog | «Hinanden» er se eller jedan drugog: Vole se, pomažu jedan drugom.
P Ejer sætningens subjekt tingen selv?
1 Hun elsker sit arbejde. | Ona voli [svoj<svoj] posao. | Arbejdet er hendes eget. Posao er hankøn og en ting.
2 Hun elsker hans stemme. | Ona voli [njegov] glas. | Stemmen er en andens: njegov.
3 Tag jeres ting! | Uzmite [svoje<svoj] stvari! | I er subjekt og ejer tingene. Stvari er hunkøn flertal: svoje.
4 Min bror arbejder i Niš. | [Moj] brat radi u Nišu. | Broren er subjekt, så svoj kan ikke bruges.
5 Han taler kun om sig selv. | Priča samo o [sebi<sebe]. | Efter o står lokativ: sebi.
6 Jeg købte den til mig selv. (kvinde, om tasken) | Kupila sam je za [sebe]. | Efter za står akkusativ: sebe, for alle personer.
7 Har du penge med? (ordret «med dig») | Imaš li novca sa [sobom<sebe]? | «Have med sig» er imati sa sobom.
8 De bor i deres egen lejlighed. | Žive u [svom|svojem<svoj] stanu. | Lejligheden er deres egen. Lokativ i hankøn: svom.
9 Jeg vil gerne tale med din chef. | Želim da razgovaram s [tvojim<tvoj] šefom. | Chefen er din, ikke min: tvojim i instrumentalis.
10 Pas på dig selv! (til en ven) | Čuvaj [se]! | «Dig selv» som et lille ord er se.
11 Hun købte sin datter en cykel. | Kupila je [svojoj<svoj] ćerki bicikl. | Datteren er hendes egen. Dativ i hunkøn: svojoj.

@ mnozina-padezi | padezi | Flertal med -ima og -ama
K I flertal er dativ, lokativ og instrumentalis helt ens. Hankøn og intetkøn får -ima, hunkøn på -a får -ama. Tillægsord får -im.
S Find kønnet.
S Hankøn og intetkøn: gradovima, selima. Hunkøn: ženama.
S Tillægsord og pronominer: dobrim, mojim, ovim, tim.
H køn | flertal | med, om, til
R hankøn | drugovi | drugovima
R intetkøn | jezera | jezerima
R hunkøn | sestre | sestrama
R hunkøn på konsonant | stvari | stvarima
X Putujem sa starim drugovima. | Jeg rejser med gamle venner.
X Pričamo o važnim stvarima. | Vi taler om vigtige ting.
M Særlige | Ljudi, ljudima. Deca og braća bøjes som ental: sa decom, s braćom. Ruke og noge kan også have rukama, nogama.
M Oči, uši | Očima, ušima: gledam svojim očima.
P Flertal i dativ, lokativ og instrumentalis er ens: -ima eller -ama.
1 Jeg taler med naboerne. | Razgovaram sa [komšijama<komšija]. | Komšija bøjes som hunkøn: -ama.
2 Byen er kendt for sine parker. | Grad je poznat po [parkovima<park]. | «Kendt for» er poznat po + lokativ: parkovi bliver til parkovima.
3 Hun giver børnene frugt. | Daje [deci<deca] voće. | Deca bøjes som ental i hunkøn: dativ -i.
4 Han skriver til sine forældre. | Piše svojim [roditeljima<roditelj]. | Dativ flertal i hankøn: -ima.
5 De taler om penge og politiske problemer. | Pričaju o novcu i političkim [problemima<problem]. | Lokativ flertal i hankøn: -ima.
6 I bjergene er luften ren. | Na [planinama<planina] je vazduh čist. | Lokativ flertal i hunkøn: -ama.
7 Jeg så det med mine egne øjne. (kvinde) | Videla sam to svojim [očima<oči]. | Instrumentalis af oči er očima.
8 Hun hjælper ældre mennesker. | Pomaže [starijim<stariji] ljudima. | Tillægsord i dativ flertal: -im.
9 Suppe med grøntsager og svampe | Supa s povrćem i [pečurkama<pečurka] | Instrumentalis flertal i hunkøn: -ama.
10 På væggene hænger der billeder. | Na [zidovima<zid] vise slike. | Zid, zidovi og i lokativ flertal zidovima.
11 Tak til alle mine venner! | Hvala svim [mojim<moj] prijateljima! | Hvala har dativ: -im.

@ genitiv-vreme | padezi | Genitiv om tid, mængde og egenskab
K Genitiv kan stå uden præposition. Om tid: prošle godine (sidste år), svakog dana (hver dag). Om mængde: čaša vode. Om egenskab: čovek dobrog srca.
S Tidsord med tillægsord: begge i genitiv.
S Indholdet efter en mængde eller beholder: genitiv.
S Datoer: petog maja.
H udtryk | betydning
R ove nedelje | i denne uge
R sledećeg meseca | næste måned
R jednog dana | en dag
R parče hleba | et stykke brød
R prvog januara | den første januar
X Sledeće godine idemo u Grčku. | Næste år tager vi til Grækenland.
X Popila sam flašu vode. | Jeg drak en flaske vand. (kvinde)
M Osobe plave kose | Egenskaber kræver altid et tillægsord: devojka plave kose, «en pige med lyst hår». Man kan også sige sa plavom kosom.
M Nema i ima | Nema og nije bilo har altid genitiv. Ima har genitiv, når man mener «noget af»: ima hleba.
P Tid med et tillægsord, mængde eller egenskab: begge ord står i genitiv.
1 Sidste år var vi i Grækenland. (blandet gruppe) | [Prošle<prošli] godine smo bili u Grčkoj. | Godina er hunkøn: prošle godine.
2 Jeg ses med ham hver dag. | Viđam ga [svakog<svaki] dana. | Dan er hankøn: svakog dana.
3 Hun er født den tredje maj. | Rođena je trećeg [maja<maj]. | Datoen står i genitiv: begge ord.
4 Vil du have et glas vin? | Hoćeš li čašu [vina<vino]? | Indholdet står i genitiv: -a.
5 En mand med godt hjerte | Čovek dobrog [srca<srce] | En egenskab i genitiv: srce bliver til srca.
6 Næste uge har jeg ferie. | [Sledeće<sledeći] nedelje imam odmor. | Nedelja er hunkøn: sledeće nedelje.
7 En aften ringede telefonen. | Jedne [večeri<veče] je zazvonio telefon. | Veče bliver i genitiv til večeri.
8 Et halvt kilo ost, tak. | Pola kilograma [sira<sir], molim. | Mængden først og det, man køber, i genitiv.
9 Der var ikke nok plads. | Nije bilo dovoljno [mesta<mesto]. | Både nije bilo og dovoljno har genitiv.
10 Den aften regnede det. | [Te<taj] večeri je padala kiša. | Veče er her hunkøn: te večeri.
11 Giv mig lidt salt. (til en ven) | Daj mi malo [soli<so]. | Malo har genitiv: so bliver til soli.

@ predlozi-2 | padezi | Flere præpositioner: mod, blandt, i stedet for
K Hver præposition vælger sin kasus. Her er de næste, du får brug for: protiv, zbog, umesto, oko, između, tokom og ispod har genitiv. Prema har dativ. Uz og niz har akkusativ.
S Lær præpositionen sammen med kasus.
S Under, over, foran og bag om et sted: ispod, iznad, ispred og iza + genitiv.
S Mellem to: između + genitiv.
H præposition | betydning | kasus
R zbog | på grund af | genitiv
R umesto | i stedet for | genitiv
R tokom | i løbet af | genitiv
R oko | rundt om, cirka | genitiv
R uz | op ad, sammen med | akkusativ
R niz | ned ad | akkusativ
R nad | over | instrumentalis
X Zbog kiše smo ostali kod kuće. | På grund af regnen blev vi hjemme. (blandet gruppe)
X Trčala je uz stepenice. | Hun løb op ad trappen.
M Zbog eller zahvaljujući | Zbog er neutralt eller negativt, zahvaljujući (takket være) er positivt og har dativ: zahvaljujući tebi.
M Među og između | Među er «blandt» med instrumentalis: među prijateljima. Između er «imellem»: između banke i pošte.
P Hvilken kasus vælger præpositionen? De fleste her har genitiv.
1 På grund af trafikken kom vi for sent. (blandet gruppe) | Zakasnili smo zbog [gužve<gužva]. | Zbog har genitiv: -e.
2 Te i stedet for kaffe | Čaj umesto [kafe<kafa] | Umesto har genitiv: -e.
3 Banken ligger mellem parken og skolen. | Banka je između [parka<park] i škole. | Između har genitiv i begge led: -a og -e.
4 I løbet af sommeren arbejder jeg mindre. | Tokom [leta<leto] radim manje. | Tokom har genitiv: -a.
5 De sad rundt om bordet. (mænd eller blandet) | Sedeli su oko [stola<sto]. | Oko har genitiv. Stammen er stol-.
6 Er du for eller imod planen? | Da li si za ili protiv [plana<plan]? | Protiv har genitiv: -a.
7 Takket være dig lærte jeg det. (kvinde) | Zahvaljujući [tebi<ti], naučila sam. | Zahvaljujući har dativ: tebi.
8 Han er populær blandt eleverne. | Popularan je među [učenicima<učenik]. | Među har instrumentalis: k bliver til c foran -ima.
9 Under vinduet står der en bænk. | Ispod [prozora<prozor] je klupa. | Ispod har genitiv: -a.
10 De gik ned ad gaden. (mænd eller blandet) | Išli su niz [ulicu<ulica]. | Niz har akkusativ: -u.
11 Flyet er over skyerne. | Avion je iznad [oblaka<oblak]. | Iznad har genitiv, her flertal: -a.

@ rekcija | recenice | Verber med præposition
K Nogle verber vælger en anden præposition end på dansk, eller slet ingen. Lær verbet, præpositionen og kasus som én klump: čekati nekoga, misliti na nekoga, zavisiti od nečega.
S Uden præposition: čekati, slušati, tražiti, gledati + akkusativ.
S Med na + akkusativ: misliti na, čekati na, navići se na, odgovoriti na.
S Med genitiv: bojati se, sećati se, od: zavisiti od.
H verbum | dansk | kasus
R misliti na | tænke på | akkusativ
R zavisiti od | afhænge af | genitiv
R brinuti o | sørge for | lokativ
R brinuti se za | bekymre sig om | akkusativ
R interesovati se za | interessere sig for | akkusativ
R smejati se | le ad | dativ
R baviti se | beskæftige sig med | instrumentalis
X Interesujem se za istoriju. | Jeg interesserer mig for historie.
X Bavi se sportom. | Han dyrker sport.
M Dativ uden præposition | Radovati se (glæde sig til), diviti se (beundre), čuditi se (undre sig over) og smejati se (le ad) har dativ: Radujem se letu.
M Uafhængigt af dansk | Zahvaliti (takke) har dativ, pozvati (invitere) akkusativ, og prisustvovati (deltage i) dativ: prisustvovati sastanku.
P Lær verbet sammen med præposition og kasus. Hvad følger efter netop det verbum?
1 Jeg tænker på dig. | Mislim [na] tebe. | Misliti na + akkusativ.
2 Det afhænger af vejret. | To zavisi [od] vremena. | Zavisiti od + genitiv.
3 Jeg glæder mig til sommeren. | Radujem se [letu<leto]. | Radovati se har dativ uden præposition.
4 Er du bange for mørket? | Da li se bojiš [mraka<mrak]? | Bojati se har genitiv uden præposition.
5 Hvad interesserer du dig for? | [Za] šta se interesuješ? | Interesovati se za + akkusativ.
6 Han svarede ikke på mit spørgsmål. | Nije odgovorio [na] moje pitanje. | Odgovoriti na + akkusativ.
7 Hun dyrker yoga. | Bavi se [jogom<joga]. | Baviti se har instrumentalis uden præposition.
8 Jeg har vænnet mig til larmen. (kvinde) | Navikla sam se [na] buku. | Navići se na + akkusativ.
9 Husker du den dag? | Sećaš li se tog [dana<dan]? | Sećati se har genitiv.
10 Lad være med at le ad mig! (til en ven) | Nemoj da [mi] se smeješ! | Smejati se har dativ: mi, som står før se.
11 Han passer på sin bror. | On brine [o] bratu. | Brinuti o + lokativ: sørge for, passe på.
12 Jeg venter på svar. | Čekam [odgovor<odgovor]. | Čekati har akkusativ uden præposition.

@ prilozi | recenice | Hvordan, hvor, hvornår: biord
K Biord fortæller, hvordan, hvor eller hvornår noget sker. De fleste er tillægsordet i intetkøn: brz (hurtig), brzo (hurtigt). Sprog og «på … måde» ender på -ski: govorim danski.
S Hvordan: tillægsordet på -o eller -e: lepo, tiho, vruće.
S Hvor og hvorhen: ovde og ovamo, tamo, gore og dole.
S Mere og mest: brzo, brže, najbrže.
H spørgsmål | her | der | overalt, ingen steder
R gde, hvor | ovde | tamo | svuda, nigde
R kuda, hvorhen | ovamo | onamo, tamo | svuda, nikuda
R odakle, hvorfra | odavde | odande | odasvud, niotkuda
L Retning og sted
R op, oppe | gore
R ned, nede | dole
R inde | unutra
R ude | napolju
R foran, fremad | napred
R tilbage | nazad
L Tid
R allerede | već
R endnu | još
R lige nu, straks | odmah
R for nylig | nedavno
R for længst | odavno
R snart | uskoro
R nogensinde | ikad
L Grad
R meget | veoma, jako
R for meget | previše
R ret | prilično
R næsten | skoro
R slet ikke | uopšte ne
X Ona odlično govori srpski. | Hun taler fremragende serbisk.
X Dođi ovamo! | Kom herhen!
M Ovde eller ovamo? | Ovde er «her», hvor man er. Ovamo er «herhen». I daglig tale siger mange ovde om begge dele.
M Skoro | Skoro er både «næsten» og «for nylig, snart». Sammenhængen viser det.
P Er det «hvordan», så tænk på tillægsordets form i intetkøn. Er det et sted, så se, om man er der eller er på vej.
1 Han kører hurtigt. | On vozi [brzo]. | Brz er «hurtig», og brzo er «hurtigt». | Tillægsordet er brz.
2 Tal lavere! | Govori [tiše<tiho]! | Tiho, tiše: «stille, mere stille».
3 Hun synger smukt. | Ona [lepo] peva. | Lep er «smuk», og lepo er «smukt». | Tillægsordet er lep.
4 Vent udenfor! | Sačekaj [napolju]! | Napolju er «udenfor». | Ordet kommer af polje, «mark».
5 Jeg kommer straks. | Dolazim [odmah]. | Odmah er «med det samme». | Det begynder med o og ender på h.
6 Jeg mødte ham for nylig. (kvinde) | [Nedavno|Skoro] sam ga srela. | Nedavno er ordret «ikke længe siden». | Det er lavet af ne og davno, «for længe siden».
7 Det er næsten færdigt. | [Skoro|Gotovo] je gotovo. | Skoro er «næsten». Gotovo er både «færdigt» og «næsten». | Det begynder med s.
8 Det er for meget. | To je [previše|mnogo|suviše]. | Previše er «for meget». Više er «mere». | Det er lavet af pre- og više.
9 Løb hurtigere! | Trči [brže<brzo]! | Brzo, brže: z bliver til ž.
10 Elevatoren kører op. | Lift ide [gore]. | Gore er «op» og «oppe». | Et ord på fire bogstaver. Det ligner ordet for «bjerg».

@ koji | recenice | Koji: den, der
K «Der» og «som» hedder koji. Ordet retter sig efter det, det peger tilbage på (køn og tal), men kasus kommer af dets rolle i ledsætningen: čovek koji radi, čovek kojeg znam.
S Find ordet, som koji peger på: køn og tal.
S Hvilken rolle har det i ledsætningen: subjekt, objekt, efter præposition?
S Præpositionen står før koji: grad u kojem živim.
S Der er altid komma, når oplysningen er ekstra.
H rolle | hankøn | hunkøn | flertal
R den, der | koji | koja | koji, koje
R akkusativ | koji, kojeg | koju | koje
R genitiv | kojeg | koje | kojih
R dativ, lokativ | kojem | kojoj | kojima
R instrumentalis | kojim | kojom | kojima
X To je žena koja prodaje cveće. | Det er kvinden, der sælger blomster.
X Ulica u kojoj živim je mirna. | Gaden, som jeg bor i, er rolig.
M Kog eller kojeg | Kog og kom er korte former af kojeg og kojem. Begge dele er rigtige.
M Kan ikke udelades | På dansk kan man sige «bogen, jeg læser». På serbisk skal koji altid med: knjiga koju čitam.
P Hvem peger ordet på, og hvilken rolle har det i ledsætningen?
1 Manden, der bor her, er læge. | Čovek [koji] živi ovde je lekar. | Hankøn og subjekt i ledsætningen: koji.
2 Bogen, som jeg læser, er god. | Knjiga [koju<koji] čitam je dobra. | Hunkøn og det, jeg læser: akkusativ koju.
3 Det er pigen, jeg talte om. (mand) | To je devojka o [kojoj<koji] sam pričao. | Hunkøn og efter o: lokativ kojoj.
4 Byen, som jeg kommer fra, er lille. | Grad iz [kojeg|kog<koji] dolazim je mali. | Hankøn og efter iz: genitiv kojeg.
5 Kender du nogen, der kan hjælpe? | Znaš li nekoga [ko|koji] može da pomogne? | Efter nekoga bruger man ko, og koji er også muligt.
6 Vennen, som jeg rejser med, taler tysk. | Prijatelj sa [kojim<koji] putujem govori nemački. | Hankøn og efter sa: instrumentalis kojim.
7 Det er børn, der elsker at læse. | To su deca [koja<koji] vole da čitaju. | Deca har koja, men verbet i flertal.
8 Filmen, vi så, var lang. (blandet gruppe) | Film [koji] smo gledali bio je dug. | Film er en ting i hankøn: akkusativ ser ud som grundformen.
9 Alt, hvad jeg har, er dit. | Sve [što] imam je tvoje. | Efter sve bruger man što.
10 Huset, hvor de boede, findes ikke mere. (mænd eller blandet) | Kuća u [kojoj<koji] su živeli više ne postoji. | Hunkøn og efter u om et sted: kojoj.
11 Menneskerne, vi arbejder med, er venlige. | Ljudi sa [kojima<koji] radimo su ljubazni. | Flertal og efter sa: kojima.

@ ako-kad-da | recenice | Hvis: virkeligt eller kun en tanke
K Der er tre slags «hvis». Ako om det, der godt kan ske. Kad bi om en tanke. Da om det, der ikke er sandt: Da imam novca, kupio bih kuću.
S Muligt: ako + nutid (eller futur), og hovedsætningen i nutid, futur eller bydeform.
S Kun en tanke: kad bih, kad bi … og kondicional i hovedsætningen.
S Ikke sandt: da + nutid eller datid og kondicional i hovedsætningen.
H slags | eksempel
R muligt | Ako dođeš, biće lepo.
R tanke | Kad bi došao, bilo bi lepo.
R ikke sandt | Da si došao, bilo bi lepo.
X Ako budeš gladan, jedi. | Hvis du bliver sulten, så spis. (til en mand)
X Da sam znala, ostala bih. | Hvis jeg havde vidst det, var jeg blevet. (kvinde)
M U slučaju da | «I tilfælde af at» er u slučaju da: U slučaju da zakasnim, počnite bez mene.
M Osim ako | «Medmindre» er osim ako ne: Dolazim, osim ako ne pada kiša.
P Kan det ske, er det kun en tanke, eller er det ikke sandt?
M Budem, budeš, bude | Efter ako hører du også budem, budeš, bude: Ako budeš gladan. Det er en fremtid, der får sin egen lektion på B2. Du kan altid bruge nutid i stedet: Ako si gladan.
1 Hvis det regner i morgen, bliver vi hjemme. | [Ako] sutra bude padala kiša, ostaćemo kod kuće. | Det kan godt ske: ako.
2 Hvis jeg var dig, ville jeg sige det. (mand) | [Da] sam na tvom mestu, rekao bih. | Det er ikke sandt: da.
3 Hvis vi havde tid, ville vi lære at danse. (blandet gruppe) | Kad [bismo] imali vremena, učili bismo da plešemo. | En tanke: kad + bismo.
4 Hvis du havde ringet, var jeg kommet. (til en mand, mand taler) | Da si zvao, [došao<doći] bih. | Det skete ikke: da og kondicional.
5 Hvis du ser Ana, så hils hende. | Ako [vidiš<videti] Anu, pozdravi je. | Ako om noget muligt tager nutid.
6 Hvad ville du gøre, hvis du vandt i lotto? (til en kvinde) | Šta bi uradila [kad|ako] bi dobila na lutriji? | En tanke: kad bi. Ako bi høres også.
7 Hvis ikke du skynder dig, kommer vi for sent. | Ako ne [požuriš<požuriti], zakasnićemo. | Ako tager nutid af det afsluttede verbum.
8 Hvis jeg kunne, ville jeg hjælpe dig. (kvinde) | Kad [bih] mogla, pomogla bih ti. | Det lille ord for «jeg» er bih.
9 Uanset om det regner, går vi tur. | [Bez] obzira da li pada kiša, idemo u šetnju. | «Uanset» er bez obzira: ordret «uden hensyn».
10 Hvis bare jeg havde vidst det! (mand) | Da sam samo [znao<znati]! | Det er ikke sandt: da + datid.

@ veze-vreme | recenice | Før, efter, indtil: sætninger om tid
K Foran en hel sætning får tidsordene et lille tillæg: pre nego što (før), pošto eller nakon što (efter at), dok ne (indtil), od kad (siden), čim (så snart).
S Før noget sker: pre nego što + afsluttet nutid.
S Efter at: pošto eller nakon što + datid.
S Indtil: dok + ne + afsluttet verbum.
S Mens: dok + uafsluttet verbum.
H serbisk | dansk
R pre nego što | før
R pošto, nakon što | efter at, da
R dok ne | indtil
R otkad, od kad | siden
R čim | så snart
R svaki put kad | hver gang
X Operi ruke pre nego što sedneš za sto. | Vask hænder, før du sætter dig til bords.
X Ostajem dok ne završim. | Jeg bliver, indtil jeg er færdig.
M Ne i dok ne | Ne efter dok er ikke en rigtig nægtelse. Čekaj dok ne dođem er «vent, indtil jeg kommer».
M Pošto er to ting | Pošto kan også betyde «eftersom»: Pošto pada kiša, idemo taksijem. Og på markedet er det «hvad koster det?».
P Kommer det før, efter, på samme tid eller indtil?
1 Ring, før du kommer. | Zovi [pre] nego što dođeš. | «Før» foran en sætning er pre nego što.
2 Vent, indtil jeg kommer tilbage. | Čekaj dok se [ne] vratim. | «Indtil» er dok … ne.
3 Så snart vi kom, begyndte det at regne. (blandet gruppe) | [Čim] smo stigli, počela je kiša. | «Så snart» er čim.
4 Siden hun flyttede, har vi ikke set hende. (blandet gruppe) | [Otkad|Otkako|Otkada] se preselila, nismo je videli. | «Siden» foran en sætning er otkad.
5 Efter at han havde spist, gik han i seng. | [Pošto|Nakon što|Kad] je večerao, otišao je u krevet. | «Efter at» er pošto eller nakon što.
6 Mens I sov, lavede jeg mad. (kvinde) | [Dok] ste spavali, kuvala sam. | To ting på samme tid: dok.
7 Hver gang jeg ser ham, ler jeg. | [Svaki<svaki] put kad ga vidim, smejem se. | Put er hankøn: svaki put.
8 Før hun gik, slukkede hun lyset. | Pre nego [što] je otišla, ugasila je svetlo. | Pre nego skal følges af što.
9 Det er fem år siden, vi sås. (blandet gruppe) | Prošlo je pet godina [otkad|otkako|od kad] smo se videli. | «Siden» foran en sætning er otkad.
10 Kan du vente, til jeg er færdig? | Možeš li da čekaš dok ne [završim<završiti]? | Dok ne kræver det afsluttede verbum.

@ neupravna-pitanja | recenice | Han sagde, at … Jeg ved ikke, om …
K Når du fortæller, hvad andre har sagt, beholder serbisk den tid, de selv brugte: Rekao je: «Umoran sam» bliver til Rekao je da je umoran, også hvor dansk siger «var».
S Oplysning: da.
S Ja- eller nej-spørgsmål: da li.
S Spørgsmål med spørgeord: behold spørgeordet: gde, kad, zašto.
S Ordre: da + nutid: Rekla mi je da čekam.
H det, der blev sagt | fortalt videre
R «Radim.» | Kaže da radi.
R «Radiš li?» | Pita da li radim.
R «Gde radiš?» | Pita gde radim.
R «Radi!» | Kaže mi da radim.
X Pitala je gde stanujem. | Hun spurgte, hvor jeg bor.
X Zamolio nas je da budemo tihi. | Han bad os om at være stille.
M Samme tid | Rekla je da je umorna: dansk siger «at hun var træt», men serbisk siger «at hun er træt», fordi det var hendes ord.
M Nisam siguran | Nisam siguran da li … er «jeg er ikke sikker på, om …», og ne znam da li … er «jeg ved ikke, om …».
P Er det en oplysning, et ja- eller nej-spørgsmål eller et spørgsmål med spørgeord?
1 Han sagde, at han er syg. | Rekao je [da] je bolestan. | En oplysning: da.
2 Hun spurgte, om jeg har tid. | Pitala je [da li] imam vremena. | Et ja- eller nej-spørgsmål: da li.
3 Jeg ved ikke, hvor de bor. | Ne znam [gde] žive. | Spørgeordet om et sted beholdes.
4 Han sagde, at han var træt. (i samme øjeblik) | Rekao je da [je] umoran. | Serbisk beholder den tid, han selv brugte: «er».
5 Hun bad mig om at vente. | Zamolila me je da [čekam|sačekam<čekati]. | En bøn bliver til da + nutid, og det er mig, der skal gøre det.
6 Spørg ham, hvornår han kommer. | Pitaj ga [kad|kada] dolazi. | Spørgeordet om tid beholdes.
7 De lovede, at de vil komme. (mænd eller blandet) | Obećali su da [će] doći. | De sagde «vi vil komme»: futur beholdes, og će står lige efter da.
8 Jeg er ikke sikker på, om det er sandt. (kvinde) | Nisam sigurna [da li] je to istina. | «Om» er da li.
9 Ingen ved, hvem der gjorde det. | Niko ne zna [ko] je to uradio. | Spørgeordet om en person beholdes.
10 Lægen sagde, at jeg skal hvile mig. | Lekar je rekao da se [odmaram<odmarati se]. | En ordre bliver til da + nutid.

@ iako-zato | recenice | Selv om, derfor, for at
K Med små bindeord kan du vise, hvordan dine tanker hænger sammen: iako (selv om), ipak (alligevel), zato (derfor), tako da (så), da bi (for at).
S Modsætning: iako i den ene sætning, ipak i den anden.
S Grund: jer, zato što, pošto.
S Følge: zato, pa, tako da.
S Formål: da bi + formen på -o, -la, -li, eller da + nutid.
H bindeord | viser
R iako, mada | modsætning
R ipak, međutim | modsætning i ny sætning
R jer, zato što | grund
R zato, tako da | følge
R da bi | formål
X Bio je umoran, ali je ipak došao. | Han var træt, men kom alligevel.
X Učim srpski da bih razgovarala s porodicom. | Jeg lærer serbisk for at tale med familien. (kvinde)
M Da eller da bi | Došla sam da ti pomognem og Došla sam da bih ti pomogla betyder det samme. Da bi er tydeligere om et formål.
M Međutim | Međutim er «imidlertid» og har komma efter sig. Det bruges mest i skrift.
P Er det en modsætning, en grund, en følge eller et formål?
1 Selv om han var træt, arbejdede han videre. | [Iako|Mada] je bio umoran, nastavio je da radi. | En modsætning i samme sætning: iako.
2 Det er dyrt. Alligevel køber jeg det. | Skupo je. [Ipak] ću ga kupiti. | En modsætning i en ny sætning: ipak.
3 Jeg var syg, derfor kom jeg ikke. (kvinde) | Bila sam bolesna, [zato|pa] nisam došla. | En følge: zato.
4 Han taler langsomt, så alle forstår ham. | Govori polako, [tako] da ga svi razumeju. | En følge: tako da.
5 Jeg skriver det ned for ikke at glemme det. (mand) | Zapisujem da ne [bih] zaboravio. | Et formål: da … bih. Ne står lige før.
6 Hun løb for at nå bussen. | Trčala je da [bi] stigla na autobus. | Et formål: da bi.
7 Eftersom du allerede er her, så hjælp mig. (til en mand) | [Pošto|Kad] si već ovde, pomozi mi. | En kendt grund først i sætningen: pošto.
8 Han er rig, men ikke lykkelig. | Bogat je, [ali] nije srećan. | En enkel modsætning: ali.
9 Enten ringer du, eller også skriver du. | [Ili] zovi ili piši. | «Enten … eller» er ili … ili.
10 Hverken kaffe eller te, tak. | [Ni] kafu ni čaj, hvala. | «Hverken … eller» er ni … ni.
11 Både far og mor er læger. | [I] otac i majka su lekari. | «Både … og» er i … i.

@ zbirni-brojevi | recenice | Os to, de tre: tal om mennesker
K Om mennesker har serbisk særlige tal. Dvoje, troje, četvoro bruges om en blandet gruppe og om børn, og dvojica, trojica om mænd. «Vi er fire» er nas je četvoro.
S Kun mænd: dvojica, trojica, četvorica, petorica.
S Blandet eller børn: dvoje, troje, četvoro, petoro.
S Kun kvinder: almindelige tal: dve, tri.
S «Vi er …»: nas je, «I er …»: vas je, «de er …»: njih je.
H antal | mænd | blandet, børn
R 2 | dvojica | dvoje
R 3 | trojica | troje
R 4 | četvorica | četvoro
R 5 | petorica | petoro
X Imaju petoro unučadi. | De har fem børnebørn.
X Četvorica mladića sviraju. | Fire unge mænd spiller.
M Genitiv flertal efter | Trojica prijatelja, dvoje dece, petoro ljudi: det, der tælles, står i genitiv.
M Oba og obe | «Begge» er oba i hankøn og intetkøn, obe i hunkøn og oboje om en mand og en kvinde.
P Er det kun mænd, eller er gruppen blandet eller børn?
1 Vi er tre (en familie). | Nas je [troje]. | En blandet gruppe: troje.
2 De har to børn. | Imaju [dvoje] dece. | Om børn: dvoje + genitiv dece.
3 To mænd sad ved bordet. | [Dvojica] muškaraca su sedela za stolom. | Kun mænd: dvojica + genitiv flertal.
4 Et bord til fire, tak. (blandet gruppe) | Sto za [četvoro], molim. | En blandet gruppe: četvoro.
5 Hvor mange er I? | Koliko [vas] je? | «I er» ved antal er vas je: genitiv.
6 Begge søstre er læger. | [Obe<oba] sestre su lekarke. | «Begge» i hunkøn er obe.
7 Tre af brødrene bor i udlandet. | [Trojica] braće žive u inostranstvu. | Kun mænd: trojica + genitiv braće.
8 De begge to elsker musik. (en mand og en kvinde) | [Oboje|Oba] vole muziku. | En mand og en kvinde: oboje.
9 Der kom fem mennesker. | Došlo je [petoro|pet] ljudi. | En blandet gruppe: petoro. Pet er også almindeligt.
10 De er mange! | [Njih] je mnogo! | «De er» ved antal er njih je: genitiv.

@ brojevi-datum | reci | Datoer, årstal og store tal
K Datoer og årstal står i genitiv: petog marta dve hiljade dvadeset sedme. Kun det sidste tal i årstallet er et ordenstal, og det retter sig efter godina (år).
S Dagen: ordenstal i genitiv: prvog, drugog, trećeg, dvadesetog.
S Måneden i genitiv: marta, maja, juna.
S Året: kun det sidste led er ordenstal: devetsto devedeset osme.
L Store tal og årstal
R 1999 | hiljadu devetsto devedeset devet
R 2027 | dve hiljade dvadeset sedam
R i 1999 | hiljadu devetsto devedeset devete
R i 2027 | dve hiljade dvadeset sedme
R 10 % | deset procenata, deset posto
R 1,5 | jedan i po
R 3/4 | tri četvrtine
X Rođena je dvanaestog juna. | Hun er født den tolvte juni.
X To se desilo devedesetih godina. | Det skete i halvfemserne.
M Hvad dato er det? | Koji je danas datum? Danas je treći maj. Her er datoen i grundform.
= vek | århundrede | Kirken er fra det attende århundrede. | Crkva je iz osamnaestog [veka]. | Iz + genitiv: -a.
= decenija | årti | Han har boet her i et årti. | Živi ovde već jednu [deceniju]. | Et tidsrum i akkusativ: -u.
= godišnjica | årsdag | I dag er det vores årsdag. | Danas nam je [godišnjica].
= polovina | halvdel | Halvdelen af eleverne er syge. | [Polovina] učenika je bolesna. | Det, den er halvdelen af, står i genitiv.
= četvrtina | fjerdedel, kvart | En fjerdedel af byen er uden strøm. | [Četvrtina] grada je bez struje.
= procenat | procent | Ti procent af indbyggerne | Deset [procenata|posto] stanovnika | Genitiv flertal: procenata. Posto er også almindeligt.
= milion | million | Byen har over en million indbyggere. | Grad ima više od [miliona] stanovnika. | Od har genitiv: -a.
= otprilike | cirka | Det varer cirka to timer. | Traje [otprilike|oko] dva sata.
= najmanje | mindst | Jeg har brug for mindst tre dage. | Treba mi [najmanje|bar] tri dana.
= prosek | gennemsnit | I gennemsnit sover jeg syv timer. | U [proseku] spavam sedam sati. | U + lokativ: -u.
= dvostruko | dobbelt | Det koster dobbelt så meget. | Košta [dvostruko|duplo] više.
= dve hiljade dvadeset sedme | (i) 2027 | Det var i 2027. | Bilo je [dve hiljade dvadeset sedme|2027]. | Kun det sidste led er et rækketal, og det står i genitiv.
= trećina | tredjedel | En tredjedel af folk læser ikke. | [Trećina] ljudi ne čita. | Det, den er en del af, står i genitiv.
= jedan i po | halvanden | Filmen varer halvanden time. | Film traje [sat i po|jedan i po sat]. | Om timer siger man sat i po, ordret «time og halv».
= minus | minus | Det er minus fem grader. | [Minus] pet stepeni je.

@ posao-b1 | reci | Arbejdsliv
K På arbejdet får du brug for både navneord og faste vendinger: dati otkaz (sige op), dobiti otkaz (blive fyret), biti na bolovanju (være sygemeldt).
S Zaposliti se er «få arbejde», biti zaposlen «være ansat».
S «Som» om et job er kao + nominativ: radim kao prevodilac.
X Dala je otkaz i otišla u inostranstvo. | Hun sagde op og rejste til udlandet.
X Na bolovanju je od ponedeljka. | Han er sygemeldt siden mandag.
M Ljudi på jobbet | Poslodavac (arbejdsgiver), zaposleni (ansat), šef (chef), saradnik (samarbejdspartner), stažista (praktikant).
= prijava | ansøgning, tilmelding | Jeg har sendt en ansøgning. (kvinde) | Poslala sam [prijavu|molbu]. | Det, man sender, står i akkusativ: -u.
= razgovor za posao | jobsamtale | I morgen har jeg jobsamtale. | Sutra imam [razgovor za posao].
= iskustvo | erfaring | Hun har meget erfaring. | Ima mnogo [iskustva]. | Mnogo har genitiv: -a.
= ugovor | kontrakt | Har De skrevet kontrakten under? | Da li ste potpisali [ugovor]?
= otkaz | fyring, opsigelse | Han blev fyret. (ordret «fik en fyring») | Dobio je [otkaz].
= radno vreme | arbejdstid | Arbejdstiden er fleksibel. | [Radno vreme] je fleksibilno. | Vreme er intetkøn: fleksibilno.
= smena | vagt, skift | Jeg arbejder i nattevagten. | Radim u noćnoj [smeni]. | Lokativ efter u: -i.
= bolovanje | sygeorlov | Hun er sygemeldt. | Ona je na [bolovanju]. | Lokativ efter na: -u.
= povišica | lønforhøjelse | Jeg har bedt om lønforhøjelse. (mand) | Tražio sam [povišicu]. | Akkusativ: -u.
= rok | frist | Fristen er fredag. | [Rok] je petak.
= nezaposlen | arbejdsløs | Hans bror er arbejdsløs. | Njegov brat je [nezaposlen].
= odgovoran | ansvarlig | Hun er ansvarlig for projektet. | Ona je [odgovorna] za projekat. | Hunkøn: a’et falder ud.
= iskusan | erfaren | De leder efter en erfaren tolk. | Traže [iskusnog] prevodioca. | Et menneske i hankøn: -og i akkusativ.
= zarađivati | tjene (penge) | De tjener godt. | Oni dobro [zarađuju]. | -ivati bliver til -ujem: zarađujem, zarađuju.

@ stanovanje-b1 | reci | At leje og bo
K Når du lejer, hører du ordene stanodavac (udlejer), kirija (husleje), depozit (depositum) og račun (regning). Iznajmiti er både «leje» og «leje ud».
S «Møbleret» er namešten, «tom» er prazan.
S Regninger betales i flertal: plaćam račune.
X Računi nisu uključeni. | Regningerne er ikke inkluderet.
X Iznajmili su stan blizu parka. | De lejede en lejlighed tæt på parken.
M Ting, der går i stykker | Pokvarila se veš mašina: «vaskemaskinen er gået i stykker». Pokvariti se bruges om alt fra biler til mad.
= stanodavac | udlejer | Udlejeren bor i stueetagen. | [Stanodavac] živi u prizemlju. | En kvinde er stanodavka.
= depozit | depositum | Depositummet er en måneds husleje. | [Depozit] je jedna kirija.
= namešten | møbleret | Er lejligheden møbleret? | Da li je stan [namešten]?
= grejanje | varme (opvarmning) | Er varmen inkluderet i prisen? | Da li je [grejanje] uključeno u cenu? | Grejanje er intetkøn: uključeno.
= struja | strøm, el | Strømmen er væk. | Nestala je [struja]. | Ordret «strømmen er forsvundet».
= veš mašina | vaskemaskine | Vaskemaskinen er gået i stykker. | Pokvarila se [veš mašina]. | Maskinen er hunkøn: pokvarila.
= prazan | tom | Lejligheden står tom. | Stan je [prazan].
= cimerka | bofælle (kvinde) | Min bofælle er fra Niš. (kvinde) | Moja [cimerka] je iz Niša.
= predgrađe | forstad | De bor i en forstad. | Žive u [predgrađu]. | Lokativ efter u: -u.
= seliti se | flytte | Vi flytter i næste måned. | Sledećeg meseca se [selimo]. | (Mi) selimo. Se står efter det første led.
= popraviti | reparere | Hvem skal reparere taget? | Ko će [popraviti] krov? | Efter će står grundformen.
= miran | rolig | Kvarteret er roligt. | Kraj je [miran]. | Kraj er både «kvarter» og «slutning».
= komšije | naboer | Vi har søde naboer. | Imamo fine [komšije]. | Akkusativ flertal: -e.
= iznajmiti | leje | Jeg vil leje en bil. | Hoću da [iznajmim] auto. | Efter da står det afsluttede verbum i «jeg».

@ mediji | reci | Nyheder, medier og internet
K Vesti er «nyheder» og altid flertal. «Det står i avisen» er piše u novinama, og «de sagde i fjernsynet» er rekli su na televiziji.
S U om det trykte: u novinama. Na om skærme: na televiziji, na internetu.
S «Ifølge» er prema + dativ.
X U novinama piše da stiže zima. | Der står i avisen, at vinteren er på vej.
X Skinula sam aplikaciju. | Jeg har downloadet appen. (kvinde)
M Nettet | Lozinka er adgangskode, korisničko ime brugernavn, og «klikke på» er kliknuti na + akkusativ.
= vest | nyhed | Har du hørt nyheden? (til en mand) | Da li si čuo [vest]? | Hunkøn på konsonant ændrer sig ikke i akkusativ.
= naslov | overskrift, titel | Overskriften er mærkelig. | [Naslov] je čudan.
= članak | artikel | Jeg har læst en interessant artikel. (kvinde) | Pročitala sam zanimljiv [članak|tekst].
= novinar | journalist | Journalisterne stillede spørgsmål. | [Novinari] su postavljali pitanja. | Flertal: -i.
= emisija | program, udsendelse | Udsendelsen begynder klokken ni. | [Emisija] počinje u devet.
= izvor | kilde | Hvad er kilden til nyheden? | Koji je [izvor] te vesti? | Izvor er også en kilde med vand.
= mreža | net, netværk | Hun er meget på sociale medier. (ordret «sociale netværk») | Često je na društvenim [mrežama]. | Lokativ flertal i hunkøn: -ama.
= lozinka | adgangskode | Jeg har glemt adgangskoden. (mand) | Zaboravio sam [lozinku|šifru]. | Akkusativ: -u.
= poruka | besked | Send mig en besked! | Pošalji mi [poruku]! | Akkusativ: -u.
= reklama | reklame | Der er for mange reklamer. | Ima previše [reklama]. | Previše har genitiv flertal: -a.
= objaviti | offentliggøre, slå op | Avisen offentliggjorde billedet. | Novine su [objavile] sliku. | Novine er hunkøn flertal: -le.
= istinit | sand | Er historien sand? | Da li je priča [istinita]? | Priča er hunkøn: -a.
= prenositi uživo | sende direkte | De sender kampen direkte. | Utakmicu prenose [uživo]. | Uživo er «live, direkte».
= isključiti | slukke | Sluk fjernsynet, tak. (til en ven) | [Isključi|Ugasi] televizor, molim te. | Bydeform til én person.

@ telefon-i-posta | reci | Telefon, e-mail og breve
K Formelt og uformelt lyder forskelligt. Til en fremmed begynder man med Dobar dan, ovde … eller skriftligt med Poštovani. Til en ven er det bare ćao eller zdravo.
S Præsentér dig i telefonen: Dobar dan, ovde Ana Petrović.
S Bed om nogen: Da li bih mogla (mand: mogao) da dobijem …?
S Slut en mail: Srdačan pozdrav (venlig hilsen) eller S poštovanjem (med respekt).
H situation | formelt | uformelt
R hilse | Dobar dan | Ćao, zdravo
R begynde en mail | Poštovani | Dragi, draga
R bede om noget | Molim Vas da … | Hajde, molim te …
R slutte en mail | S poštovanjem | Pozdrav, ljubim te
X Dobar dan, ovde Marko Ilić. | Goddag, det er Marko Ilić.
X Srdačan pozdrav, Ana | Venlig hilsen Ana
M I telefonen | Folk svarer halo, molim eller alo. «Et øjeblik» er samo trenutak, og «der er optaget» er zauzeto je.
= pozvati | ringe til, invitere | Ring til mig i morgen! | [Pozovi] me sutra!
= javiti se | svare, give lyd fra sig | Hun tager ikke telefonen. | Ne [javlja] se. | Man siger også ne javlja se na telefon.
= zauzet | optaget | Der er optaget. | [Zauzeto] je. | Uden subjekt: -o.
= ostaviti poruku | lægge en besked | Vil De lægge en besked? | Želite li da [ostavite poruku]?
= prilog | vedhæftet fil | Cv’et er vedhæftet. (ordret «i bilaget») | Biografija je u [prilogu]. | U + lokativ: -u.
= poštovani | kære (formelt, i breve) | Kære hr. Petrović | [Poštovani] gospodine Petroviću | Til en kvinde: Poštovana gospođo.
= pozdrav | hilsen | Venlig hilsen | Srdačan [pozdrav]
= odgovoriti | svare | Jeg har svaret på mailen. (mand) | [Odgovorio] sam na mejl. | Odgovoriti na + akkusativ.
= greška | fejl | Undskyld, det er forkert nummer. (ordret «en fejl») | Izvinite, [greška].
= spojiti | stille om, forbinde | Jeg stiller Dem om til direktøren. | [Spojiću|Spajam] Vas sa direktorom. | Fremtid: spojiću.

@ priroda-b1 | reci | Natur og miljø
K Natur er priroda, miljø er životna sredina, og at beskytte er čuvati eller zaštititi. Mange ord om vejr og klima ligner de danske: klima, temperatura, energija.
S «I naturen» er u prirodi.
S Forurening er zagađenje, og forurenet er zagađen.
X Čuvajmo prirodu! | Lad os passe på naturen!
X Vazduh je zimi zagađen. | Luften er forurenet om vinteren.
M Dyr | Medved (bjørn), vuk (ulv), lisica (ræv), roda (stork), jelen (hjort). Vuk er også et almindeligt drengenavn.
= životna sredina | miljø | Miljøet er vigtigt for alle. | [Životna sredina] je važna za sve.
= zagađenje | forurening | Forureningen er et stort problem. | [Zagađenje] je veliki problem.
= smeće | affald, skrald | Smid ikke affald i floden! | Ne bacajte [smeće] u reku!
= šuma | skov | Skovene forsvinder. | [Šume] nestaju. | Flertal i hunkøn: -e.
= medved | bjørn | Der bor bjørne på Tara. | Na Tari žive [medvedi]. | Flertal i hankøn: -i.
= biljka | plante | Planten har brug for vand. | [Biljci] treba voda. | Den, der har brug for noget, står i dativ: k bliver til c.
= poplava | oversvømmelse | Oversvømmelsen ødelagde broen. | [Poplava] je uništila most.
= suša | tørke | På grund af tørken er der ingen majs. | Zbog [suše] nema kukuruza. | Zbog har genitiv: -e.
= požar | brand | Branden er slukket. | [Požar] je ugašen.
= zaštititi | beskytte | Vi skal beskytte dyrene. | Moramo da [zaštitimo] životinje. | Efter da står nutid, og personen er «vi».
= priroda | natur | Jeg elsker at være i naturen. | Volim da budem u [prirodi]. | Lokativ efter u: -i.
= izvor | kilde | Vandet fra kilden er koldt. | Voda sa [izvora] je hladna. | Sa (fra) har genitiv: -a.
= opasan | farlig | Vejen er farlig om vinteren. | Put je zimi [opasan].
= reciklirati | genbruge | Vi genbruger papir og glas. | [Recikliramo] papir i staklo. | (Mi) recikliramo.

@ odnosi | reci | Venskab, kærlighed og følelser
K Følelser siges tit med verber med se: zaljubiti se u (blive forelsket i), posvađati se (blive uvenner), pomiriti se (blive gode venner igen), venčati se (blive gift).
S Zaljubiti se u + akkusativ.
S «Gift»: en mand er oženjen, en kvinde er udata.
S «Savne»: nedostaje mi + nominativ.
X Zaljubio se u nju na prvi pogled. | Han blev forelsket i hende ved første blik.
X Oni su se venčali u maju. | De blev gift i maj.
M Familien rundt om | Svekrva (en kvindes svigermor), tašta (en mands svigermor), zet (svigersøn), snaja (svigerdatter), stric (farbror), ujak (morbror), tetka (moster, faster).
M Hele familien | Farbror er stric og hans kone strina. Morbror er ujak og hans kone ujna. Tetka er både faster og moster, og hendes mand er teča. Svekar og svekrva er mandens forældre, tast og tašta er konens.
= poverenje | tillid | Jeg har tillid til dig. | Imam [poverenja] u tebe. | Imati poverenja u + akkusativ: tilliden står i genitiv.
= ljubomoran | jaloux | Han er jaloux. | On je [ljubomoran].
= svađa | skænderi | Skænderiet varede hele natten. | [Svađa] je trajala celu noć.
= iznenađenje | overraskelse | Hvilken overraskelse! | Kakvo [iznenađenje]! | Iznenađenje er intetkøn: kakvo.
= razočaran | skuffet | Jeg er skuffet. (kvinde) | [Razočarana] sam. | Hunkøn: -a.
= uvređen | fornærmet | Hun er stadig fornærmet. | Još je [uvređena]. | Hunkøn: -a.
= ponosan | stolt | Jeg er stolt af dig! (mand) | [Ponosan] sam na tebe! | Ponosan na + akkusativ.
= usamljen | ensom | I starten var han ensom. | Na početku je bio [usamljen].
= izviniti se | undskylde | Undskyldte han? | Da li se [izvinio]? | En mand: -o. Je falder væk efter se.
= venčanje | vielse, bryllup | Vi er inviteret til bryllup. (blandet gruppe) | Pozvani smo na [venčanje|svadbu]. | Na + akkusativ, og intetkøn ændrer sig ikke. Svadba er festen.
= veza | forhold, forbindelse | De har været i et forhold i to år. | U [vezi] su dve godine. | Lokativ efter u: -i. Nutid, fordi det stadig gælder.
= raskinuti | slå op | De har slået op. (en mand og en kvinde) | Oni su [raskinuli]. | To personer: -li.
= zagrljaj | kram | Et stort kram! | Veliki [zagrljaj]!
= tetka | moster, faster | Min moster bor i Niš. | Moja [tetka] živi u Nišu.
= stric | farbror | Min farbror bor i Niš. | Moj [stric] živi u Nišu.
= ujak | morbror | Min morbror er læge. | Moj [ujak] je lekar.
= rođak | slægtning, fætter | Han er min fætter. | On mi je [rođak]. | En kusine er rođaka. Brat od strica er «fætter på fars side».
= svekrva | svigermor (mandens mor) | Min svigermor laver god mad. (en kvinde siger det) | Moja [svekrva] dobro kuva.
= tašta | svigermor (konens mor) | Min svigermor kommer i morgen. (en mand siger det) | Moja [tašta] dolazi sutra.

@ izrazi-b1 | reci | Faste vendinger i daglig tale
K Nogle vendinger kan ikke oversættes ord for ord, men du hører dem hver dag. Lær dem som hele klumper, og læg mærke til, hvornår de bliver brugt.
S Lær vendingen og situationen sammen.
S Byt ikke om på ordene.
X Nema šanse! | Det kan du godt glemme!
X Daj, ne zezaj! | Hold nu op, lav ikke sjov!
M Uformelt | Zezati se (lave sjov), klinac (unge), lova (penge) og frka (hektisk situation) er daglig tale. Brug dem med venner, ikke på et kontor.
= na primer | for eksempel | For eksempel kan vi tage på landet. | [Na primer], možemo da idemo na selo. | Forkortes npr.
= u stvari | egentlig, i virkeligheden | Egentlig er jeg enig. | [U stvari|Zapravo], slažem se. | Zapravo betyder det samme.
= u svakom slučaju | under alle omstændigheder | Ring under alle omstændigheder. | [U svakom slučaju], zovi me.
= što pre | så hurtigt som muligt | Kom så hurtigt som muligt! | Dođi [što pre]! | Što foran «mere»-formen er «så … som muligt».
= nema šanse | ikke tale om | Ikke tale om, at jeg går derind! | [Nema šanse] da uđem tamo!
= držati palčeve | krydse fingre | Jeg krydser fingre for dig! | Držim ti [palčeve|fige]! | Ordret «jeg holder tommelfingrene for dig».
= na vreme | til tiden | Toget kom til tiden. | Voz je stigao [na vreme].
= nema na čemu | selv tak, det var så lidt | – Tak! – Det var så lidt. | – Hvala! – [Nema na čemu]. | Man siger også molim og nema na čemu.
= ići na živce | gå på nerverne | Den lyd går mig på nerverne! | Taj zvuk mi ide na [živce]! | Den, det går ud over, står i dativ: mi.
= pod uslovom | på betingelse af | Jeg kommer, på betingelse af at du også kommer. | Dolazim [pod uslovom] da i ti dođeš. | Pod + instrumentalis: uslovom.
= s jedne strane | på den ene side | På den ene side er det dyrt, på den anden smukt. | [S jedne strane] je skupo, a s druge lepo.
= kao i uvek | som altid | Han kom for sent, som altid. | Zakasnio je, [kao i uvek].
`)
