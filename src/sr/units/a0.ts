import { parseUnits } from '../dsl'

// Lektionerne på A0 ud over bogstaver, de første ord og at være (data.ts). Formatet er forklaret i dsl.ts.

export const UNITS_A0 = parseUnits('A0', `
@ porodica | reci | Familie og folk
K Ord for personer har køn ligesom alle andre navneord, og «min» retter sig efter det: moj brat, moja sestra, moje dete.
S Lær ordet sammen med moj, moja eller moje. Så husker du kønnet.
S De fleste ord for kvinder ender på -a.
S Tata (far) og deda (bedstefar) ender også på -a, men er hankøn: moj tata, moj deda.
L Familien
R otac, tata | far
R majka, mama | mor
R brat | bror
R sestra | søster
R sin | søn
R ćerka | datter
R muž | mand, ægtemand
R žena | kone, kvinde
R deda | bedstefar
R baba | bedstemor
R unuk | barnebarn (dreng)
R unuka | barnebarn (pige)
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
= otac | far (lidt mere formelt end tata) | Min far er læge. | Moj [otac|tata] je lekar. | Otac ender på en konsonant og er hankøn.
= majka | mor | Min mor er derhjemme. | Moja [majka|mama] je kod kuće. | Mama er «mor» i daglig tale.
= brat | bror | Min bror er ung. | Moj [brat] je mlad.
= sestra | søster | Det er min søster. | To je moja [sestra].
= unuk | barnebarn (dreng) | Deres barnebarn er lille. (en dreng) | Njihov [unuk] je mali.
= unuka | barnebarn (pige) | Min datterdatter hedder Ana. | Moja [unuka] se zove Ana. | Unuka er både en søns og en datters datter.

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
= kafa | kaffe | Kaffen er varm. | [Kafa] je topla.
= čaj | te | Teen er kold. | [Čaj] je hladan. | Čaj er hankøn: hladan.
= pivo | øl | Øllet er godt. | [Pivo] je dobro.
= vino | vin | Vinen er rød. | [Vino] je crveno. | Man siger også crno vino, ordret «sort vin», om rødvin.
= jaje | æg | Jeg vil gerne have et æg. | Želim jedno [jaje]. | Jaje er intetkøn. Flertal er jaja.
= piletina | kyllingekød | Kyllingen er god. (kødet) | [Piletina] je dobra. | Piletina er kødet. En levende kylling er pile.
= povrće | grøntsager | Grøntsagerne er friske. | [Povrće] je sveže. | Povrće er ental på serbisk: je, ikke su.
= voće | frugt | Frugten er sød. | [Voće] je slatko.
= sladoled | is | Isen er kold. (den, man spiser) | [Sladoled] je hladan.
= kolač | kage | Kagen er sød. | [Kolač] je sladak.
= so | salt | Hvor er saltet? | Gde je [so]? | So er hunkøn, selv om det ender på -o: morska so.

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
= restoran | restaurant | Restauranten er åben. | [Restoran] je otvoren.
= kafić | café | Caféen er lille. | [Kafić] je mali. | En café er også kafana, men den er mere gammeldags og har mad.
= pijaca | marked | Hvor er markedet? | Gde je [pijaca]? | Pijaca er grøntmarkedet.
= park | park | Parken er stor. | [Park] je veliki.
= policija | politi | Hvor er politiet? | Gde je [policija]? | Politiet har nummer 192.
= aerodrom | lufthavn | Er lufthavnen langt væk? | Da li je [aerodrom] daleko?
= hotel | hotel | Mit hotel er tæt på. | Moj [hotel] je blizu.
= levo | til venstre | Banken er til venstre. | Banka je [levo].
= desno | til højre | Stationen er til højre. | Stanica je [desno].
= pravo | ligeud | Gå bare ligeud! (høfligt) | Idite samo [pravo]!

@ dani | reci | Ugedage og tid
K Ugedagene har lille bogstav. «På mandag» er u + dagen. Dage på -a får -u: subota, men u subotu.
S Ugen begynder mandag.
S Sæt u foran, når du siger, hvornår noget sker.
S Dage på -a får -u: sreda, subota og nedelja bliver sredu, subotu og nedelju.
H dansk | dagen | på den dag
R mandag | ponedeljak | u ponedeljak
R tirsdag | utorak | u utorak
R onsdag | sreda | u sredu
R torsdag | četvrtak | u četvrtak
R fredag | petak | u petak
R lørdag | subota | u subotu
R søndag | nedelja | u nedelju
L Før, nu og senere
R prekjuče | i forgårs
R juče | i går
R danas | i dag
R sutra | i morgen
R prekosutra | i overmorgen
R nedelja | uge og søndag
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
13 I går var det lørdag. | [Juče] je bila subota. | Juče er «i går». | Et ord på fire bogstaver, der ender på -e.
14 Vi ses i overmorgen! | Vidimo se [prekosutra]! | Preko er «over», og sutra er «i morgen». | Det er lavet af preko og ordet for «i morgen».
15 Jeg arbejder på onsdag. | Radim u [sredu<sreda]. | Sreda ender på -a og får -u.
16 I dag er det onsdag. | Danas je [sreda]. | Efter «er» står dagen i grundform. | Ordet har med «midten» at gøre, for dagen er midt i ugen.
17 I dag er det lørdag. | Danas je [subota]. | Efter «er» står dagen i grundform: subota. | Det ender på -a og begynder med s.
18 I dag er det søndag. | Danas je [nedelja]. | Nedelja er både «søndag» og «uge». | Ordet betyder også «uge».
19 Ugen har syv dage. | [Nedelja|Sedmica] ima sedam dana. | Nedelja er både «uge» og «søndag». Sedmica betyder kun «uge». | Det samme ord som «søndag».

@ boje | reci | Farver
K Farver er tillægsord og retter sig efter navneordet: crn auto, crna kuća, crno vino.
S Find navneordets køn på det sidste bogstav.
S Hankøn: ingen endelse eller -i. Hunkøn: -a. Intetkøn: -o.
S Foran et hankønsord siger man tit -i: crni auto. Efter «er»: auto je crn.
H | hankøn | hunkøn | intetkøn
R rød | crven | crvena | crveno
R blå | plav | plava | plavo
R grøn | zelen | zelena | zeleno
R gul | žut | žuta | žuto
R sort | crn | crna | crno
R hvid | beo (beli) | bela | belo
R grå | siv | siva | sivo
R brun | braon | braon | braon
R orange | narandžast | narandžasta | narandžasto
R lyserød | roze | roze | roze
R lilla | ljubičast | ljubičasta | ljubičasto
X Crni hleb je dobar. | Det mørke brød er godt.
X Trava je zelena. | Græsset er grønt.
M Beo og beli | Hvid er beo efter «er» ved hankøn og beli foran navneordet. I alle andre former kommer l’et frem: bela, belo.
P Se på navneordets sidste bogstav: konsonant, -a eller -o/-e. Farven retter sig efter det.
M Braon og roze | Braon og roze ændrer sig aldrig: braon torba, braon auto, roze majica.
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
11 Tasken er brun. | Torba je [braon|smeđa]. | Braon har samme form i alle køn. Smeđa betyder det samme. | Det lyder næsten som på dansk og bøjes ikke.
12 Blomsten er lyserød. | Cvet je [roze|ružičast]. | Roze bøjes ikke. | Det minder om rose og bøjes ikke.
13 Min kjole er lilla. | Moja haljina je [ljubičasta<ljubičast]. | Haljina er hunkøn: ljubičasta.
14 Katten er orange. | Mačka je [narandžasta<narandžast]. | Mačka er hunkøn: narandžasta. Ordet kommer af narandža, «appelsin».
15 Æblet er gult. | Jabuka je [žuta<žut]. | Jabuka er hunkøn: žuta.
16 Havet er blåt. | More je [plavo<plav]. | More ender på -e og er intetkøn: plavo.

@ zemlje | reci | Lande og sprog
K «Jeg er fra» er ja sam iz + landet. De fleste lande ender på -a, og det bliver til -e efter iz: Srbija, iz Srbije.
S Sig ja sam iz.
S Skift -a ud med -e i landets navn.
S Sproget er et tillægsord på -ski og skrives med lille.
H land | fra | sprog
R Danska (Danmark) | iz Danske | danski
R Švedska (Sverige) | iz Švedske | švedski
R Norveška (Norge) | iz Norveške | norveški
R Nemačka (Tyskland) | iz Nemačke | nemački
R Engleska (England) | iz Engleske | engleski
R Francuska (Frankrig) | iz Francuske | francuski
R Italija (Italien) | iz Italije | italijanski
R Španija (Spanien) | iz Španije | španski
R Srbija (Serbien) | iz Srbije | srpski
R Hrvatska (Kroatien) | iz Hrvatske | hrvatski
R Bosna (Bosnien) | iz Bosne | bosanski
R Crna Gora (Montenegro) | iz Crne Gore | crnogorski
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
11 Vi kommer fra Italien. | Dolazimo iz [Italije<Italija]. | Efter iz bliver -a til -e: Italija, iz Italije.
12 Er du fra Frankrig? | Da li si iz [Francuske<Francuska]? | Efter iz bliver -a til -e.
13 Jeg taler italiensk. | Govorim [italijanski]. | Sprog ender på -ski og skrives med lille. | Sproget ender på -ski ligesom engleski.
14 Vi er fra Norge. | Mi smo iz [Norveške<Norveška]. | Efter iz bliver -a til -e.

@ veliki-brojevi | reci | Større tal
K Tal fra 13 til 19 er det lille tal + -naest. Tierne er det lille tal + -deset. Mellem tier og ener må man sige i, men det er ikke nødvendigt.
S 13–19: tri + naest = trinaest.
S Tiere: tri + deset = trideset.
S Sæt eneren efter tieren: dvadeset jedan, 21. Ikke «en og tyve».
H tal | serbisk
R 20 | dvadeset
R 21 | dvadeset jedan
R 30 | trideset
R 40 | četrdeset
R 50 | pedeset
R 60 | šezdeset
R 70 | sedamdeset
R 80 | osamdeset
R 90 | devedeset
R 100 | sto
R 100 | sto
L 13 til 19
R 13 | trinaest
R 14 | četrnaest
R 15 | petnaest
R 16 | šesnaest
R 17 | sedamnaest
R 18 | osamnaest
R 19 | devetnaest
L Hundreder
R 100 | sto
R 200 | dvesta
R 300 | trista
R 400 | četiristo
R 500 | petsto
R 600 | šesto
R 700 | sedamsto
R 800 | osamsto
R 900 | devetsto
L Tusinder og millioner
R 1.000 | hiljada
R 2.000 | dve hiljade
R 5.000 | pet hiljada
R 10.000 | deset hiljada
R 100.000 | sto hiljada
R 1.000.000 | milion
L Sat sammen
R 47 | četrdeset sedam
R 135 | sto trideset pet
R 850 | osamsto pedeset
R 1.250 | hiljadu dvesta pedeset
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
13 Skriv tallet | 14 = [četrnaest] | Četiri + naest, men i’erne falder ud: četrnaest.
14 Skriv tallet | 17 = [sedamnaest] | Sedam + naest.
15 Skriv tallet | 19 = [devetnaest] | Devet + naest.
16 Skriv tallet | 21 = [dvadeset jedan|dvadeset i jedan] | Tieren først og så eneren.
17 Skriv tallet | 30 = [trideset] | Tri + deset.
18 Skriv tallet | 47 = [četrdeset sedam|četrdeset i sedam] | Tieren først og så eneren: «fyrre syv».
19 Skriv tallet | 80 = [osamdeset] | Osam + deset.
20 Skriv tallet | 90 = [devedeset] | Devet + deset, men ét t falder ud.
21 Skriv tallet | 200 = [dvesta|dvesto|dve stotine] | Dve + sta. Man siger også dve stotine. | Det begynder med den form af 2, man bruger om hunkøn.
22 Skriv tallet | 400 = [četiristo|četiri stotine] | Fra 400 og op er det tallet + sto.
23 Skriv tallet | 500 = [petsto|pet stotina] | Pet + sto i ét ord.
24 Skriv tallet | 600 = [šesto|šeststo|šest stotina] | Šest + sto bliver til šesto, fordi st ellers stod to gange.
25 Skriv tallet | 700 = [sedamsto|sedam stotina] | Sedam + sto i ét ord.
26 Skriv tallet | 800 = [osamsto|osam stotina] | Osam + sto i ét ord.
27 Skriv tallet | 900 = [devetsto|devet stotina] | Devet + sto i ét ord.
28 Skriv tallet | 135 = [sto trideset pet|sto trideset i pet] | Hundreder, tiere, enere: samme rækkefølge som cifrene.
29 Skriv tallet | 2.000 = [dve hiljade] | Hiljada er hunkøn, derfor dve. Efter 2, 3 og 4 hedder det hiljade. | To ord: «to» om hunkøn og en form af hiljada, der ender på -e.
30 Skriv tallet | 5.000 = [pet hiljada] | Fra 5 og op hedder det hiljada igen. | To ord. Fra 5 og op ender tusind på -a.
31 Skriv tallet | 1.000.000 = [milion|milion dinara] | Milion er hankøn: jedan milion, dva miliona. | Næsten som på dansk.
32 Det koster 250 dinarer. | Košta dvesta [pedeset] dinara. | 200 er dvesta, og 50 er pedeset.

@ osecanja | reci | Hvordan har du det?
K Når du siger, hvordan du har det, retter ordet sig efter, om du er mand eller kvinde: umoran sam (mand), umorna sam (kvinde).
S Mand: ordet ender på en konsonant eller -an.
S Kvinde: ordet ender på -a, og a’et før n falder ud: gladan, gladna.
S Flere: ordet ender på -i: gladni smo.
S Sam kan ikke stå først.
H | mand | kvinde | flere
R træt | umoran | umorna | umorni
R sulten | gladan | gladna | gladni
R tørstig | žedan | žedna | žedni
R syg | bolestan | bolesna | bolesni
R glad | srećan | srećna | srećni
R trist | tužan | tužna | tužni
R klar | spreman | spremna | spremni
R vred | ljut | ljuta | ljuti
X Žedan sam. | Jeg er tørstig. (mand)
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
11 Jeg er tørstig. (kvinde) | [Žedna<žedan] sam. | Kvinde: -a, og a’et før n falder ud.
12 Hvorfor er du trist, Ana? | Zašto si [tužna<tužan], Ana? | Ana er en kvinde: tužna.
13 Min far er vred. | Moj tata je [ljut]. | En far er en mand: ljut, uden endelse.
14 Vi er glade. | [Srećni<srećan] smo. | Flere: -i, og a’et falder ud.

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
= knjiga | bog | Bogen er på bordet. | [Knjiga] je na stolu.
= olovka | blyant, kuglepen | Jeg har ingen blyant. | Nemam [olovku]. | Her er det noget, man har (eller ikke har): -a bliver til -u.
= čaša | glas | Glasset er tomt. | [Čaša] je prazna.
= šolja | kop | Koppen er hvid. | [Šolja] je bela.
= tanjir | tallerken | Tallerkenen er varm. | [Tanjir] je topao.
= nož | kniv | Hvor er kniven? | Gde je [nož]?
= viljuška | gaffel | Gaflen er her. | [Viljuška] je ovde.
= kašika | ske | Skeen er lille. | [Kašika] je mala.
= pasoš | pas | Hvor er mit pas? | Gde je moj [pasoš]?
= kupatilo | badeværelse | Badeværelset er til højre. | [Kupatilo] je desno.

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
= dobro | godt, okay | Okay, det forstår jeg. | [Dobro], razumem. | Dobro bruges hele tiden som «okay».
= ne znam | det ved jeg ikke | Det ved jeg ikke. | [Ne znam].
= gde je toalet | hvor er toilettet | Undskyld, hvor er toilettet? | Izvinite, [gde je toalet]?
= račun, molim | regningen, tak | Regningen, tak! | [Račun, molim]!
= prijatno | velbekomme | Velbekomme! | [Prijatno]!
= vidimo se | vi ses | Vi ses på mandag! | [Vidimo se] u ponedeljak!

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
M Hvorfor brata og mačku? | Det, man har, får tit en endelse: brat bliver til brata, og mačka bliver til mačku. Du skal ikke bruge det endnu. Her øver du kun verbet, og endelserne får deres egen lektion senere.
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
11 I har ikke tid. | [Nemate<nemati] vremena. | (Vi) nemate: -te er «I» og «De».
12 De har ingen børn. | Oni [nemaju<nemati] decu. | De er oni: -ju.
13 Har I en have? | Da li [imate<imati] baštu? | -te er «I» og «De».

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
L De øvrige verber fra øvelserne
R govoriti, tale | govorim, govoriš, govori, govorimo, govorite, govore
R živeti, bo | živim, živiš, živi, živimo, živite, žive
R voleti, elske | volim, voliš, voli, volimo, volite, vole
R želeti, ønske | želim, želiš, želi, želimo, želite, žele
R razumeti, forstå | razumem, razumeš, razume, razumemo, razumete, razumeju
R ići, gå | idem, ideš, ide, idemo, idete, idu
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
13 De arbejder i Beograd. | Oni [rade<raditi] u Beogradu. | Oni er «de»: rade, uden i.
14 Vi bor i København. | [Živimo<živeti] u Kopenhagenu. | (Mi) živimo: -mo er «vi».
15 Hun lærer serbisk. | Ona [uči<učiti] srpski. | Ona er «hun», og den form har ingen ekstra endelse.
16 De taler engelsk. | Oni [govore<govoriti] engleski. | Oni er «de»: govore.
17 Ser du floden? | Da li [vidiš<videti] reku? | -š er «du».

@ bestemt | reci | Et hus, huset: sådan siger man det på serbisk
K Serbisk har hverken «en», «et» eller endelsen -en og -et. Kuća betyder både «hus», «et hus» og «huset». Sammenhængen viser, hvad der menes.
S Sig bare navneordet: kuća.
S Peger du på noget bestemt, så brug taj (hankøn), ta (hunkøn) eller to (intetkøn): ta kuća, «det hus».
S Jedan, jedna og jedno bruges kun, når du mener netop én eller «en eller anden».
H | ubestemt | bestemt | det der
R hankøn | grad (en by) | grad (byen) | taj grad
R hunkøn | knjiga (en bog) | knjiga (bogen) | ta knjiga
R intetkøn | selo (en landsby) | selo (landsbyen) | to selo
X Ovo je hotel. Hotel je star. | Det her er et hotel. Hotellet er gammelt.
X Ta žena je moja sestra. | Den kvinde er min søster.
M Nov og novi | Foran navneordet kan tillægsordet i hankøn vise forskellen: nov auto er «en ny bil», og novi auto er «den nye bil». I daglig tale siger mange novi om begge dele. Ved hunkøn og intetkøn er der ingen forskel i skrift.
P Der er intet ord for «en» eller «et». Peger sætningen på noget («den der»), så har det lille ord tre former. Navneordets sidste bogstav viser, hvilken du skal bruge.
1 Det her er en bog. | Ovo je [knjiga]. | «En» siges ikke. Knjiga er både «bog», «en bog» og «bogen». | Bare navneordet, der betyder «bog».
2 Bogen er ny. | [Knjiga] je nova. | «-en» i bogen siges ikke. Det er det samme ord som i «en bog». | Ordet er det samme, som når du siger «en bog».
3 Det her er et hotel. | Ovo je [hotel|jedan hotel]. | «Et» siges ikke. Jedan hotel er også rigtigt, men så lægger du vægt på, at det er ét. | Ordet er næsten som på dansk.
4 Hotellet er dyrt. | [Hotel] je skup. | «-et» siges ikke. Hotel er hankøn, derfor skup. | Det samme ord, som når du siger «et» foran.
5 Den by er smuk. | [Taj] grad je lep. | Grad ender på en konsonant og er hankøn: taj grad.
6 Det hus er gammelt. | [Ta] kuća je stara. | Kuća ender på -a og er hunkøn: ta kuća.
7 Den landsby er lille. | [To] selo je malo. | Selo ender på -o og er intetkøn: to selo.
8 Den restaurant er god. | [Taj] restoran je dobar. | Restoran ender på en konsonant og er hankøn: taj restoran.
9 Den gade er stille. | [Ta] ulica je mirna. | Ulica ender på -a og er hunkøn: ta ulica.
10 Jeg har kun én søster. | Imam samo [jednu<jedna] sestru. | Her er tallet vigtigt, så det skal med. Sestra er det, du har, og derfor får begge ord -u. | Her er det tallet 1, og det får samme endelse som sestru.

@ mnozina-prva | padezi | Flertal: én by, flere byer
K Endelsen viser, om der er én eller flere. Hankøn får -i, hunkøn skifter -a ud med -e, og intetkøn skifter -o eller -e ud med -a.
S Find kønnet på det sidste bogstav i ental.
S Hankøn: hotel, hoteli. Hunkøn: kuća, kuće. Intetkøn: selo, sela.
S Korte hankønsord får -ovi eller -evi: grad, gradovi; čaj, čajevi.
S «Er» hedder su, når der er flere.
H | én | flere
R hankøn | telefon | telefoni
R hankøn, kort | most | mostovi
R hunkøn | torba | torbe
R intetkøn | pismo | pisma
L Flere ord i flertal
R sto (bord) | stolovi
R sin (søn) | sinovi
R muž (ægtemand) | muževi
R dan (dag) | dani
R jaje (æg) | jaja
R ime (navn) | imena
R pas (hund) | psi
R prijatelj (ven) | prijatelji
X Gradovi su veliki. | Byerne er store.
X Torbe su teške. | Taskerne er tunge.
M Ord, der skifter helt | Čovek (menneske) hedder ljudi i flertal, dete (barn) hedder deca, og brat (bror) hedder braća. Dem lærer man udenad.
M K bliver til c | Ender hankønsordet på -k, bliver det til c foran -i: putnik (passager), putnici.
P Kønnet står i ental: konsonant, -a eller -o/-e. Hver har sin egen endelse i flertal.
1 Hotellerne er dyre. | [Hoteli<hotel] su skupi. | Hotel er hankøn: -i i flertal.
2 Bøgerne er nye. | [Knjige<knjiga] su nove. | Knjiga er hunkøn: -a bliver til -e.
3 Landsbyerne er små. | [Sela<selo] su mala. | Selo er intetkøn: -o bliver til -a. Her ligner flertal et hunkønsord i ental.
4 Byerne er gamle. | [Gradovi<grad] su stari. | Grad er et kort hankønsord, og dem gør man længere: gradovi.
5 Kvinderne er trætte. | [Žene<žena] su umorne. | Žena er hunkøn: -a bliver til -e, og umorne følger med.
6 Vinduerne er store. | [Prozori<prozor] su veliki. | Prozor er hankøn: -i.
7 Gaderne er smukke. | [Ulice<ulica] su lepe. | Ulica er hunkøn: -a bliver til -e.
8 Nøglerne er her. | [Ključevi<ključ] su ovde. | Ključ er kort. Efter č, ć, š, ž og j er det -evi, ikke -ovi: ključevi.
9 Æblerne er røde. | [Jabuke<jabuka] su crvene. | Jabuka er hunkøn: -a bliver til -e.
10 Hvor er billetterne? | Gde su [karte<karta]? | Karta er hunkøn: -a bliver til -e. Og «er» hedder su, fordi der er flere.
11 Menneskene er venlige. | [Ljudi] su ljubazni. | Ljudi er flertal af čovek. Det er et helt andet ord. | Flertal af čovek. Det begynder med lj.
12 Togene er langsomme. | [Vozovi<voz] su spori. | Voz er et kort hankønsord: vozovi.
13 Mine børn sover. | Moja [deca] spavaju. | Deca er flertal af dete. Det er et helt andet ord. | Flertal af dete. Det begynder med d og ender på -a.
14 Bordene er store. | [Stolovi<sto] su veliki. | Sto får l og -ovi: stolovi.
15 Dagene er lange. | [Dani<dan] su dugi. | Dan er et af de få korte ord, der kun får -i.
16 Brevene er korte. | [Pisma<pismo] su kratka. | Pismo er intetkøn: -o bliver til -a.

@ mnozina-pridevi | padezi | Mine nye bøger: flertal hele vejen
K Når navneordet står i flertal, følger «min» og tillægsordet med og får samme endelse: moji novi telefoni, moje nove knjige, moja nova pisma.
S Hankøn flertal: -i. Moji, dobri.
S Hunkøn flertal: -e. Moje, dobre.
S Intetkøn flertal: -a. Moja, dobra.
H | hankøn | hunkøn | intetkøn
R min | moj | moja | moje
R mine | moji | moje | moja
R din | tvoj | tvoja | tvoje
R dine | tvoji | tvoje | tvoja
R vores (én) | naš | naša | naše
R vores (flere) | naši | naše | naša
R god | dobar | dobra | dobro
R gode | dobri | dobre | dobra
X Moje sestre su visoke. | Mine søstre er høje.
X Ovo su naši prijatelji. | Det her er vores venner.
M Moje har to betydninger | Moje dete er «mit barn» (intetkøn ental), og moje sestre er «mine søstre» (hunkøn flertal). Navneordet viser, hvad der er tale om.
P Se på navneordets endelse i flertal: -i, -e eller -a. De andre ord får den samme.
1 Mine venner er her. | [Moji<moj] prijatelji su ovde. | Prijatelji er hankøn flertal: moji.
2 Mine bøger er derhjemme. | [Moje<moj] knjige su kod kuće. | Knjige er hunkøn flertal: moje.
3 Vores børn er små. | [Naša<naš] deca su mala. | Deca betyder «børn», men opfører sig som et ord på -a: naša deca. Det er en undtagelse.
4 Bilerne er gode. | Automobili su [dobri<dobar]. | Hankøn flertal: -i, og a’et i dobar falder ud.
5 Husene er hvide. | Kuće su [bele<beo]. | Hunkøn flertal: bele. L’et kommer frem, når der er en endelse.
6 Landsbyerne er smukke. | Sela su [lepa<lep]. | Intetkøn flertal: -a.
7 Taskerne er tunge. | Torbe su [teške<težak]. | Hunkøn flertal: teške. Težak mister a, og ž bliver til š foran k.
8 De små gader er stille. | [Male<mali] ulice su mirne. | Ulice er hunkøn flertal: male.
9 De nye hoteller er dyre. | [Novi<nov] hoteli su skupi. | Hoteli er hankøn flertal: novi.
10 Mine brødre er høje. | Moja braća su [visoka<visok]. | Braća er flertal af brat, men opfører sig som et ord på -a, ligesom deca. I daglig tale hører man også visoki.
11 Dine sko er smukke. | [Tvoje<tvoj] cipele su lepe. | Cipele er hunkøn flertal: tvoje.
12 Dine forældre er unge. | [Tvoji<tvoj] roditelji su mladi. | Roditelji er hankøn flertal: tvoji.

@ nastavci | padezi | Endelserne på navneord: de første fire
K På serbisk skifter navneordet endelse efter, hvad det laver i sætningen. Det kaldes kasus. Det erstatter tit de små ord, vi bruger på dansk.
S Den, der gør noget, eller det, sætningen handler om: ingen ændring. Kafa je topla.
S Det, du ser, har, vil have eller køber: -a bliver til -u. Želim kafu. Ting i hankøn og intetkøn ændrer sig ikke.
S «I» og «på» et sted: u gradu, u kući, u selu.
S «Fra» og «uden»: iz grada, iz kuće, iz sela.
H | grundform | det, man ser eller vil have | i, på | fra, uden
R hankøn | park | park | u parku | iz parka
R hunkøn | škola | školu | u školi | iz škole
R intetkøn | selo | selo | u selu | iz sela
X Park je veliki. Vidim park. Ja sam u parku. | Parken er stor. Jeg ser parken. Jeg er i parken.
X Kafa bez šećera, molim. | Kaffe uden sukker, tak.
M Navnene på dem | De fire hedder nominativ (grundformen), akkusativ (det, man ser), lokativ (stedet) og genitiv (fra, uden). Du behøver ikke huske navnene endnu. De kommer igen ét ad gangen på A1.
M Mennesker og dyr | Er det en mand eller et dyr, du ser eller har, får hankøn -a: Imam brata. Det er lidt ligesom at sige «fra».
P Spørg, hvad ordet laver: Handler sætningen om det? Er det noget, du ser eller vil have? Er det et sted, du er? Eller kommer noget derfra?
1 Jeg vil gerne have vand. | Želim [vodu<voda]. | Vand er det, du vil have. Voda er hunkøn: -a bliver til -u.
2 Jeg ser byen. | Vidim [grad<grad]. | Byen er det, du ser. Grad er en ting i hankøn, og så er der ingen ændring.
3 Jeg er i byen. | Ja sam u [gradu<grad]. | Byen er stedet, hvor du er. Hankøn får -u efter u.
4 Jeg kommer fra byen. | Dolazim iz [grada<grad]. | Fra er iz, og så får hankøn -a.
5 Bogen er i tasken. | Knjiga je u [torbi<torba]. | Tasken er stedet, hvor bogen er. Hunkøn får -i.
6 Te uden mælk, tak. | Čaj bez [mleka<mleko], molim. | Uden er bez, og så skifter intetkøn -o ud med -a.
7 Jeg har en søster. | Imam [sestru<sestra]. | Søsteren er den, du har. Hunkøn: -a bliver til -u.
8 Vi er i restauranten. | Mi smo u [restoranu<restoran]. | Restauranten er stedet. Hankøn får -u.
9 Hun er i skolen. | Ona je u [školi<škola]. | Skolen er stedet, hvor hun er. Hunkøn får -i.
10 En burek uden kød, tak. | Jedan burek bez [mesa<meso], molim. | Uden er bez, og intetkøn skifter -o ud med -a.
11 Jeg køber brød. | Kupujem [hleb<hleb]. | Brødet er det, du køber. Det er en ting i hankøn, og så er der ingen ændring.
12 Jeg er fra landsbyen. | Ja sam iz [sela<selo]. | Fra er iz, og intetkøn skifter -o ud med -a.

@ koliko-je-sati | reci | Hvad er klokken?
K Man spørger koliko je sati? og svarer med tallet: pet sati. Ordet for «time» skifter efter tallet: jedan sat, dva sata, pet sati.
S 1 og 21: sat. 2, 3, 4, 22, 23 og 24: sata. Resten: sati.
S Halv: pola + den næste time, ligesom på dansk. Pola tri er halv tre.
S Over: timen + i + minutterne. Pet i deset er ti minutter over fem.
S I: minutterne + do + timen. Deset do pet er ti minutter i fem.
H klokken | serbisk
R 6.00 | šest sati
R 6.05 | šest i pet
R 6.15 | šest i petnaest
R 6.20 | šest i dvadeset
R 6.30 | pola sedam
R 6.40 | dvadeset do sedam
R 6.45 | petnaest do sedam
R 6.55 | pet do sedam
L De hele timer
R 1 | jedan sat
R 2 | dva sata
R 3 | tri sata
R 4 | četiri sata
R 5 | pet sati
R 6 | šest sati
R 7 | sedam sati
R 8 | osam sati
R 9 | devet sati
R 10 | deset sati
R 11 | jedanaest sati
R 12 | dvanaest sati
X Već je jedan sat. | Klokken er allerede et.
X Koncert je u osam. | Koncerten er klokken otte.
M På et tidspunkt | «Klokken fem» om noget, der sker, er u pet: Voz ide u pet.
M Tri i po | Tri i po er «tre en halv» og bruges mest om, hvor længe noget varer: Film traje tri i po sata. Nogle siger det også om klokken, og så betyder det 3.30.
M Podne og ponoć | Podne er «middag», og ponoć er «midnat»: u podne, u ponoć.
M 24 timer | I køreplaner står der 17.30: sedamnaest i trideset.
P Endelsen på ordet for «time» afhænger af tallet lige foran: én form efter 1, en anden efter 2, 3 og 4, og en tredje efter resten. Halv siges som på dansk, med den næste time.
1 Hvad er klokken? | Koliko je [sati<sat]? | Efter koliko («hvor mange») bruges den samme form som efter 5.
2 Klokken er to. | Sada je dva [sata<sat]. | Efter 2, 3 og 4 hedder det sata.
3 Klokken er syv. | Sada je sedam [sati<sat]. | Fra 5 og op hedder det sati.
4 Klokken er halv fire. | Sada je pola [četiri]. | Pola četiri er 3.30. Man siger den time, der kommer, ligesom på dansk. | Den samme time, som man siger på dansk.
5 Klokken er halv ni. | Sada je [pola] devet. | Pola er «halv». Pola devet er 8.30, ligesom «halv ni». | Ordet for «halv» begynder med p.
6 Klokken er ti minutter over fem. | Sada je pet i [deset]. | Først timen og så minutterne: «fem og ti». | Skriv minutterne med bogstaver.
7 Toget kører klokken ni. | Voz ide [u] devet. | «Klokken» om et tidspunkt er u. | Et ord på ét bogstav. Det samme som i «på mandag».
8 Klokken er tre. | Sada je tri [sata<sat]. | Efter 3 hedder det sata.
9 Vi ses ved middagstid! | Vidimo se u [podne]! | Podne er «midt på dagen», klokken 12. | Det er lavet af po og dan.
10 Hvornår starter filmen? | [Kada|Kad|U koliko sati] počinje film? | Kada er «hvornår». U koliko sati er «hvad tid». | Spørgeordet begynder med k.
11 Klokken er fem minutter i syv. | Sada je pet [do] sedam. | Do er «til»: «fem til syv». | Et ord på to bogstaver, der betyder «til».
12 Klokken er kvart over seks. | Sada je šest i [petnaest]. | Et kvarter er petnaest minuta, «femten minutter». | Et kvarter har femten minutter.
13 Klokken er et. | Sada je jedan [sat]. | Efter 1 hedder det sat i grundform. | Ordet for «time» i grundform.
14 Klokken er elleve. | Sada je [jedanaest] sati. | Jedanaest er 11: jedan + naest. | Tallet 11.
15 Klokken er tyve minutter i otte. | Sada je dvadeset do [osam]. | Minutterne først, så do og timen: «tyve til otte». | Skriv timen.
16 Klokken er halv et. | Sada je pola [jedan]. | Pola jedan er 12.30, ligesom «halv et». | Den samme time, som man siger på dansk.

@ meseci | reci | Måneder, årstider og fødselsdag
K Månederne ligner de danske og skrives med lille. «I januar» er u januaru: endelsen -u.
S Sæt u foran, og læg -u til: maj, u maju.
S De fire på -bar mister a’et: septembar, u septembru.
S Årstiderne: proleće (forår), leto (sommer), jesen (efterår), zima (vinter).
H måned | serbisk | i måneden
R januar | januar | u januaru
R februar | februar | u februaru
R marts | mart | u martu
R april | april | u aprilu
R maj | maj | u maju
R juni | jun | u junu
R juli | jul | u julu
R august | avgust | u avgustu
R september | septembar | u septembru
R oktober | oktobar | u oktobru
R november | novembar | u novembru
R december | decembar | u decembru
L Årstider
R proleće (forår) | u proleće
R leto (sommer) | leti
R jesen (efterår) | u jesen
R zima (vinter) | zimi
X Rođen sam u martu. | Jeg er født i marts. (mand)
X Leti je toplo. | Om sommeren er det varmt.
M Om sommeren | Leti er «om sommeren» og zimi «om vinteren». Forår og efterår hedder u proleće og u jesen.
M Srećan rođendan! | «Tillykke med fødselsdagen» er srećan rođendan.
P Efter u får måneden -u. Ender den på -bar, falder a’et ud.
1 Det er januar. | Sada je [januar]. | Januar hedder det samme på serbisk. | Næsten som på dansk.
2 Min fødselsdag er i april. | Moj rođendan je u [aprilu<april]. | Efter u får april -u: u aprilu.
3 Min fødselsdag er i september. | Moj rođendan je u [septembru<septembar]. | Septembar mister a’et og får -u: septembru.
4 Vi kommer i juni. | Dolazimo u [junu<jun]. | Jun er juni: u junu. Juli er jul, så lyt godt efter.
5 I december er det koldt. | U [decembru<decembar] je hladno. | Decembar mister a’et og får -u.
6 I august er jeg i Serbien. | U [avgustu<avgust] sam u Srbiji. | August hedder avgust, med v: u avgustu.
7 Det er sommer. | Sada je [leto]. | Leto er «sommer». | Det ender på -o og begynder med l.
8 Vinteren er lang. | [Zima] je duga. | Zima er «vinter» og hunkøn, derfor duga. | Det ender på -a og begynder med z.
9 Foråret er smukt. | [Proleće] je lepo. | Proleće er «forår» og intetkøn, derfor lepo. | Det er lavet af pro og leto.
10 Efteråret er varmt i år. | [Jesen] je topla ove godine. | Jesen er «efterår». Det ender på en konsonant, men er hunkøn, derfor topla. | Det begynder med j og ender på n.
11 Tillykke med fødselsdagen! | Srećan [rođendan]! | Rođendan er «fødselsdag», af rođen (født) og dan (dag). | Det sidste led er dan, «dag».
12 Februar er kort. | [Februar] je kratak. | Februar hedder det samme på serbisk. | Næsten som på dansk.
13 I februar er der sne. | U [februaru<februar] ima snega. | Efter u får måneden -u.
14 Vi rejser i marts. | Putujemo u [martu<mart]. | Marts er mart, og efter u får det -u.
15 Min mor har fødselsdag i maj. | Mamin rođendan je u [maju<maj]. | Maj får -u efter u.
16 I juli er det varmt. | U [julu<jul] je vruće. | Juli er jul: u julu. Juni er jun: u junu.
17 I oktober er jeg i Beograd. | U [oktobru<oktobar] sam u Beogradu. | Oktobar mister a’et og får -u.
18 I november regner det. | U [novembru<novembar] pada kiša. | Novembar mister a’et og får -u.
19 I januar er det koldt. | U [januaru<januar] je hladno. | Januar får -u efter u.
20 Om vinteren er det koldt. | [Zimi] je hladno. | Zimi er «om vinteren» i ét ord, uden u. | Det kommer af ordet for «vinter» og ender på -i.

@ vreme-napolju | reci | Vejret
K Om vejret siger man bare je + ordet: hladno je, «det er koldt». Der er intet ord for «det».
S Sig toplo je, hladno je, lepo je.
S Regn og sne «falder»: pada kiša, pada sneg.
S Vejret hedder vreme. Det betyder også «tid».
X Kakvo je vreme? | Hvordan er vejret?
X Danas je toplo. | I dag er det varmt.
M Ordet først | Je kan ikke stå først. Begynd derfor med hladno: Hladno je. Eller med danas: Danas je hladno.
= vreme | vejr; tid | Vejret er smukt. | [Vreme] je lepo. | Det er intetkøn, selv om det ender på -e: lepo.
= kiša | regn | Det regner. (ordret «regnen falder») | Pada [kiša].
= sneg | sne | Det sner. (ordret «sneen falder») | Pada [sneg].
= sunce | sol | Solen er varm. | [Sunce] je toplo. | Det er intetkøn. C’et læses ts.
= vetar | vind | Vinden er kold. | [Vetar] je hladan.
= oblak | sky | Det er en stor sky. | To je veliki [oblak].
= nebo | himmel | Himlen er grå. | [Nebo] je sivo.
= hladno | koldt | I dag er det koldt. | Danas je [hladno].
= vruće | meget varmt, hedt | Det er hedt i dag. | Danas je [vruće]. | Vruće er varmere end toplo.
= oblačno | overskyet | Det er overskyet i dag. | Danas je [oblačno]. | Det kommer af oblak, «sky».
= sunčano | solrigt | I morgen er det solrigt. | Sutra je [sunčano]. | Det kommer af sunce, «sol».
= kišobran | paraply | Hvor er min paraply? | Gde je moj [kišobran]? | Ordret «regnforsvarer»: kiša + braniti.
= toplo | varmt | Det er varmt udenfor. | Napolju je [toplo].
= magla | tåge | Tågen er tæt. | [Magla] je gusta.
= oluja | storm | Der er storm i aften. | Večeras je [oluja].
= led | is (frosset vand) | Isen er kold. (på søen) | [Led] je hladan. | Led er is på en sø eller i et glas. Is, man spiser, er sladoled.

@ telo | reci | Kroppen, og hvor det gør ondt
K «Jeg har ondt i» er boli me + det, der gør ondt: boli me glava, ordret «hovedet smerter mig». Er der flere ting, hedder det bole me.
S Én ting: boli me glava.
S Flere ting: bole me noge.
S Du behøver ikke sige «min» eller «mit».
H ental | flertal
R oko (øje) | oči
R uvo (øre) | uši
R ruka (hånd, arm) | ruke
R noga (ben, fod) | noge
X Boli me stomak. | Jeg har ondt i maven.
X Bole me leđa. | Jeg har ondt i ryggen.
M Leđa er flertal | Leđa («ryg») er altid flertal på serbisk, ligesom vrata («dør»).
M Ruka og noga | Ruka er både «hånd» og «arm», og noga både «ben» og «fod». Skal det være helt præcist, siger man šaka (hånd) og stopalo (fod).
= glava | hoved | Jeg har ondt i hovedet. | Boli me [glava]. | Hovedet er subjekt: det er det, der gør ondt.
= oko | øje | Mit øje er rødt. | Moje [oko] je crveno.
= oči | øjne | Hun har blå øjne. | Ona ima plave [oči]. | Oči er flertal af oko og hunkøn, derfor plave.
= uvo | øre | Jeg har ondt i øret. | Boli me [uvo|uho]. | Uho hører man også.
= nos | næse | Min næse er kold. | Moj [nos] je hladan.
= usta | mund | Åbn munden! (høfligt) | Otvorite [usta]! | Usta er altid flertal.
= zub | tand | Jeg har ondt i en tand. | Boli me [zub].
= ruka | hånd, arm | Min hånd er kold. | Moja [ruka] je hladna.
= noga | ben, fod | Jeg har ondt i benet. | Boli me [noga].
= stomak | mave | Jeg har ondt i maven i dag. | Danas me boli [stomak].
= leđa | ryg | Jeg har ondt i ryggen i dag. | Danas me bole [leđa]. | Leđa er flertal, derfor bole.
= kosa | hår | Hendes hår er langt. | Njena [kosa] je duga. | Kosa er ental og hunkøn.
= srce | hjerte | Du har et godt hjerte. | Imaš dobro [srce]. | R’et bærer ordet, for der er ingen vokal i den første stavelse.
= lice | ansigt | Dit ansigt er rødt. | Tvoje [lice] je crveno.
= grlo | hals (indeni) | Jeg har ondt i halsen. | Boli me [grlo]. | Grlo er halsen indeni. Udenpå hedder den vrat.
= vrat | hals, nakke | Jeg har ondt i nakken. | Boli me [vrat].
= rame | skulder | Jeg har ondt i skulderen. | Boli me [rame]. | Rame er intetkøn.
= koleno | knæ | Jeg har ondt i knæet. | Boli me [koleno].
= prst | finger, tå | Min finger er kold. | Moj [prst] je hladan. | Prst er både finger og tå.

@ odeca-prva | reci | Tøj
K Tøj er navneord som alle andre: hankøn, hunkøn eller intetkøn. Farven og «min» retter sig efter det: crna jakna, crn kaput.
S Lær ordet med en farve, så husker du kønnet.
S Nogle ting er altid flertal: pantalone (bukser), farmerke (jeans), naočare (briller).
S «Jeg har på» er nosim: nosim crnu jaknu.
X Ova jakna je topla. | Den her jakke er varm.
X Koliko koštaju ove cipele? | Hvad koster de her sko?
M Altid flertal | Pantalone er flertal som på dansk: Pantalone su nove, «bukserne er nye».
= majica | T-shirt | T-shirten er hvid. | [Majica] je bela.
= košulja | skjorte | Min skjorte er blå. | Moja [košulja] je plava.
= pantalone | bukser | Bukserne er sorte. | [Pantalone] su crne. | Altid flertal, derfor su.
= haljina | kjole | Kjolen er smuk. | [Haljina] je lepa.
= suknja | nederdel | Nederdelen er kort. | [Suknja] je kratka.
= jakna | jakke | Hvor er min jakke? | Gde je moja [jakna]?
= kaput | frakke | Frakken er varm. | [Kaput] je topao.
= džemper | sweater | Sweateren er grøn. | [Džemper] je zelen. | Dž læses som i «jeans».
= cipele | sko | Skoene er nye. | [Cipele] su nove. | Ental er cipela, én sko.
= čarape | sokker, strømper | Sokkerne er røde. | [Čarape] su crvene.
= kapa | hue | Huen er lille. | [Kapa] je mala.
= šal | halstørklæde | Halstørklædet er langt. | [Šal] je dugačak.
= naočare | briller | Hvor er mine briller? | Gde su moje [naočare|naočale]? | Altid flertal, derfor su.
= farmerke | jeans | Jeansene er nye. | [Farmerke] su nove. | Altid flertal: su og nove.
= čizme | støvler | Støvlerne er varme. | [Čizme] su tople. | Ental er čizma.
= rukavice | handsker | Hvor er mine handsker? | Gde su moje [rukavice]? | Ordet kommer af ruka, «hånd».
= kaiš | bælte | Bæltet er sort. | [Kaiš] je crn.
= kupaći kostim | badetøj, badedragt | Hvor er min badedragt? | Gde je moj [kupaći kostim|kupaći]? | I daglig tale siger man bare kupaći.
`)
