import { parseTalks } from '../dsl'

// Samtalerne på A2, emne for emne. Formatet er forklaret i dsl.ts. Id'er og replikkernes rækkefølge må ikke ændres.
// Datid i «jeg»-form røber kønnet, så svarene bruger «vi», nutid, fremtid eller en vending uden køn.

export const TOPICS_A2 = ['Fortæl om det, der er sket', 'Planer og løfter', 'På restaurant', 'Butik og service', 'På rejse', 'Hos lægen og på apoteket', 'Bolig og hverdag', 'Mennesker og meninger']

export const TALKS_A2 = [
  ...parseTalks('A2', 'Fortæl om det, der er sket', `
# a2-vikend | Kako je bilo? | Hvordan var det? | Jovana | uvac | Det er mandag. Jovana spørger, hvad du og dine venner lavede i weekenden.
T Ćao! Šta ste radili za vikend? | Hej! Hvad lavede I i weekenden?
C Sig, at I var ved floden Uvac.
R [Bili] smo na Uvcu. | Vi var ved Uvac.
A Na Uvcu. ; Išli smo na Uvac. ; Bili smo na reci Uvac. ; Mi smo bili na Uvcu. ; Za vikend smo bili na Uvcu.
B «Vi var» er formen af biti for flere + det lille ord for «vi». Det lille ord kan ikke stå først.
E Biti hedder i datid bio, bila og for flere bili.
T Nisam nikad bila tamo! Kakav je Uvac? | Der har jeg aldrig været! Hvordan er Uvac?
C Sig, at floden er meget grøn og rolig.
R Reka je veoma zelena i [mirna]. | Floden er meget grøn og rolig.
A Reka je zelena i mirna. ; Veoma je lepo. Reka je zelena i mirna. ; Prelepo je. Reka je zelena i mirna.
B Floden er hunkøn, så begge tillægsord ender på -a.
E Miran mister a'et, når der kommer en endelse: mirna.
T #4 Jeste li videli beloglave supove? | Så I gåsegribbene?
C Sig ja, de fløj over jer.
R Jesmo! [Leteli] su iznad nas! | Ja! De fløj over os!
A Da, leteli su iznad nas! ; Jesmo, mnogo supova!
B Kort svar om «vi», så datid om fuglene: -li og su.
E Leteli er datid flertal af leteti.
T #5 Koliko su veliki? | Hvor store er de?
C Sig, at vingerne er større end et menneske.
R Krila su veća od [čoveka]! | Vingerne er større end et menneske!
A Veći su od mene! ; Ogromni su!
B «Større end» er veći od med genitiv. Krila er intetkøn flertal: -a.
E Čovek bliver til čoveka efter od.
T #6 Neverovatno! Jeste li išli i čamcem? | Utroligt! Sejlede I også i båd?
C Sig ja, og at I var inde i en hule.
R Da, i bili smo u jednoj [pećini]. | Ja, og vi var i en hule.
A Jesmo, do jedne pećine. ; Da, videli smo pećinu.
B «Vi var» er bili smo. «I» med lokativ: -oj og -i.
E Pećina bliver til pećini, fordi I var derinde.
T A kakvo je bilo vreme? | Og hvordan var vejret?
C Sig, at det regnede om lørdagen, men var varmt om søndagen.
R U subotu je [padala] kiša, ali u nedelju je bilo toplo. | Det regnede om lørdagen, men søndag var det varmt.
A U subotu je padala kiša, a u nedelju je bilo toplo. ; Padala je kiša u subotu, ali u nedelju je bilo toplo.
B Regnen er hunkøn: -la. «Det var» er bilo. Det lille je står efter dagen.
E Kiša er hunkøn, derfor padala. «Det var varmt» har intet subjekt, derfor bilo.
T #7 A šta ste radili kad je padala kiša? | Og hvad lavede I, da det regnede?
C Sig, at I spillede kort.
R [Igrali] smo karte. | Vi spillede kort.
A Igrali smo karte i pili čaj. ; Karte!
B Datid om «vi»: -li og smo. Kortene står i akkusativ.
E Igrati karte er «at spille kort».
T #8 Ko je pobedio? | Hvem vandt?
C Sig Ana, som altid!
R Ana, kao i [uvek]! | Ana, som altid!
A Ana je pobedila. ; Naravno, Ana!
B Navnet, så «som også» og ordet for altid.
E Kao i uvek er «som altid».
T Joj! A gde ste spavali? | Åh! Og hvor sov I?
C Sig, at I sov hos en ven.
R [Spavali] smo kod prijatelja. | Vi sov hos en ven.
A Kod prijatelja. ; Kod jednog prijatelja. ; Spavali smo kod jednog prijatelja.
B «Vi sov» i datid: formen på -li + det lille ord for «vi». «Hos» er kod + genitiv.
E Spavati er regelmæssigt: spava- + -li.
T #9 Lepo! A šta ste jeli? | Dejligt! Og hvad spiste I?
C Sig pandekager af boghvede med ost.
R Heljdine [palačinke] sa sirom. | Boghvedepandekager med ost.
A Jeli smo palačinke sa sirom. ; Palačinke i sir.
B Et tillægsord på -e og «pandekager». Sa har instrumentalis.
E Palačinke er flertal af palačinka.
T #10 Mm! Kad ste se vratili? | Mm! Hvornår kom I hjem?
C Sig sent søndag aften.
R Kasno, u nedelju [uveče]. | Sent, søndag aften.
A U nedelju uveče. ; Vratili smo se kasno.
B «Sent» først, så u med akkusativ og «om aftenen».
E Uveče er «om aftenen».
T #11 Zato danas piješ treću kafu! | Det er derfor, du drikker din tredje kop kaffe i dag!
C Sig ja, men det var det værd.
R Da, ali [vredelo] je! | Ja, men det var det værd!
A Tačno, ali vredelo je! ; Da, ali bilo je lepo!
B «Ja, men» og så datid i intetkøn: -lo je.
E Vredelo je er «det var det værd».
T #12 Imaš li slike? | Har du billeder?
C Sig ja, du sender dem i aften.
R Imam, [poslaću] ti ih večeras. | Ja, jeg sender dem til dig i aften.
A Da, poslaću ti ih. ; Imam sto slika!
B Fremtid i ét ord med -ću. Så «dig» i dativ og «dem».
E Poslaću kommer af poslati: «jeg vil sende».
T #13 Jedva čekam! Kad idete opet? | Jeg glæder mig! Hvornår tager I af sted igen?
C Sig til foråret.
R Na [proleće], nadam se. | Til foråret, håber jeg.
A Na proleće. ; Možda na proleće.
B «Til foråret» er na med akkusativ. Så «håber jeg».
E Proleće er «forår».
Z Onda idem i ja! | Så tager jeg med!
! Uvac er kendt for sine bugtninger og for en stor gribbeart, beloglavi sup.

# a2-kasnjenje | Zašto kasniš? | Hvorfor kommer du for sent? | Nikola | kisna-ulica | Du skulle mødes med Nikola for en halv time siden. Det regner.
T Gde si? Čekam te pola sata! | Hvor er du? Jeg har ventet på dig i en halv time!
C Undskyld, og sig, at bussen ikke kom.
R Izvini! Autobus nije [došao]. | Undskyld! Bussen kom ikke.
A Izvini, autobus nije došao. ; Izvini! Nije došao autobus. ; Izvini, molim te! Autobus nije došao.
B «Kom ikke» er nije + datidsformen. Bussen er hankøn.
E Doći er uregelmæssigt: došao, došla, došli. Bussen er hankøn.
T Opet? A zašto nema ni poziva ni poruke? | Igen? Og hvorfor hverken et opkald eller en besked?
C Sig, at din telefon er løbet tør for strøm.
R Telefon mi se [ispraznio]. | Min telefon er løbet tør for strøm.
A Ispraznio mi se telefon. ; Baterija mi se ispraznila. ; Ispraznila mi se baterija. ; Nemam bateriju.
B Serbisk siger «telefonen har tømt sig for mig»: mi og se står på anden plads.
E Isprazniti se er «blive tom»: telefonen er hankøn, derfor -o.
T Dobro, dobro. Jesi li bar poneo kišobran? | Okay, okay. Har du i det mindste taget en paraply med?
C Sig nej, du er helt våd.
R Nisam! Jakna mi je [potpuno] mokra. | Nej! Min jakke er helt våd.
A Nisam! Skroz sam mokar. ; Nisam! Potpuno sam mokra. ; Ne! Sve je mokro!
B Et kort nej i datid er nisam. Så jakken, «mig er» og «helt våd» i hunkøn.
E Potpuno er «helt». Skroz betyder det samme i daglig tale.
T #4 Uđi brzo! Šta se desilo sa autobusom? | Kom hurtigt ind! Hvad skete der med bussen?
C Sig, at den gik i stykker på broen.
R [Pokvario] se na mostu. | Den gik i stykker på broen.
A Autobus se pokvario. ; Pokvario se!
B Datid om en ting i hankøn: -o. Det lille se på plads nummer to.
E Pokvariti se er «gå i stykker».
T #5 Ozbiljno? I šta ste uradili? | Seriøst? Og hvad gjorde I?
C Sig, at alle gik til fods i regnen.
R Svi smo išli [peške] po kiši. | Vi gik alle sammen i regnen.
A Išli smo peške. ; Peške, po kiši!
B «Alle vi gik» er svi smo išli. Så «til fods» og «i regnen».
E Po kiši er «i regnvejr», peške «til fods».
T #6 A taksi? | Hvad med en taxa?
C Sig, at der ikke var nogen ledig.
R Nije bilo [slobodnih]. | Der var ingen ledige.
A Nije bilo taksija. ; Nema slobodnih kad pada kiša!
B «Der var ikke» er nije bilo med genitiv, her i flertal på -ih.
E Slobodnih er «af ledige», nemlig taxaer.
T Evo peškir. I naručio sam ti čaj. | Her er et håndklæde. Og jeg har bestilt te til dig.
C Sig tak, og at du betaler i dag.
R Hvala ti! Danas ja [plaćam]. | Tak! I dag betaler jeg.
A Hvala! Danas plaćam ja. ; Hvala! Ja plaćam danas. ; Hvala, danas ja častim. ; Hvala ti! Ja častim!
B Ja er med for at lægge tryk på «jeg».
E Plaćati: plaćam. Man kan også sige ja častim, «jeg giver».
T #7 Važi! Samo, film je već počeo. | Aftale! Men filmen er allerede begyndt.
C Sig, at du er ked af det, og spørg, om der er en senere.
R Žao mi je! Da li ima jedan [kasnije]? | Jeg er ked af det! Er der en senere?
A Izvini! Ima li nešto kasnije? ; Joj! A kasnije?
B «Jeg er ked af det» er žao mi je. Så «er der en» og «senere».
E Kasnije er «senere», af kasno.
T #8 Ima, u devet. | Ja, klokken ni.
C Sig fint, og at du køber billetterne.
R Odlično! Ja ću [kupiti] karte. | Fint! Jeg køber billetterne.
A Super! Ja kupujem karte! ; Odlično, kupiću karte!
B Fremtid med «jeg» foran: ja ću og grundformen.
E Kupiti står i grundform efter ću.
T #9 A ja kokice. Hoćeš li moj džemper? Suv je. | Og jeg popcorn. Vil du låne min sweater? Den er tør.
C Sig tak, og at du giver den tilbage i morgen.
R Hvala! [Vratiću] ti ga sutra. | Tak! Jeg giver dig den tilbage i morgen.
A Hoću, hvala! ; Hvala ti! Vraćam ti ga sutra.
B Fremtid i ét ord på -iću. Så «dig» og «den».
E Vratiću kommer af vratiti: «jeg giver tilbage».
T #10 Ne žuri. Iskreno, i ja sam danas zakasnio! | Det haster ikke. Helt ærligt, jeg kom også for sent i dag!
C Spørg hvor meget.
R Stvarno? [Koliko]? | Virkelig? Hvor meget?
A Ti? Koliko? ; Koliko si zakasnio?
B To korte spørgsmål på hver ét ord.
E Koliko er «hvor meget».
T #11 Dvadeset minuta … | Tyve minutter …
C Sig, at han så kun har ventet i ti minutter!
R Znači, čekaš me samo [deset] minuta! | Altså har du kun ventet på mig i ti minutter!
A Onda me čekaš deset minuta! ; A kažeš «pola sata»!
B «Altså» er znači. Så «du venter på mig kun» og tallet.
E 30 minus 20 er 10: deset.
T #12 Dobro, dobro! Onda delimo račun? | Okay, okay! Så deler vi regningen?
C Sig nej, teen betaler han!
R Ne, čaj sada [plaćaš] ti! | Nej, teen betaler du nu!
A Ne! Ti plaćaš čaj! ; Ne, sada plaćaš ti!
B «Nej», det, der betales, «nu», verbet og til sidst «du» med tryk.
E Plaćaš er «du betaler». Ti til sidst giver tryk.
Z E, tako mi i treba! Pij dok je vruć. | Ja, det har jeg godt af! Drik, mens den er varm.
! Izvini er til en ven. Til en, du siger De til, er det izvinite.

# a2-detinjstvo | Kad sam bio mali | Da jeg var lille | Deda Stevan | sljive | Markos bedstefar fortæller om gamle dage. Han siger du, og du siger Vi (De).
T Kad sam bio mali, živeli smo na selu. | Da jeg var lille, boede vi på landet.
C Spørg, hvor mange søskende han havde.
R Koliko braće i sestara ste [imali]? | Hvor mange brødre og søstre havde De?
A A koliko ste braće i sestara imali? ; Da li ste imali braću i sestre? ; Jeste li imali braću i sestre?
B Efter koliko står genitiv: braće i sestara. Med Vi ender datid på -li.
E Høfligt De har altid flertal i datid: imali.
T Trojicu braće! Imali smo krave, šljive i jedan bicikl. | Tre brødre! Vi havde køer, blommer og én cykel.
C Spørg, hvem der kørte på cyklen.
R Ko je [vozio] bicikl? | Hvem kørte på cyklen?
A A ko je vozio bicikl? ; A ko ga je vozio? ; Ko ga je vozio?
B Ko har altid verbet i «han»-formen, også i datid.
E Voziti er «køre»: ko je vozio. Cyklen er det, man kører, uden præposition.
T Najstariji, naravno! A mi smo trčali za njim. | Den ældste, selvfølgelig! Og vi andre løb efter ham.
C Sig, at det er en smuk historie.
R To je [lepa] priča. | Det er en smuk historie.
A Lepa priča! ; Kako lepa priča! ; Baš lepa priča. ; To je baš lepa priča.
B To je + tillægsord + navneord. Historien er hunkøn.
E Priča er «historie» og hunkøn: lepa.
T Hoćeš li da vidiš stare slike? | Vil du se gamle billeder?
C Sig ja, meget gerne.
R Da, veoma [rado]! | Ja, meget gerne!
A Da, vrlo rado! ; Veoma rado! ; Vrlo rado! ; Hoću, veoma rado! ; Naravno, vrlo rado!
B «Gerne» er ét ord og har «meget» foran.
E Rado er «gerne». Det bruges, når man siger ja med glæde.
T #4 Evo, ovo je naša kuća. | Se, det her er vores hus.
C Sig, at huset var lille.
R Kuća je bila [mala]! | Huset var lille!
A Bila je mala! ; Mala kuća!
B Datid om et ord i hunkøn: je bila. Tillægsordet ender også på -a.
E Mala retter sig efter kuća.
T #5 Mala, ali puna! Svi smo spavali u jednoj sobi. | Lille, men fuld! Vi sov alle i ét værelse.
C Spørg, hvem pigen på billedet er.
R A ko je ova [devojčica]? | Og hvem er den her pige?
A Ko je devojčica? ; A ko je ovo?
B «Hvem er den her» i hunkøn: ova.
E Devojčica er en lille pige, devojka en ung kvinde.
T #6 To je moja sestra Ruža. | Det er min søster Ruža.
C Spørg, hvad hun holder i hånden.
R Šta [drži] u ruci? | Hvad holder hun i hånden?
A A šta drži? ; Šta to drži u ruci?
B «Hvad holder» og «i hånden» med lokativ.
E Ruka bliver til ruci i lokativ: k bliver til c.
T #7 Pile! Stalno je nosila piliće. | En kylling! Hun gik altid rundt med kyllinger.
C Spørg, hvordan de kom i skole.
R Ha! Kako ste [išli] u školu? | Ha! Hvordan kom I i skole?
A A kako ste išli u školu?
B Datid om «I»: ste og -li. Skolen i akkusativ.
E Išli er datid flertal af ići.
T #8 Peške, pet kilometara, i leti i zimi. | Til fods, fem kilometer, både sommer og vinter.
C Spørg, om også når det sneede.
R I kad je padao [sneg]? | Også når det sneede?
A I po snegu? ; Čak i kad je padao sneg?
B «Også når» er i kad. Sne «falder» på serbisk.
E Sneg er hankøn: sneg je padao.
T #9 Naravno! A u školi smo ložili peć. | Selvfølgelig! Og på skolen fyrede vi i ovnen.
C Spørg, om han kunne lide skolen.
R Da li ste [voleli] školu? | Kunne De lide skolen?
A A da li ste voleli školu?
B Høfligt spørgsmål i datid: ste og -li.
E Voleli er datid flertal af voleti, fordi man siger Vi.
T #10 Ne baš. Ali voleo sam jednu devojčicu iz prve klupe! | Ikke just. Men jeg var vild med en pige på forreste række!
C Spørg, hvad hun hed.
R Kako se [zvala]? | Hvad hed hun?
A A kako se zvala? ; Kako se zvala devojčica?
B Det kendte spørgsmål i datid om en kvinde: -la.
E Zvala se er «hun hed», af zvati se.
T #11 Mira. I danas se tako zove! | Mira. Det hedder hun også i dag!
C Gæt: er det bedstemor Mira?
R To je [baka] Mira?! | Er det bedstemor Mira?!
A Baka Mira?! ; Naša baka Mira?
B Sig det som en almindelig sætning med spørgende tone.
E Baka er «bedstemor».
T #12 Tako je! Šezdeset godina zajedno. | Præcis! Tres år sammen.
C Sig, at det er en endnu smukkere historie.
R To je još [lepša] priča! | Det er en endnu smukkere historie!
A Još lepša priča! ; Kako romantično!
B «Endnu» er još. Højere grad af lep ender på -ši, her i hunkøn.
E Lepša er «smukkere» i hunkøn.
Z Jeste! A sada hajde, Mira čeka sa kolačima! | Ja! Og kom så, Mira venter med kager!
! Trojica er «tre mænd». Om mænd har serbisk særlige ord for antal: dvojica, trojica.

# a2-nesreca | Šta se desilo? | Hvad er der sket? | Komšinica Jasna | prelaz | Du kommer haltende hjem med en bandage på foden. Jasna møder dig i opgangen. I siger Vi (De).
T Gospode! Šta se desilo? | Du godeste! Hvad er der sket?
C Sig, at det er en dum historie med en cykel.
R Glupa priča sa [biciklom]. | En dum historie med en cykel.
A To je glupa priča sa biciklom. ; To je glupa priča s biciklom. ; Pad s bicikla. ; Mala nesreća sa biciklom.
B «Med» er sa + instrumentalis.
E Bicikl er hankøn: instrumentalis på -om.
T #4 Ispričajte mi! Gde se to desilo? | Fortæl! Hvor skete det?
C Sig ude på Ada, ved søen.
R Na Adi, pored [jezera]. | På Ada, ved søen.
A Na Adi. ; Pored jezera, na Adi.
B Na har lokativ, pored har genitiv.
E Jezero bliver til jezera efter pored.
T #5 I šta je bilo? | Og hvad skete der?
C Sig, at en hund løb ud på stien.
R Jedan pas je istrčao na [stazu]. | En hund løb ud på stien.
A Pas je istrčao na stazu. ; Jedan pas!
B Datid i hankøn: je istrčao. Retning har akkusativ: -u.
E Staza bliver til stazu, fordi hunden løb derud.
T #6 Joj! Da li je pas dobro? | Åh! Er hunden okay?
C Sig ja, der skete ikke noget med hunden.
R Da, [psu] nije bilo ništa! | Ja, der skete ikke hunden noget!
A Da, pas je dobro! ; Psu nije ništa!
B «Hunden» står i dativ, så «var ikke» og «intet».
E Psu er dativ af pas.
T #7 A vlasnik? | Og ejeren?
C Sig, at han undskyldte og ringede efter en taxa.
R [Izvinio] se i pozvao taksi. | Han undskyldte og ringede efter en taxa.
A Izvinio se. ; Bio je ljubazan i pozvao taksi.
B To verber i datid om en mand, begge på -o.
E Izviniti se er «at undskylde».
T Da li Vas mnogo boli? | Gør det meget ondt?
C Sig, at foden stadig gør ondt, men mindre end i går.
R [Noga] me još boli, ali manje nego juče. | Foden gør stadig ondt, men mindre end i går.
A Boli me još, ali manje nego juče. ; Još me boli noga, ali manje nego juče. ; Boli, ali manje nego juče.
B Foden er subjekt, og me (akkusativ) står på anden plads. «End» foran et tidsord er nego.
E Noga er både «ben» og «fod». Den er subjekt: grundform.
T Jeste li bili kod lekara? | Har De været hos lægen?
C Sig ja, og at det ikke er brækket.
R Jesam. Nije [slomljena]. | Ja. Den er ikke brækket.
A Da. Nije slomljena. ; Jesam, nije slomljena. ; Da, jesam. Noga nije slomljena.
B Et kort ja i datid er jesam. Foden er hunkøn.
E Slomljen er «brækket», og foden er hunkøn: -a.
T #8 Hvala bogu! A šta je lekar rekao? | Gudskelov! Og hvad sagde lægen?
C Sig, at du skal hvile i en uge.
R Moram da [mirujem] nedelju dana. | Jeg skal holde mig i ro i en uge.
A Da mirujem nedelju dana. ; Moram da odmaram.
B «Jeg skal» er moram da. Så verbet i jeg-form.
E Mirovati er «holde sig i ro»: mirujem.
T #9 A posao? | Og arbejdet?
C Sig, at du vil arbejde hjemmefra.
R [Radiću] od kuće. | Jeg arbejder hjemmefra.
A Mogu da radim od kuće.
B Fremtid i ét ord med -ću. «Hjemmefra» er to ord.
E Radiću kommer af raditi.
T #10 A lift opet ne radi! | Og elevatoren er i stykker igen!
C Sig, at du derfor ikke går ud.
R Zato neću [izlaziti]. | Derfor går jeg ikke ud.
A Znam! Zato ostajem kod kuće. ; Zato neću izlaziti iz stana.
B «Derfor» er zato. Nægtet fremtid er neću og grundformen.
E Izlaziti er «gå ud».
T Nema problema! Ja ću Vam kupiti hleb i mleko. | Ikke noget problem! Jeg skal nok købe brød og mælk til Dem.
C Sig, at hun virkelig er den bedste nabo.
R Vi ste stvarno [najbolja] komšinica! | De er virkelig den bedste nabo!
A Stvarno ste najbolja komšinica! ; Vi ste najbolja komšinica! ; Hvala Vam! Vi ste najbolja komšinica!
B «Den bedste» er naj- + «bedre». Naboen er en kvinde: -a.
E Dobar bliver til bolji og najbolji, og i hunkøn najbolja.
T #11 Ma hajde! Treba li Vam još nešto? | Ih, hold da op! Har De brug for mere?
C Sig måske en god bog.
R Možda neka dobra [knjiga]. | Måske en god bog.
A Možda jedna knjiga. ; Da, neka knjiga.
B «Måske» og så «en eller anden god» i hunkøn.
E Knjiga er det, man har brug for, så den står i grundform.
T #12 Imam krimić! Ne mogu da prestanem da čitam. | Jeg har en krimi! Jeg kan ikke holde op med at læse.
C Spørg, om du må låne den.
R Mogu li da ga [pozajmim]? | Må jeg låne den?
A Super! Mogu li da ga pozajmim? ; Može! Hvala!
B «Må jeg» + da + «den» + verbet i jeg-form.
E Pozajmim er «jeg låner».
T #13 Naravno! A šta ćete sa biciklom? | Selvfølgelig! Og hvad gør De med cyklen?
C Sig, at den bliver i kælderen til foråret!
R [Ostaće] u podrumu do proleća! | Den bliver i kælderen til foråret!
A Biće u podrumu! ; Neću ga voziti do proleća!
B Fremtid om «den»: -će. «I kælderen» i lokativ.
E Ostaće kommer af ostati, «at blive».
Z Pametno! Samo Vi odmarajte. | Klogt! De skal bare hvile Dem.
! Ma hajde siges, når man afviser en ros: «årh, hold nu op».
`),
  ...parseTalks('A2', 'Planer og løfter', `
# a2-leto | Letovanje | Sommerferien | Milica | avion | Det er juni, og Milica spørger til sommeren.
T Gde ćete ići na leto? | Hvor skal I hen til sommer?
C Sig, at I skal til havet, til Grækenland.
R Ići ćemo na [more], u Grčku. | Vi skal til havet, til Grækenland.
A Na more, u Grčku. ; U Grčku, na more. ; Idemo na more, u Grčku. ; Mi ćemo ići na more, u Grčku.
B Verbet på -ći står for sig selv, og «vi vil» kommer efter. Begge steder er akkusativ.
E More er intetkøn. Man tager na more og u Grčku.
T #4 Divno! Kako ćete putovati? | Skønt! Hvordan rejser I?
C Sig i bil.
R [Autom], to je dug put. | I bil, det er en lang tur.
A Kolima. ; Ići ćemo autom.
B «I bil» er instrumentalis på -om uden præposition.
E Auto bliver til autom.
T #5 Zar nije naporno? | Er det ikke anstrengende?
C Sig, at I vil overnatte i Solun (Thessaloniki).
R [Spavaćemo] jednu noć u Solunu. | Vi sover en nat i Thessaloniki.
A Ne, spavaćemo u Solunu. ; Stajemo u Solunu.
B Fremtid om «vi» ender på -ćemo. Byen i lokativ.
E Spavaćemo kommer af spavati.
T #6 Solun je super! Šta ćete raditi tamo? | Thessaloniki er super! Hvad vil I lave dér?
C Sig, at I vil spise fisk og gå tur.
R [Ješćemo] ribu i šetati. | Vi vil spise fisk og gå tur.
A Ješćemo ribu! ; Šetaćemo pored mora.
B Jesti har en særlig form i fremtid: š og ć mødes.
E Jesti bliver til ješćemo: «vi vil spise».
T Blago vama! Koliko dugo ćete ostati na moru? | Hvor er I heldige! Hvor længe bliver I ved havet?
C Sig, at I bliver i ti dage.
R [Ostaćemo] deset dana. | Vi bliver i ti dage.
A Deset dana. ; Ostajemo deset dana. ; Mi ćemo ostati deset dana.
B Verbet står først: fjern -ti, og sæt «vi vil» på. Tidsrummet har ingen præposition.
E Ostati: osta- + ćemo. I ét ord, når det står først.
T #7 Gde ćete spavati? | Hvor skal I bo?
C Sig i en lille lejlighed tæt på stranden.
R U malom apartmanu blizu [plaže]. | I en lille ferielejlighed tæt på stranden.
A Imamo apartman blizu plaže.
B Lokativ i hankøn: -om, -u. Blizu har genitiv.
E Plaža bliver til plaže efter blizu.
T #8 Da li ima klimu? | Har den aircondition?
C Sig ja, og også en stor terrasse.
R Ima, i veliku [terasu]. | Ja, og en stor terrasse.
A Da, i terasu! ; Ima klimu i terasu.
B Det, den har, står i akkusativ hunkøn: -u, -u.
E Terasa bliver til terasu.
T A ko će čuvati mačku? | Og hvem skal passe katten?
C Spørg, om hun vil.
R Da li [hoćeš] ti? | Vil du?
A Hoćeš li ti? ; Hoćeš ti? ; Možda ti? ; A da li hoćeš ti? ; Možeš li ti?
B Her er «vil» et rigtigt ønske, så brug den fulde form af verbet, ikke kun ćeš.
E Hoćeš er «du har lyst, du vil». Ćeš alene er kun fremtid.
T Ja? Pa dobro, ali donesite mi maslinovo ulje! | Mig? Nå ja, men tag olivenolie med til mig!
C Lov, at I tager to flasker med.
R Doneću ti dve [flaše]! | Jeg tager to flasker med til dig!
A Donećemo ti dve flaše! ; Obećavam! Dve flaše! ; Važi, doneću ti dve flaše! ; Važi, dve flaše!
B «Tage med hertil» er doneti, og «til dig» er ti. Efter to får hunkøn -e.
E Flaša er hunkøn, og efter 2, 3 og 4 er endelsen -e.
T #9 Dogovoreno! Šta mačka jede? | Aftalt! Hvad spiser katten?
C Sig fisk, men ikke hver dag.
R Ribu, ali ne [svaki] dan. | Fisk, men ikke hver dag.
A Voli ribu. ; Ribu i meso.
B Fisken er det, den spiser: akkusativ. Så «men ikke hver dag».
E Svaki dan er «hver dag».
T #10 A gde spava? | Og hvor sover den?
C Sig, at den vil sove på hendes pude!
R Spavaće na tvom [jastuku]! | Den vil sove på din pude!
A Na tvom jastuku! ; U tvom krevetu!
B Fremtid om «den»: -će. Na med lokativ i hankøn.
E Jastuk bliver til jastuku.
T #11 Molim?! | Hvadbehar?!
C Sig, at du laver sjov, og at den har en kurv.
R [Šalim] se! Ima svoju korpu. | Jeg laver sjov! Den har sin egen kurv.
A Šalim se! Spava u korpi.
B «Jeg laver sjov» har altid se. Så «har» og «sin egen» i akkusativ.
E Šalim se er «jeg laver sjov».
T #12 Uf! A ako nešto ne bude u redu? | Puh! Og hvis der er noget galt?
C Sig, at hun bare skal ringe til dig.
R Samo me [pozovi]! | Bare ring til mig!
A Pozovi me! ; Zovi me odmah!
B «Bare mig» og så bydeform til én.
E Pozovi er «ring!», af pozvati.
T #13 Hoću. A ja ću letovati na balkonu! | Det gør jeg. Og jeg holder ferie på altanen!
C Sig, at altanen har den bedste udsigt!
R Ali balkon ima [najbolji] pogled! | Men altanen har den bedste udsigt!
A Tvoj balkon je super! ; Balkon ima lep pogled!
B «Men altanen har» og højeste grad: naj- foran bolji.
E Najbolji er «den bedste» i hankøn.
T #14 Tačno! I mačku! | Det er rigtigt! Og en kat!
C Sig, at du så også tager en gave med.
R Onda ću ti doneti i [poklon]! | Så tager jeg også en gave med til dig!
A Doneću ti i poklon! ; Onda dobijaš i poklon!
B Onda på plads et, så ću og «dig». Grundformen kommer bagefter.
E Poklon er «gave».
Z Sad već zvuči kao letovanje! | Nu lyder det efterhånden som en ferie!
! Blago vama er «hvor er I heldige», og det siges uden misundelse. Til én ven siger man blago tebi.

# a2-selidba | Pomoć oko selidbe | Hjælp til flytning | Stefan | zgrada | Stefan skal flytte på lørdag og ringer til dig.
T Ej, imaš li vremena u subotu? Selim se. | Hej, har du tid på lørdag? Jeg skal flytte.
C Sig, at du hjælper ham.
R Naravno, [pomoći] ću ti. | Selvfølgelig, jeg hjælper dig.
A Pomoći ću ti. ; Naravno! Pomoći ću ti. ; Naravno da ću ti pomoći. ; Da, pomoći ću ti.
B Verbet på -ći beholder hele grundformen. Ću og ti kommer bagefter.
E Pomoći + dativ: pomoći ću ti, «jeg vil hjælpe dig».
T Spasio si me! Mogu li da računam i na tvoj auto? | Du redder mig! Kan jeg også regne med din bil?
C Sig, at du ikke har bil, men at du spørger Ana.
R Nemam auto, ali [pitaću] Anu. | Jeg har ingen bil, men jeg spørger Ana.
A Nemam auto, ali ću pitati Anu. ; Nemam kola, ali pitaću Anu. ; Nemam, ali pitaću Anu. ; Nemam kola, ali ću pitati Anu.
B Efter ali kan verbet stå først med endelsen på. Ana er den, du spørger: akkusativ.
E Pitati: pita- + ću. Man «spørger nogen» uden præposition.
T #4 Pitaj je, molim te! Ona ima kombi, zar ne? | Spørg hende, vær sød! Hun har en varevogn, ikke?
C Sig ja, og at hun gerne vil køre.
R Da, i voli da [vozi]. | Ja, og hun kan lide at køre.
A Ima, pitaću je! ; Da, kombi je njen.
B «Hun kan lide at» er voli da og verbet om «hun».
E Vozi er «hun kører».
T Super. Nemam mnogo stvari. Samo klavir. | Super. Jeg har ikke mange ting. Kun et klaver.
C Spørg forbavset, om han sagde klaver.
R Molim? [Rekao] si klavir? | Hvadbehar? Sagde du klaver?
A Klavir?! ; Šta si rekao? Klavir? ; Molim? Klavir? ; Jesi li rekao klavir?
B Molim med spørgsmålstegn er «hvadbehar». Stefan er en mand: -o.
E Reći er uregelmæssigt: rekao, rekla.
T Šalim se! Samo knjige i jedan krevet. | Jeg laver sjov! Kun bøger og en seng.
C Sig, at du kommer klokken ni.
R Dobro, [dolazim] u devet. | Godt, jeg kommer klokken ni.
A Doći ću u devet. ; U redu, dolazim u devet. ; Dobro, doći ću u devet. ; Važi, doći ću u devet.
B Om en aftale kan man bruge nutid, ligesom på dansk.
E Dolaziti: dolazim. Doći ću u devet betyder det samme.
T #5 Važi! Nova adresa je na četvrtom spratu. | Okay! Den nye adresse er på fjerde sal.
C Spørg, om der er en elevator.
R Da li zgrada ima [lift]? | Har bygningen elevator?
A Ima li lift? ; A lift?
B «Har bygningen» og så ordet i akkusativ, der ser ud som grundformen.
E Lift er «elevator».
T #6 Ima, ali krevet ne može da stane. | Ja, men sengen kan ikke være der.
C Sig, at I så bærer den op.
R Onda ćemo ga [nositi]. | Så bærer vi den.
A Nosićemo ga! ; Onda ga nosimo.
B Onda, så ćemo og «den». Grundformen til sidst.
E Nositi er «at bære».
T #7 Hvala! Imaš li rukavice? | Tak! Har du handsker?
C Sig ja, du tager to par med.
R Imam, [doneću] dva para. | Ja, jeg tager to par med.
A Da, doneću ih. ; Imam dva para!
B «Jeg har», så fremtid i ét ord, tallet og «par».
E Doneću kommer af doneti, «at tage med».
T #8 Super! Samo nemam dovoljno kutija. | Super! Jeg har bare ikke nok kasser.
C Sig, at man kan få kasser i butikken.
R Možeš da ih dobiješ u [prodavnici]. | Dem kan du få i butikken.
A Pitaj u prodavnici! ; U prodavnici ih uvek ima.
B «Du kan» + da + «dem» + «får». Stedet i lokativ.
E Prodavnica bliver til prodavnici.
T #9 Dobra ideja! Pitaću ih večeras. | God idé! Jeg spørger dem i aften.
C Spørg, hvorfor han flytter.
R A zašto se [seliš]? | Og hvorfor flytter du?
A Zašto se uopšte seliš? ; Zašto se seliš?
B «Og hvorfor» + se + verbet om du.
E Seliti se er «at flytte».
T #10 Stanodavac prodaje stan. | Udlejeren sælger lejligheden.
C Sig, at det er du ked af.
R Baš mi je [žao]! | Det er jeg virkelig ked af!
A Žao mi je! ; Joj, žao mi je!
B «Mig er det virkelig ondt»: baš, mi, je og et lille ord.
E Žao mi je er «jeg er ked af det».
T #11 Nemoj! Novi stan ima terasu i niža je kirija! | Nej da! Den nye lejlighed har terrasse, og huslejen er lavere!
C Sig tillykke, og spørg, hvem der ellers hjælper.
R Onda čestitam! Ko još [pomaže]? | Så tillykke! Hvem hjælper ellers?
A Čestitam! Ko još dolazi? ; Bravo! Ko još pomaže?
B «Så tillykke», og så «hvem ellers» og verbet om én.
E Pomaže er «hjælper».
T #12 Nikola, ako se probudi! | Nikola, hvis han vågner!
C Sig, at du ringer til ham klokken otte.
R [Zvaću] ga u osam! | Jeg ringer til ham klokken otte!
A Ja ću ga probuditi! ; Pozvaću ga u osam.
B Fremtid i ét ord på -aću, så «ham».
E Zvaću kommer af zvati.
T #13 Genijalno! Posle selidbe pečemo roštilj! | Genialt! Efter flytningen griller vi!
C Sig, at du så vil arbejde hurtigt!
R Onda ću raditi [brzo]! | Så vil jeg arbejde hurtigt!
A Super! Onda brzo radimo! ; Roštilj? Radićemo brzo!
B Onda ću og grundformen. Så et ord på -o.
E Brzo er «hurtigt».
Z Hvala ti! Vidimo se u devet! | Tak! Vi ses klokken ni!
! Når venner hjælper med at flytte, giver værten mad bagefter. Det er en del af aftalen.

# a2-poziv-vecera | Dođite na večeru | Kom til middag | Gospođa Nada | jelo | Din værtinde inviterer dig og din ven. I siger Vi (De).
T Dođite u petak na večeru, Vi i Vaš prijatelj! | Kom til middag på fredag, De og Deres ven!
C Sig tak, og at I kommer med glæde.
R Hvala Vam! [Rado] ćemo doći. | Tak! Vi kommer med glæde.
A Hvala! Rado ćemo doći. ; Hvala na pozivu! Rado ćemo doći. ; Hvala Vam, doći ćemo sa zadovoljstvom. ; Hvala Vam! Veoma rado!
B «Gerne» står først, så «vi vil» og til sidst grundformen.
E Rado er «gerne». Det er første led, så ćemo står alene på anden plads.
T #4 Baš mi je drago! Dolazi i moj sin sa porodicom. | Det er jeg glad for! Min søn kommer også med familien.
C Spørg, hvor mange børn han har.
R Koliko [dece] ima? | Hvor mange børn har han?
A A koliko ima dece? ; Da li ima decu?
B Koliko har genitiv. Ordet for børn er særligt.
E Deca bliver til dece i genitiv.
T #5 Dvoje, blizance! Glasni su, ali dragi. | To, tvillinger! De er højlydte, men søde.
C Sig, at I elsker børn.
R Mi [volimo] decu! | Vi elsker børn!
A Super, volimo decu! ; Divno!
B «Vi» og verbet på -mo. Børnene i akkusativ.
E Volimo er «vi elsker».
T Da li postoji nešto što ne jedete? | Er der noget, I ikke spiser?
C Sig, at din ven ikke spiser kød.
R Moj prijatelj ne [jede] meso. | Min ven spiser ikke kød.
A Prijatelj ne jede meso. ; Da, moj prijatelj ne jede meso. ; On ne jede meso. ; Moj prijatelj je vegetarijanac.
B Vennen er «han», så verbet står i han-formen.
E Jesti: jedem, jedeš, jede.
T #6 A jaja i sir? | Og æg og ost?
C Sig, at det spiser han gerne.
R To [rado] jede! | Det spiser han gerne!
A To jede. ; Jede i jaja i sir.
B «Det» først, så «gerne» og verbet om «han».
E Rado er «gerne».
T #7 A Vi? | Og De?
C Sig, at du spiser alt, især desserten!
R Ja jedem sve, [posebno] desert! | Jeg spiser alt, især dessert!
A Ja jedem sve! ; Ja? Sve!
B «Jeg spiser alt» og så «især».
E Posebno er «især».
T Odlično! Napraviću posnu sarmu. | Fint! Jeg laver sarma uden kød.
C Spørg, om I skal tage noget med.
R Da li da nešto [donesemo]? | Skal vi tage noget med?
A Šta da donesemo? ; Da li treba nešto da donesemo? ; Možemo li nešto da donesemo? ; Treba li nešto da donesemo?
B «Skal vi …?» som tilbud er da li da + nutid. Det afsluttede verbum, for det er én gang.
E Doneti er «tage med hertil»: donesem, donesemo.
T Samo dobro raspoloženje! | Kun godt humør!
C Spørg, hvad tid I skal komme.
R U koliko sati da [dođemo]? | Hvad tid skal vi komme?
A Kad da dođemo? ; Kada da dođemo? ; U koliko da dođemo? ; U koliko sati treba da dođemo?
B «Hvad tid» + da + nutid i «vi».
E Doći: dođem, dođemo. Efter da står det afsluttede verbum.
T #8 U sedam. Da li znate gde je kuća? | Klokken syv. Ved De, hvor huset ligger?
C Sig, at I kender gaden, men ikke nummeret.
R Znamo ulicu, ali ne [broj]. | Vi kender gaden, men ikke nummeret.
A Znamo ulicu. Koji je broj? ; Ulicu da, ali broj ne.
B Gaden står i akkusativ: -u. Hankøn om en ting ændrer sig ikke.
E Broj er «nummer».
T #9 Sedamnaest. Kapija je zelena. | Sytten. Porten er grøn.
C Spørg, hvor I kan parkere.
R Gde možemo da [parkiramo]? | Hvor kan vi parkere?
A A parking? ; Ima li mesta za auto?
B «Hvor kan vi» + da + verbet på -mo.
E Parkiramo er «vi parkerer».
T #10 Ispred kuće, uvek ima mesta. | Foran huset, der er altid plads.
C Spørg, om hun har hund. Din ven er bange for hunde.
R Da li imate [psa]? On se plaši pasa. | Har De en hund? Han er bange for hunde.
A Imate li psa? Moj prijatelj se plaši.
B Hunden er levende hankøn: akkusativ på -a.
E Pas bliver til psa. Plašiti se har genitiv: pasa.
T #11 Imam, ali je star i lenj. | Ja, men den er gammel og doven.
C Sig, at de så nok bliver venner!
R Onda će biti [prijatelji]! | Så bliver de venner!
A Onda nema problema! ; Super, biće prijatelji!
B Onda će biti er «så vil de blive». Så flertal på -i.
E Prijatelji er flertal af prijatelj.
T #12 Ha! Ostanite dugo, sutradan se ne radi! | Ha! Bliv længe, der er fri dagen efter!
C Spørg, om I også skal synge.
R Da li ćemo i [pevati]? | Skal vi også synge?
A Hoćemo li i pevati? ; A muzika?
B Spørgsmål i fremtid: da li ćemo. Så «også» og grundformen.
E Pevati er «at synge».
T #13 Moj muž svira harmoniku. Naravno! | Min mand spiller harmonika. Selvfølgelig!
C Sig, at I glæder jer.
R Jedva [čekamo]! | Vi glæder os!
A Jedva čekamo petak! ; Radujemo se!
B «Vi kan næsten ikke vente»: jedva og verbet på -mo.
E Jedva čekam er «jeg glæder mig», her om «vi».
Z I ja! Samo nemojte da jedete pre toga! | Det gør jeg også! Bare lad være med at spise inden!
! Uanset hvad værten siger, tager man en lille ting med: kaffe, chokolade, vin eller blomster.

# a2-otkazivanje | Ne mogu da dođem | Jeg kan ikke komme | Jelena | jutro | Du må aflyse en aftale med Jelena på telefonen.
T Ćao! Vidimo se za sat vremena, je l' da? | Hej! Vi ses om en time, ikke?
C Sig, at du er ked af det, men at du ikke kan komme.
R Žao mi je, ali ne mogu da [dođem]. | Jeg er ked af det, men jeg kan ikke komme.
A Nažalost, ne mogu da dođem. ; Izvini, ne mogu da dođem. ; Izvini, ali ne mogu da dođem. ; Žao mi je, ne mogu da dođem.
B Følelsen står med dativ: mi. Efter «kan ikke» kommer da + nutid i «jeg».
E Doći: dođem. Mogu da dođem: begge verber står i «jeg».
T Joj, šta je bilo? | Åh, hvad er der sket?
C Sig, at du har feber, og at du har ondt i halsen.
R Imam temperaturu i [boli] me grlo. | Jeg har feber og ondt i halsen.
A Boli me grlo i imam temperaturu. ; Imam temperaturu. Boli me grlo. ; Nije mi dobro. Imam temperaturu i boli me grlo.
B Feber er det, man har: akkusativ. Halsen er subjekt, og me står på anden plads.
E Boleti: halsen er ental, derfor boli.
T #4 Joj! Koliku temperaturu? | Åh! Hvor høj feber?
C Sig otteogtredive fem.
R Trideset osam i [pet]. | Otteogtredive fem.
A Trideset osam. ; Skoro trideset devet.
B Tieren først, så eneren. «Komma» er i, «og».
E 38,5 er trideset osam i pet.
T #5 To je visoko! Kad je počelo? | Det er højt! Hvornår begyndte det?
C Sig i går aftes, efter arbejde.
R [Sinoć], posle posla. | I går aftes, efter arbejde.
A Juče uveče. ; Sinoć.
B «I går aftes» er ét ord. Posle har genitiv.
E Sinoć er «i går aftes», večeras er «i aften».
T #6 Imaš li lekove kod kuće? | Har du medicin derhjemme?
C Sig nej, kun te og honning.
R Nemam, samo čaj i [med]. | Nej, kun te og honning.
A Ne, samo čaj. ; Imam samo čaj i med.
B «Jeg har ikke» er ét ord. Så «kun» og to ting.
E Med er «honning».
T #7 Doneću ti nešto iz apoteke. | Jeg tager noget med til dig fra apoteket.
C Sig tak, men at hun kan blive syg!
R Hvala, ali možeš da se [razboliš]! | Tak, men du kan blive syg!
A Nemoj, razbolećeš se! ; Hvala, ali ja imam virus!
B «Du kan» + da se + verbet om du.
E Razboleti se er «at blive syg».
T Ostaviću kesu ispred vrata. Treba li ti još nešto? | Jeg stiller posen foran døren. Har du brug for mere?
C Sig nej tak, du skal bare sove.
R Ne, hvala. Samo [moram] da spavam. | Nej tak. Jeg skal bare sove.
A Ne treba, hvala. Samo moram da spavam. ; Ne, hvala. Treba samo da spavam. ; Ništa, hvala. Moram samo da spavam.
B «Er nødt til» + da + nutid i «jeg».
E Morati: moram da spavam.
T #8 Dobro. Samo, šta ćemo sa kartama za koncert? | Okay. Men hvad gør vi med koncertbilletterne?
C Sig åh nej, og at hun kan tage Ana med.
R Joj! [Povedi] Anu! | Åh nej! Tag Ana med!
A Idi sa Anom! ; Daj moju kartu Ani!
B Bydeform til én og så navnet i akkusativ.
E Povedi er «tag med!» om personer.
T #9 Važi. Biće mi žao bez tebe. | Okay. Det bliver ærgerligt uden dig.
C Bed hende optage en sang til dig.
R [Snimi] mi jednu pesmu! | Optag en sang til mig!
A Snimi mi poslednju pesmu! ; Pošalji mi jednu pesmu!
B Bydeform, «til mig» i dativ og sangen i akkusativ.
E Snimi er «optag!», af snimiti.
T #10 Snimiću ti dve! Imaš li supu? | Jeg optager to til dig! Har du suppe?
C Sig ja, naboen kom med noget.
R Imam, komšinica mi je [donela]. | Ja, min nabo kom med noget.
A Da, od komšinice. ; Komšinica mi je donela supu.
B «Jeg har», så datid om en kvinde: je -la.
E Donela er «hun bragte», af doneti.
T #11 Onda će sve biti dobro! | Så skal det nok gå!
C Sig, at du giver kaffe, når du er rask.
R Ja [častim] kafu kad ozdravim! | Jeg giver kaffe, når jeg bliver rask!
A Kad ozdravim, idemo na kafu!
B «Jeg giver» + kaffen. «Når» er kad med nutid.
E Častim er «jeg giver, betaler for andre».
T Dobro, javi se sutra. I pij čaj! | Okay, giv lyd i morgen. Og drik te!
C Lov at skrive til hende i morgen.
R [Javiću] ti se sutra. | Jeg giver lyd i morgen.
A Javljam ti se sutra. ; Hoću! Pisaću ti sutra. ; Pisaću ti sutra. ; Važi, javiću ti se sutra.
B «Give lyd fra sig» er javiti se + dativ. Verbet først, så ti, så se.
E Javiti se: javi- + ću. Små ord: ti før se.
T #12 Obavezno! Hoćeš li da te zovem posle koncerta? | Endelig! Skal jeg ringe til dig efter koncerten?
C Sig nej, for du sover helt sikkert.
R Nemoj, sigurno ću [spavati]. | Nej, jeg sover helt sikkert.
A Ne, spavaću! ; Bolje sutra, spavaću.
B «Lad være» er ét ord. Så «sikkert», ću og grundformen.
E Spavati står i grundform efter ću.
T #13 Važi, samo poruka. Laku noć! | Okay, kun en besked. Godnat!
C Ønsk hende god fornøjelse til koncerten.
R Hvala! Uživaj na [koncertu]! | Tak! Nyd koncerten!
A Lepo se provedi! ; Uživaj!
B Bydeform til én og så na med lokativ.
E Koncert bliver til koncertu.
Z Hoću! Brzo ozdravi! | Det gør jeg! God bedring!
! Je l' da? er «ikke også?» og siges hele tiden i daglig tale.
`),
  ...parseTalks('A2', 'På restaurant', `
# a2-porudzbina | Šta biste želeli? | Hvad kunne De tænke Dem? | Konobar | splavovi | Du er ude at spise med en ven. Tjeneren siger Vi (De).
T #4 Dobro veče! Imate li rezervaciju? | Godaften! Har I en reservation?
C Sig ja, til to personer klokken otte.
R Imamo, za dvoje u [osam]. | Ja, til to klokken otte.
A Da, za dvoje. ; Imamo, u osam.
B «Vi har», så za og «to personer» og klokkeslættet.
E Dvoje er «to personer».
T #5 Izvolite, sto pored reke. | Værsgo, et bord ved floden.
C Sig, at udsigten er skøn.
R [Pogled] je divan! | Udsigten er skøn!
A Kakav pogled! ; Divno!
B Ordet er hankøn, så «skøn» har ingen endelse.
E Pogled er «udsigt» og også «blik».
T #6 Hvala! Evo jelovnika. Imamo i engleski. | Tak! Her er menukortet. Vi har også et på engelsk.
C Sig tak, men at I vil prøve på serbisk.
R Hvala, ali [probaćemo] na srpskom! | Tak, men vi prøver på serbisk!
A Hvala, može srpski! ; Ne treba, učimo srpski!
B Fremtid om «vi» i ét ord: -ćemo.
E Probaćemo kommer af probati.
T #7 Svaka čast! Vraćam se za pet minuta. | Respekt! Jeg kommer tilbage om fem minutter.
C Spørg, hvor toilettet er.
R Izvinite, gde je [toalet]? | Undskyld, hvor er toilettet?
A A gde je toalet? ; A gde je toalet, molim?
B En høflig begyndelse og så det kendte spørgsmål om sted.
E Toalet er «toilet».
T Desno, pored šanka. … Jeste li izabrali? | Til højre ved baren. … Har I valgt?
C Sig, at I først tager to supper.
R Prvo ćemo [uzeti] dve supe. | Først tager vi to supper.
A Prvo dve supe, molim Vas. ; Jesmo. Prvo dve supe, molim. ; Jesmo. Prvo ćemo dve supe. ; Uzećemo prvo dve supe.
B Prvo er første led, så «vi vil» står på anden plads og grundformen efter.
E Uzeti er «tage», det afsluttede verbum: I bestiller én gang.
T #8 Pileću ili riblju? | Hønsekød eller fisk?
C Sig en af hver.
R Jednu pileću i jednu [riblju]. | En med kylling og en med fisk.
A Jednu i jednu. ; Dve riblje.
B «En» i akkusativ hunkøn to gange: -u.
E Riblju er «fiske-», nemlig suppe.
T U redu. A za glavno jelo? | I orden. Og til hovedret?
C Spørg, hvad der er specialiteten.
R Šta je [specijalitet] kuće? | Hvad er husets specialitet?
A A šta je specijalitet kuće? ; Koji je specijalitet kuće? ; Koji je vaš specijalitet? ; Šta je vaš specijalitet?
B «Husets» er genitiv: kuće.
E Specijalitet er hankøn. Specijalitet kuće er en fast vending.
T Jagnjetina ispod sača. Peče se četiri sata. | Lam under sač. Det steger i fire timer.
C Sig, at det lyder godt, og at I tager det.
R To zvuči [odlično]. Uzećemo to. | Det lyder fremragende. Det tager vi.
A Zvuči odlično. Uzimamo to. ; To zvuči dobro. Uzećemo to. ; Zvuči odlično! Uzećemo jagnjetinu. ; Odlično, uzećemo to.
B «Det lyder» er zvuči + biord på -o. Verbet først med «vi vil» på.
E Zvučati er «lyde»: zvuči odlično.
T #9 Sa krompirom ili sa povrćem? | Med kartofler eller med grøntsager?
C Sig med kartofler.
R Sa [krompirom], molim. | Med kartofler, tak.
A Sa krompirom. ; I krompir i povrće!
B Sa har instrumentalis: -om. Serbisk bruger ental.
E Krompir bliver til krompirom.
T Izvrsno. I flašu crnog vina? | Udmærket. Og en flaske rødvin?
C Sig kun to glas, for I kører bil.
R Samo dve čaše, jer [vozimo]. | Kun to glas, for vi kører bil.
A Samo dve čaše. Vozimo. ; Samo dve čaše, vozimo. ; Ne, samo dve čaše, jer vozimo.
B Efter to får hunkøn -e. Jer giver grunden.
E Voziti er «køre»: vozimo er «vi kører».
T #10 Onda donosim i veliku flašu vode. | Så kommer jeg også med en stor flaske vand.
C Spørg, hvor længe I skal vente på lammet.
R Koliko ćemo [čekati] jagnjetinu? | Hvor længe skal vi vente på lammet?
A Koliko se čeka? ; A jagnjetina, koliko se čeka?
B Koliko ćemo og grundformen. Det, man venter på, står i akkusativ.
E Čekati har ingen præposition på serbisk.
T #11 Dvadesetak minuta. Evo tople pogače! | Cirka tyve minutter. Her er varmt fladbrød!
C Sig, at det dufter dejligt.
R Kako lepo [miriše]! | Hvor det dufter dejligt!
A Mm, lepo miriše! ; Hvala! Divno miriše!
B «Hvor smukt» og så verbet om én ting.
E Miriše er «dufter».
T #12 … Izvolite, jagnjetina. Prijatno! | … Værsgo, lammet. Velbekomme!
C Sig tak, og at det ser fantastisk ud.
R Hvala! [Izgleda] fantastično! | Tak! Det ser fantastisk ud!
A Hvala! Kako lepo izgleda! ; Vau, hvala!
B Verbet først og så et ord på -o.
E Izgleda er «ser ud».
T #13 … Da li Vam se svidelo? | … Kunne I lide det?
C Sig, at I aldrig har spist bedre lam!
R Nikad nismo [jeli] bolju jagnjetinu! | Vi har aldrig spist bedre lam!
A Bilo je odlično! ; Najbolja jagnjetina!
B «Aldrig» kræver også nægtelse: nismo. Så datid i flertal.
E Jeli er datid flertal af jesti.
Z Reći ću kuvaru! A desert je na račun kuće! | Det siger jeg til kokken! Og desserten er på husets regning!
! Sač er et tungt låg, som man lægger gløder på, så maden steger langsomt.

# a2-zalba | Ovo nije moje | Det er ikke mit | Konobarica | pljeskavica | Du har fået den forkerte ret. I siger Vi (De).
T Izvolite, pljeskavica sa kajmakom! | Værsgo, pljeskavica med kajmak!
C Undskyld, og sig, at du har bestilt fisk.
R Izvinite, ja čekam [ribu]. | Undskyld, jeg venter på fisk.
A Izvinite, ja čekam ribu, ne pljeskavicu. ; Izvinite, ovo nije za mene. Ja čekam ribu. ; Izvinite, naručio sam ribu. ; Izvinite, naručila sam ribu.
B «Jeg venter på» er čekam + akkusativ, uden præposition.
E Riba er hunkøn og er det, du venter på: -u.
T O, izvinite! Pogrešila sam sto. | Åh, undskyld! Jeg tog fejl af bordet.
C Sig, at det ikke gør noget.
R [Nema] veze, dešava se. | Det gør ikke noget, det sker.
A Nema veze. ; Nema problema. ; Ništa strašno. ; Nema veze! Dešava se svima.
B En fast vending med «der er ikke» + genitiv.
E Nema veze er ordret «der er ingen forbindelse» og betyder «pyt, det gør ikke noget».
T #4 Vaša riba stiže za pet minuta. | Deres fisk kommer om fem minutter.
C Spørg, om du imens kan få lidt brød.
R Može li dotle malo [hleba]? | Kan jeg få lidt brød imens?
A Može. A malo hleba? ; Mogu li da dobijem malo hleba?
B «Kan det» er može li. «Imens» er dotle. «Lidt» har genitiv.
E Hleb bliver til hleba efter malo.
T #5 Naravno! I kajmak, na račun kuće. | Selvfølgelig! Og kajmak på husets regning.
C Sig tak, og at hun er meget venlig.
R Hvala, baš ste [ljubazni]! | Tak, De er virkelig venlig!
A Hvala Vam! ; Veoma ste ljubazni!
B Med Vi står tillægsordet i flertal: -i.
E Ljubazni passer til den høflige form.
T Evo Vaše ribe. Da li je sve u redu? | Her er Deres fisk. Er alt i orden?
C Sig, at fisken desværre er kold.
R Nažalost, riba je [hladna]. | Fisken er desværre kold.
A Riba je nažalost hladna. ; Nažalost, hladna je. ; Nije, riba je hladna.
B Fisken er hunkøn, så tillægsordet ender på -a.
E Hladan mister a'et, når endelsen kommer: hladna.
T Joj, strašno mi je žao! Doneću Vam novu. | Åh, det er jeg frygtelig ked af! Jeg kommer med en ny.
C Sig tak, og at du har tid.
R Hvala, ne [žurim]. | Tak, jeg har ikke travlt.
A Hvala, ne žuri mi se. ; Hvala, imam vremena. ; Hvala Vam, ne žurim. ; U redu je, ne žurim.
B «Have travlt» er ét verbum på serbisk.
E Žuriti er «skynde sig, have travlt»: ne žurim.
T #6 Danas je ludnica! Dve koleginice su bolesne. | Det er et vanvid i dag! To kolleger er syge.
C Spørg, om hun arbejder alene.
R Da li radite [sami]? | Arbejder De alene?
A Zar radite sami? ; Joj! Radite sami?
B Høfligt spørgsmål, og «alene» i flertal på grund af Vi.
E Sami følger Vi: den høflige flertalsform.
T #7 Da, dvadeset stolova! | Ja, tyve borde!
C Sig, at det er meget, og at du forstår.
R To je mnogo! Sada sve [razumem]. | Det er meget! Nu forstår jeg det hele.
A Uf! Onda razumem! ; To je baš mnogo!
B «Det er meget» og så «nu alt» og verbet.
E Razumem er «jeg forstår».
T #8 … Evo nove ribe! Pažljivo, vruća je. | … Her er en ny fisk! Forsigtig, den er varm.
C Sig, at den er perfekt nu.
R Sada je [savršena]! | Nu er den perfekt!
A Sada je odlična! ; Hvala! Savršena je!
B Riba er hunkøn: ordet ender på -a.
E Savršena er «perfekt» i hunkøn.
T #9 Uf! Kuvar se izvinjava. | Puh! Kokken undskylder.
C Bed hende sige til kokken, at fisken er fremragende.
R [Recite] mu da je riba odlična! | Sig til ham, at fisken er fremragende!
A Kažite mu da je odlična!
B Høflig bydeform på -te, «ham» i dativ og så da.
E Recite er «sig!», af reći.
T #10 Hoću! Hoćete li i desert? | Det skal jeg! Vil De også have dessert?
C Spørg, hvad de har, som er hjemmelavet.
R Šta imate [domaće]? | Hvad har I, der er hjemmelavet?
A Da li imate nešto domaće?
B «Hvad har I» og et ord på -e.
E Domaće er «hjemmelavet» i intetkøn, som šta.
T #11 Tortu od oraha, moja mama je pravi. | Valnøddekage, min mor laver den.
C Sig, at det kan du ikke sige nej til.
R To ne mogu da [odbijem]! | Det kan jeg ikke sige nej til!
A Mamina torta? Može! ; Onda moram da probam!
B «Det kan jeg ikke» + da + verbet i jeg-form.
E Odbijem er «jeg afviser, siger nej til».
T #12 I kafu? Sve je na račun kuće! | Og kaffe? Det hele er på husets regning!
C Sig, at det ikke er nødvendigt.
R Hvala, ali to nije [potrebno]! | Tak, men det er ikke nødvendigt!
A Ma ne treba, hvala! ; To stvarno nije potrebno!
B «Men det er ikke» og et ord på -o.
E Potrebno er «nødvendigt».
T #13 Jeste, jeste! Vi ste bili strpljivi. | Jo, jo! De var tålmodig.
C Sig tak, og at du helt sikkert kommer igen.
R Hvala! Sigurno ću [doći] opet! | Tak! Jeg kommer helt sikkert igen!
A Hvala Vam! Doći ću opet! ; Hvala! Vidimo se!
B «Sikkert» + ću + grundform + «igen».
E Doći er «at komme».
Z Jedva čekamo! Prijatno! | Vi glæder os! Velbekomme!
! Na račun kuće er «på husets regning». Man bliver tit budt en kaffe eller en rakija.

# a2-racun-zajedno | Zajedno ili odvojeno? | Samlet eller hver for sig? | Konobar | dinari | I er fire venner, som har spist. Tjeneren siger Vi (De).
T Da li je sve bilo u redu? | Var alt i orden?
C Sig, at alt var meget lækkert.
R Sve je [bilo] veoma ukusno! | Alt var meget lækkert!
A Da, sve je bilo odlično! ; Sve je bilo odlično! ; Bilo je veoma ukusno! ; Da, bilo je veoma ukusno. ; Jeste, sve je bilo veoma ukusno!
B Sve (alt) er intetkøn, så både «var» og tillægsordet ender på -o.
E Biti i datid: sve je bilo.
T #4 Šta Vam se najviše svidelo? | Hvad kunne I bedst lide?
C Sig ajvaren.
R Najviše nam se [svideo] ajvar. | Vi kunne bedst lide ajvaren.
A Ajvar! ; Ajvar je bio najbolji.
B «Mest os»: nam se. Ajvar er hankøn: -o.
E Svideo følger ajvar, fordi det er den, der behager.
T #5 Pravi ga kuvarova majka, na selu! | Det er kokkens mor, der laver den, ude på landet!
C Spørg, om man kan købe den.
R Da li može da se [kupi]? | Kan man købe den?
A Može li da se kupi? ; Da li ga prodajete?
B «Kan det købes»: može da se og verbet om «den».
E Da se kupi er «at blive købt».
T #6 Može, imamo tegle od pola kile. | Ja, vi har glas på et halvt kilo.
C Sig, at I tager to.
R Uzećemo dve [tegle]. | Vi tager to glas.
A Dve, molim. ; Onda uzimamo dve tegle.
B Fremtid om «vi»: -ćemo. Efter dve står -e.
E Tegla er «(sylte)glas»: dve tegle.
T #7 Odmah! Hoćete li još nešto? Kafu? | Med det samme! Vil I have mere? Kaffe?
C Bed om fire kaffer.
R [Četiri] kafe, molim. | Fire kaffer, tak.
A Da, četiri kafe. ; Četiri turske, molim.
B Efter tallene 2, 3 og 4 står hunkøn med -e.
E Četiri kafe, men pet kafa.
T … Evo kafe i ajvara. Plaćate zajedno ili odvojeno? | … Her er kaffe og ajvar. Betaler I samlet eller hver for sig?
C Sig samlet, du betaler.
R [Zajedno], molim. Ja plaćam. | Samlet, tak. Jeg betaler.
A Zajedno. Ja plaćam. ; Zajedno, ja častim. ; Zajedno, ja plaćam. ; Zajedno, molim Vas. Ja častim.
B Gentag ordet fra spørgsmålet, og brug ja, så der er tryk på «jeg».
E Zajedno er «sammen», odvojeno er «adskilt».
T #8 Ali Vaša prijateljica kaže da ona plaća! | Men Deres veninde siger, at hun betaler!
C Sig nej, hun betalte sidste gang!
R Ne, ona je platila [prošli] put! | Nej, hun betalte sidste gang!
A Ne, ne! Ona je platila prošli put!
B Datid om en kvinde: je platila. «Sidste gang» i akkusativ.
E Prošli put er «sidste gang».
T #9 Ha! Kod nas se svi tako svađaju! | Ha! Hos os skændes alle på den måde!
C Sig, at I lærer hurtigt!
R Brzo [učimo]! | Vi lærer hurtigt!
A Mi brzo učimo! ; Onda smo kod kuće!
B «Hurtigt» og så verbet på -mo.
E Učimo er «vi lærer».
T Pet hiljada šesto dinara. | Fem tusind seks hundrede dinarer.
C Giv ham seks tusind, og sig, at det er i orden.
R Izvolite šest hiljada. U [redu] je. | Værsgo, seks tusind. Det passer.
A Evo šest hiljada. U redu je. ; Šest hiljada, u redu je. ; Evo šest hiljada, zadržite kusur. ; Izvolite šest hiljada, zadržite kusur.
B Efter 5 og op hedder det hiljada. «Det er i orden» betyder her, at han beholder resten.
E U redu je er «det er i orden». Red er «orden», og u kræver her lokativ.
T Hvala Vam mnogo! Dođite nam opet! | Mange tak! Kom igen!
C Sig, at I helt sikkert kommer igen.
R [Sigurno] ćemo doći opet! | Vi kommer helt sikkert igen!
A Hoćemo, sigurno! ; Hvala, sigurno ćemo doći! ; Doći ćemo sigurno! ; Hoćemo! Doviđenja!
B «Helt sikkert» står først, så «vi vil» og grundformen.
E Sigurno er «sikkert». Det er første led, så ćemo følger efter.
T #10 Hoćete li da pozovem taksi? | Skal jeg ringe efter en taxa?
C Sig nej tak, I går til hotellet.
R Ne, hvala, [šetaćemo] do hotela. | Nej tak, vi går til hotellet.
A Ne treba, idemo peške.
B Fremtid om «vi». Do har genitiv.
E Šetaćemo kommer af šetati, «at gå tur».
T #11 Lepa je noć. Gde je hotel? | Det er en smuk nat. Hvor er hotellet?
C Sig ved siden af teatret.
R Pored [pozorišta]. | Ved siden af teatret.
A Blizu pozorišta. ; Hotel je pored pozorišta.
B Pored har genitiv: -a.
E Pozorište bliver til pozorišta.
T #12 Onda idite pored reke, lepše je. | Så gå langs floden, det er smukkere.
C Spørg, om vejen er længere.
R Da li je taj put [duži]? | Er den vej længere?
A Je li to duže? ; A da li je dalje?
B «Er den vej» og så højere grad af dug.
E Duži er «længere» i hankøn.
T #13 Samo pet minuta. | Kun fem minutter.
C Sig fint, og tak for alt.
R Odlično! Hvala na [svemu]! | Fint! Tak for alt!
A Super! Hvala Vam na svemu! ; Važi! Hvala puno!
B «Tak for» er hvala na med lokativ.
E Sve bliver til svemu: «tak for alt».
Z Laku noć i srećan put! | Godnat og kom godt hjem!
! Drikkepenge er almindeligt: man runder op eller lægger cirka ti procent til.

# a2-doruciti | Recept | Opskriften | Nada | hleb | Du har smagt Nadas pita og vil have opskriften. Hun siger du, og du siger Vi (De).
T Uzmi još jedno parče pite! | Tag et stykke pita mere!
C Sig tak, og at det er den bedste pita i Beograd.
R Hvala! Ovo je [najbolja] pita u Beogradu! | Tak! Det er den bedste pita i Beograd!
A Hvala, ovo je najbolja pita u Beogradu! ; Hvala! Ovo je najbolja pita na svetu! ; Može, hvala! Ovo je najbolja pita u Beogradu!
B «Det er» er ovo je. Den bedste er naj- foran «bedre», og pita er hunkøn.
E Bolja er «bedre», najbolja «bedst».
T Ma daj! To je običan recept moje mame. | Hold da op! Det er min mors almindelige opskrift.
C Spørg, om hun vil give dig opskriften.
R Da li [biste] mi dali recept? | Ville De give mig opskriften?
A Hoćete li da mi date recept? ; Možete li da mi date recept? ; Da li možete da mi date recept? ; Mogu li da dobijem recept?
B En høflig bøn: biste + datidsformen på -li. Mi er «til mig».
E Biste er «ville De». Da li biste … er den høflige måde at bede om noget på.
T Naravno! Treba ti pola kile sira, tri jajeta i kore. | Selvfølgelig! Du skal bruge et halvt kilo ost, tre æg og dejplader.
C Spørg, hvor længe den skal bages.
R Koliko dugo se [peče]? | Hvor længe skal den bages?
A Koliko se peče? ; A koliko dugo se peče? ; A koliko se peče? ; Koliko dugo treba da se peče?
B «Bliver bagt» er se + verbet i han-formen. Se står på anden plads efter «hvor længe».
E Peći er «bage»: peče se er «den bages».
T Četrdeset minuta, dok ne bude zlatna. | Fyrre minutter, til den er gylden.
C Sig, at du prøver i weekenden.
R [Probaću] za vikend! | Jeg prøver i weekenden!
A Za vikend ću probati! ; Probaću ovog vikenda! ; Hvala! Probaću za vikend!
B Verbet først med «jeg vil» på: fjern -ti.
E Probati: proba- + ću.
T #4 I donesi mi parče, da vidim! | Og tag et stykke med til mig, så jeg kan se!
C Spørg, hvad hvis det mislykkes.
R A ako ne [uspe]? | Og hvis det ikke lykkes?
A Šta ako ne uspe? ; A ako bude loša?
B «Og hvis ikke» og så verbet om «den».
E Uspeti er «at lykkes»: uspe.
T #5 Uspeće! Samo pazi da se kore ne osuše. | Det lykkes! Pas bare på, at dejpladerne ikke tørrer ud.
C Spørg, hvad du skal gøre for det.
R A šta treba da [uradim]? | Og hvad skal jeg gøre?
A Kako to da uradim? ; Šta da radim?
B «Hvad bør jeg» er šta treba da. Så verbet i jeg-form.
E Uradim er «jeg gør».
T #6 Stavi vlažnu krpu preko njih. | Læg et fugtigt klæde over dem.
C Bed hende vente, så du kan skrive det ned.
R Čekajte, da [zapišem]! | Vent, jeg skal lige skrive det ned!
A Samo trenutak, pišem! ; Polako, da zapišem!
B Høflig bydeform på -te, så da og verbet i jeg-form.
E Zapisati er «skrive ned»: zapišem.
T #7 Piši! Između kora ide malo ulja. | Skriv! Mellem dejpladerne skal der lidt olie.
C Spørg, præcis hvor meget.
R [Koliko] tačno? | Hvor meget præcis?
A A koliko ulja? ; Koliko je malo?
B Spørgeordet om mængde og så «præcis».
E Tačno er «præcis, rigtigt».
T #8 Od oka! | På øjemål!
C Spørg, hvad «od oka» betyder.
R Šta [znači] «od oka»? | Hvad betyder «od oka»?
A Ne razumem. Šta je «od oka»?
B Verbet «betyder» og så udtrykket.
E Znači er «betyder».
T #9 Koliko ti ruka kaže! Moja mama nikad nije merila. | Så meget som hånden siger! Min mor målte aldrig.
C Sig, at du har brug for et tal!
R Ali meni treba [broj]! | Men jeg har brug for et tal!
A Ali ja volim da merim! ; Treba mi tačan broj!
B «Mig» med tryk er meni. Det, man mangler, er subjekt.
E Meni treba broj: «mig mangler et tal».
T #10 Dobro, tri kašike. | Godt, tre skefulde.
C Spørg, hvilken ost du skal købe.
R A koji [sir] da kupim? | Og hvilken ost skal jeg købe?
A Koji je sir najbolji? ; Koji sir?
B «Hvilken» i hankøn: koji. Så ordet, da og «køber».
E Sir er hankøn: koji sir.
T #11 Mladi sir, sa pijace. | Frisk ost, fra markedet.
C Spørg, om man spiser pitaen varm eller kold.
R Da li se pita jede [topla] ili hladna? | Spiser man pitaen varm eller kold?
A Topla ili hladna? ; Jede li se topla?
B «Spises den»: se og verbet. Begge ord ender på -a.
E Topla følger pita.
T #12 Topla! A sutradan hladna, sa jogurtom. | Varm! Og dagen efter kold, med yoghurt.
C Sig: hvis der bliver noget tilbage!
R Ako nešto [ostane]! | Hvis der bliver noget tilbage!
A Ako ostane! ; Neće ništa ostati!
B «Hvis noget» og verbet i nutid.
E Ostati er «blive tilbage»: ostane.
T #13 Ha! Kod mene nikad ne ostane! | Ha! Hos mig bliver der aldrig noget tilbage!
C Sig tak, og at du ringer på søndag.
R Hvala Vam! [Zvaću] Vas u nedelju. | Tak! Jeg ringer til Dem på søndag.
A Hvala! Javiću se u nedelju.
B Fremtid i ét ord på -aću. «Dem» i akkusativ.
E Zvaću kommer af zvati.
Z Zovi! I pošalji sliku! | Ring! Og send et billede!
! Pita er en tærte af tynde dejplader, kore. Med ost hedder den gibanica eller pita sa sirom.
`),
  ...parseTalks('A2', 'Butik og service', `
# a2-frizer | Kod frizera | Hos frisøren | Frizerka | trafika | Du skal klippes. Frisøren siger Vi (De).
T Izvolite, sedite. Šta ćemo danas? | Værsgo, sæt Dem. Hvad skal vi have lavet i dag?
C Sig, at du gerne vil have det lidt kortere.
R Želim malo [kraću] kosu, molim. | Jeg vil gerne have lidt kortere hår, tak.
A Malo kraće, molim Vas. ; Malo kraće, molim. ; Želim malo kraću kosu. ; Samo malo kraće.
B Håret er det, du ønsker: akkusativ. «Kortere» følger håret, som er hunkøn.
E Kratak bliver til kraći. Hunkøn i akkusativ: kraću.
T Kao na ovoj slici? | Som på det her billede?
C Sig ja, men lidt længere foran.
R Da, ali malo [duže] napred. | Ja, men lidt længere foran.
A Da, samo malo duže napred. ; Da, ali napred malo duže. ; Jeste, ali malo duže napred.
B «Længere» uden navneord ender på -e.
E Dug bliver til duži, og som biord duže: g bliver til ž.
T #4 Koliko kraće pozadi? | Hvor meget kortere bagpå?
C Sig to eller tre centimeter.
R Dva ili tri [centimetra]. | To eller tre centimeter.
A Samo malo. ; Tri centimetra.
B Efter 2, 3 og 4 ender hankøn på -a.
E Dva centimetra, men pet centimetara.
T #5 Dobro. Prvo ćemo oprati kosu. | Godt. Først vasker vi håret.
C Sig, at vandet er lidt for varmt.
R Voda je malo [vruća]. | Vandet er lidt varmt.
A Joj, vruća je! ; Voda je prevruća.
B Vand er hunkøn, så «varmt» ender på -a.
E Vruća er «meget varm, hed».
T #6 Izvinite! A sada? | Undskyld! Og nu?
C Sig, at nu er det perfekt.
R Sada je [savršeno]. | Nu er det perfekt.
A Sada je dobro. ; Odlično, hvala!
B «Nu er det» og et ord på -o.
E Savršeno er «perfekt» om det hele.
T Odakle ste? Dobro govorite srpski! | Hvor kommer De fra? De taler godt serbisk!
C Sig tak, og at du har lært i et år.
R Hvala! [Učim] već godinu dana. | Tak! Jeg har lært i et år.
A Hvala! Učim ga godinu dana. ; Hvala Vam! Učim srpski već godinu dana. ; Hvala! Učim srpski godinu dana. ; Iz Danske. Učim već godinu dana.
B Serbisk bruger nutid, når noget begyndte før og stadig er i gang.
E Učim već godinu dana: «jeg har lært i et år og lærer stadig».
T #7 Bravo! A zašto baš srpski? | Flot! Og hvorfor lige serbisk?
C Sig, at I er forelskede i Beograd.
R Mnogo [volimo] Beograd. | Vi elsker Beograd meget.
A Zato što volimo Beograd! ; Zbog prijatelja.
B «Meget» foran verbet på -mo. Byen i akkusativ ser ud som grundformen.
E Volimo er «vi elsker». Beograd er hankøn og en ting: ingen endelse.
T #8 Kako lepo! Šta ste do sada videli? | Hvor dejligt! Hvad har I set indtil nu?
C Sig Avala og Zemun.
R Bili smo na Avali i u [Zemunu]. | Vi har været på Avala og i Zemun.
A Avalu i Zemun. ; Videli smo Zemun.
B «Vi har været» er bili smo. Et bjerg har na, en by har u.
E Zemun bliver til Zemunu i lokativ.
T #9 Zemun! Ja sam odatle! | Zemun! Der er jeg fra!
C Spørg, hvor man spiser bedst der.
R Gde se tamo najbolje [jede]? | Hvor spiser man bedst dér?
A Gde treba da jedemo u Zemunu?
B «Hvor man dér bedst» og verbet: se + jede er «man spiser».
E Se jede er «man spiser».
T #10 Pored Dunava, u nekoj maloj kafani. | Ved Donau, på en lille kafana.
C Sig, at I vil gøre det i weekenden.
R Ići ćemo za [vikend]! | Vi tager derhen i weekenden!
A Super, idemo za vikend! ; Hvala na savetu!
B Fremtid om «vi»: ići ćemo. «I weekenden» er za med akkusativ.
E Za vikend er «i (den kommende) weekend».
T #11 Uživaćete! Hoćete li da osušim kosu? | I vil nyde det! Skal jeg tørre håret?
C Sig ja tak, men ikke for varmt.
R Da, ali ne [previše] toplo. | Ja, men ikke for varmt.
A Može, hvala. ; Da, molim, ali polako.
B «Men ikke» + «for meget» + «varmt».
E Previše er «for, for meget».
T Evo, gotovo. Kako Vam se sviđa? | Sådan, færdig. Hvad synes De om det?
C Sig, at du er meget glad for det.
R Veoma mi se [sviđa]! | Det kan jeg virkelig godt lide!
A Mnogo mi se sviđa! ; Baš mi se sviđa! ; Super je! Veoma mi se sviđa! ; Odlično je, mnogo mi se sviđa!
B Det, man kan lide, er subjekt. Personen er mi, og rækkefølgen er mi se.
E Sviđati se: det er ental, derfor sviđa.
T #12 Drago mi je! Hiljadu dvesta dinara. | Det glæder mig! Tusind to hundrede dinarer.
C Betal, og spørg, om du skal bestille tid næste gang.
R Izvolite. Da li treba da [zakažem]? | Værsgo. Skal jeg bestille tid?
A Izvolite. Moram li da zakažem?
B «Skal jeg» er da li treba da. Så verbet i jeg-form.
E Zakazati er «at bestille tid»: zakažem.
T #13 Može, preko telefona. Hvala Vam! | Ja, over telefonen. Tak!
C Sig tak, og at du føler dig som et nyt menneske.
R Hvala! Osećam se kao [nov] čovek! | Tak! Jeg føler mig som et nyt menneske!
A Hvala Vam! Odlično izgleda!
B «Jeg føler mig som» er osećam se kao. Så hankøn.
E Čovek er «menneske» og bruges om alle.
Z I izgledate tako! Vidimo se za mesec dana. | Og det ligner De også! Vi ses om en måned.
! Za mesec dana er «om en måned», ordret «om en måned af dage».

# a2-popravka | Popravka telefona | Telefonen skal repareres | Majstor | kiosk | Din telefon er faldet på gulvet. Reparatøren siger Vi (De).
T Dobar dan. U čemu je problem? | Goddag. Hvad er problemet?
C Sig, at skærmen er gået i stykker.
R [Ekran] se razbio. | Skærmen er gået i stykker.
A Razbio se ekran. ; Ekran je razbijen. ; Telefon mi je pao i ekran se razbio. ; Ekran mi se razbio.
B Skærmen er hankøn og subjekt. Efter se falder je væk.
E Ekran er «skærm». Razbiti se er «gå i stykker».
T #4 Kako se to desilo? | Hvordan skete det?
C Sig, at den faldt på trappen.
R Pao mi je na [stepenicama]. | Jeg tabte den på trappen.
A Pao je na pod. ; Pao mi je.
B «Den faldt for mig»: pao mi je. Trappen er flertal: -ama.
E Stepenice er altid flertal: na stepenicama.
T #5 Klasika! Danas ste već treći. | Klassisk! De er allerede den tredje i dag.
C Spørg, om det kan repareres.
R Da li može da se [popravi]? | Kan den repareres?
A Može li da se popravi? ; Ima li nade?
B «Kan den blive» er može da se. Så verbet om «den».
E Popraviti er «at reparere».
T Da vidim … Da li se uključuje? | Lad mig se … Kan den tændes?
C Sig ja, men lyden virker ikke.
R Da, ali [zvuk] ne radi. | Ja, men lyden virker ikke.
A Uključuje se, ali zvuk ne radi. ; Da, ali nema zvuka. ; Da, ali ne radi zvuk. ; Uključuje se, ali nema zvuka.
B «Virker» er raditi. Lyden er subjekt.
E Zvuk er «lyd» og hankøn.
T #6 Da li je bio u vodi? | Har den været i vand?
C Sig nej, men at det regnede.
R Nije, ali je padala [kiša]. | Nej, men det regnede.
A Ne, samo na kiši. ; Nije, ali kiša je padala.
B Kort nægtet svar, så datid: regnen «faldt».
E Kiša er hunkøn: kiša je padala.
T #7 Vidim, malo je vlažan. Jesu li slike sačuvane? | Det kan jeg se, den er lidt fugtig. Er billederne gemt?
C Sig, at du ikke ved, hvordan man gør det.
R Ne znam kako se to [radi]. | Jeg ved ikke, hvordan man gør det.
A Ne znam! ; Mislim da nisu.
B «Jeg ved ikke, hvordan» + se + «det» + verbet: man gør.
E Se + radi er «man gør».
T #8 Pokazaću Vam. Treba mi lozinka. | Jeg viser Dem det. Jeg skal bruge koden.
C Sig, at det er din fødselsdag!
R To je moj [rođendan]! | Det er min fødselsdag!
A Lozinka je moj rođendan. ; Moj rođendan!
B «Det er min» i hankøn og så ordet.
E Rođendan er «fødselsdag».
T #9 Ha! Promenite je, svako to pogodi! | Ha! Lav den om, det gætter enhver!
C Sig, at han har ret.
R [Imate] pravo! | De har ret!
A Tačno! ; Da, u pravu ste!
B Verbet «har» i den høflige form og så «ret».
E Imati pravo er «at have ret».
T Mogu da ga popravim do petka. | Jeg kan reparere den inden fredag.
C Spørg, om det kan blive før.
R Može li malo [ranije]? | Kan det blive lidt før?
A Da li može ranije? ; Može li ranije? ; Da li može malo ranije? ; A može li pre?
B Može li …? er «kan det lade sig gøre?». «Tidligere» ender på -ije.
E Rano bliver til ranije: «tidligere».
T Hm, sutra popodne. Ali je malo skuplje. | Hm, i morgen eftermiddag. Men det er lidt dyrere.
C Sig, at det er i orden, for du har brug for telefonen.
R U redu, jer mi telefon [treba]. | I orden, for jeg har brug for telefonen.
A U redu je, treba mi telefon. ; Nema veze, treba mi telefon. ; Dobro, telefon mi treba. ; U redu, treba mi telefon.
B Det, man har brug for, er subjekt, og personen er mi. Efter jer kommer mi med det samme.
E Trebati: telefonen er ental, derfor treba.
T #10 Ceo život je u telefonu, zar ne? | Hele livet er i telefonen, ikke?
C Sig ja, uden den finder du ikke engang hjem!
R Da, bez njega ne mogu ni [kući]! | Ja, uden den kan jeg ikke engang komme hjem!
A Nažalost, da! ; Jeste, bez njega ne znam ništa!
B «Uden den» er bez njega. «Ikke engang hjem» er ni og så ordet.
E Kući er «hjem» (retning).
T #11 Mogu da Vam pozajmim stari telefon. | Jeg kan låne Dem en gammel telefon.
C Sig, at det ville være skønt.
R To bi bilo [divno]! | Det ville være skønt!
A Stvarno? Hvala! ; To bi bilo super!
B «Det ville være» er to bi bilo. Så et ord på -o.
E Bi bilo er «ville være».
T #12 Evo. Samo zove i šalje poruke. | Her. Den kan kun ringe og sende beskeder.
C Sig, at det er nok, og spørg om garantien.
R Dovoljno je! A [garancija]? | Det er nok! Og garantien?
A To je dosta! Ima li garancija?
B «Det er nok» er to ord. Så «og» og det nye ord.
E Garancija er «garanti».
T #13 Šest meseci na ekran. | Seks måneder på skærmen.
C Spørg, hvornår du skal komme i morgen.
R Odlično. Kad da [dođem] sutra? | Fint. Hvornår skal jeg komme i morgen?
A Super. U koliko sati sutra?
B «Hvornår skal jeg» er kad da og verbet i jeg-form.
E Dođem er «jeg kommer», af doći.
T #14 Posle tri. | Efter klokken tre.
C Sig tak, og at du også køber et cover.
R Hvala! Kupiću i [masku]. | Tak! Jeg køber også et cover.
A Hvala! Onda kupujem i masku!
B Fremtid i ét ord på -iću. Coveret i akkusativ.
E Maska er «cover, maske»: masku.
Z Pametno! Evo Vam potvrda. Vidimo se sutra! | Klogt! Her er en kvittering. Vi ses i morgen!
! Majstor er en håndværker eller reparatør, og det er også en rosende tiltale til en, der er dygtig.

# a2-posta | U pošti | På posthuset | Službenica | knez | Du vil sende en pakke til Danmark. I siger Vi (De).
T Izvolite, sledeći! | Værsgo, næste!
C Sig, at du vil sende den her pakke til Danmark.
R Želim da [pošaljem] ovaj paket u Dansku. | Jeg vil gerne sende den her pakke til Danmark.
A Dobar dan! Želim da pošaljem ovaj paket u Dansku. ; Treba da pošaljem ovaj paket u Dansku. ; Hoću da pošaljem ovaj paket u Dansku.
B Efter «jeg ønsker» kommer da + nutid af det afsluttede verbum: pakken skal sendes én gang.
E Poslati er uregelmæssigt i nutid: pošaljem.
T Šta je unutra? | Hvad er der i?
C Sig, at der er bøger og ajvar.
R [Unutra] su knjige i ajvar. | Der er bøger og ajvar i.
A Knjige i ajvar. ; Knjige i jedna tegla ajvara. ; U paketu su knjige i ajvar.
B Der er to ting, så verbet er su.
E Unutra er «indeni».
T #4 Ajvar? Da li je dobro zapakovan? | Ajvar? Er den pakket godt ind?
C Sig ja, i tre poser og en sweater!
R Da, u tri [kese] i džemperu! | Ja, i tre poser og en sweater!
A Jeste, u džemperu. ; Da, u tri kese.
B Efter tri står hunkøn med -e.
E Kesa bliver til kese efter 2, 3 og 4.
T #5 Ha! Ipak uzmite našu kutiju, jača je. | Ha! Tag alligevel vores kasse, den er stærkere.
C Spørg, hvad kassen koster.
R Dobro. Koliko košta [kutija]? | Okay. Hvad koster kassen?
A U redu. A koliko je kutija?
B «Okay», og så det kendte spørgsmål om pris.
E Kutija er «kasse, æske».
T #6 Sto pedeset dinara. | Hundrede og halvtreds dinarer.
C Sig, at du tager en stor.
R Uzeću jednu [veliku]. | Jeg tager en stor.
A Veliku, molim. ; Može, jednu veliku.
B Fremtid i ét ord, så «en stor» i akkusativ: -u, -u.
E Veliku følger kutija i akkusativ.
T #7 Odlično. Dva kilograma i trista grama. | Fint. To kilo og tre hundrede gram.
C Spørg, om det er tungt for en pakke.
R Da li je to [teško]? | Er det tungt?
A Je li to mnogo? ; Da li je previše?
B «Er det» og et ord på -o.
E Teško er «tungt» og «svært».
T Nije, u redu je. Avionom ili običnom poštom? | Nej, det er i orden. Med fly eller almindelig post?
C Spørg, hvad der er billigst.
R Šta je [jeftinije]? | Hvad er billigst?
A A šta je jeftinije? ; Koje je jeftinije? ; Šta je najjeftinije?
B Mellem to ting bruger serbisk «billigere».
E Jeftin bliver til jeftiniji, og om «det» jeftinije.
T Običnom, ali putuje dve ili tri nedelje. | Almindelig, men den er to eller tre uger undervejs.
C Sig, at du ikke har travlt. Almindelig post, tak.
R Nema žurbe. [Običnom] poštom, molim. | Det haster ikke. Almindelig post, tak.
A Ne žuri mi se. Običnom poštom, molim. ; U redu je. Običnom poštom, molim. ; Ne žurim. Običnom, molim.
B «Med post» er instrumentalis uden præposition. Begge ord får -om.
E Običan i hunkøn instrumentalis: običnom poštom.
T #8 Popunite ovaj formular, molim. | Udfyld den her formular, tak.
C Spørg, om du skal skrive med kyrillisk.
R Da li treba da pišem [ćirilicom]? | Skal jeg skrive med kyrillisk?
A Ćirilicom ili latinicom? ; Mogu li latinicom?
B «Skal jeg skrive» og alfabetet i instrumentalis: -om.
E Ćirilica bliver til ćirilicom.
T #9 Ne, latinicom, za inostranstvo. | Nej, med latinske bogstaver, til udlandet.
C Spørg, hvad «vrednost» betyder.
R A šta [znači] «vrednost»? | Og hvad betyder «vrednost»?
A Šta je «vrednost»? ; Ne razumem «vrednost».
B Spørg «og hvad betyder» og sig ordet.
E Vrednost er «værdi».
T #10 Koliko stvari koštaju. | Hvor meget tingene koster.
C Sig cirka tre tusind dinarer.
R [Otprilike] tri hiljade dinara. | Cirka tre tusind dinarer.
A Oko tri hiljade dinara. ; Tri hiljade.
B «Cirka», så tre tusind og genitiv flertal.
E Otprilike er «cirka».
T #11 Dobro. Za koga je paket? | Godt. Hvem er pakken til?
C Sig til din tante, hun elsker ajvar.
R Za [tetku], ona obožava ajvar! | Til min tante, hun elsker ajvar!
A Za moju tetku. ; Za tetku u Danskoj.
B Za har akkusativ: -u. Så «hun elsker».
E Tetka bliver til tetku efter za.
T #12 Ima dobar ukus! Potpišite ovde. | Hun har god smag! Skriv under her.
C Spørg, om du kan følge pakken.
R Mogu li da [pratim] paket? | Kan jeg følge pakken?
A Da li mogu da pratim paket?
B «Kan jeg» + da + verbet i jeg-form.
E Pratim er «jeg følger».
T #13 Možete, broj je na računu. | Ja, nummeret står på kvitteringen.
C Sig tak, og spørg også efter frimærker.
R Hvala. Imate li i [marke]? | Tak. Har De også frimærker?
A Hvala! A marke? ; Da li imate i marke?
B «Har De også» og så flertal på -e.
E Marka er «frimærke» og også «mærke».
Z Imamo, sa pticama! Prijatan dan! | Ja, med fugle! Hav en god dag!
! I køen spørger man ko je poslednji?, «hvem er den sidste?», og så ved man, hvem man kommer efter.

# a2-vracanje | Kupovina cipela | Skokøb | Prodavac | centar | Du prøver sko. I siger Vi (De).
T #4 Dobar dan! Mogu li da pomognem? | Goddag! Kan jeg hjælpe?
C Sig, at du leder efter sko til et bryllup.
R Tražim cipele za [svadbu]. | Jeg leder efter sko til et bryllup.
A Trebaju mi cipele za svadbu.
B «Jeg leder efter» har ingen præposition. Za har akkusativ.
E Svadba bliver til svadbu.
T #5 Lepo! Ko se ženi? | Dejligt! Hvem skal giftes?
C Sig, at din bror skal giftes i juni.
R Moj [brat], u junu. | Min bror, i juni.
A Ženi se moj brat. ; Brat se ženi u junu.
B «Min» i hankøn og så personen. Måneden i lokativ.
E Ženiti se siger man om en mand, udavati se om en kvinde.
T #6 Čestitam! Koji broj nosite? | Tillykke! Hvilken størrelse bruger De?
C Sig enogfyrre.
R Četrdeset [jedan]. | Enogfyrre.
A Nosim četrdeset jedan. ; Broj četrdeset jedan.
B Tieren først og så eneren.
E 41 er četrdeset jedan.
T #7 Probajte ove. Ručno su rađene. | Prøv de her. De er håndlavede.
C Sig, at læderet er meget blødt.
R [Koža] je veoma meka! | Læderet er meget blødt!
A Veoma su mekane! ; Koža je baš meka!
B Ordet er hunkøn, så «blød» ender på -a.
E Koža er «læder» og også «hud».
T Kako Vam stoje? | Hvordan sidder de?
C Sig, at de er smukke, men at de er lidt for små.
R Lepe su, ali su mi malo [male]. | De er smukke, men de er lidt for små til mig.
A Lepe su, ali su malo male. ; Lepe su, ali premale. ; Lepe su, ali su mi premale. ; Lepe su, ali su mi male.
B Skoene er flertal i hunkøn: begge tillægsord ender på -e. Mi er «til mig».
E Mali i hunkøn flertal: male. Malo foran betyder «lidt».
T Evo broj veće. A boja? | Her er de et nummer større. Og farven?
C Spørg, om de også har dem i brun.
R Da li ih imate i u [braon] boji? | Har De dem også i brun?
A Da li imate i braon? ; Imate li ih i u braon boji? ; A imate li braon? ; Da li ih imate u braon boji?
B «Dem» er ih på anden plads. I betyder «også».
E Braon bøjes ikke, heller ikke i kasus.
T Imamo! I na sniženju su, trideset posto. | Det har vi! Og de er på udsalg, tredive procent.
C Sig, at det er en god nyhed, og at du tager dem.
R To je dobra [vest]! Uzimam ih. | Det er en god nyhed! Jeg tager dem.
A Odlično! Uzimam ih. ; Dobra vest! Uzimam ih. ; Super, uzimam ih! ; Odlična vest! Kupujem ih.
B «Nyhed» er hunkøn på en konsonant. Skoene er «dem».
E Vest er hunkøn på en konsonant, derfor dobra.
T #8 Hoćete li i kaiš iste boje? | Vil De også have et bælte i samme farve?
C Sig nej, du har allerede et bælte.
R Ne, hvala, [već] imam kaiš. | Nej tak, jeg har allerede et bælte.
A Ne treba, imam kaiš. ; Već imam jedan.
B «Nej tak», så «allerede», «jeg har» og tingen.
E Već er «allerede».
T #9 A kremu za kožu? Dobro je za njih. | Og læderfedt? Det er godt for dem.
C Spørg, hvordan man bruger det.
R Kako se [koristi]? | Hvordan bruger man det?
A A kako se koristi krema?
B «Hvordan» + se + verbet: «hvordan bruges det».
E Koristiti er «at bruge»: koristi se.
T #10 Jednom nedeljno, mekom krpom. | En gang om ugen, med en blød klud.
C Sig okay, og at du også tager cremen.
R Dobro, uzeću i [kremu]. | Okay, jeg tager også cremen.
A U redu, i kremu! ; Može, uzimam i kremu.
B Fremtid i ét ord, så «også» og akkusativ.
E Krema bliver til kremu.
T Da li Vam treba kesa? | Har De brug for en pose?
C Sig nej tak, du tager dem på nu.
R Ne treba, [nosim] ih odmah. | Nej tak, jeg har dem på med det samme.
A Ne, hvala. Nosim ih odmah. ; Ne treba, hvala. ; Ne, hvala, nosim ih odmah. ; Ne, hvala. Obuću ih odmah.
B «Have på» er nositi, og skoene er «dem».
E Nositi: nosim. At tage sko på er obuti, og tøj er obući.
T #11 Odmah? Prvo ih malo nosite po kući! | Med det samme? Gå først lidt med dem derhjemme!
C Spørg hvorfor, om det er, så fødderne ikke gør ondt.
R Da me ne [bole] noge? | Så jeg ikke får ondt i fødderne?
A Zašto? Da ne bole noge?
B «For at» er da. «Mig» står i akkusativ, og verbet er flertal.
E Bole følger noge: «fødderne gør ondt».
T #12 Tako je! Na svadbi se mnogo igra. | Præcis! Til bryllupper danser man meget.
C Sig, at du så vil øve kolo i dem!
R Onda ću [vežbati] kolo u njima! | Så vil jeg øve kolo i dem!
A Onda vežbam kolo kod kuće!
B Onda ću og grundformen. «I dem» er u njima.
E Vežbati er «at øve».
T #13 Ha! Čuvajte račun, za svaki slučaj. | Ha! Gem kvitteringen for en sikkerheds skyld.
C Spørg, hvor mange dage du har til at bytte.
R Koliko [dana] imam za zamenu? | Hvor mange dage har jeg til at bytte?
A Do kad mogu da ih zamenim?
B Koliko har genitiv flertal: «dage» på -a.
E Dan bliver til dana.
Z Petnaest. Neka su sa srećom! | Femten. Held og lykke med dem!
! Når nogen har købt noget nyt, siger man sa srećom eller nek ti je sa srećom.
`),
  ...parseTalks('A2', 'På rejse', `
# a2-aerodrom | Na aerodromu | I lufthavnen | Službenik | avion | Du skal tjekke ind på flyet til København. I siger Vi (De).
T Dobar dan. Pasoš i kartu, molim. | Goddag. Pas og billet, tak.
C Sig værsgo, og at billetten er på telefonen.
R Izvolite. Karta je na [telefonu]. | Værsgo. Billetten er på telefonen.
A Izvolite, karta je na telefonu. ; Izvolite. Karta mi je na telefonu. ; Evo. Karta je na telefonu.
B Billetten er der allerede: lokativ efter na.
E Telefon i lokativ: -u.
T Koliko kofera imate? | Hvor mange kufferter har De?
C Sig en kuffert og en lille taske.
R Jedan kofer i jednu malu [torbu]. | En kuffert og en lille taske.
A Jedan kofer i malu torbu. ; Imam jedan kofer i jednu malu torbu. ; Kofer i jednu malu torbu.
B Det er det, du har: akkusativ. Kufferten er en ting i hankøn og ændrer sig ikke.
E Torba er hunkøn: -u i alle tre ord.
T Želite li mesto do prozora ili do prolaza? | Ønsker De en plads ved vinduet eller ved gangen?
C Bed om en plads ved vinduet.
R Do [prozora], molim. | Ved vinduet, tak.
A Do prozora, molim Vas. ; Mesto do prozora, molim. ; Pored prozora, molim. ; Želim mesto do prozora.
B Do kræver genitiv og betyder her «ved siden af».
E Prozor i genitiv: -a.
T Izlaz B4. Let kasni pola sata. | Gate B4. Flyet er en halv time forsinket.
C Spørg, hvor du kan drikke en kaffe.
R Gde mogu da [popijem] kafu? | Hvor kan jeg drikke en kaffe?
A A gde mogu da popijem kafu? ; U redu. Gde mogu da popijem kafu? ; Gde ima kafe? ; Gde može da se popije kafa?
B Efter «kan» kommer da + det afsluttede verbum: én kop kaffe.
E Popiti er «drikke (op)»: popijem.
Z Gore, levo od prodavnice. Srećan put! | Ovenpå, til venstre for butikken. God rejse!
! Beograds lufthavn hedder Nikola Tesla efter opfinderen, som var af serbisk familie.

# a2-hotel-problem | Problem u sobi | Et problem på værelset | Recepcionerka | soba | Du ringer ned til receptionen. I siger Vi (De).
T Recepcija, izvolite. | Receptionen, værsgo.
C Sig, at der ikke er varmt vand på dit værelse.
R U mojoj sobi nema tople [vode]. | Der er ikke varmt vand på mit værelse.
A Dobro veče. U mojoj sobi nema tople vode. ; Nema tople vode u mojoj sobi. ; Nema tople vode u sobi. ; U sobi nema tople vode.
B Stedet først i lokativ. Nema kræver genitiv i begge ord.
E Efter nema står genitiv: topla voda bliver til tople vode.
T Izvinite! U kojoj ste sobi? | Undskyld! Hvilket værelse bor De på?
C Sig værelse to hundrede og fire.
R U sobi [dvesta] četiri. | På værelse to hundrede og fire.
A Soba dvesta četiri. ; Dvesta četiri. ; U sobi broj dvesta četiri. ; Ja sam u sobi dvesta četiri.
B «På værelset» er lokativ: u sobi. Tallet bøjes ikke.
E Dvesta er 200. Man siger også dve stotine.
T Poslaćemo majstora za deset minuta. | Vi sender en håndværker om ti minutter.
C Sig tak, og spørg, hvornår morgenmaden begynder.
R Hvala. Od kada je [doručak]? | Tak. Hvornår er der morgenmad fra?
A Hvala. Kad je doručak? ; Hvala. A kad počinje doručak? ; Hvala Vam. Kada je doručak? ; Hvala. Kada počinje doručak?
B «Fra hvornår» er od kada.
E Doručak er «morgenmad» og hankøn.
T Od sedam do deset, u prizemlju. | Fra syv til ti, i stueetagen.
C Bed om at blive vækket klokken syv.
R Možete li da me [probudite] u sedam? | Kan De vække mig klokken syv?
A Da li možete da me probudite u sedam? ; Probudite me u sedam, molim Vas. ; Molim Vas, probudite me u sedam.
B «Kan De» + da + verbum i De-formen. Me står lige efter da.
E Probuditi er «vække»: probudite. Det skal ske én gang, så det er det afsluttede verbum.
Z Naravno. Prijatno veče! | Selvfølgelig. God aften!
! Etagerne tælles som i Danmark: prizemlje er stuen, og prvi sprat er første sal.

# a2-vodic | Obilazak tvrđave | Rundvisning på fæstningen | Vodič | zindan | Du er på rundvisning på Kalemegdan. Guiden siger Vi (De).
T Ovo je kapija Zindan. Izgrađena je u petnaestom veku. | Det er porten Zindan. Den er bygget i det femtende århundrede.
C Spørg, hvem der byggede den.
R Ko ju je [sagradio]? | Hvem byggede den?
A A ko ju je sagradio? ; Ko ju je izgradio? ; Ko je sagradio kapiju? ; A ko je sagradio kapiju?
B Porten er hunkøn. Foran je bliver «den» til ju.
E Sagraditi er «bygge (færdig)»: ko je sagradio.
T Mađari, da čuvaju grad. Kule su okrugle, vidite? | Ungarerne, for at beskytte byen. Tårnene er runde, ser De?
C Spørg, om man kan gå op i tårnet.
R Da li može da se [ide] na kulu? | Kan man gå op i tårnet?
A Može li da se ide na kulu? ; Da li može na kulu? ; Mogu li da idem na kulu? ; Da li može da se ide gore?
B «Man kan» er može da se + verbet i han-formen. Tårnet er målet: akkusativ.
E Ići: ide. Da se ide er «at man går».
T Nažalost, danas ne. Ali pogled odavde je najlepši. | Desværre ikke i dag. Men udsigten herfra er den smukkeste.
C Spørg, om han vil tage et billede af jer.
R Možete li da nas [slikate]? | Kan De tage et billede af os?
A Da li možete da nas slikate? ; Možete li da nas slikate, molim Vas? ; Da li biste nas slikali?
B «Tage billede af» er ét verbum med akkusativ: «os» står lige efter da.
E Slikati er «tage billede af» og «male»: slikate.
T Naravno! Osmeh! … Evo. | Selvfølgelig! Smil! … Sådan.
C Sig tak, og at turen var meget interessant.
R Hvala! [Obilazak] je bio veoma zanimljiv. | Tak! Rundvisningen var meget interessant.
A Hvala! Bilo je veoma zanimljivo. ; Hvala Vam! Obilazak je bio zanimljiv. ; Hvala Vam, bilo je veoma zanimljivo.
B Rundvisningen er hankøn, så både «var» og tillægsordet passer til den.
E Obilazak er «rundtur, rundvisning» og hankøn: je bio.
Z Hvala Vama! Pazite na stepenice. | Selv tak! Pas på trappen.
! Zindan er også det tyrkiske ord for «fangekælder». Under osmannerne var der fængsel i tårnet.

# a2-benzin | Na putu za Niš | På vej til Niš | Radnik na pumpi | autoput | Du er i bil på vej sydpå og holder ind på en tankstation. I siger Vi (De).
T Dobar dan! Pun rezervoar? | Goddag! Fuld tank?
C Sig ja tak, og spørg, hvor langt der er til Niš.
R Da, hvala. Koliko [ima] do Niša? | Ja tak. Hvor langt er der til Niš?
A Da, molim. Koliko ima do Niša? ; Da. A koliko je daleko Niš? ; Da, molim Vas. Koliko je daleko Niš? ; Da, hvala. Koliko kilometara ima do Niša?
B «Hvor meget er der til» er koliko ima do + genitiv.
E Ima er også «der er». Koliko ima do … er «hvor langt er der til».
T Još sto kilometara. Ima radova na putu. | Hundrede kilometer endnu. Der er vejarbejde.
C Spørg, om der er en anden vej.
R Da li postoji [drugi] put? | Findes der en anden vej?
A Ima li drugi put? ; Da li ima drugi put? ; A postoji li drugi put? ; Da li ima neki drugi put?
B «Findes der» er da li postoji. Vejen er hankøn.
E Drugi er både «anden» og «den anden». Put er hankøn.
T Stari put, kroz sela. Lepši je, ali sporiji. | Den gamle vej gennem landsbyerne. Den er smukkere, men langsommere.
C Sig, at I så tager den gamle vej.
R Onda ćemo [ići] starim putem. | Så tager vi den gamle vej.
A Onda idemo starim putem. ; Idemo starim putem. ; Super, idemo starim putem. ; Onda ćemo starim putem.
B «Ad en vej» er instrumentalis uden præposition: starim putem.
E Ići bruges om at køre en vej. Put får -em i instrumentalis.
T Pametno! Stanite u Ćupriji na ručak. | Klogt! Stop i Ćuprija, og spis frokost.
C Sig tak for rådet.
R Hvala na [savetu]! | Tak for rådet!
A Hvala Vam na savetu! ; Hvala za savet! ; Mnogo hvala na savetu! ; Hvala lepo na savetu!
B «Tak for» er hvala na + lokativ.
E Savet er «råd» og hankøn: -u efter na.
Z Nema na čemu. Polako vozite! | Det var så lidt. Kør forsigtigt!
! På de serbiske motorveje betaler man vejafgift, putarina, ved bomme.
`),
  ...parseTalks('A2', 'Hos lægen og på apoteket', `
# a2-apoteka | U apoteci | På apoteket | Apotekarka | pekara-bw | Du er forkølet. Farmaceuten siger Vi (De).
T Dobar dan, izvolite. | Goddag, hvad kan jeg hjælpe med?
C Sig, at du har brug for noget mod hoste.
R Treba mi nešto protiv [kašlja]. | Jeg har brug for noget mod hoste.
A Treba mi nešto za kašalj. ; Dobar dan. Treba mi nešto protiv kašlja. ; Imate li nešto protiv kašlja? ; Imate li nešto za kašalj?
B «Jeg har brug for» er treba mi. Protiv (mod) kræver genitiv.
E Kašalj er hankøn, og i genitiv falder a'et ud: kašlja.
T Da li je kašalj suv? | Er det tør hoste?
C Sig ja, og at den er værst om natten.
R Da, i [najgori] je noću. | Ja, og den er værst om natten.
A Da, najgori je noću. ; Jeste, najgori je noću. ; Da, i noću je najgori. ; Jeste, i noću je gori.
B «Værst» er naj- + «værre». Hosten er hankøn.
E Loš bliver til gori og najgori.
T Uzimajte ovaj sirup tri puta dnevno. | Tag den her saft tre gange om dagen.
C Spørg, om du kan køre bil, når du tager den.
R Da li mogu da [vozim] ako ga uzimam? | Kan jeg køre bil, hvis jeg tager den?
A Mogu li da vozim ako ga uzimam? ; Da li smem da vozim? ; Smem li da vozim? ; Da li mogu da vozim?
B «Kan jeg» + da + nutid. Saften er hankøn: ga.
E Voziti: vozim. Efter da står verbet også i «jeg».
T Možete, nema alkohola. Još nešto? | Ja, der er ikke alkohol i. Ellers andet?
C Bed om tabletter mod hovedpine.
R I [tablete] za glavobolju, molim. | Og tabletter mod hovedpine, tak.
A Da, tablete za glavobolju, molim. ; I nešto za glavobolju, molim. ; Da, i tablete protiv glavobolje. ; I tablete protiv glavobolje, molim.
B «Mod» om medicin er tit za + akkusativ: det er «til» hovedpinen.
E Tableta er hunkøn. Akkusativ flertal er ens med nominativ: tablete.
Z Izvolite. Ako ne prođe za tri dana, idite kod lekara. | Værsgo. Går det ikke over på tre dage, så gå til lægen.
! Glavobolja er sat sammen af glava og boleti: «hoved-ondt».

# a2-zakazivanje | Zakazivanje kod zubara | Tid hos tandlægen | Sestra | cas | Du ringer til tandlægen, fordi du har tandpine. I siger Vi (De).
T Zubarska ordinacija, izvolite. | Tandklinikken, værsgo.
C Sig, at du har tandpine og har brug for en tid.
R Boli me zub i treba mi [termin]. | Jeg har tandpine og har brug for en tid.
A Dobar dan. Boli me zub i treba mi termin. ; Boli me zub. Treba mi termin. ; Treba mi termin, boli me zub.
B Tanden er subjekt: boli me. Tiden er også subjekt: treba mi.
E Termin er en aftalt tid hos lægen, tandlægen eller frisøren.
T Da li Vas boli stalno ili samo kad jedete? | Gør den ondt hele tiden, eller kun når De spiser?
C Sig, at den gør ondt hele tiden.
R [Stalno] me boli. | Den gør ondt hele tiden.
A Boli me stalno. ; Stalno. ; Stalno, i noću. ; Boli me stalno, i noću.
B Tidsordet kan stå først, så me på anden plads.
E Stalno er «hele tiden».
T Imamo slobodan termin sutra u osam i trideset. | Vi har en ledig tid i morgen klokken halv ni.
C Spørg, om de har noget i dag.
R Da li imate nešto već [danas]? | Har De noget allerede i dag?
A Imate li nešto danas? ; Da li imate nešto danas? ; A da li ima nešto danas? ; Zar nemate ništa danas?
B Brug «noget» og «allerede».
E Već danas er «allerede i dag».
T Hm … dođite u šest, ali ćete možda čekati. | Hm … kom klokken seks, men måske kommer De til at vente.
C Sig, at det ikke er noget problem, og at du kommer.
R Nije problem, [dolazim] u šest. Hvala! | Det er ikke noget problem, jeg kommer klokken seks. Tak!
A Nema problema. Dolazim u šest. Hvala! ; Nema problema, doći ću u šest. ; U redu, dolazim u šest. Hvala! ; Nije problem. Hvala Vam, dolazim!
B Om en aftale kan man bruge nutid, som på dansk.
E Dolaziti: dolazim. Doći ću betyder det samme.
Z Ponesite i zdravstvenu knjižicu ili pasoš. | Tag også sygesikringskort eller pas med.
! Sestra er «søster» og også «sygeplejerske» (medicinska sestra).

# a2-pregled | Pregled | Undersøgelsen | Doktor | drvored | Lægen har undersøgt dig. I siger Vi (De).
T Od kada se loše osećate? | Hvor længe har De haft det dårligt?
C Sig, at du har haft det dårligt siden i tirsdags.
R Od [utorka]. | Siden i tirsdags.
A Loše mi je od utorka. ; Osećam se loše od utorka. ; Od utorka se osećam loše. ; Od utorka mi je loše.
B Od (siden) kræver genitiv.
E Utorak i genitiv: a'et falder ud, utorka.
T Da li ste alergični na neke lekove? | Er De allergisk over for nogen medicin?
C Sig, at du ikke er allergisk over for noget.
R Nisam, koliko [znam]. | Nej, ikke så vidt jeg ved.
A Ne, koliko znam. ; Nisam. ; Koliko znam, nisam. ; Ne, ni na šta.
B Det korte nej er nisam. «Så vidt jeg ved» er koliko + «jeg ved».
E Znati: znam. Koliko znam er «så vidt jeg ved».
T To je samo virus. Pijte tečnost i odmarajte se. | Det er bare en virus. Drik væske, og hvil Dem.
C Spørg, hvor mange dage du skal blive hjemme.
R Koliko dana moram da [ostanem] kod kuće? | Hvor mange dage skal jeg blive hjemme?
A Koliko dugo moram da ostanem kod kuće? ; Koliko dana treba da ostanem kod kuće? ; A koliko dana moram da budem kod kuće?
B «Er nødt til» + da + nutid af det afsluttede «blive».
E Ostati: ostanem. Moram da ostanem.
T Tri dana. Ako Vam ne bude bolje, javite se. | Tre dage. Giv lyd, hvis De ikke får det bedre.
C Sig, at det gør du, og sig tak.
R [Hoću]. Hvala, doktore! | Det skal jeg nok. Tak, doktor!
A Hoću, hvala Vam! ; U redu, hoću. Hvala Vam! ; Javiću se. Hvala, doktore! ; Javiću se. Hvala Vam!
B Et kort løfte er verbet for «jeg vil» alene. Kaldeformen af doktor ender på -e.
E Hoću alene er «ja, det gør jeg».
Z Brzo ćete ozdraviti! | De bliver snart rask!
! Koliko znam er nyttigt i mange samtaler: «så vidt jeg ved».

# a2-zdrav-zivot | Zdrav život | Et sundt liv | Vuk | kalemegdan-park | Vuk er begyndt at træne og vil have dig med.
T Prestao sam da pušim i počeo da trčim! | Jeg er holdt op med at ryge og begyndt at løbe!
C Ros ham, og spørg, hvordan han har det.
R Bravo! Kako se [osećaš]? | Flot! Hvordan har du det?
A Svaka čast! Kako se osećaš? ; Bravo! A kako se osećaš? ; Bravo! Kako se sada osećaš? ; Svaka čast! A kako se osećaš?
B «Føle sig» har se på anden plads efter spørgeordet.
E Osećati se: osećaš se. Svaka čast er et andet ord for «flot klaret».
T Kao nov! Spavam bolje i imam više energije. | Som et nyt menneske! Jeg sover bedre og har mere energi.
C Sig, at du også gerne vil leve sundere.
R I ja želim da živim [zdravije]. | Jeg vil også gerne leve sundere.
A Ja isto želim da živim zdravije. ; I ja bih da živim zdravije. ; I ja hoću da živim zdravije. ; Želim i ja da živim zdravije.
B I ja er «også jeg». «Sundere» som biord ender på -ije.
E Zdravo som biord bliver til zdravije: «sundere».
T Onda manje burek, više salate! | Så mindre burek og mere salat!
C Sig, at du kan holde op med hvad som helst, undtagen burek.
R Mogu sve, [samo] ne bez bureka! | Jeg kan alt, bare ikke uden burek!
A Mogu sve, ali ne mogu bez bureka! ; Sve može, samo ne bez bureka! ; Ne mogu bez bureka! ; Ali ja ne mogu bez bureka!
B Bez kræver genitiv. «Bare ikke» er samo ne.
E Samo er «kun, bare».
T Dobro, jedan nedeljno. Sutra u sedam trčimo? | Okay, én om ugen. Løber vi i morgen klokken syv?
C Foreslå klokken otte, du er ikke morgenmenneske.
R [Radije] u osam, ne volim rano ustajanje. | Hellere klokken otte, jeg bryder mig ikke om at stå tidligt op.
A Može u osam? Ne volim rano ustajanje. ; Može li u osam? Ne volim da ustajem rano. ; Bolje u osam, ne volim rano ustajanje. ; Radije u osam. Ne volim da ustajem rano.
B «Hellere» er ét ord. At stå op er her et navneord på -nje.
E Radije er «hellere», af rado (gerne).
Z Važi, osam! I nema «samo još pet minuta»! | Okay, otte! Og ikke noget med «bare fem minutter til»!
! Svaka čast er en stor ros, ordret «al ære».
`),
  ...parseTalks('A2', 'Bolig og hverdag', `
# a2-buka | Glasna muzika | Høj musik | Komšija Goran | krovovi | Klokken er elleve om aftenen, og naboen ovenpå spiller høj musik. I er begge unge og siger ti (du).
T Ej, ćao! Izvini, jesi li ti odozdo? | Hej! Undskyld, er du nedenunder fra?
C Sig ja, og at musikken er lidt for høj.
R Jesam. Muzika je malo [glasna]. | Ja. Musikken er lidt høj.
A Da. Muzika je malo preglasna. ; Jesam. Muzika je malo preglasna. ; Da, muzika je malo glasna. ; Jesam, muzika je preglasna.
B Et kort ja er jesam. Musikken er hunkøn.
E Glasan er «høj, højlydt», og i hunkøn glasna.
T Joj, nisam znao da se toliko čuje! | Åh, jeg vidste ikke, at den kunne høres så meget!
C Sig, at du skal tidligt op i morgen.
R Sutra [moram] rano da ustanem. | Jeg skal tidligt op i morgen.
A Sutra ustajem rano. ; Moram rano da ustanem sutra. ; Sutra rano ustajem. ; Moram sutra rano da ustanem.
B «Er nødt til» + da + nutid af det afsluttede «stå op».
E Morati: moram. Ustanem kommer af ustati.
T Izvini, stvarno! Odmah ću utišati. | Undskyld, virkelig! Jeg skruer ned med det samme.
C Sig tak, og at det er en god sang.
R Hvala! Inače, [pesma] je super. | Tak! Sangen er forresten god.
A Hvala ti! Pesma je inače super. ; Hvala! Pesma je dobra. ; Hvala ti! Inače, pesma je dobra. ; Hvala! Ali pesma je super!
B Inače er «forresten, ellers». Sangen er subjekt.
E Pesma er både «sang» og «digt» og er hunkøn.
T Haha, hvala! Dođi u subotu, pravim žurku! | Haha, tak! Kom på lørdag, jeg holder fest!
C Sig, at så er du i det mindste ikke generet af musikken.
R Dolazim! Onda mi muzika neće [smetati]. | Jeg kommer! Så generer musikken mig ikke.
A Super, dolazim! Onda mi neće smetati muzika. ; Važi, dolazim! ; Odlično, onda mi muzika neće smetati! ; Dolazim! Tada mi muzika neće smetati.
B Smetati har dativ: mi. «Vil ikke» om musikken er neće + grundform.
E Smetati er «genere, forstyrre» og har personen i dativ.
Z To je rešenje! | Det er løsningen!
! I mange boligblokke skal der være ro om natten og midt på eftermiddagen. Det hedder kućni red, husordenen.

# a2-majstor | Curi voda | Vandet drypper | Majstor Zoran | novi-beograd | Hanen i køkkenet drypper, og håndværkeren er kommet. I siger Vi (De).
T Dobar dan, zvali ste me. Šta nije u redu? | Goddag, De har ringet efter mig. Hvad er der i vejen?
C Sig, at vandhanen i køkkenet drypper.
R Slavina u kuhinji [curi]. | Vandhanen i køkkenet drypper.
A Curi slavina u kuhinji. ; U kuhinji curi slavina. ; Dobar dan. Slavina u kuhinji curi.
B Vandhanen er subjekt, og stedet er lokativ efter u.
E Curiti er «dryppe, løbe»: curi.
T Od kada? | Siden hvornår?
C Sig, at det begyndte for tre dage siden.
R Počelo je [pre] tri dana. | Det begyndte for tre dage siden.
A Pre tri dana. ; Od pre tri dana. ; Već tri dana. ; To je počelo pre tri dana.
B «For … siden» er pre + tidsrummet. «Det begyndte» er intetkøn.
E Pre tri dana er «for tre dage siden».
T Aha. Treba novi ventil. Imam ga u kolima. | Aha. Der skal en ny ventil til. Jeg har den i bilen.
C Spørg, hvad reparationen kommer til at koste.
R Koliko će [koštati] popravka? | Hvad kommer reparationen til at koste?
A Koliko će to koštati? ; A koliko će koštati popravka? ; Koliko to košta? ; A koliko će to koštati?
B Koliko er første led, så će på anden plads og derefter grundformen.
E Koštati er «koste». Efter će står grundformen.
T Tri hiljade, sa delom. | Tre tusind med reservedelen.
C Sig, at det er i orden, og tilbyd ham en kaffe.
R Dogovoreno. Hoćete li [kafu]? | Det er en aftale. Vil De have kaffe?
A U redu. Hoćete li kafu? ; Važi. Da li želite kafu? ; U redu. Da li ste za kafu? ; Dogovoreno. Jeste li za kafu?
B Kaffen er det, han skal have: akkusativ.
E Kafa: kafu. Jeste li za kafu? er en anden almindelig måde at tilbyde kaffe på.
Z Može, ali kad završim! | Ja tak, men når jeg er færdig!
! En håndværker, der kommer hjem til en, bliver næsten altid budt på kaffe.

# a2-cimer | Traži se cimer | Bofælle søges | Tamara | soba | Du ringer på en annonce om et værelse. I er begge unge og siger ti (du).
T Ćao! Zoveš zbog sobe? | Hej! Ringer du på grund af værelset?
C Sig ja, og spørg, om værelset stadig er ledigt.
R Da. Da li je soba još [slobodna]? | Ja. Er værelset stadig ledigt?
A Da, da li je soba još slobodna? ; Da. Je li soba još slobodna? ; Zovem zbog sobe. Da li je još slobodna?
B Værelset er hunkøn, så «ledig» ender på -a.
E Slobodan mister a'et i midten: slobodna.
T Jeste! Velika je i ima balkon. Da li pušiš? | Ja! Det er stort og har altan. Ryger du?
C Sig nej, men at du har en kat.
R Ne, ali imam [mačku]. | Nej, men jeg har en kat.
A Ne pušim, ali imam mačku. ; Ne, ali imam jednu mačku. ; Ne pušim. Ali imam mačku.
B Katten er det, man har: akkusativ.
E Mačka er hunkøn: -u.
T Obožavam mačke! Koliko je stara? | Jeg elsker katte! Hvor gammel er den?
C Sig, at den er tre år og meget rolig.
R Ima tri godine i veoma je [mirna]. | Den er tre år og meget rolig.
A Tri godine. Veoma je mirna. ; Ima tri godine. Veoma je mirna. ; Ima tri godine i jako je mirna.
B Man «har» år. Efter tre: godine. Katten er hunkøn.
E Miran mister a'et i midten: mirna.
T Onda je primljena! A i ti, naravno. | Så er hun antaget! Og dig også, selvfølgelig.
C Spørg, hvornår du kan flytte ind.
R Super! Kad mogu da se [uselim]? | Super! Hvornår kan jeg flytte ind?
A Odlično! Kad mogu da se uselim? ; Haha, super! Kada mogu da se uselim? ; Kad možemo da se uselimo? ; Super! Kada mogu da se uselim?
B «Flytte ind» har se, som står lige efter da.
E Useliti se er «flytte ind»: uselim se. U- er «ind».
Z Već od prvog! | Allerede fra den første!
! Cimer er en mand, man bor sammen med, og cimerka er en kvinde.

# a2-pijaca-komsija | Pijaca ujutru | Et ærinde for naboen | Komšija Vasa | prodavac | Din ældre nabo har ondt i benet og beder om hjælp. Han siger du, og du siger Vi (De).
T Dete, da li ideš na pijacu? | Barn, skal du på markedet?
C Sig ja, og spørg, om han har brug for noget.
R Da, idem. Da li Vam [treba] nešto? | Ja, det skal jeg. Har De brug for noget?
A Idem. Treba li Vam nešto? ; Da. Da li Vam nešto treba? ; Da, idem. Treba li Vam nešto? ; Idem. Da li Vam treba nešto?
B «Er der noget nødvendigt for Dem?»: Vam er dativ på anden plads.
E Trebati i formen treba: det, man mangler, er subjekt.
T Kilo krompira i malo peršuna, molim te. | Et kilo kartofler og lidt persille, vær sød.
C Sig, at det er i orden, og spørg, om det er det hele.
R Naravno. Je li to [sve]? | Selvfølgelig. Er det det hele?
A Naravno. Da li je to sve? ; U redu. Je li to sve? ; Može. Da li je to sve? ; Važi. Još nešto?
B Je li …? er den korte måde at begynde et spørgsmål på.
E Sve er «alt»: to je sve.
T Evo ti novac. Kusur zadrži! | Her er pengene. Behold resten!
C Sig, at det behøver han slet ikke.
R Ma ne, nema [potrebe]! | Nej da, det behøves ikke!
A Nema potrebe! ; Ne treba, stvarno! ; Ne, ne, nema potrebe! ; Ma ne treba, komšija!
B Nema + genitiv: «der er intet behov».
E Potreba er «behov», og efter nema står genitiv: potrebe.
T Ti si zlatno dete. Čekam te sa kafom! | Du er et guldkorn. Jeg venter på dig med kaffe!
C Sig, at du er tilbage om en time.
R Vraćam se za [sat] vremena! | Jeg er tilbage om en time!
A Vraćam se za jedan sat! ; Dolazim za sat vremena! ; Za sat vremena sam tu! ; Biću tu za sat vremena!
B «Om» et stykke tid er za + akkusativ.
E Za sat vremena er «om en time».
Z Polako, nije žurba. | Tag det roligt, det haster ikke.
! Ældre mennesker kalder tit yngre for dete eller sine (søn), også når de er voksne. Sine kan siges til både mænd og kvinder.
`),
  ...parseTalks('A2', 'Mennesker og meninger', `
# a2-film | O filmu | Om filmen | Teodora | svetla | I kommer ud fra biografen.
T I? Kako ti se svideo film? | Nå? Hvad syntes du om filmen?
C Sig, at du var meget glad for den.
R Mnogo mi se [svideo]! | Jeg kunne virkelig godt lide den!
A Veoma mi se svideo! ; Svideo mi se! ; Baš mi se svideo! ; Mnogo mi se svideo film!
B Filmen er subjekt og hankøn. Små ord: mi før se. Je falder væk.
E Svideti se i datid: filmen er hankøn, derfor svideo.
T Meni nije. Predugačak je. | Det kunne jeg ikke. Den er for lang.
C Sig, at du er uenig, og at slutningen var fremragende.
R Ne slažem se. [Kraj] je bio odličan! | Det er jeg ikke enig i. Slutningen var fremragende!
A Ne slažem se! Kraj je bio super! ; Ja se ne slažem. Kraj je odličan! ; Ne slažem se, kraj je bio odličan.
B «Være enig» er slagati se. Slutningen er hankøn.
E Kraj er «slutning, ende» og hankøn: je bio odličan.
T Dobro, kraj jeste. A glavna glumica? | Okay, slutningen var. Og den kvindelige hovedrolle?
C Sig, at hun spiller bedre end i den forrige film.
R Glumi [bolje] nego u prošlom filmu. | Hun spiller bedre end i den forrige film.
A Ona glumi bolje nego u prošlom filmu. ; Bolja je nego u prošlom filmu. ; Igra bolje nego u prošlom filmu.
B «End» foran en præposition er nego. «Den forrige film» er lokativ.
E Dobro bliver til bolje: «bedre» om måden, man gør noget på.
T Tu si u pravu. Gde ćemo sad? | Det har du ret i. Hvor skal vi så hen nu?
C Foreslå, at I går ud at spise noget.
R Hajde da [pojedemo] nešto! | Lad os spise noget!
A Hajde da nešto pojedemo! ; Hajde da jedemo nešto! ; Idemo da jedemo nešto? ; Da idemo nešto da pojedemo?
B «Lad os» er hajde da + nutid i «vi». Det er én gang, så brug det afsluttede verbum.
E Pojesti: pojedemo. Det er parret til jesti.
Z Konačno smo se složili! | Endelig blev vi enige!
! Slagati se er «være enig», og det afsluttede par er složiti se, «blive enig».

# a2-nova-devojka | Upoznao sam nekoga | Jeg har mødt nogen | Luka | zalazak | Luka er usædvanligt glad, og I sidder ved floden.
T Moram nešto da ti kažem. Upoznao sam nekoga! | Jeg skal fortælle dig noget. Jeg har mødt nogen!
C Sig virkelig, og bed ham fortælle.
R Stvarno? [Pričaj]! | Virkelig? Fortæl!
A Stvarno? Pričaj mi! ; Zaista? Pričaj! ; Ma nemoj! Pričaj! ; Ozbiljno? Pričaj!
B Bydeform til en ven: pričaju uden -u.
E Pričati i bydeform: pričaj!
T Zove se Sara. Radi u muzeju i svira violinu. | Hun hedder Sara. Hun arbejder på et museum og spiller violin.
C Spørg, hvor de mødte hinanden.
R Gde ste se [upoznali]? | Hvor mødte I hinanden?
A A gde ste se upoznali? ; Kako ste se upoznali? ; A kako ste se upoznali?
B «Mødte hinanden» er upoznati se. Rækkefølgen er ste og så se.
E Upoznati se er «lære hinanden at kende». De er to: -li.
T U redu za palačinke! Ona je bila iza mene. | I køen til pandekager! Hun stod bag mig.
C Sig, at det er meget romantisk.
R To je baš [romantično]! | Det er virkelig romantisk!
A Baš romantično! ; Kako romantično! ; Veoma romantično! ; To je veoma romantično!
B To (det) er intetkøn, så tillægsordet ender på -o.
E Romantičan er «romantisk», og om «det» romantično.
T U subotu dolazi na večeru. Šta da kuvam?! | På lørdag kommer hun til middag. Hvad skal jeg lave?!
C Foreslå, at han laver pandekager.
R [Napravi] palačinke! | Lav pandekager!
A Pa palačinke! ; Palačinke, naravno! ; Napravi joj palačinke! ; Treba da napraviš palačinke!
B Bydeform af det afsluttede «lave»: han skal gøre det én gang.
E Napraviti i bydeform: napravi!
Z Genije! Ti si genije! | Geni! Du er et geni!
! Ma nemoj! er «det siger du ikke!». Ordret er det «lad være!».

# a2-savet | Treba mi savet | Jeg har brug for et råd | Ana | most | Ana har fået tilbudt et job i en anden by.
T Dobila sam posao u Novom Sadu. Ne znam šta da radim. | Jeg har fået et job i Novi Sad. Jeg ved ikke, hvad jeg skal gøre.
C Lykønsk hende, og spørg, om jobbet er godt.
R Čestitam! Da li je posao [dobar]? | Tillykke! Er det et godt job?
A Čestitam! Je li posao dobar? ; Čestitam ti! Da li je to dobar posao? ; Čestitam! A da li je posao dobar?
B Jobbet er hankøn, så tillægsordet har ingen endelse.
E Posao er hankøn: dobar.
T Bolji je nego ovaj, ali svi moji prijatelji su ovde. | Det er bedre end det her, men alle mine venner er her.
C Sig, at Novi Sad ikke er langt væk.
R Novi Sad nije [daleko]. | Novi Sad er ikke langt væk.
A Ali Novi Sad nije daleko. ; Pa Novi Sad nije daleko! ; Novi Sad je blizu. ; To nije daleko!
B «Er ikke» er ét ord. «Langt væk» bøjes ikke.
E Daleko er et biord og bøjes ikke.
T Istina, voz ide brzo. A šta ti misliš? | Det er rigtigt, toget kører hurtigt. Hvad synes du?
C Sig, at hun skal prøve det i et år.
R [Probaj] godinu dana, pa vidi. | Prøv det i et år, og se så.
A Probaj godinu dana. ; Probaj na godinu dana. ; Treba da probaš godinu dana. ; Po mom mišljenju, probaj godinu dana.
B Bydeform til en veninde: probaju uden -u. Tidsrummet har ingen præposition.
E Probati i bydeform: probaj!
T Dolazićeš mi u goste? | Kommer du på besøg?
C Lov, at du kommer hver måned.
R [Svakog] meseca! | Hver måned!
A Naravno, svakog meseca! ; Dolaziću svakog meseca! ; Obećavam, svakog meseca! ; Naravno! Svakog meseca!
B «Hver måned» er genitiv uden præposition.
E Svaki mesec i genitiv: svakog meseca. Tid kan stå i genitiv alene.
Z Onda prihvatam! Hvala ti. | Så siger jeg ja! Tak.
! Ići u goste er «tage på besøg», og imati goste er «have gæster».

# a2-razlike | Danska i Srbija | Danmark og Serbien | Gospodin Petrović | bedem | Din nabo er nysgerrig efter Danmark. I siger Vi (De).
T Recite mi, kakvi su ljudi u Danskoj? | Sig mig, hvordan er folk i Danmark?
C Sig, at de er venlige, men stillere.
R Ljubazni su, ali [tiši]. | De er venlige, men stillere.
A Ljubazni su, ali su tiši. ; Ljudi su ljubazni, ali tiši. ; Ljubazni, ali tiši. ; Oni su ljubazni, ali su tiši.
B Folk er flertal i hankøn: begge tillægsord ender på -i.
E Tih bliver til tiši: h bliver til š.
T Tiši od nas? To nije teško! A hrana? | Stillere end os? Det er ikke svært! Og maden?
C Sig, at maden i Serbien er bedre.
R [Hrana] je bolja u Srbiji! | Maden er bedre i Serbien!
A U Srbiji je hrana bolja! ; Hrana u Srbiji je bolja! ; Iskreno, hrana je bolja u Srbiji! ; Bolja je u Srbiji!
B Maden er hunkøn, så «bedre» ender på -a.
E Hrana er «mad» og hunkøn.
T Znao sam! A šta Vam ovde najviše nedostaje? | Jeg vidste det! Og hvad savner De mest her?
C Sig, at du savner din familie og cyklen.
R Nedostaju mi [porodica] i bicikl. | Jeg savner min familie og cyklen.
A Porodica i bicikl. ; Porodica i moj bicikl. ; Nedostaju mi porodica i moj bicikl. ; Nedostaje mi porodica, i bicikl.
B Det, man savner, er subjekt, og personen er mi. To ting: -ju.
E Nedostajati er «mangle, være savnet»: familien er subjekt og står i grundform.
T Bicikl! Sa našim brdima? | Cyklen! Med vores bakker?
C Sig, at det er derfor, du har så stærke ben.
R Zato imam [jake] noge! | Det er derfor, jeg har stærke ben!
A Zato imam tako jake noge! ; Da, zato imam jake noge! ; Pa zato imam jake noge!
B Zato er «derfor». Benene er hunkøn flertal i akkusativ.
E Jak i hunkøn flertal: jake noge.
Z Haha! Svaka Vam čast! | Haha! Al ære og respekt!
! Nedostaješ mi er «jeg savner dig», ordret «du mangler mig».
`),
]
