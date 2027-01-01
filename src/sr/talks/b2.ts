import { parseTalks } from '../dsl'

// Samtalerne på B2, emne for emne. Formatet er forklaret i dsl.ts. Id'er og replikkernes rækkefølge må ikke ændres.
// Svarene er skrevet, så de passer uanset køn: «vi», nutid, fremtid, upersonlige sætninger eller datid uden «jeg».

export const TOPICS_B2 = ['Debat og samfund', 'På arbejdet', 'Bøger, film og kunst', 'Klager og forhandling', 'Historier fra livet', 'Familie og generationer', 'Krop og sind', 'Beograd indefra']

export const TALKS_B2 = [
  ...parseTalks('B2', 'Debat og samfund', `
# b2-park | Park ili parking? | Park eller parkering? | Jovana | kalemegdan-park | Der skal måske bygges en parkeringsplads i den lille park ved jeres hus.
T Jesi li u toku? Hoće da poseku drveće u našem parku! | Er du opdateret? De vil fælde træerne i vores park!
C Spørg, hvem der har besluttet det.
R Ko je to [odlučio]? | Hvem har besluttet det?
A A ko je to odlučio? ; Ko je doneo tu odluku? ; Ma daj! Ko je to odlučio?
B «Hvem» får altid verbet i hankøn. Det er sket én gang, så verbet er afsluttet.
E Ko bøjes som hankøn: odlučio, også når svaret er en kvinde.
T Navodno opština. Kažu da fali mesta za parkiranje. | Angiveligt kommunen. De siger, at der mangler parkeringspladser.
C Sig, at der er en anden løsning, for eksempel en garage.
R Sigurno postoji neko drugo [rešenje], na primer garaža. | Der findes helt sikkert en anden løsning, for eksempel en garage.
A Postoji i drugo rešenje, na primer garaža. ; Ima i drugih rešenja, recimo garaža. ; Mora da postoji drugo rešenje, na primer garaža.
B «Der findes» er postoji, og løsningen er subjekt i intetkøn. «For eksempel» er na primer.
E Rešenje er intetkøn, derfor drugo rešenje.
T Upravo! Skupljamo potpise. Hoćeš li da potpišeš? | Netop! Vi samler underskrifter. Vil du skrive under?
C Sig selvfølgelig, og at du også taler med naboerne.
R Naravno. [Razgovaraću] i sa komšijama. | Selvfølgelig. Jeg taler også med naboerne.
A Naravno! Pričaću i sa komšijama. ; Hoću, naravno. Razgovaraću i sa komšijama. ; Naravno, i pitaću komšije.
B Futur skrives sammen med verbet, når det står først. «Med» flere personer: sa + -ama.
E Razgovarati bliver i futur til razgovaraću.
T Sastanak je u četvrtak. Ako nas bude mnogo, moraće da nas saslušaju. | Mødet er på torsdag. Hvis vi bliver mange, er de nødt til at høre på os.
C Sig, at jo flere I er, jo bedre.
R Što nas [bude] više, to bolje. | Jo flere vi bliver, jo bedre.
A Što više, to bolje. ; Što nas je više, to bolje. ; Naravno, što više ljudi, to bolje.
B «Jo … jo …» er što … to … med højere grad. Om fremtiden kan der stå futur II.
E «Jo … jo …» er što … to …: što više, to bolje.
Z Vidimo se u četvrtak! Ponesi glas i termos. | Vi ses på torsdag! Tag din stemme og en termokande med.
! Fali betyder «mangler» og er mere uformelt end nedostaje.

# b2-deca-ekrani | Deca i ekrani | Børn og skærme | Nikola | baloni | Nikola og du diskuterer, hvor meget børn må bruge skærme.
T Ja bih deci potpuno zabranio telefone. | Jeg ville helt forbyde børn telefoner.
C Spørg, om han ikke overdriver lidt.
R Zar malo ne [preteruješ]? | Overdriver du ikke lidt?
A Ne preteruješ li malo? ; Mislim da malo preteruješ. ; Malo preteruješ, zar ne?
B At undre sig: zar + nægtelse. «Overdrive» er preterivati, og -ivati bliver til -uje-.
E Preterivati: preterujem, preteruješ.
T Možda. Ali pogledaj ih u parku. Niko više ne igra fudbal! | Måske. Men se dem i parken. Der er ingen, der spiller fodbold mere!
C Sig, at forbud sjældent hjælper, og at det er bedre at sætte en grænse.
R Zabrane retko pomažu. Bolje je postaviti [granicu]. | Forbud hjælper sjældent. Det er bedre at sætte en grænse.
A Zabrana retko pomaže. Bolje je postaviti granice. ; Mislim da zabrane ne pomažu. Bolje je postaviti granicu. ; Zabrane ne pomažu, treba postaviti granicu.
B Et almindeligt udsagn i nutid. Efter «det er bedre» kan man bruge grundform.
E Granica er det, man sætter: akkusativ -u.
T A kako ćeš im objasniti granicu kad i roditelji stalno gledaju u ekran? | Og hvordan vil du forklare dem grænsen, når forældrene også hele tiden kigger på skærmen?
C Sig, at det er netop problemet, og at børn gør, hvad de ser.
R U tome i jeste problem. Deca rade ono [što] vide. | Det er netop problemet. Børn gør det, de ser.
A Upravo to je problem. Deca rade ono što vide. ; To i jeste problem: deca rade ono što vide. ; Baš u tome je problem. Deca rade ono što vide.
B «Det, som» er ono što. «Det er netop» forstærkes med i jeste.
E Ono što er «det, som». Koji kan ikke bruges her.
T Dobro, znači prvo da zabranimo roditeljima. | Okay, så skal vi først forbyde det for forældrene.
C Sig, at du går med til det, og at han kan begynde med at lægge sin egen telefon væk.
R Pristajem! Ti počni tako što ćeš [skloniti] svoj telefon. | Det går jeg med til! Begynd du med at lægge din egen telefon væk.
A Slažem se. Počni od svog telefona! ; Pristajem! Počni od svog telefona. ; Može, a ti prvi skloni telefon!
B «Gå med til» er pristati, i nutid pristajem. «Ved at» er tako što + sætning.
E Tako što ćeš + grundform: «ved at du lægger væk».
Z Uh. Samo da vidim ko mi je pisao … | Uh. Jeg skal bare lige se, hvem der har skrevet …
! Pristati er «gå med til», og pristajati er det uafsluttede makkerpar.

# b2-posao-inostranstvo | Otići ili ostati? | Rejse eller blive? | Luka | avion | Luka er færdiguddannet og overvejer at flytte til udlandet.
T Svi moji drugovi su otišli. Nemačka, Norveška, Kanada … | Alle mine venner er rejst. Tyskland, Norge, Canada …
C Spørg, hvad der holder ham tilbage.
R A šta tebe [zadržava] ovde? | Og hvad holder dig her?
A A šta te zadržava ovde? ; Šta te drži ovde? ; Zašto ti ne odeš?
B «Holde tilbage» er zadržavati, og «hvad» er subjekt. «Dig» med tryk er tebe.
E Šta er subjekt og får verbet i ental: zadržava.
T Porodica. I kafa koju ne moraš da zakažeš dve nedelje unapred. | Familien. Og kaffe, man ikke skal aftale to uger i forvejen.
C Sig, at det er præcis det, du vil savne.
R Baš će mi to [nedostajati]. | Det er netop det, jeg kommer til at savne.
A To će i meni nedostajati! ; Upravo to će mi nedostajati. ; Razumem te. Baš to će mi nedostajati.
B Det, man savner, er subjekt, og den, der savner, står i dativ. Futur: će + grundform.
E Mi viser, hvem der savner. Efter će står grundformen.
T A s druge strane, plata … Ovde ne mogu ni stan da iznajmim sam. | Men på den anden side lønnen … Her kan jeg ikke engang leje en lejlighed alene.
C Foreslå, at han rejser for et par år og derefter kommer tilbage.
R Mogao bi da odeš na par godina, pa da se [vratiš]. | Du kunne rejse et par år og så komme tilbage.
A Idi na par godina, pa se vrati. ; Možda da odeš na par godina, pa da se vratiš? ; Zašto ne odeš na par godina, pa se onda vratiš?
B «Du kunne» er kondicional til en mand. To handlinger efter hinanden: pa. Begge er afsluttede.
E Vratiti se er afsluttet: da se vratiš.
T To svi kažu. A onda dobiju decu i kredit. | Det siger alle. Og så får de børn og lån.
C Sig, at der ikke findes et forkert svar, hvis han er ærlig over for sig selv.
R Nema pogrešnog odgovora ako si iskren prema [sebi]. | Der er ikke noget forkert svar, hvis du er ærlig over for dig selv.
A Nema pogrešne odluke ako si iskren prema sebi. ; Nijedan odgovor nije pogrešan ako si iskren prema sebi. ; Ne postoji pogrešan odgovor ako si iskren prema sebi.
B «Der er ikke» har genitiv. «Over for» er prema + dativ.
E Prema har dativ: sebi.
Z Hvala. Sad mi je još teže, ali na dobar način. | Tak. Nu er det endnu sværere, men på en god måde.
! Mange unge fra Serbien rejser til udlandet for at arbejde. Man kalder det tit odliv mozgova, «hjerneflugt».

# b2-vesti | Lažna vest | Den falske nyhed | Gospođa Nada | trafika | Gospođa Nada har læst noget mærkeligt på nettet. I siger De.
T Zamislite, piše da će kafa biti zabranjena! | Tænk Dem, der står, at kaffe bliver forbudt!
C Spørg, hvor hun har læst det.
R Gde ste to [pročitali]? | Hvor har De læst det?
A A gde ste to pročitali? ; Ma ne! Gde ste to pročitali? ; Gde to piše?
B Høflig datid ender på -li, også til én. Det er læst færdigt, så verbet er afsluttet.
E Med Vi: ste + -li.
T Na internetu. Poslala mi je sestra, a njoj komšinica. | På internettet. Min søster sendte mig det, og hun fik det af naboen.
C Sig, at man altid bør tjekke kilden.
R Uvek bi trebalo [proveriti] izvor. | Man bør altid tjekke kilden.
A Uvek treba proveriti izvor. ; Trebalo bi uvek proveriti izvor. ; Izvor uvek treba proveriti.
B «Man bør» er trebalo bi uden person. Derefter kan der stå grundform.
E Uden person står trebalo bi med grundform: proveriti.
T A kako se to radi? | Og hvordan gør man det?
C Forklar, at man ser, om andre aviser også skriver om det.
R Pogledate da li i druge novine [pišu] o tome. | De ser, om andre aviser også skriver om det.
A Vidite da li i drugi mediji pišu o tome. ; Proverite da li i druge novine pišu o tome. ; Pogledajte da li i drugi pišu o tome.
B Indirekte spørgsmål med da li. «Også andre» er i druge. Novine er altid flertal.
E Novine er flertal: pišu.
T Ne pišu. Samo jedan sajt koji prodaje čaj. | Det gør de ikke. Kun en hjemmeside, der sælger te.
C Sig, at så er det klart, hvem der har gavn af nyheden.
R Onda je jasno [kome] ta vest odgovara. | Så er det klart, hvem den nyhed passer fint for.
A E, onda je sve jasno! ; Onda je jasno zašto to pišu. ; Onda je jasno ko ima koristi od te vesti.
B «Passe (nogen godt)» er odgovarati + dativ. «Hvem» skal altså stå i dativ.
E Odgovarati nekome: «passe nogen». Ko bliver til kome.
Z Bezobraznici! Idem da skuvam kafu, za inat. | De frække mennesker! Jeg går ud og laver kaffe, på trods.
! Za inat eller iz inata er «på trods», bare for at vise dem.
`),
  ...parseTalks('B2', 'På arbejdet', `
# b2-povisica | Razgovor o plati | Samtale om løn | Šefica | novi-beograd | Du vil bede om højere løn. Chefen siger De til dig.
T Izvolite, tražili ste sastanak. | Værsgo, De har bedt om et møde.
C Sig, at du gerne vil tale om din løn.
R Da, želim da razgovaramo o mojoj [plati]. | Ja, jeg vil gerne tale om min løn.
A Hvala što imate vremena. Želim da razgovaramo o mojoj plati. ; Hteo bih da razgovaramo o mojoj plati. ; Htela bih da razgovaramo o mojoj plati.
B «Tale om» er razgovarati o + lokativ. Efter «vil gerne» kommer da + vi-formen.
E Plata er hunkøn: lokativ plati.
T Razumem. Koji su vaši argumenti? | Jeg forstår. Hvad er Deres argumenter?
C Sig, at du det seneste år har overtaget to nye projekter.
R U poslednjih godinu dana [vodim] i dva nova projekta. | Det seneste år har jeg også ledet to nye projekter.
A Poslednjih godinu dana vodim dva nova projekta. ; Od prošle godine vodim i dva nova projekta. ; Već godinu dana vodim još dva projekta.
B Det er stadig i gang, så verbet står i nutid. Efter «to» ender navneordet på -a.
E Noget, der stadig er i gang, står i nutid: vodim.
T To je tačno, i radite ih dobro. Ali budžet je mali. | Det er rigtigt, og De gør det godt. Men budgettet er lille.
C Spørg, om I så kan aftale en lønforhøjelse fra januar.
R Da li bismo onda mogli da [dogovorimo] povišicu od januara? | Kunne vi så aftale en lønforhøjelse fra januar?
A Možemo li da dogovorimo povišicu od januara? ; A povišica od januara? Da li je to moguće? ; Da li bi onda bila moguća povišica od januara?
B Høfligt spørgsmål med kondicional for «vi». Derefter da + afsluttet verbum.
E Dogovoriti er afsluttet: «nå til enighed om».
T To zvuči razumno. Poslaću vam predlog do petka. | Det lyder rimeligt. Jeg sender Dem et forslag senest fredag.
C Sig tak, og at du gerne vil have det skriftligt.
R Hvala. Bilo bi mi drago da to dobijem u [pisanoj] formi. | Tak. Jeg vil gerne have det skriftligt.
A Hvala vam. Želim da to dobijem i pismeno. ; Hvala, voleo bih to i pismeno. ; Hvala, volela bih to i pismeno.
B «Jeg ville være glad for» er bilo bi mi drago da. «I skriftlig form» er lokativ.
E Forma er hunkøn: u pisanoj formi.
Z Naravno. I hvala što ste došli direktno kod mene. | Selvfølgelig. Og tak, fordi De kom direkte til mig.
! Plata er løn for en måned. Man opgiver den tit «på hånden»: na ruke.

# b2-konflikt-kolege | Nesporazum | En misforståelse | Filip | studentski | Din kollega Filip er sur, fordi du ikke nævnte ham på mødet. I siger du.
T Na sastanku moje ime nije ni spomenuto! | På mødet blev mit navn ikke engang nævnt!
C Sig, at det ikke var med vilje, og undskyld.
R Nije bilo [namerno]. Izvini, molim te. | Det var ikke med vilje. Undskyld.
A Izvini, nije bilo namerno. ; Žao mi je, nije bilo namerno. ; Izvini, stvarno nije bilo namerno.
B «Det var ikke» uden subjekt er intetkøn: nije bilo. «Med vilje» er ét ord.
E Namerno er «med vilje», og slučajno er «ved et tilfælde».
T Radio sam na tome tri nedelje! | Jeg arbejdede på det i tre uger!
C Sig, at du ved det, og at det uden ham ikke ville have været muligt.
R Znam. Bez tebe to ne bi bilo [moguće]. | Det ved jeg. Uden dig havde det ikke været muligt.
A Znam, bez tebe to ne bi bilo moguće. ; Znam to. Bez tebe ne bismo uspeli. ; Znam, i bez tebe to ne bi bilo moguće.
B «Uden» er bez + genitiv. Nægtet kondicional: ne bi bilo.
E Bez har genitiv: tebe. Moguće er intetkøn, fordi subjektet er to.
T Zašto to onda niko nije čuo od tebe? | Hvorfor hørte ingen det så fra dig?
C Sig, at du skriver til alle i dag, og at chefen også får det at vide.
R Danas ću pisati [svima]. I šef će znati. | Jeg skriver til alle i dag. Chefen får det også at vide.
A Pisaću svima danas, i šefu. ; Još danas ću svima poslati mejl, i šefu. ; Danas ću to napisati svima, pa i šefu.
B «Til alle» er dativ af svi. Futur: det lille ord står efter «i dag».
E Svi bliver i dativ til svima.
T Dobro. Hvala. Možda sam i ja preterao. | Okay. Tak. Måske overdrev jeg også.
C Foreslå, at I næste gang præsenterer det sammen.
R Sledeći put ćemo to [zajedno] predstaviti. | Næste gang præsenterer vi det sammen.
A Sledeći put predstavljamo zajedno, važi? ; Hajde da to sledeći put predstavimo zajedno. ; Predlažem da sledeći put zajedno predstavimo projekat.
B «Næste gang» uden præposition. Futur for «vi». «Sammen» er zajedno.
E Zajedno er «sammen» og ændrer sig ikke.
Z Važi. I ti plaćaš kafu. | Aftale. Og du betaler kaffen.
! Nesporazum er en misforståelse: ne + sporazum, «ikke-aftale».

# b2-rad-od-kuce | Sastanak preko interneta | Onlinemødet | Ana | soba | Du og Ana er til onlinemøde. Forbindelsen driller.
T Halo? Čujemo li se? | Hallo? Kan vi høre hinanden?
C Sig, at du hører hende, men at billedet er frosset.
R Čujem te, ali slika se [zamrzla]. | Jeg kan høre dig, men billedet er frosset.
A Čujem, ali slika se zamrzla. ; Čujemo se, ali slika se zamrzla. ; Čujem te dobro, ali slika stoji.
B «Jeg hører dig»: det lille ord for «dig» efter verbet. Billedet er hunkøn.
E Zamrznuti se er «fryse til». Hunkøn: zamrzla.
T Evo, sad sam isključila kameru. Da li je bolje? | Sådan, nu har jeg slukket kameraet. Er det bedre?
C Sig meget bedre, og spørg, om hun kan dele præsentationen.
R Mnogo bolje. Možeš li da [podeliš] prezentaciju? | Meget bedre. Kan du dele præsentationen?
A Jeste, mnogo bolje. Možeš li da podeliš prezentaciju? ; Bolje je. Da li možeš da podeliš ekran? ; Mnogo je bolje. Podeli prezentaciju, molim te.
B «Meget bedre» er mnogo + højere grad. Efter «kan du» kommer da + afsluttet verbum.
E Podeliti er «dele» én gang: podeliš.
T Delim. Vidiš li drugi slajd? | Jeg deler. Kan du se slide to?
C Sig ja, men at tallene for marts mangler.
R Vidim, ali nedostaju [podaci] za mart. | Ja, men tallene for marts mangler.
A Da, ali nedostaju podaci za mart. ; Vidim, ali nema podataka za mart. ; Vidim. Samo, fale podaci za mart.
B «Mangle» med de manglende ting som subjekt i flertal. «For» er za + akkusativ.
E Podaci er flertal af podatak, «oplysning, data».
T U pravu si! Dodaću ih odmah. | Du har ret! Jeg tilføjer dem med det samme.
C Sig, at hun ikke behøver at skynde sig, mødet med kunden er først i morgen.
R Ne moraš da žuriš, sastanak s klijentom je [tek] sutra. | Du behøver ikke skynde dig, mødet med kunden er først i morgen.
A Nema žurbe, sastanak je tek sutra. ; Polako, sastanak s klijentom je tek sutra. ; Ne žuri, sastanak je tek sutra.
B «Behøver ikke» er ne moraš. «Først» om tid er et kort ord foran tidspunktet.
E Tek er «først, ikke før».
Z Hvala bogu! … Halo? Opet se zamrzlo! | Gudskelov! … Hallo? Nu er det frosset igen!
! Čujemo se betyder også «vi tales ved». Man slutter tit en samtale sådan.

# b2-otkaz | Dajem otkaz | Jeg siger op | Marko | kiosk | Marko vil sige sit job op for at åbne en café.
T Odlučio sam. Dajem otkaz i otvaram kafić! | Jeg har besluttet mig. Jeg siger op og åbner en café!
C Sig, at det er modigt, og spørg, om han har en plan.
R To je [hrabro]! A imaš li plan? | Det er modigt! Og har du en plan?
A Svaka čast! A imaš li plan? ; Hrabro! Imaš li plan? ; To je hrabro. Da li imaš neki plan?
B «Det er» + tillægsord i intetkøn. Spørgsmål med verbet først og li.
E To er intetkøn: hrabro.
T Imam ideju. To je skoro plan. | Jeg har en idé. Det er næsten en plan.
C Spørg, hvor mange penge han skal bruge for at begynde.
R Koliko ti novca [treba] da počneš? | Hvor mange penge skal du bruge for at begynde?
A Koliko novca ti treba za početak? ; A koliko ti treba novca da počneš? ; Koliko para ti treba za početak?
B Mængden er subjekt, så verbet står i ental. Den, der har brug for noget, står i dativ.
E Ti treba: «du har brug for». Efter koliko står verbet i ental.
T Banka kaže mnogo. Mama kaže još više. | Banken siger meget. Mor siger endnu mere.
C Råd ham til først at prøve i weekenderne, mens han stadig har løn.
R Možda da prvo probaš vikendom, dok još imaš [platu]? | Skulle du måske først prøve i weekenderne, mens du stadig har løn?
A Probaj prvo vikendom, dok još imaš platu. ; Zašto ne probaš prvo vikendom, dok imaš platu? ; Bolje prvo probaj vikendom, dok još imaš platu.
B «Skulle du måske» er možda da + du-formen. «Mens» er dok + nutid.
E Plata er det, han har: akkusativ -u.
T Hm. To uopšte nije glupo. | Hm. Det er slet ikke dumt.
C Sig, at du bliver hans første gæst.
R Ja ću biti tvoj prvi [gost]! | Jeg bliver din første gæst!
A Ja sam ti prvi gost! ; Biću tvoj prvi gost! ; A ja ću ti biti prvi gost!
B Futur af «være»: ću biti. Rollen står i nominativ.
E Efter biti står nominativ: prvi gost.
Z Onda plaćaš duplo. Samo porodica pije besplatno! | Så betaler du dobbelt. Kun familien drikker gratis!
! Dati otkaz er «sige op», dobiti otkaz er «blive fyret».
`),
  ...parseTalks('B2', 'Bøger, film og kunst', `
# b2-roman | Kraj romana | Romanens slutning | Milica | knjizara | I har læst den samme roman og er uenige om slutningen.
T Završila sam roman. Kraj me je razočarao! | Jeg er færdig med romanen. Slutningen skuffede mig!
C Sig, at du mener, at slutningen er det bedste.
R Po mom [mišljenju], kraj je najbolji deo. | Efter min mening er slutningen den bedste del.
A Ja mislim da je kraj najbolji deo. ; Meni je kraj najbolji deo! ; Zaista? Po mom mišljenju, kraj je najbolji.
B «Efter min mening» er po + lokativ. «Den bedste» begynder med naj-.
E Po mom mišljenju er fast: lokativ -u.
T Ali ne saznamo da li se on vratio! | Men vi får ikke at vide, om han kom tilbage!
C Sig, at det er meningen: læseren skal selv beslutte.
R U tome je stvar. Čitalac treba sam da [odluči]. | Det er det, det handler om. Læseren skal selv beslutte.
A To i jeste poenta. Čitalac sam odlučuje. ; Pa u tome je stvar: čitalac treba sam da odluči. ; Pisac želi da čitalac sam odluči.
B «Det er sagen» er u tome je stvar. «Selv» retter sig efter læseren.
E Odlučiti er afsluttet: én beslutning.
T Ja sam platila knjigu. Neka pisac odluči! | Jeg har betalt for bogen. Lad forfatteren beslutte!
C Spørg, hvad hun tror, der skete.
R A šta ti misliš da se [dogodilo]? | Og hvad tror du, der skete?
A A šta misliš, šta se dogodilo? ; A šta se, po tebi, desilo? ; Šta misliš da se desilo?
B «Hvad tror du, at …» er šta misliš da. «Hvad» er intetkøn.
E Dogoditi se og desiti se betyder det samme. Intetkøn: -lo.
T Vratio se, naravno. Ostavio je kaput na vratima. | Han kom selvfølgelig tilbage. Han havde efterladt frakken på døren.
C Sig, at du slet ikke havde lagt mærke til det, og at du må læse den igen.
R Kaput! Moram da je pročitam [ponovo]. | Frakken! Jeg må læse den igen.
A Kaput! Moram ponovo da je pročitam. ; Stvarno, kaput! Moram opet da je čitam. ; Kaput … Moram ponovo da pročitam kraj.
B «Den» om bogen er je og står lige efter da. «Igen» er ponovo.
E Ponovo og opet betyder «igen».
Z Vidiš? Kraj ipak nije tako loš. | Kan du se? Slutningen er alligevel ikke så dårlig.
! U tome je stvar er «det er det, det handler om».

# b2-pozoriste-kritika | Posle predstave | Efter forestillingen | Stefan | svetla | I står i foyeren efter et moderne teaterstykke.
T I? Kako ti se čini? | Nå? Hvad synes du?
C Sig, at skuespillerne var fremragende, men at du ikke forstod det hele.
R Glumci su bili odlični, ali mi [nije] sve jasno. | Skuespillerne var fremragende, men det hele er ikke klart for mig.
A Glumci su odlični, ali mi nije sve jasno. ; Gluma je odlična, ali nije mi sve jasno. ; Odlični glumci, ali meni nije sve jasno.
B Skuespillerne er hankøn flertal. «Det er klart for mig» er jasno mi je.
E Nije mi jasno er «det forstår jeg ikke». Mi er dativ.
T Mislim da ni oni ne razumeju. Zašto je kralj nosio frižider? | Jeg tror heller ikke, de forstår det. Hvorfor bar kongen på et køleskab?
C Gæt på, at køleskabet er et symbol på ensomhed.
R Valjda je frižider simbol [usamljenosti]. | Køleskabet er vel et symbol på ensomhed.
A Možda je frižider simbol usamljenosti. ; Frižider je valjda simbol usamljenosti. ; Mora da je frižider simbol usamljenosti.
B «Vel» er valjda. «Symbol på» har genitiv uden præposition.
E Ord på -ost er hunkøn og får -i i genitiv.
T Ili reditelju treba nov frižider. | Eller også har instruktøren brug for et nyt køleskab.
C Sig, at musikken i hvert fald gjorde stærkt indtryk.
R U svakom slučaju, muzika je ostavila jak [utisak]. | Musikken gjorde i hvert fald stærkt indtryk.
A Muzika je u svakom slučaju ostavila jak utisak. ; Ali muzika je ostavila snažan utisak. ; Muzika je ipak ostavila jak utisak.
B «Gøre indtryk» er ostaviti utisak. Musikken er hunkøn.
E Ostaviti utisak na nekoga er «gøre indtryk på nogen».
T Slažem se. Hoćemo li na piće, da raspravimo o frižideru? | Enig. Skal vi tage en drink og diskutere køleskabet?
C Sig gerne, hvis I ikke skal bære det.
R Može, samo [ako] ne moramo da ga nosimo. | Gerne, men kun hvis vi ikke skal bære det.
A Hajde, samo ako ne moramo da ga nosimo! ; Rado, ako ne moramo da ga nosimo. ; Može, pod uslovom da ga ne nosimo!
B Betingelsen er noget muligt: ako + nutid. Køleskabet er hankøn: «det» er ga.
E Samo ako er «kun hvis».
Z Ha! Treba da pišeš kritike. | Ha! Du skulle skrive anmeldelser.
! Premijera er «premiere», og kritika er både «anmeldelse» og «kritik».

# b2-muzej | Slika bez naslova | Billedet uden titel | Kustoskinja | muzej | På museet står du foran et stort hvidt billede. I siger De.
T Vidim da dugo gledate ovu sliku. | Jeg kan se, at De har kigget længe på det her billede.
C Spørg, hvorfor hele billedet er hvidt.
R Da, zanima me zašto je [cela] slika bela. | Ja, jeg vil gerne vide, hvorfor hele billedet er hvidt.
A Zašto je cela slika bela? ; Da. Zašto je sve belo? ; Zanima me zašto je potpuno bela.
B «Det interesserer mig, hvorfor» er zanima me zašto. Slika er hunkøn.
E Slika er hunkøn: cela, bela.
T Nije sasvim bela. Priđite bliže. | Det er ikke helt hvidt. Gå tættere på.
C Sig, at du nu kan se et hus, der er tegnet med blyant.
R Sad vidim kuću [nacrtanu] olovkom! | Nu kan jeg se et hus, der er tegnet med blyant!
A Sad vidim! Kuća, nacrtana olovkom! ; Da, vidim malu kuću olovkom! ; Vidim kuću koja je nacrtana olovkom!
B Den passive form bøjes som et tillægsord og følger huset i akkusativ. Redskabet står i instrumentalis.
E Nacrtati bliver til nacrtan. Akkusativ i hunkøn: nacrtanu.
T To je kuća u kojoj je slikarka odrasla. Više ne postoji. | Det er huset, som malerinden voksede op i. Det findes ikke længere.
C Sig, at det så er trist og smukt på samme tid.
R Onda je slika [istovremeno] tužna i lepa. | Så er billedet trist og smukt på samme tid.
A To je i tužno i lepo. ; Onda je i tužna i lepa. ; Znači, slika je istovremeno tužna i lepa.
B «På samme tid» er ét ord. Begge tillægsord følger billedet.
E Istovremeno kommer af isto vreme, «samme tid».
T Mnogi prođu i kažu: «To bi i moje dete naslikalo.» | Mange går forbi og siger: «Det kunne mit barn også have malet.»
C Sig, at de ville se huset, hvis de blev stående længere.
R Da stoje malo duže, videli [bi] kuću. | Hvis de stod lidt længere, ville de se huset.
A Kad bi stajali duže, videli bi kuću. ; Videli bi kuću kad bi stajali malo duže. ; Da su ostali malo duže, videli bi kuću.
B Noget, der ikke er sandt: da + nutid eller kad bi, og kondicional i hovedsætningen.
E Det lille ord for «de ville» er bi.
Z Mogu li to da citiram u katalogu? | Må jeg citere det i kataloget?
! Priđite bliže er «gå tættere på». Det modsatte er odmaknite se.

# b2-knjizevni-klub | Književni klub | Læseklubben | Knjižarka | biblioteka | Du vil gerne være med i en læseklub. I siger De.
T Dobar dan! Čula sam da vas zanima naš klub. | Goddag! Jeg hører, at De er interesseret i vores klub.
C Sig ja, men at du er bange for, at dit serbisk ikke er godt nok.
R Da, ali se bojim da moj srpski nije [dovoljno] dobar. | Ja, men jeg er bange for, at mit serbisk ikke er godt nok.
A Zanima me, ali moj srpski možda nije dovoljno dobar. ; Da, samo ne znam da li je moj srpski dovoljno dobar. ; Jeste, ali plašim se da moj srpski nije dovoljno dobar.
B «Være bange for, at» er bojati se da. Se står på anden plads.
E Dovoljno dobar er «god nok»: serbisk sætter «nok» først.
T Gluposti! Razumemo se odlično. Čitamo jednu knjigu mesečno. | Vrøvl! Vi forstår hinanden udmærket. Vi læser én bog om måneden.
C Spørg, hvem der vælger bøgerne.
R A ko [bira] knjige? | Og hvem vælger bøgerne?
A Ko bira knjige? ; A na koji način birate knjige? ; Kako birate knjige?
B Det sker igen og igen, så verbet er uafsluttet. «Hvem» får ental.
E Birati er «vælge» som vane, izabrati er «vælge» én gang.
T Svako predloži jednu, pa glasamo. Ovog meseca je Andrić. | Alle foreslår en, og så stemmer vi. Denne måned er det Andrić.
C Spørg, om den findes i en lettere udgave.
R Da li postoji neko [lakše] izdanje? | Findes der en lettere udgave?
A Postoji li lakše izdanje? ; Ima li nekog lakšeg izdanja? ; A da li postoji i neko kraće izdanje?
B «Findes der» med udgaven som subjekt. «Lettere» er højere grad i intetkøn.
E Izdanje er intetkøn: lakše.
T Ne, ali možemo zajedno da prođemo prvo poglavlje. | Nej, men vi kan gennemgå det første kapitel sammen.
C Sig, at det ville være fantastisk.
R To [bi] bilo divno, hvala! | Det ville være dejligt, tak!
A Bilo bi divno! ; To bi bilo sjajno, hvala vam. ; Hvala vam, to bi bilo divno!
B «Det ville være» er kondicional af «være» i intetkøn.
E To bi bilo: det lille ord står på anden plads.
Z Onda u sredu u šest. Čaj je obavezan, domaći nije. | Så onsdag klokken seks. Te er obligatorisk, lektier er ikke.
! Ivo Andrić fik Nobelprisen i litteratur i 1961.
`),
  ...parseTalks('B2', 'Klager og forhandling', `
# b2-internet-racun | Previsok račun | Den for høje regning | Operater | kiosk | Din internetregning er dobbelt så høj som normalt. Du ringer til firmaet. I siger De.
T Dobar dan, kako mogu da vam pomognem? | Goddag, hvordan kan jeg hjælpe Dem?
C Sig, at regningen er dobbelt så høj som sidste måned.
R Dobar dan. Račun je [dvostruko] veći nego prošlog meseca. | Goddag. Regningen er dobbelt så høj som sidste måned.
A Račun mi je duplo veći nego prošlog meseca. ; Dobar dan, račun je duplo veći nego prošli. ; Račun je dvostruko veći nego obično.
B «Dobbelt så stor som» er dvostruko + højere grad + nego. «Sidste måned» står i genitiv.
E Dvostruko veći nego: på serbisk bruges højere grad.
T Samo trenutak … Vidim da vam je istekla akcija. | Et øjeblik … Jeg kan se, at Deres tilbud er udløbet.
C Sig, at ingen har informeret jer om det.
R O tome nas niko nije [obavestio]. | Det er der ingen, der har informeret os om.
A Niko nas nije obavestio o tome. ; Ali niko nas o tome nije obavestio! ; Nismo dobili nikakvo obaveštenje.
B «Ingen» kræver også nægtelse ved verbet. «Om det» er o tome.
E Niko bøjes som hankøn: obavestio.
T Poslali smo mejl u martu. | Vi sendte en mail i marts.
C Sig, at den ikke er kommet, og spørg, om tilbuddet kan forlænges.
R Nije stigao. Da li akcija može da se [produži]? | Den er ikke kommet. Kan tilbuddet forlænges?
A Nismo ga dobili. Može li akcija da se produži? ; Mejl nije stigao. Da li je moguće produžiti akciju? ; Nismo dobili mejl. Možete li da produžite akciju?
B «Kan … blive» er može da se + afsluttet verbum.
E Produžiti er «forlænge»: da se produži.
T Mogu da vam ponudim istu cenu na još godinu dana. | Jeg kan tilbyde Dem den samme pris et år mere.
C Sig, at du accepterer, hvis regningen for denne måned også bliver rettet.
R Prihvatam, pod [uslovom] da ispravite i ovaj račun. | Det accepterer jeg på betingelse af, at De også retter denne regning.
A Pristajem, ako ispravite i ovaj račun. ; Prihvatam ako ispravite i ovaj račun. ; Može, pod uslovom da ispravite i ovaj račun.
B «På betingelse af» er pod + instrumentalis + da.
E Pod uslovom: instrumentalis -om.
Z Važi. Umanjićemo ga. Da li mogu još nešto da učinim za vas? | I orden. Vi sætter den ned. Er der andet, jeg kan gøre for Dem?
! Akcija betyder «tilbud» i butikker, men også «handling» i en film.

# b2-automobil | Polovan auto | Brugtbilen | Prodavac | autoput | Du kigger på en brugt bil og prøver at få prisen ned. I siger De.
T Kao nov! Vozila ga je samo jedna baka, do crkve i nazad. | Som ny! Den er kun blevet kørt af en bedstemor, til kirken og tilbage.
C Spørg, hvor mange kilometer den har kørt.
R A koliko je [prešao]? | Og hvor mange kilometer har den kørt?
A Koliko je kilometara prešao? ; Koliko kilometara ima? ; A koliko je prešao kilometara?
B «Tilbagelægge» er preći. Bilen er hankøn.
E Preći bliver i datid til prešao.
T Dvesta hiljada. | To hundrede tusind.
C Sig, at kirken så må ligge meget langt væk.
R Onda mora da je crkva veoma [daleko]. | Så må kirken ligge meget langt væk.
A Mora da je crkva jako daleko! ; Ta crkva mora da je veoma daleko. ; Znači, crkva je veoma daleko!
B En slutning: mora da je. «Langt væk» er et biord og ændrer sig ikke.
E Mora da je er «må være».
T Ha-ha! Dobro, možda je išla i na more. Četiri hiljade evra. | Ha-ha! Okay, måske tog hun også til havet. Fire tusind euro.
C Sig, at bremserne skal skiftes, og tilbyd tre tusind.
R Kočnice treba [zameniti]. Nudim tri hiljade. | Bremserne skal skiftes. Jeg tilbyder tre tusind.
A Treba zameniti kočnice. Dajem tri hiljade. ; Kočnice moraju da se zamene. Tri hiljade? ; Ali treba zameniti kočnice. Nudim tri hiljade.
B «Skal gøres» uden person er treba + grundform. «Tilbyde» er nuditi.
E Treba + grundform: «det skal gøres».
T Tri i po, i dajem vam zimske gume. | Tre en halv, og jeg giver Dem vinterdækkene.
C Sig, at det er en aftale, hvis en mekaniker må se på den først.
R Dogovoreno, ali [prvo] da ga pogleda moj majstor. | Det er en aftale, men først skal min mekaniker se på den.
A Važi, ako ga prvo pogleda moj majstor. ; Može, samo da ga prvo pogleda majstor. ; Dogovoreno, ako ga prvo pogleda majstor.
B «Skal» om en anden person kan siges med da + nutid. Bilen er «den»: ga.
E Prvo er «først». Ga er bilen i akkusativ.
Z Ljudi više ne veruju ni bakama. Dobro, neka ga pogleda. | Folk stoler ikke engang på bedstemødre mere. Okay, lad ham se på den.
! Polovan er «brugt» om biler og ting. Prodavnica polovne odeće er en genbrugsbutik.

# b2-kasnjenje-leta | Let kasni | Flyet er forsinket | Službenik | cas | Flyet er seks timer forsinket, og ingen giver besked. I siger De.
T Molim za strpljenje. Čekamo informacije. | Jeg beder om tålmodighed. Vi venter på oplysninger.
C Sig, at I har ventet i fire timer uden nogen forklaring.
R Čekamo već četiri sata bez ikakvog [objašnjenja]. | Vi har ventet i fire timer uden nogen forklaring.
A Već četiri sata čekamo bez objašnjenja! ; Čekamo četiri sata, a niko ništa ne objašnjava. ; Mi već četiri sata čekamo bez ikakvog objašnjenja.
B Det er stadig i gang, så verbet står i nutid. «Uden nogen» er bez ikakvog + genitiv.
E Bez har genitiv: objašnjenja.
T Razumem vas. Problem je tehnički. | Jeg forstår Dem. Problemet er teknisk.
C Spørg, om I har ret til et måltid.
R Da li imamo [pravo] na obrok? | Har vi ret til et måltid?
A Imamo li pravo na obrok? ; Da li nam pripada obrok? ; A da li imamo pravo na hranu?
B «Have ret til» er imati pravo na + akkusativ.
E Imati pravo na er «have ret til», men biti u pravu er «have ret».
T Imate, naravno. Evo vaučera za restoran. | Ja, selvfølgelig. Her er kuponer til restauranten.
C Spørg, hvad der sker, hvis flyet bliver aflyst.
R A šta ako let bude [otkazan]? | Og hvad hvis flyet bliver aflyst?
A Šta se dešava ako let bude otkazan? ; A ako otkažu let? ; Šta ako otkažu let?
B «Hvad hvis» er šta ako. Passiv om fremtiden: bude + den passive form.
E Otkazati bliver til otkazan. Let er hankøn.
T U tom slučaju dobijate hotel i nov let. | I så fald får De hotel og et nyt fly.
C Bed om at få det skriftligt.
R Da li biste to mogli da nam [potvrdite] pismeno? | Kunne De bekræfte det skriftligt?
A Možete li to da nam potvrdite pismeno? ; Molim vas da nam to potvrdite pismeno. ; Hoćemo to napismeno, molim vas.
B Høfligt spørgsmål i kondicional til en, man siger De til. «Os» står i dativ.
E Potvrditi er «bekræfte»: potvrdite.
Z Naravno. A evo, upravo javljaju: ukrcavanje za dvadeset minuta! | Selvfølgelig. Og se, nu siger de det: boarding om tyve minutter!
! Hvad rejsende har ret til ved forsinkelser, afhænger af ruten og flyselskabet.

# b2-stolar | Sto je gotov … skoro | Bordet er færdigt … næsten | Stolar | kazan | Snedkeren lovede dit bord for en måned siden. I siger De.
T A, vi ste! Sto samo što nije gotov. | Nå, det er Dem! Bordet er lige ved at være færdigt.
C Sig, at han sagde det samme for en måned siden.
R Isto ste mi rekli i [pre] mesec dana. | Det samme sagde De til mig for en måned siden.
A To ste rekli i pre mesec dana. ; Isto ste rekli pre mesec dana! ; Rekli ste to i prošlog meseca.
B «Det samme» er isto. «For … siden» er pre + tidsrummet.
E Pre mesec dana er «for en måned siden».
T Drvo mora da se osuši. Kad se žuri, sto se krivi. | Træet skal tørre. Når man skynder sig, bliver bordet skævt.
C Sig, at I har spist på gulvet i tre uger.
R Mi već tri nedelje [jedemo] na podu. | Vi har spist på gulvet i tre uger.
A Već tri nedelje jedemo na podu! ; Razumem, ali mi već tri nedelje jedemo na podu. ; Ali tri nedelje jedemo na podu!
B Det er stadig i gang: nutid. «Allerede» hører med til tidsrummet.
E Noget, der stadig er i gang, står i nutid: jedemo.
T Sramota me je. Evo, pozajmiću vam jedan sto dok ne završim vaš. | Jeg skammer mig. Se her, jeg låner Dem et bord, indtil jeg er færdig med Deres.
C Sig tak, og spørg om en ny dato, denne gang en rigtig.
R Hvala. A koji je novi rok, ovog puta [stvaran]? | Tak. Og hvad er den nye frist, denne gang en rigtig?
A Hvala vam. A kad će zaista biti gotov? ; Hvala! Recite mi rok, ali pravi. ; Hvala. Koji je novi rok? Ali pravi!
B Fristen er hankøn. «Denne gang» er ovog puta i genitiv.
E Stvaran er «virkelig» og retter sig efter rok.
T Petak. Dajem reč. | Fredag. Jeg giver mit ord.
C Spørg for en sikkerheds skyld, hvilken fredag.
R Koji [petak]? | Hvilken fredag?
A A koji petak? ; Za svaki slučaj: koji petak? ; Dobro. A koji petak?
B «Hvilken» er koji og retter sig efter ugedagen.
E Petak er hankøn: koji petak.
Z Ha! Vi ste već pravi Beograđani. | Ha! De er allerede rigtige beogradere.
! Samo što nije betyder «lige ved at»: Samo što nije počelo, «det begynder hvert øjeblik».
`),
  ...parseTalks('B2', 'Historier fra livet', `
# b2-sreli-se | Kako ste se upoznali? | Hvordan mødte I hinanden? | Milica | tri-sesira | Milica vil høre, hvordan du og din bedste ven lærte hinanden at kende.
T Kako ste se vas dvoje upoznali? | Hvordan lærte I to hinanden at kende?
C Sig, at I satte jer i den forkerte bus.
R Seli smo u [pogrešan] autobus. | Vi satte os ind i den forkerte bus.
A Ušli smo u pogrešan autobus. ; Oboje smo seli u pogrešan autobus. ; Slučajno: ušli smo u pogrešan autobus.
B «Sætte sig» er sesti, i datid se-. Retning: u + akkusativ.
E Autobus er en ting i hankøn: akkusativ ser ud som nominativ.
T Oboje? Ma nemoj! I gde ste završili? | Begge to? Det siger du ikke! Og hvor endte I?
C Sig, at I endte ved endestationen midt om natten.
R Na poslednjoj stanici, [usred] noći. | Ved endestationen, midt om natten.
A Završili smo na poslednjoj stanici, usred noći. ; Usred noći, na poslednjoj stanici.
B Et sted med na + lokativ. «Midt i» er ét ord og har genitiv.
E Usred + genitiv: usred noći.
T Kao u filmu! I šta ste radili? | Som i en film! Og hvad gjorde I?
C Sig, at I gik til fods i tre timer og talte om alt.
R Išli smo peške tri sata, pričajući o [svemu]. | Vi gik i tre timer og talte om alt.
A Tri sata smo išli peške i pričali o svemu. ; Hodali smo tri sata i pričali o svemu. ; Pešačili smo tri sata, pričajući o svemu.
B «Mens vi talte» kan siges med formen på -ći. «Om alt» er o + lokativ.
E Sve bliver i lokativ til svemu.
T I od tada ste najbolji prijatelji? | Og siden da har I været bedste venner?
C Sig, at I stadig fejrer den dato hvert år, i en bus.
R Da, i svake godine [slavimo] taj datum, u autobusu. | Ja, og hvert år fejrer vi den dato i en bus.
A Jesmo, i svake godine slavimo taj datum u autobusu. ; Da! Svake godine to slavimo, u autobusu. ; Jesmo. Taj datum slavimo svake godine u autobusu.
B «Hvert år» er genitiv uden præposition. En vane: uafsluttet.
E Slaviti er uafsluttet: slavimo. Vanen gentager sig hvert år.
Z Nadam se, u pravom! | Forhåbentlig i den rigtige!
! Vas dvoje er «I to» om en mand og en kvinde eller en blandet gruppe.

# b2-duh | Duh u vikendici | Spøgelset i sommerhuset | Vasa | drvored | Du fortæller Vasa om en nat i et gammelt hus på landet.
T Ne veruješ u duhove, je l' da? | Du tror ikke på spøgelser, vel?
C Sig, at I indtil sidste weekend ikke troede på dem.
R Nismo verovali, [do] prošlog vikenda. | Vi troede ikke på dem, indtil sidste weekend.
A Do prošlog vikenda nismo verovali. ; Nismo, do prošlog vikenda! ; Do prošlog vikenda, ne.
B «Indtil» foran et navneord er do + genitiv.
E Do har genitiv: prošlog vikenda.
T Pričaj! Obožavam takve priče. | Fortæl! Jeg elsker sådan nogle historier.
C Sig, at I vågnede, fordi nogen gik på loftet.
R Probudili smo se jer je neko [hodao] po tavanu. | Vi vågnede, fordi nogen gik rundt på loftet.
A Probudilo nas je nešto na tavanu: neko je hodao. ; Neko je hodao po tavanu i probudili smo se. ; Probudili smo se, a neko je hodao po tavanu.
B At vågne skete én gang, skridtene var i gang. «Rundt på» er po + lokativ.
E Hodati er uafsluttet: det var i gang, da I vågnede.
T Jao! I niko drugi nije bio u kući? | Uha! Og der var ikke andre i huset?
C Sig ingen, og at døren til loftet var låst.
R Niko. A vrata tavana su bila [zaključana]. | Ingen. Og døren til loftet var låst.
A Niko! A tavan je bio zaključan. ; Nikog nije bilo, a vrata su bila zaključana. ; Niko, a tavan je bio zaključan.
B Vrata er altid flertal i intetkøn: su bila. Den passive form følger med.
E Vrata er flertal i intetkøn: zaključana.
T I ko je bio? | Og hvem var det?
C Sig, at det var en mår, der havde en ret tung gang.
R Kuna, i to veoma [teška]. | En mår, og en meget tung en.
A Jedna kuna! Ali kakva! ; Kuna. Veoma teška kuna! ; Bila je to kuna, i to veoma teška.
B Måren er hunkøn, og tillægsordet følger den. «Og oven i købet» er i to.
E Kuna er hunkøn: teška. I to er «og det endda».
Z Kuna! Pokvari mi celu priču. U mojoj verziji ostaje duh. | En mår! Det ødelægger hele historien. I min version bliver det ved med at være et spøgelse.
! Kuna er også navnet på Kroatiens gamle mønt, for mårskind blev brugt som betaling.

# b2-prevara | Umalo prevaren | Næsten snydt | Službenica | dinari | En svindler ringede og ville have dine kortoplysninger. Du er i banken. I siger De.
T Dobar dan. Rekli ste da je hitno? | Goddag. De sagde, at det hastede?
C Sig, at nogen ringede og udgav sig for at være banken.
R Neko je zvao i [predstavio] se kao banka. | Nogen ringede og præsenterede sig som banken.
A Zvao je neko ko se predstavio kao banka. ; Neko je zvao i rekao da je iz banke. ; Dobili smo poziv, čovek se predstavio kao banka.
B «Nogen» bøjes som hankøn. «Præsentere sig som» er predstaviti se kao.
E Predstaviti se kao + nominativ: «udgive sig for».
T Da li ste mu dali broj kartice? | Gav De ham kortnummeret?
C Sig heldigvis ikke, men at det var lige ved.
R Na [sreću], ne. Ali malo je falilo. | Heldigvis ikke. Men det var tæt på.
A Ne, na sreću. Ali umalo! ; Srećom, ne. Ali umalo. ; Na sreću nismo, ali malo je falilo.
B «Heldigvis» er «til lykke»: na + akkusativ. «Det var lige ved» er malo je falilo.
E Na sreću er fast: «heldigvis». Nažalost er «desværre».
T Dobro je. Banka nikad ne traži te podatke telefonom. | Godt. Banken beder aldrig om de oplysninger i telefonen.
C Spørg, om I alligevel bør spærre kortet.
R Da li bi ipak trebalo [blokirati] karticu? | Bør man alligevel spærre kortet?
A Da li da ipak blokiramo karticu? ; Treba li ipak da blokiramo karticu? ; Hoćemo li ipak da blokiramo karticu?
B «Bør man» er trebalo bi uden person + grundform. «Alligevel» er ipak.
E Uden person følger grundformen: blokirati.
T Za svaki slučaj, da. Nova stiže za tri dana. | For en sikkerheds skyld, ja. Et nyt kommer om tre dage.
C Sig tak, og at du også advarer din familie.
R Hvala. [Upozoriću] i svoju porodicu. | Tak. Jeg advarer også min familie.
A Hvala vam. Upozoriću i porodicu. ; Hvala! I porodicu ću upozoriti. ; Hvala, upozoriću i svoje.
B «Advare» er upozoriti, og futur skrives sammen, når verbet står først.
E Upozoriti: upozori- + -ću.
Z Tako treba. Bolje sprečiti nego lečiti! | Det er rigtigt. Det er bedre at forebygge end at helbrede!
! Bolje sprečiti nego lečiti er et ordsprog.

# b2-dobrota | Nepoznat čovek | Den fremmede | Jovana | kisobran | Du fortæller Jovana om en fremmed, der hjalp jer i regnen.
T Mokri ste do kože! Šta se desilo? | I er våde til skindet! Hvad skete der?
C Sig, at paraplyen blæste væk på broen.
R Vetar nam je [odneo] kišobran na mostu. | Vinden tog vores paraply på broen.
A Na mostu nam je vetar odneo kišobran. ; Kišobran nam je odleteo na mostu. ; Odneo nam je vetar kišobran.
B Vinden er subjekt. Den, det går ud over, står i dativ: nam.
E Odneti er «tage med væk»: odneo.
T Jao! Hoćete čaj? | Åh nej! Vil I have te?
C Sig, at en fremmed mand gav jer sin paraply og bare gik videre.
R Jedan nepoznat čovek nam je dao svoj i [otišao] dalje. | En fremmed mand gav os sin og gik videre.
A Nepoznat čovek nam je dao svoj kišobran i otišao. ; Neki čovek nam je dao svoj i samo otišao. ; Jedan čovek nam je dao svoj kišobran i nastavio dalje.
B En kæde af to handlinger. «Sin egen» retter sig efter paraplyen.
E Otići bliver til otišao. Je nævnes kun én gang.
T Bez reči? | Uden et ord?
C Sig, at han kun sagde, at I skal give den videre en dag.
R Rekao je samo da ga jednog dana [damo] nekom drugom. | Han sagde bare, at vi en dag skal give den til en anden.
A Samo je rekao: dajte ga jednog dana nekom drugom. ; Rekao je da ga jednom damo nekome. ; Samo to da ga jednog dana poklonimo nekom drugom.
B En opfordring, der bliver fortalt videre, er da + nutid. «En dag» står i genitiv.
E Da damo er «at vi skal give»: afsluttet nutid.
T Kakav svet! Ima još dobrih ljudi. | Sikke en verden! Der findes stadig gode mennesker.
C Sig, at paraplyen nu venter på den næste regn.
R Kišobran sad čeka [sledeću] kišu. | Paraplyen venter nu på den næste regn.
A Sad kišobran čeka sledeću kišu. ; I kišobran sad čeka sledeću kišu. ; Sad čekamo sledeću kišu!
B «Vente på» har akkusativ uden præposition. Regnen er hunkøn.
E Kiša er det, man venter på: akkusativ sledeću kišu.
Z Sutra će padati. Pozajmi ga meni! | Det regner i morgen. Lån mig den!
! Mokar do kože er «våd til skindet» ligesom på dansk.
`),
  ...parseTalks('B2', 'Familie og generationer', `
# b2-baka-recept | Recept bez mera | Opskriften uden mål | Baba Mira | paprika | Baba Mira lærer dig at lave fyldte peberfrugter. Hun siger du, du siger Vi.
T Prvo malo ulja, pa luk. | Først lidt olie og så løg.
C Spørg, hvor meget olie præcis.
R Koliko [tačno] ulja? | Præcis hvor meget olie?
A A koliko ulja, tačno? ; Koliko je to «malo»? ; Koliko ulja treba?
B «Hvor meget» har genitiv: ulje bliver til ulja.
E Tačno er «præcis». Koliko har genitiv: ulja.
T Koliko treba! Osetićeš. | Så meget, som der skal til! Du kan mærke det.
C Sig, at du skriver «to skeer» ned.
R Dobro, [zapisaću]: dve kašike. | Godt, jeg skriver: to skeer.
A Zapisujem: dve kašike. ; Dobro, pišem: dve kašike. ; Onda ću zapisati dve kašike.
B «Skrive ned» er zapisati. Futur skrives sammen, når verbet står først.
E Zapisati: zapisa- + -ću.
T Ne piši, gledaj! Kad zamiriše, dodaj meso. | Lad være med at skrive, se! Når det begynder at dufte, så kom kødet i.
C Spørg, hvordan man ved, at risen er færdig.
R A kako znate da je pirinač [kuvan]? | Og hvordan ved De, at risen er kogt?
A Kako se zna da je pirinač gotov? ; A kako znate kad je pirinač gotov? ; A kako da znam da je pirinač kuvan?
B «Vide, at» er znati da. Den passive form retter sig efter risen, som er hankøn.
E Pirinač er hankøn: kuvan.
T Probam! Evo, probaj i ti. Šta fali? | Jeg smager! Her, smag også du. Hvad mangler der?
C Gæt på lidt mere salt.
R Možda još malo [soli]? | Måske lidt mere salt?
A Čini mi se, još malo soli. ; Još malo soli, rekao bih. ; Još malo soli, rekla bih.
B «Lidt mere» er još malo + genitiv.
E So bliver i genitiv til soli.
Z Bravo! Eto, a ti bi to da pišeš. | Bravo! Der kan du se, og du ville skrive det ned.
! Punjene paprike er peberfrugter fyldt med kød og ris, en klassisk ret i hele Serbien.

# b2-tinejdzer | Ne razumeš me! | Du forstår mig ikke! | Lena | baloni | Milicas datter på 15, Lena, er sur på sin mor og taler med dig.
T Mama mi ne da da idem na koncert! | Mor vil ikke lade mig tage til koncert!
C Spørg, om hun har sagt hvorfor.
R Da li ti je [objasnila] zašto? | Har hun forklaret dig hvorfor?
A Je l' ti rekla zašto? ; A da li ti je rekla zašto? ; A zašto? Je l' objasnila?
B «Forklare» én gang er afsluttet. Moren er hunkøn, og Lena står i dativ.
E Objasniti nekome: ti er dativ. En kvinde: -la.
T Kaže da sam mala. Imam petnaest godina! | Hun siger, at jeg er for lille. Jeg er femten!
C Sig, at hun nok er bekymret, fordi koncerten slutter sent.
R Verovatno brine jer se koncert kasno [završava]. | Hun er nok bekymret, fordi koncerten slutter sent.
A Možda brine jer se koncert kasno završava. ; Valjda brine zato što se kasno završava. ; Sigurno brine jer koncert traje do kasno.
B «Slutte» er završavati se, uafsluttet i nutid. Se står efter jer.
E Završavati se: završava se. Det gælder et program.
T Svi idu! Svi! | Alle skal med! Alle!
C Spørg, om det ville hjælpe, hvis en voksen hentede dem.
R Da li [bi] pomoglo da neko odrastao dođe po vas? | Ville det hjælpe, hvis en voksen hentede jer?
A A da neko odrastao dođe po vas? ; Da li bi pristala ako neko dođe po vas? ; Možda bi pomoglo da neko dođe po vas.
B «Ville det hjælpe» er kondicional i intetkøn. «Hente nogen» er doći po + akkusativ.
E Bi pomoglo: uden subjekt intetkøn.
T Možda … Hoćeš li ti? Molim te! | Måske … Vil du gøre det? Please!
C Sig ja, men kun hvis hun selv spørger sin mor roligt.
R Hoću, ali samo ako [mirno] razgovaraš s mamom. | Ja, men kun hvis du taler roligt med din mor.
A Važi, ako mirno razgovaraš s mamom. ; Hoću, ako prvo mirno razgovaraš s mamom. ; Može, pod uslovom da mirno razgovaraš s mamom.
B En betingelse, der er mulig: ako + nutid. «Roligt» er et biord på -o.
E Miran bliver som biord til mirno.
Z Mirno? Dobro. Mama!!! | Roligt? Okay. Mor!!!
! Ne da er «giver ikke lov»: dati bruges også om at tillade.

# b2-stari-dani | Kako se nekad živelo | Sådan levede man engang | Deda Stevan | vesernica | Deda Stevan fortæller om sin barndom. Du siger Vi til ham.
T U našoj ulici je postojao jedan televizor. Jedan! | I vores gade fandtes der ét fjernsyn. Ét!
C Spørg, om alle samledes for at se det.
R Da li su se svi [okupljali] da gledaju? | Samledes alle for at se med?
A I svi su se okupljali da gledaju? ; A da li ste se svi okupljali? ; Jesu li se svi okupljali kod njih?
B En vane i gamle dage: uafsluttet datid. «For at» er da + nutid.
E Okupljati se er uafsluttet: det skete igen og igen.
T Cela ulica! Donosili smo svoje stolice. | Hele gaden! Vi tog vores egne stole med.
C Sig, at det lyder, som om livet var enklere.
R Zvuči [kao] da je život bio jednostavniji. | Det lyder, som om livet var enklere.
A Zvuči kao da je bilo jednostavnije. ; Čini se da je život bio jednostavniji. ; Kao da je život bio jednostavniji.
B «Som om» er to små ord. «Enklere» er højere grad i hankøn.
E Kao da er «som om».
T Jednostavniji, ali ne lakši. Vodu smo nosili s česme. | Enklere, men ikke lettere. Vand hentede vi ved posten.
C Spørg, hvad han savner mest fra dengang.
R Šta vam najviše [nedostaje] iz tog vremena? | Hvad savner De mest fra den tid?
A A šta vam najviše nedostaje? ; Šta vam iz tog vremena najviše nedostaje? ; A šta vam nedostaje iz tih dana?
B Det, man savner, er subjekt. Den, der savner, står i dativ: vam.
E Šta er subjekt og får verbet i ental: nedostaje.
T Otključana vrata. Niko nije zaključavao. | De ulåste døre. Der var ingen, der låste.
C Sig, at man i dag dårligt kender sin nabo.
R A danas čovek [jedva] poznaje komšiju. | Og i dag kender man knap nok sin nabo.
A Danas ljudi jedva poznaju komšije. ; A danas jedva poznajemo svoje komšije. ; Danas jedva znamo kako se komšija zove.
B «Man» kan siges med čovek. «Dårligt, knap nok» er et kort biord.
E Jedva er «knap nok».
Z Mene poznaju svi. Ali to je zbog harmonike. | Mig kender alle. Men det er på grund af harmonikaen.
! Nekad betyder både «engang» og «nogle gange». Sætningen viser hvilken.

# b2-svadba-plan | Mala svadba | Det lille bryllup | Ana | svece | Ana skal giftes og vil holde et lille bryllup. Familien vil noget andet.
T Hoćemo malu svadbu. Dvadeset ljudi. | Vi vil have et lille bryllup. Tyve mennesker.
C Spørg, hvad forældrene siger til det.
R A šta [na] to kažu roditelji? | Og hvad siger forældrene til det?
A Šta roditelji kažu na to? ; A roditelji? Šta oni kažu? ; A šta kažu vaši roditelji?
B «Sige til noget» er kazati na + akkusativ. Forældrene er subjekt i flertal.
E Reći nešto na to er «sige noget til det».
T Mamin spisak ima sto pedeset imena. To su «samo najbliži». | Mors liste har hundrede og halvtreds navne. Det er «kun de nærmeste».
C Sig, at det er deres dag, og at de selv skal bestemme.
R To je vaš dan. Vi treba da [odlučite]. | Det er jeres dag. Det er jer, der skal beslutte.
A Ali to je vaš dan, vi odlučujete. ; Vaš dan, vaša odluka. ; To je vaš dan i vi treba da odlučite.
B «Skal» er treba da. «I» med tryk sættes foran.
E Odlučiti er afsluttet: én beslutning.
T Lako je reći. Ona već zove harmonikaše. | Det er let at sige. Hun ringer allerede til harmonikaspillere.
C Foreslå et kompromis: et lille bryllup og en stor frokost for familien senere.
R Možda [kompromis]: mala svadba, a kasnije veliki ručak za rodbinu. | Måske et kompromis: et lille bryllup og senere en stor frokost for slægten.
A A kompromis? Mala svadba, pa posle veliki ručak za rodbinu. ; Šta kažeš na kompromis: mala svadba, a posle veliki ručak? ; Predlažem kompromis: mala svadba i veliki ručak za porodicu.
B To navneord i nominativ, sat op mod hinanden med a. «For» er za + akkusativ.
E Kompromis er hankøn. Rodbina er hele slægten, porodica den nære familie.
T To bi moglo da prođe! Reći ću joj večeras. | Det kunne gå! Jeg siger det til hende i aften.
C Ønsk held og lykke, og sig, at du også glæder dig til frokosten.
R Srećno! A ja se radujem i [ručku]. | Held og lykke! Og jeg glæder mig også til frokosten.
A Srećno! Ja dolazim i na ručak. ; Držim ti palčeve! Radujem se i ručku. ; Srećno! I ručku se radujem.
B «Glæde sig til» er radovati se + dativ.
E Ručak bliver i dativ til ručku: a’et falder ud.
Z Ti si na oba spiska, ne brini! | Du er på begge lister, bare rolig!
! Kum er forloveren og en meget vigtig person ved et serbisk bryllup.
`),
  ...parseTalks('B2', 'Krop og sind', `
# b2-stres | Previše stresa | For meget stress | Lekarka | pekara-bw | Du sover dårligt og taler med lægen. I siger De.
T Šta vas muči? | Hvad er der i vejen?
C Sig, at du har sovet dårligt i et par måneder.
R Već par meseci loše [spavam]. | Jeg har sovet dårligt i et par måneder.
A Loše spavam već par meseci. ; Već nekoliko meseci loše spavam. ; Par meseci slabo spavam.
B Det er stadig i gang: nutid. «Et par» har genitiv flertal.
E Nutid, fordi det stadig gælder: spavam.
T Da li se budite noću ili ne možete da zaspite? | Vågner De om natten, eller kan De ikke falde i søvn?
C Sig, at du ikke kan falde i søvn, fordi du tænker på arbejdet.
R Ne mogu da zaspim jer [razmišljam] o poslu. | Jeg kan ikke falde i søvn, fordi jeg tænker på arbejdet.
A Ne mogu da zaspim, stalno mislim na posao. ; Teško zaspim jer razmišljam o poslu. ; Ne mogu da zaspim zbog posla.
B «Falde i søvn» er zaspati. «Tænke over» er razmišljati o + lokativ.
E Razmišljati o er «gå og tænke på».
T Koliko kafa pijete dnevno? | Hvor mange kopper kaffe drikker De om dagen?
C Sig fem, men at den sidste er klokken otte om aftenen.
R Pet, a [poslednju] u osam uveče. | Fem, og den sidste klokken otte om aftenen.
A Pet. Poslednju pijem u osam uveče. ; Pet, poslednju uveče, oko osam. ; Oko pet, a poslednju u osam.
B «Den sidste» er det, du drikker: akkusativ hunkøn.
E Kafa er underforstået: akkusativ poslednju.
T Počnite od toga. Bez kafe posle podne i bez telefona u krevetu. | Begynd med det. Ingen kaffe om eftermiddagen og ingen telefon i sengen.
C Spørg, hvad du skal gøre, hvis det ikke hjælper.
R A šta [ako] to ne pomogne? | Og hvad hvis det ikke hjælper?
A A ako ne pomogne? ; Šta da radim ako to ne pomogne? ; A šta da radim ako ne pomogne?
B «Hvad hvis» er to ord. Det afsluttede verbum i nutid om fremtiden.
E Šta ako er «hvad hvis».
Z Javite se za dve nedelje, pa ćemo dalje. I izađite malo u park! | Kontakt mig om to uger, så ser vi på det videre. Og kom lidt ud i parken!
! Šta vas muči? er lægens måde at spørge på: «hvad plager Dem?».

# b2-maraton | Trčimo maraton | Vi løber maraton | Nikola | most | Nikola vil overtale dig til at løbe maraton.
T Prijavio sam nas za maraton! | Jeg har tilmeldt os maraton!
C Spørg, hvad han mener med «os».
R Kako to misliš, [nas]? | Hvad mener du med «os»?
A Šta znači «nas»? ; Molim? Koga «nas»? ; Čekaj, kako to misliš, «nas»?
B «Hvad mener du» er kako to misliš. Gentag hans ord i samme kasus.
E Nas er akkusativ: han har tilmeldt «os».
T Tebe i mene. Imamo četiri meseca za pripreme. | Dig og mig. Vi har fire måneder til at træne.
C Sig, at du mister pusten, når du går op ad trappen.
R Ja [ostanem] bez daha kad se popnem uz stepenice. | Jeg mister pusten, når jeg går op ad trappen.
A Ostanem bez daha već na stepenicama! ; Ali ja ostajem bez daha i na stepenicama. ; Meni ponestane daha na stepenicama!
B «Blive uden ånde» er ostati bez + genitiv. Det sker hver gang, og afsluttet nutid kan vise det.
E Ostati: ostanem. Dah er «ånde».
T Zato počinjemo polako. Prve nedelje samo hodamo. | Derfor begynder vi stille og roligt. Den første uge går vi bare.
C Spørg, om I ikke i stedet kunne løbe den halve.
R Zar ne bismo mogli [umesto] toga polumaraton? | Kunne vi ikke i stedet løbe halvmaraton?
A A polumaraton? ; Može li umesto toga polumaraton? ; Hajde bolje polumaraton!
B Kondicional for «vi» med nægtelse. «I stedet for det» har genitiv.
E Umesto har genitiv: umesto toga.
T Dogovoreno! Polumaraton. Lakše je nego što sam mislio. | Aftalt! Halvmaraton. Det var nemmere, end jeg troede.
C Sig, at han har narret dig.
R Čekaj … Ti si to od početka [planirao]! | Vent … Det har du planlagt fra starten!
A Ti si to od početka hteo! ; Aha, to si od početka planirao! ; Čekaj malo, pa ti si to planirao!
B «Fra starten» er od + genitiv. Nikola er en mand.
E Planirati: planirao om en mand.
Z Ja? Nikad! Vidimo se sutra u šest. Ujutru. | Mig? Aldrig! Vi ses i morgen klokken seks. Om morgenen.
! Beogradski maraton løbes om foråret gennem byens gader.

# b2-pusenje | Ostavljam cigarete | Jeg holder op med at ryge | Petar | jutro | Petar er holdt op med at ryge for tre dage siden.
T Tri dana bez cigarete. Sve me nervira. | Tre dage uden cigaretter. Alt irriterer mig.
C Ros ham, og sig, at de første dage er de sværeste.
R Svaka čast! Prvi dani su [najteži]. | Godt gået! De første dage er de sværeste.
A Bravo! Prvi dani su najteži. ; Svaka ti čast! Kažu da su prvi dani najteži. ; Odlično! Najteži su prvi dani.
B Dagene er hankøn flertal. Den højeste grad begynder med naj-.
E Težak, teži, najteži. Flertal i hankøn: najteži.
T Nervira me i tvoja ljubaznost. | Din venlighed irriterer mig også.
C Spørg, hvad der hjælper, når han får lyst til en cigaret.
R Šta ti pomaže kad ti se [puši]? | Hvad hjælper dig, når du får lyst til at ryge?
A A šta ti pomaže kad ti se puši? ; Šta radiš kad ti se puši? ; Ima li nešto što pomaže?
B «Have lyst til» kan siges med se + han-formen og personen i dativ.
E Puši mi se er «jeg har lyst til at ryge», ligesom spava mi se, «jeg er søvnig».
T Semenke. Pojeo sam kilogram. | Solsikkekerner. Jeg har spist et kilo.
C Sig, at det i det mindste er sundere.
R To je [bar] zdravije. | Det er i det mindste sundere.
A Bar je zdravije! ; Pa, to je bar zdravije. ; Barem je zdravije nego pušenje.
B «I det mindste» er et kort ord. «Sundere» er højere grad i intetkøn.
E Bar eller barem: «i det mindste».
T A šta ako ne uspem? | Og hvad hvis det ikke lykkes?
C Sig, at hver dag uden er en sejr.
R Svaki dan bez cigarete je [pobeda]. | Hver dag uden en cigaret er en sejr.
A I jedan dan je pobeda! ; Već tri dana su pobeda! ; Svaki dan bez njih je pobeda.
B «Hver dag» er subjekt. Efter er står nominativ.
E Pobeda er hunkøn: grundform efter je.
Z Dobro. Imaš li semenki? | Okay. Har du nogle solsikkekerner?
! Spava mi se, jede mi se, plače mi se: «jeg har lyst til at sove, spise, græde».
`),
  ...parseTalks('B2', 'Beograd indefra', `
# b2-splav | Noć na splavu | En nat på husbåden | Marko | splavovi | Marko vil have dig med ud på en splav, men du er træt.
T Večeras svira odličan bend na splavu. Ideš? | I aften spiller der et fantastisk band på en husbåd. Tager du med?
C Sig, at du har lyst, men at du er søvnig.
R Rado bih, ali mi se [spava]. | Jeg har lyst, men jeg er søvnig.
A Ide mi se, ali mi se spava. ; Zanima me, ali mi se spava. ; Volim taj bend, ali mi se spava.
B «Have lyst til at sove» er se + han-formen + dativ.
E Spava mi se: «jeg er søvnig».
T Spavaćeš u ponedeljak! Počinje tek u jedanaest. | Du kan sove på mandag! Det begynder først klokken elleve.
C Udbryd, at du på det tidspunkt plejer at sove.
R U jedanaest? U to [vreme] već sanjam! | Klokken elleve? På det tidspunkt drømmer jeg allerede!
A U jedanaest? Ja tada već spavam! ; U jedanaest! U to vreme obično spavam. ; Tek u jedanaest? Tad već sanjam!
B «På det tidspunkt» er u to vreme: akkusativ. En vane i nutid.
E Vreme er intetkøn: u to vreme.
T Popij kafu. Ili dve. Hajde, jednom se živi! | Drik en kop kaffe. Eller to. Kom nu, man lever kun én gang!
C Gå med til det, men kun til klokken et.
R Dobro, ali ostajem [najkasnije] do jedan. | Okay, men jeg bliver højst til klokken et.
A Važi, ali samo do jedan! ; Dobro, ali idem kući u jedan. ; Pristajem, ali najkasnije do jedan.
B «Senest» er højeste grad af kasno. «Til klokken et» er do + tallet.
E Kasno, kasnije, najkasnije.
T To svi kažu. Ponesi naočare za sunce. | Det siger alle. Tag solbriller med.
C Spørg hvorfor, når det er nat.
R Zašto, kad je [noć]? | Hvorfor, når det er nat?
A A zašto? Pa noć je! ; Naočare? Ali noć je! ; Zašto naočare kad je noć?
B «Når» om noget, der er sådan, er kad + nutid.
E Noć er nominativ: «det er nat».
Z Zato što ćemo se vraćati u zoru. | Fordi vi kommer hjem ved daggry.
! Jednom se živi er «man lever kun én gang».

# b2-tuneli | Ispod grada | Under byen | Vodič | zindan | På en byvandring fortæller guiden om byens gamle historier. I siger De.
T Svaki grad ima svoje duhove. Koje priče vas zanimaju? | Hver by har sine spøgelser. Hvilke historier interesserer Dem?
C Sig, at du er mest interesseret i dem, der ikke står i bøgerne.
R Najviše me zanimaju one [kojih] nema u knjigama. | De historier, der ikke står i bøgerne, interesserer mig mest.
A One kojih nema u knjigama! ; Priče kojih nema u knjigama. ; Zanimaju me priče koje se ne pišu u knjigama.
B «Der ikke findes» er nema + genitiv, så også «som» skal stå i genitiv flertal.
E Nema har genitiv: koji bliver til kojih.
T Onda ovuda. Ispod nas su stari tuneli. | Så denne vej. Under os ligger der gamle tunneler.
C Spørg, hvad de blev brugt til.
R A čemu su [služili]? | Og hvad blev de brugt til?
A Za šta su služili? ; Čemu su služili ti tuneli? ; A za šta su se koristili?
B «Tjene til» er služiti + dativ. Tunnelerne er hankøn flertal.
E Služiti čemu: «bruges til hvad». Flertal: -li.
T Za hranu, za vino, a u ratu i kao sklonište. | Til mad, til vin og under krig også som tilflugtssted.
C Spørg, om man kan gå ned i dem.
R Da li [može] da se siđe u njih? | Kan man gå ned i dem?
A Može li da se siđe dole? ; Da li je moguće sići dole? ; Smemo li da siđemo u njih?
B «Man kan» er može da se. «Gå ned» er sići. Retning: u + akkusativ.
E Može da se + han-formen: «man kan».
T Samo sa vodičem. Na sreću, vodič sam ja. | Kun med en guide. Heldigvis er det mig, der er guiden.
C Sig, at I følger efter ham, og bed ham om ikke at gå for hurtigt.
R Idemo za vama. Samo [nemojte] prebrzo, molim vas! | Vi følger efter Dem. Bare ikke for hurtigt, tak!
A Idemo za vama, samo polako, molim vas! ; Pratimo vas. Samo nemojte prebrzo! ; Krenimo! Samo ne prebrzo, molim vas.
B «Efter nogen» er za + instrumentalis. Høfligt «lad være med».
E Nemojte er «lad være med», høfligt eller til flere.
Z Pazite na glavu. I na priču, obe su niske i stare! | Pas på hovedet. Og på historien, begge dele er lave og gamle!
! Under det gamle Beograd ligger der virkelig underjordiske gange og vinkældre, og nogle af dem kan man besøge med guide.

# b2-zurba | Ne žuri, ovo je Beograd | Slap af, det her er Beograd | Gospođa Nada | drvored | Du har travlt, men fru Nada stopper dig i gården. I siger De.
T Kuda tako žurite? | Hvor skal De hen i den fart?
C Sig, at du skal på kontoret, inden det lukker.
R Moram da stignem u opštinu [pre] nego što zatvore. | Jeg skal nå kommunekontoret, inden de lukker.
A Žurim u opštinu pre nego što zatvore. ; U opštinu, zatvaraju za pola sata! ; Do opštine, pre nego što se zatvori.
B «Nå» er stići. «Inden» foran en sætning er pre nego što + afsluttet nutid.
E Pre nego što er «før, inden» foran en hel sætning.
T Danas? Danas je praznik, dete moje. Ne rade. | I dag? I dag er det helligdag, barn. De har lukket.
C Sig, at det havde du helt glemt.
R Praznik! Sasvim mi je to [promaklo]. | Helligdag! Det gik helt min næse forbi.
A Praznik? Uopšte mi to nije palo na pamet. ; Ma nije valjda! To mi je promaklo. ; Joj, praznik! Promaklo mi je.
B «Gå ens næse forbi» er promaći + dativ, og «det» er intetkøn.
E Promaći: promaklo mi je, «det undgik min opmærksomhed».
T Znak da treba da sednete. Kafa je već na stolu. | Et tegn på, at De skal sætte Dem. Kaffen står allerede på bordet.
C Sig, at man vist ikke kan gøre noget ved det.
R Izgleda da mi nema [druge]. Hvala! | Jeg har vist ikke andet valg. Tak!
A Nemam izbora. Hvala! ; Šta da se radi! Hvala vam. ; Onda sedam. Hvala vam!
B «Der er ikke andet at gøre» er nema druge: genitiv i hunkøn, uden navneord.
E Nema druge er fast: «der er ingen anden udvej».
T Vi sa severa stalno gledate na sat. A vreme prolazi i kad ga ne gledate. | I nordfra kigger hele tiden på uret. Og tiden går, også når I ikke kigger på den.
C Giv hende ret, og sig, at papirerne kan vente til i morgen.
R U pravu ste. [Papiri] mogu da sačekaju do sutra. | De har ret. Papirerne kan vente til i morgen.
A Imate pravo. Papiri mogu da čekaju. ; U pravu ste, papiri mogu da sačekaju. ; Tako je. Papiri nigde ne beže!
B Papirerne er subjekt i flertal. «Til i morgen» er do sutra.
E Papir, og i flertal papiri: subjekt.
Z E, tako. Sad ste naučili i ono što ne piše u knjigama. | Se, sådan. Nu har De også lært det, der ikke står i bøgerne.
! Dete moje siger ældre mennesker kærligt til alle, der er yngre.
`),
]
