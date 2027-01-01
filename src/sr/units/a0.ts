import { parseUnits } from '../dsl'

// Lektionerne på A0 ud over bogstaver, de første ord og at være (data.ts). Formatet er forklaret i dsl.ts.

export const UNITS_A0 = parseUnits('A0', `
@ porodica | reci | Familie og folk
K Ord for personer har køn ligesom alle andre navneord, og «min» retter sig efter det: moj brat, moja sestra, moje dete.
S Lær ordet sammen med moj, moja eller moje. Så husker du kønnet.
S De fleste ord for kvinder ender på -a.
S Tata (far) og deda (bedstefar) ender også på -a, men er hankøn: moj tata, moj deda.
X Ovo je moja porodica. | Det her er min familie.
X Moj deda je star. | Min bedstefar er gammel.
M Roditelji | Roditelji er «forældre». I flertal hedder «mine» moji: moji roditelji.
= porodica | familie | Min familie er stor. | Moja [porodica] je velika.
= sin | søn | Min søn er lille. | Moj [sin] je mali. | Det er hankøn, derfor moj.
= ćerka | datter | Hun er min datter. | Ona je moja [ćerka|kćerka|kći]. | Man siger også kćerka. Begge dele er rigtigt.
= muž | mand, ægtemand | Min mand er fra Danmark. | Moj [muž|suprug] je iz Danske. | Suprug er en mere formel måde at sige det på.
= žena | kone, kvinde | Hun er min kone. | Ona je moja [žena|supruga]. | Žena er både «kvinde» og «kone». Supruga er mere formelt.
= deda | bedstefar | Min bedstefar er her. | Moj [deda] je ovde. | Det ender på -a, men er hankøn: moj deda.
= baba | bedstemor | Min bedstemor er derhjemme. | Moja [baba|baka] je kod kuće. | Baka betyder det samme og lyder lidt kærligere.
= roditelji | forældre | Mine forældre er fra Danmark. | Moji [roditelji] su iz Danske. | Det er flertal, derfor moji og su.
= dete | barn | Hvor er barnet? | Gde je [dete]?
= deca | børn | Børnene er sultne. | [Deca] su gladna. | Deca er flertal af dete og helt uregelmæssigt.
= drug | ven, kammerat | Marko er min ven. | Marko je moj [drug|prijatelj]. | Prijatelj er en nær ven, drug en ven eller kammerat.
= komšija | nabo | Han er min nabo. | On je moj [komšija|sused]. | Det ender på -a, men er hankøn om en mand. En kvindelig nabo er komšinica.

@ hrana | reci | Mad og drikke
K Det, du beder om, kan du sige med molim til sidst. Ord på -a får -u, når det er dem, du beder om: kafa bliver til kafu. Resten ser ens ud på A0.
S Nævn det, du vil have.
S Ender ordet på -a, så skift til -u: voda, vodu.
S Slut med molim.
X Jednu kafu, molim. | En kaffe, tak.
X Čaj je topao. | Teen er varm.
M Velbekomme | Det hedder prijatno. Man siger det, før man spiser.
= hleb | brød | Brødet er godt. | [Hleb] je dobar.
= sir | ost | Osten er fra Serbien. | [Sir] je iz Srbije.
= meso | kød | Kødet er godt. | [Meso] je dobro. | Det ender på -o og er intetkøn, derfor dobro.
= riba | fisk | Fisken er god. | [Riba] je dobra. | Det ender på -a og er hunkøn, derfor dobra.
= voda | vand | Vandet er koldt. | [Voda] je hladna.
= mleko | mælk | Mælken er kold. | [Mleko] je hladno.
= sok | juice, saftevand | En juice, tak. | Jedan [sok], molim.
= supa | suppe | Suppen er varm. | [Supa] je topla.
= salata | salat | En salat, tak. | Jednu [salatu], molim. | Den er hunkøn og det, du beder om, derfor -u.
= jabuka | æble | Æblet er rødt. | [Jabuka] je crvena.
= krompir | kartoffel | Kartoflen er varm. | [Krompir] je topao. | Krompir bruges også om kartofler i almindelighed.
= šećer | sukker | Hvor er sukkeret? | Gde je [šećer]?
= doručak | morgenmad | Morgenmaden er klar. | [Doručak] je spreman.
= ručak | frokost, middagsmad | Frokosten er klokken to. | [Ručak] je u dva. | Ručak er dagens store måltid og spises tit først om eftermiddagen.
= večera | aftensmad | Aftensmaden er klar. | [Večera] je spremna.

@ mesta | reci | Steder i byen
K Skal du spørge om vej, er gde je + stedet nok. Stedet står i grundform, altså som i ordbogen.
S Sig izvinite for at få opmærksomhed.
S Spørg gde je, og sæt stedet til sidst.
S Lyt efter levo (til venstre), desno (til højre) og pravo (ligeud).
X Izvinite, gde je bolnica? | Undskyld, hvor er hospitalet?
X Škola je blizu. | Skolen er tæt på.
M Stanica | Stanica er et stoppested eller en station. Autobuska stanica er busstationen, og železnička stanica er banegården.
= pošta | posthus | Posthuset er på den her gade. | [Pošta] je u ovoj ulici.
= banka | bank | Hvor er banken? | Gde je [banka]?
= bolnica | hospital | Hospitalet er langt væk. | [Bolnica] je daleko.
= apoteka | apotek | Apoteket er tæt på. | [Apoteka] je blizu.
= škola | skole | Det her er min skole. | Ovo je moja [škola].
= prodavnica | butik | Butikken er ny. | [Prodavnica|Radnja] je nova. | Man siger også radnja.
= stanica | station, stoppested | Stationen er til venstre. | [Stanica] je levo.
= ulica | gade | Gaden er gammel. | [Ulica] je stara.
= trg | torv, plads | Torvet er stort. | [Trg] je veliki. | Trg har ingen vokal: r’et bærer ordet, ligesom i srpski.
= crkva | kirke | Kirken er smuk. | [Crkva] je lepa.
= most | bro | Broen er gammel. | [Most] je star.
= pozorište | teater | Teatret er på torvet. | [Pozorište] je na trgu. | Det ender på -e og er intetkøn.
= muzej | museum | Museet er til højre. | [Muzej] je desno.

@ dani | reci | Ugedage og tid
K Ugedagene har lille bogstav. «På mandag» er u + dagen. Dage på -a får -u: subota, men u subotu.
S Ugen begynder mandag.
S Sæt u foran, når du siger, hvornår noget sker.
S Dage på -a får -u: sreda, subota og nedelja bliver sredu, subotu og nedelju.
X Koji je danas dan? | Hvilken dag er det i dag?
X Vidimo se u sredu! | Vi ses på onsdag!
M Hvor kommer navnene fra? | Ponedeljak er «efter søndag». Sreda er «midten», četvrtak er den fjerde og petak den femte.
1 I dag er det mandag. | Danas je [ponedeljak]. | Ponedeljak er mandag: po nedelji, «efter søndag». | Det er dagen efter søndag, nedelja.
2 I dag er det tirsdag. | Danas je [utorak]. | Utorak er tirsdag. | Dagen begynder med u.
3 I dag er det onsdag. | Danas je [sreda]. | Sreda er onsdag, midten af ugen. | Ordet er i familie med sredina, «midten».
4 I dag er det torsdag. | Danas je [četvrtak]. | Četvrtak kommer af četvrti, «fjerde». | Den fjerde dag. Tænk på četiri.
5 I dag er det fredag. | Danas je [petak]. | Petak kommer af pet, «fem». | Den femte dag. Tænk på pet.
6 Vi ses på lørdag! | Vidimo se u [subotu<subota]! | Subota bliver til subotu efter u, når det er et tidspunkt. | Dagen er subota. Husk endelsen efter u.
7 Koncerten er på søndag. | Koncert je u [nedelju<nedelja]. | Nedelja bliver til nedelju efter u. Nedelja betyder også «uge». | Dagen er nedelja. Husk endelsen efter u.
8 Museet er lukket på mandag. | Muzej ne radi [u] ponedeljak. | «På» om dage er u på serbisk. | Dansk siger «på», men serbisk siger et ord på ét bogstav, der ellers betyder «i».
9 I dag er det koldt. | [Danas] je hladno. | Danas er «i dag», af dan, «dag». | Ordet begynder med dan.
10 Vi ses i morgen! | Vidimo se [sutra]! | Sutra er «i morgen», og jutro er «morgen». | Et ord, der ligner jutro lidt.
11 Jeg arbejder nu. | Ja [sada|sad] radim. | Sada er «nu». I daglig tale siger man også sad. | Et ord på fire bogstaver.
12 Vi ses i aften! | Vidimo se [večeras]! | Večeras er «i aften», af veče, «aften». Danas er på samme måde lavet af dan. | Lav det af veče, ligesom danas af dan.

@ boje | reci | Farver
K Farver er tillægsord og retter sig efter navneordet: crn auto, crna kuća, crno vino.
S Find navneordets køn på det sidste bogstav.
S Hankøn: ingen endelse eller -i. Hunkøn: -a. Intetkøn: -o.
S Foran et hankønsord siger man tit -i: crni auto. Efter «er»: auto je crn.
H | hankøn | hunkøn | intetkøn
R sort | crn(i) | crna | crno
R hvid | beo, beli | bela | belo
R grøn | zelen(i) | zelena | zeleno
X Crni hleb je dobar. | Det mørke brød er godt.
X Trava je zelena. | Græsset er grønt.
M Beo og beli | Hvid er beo efter «er» ved hankøn og beli foran navneordet. I alle andre former kommer l’et frem: bela, belo.
P Se på navneordets sidste bogstav: konsonant, -a eller -o/-e. Farven retter sig efter det.
1 Æblet er rødt. | Jabuka je [crvena<crven]. | Jabuka er hunkøn, derfor crvena.
2 Himlen er blå. | Nebo je [plavo<plav]. | Nebo ender på -o og er intetkøn, derfor plavo.
3 Huset er hvidt. | Kuća je [bela<beo]. | Kuća er hunkøn. Beo bliver til bela, fordi l’et kommer frem, når der er en endelse.
4 Bilen er sort. | Auto je [crn<crn]. | Auto ender på -o, men er hankøn på serbisk. Efter «er» har farven ingen endelse: crn.
5 Mælken er hvid. | Mleko je [belo<beo]. | Mleko er intetkøn, derfor belo.
6 Parken er grøn. | Park je [zelen<zelen]. | Park ender på en konsonant og er hankøn. Efter «er» er der ingen endelse.
7 Solen er gul. | Sunce je [žuto<žut]. | Sunce ender på -e og er intetkøn, derfor žuto.
8 Katten er sort. | Mačka je [crna<crn]. | Mačka er hunkøn, derfor crna.
9 rødvin (ordret «sort vin») | [crno<crn] vino | Vino er intetkøn. Rødvin hedder «sort vin» på serbisk: crno vino. Hvidvin er belo vino.
10 Gaden er grå. | Ulica je [siva<siv]. | Ulica er hunkøn, derfor siva.

@ zemlje | reci | Lande og sprog
K «Jeg er fra» er ja sam iz + landet. De fleste lande ender på -a, og det bliver til -e efter iz: Srbija, iz Srbije.
S Sig ja sam iz.
S Skift -a ud med -e i landets navn.
S Sproget er et tillægsord på -ski og skrives med lille.
H land | fra | sprog
R Italija | iz Italije | italijanski
R Norveška | iz Norveške | norveški
R Engleska | iz Engleske | engleski
X Ona je iz Italije. | Hun er fra Italien.
X Govorim danski. | Jeg taler dansk.
M Folk | En dansk mand er Danac, en dansk kvinde er Dankinja. En serbisk mand er Srbin og en kvinde Srpkinja. Folk skrives med stort, sprog med lille.
P Landets navn ender på -a. Efter iz skifter det endelse. Sprog ender på -ski eller -čki.
1 Marko er fra Serbien. | Marko je iz [Srbije<Srbija]. | Srbija bliver til Srbije efter iz.
2 Anna er fra Sverige. | Ana je iz [Švedske<Švedska]. | Švedska bliver til Švedske efter iz.
3 Vi er fra Tyskland. | Mi smo iz [Nemačke<Nemačka]. | Nemačka bliver til Nemačke efter iz.
4 De er fra Kroatien. | Oni su iz [Hrvatske<Hrvatska]. | Hrvatska bliver til Hrvatske efter iz.
5 Jeg taler tysk. | Govorim [nemački]. | Nemački er sproget, og Nemačka er landet. | Landet er Nemačka. Sproget ender på -i.
6 Taler du dansk? | Da li govoriš [danski]? | Danski er «dansk», og Danska er «Danmark». | Landet er Danska. Sproget ender på -i.
7 Danmark er et lille land. | [Danska] je mala zemlja. | Her er landet subjekt og står i grundform: Danska. | Der er ikke noget iz, så navnet står i grundform.
8 Jeg er dansker. (siger en mand) | Ja sam [Danac]. | Danac er en dansk mand. En kvinde siger Dankinja. | Det begynder med Dan- og ender på -ac.
9 Jeg er dansker. (siger en kvinde) | Ja sam [Dankinja]. | Dankinja er en dansk kvinde. En mand siger Danac. | Det begynder med Dan- og ender på -kinja.
10 Han er serber. | On je [Srbin]. | Srbin er en serbisk mand, Srpkinja en serbisk kvinde. | Det begynder med Srb- og ender på -in.

@ veliki-brojevi | reci | Større tal
K Tal fra 13 til 19 er det lille tal + -naest. Tierne er det lille tal + -deset. Mellem tier og ener må man sige i, men det er ikke nødvendigt.
S 13–19: tri + naest = trinaest.
S Tiere: tri + deset = trideset.
S Sæt eneren efter tieren: dvadeset jedan, 21. Ikke «en og tyve».
H tal | serbisk
R 21 | dvadeset jedan
R 30 | trideset
R 200 | dvesta
R 1000 | hiljada
X Imam trideset dve godine. | Jeg er 32 år.
X Karta košta sto dinara. | Billetten koster hundrede dinarer.
M Små afvigelser | 14 er četrnaest, 16 er šesnaest, 40 er četrdeset, 50 er pedeset, 60 er šezdeset og 90 er devedeset. Der falder lidt ud, så de er lettere at sige.
P Tænk på det lille tal. 13–19 ender på -naest, tierne på -deset.
1 Skriv tallet | 13 = [trinaest] | Tri + naest.
2 Skriv tallet | 15 = [petnaest] | Pet + naest.
3 Skriv tallet | 16 = [šesnaest] | Šest + naest, men t’et falder ud: šesnaest.
4 Skriv tallet | 18 = [osamnaest] | Osam + naest.
5 Skriv tallet | 25 = [dvadeset pet|dvadeset i pet] | Tieren først og så eneren: «tyve fem».
6 Skriv tallet | 40 = [četrdeset] | Četiri + deset, men det midterste i falder ud: četrdeset.
7 Skriv tallet | 50 = [pedeset] | Pet + deset, men ét t falder ud: pedeset.
8 Skriv tallet | 60 = [šezdeset] | Šest + deset. St bliver til z foran d: šezdeset.
9 Skriv tallet | 70 = [sedamdeset] | Sedam + deset.
10 Skriv tallet | 99 = [devedeset devet|devedeset i devet] | Devet + deset mister et t: devedeset. Derefter devet.
11 Skriv tallet | 300 = [trista|tristo] | Tri + sta. 200 er dvesta og 300 trista. Man siger også tristo. | 200 er dvesta. Gør det samme med 3.
12 Skriv tallet | 1000 = [hiljada|hiljadu] | Hiljada er tusind. Når man nævner en pris, siger man hiljadu. | Det begynder med h. Det er et almindeligt navneord på -a.

@ osecanja | reci | Hvordan har du det?
K Når du siger, hvordan du har det, retter ordet sig efter, om du er mand eller kvinde: umoran sam (mand), umorna sam (kvinde).
S Mand: ordet ender på en konsonant eller -an.
S Kvinde: ordet ender på -a, og a’et før n falder ud: gladan, gladna.
S Flere: ordet ender på -i: gladni smo.
S Sam kan ikke stå først.
H | mand | kvinde | flere
R tørstig | žedan | žedna | žedni
R trist | tužan | tužna | tužni
X Žedna sam. | Jeg er tørstig. (kvinde)
X Nisam tužan. | Jeg er ikke trist. (mand)
P Hvem taler? En mand får ingen endelse, en kvinde får -a, og flere får -i.
1 Jeg er sulten. (siger Marko) | [Gladan<gladan] sam. | Marko er en mand, derfor gladan.
2 Jeg er sulten. (siger Ida) | [Gladna<gladan] sam. | Ida er en kvinde. A’et i gladan falder ud, og der kommer -a til sidst: gladna.
3 Jeg er træt. (siger Marko) | [Umoran<umoran] sam. | Marko er en mand: umoran.
4 Vi er trætte. | [Umorni<umoran] smo. | Flere personer: -i, og a’et falder ud: umorni.
5 Er du klar, Ida? | Da li si [spremna<spreman], Ida? | Ida er en kvinde: spremna.
6 Ida er glad. | Ida je [srećna<srećan]. | Srećna er «glad» eller «lykkelig» om en kvinde.
7 Marko er syg. | Marko je [bolestan<bolestan]. | Hankøn: bolestan. Om en kvinde hedder det bolesna, for både a og t falder ud.
8 Jeg er ikke sulten. (siger Ida) | Nisam [gladna<gladan]. | Nægtelsen ligger i nisam, og ordet retter sig stadig efter Ida: gladna.
9 De er syge. | Oni su [bolesni<bolestan]. | Flere personer: bolesni, uden a og t.
10 Jeg er glad. (siger Marko) | [Srećan<srećan] sam. | Marko er en mand: srećan.

@ stvari | reci | Ting derhjemme og i tasken
K Spørg šta je ovo? (hvad er det her?), og svar ovo je … Der er hverken «en» eller «et», så du kan nøjes med navneordet.
S Peg, og sig ovo je eller to je.
S Sæt navneordet bagefter i grundform.
X Šta je ovo? | Hvad er det her?
X To je moj ključ. | Det er min nøgle.
= sto | bord | Det her er et bord. | Ovo je [sto|stol]. | Sto betyder også 100. Sammenhængen viser hvilket.
= stolica | stol | Stolen er ny. | [Stolica] je nova.
= krevet | seng | Hvor er min seng? | Gde je moj [krevet]?
= vrata | dør | Døren er åben. | [Vrata] su otvorena. | Vrata er altid flertal, derfor su.
= prozor | vindue | Vinduet er stort. | [Prozor] je veliki.
= ključ | nøgle | Hvor er nøglen? | Gde je [ključ]?
= telefon | telefon | Min telefon er ny. | Moj [telefon|mobilni] je nov. | En mobiltelefon hedder også mobilni.
= torba | taske | Tasken er tung. | [Torba] je teška.
= novac | penge | Hvor er pengene? | Gde je [novac]? | Novac er ental på serbisk, derfor je. I daglig tale siger man også pare, og det er flertal.
= slika | billede | Billedet er smukt. | [Slika] je lepa.
= soba | værelse | Mit værelse er lille. | Moja [soba] je mala.
= kuhinja | køkken | Køkkenet er her. | [Kuhinja] je ovde.
= auto | bil | Bilen er hurtig. | [Auto|Automobil] je brz. | Auto ender på -o, men er hankøn, derfor brz.

@ izrazi | reci | Sætninger, der redder dig
K Nogle sætninger lærer man bedst udenad, hele. De virker, også før du kan grammatikken.
S Sig dem højt nogle gange, til de kommer af sig selv.
S Molim Vas gør næsten alt høfligt.
X Možete li da ponovite? | Kan De gentage?
X Nema problema. | Intet problem.
1 Hjælp! | U [pomoć]! | Pomoć er «hjælp». Når man råber om hjælp, siger man u pomoć. | Ordet begynder med p og ender på ć.
2 Det er i orden. | U [redu] je. | U redu er ordret «i række». | Ordret «i orden». Ordet er i familie med red, «orden».
3 Jeg ved det ikke. | Ne [znam<znati]. | (Ja) znam er «jeg ved». Der er intet ord for «det». | Verbet er znati, og «jeg» ender på -m.
4 Hvad betyder det? | Šta to [znači]? | Znači er «betyder». Den sætning er guld værd. | Det begynder med zna-, ligesom znam.
5 Hvordan siger man det på serbisk? | Kako se to [kaže] na srpskom? | Kaže se er «man siger». Se gør det til «man». | Verbet er kazati, «at sige». Formen er den for «han» og «hun».
6 Langsommere, tak. | [Sporije], molim Vas. | Sporije er «langsommere», af spor, «langsom». | Det begynder med spor-.
7 Det gør ikke noget. | Nema [veze]. | Nema veze er ordret «der er ingen forbindelse» og bruges som «pyt». | Et fast udtryk. Ordet begynder med v.
8 Selvfølgelig! | [Naravno]! | Naravno er «selvfølgelig» eller «naturligvis». | Ordet begynder med nar-.
9 Jeg er ked af det. | Žao mi [je]. | Žao mi je er «jeg er ked af det» eller «det gør mig ondt». Det er lavet ligesom drago mi je. | Det er lavet på samme måde som drago mi je.
10 Vent lidt! (høfligt) | Samo [malo]! | Samo malo er ordret «kun lidt»: «lige et øjeblik». | Ordret «kun lidt».
11 Held og lykke! | [Srećno]! | Srećno siger man før en rejse, en eksamen eller arbejdet. Det kommer af sreća, «lykke». | Det er i familie med srećan, «glad».
12 Det er sandt. | To je [istina|tačno]. | Istina er «sandhed». Tačno, «rigtigt», kan man også sige. | Ordet begynder med i og betyder «sandhed».

@ imati | glagoli | At have: imam og nemam
K «Jeg har» er imam, og «jeg har ikke» er nemam i ét ord. Endelsen viser, hvem der har noget, så ja og ti kan udelades.
S Find personen.
S Tag ima-, og sæt endelsen på: -m, -š, intet, -mo, -te, -ju.
S Er det «ikke», så begynd med nem- i stedet for im-.
H | har | har ikke
R ja | imam | nemam
R ti | imaš | nemaš
R on, ona | ima | nema
R mi | imamo | nemamo
R vi, Vi | imate | nemate
R oni | imaju | nemaju
X Imamo vremena. | Vi har tid.
X Nemaju auto. | De har ikke nogen bil.
M Ima og nema uden person | Ima betyder også «der er», og nema «der er ikke»: Ima li hleba? (Er der brød?) Nema problema. (Der er intet problem.)
P Hvem har noget? Find personen i den danske sætning, og vælg rækken i tabellen.
1 Jeg har en bror. | [Imam<imati] brata. | (Ja) er udeladt. Endelsen -m viser, at det er «jeg».
2 Har du tid? | Da li [imaš<imati] vremena? | Der tales til én, du er dus med: -š.
3 Marko har en hund. | Marko [ima<imati] psa. | Marko kan erstattes med on, «han», og den form har ingen endelse: ima.
4 Vi har et problem. | [Imamo<imati] problem. | (Mi) er udeladt. Endelsen -mo er «vi».
5 Har De et bord til to? | Da li [imate<imati] sto za dvoje? | Høflig tiltale, Vi (De), tager altid -te.
6 De har to børn. | Oni [imaju<imati] dvoje dece. | Oni er «de»: endelsen -ju.
7 Jeg har ikke tid. | [Nemam<nemati] vremena. | Ne og imam er vokset sammen: nemam.
8 Ida har ikke nogen kat. | Ida [nema<nemati] mačku. | Ida er «hun», og den form har ingen endelse: nema.
9 Har du ikke en telefon? | Zar [nemaš<nemati] telefon? | Du: -š. Zar gør spørgsmålet forundret: «har du virkelig ikke».
10 Vi har ikke kaffe. | [Nemamo<nemati] kafu. | Endelsen -mo er «vi», og nem- er «har ikke».

@ prvi-glagoli | glagoli | De første verber
K På serbisk har verbet en endelse til hver person. «Jeg» ender næsten altid på -m, og «du» på -š. Derfor behøver man ikke sige ja og ti.
S Find personen.
S Jeg: -m. Du: -š. Han og hun: ingen endelse. Vi: -mo. I og De: -te.
S Sæt ne foran, hvis det er nægtende: ne radim.
H | arbejde
R ja | radim
R ti | radiš
R on, ona | radi
R mi | radimo
R vi, Vi | radite
R oni | rade
X Ne radim danas. | Jeg arbejder ikke i dag.
X Gde radiš? | Hvor arbejder du?
M Tre slags verber | Vokalen før endelsen er a, i eller e: gledam, radim, idem. Mere om det på A1.
P Find personen i den danske sætning. Byg formen efter mønsteret i tabellen.
1 Jeg taler dansk. | [Govorim<govoriti] danski. | (Ja) er udeladt. -m er «jeg».
2 Taler du engelsk? | Da li [govoriš<govoriti] engleski? | -š er «du».
3 Hun taler serbisk. | Ona [govori<govoriti] srpski. | Ona er «hun», og den form har ingen endelse.
4 Jeg bor i Beograd. | [Živim<živeti] u Beogradu. | (Ja) er udeladt. Živeti er «at leve» og «at bo».
5 Hvor bor De? | Gde [živite<živeti]? | Høflig tiltale får -te.
6 Jeg elsker kaffe. | [Volim<voleti] kafu. | (Ja) volim er «jeg elsker» eller «jeg kan godt lide».
7 Hvad vil du have? | Šta [želiš<želeti]? | -š er «du». Želeti er «at ønske».
8 Jeg forstår. | [Razumem<razumeti]. | (Ja) razumem. Der er intet ord for «det».
9 Vi lærer serbisk. | [Učimo<učiti] srpski. | -mo er «vi».
10 Jeg arbejder ikke i dag. | Danas ne [radim<raditi]. | Ne står lige foran verbet, og -m er «jeg».
11 Jeg leder efter et hotel. | [Tražim<tražiti] hotel. | «Efter» ligger i verbet, så der er ingen præposition.
12 Hvor skal du hen? | Gde [ideš<ići]? | Ići er «at gå» og «at tage hen». Du: ideš.
`)
