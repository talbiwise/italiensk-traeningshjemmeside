import { parseTalks } from '../dsl'

// Samtalerne på A1, emne for emne. Formatet er forklaret i dsl.ts. Id'er og replikkernes rækkefølge må ikke ændres.

export const TOPICS_A1 = ['Hverdag og familie', 'Arbejde og skole', 'Marked og butikker', 'Mad og restaurant', 'Rejse og transport', 'Hjemme og i boligen', 'Fritid og planer', 'Sundhed og problemer']

export const TALKS_A1 = [
  ...parseTalks('A1', 'Hverdag og familie', `
# a1-dan | Tvoj dan | Din dag | Jovana | jutro | Jovana og du kender hinanden fra sprogkurset. Hun spørger til din hverdag.
T Kad ustaješ? | Hvornår står du op?
C Sig, at du står op klokken syv.
R [Ustajem] u sedam. | Jeg står op klokken syv.
A U sedam. ; Ustajem u sedam sati. ; U sedam sati. ; Ja ustajem u sedam.
B Ét verbum på -em og så tidspunktet: «klokken» er u.
E Ustaješ er «du», ustajem er «jeg». Kun det sidste bogstav skifter.
T #4 Uf, ja ustajem u devet! Zašto tako rano? | Puh, jeg står op klokken ni! Hvorfor så tidligt?
C Sig, at dit arbejde begynder klokken otte.
R Zato što posao [počinje] u osam. | Fordi arbejdet begynder klokken otte.
A Jer posao počinje u osam. ; Počinjem u osam. ; Posao počinje u osam.
B «Fordi» er zato što. Så arbejdet, verbet og klokken med u.
E Počinje følger posao: «det begynder».
T Razumem. A šta doručkuješ? | Det kan jeg godt forstå. Og hvad spiser du til morgenmad?
C Sig, at du drikker kaffe og spiser brød med ost.
R Pijem kafu i jedem [hleb] sa sirom. | Jeg drikker kaffe og spiser brød med ost.
A Hleb sa sirom i kafu. ; Jedem hleb sa sirom i pijem kafu. ; Kafu i hleb sa sirom. ; Pijem kafu i jedem hleb i sir.
B To små sætninger med i imellem. Kaffen er det, du drikker: kafu. «Med ost» er sa sirom.
E Hleb er en ting i hankøn og ændrer sig ikke, når det er det, du spiser.
T #5 Zvuči dobro! Ja pijem samo čaj. | Det lyder godt! Jeg drikker kun te.
C Spørg, om hun ikke spiser noget.
R Ne [jedeš] ništa? | Spiser du ikke noget?
A Zar ne jedeš ništa? ; Ništa ne jedeš?
B Serbisk har to nægtelser: ne foran verbet og ništa bagefter.
E Jedeš er «du spiser».
T #6 Ne, ujutru nikad nisam gladna. | Nej, om morgenen er jeg aldrig sulten.
C Spørg, hvornår hun så spiser frokost.
R A kad [ručaš]? | Og hvornår spiser du frokost?
A Kad ručaš? ; A kada ručaš?
B «Og hvornår» er a kad. At spise frokost er ét verbum på serbisk.
E Ručaš er «du spiser frokost», af ručati.
T #7 Oko dva, u menzi. Često jedem pasulj. | Omkring klokken to, i kantinen. Jeg spiser tit bønner.
C Sig, at du også kan lide bønner.
R I ja volim [pasulj]! | Jeg kan også godt lide bønner!
A Volim i ja pasulj! ; Ja isto volim pasulj!
B «Også jeg» er i ja. Pasulj står i ental på serbisk.
E Pasulj er hankøn og en ting, så akkusativ ser ud som grundformen.
T Da li ideš na posao autobusom? | Tager du bussen på arbejde?
C Sig nej, du går til fods.
R Ne, idem [peške]. | Nej, jeg går.
A Ne, peške. ; Ne, na posao idem peške. ; Ne, idem na posao peške. ; Ne, ja idem peške.
B «Jeg går» er idem, og det gælder alle måder at komme frem på. Derfor skal du sige «til fods».
E Peške er «til fods». Ordet bøjes ikke.
T #8 Super! Da li je blizu? | Super! Er det tæt på?
C Sig ja, det tager tyve minutter.
R Da, dvadeset [minuta]. | Ja, tyve minutter.
A Jeste, dvadeset minuta. ; Da, dvadeset minuta peške.
B Tallet og så «minutter» i genitiv flertal.
E Efter dvadeset står ordet i genitiv flertal: minuta.
T #9 Blago tebi! Ja putujem sat vremena. | Heldige dig! Jeg rejser i en time.
C Spørg, hvad hun kører med.
R Čime [ideš]? | Hvad kører du med?
A Čime putuješ? ; Autobusom?
B Čime er «med hvad», altså šta i instrumentalis. Derefter verbet.
E Ideš er «du går» og også «du kører, tager».
T #10 Autobusom i tramvajem. Ali tamo učim! | Med bus og sporvogn. Men dér læser jeg!
C Sig, at det er en god idé.
R To je dobra [ideja]! | Det er en god idé!
A Dobra ideja! ; Odlična ideja!
B «Det er» er to je. «God» retter sig efter hunkøn: -a.
E Ideja er hunkøn, derfor dobra.
T A šta radiš uveče? | Og hvad laver du om aftenen?
C Sig, at du ofte læser eller ser en serie.
R Često čitam ili gledam [seriju]. | Jeg læser tit eller ser en serie.
A Čitam ili gledam seriju. ; Često čitam ili gledam serije. ; Uveče često čitam ili gledam seriju. ; Obično čitam ili gledam seriju.
B Tidsordet først, og så to verber i «jeg» med ili (eller) imellem.
E Serija er hunkøn og er det, du ser: seriju.
T #11 Ja isto! Koju seriju gledaš sada? | Også mig! Hvilken serie ser du nu?
C Sig, at det er en serbisk serie med undertekster.
R Jednu srpsku, sa [titlovima]. | En serbisk, med undertekster.
A Srpsku seriju, sa titlovima. ; Jednu srpsku seriju.
B «En serbisk» står i akkusativ: -u, -u. Efter sa står instrumentalis.
E Titlovi er undertekster. Efter sa: titlovima.
T #12 Odlično za jezik! Hoćeš li da gledamo zajedno? | Godt for sproget! Skal vi se den sammen?
C Sig gerne, og spørg, hvornår hun kan.
R Rado! Kad [možeš]? | Gerne! Hvornår kan du?
A Može! Kad možeš? ; Hoću! Kada možeš?
B «Gerne» er rado. Så kad og verbet for «kan» om du.
E Možeš er «du kan», af moći.
Z U petak uveče! Ja donosim kokice. | Fredag aften! Jeg tager popcorn med.
! Ja isto er en hurtig måde at sige «også mig» på.

# a1-braca | Imaš li braću? | Har du søskende? | Nikola | kuca | Nikola er en kammerat. I sidder på en bænk og taler om familien.
T Imaš li braću ili sestre? | Har du brødre eller søstre?
C Sig, at du har en bror og to søstre.
R Imam brata i dve [sestre]. | Jeg har en bror og to søstre.
A Imam jednog brata i dve sestre. ; Da, imam brata i dve sestre. ; Da, brata i dve sestre. ; Brata i dve sestre.
B Broren er et levende væsen i hankøn: brata. Efter dve får hunkøn -e.
E Efter 2, 3 og 4 får hunkøn endelsen -e: dve sestre.
T #4 Troje! To je velika porodica. Da li su stariji ili mlađi? | Tre! Det er en stor familie. Er de ældre eller yngre?
C Sig, at din bror er ældre, og at søstrene er yngre.
R Brat je stariji, a sestre su [mlađe]. | Min bror er ældre, og mine søstre er yngre.
A Brat je stariji, sestre su mlađe.
B A forbinder to ting, der er forskellige. Om søstrene ender ordet på -e.
E Mlađe er hunkøn flertal: sestre su mlađe.
T #5 Ja imam samo jednu sestru. Stalno se svađamo! | Jeg har kun én søster. Vi skændes hele tiden!
C Spørg hvorfor.
R [Zašto] se svađate? | Hvorfor skændes I?
A Zašto? ; A zašto se svađate?
B Spørgeordet først, så det lille ord se og verbet om «I».
E Zašto er «hvorfor». Se står på plads nummer to.
T #6 Ona uvek uzima moj punjač! | Hun tager altid min oplader!
C Sig, at din bror gør det samme.
R Moj brat radi [isto]! | Min bror gør det samme!
A I moj brat! ; Moj brat isto!
B «Min bror», så verbet raditi om én person, og til sidst «det samme».
E Isto er «det samme» og «også».
T Gde oni žive? | Hvor bor de?
C Sig, at de bor i Danmark.
R Žive u [Danskoj]. | De bor i Danmark.
A U Danskoj. ; Oni žive u Danskoj. ; Svi žive u Danskoj.
B «De bor» er žive. Landet står efter u, og de er der allerede.
E Danska bøjes som et tillægsord, så efter u hedder det Danskoj.
T #7 Svi u istom gradu? | Alle i samme by?
C Sig nej, din bror bor på landet.
R Ne, brat živi na [selu]. | Nej, min bror bor på landet.
A Ne, moj brat živi na selu. ; Ne, brat je na selu.
B «På landet» er na selu: na med lokativ.
E Selo bliver til selu efter na, når man er der.
T A tvoj brat, čime se bavi? | Og din bror, hvad laver han?
C Sig, at han arbejder på et hospital.
R Radi u [bolnici]. | Han arbejder på et hospital.
A On radi u bolnici. ; U bolnici radi. ; Moj brat radi u bolnici.
B «Han arbejder» er ét ord, radi. Derefter stedet med u.
E Bolnica ender på -a og er det sted, han er: bolnici.
T #8 Da li je lekar? | Er han læge?
C Sig nej, han er kok der.
R Nije, on je tamo [kuvar]. | Nej, han er kok der.
A Ne, on je kuvar. ; Nije, kuvar je. ; Ne, on tamo kuva.
B «Nej, det er han ikke» er nije. Så on je og stedet.
E Kuvar er «kok».
T #9 Ha! I bolnica mora da jede! Da li ima decu? | Ha! Et hospital skal også spise! Har han børn?
C Sig ja, en søn og en datter.
R Da, ima sina i [ćerku]. | Ja, han har en søn og en datter.
A Ima sina i ćerku. ; Da, sina i ćerku.
B «Han har» er ima. Begge børn står i akkusativ: -a og -u.
E Ćerka bliver til ćerku, fordi det er den, han har.
T #10 Koliko imaju godina? | Hvor gamle er de?
C Sig, at de er tre og fem år.
R Imaju tri i pet [godina]. | De er tre og fem år.
A Tri i pet. ; Tri i pet godina.
B På serbisk «har» man år. Verbet er om «de».
E Efter pet står år i genitiv flertal: godina.
T Da li dolaze u Beograd? | Kommer de til Beograd?
C Sig ja, de kommer om sommeren.
R Da, dolaze na [leto]. | Ja, de kommer til sommer.
A Da, na leto. ; Da, dolaze leti. ; Da, leti. ; Dolaze na leto.
B «De kommer» er dolaze. «Til sommer» er na leto.
E Leto er «sommer». Na leto er den kommende sommer, og leti er «om sommeren» i almindelighed.
T #11 Gde spavaju? Kod tebe? | Hvor sover de? Hos dig?
C Sig nej, din lejlighed er lille.
R Ne, moj stan je [mali]. | Nej, min lejlighed er lille.
A Ne, stan je mali. ; Ne, imam mali stan.
B «Min lejlighed» er hankøn: moj. Så je og «lille».
E Mali er «lille» i hankøn.
T #12 Naš stan je veliki! Mogu kod nas! | Vores lejlighed er stor! De kan bo hos os!
C Sig mange tak, og spørg, om hans søster er enig.
R Hvala puno! A tvoja [sestra]? | Mange tak! Hvad med din søster?
A Hvala! Šta kaže tvoja sestra?
B Bare «og din søster?» er nok: a + ejer + ordet.
E Tvoja passer til hunkøn: sestra.
Z Ona voli goste! A onda idemo svi zajedno na Adu! | Hun elsker gæster! Og så tager vi alle sammen til Ada!
! Ada Ciganlija er beogradernes strand, en halvø i floden Sava.

# a1-rodjendan | Rođendan | Fødselsdagen | Milica | baloni | Din veninde Milica holder fødselsdag, og du står i døren med en gave.
T Ćao! Uđi, uđi! | Hej! Kom ind, kom ind!
C Ønsk tillykke med fødselsdagen.
R Srećan [rođendan]! | Tillykke med fødselsdagen!
A Ćao! Srećan rođendan! ; Srećan ti rođendan! ; Ćao, Milice! Srećan rođendan! ; Sve najbolje! ; Srećan rođendan, Milice!
B To ord, ordret «glad fødselsdag».
E Rođendan er sat sammen af ord for «født» og «dag». Det er hankøn, derfor srećan.
T Hvala ti! Šta je ovo? | Tak! Hvad er det her?
C Sig, at det er en lille gave til hende.
R Mali [poklon] za tebe. | En lille gave til dig.
A Ovo je mali poklon za tebe. ; To je mali poklon za tebe. ; Poklon za tebe. ; Ovo je poklon za tebe.
B «Til dig» er za + den lange form af «dig».
E Poklon er «gave» og hankøn, derfor mali.
T #4 Mogu li da otvorim odmah? | Må jeg åbne den med det samme?
C Sig selvfølgelig, åbn den.
R Naravno, [otvori]! | Selvfølgelig, åbn den!
A Da, otvori! ; Otvori! ; Naravno! Otvori!
B «Selvfølgelig» er naravno. Derefter bydeform til én, du er dus med.
E Otvori er «åbn!» til en, du siger ti til.
T Knjiga! Baš volim knjige. Hoćeš li tortu? | En bog! Jeg elsker bøger. Vil du have lagkage?
C Sig ja tak, et lille stykke.
R Hoću, jedno malo [parče], hvala. | Ja tak, et lille stykke.
A Da, jedno malo parče, hvala. ; Može, jedno malo parče. ; Hoću, hvala. ; Malo parče, hvala. ; Da, malo parče, molim.
B Hoću alene er «ja, det vil jeg». Parče er intetkøn, så «et lille» ender på -o begge steder.
E Parče er «stykke». Det er intetkøn, derfor jedno malo.
T #5 Evo! To je torta od malina. | Værsgo! Det er lagkage med hindbær.
C Sig, at den er fremragende, og spørg, hvem der laver den.
R Odlična je! Ko [pravi] torte? | Den er fremragende! Hvem laver lagkagerne?
A Odlična je! Ko pravi tortu? ; Super je! Ko pravi torte?
B «Den er fremragende» retter sig efter torta. Så «hvem» og verbet.
E Pravi er «laver» om én person.
T #6 Moja baka! Ona je tamo, pored prozora. | Min bedstemor! Hun er derovre ved vinduet.
C Spørg, hvor gammel hun er.
R Koliko ona ima [godina]? | Hvor gammel er hun?
A Koliko ima godina? ; A koliko ona ima godina?
B «Hvor mange år har hun?» siger man på serbisk.
E Efter koliko står år i genitiv flertal: godina.
T #7 Osamdeset! I još igra! | Firs! Og hun danser stadig!
C Sig utroligt, og at du ikke danser godt.
R Neverovatno! Ja ne [igram] dobro. | Utroligt! Jeg danser ikke godt.
A Super! Ja ne igram dobro. ; Stvarno? Ja ne igram dobro!
B Ne står foran verbet, og «godt» ender på -o.
E Igram er «jeg danser» og «jeg spiller».
T #8 Nije važno! Ovde svi igraju kolo. | Det gør ikke noget! Her danser alle kolo.
C Spørg, om kolo er svært.
R Da li je kolo [teško]? | Er kolo svært?
A Je li kolo teško? ; Da li je teško?
B Kolo er intetkøn, så «svær» ender på -o.
E Teško passer til kolo i intetkøn.
T #9 Nije! Držimo se za ruke i idemo u krug. | Nej! Vi holder hinanden i hænderne og går rundt i en kreds.
C Sig okay, du prøver.
R U redu, [probam]! | I orden, jeg prøver!
A Dobro, probam! ; Može! Probam!
B «I orden» er to ord: u redu. Så verbet alene.
E Probam er «jeg prøver, smager».
T Bravo! A koliko ti imaš godina? | Bravo! Og hvor gammel er du?
C Sig, at du er fyrretyve år.
R Imam četrdeset [godina]. | Jeg er fyrre år.
A Četrdeset. ; Četrdeset godina. ; Ja imam četrdeset godina.
B På serbisk «har» man år: imam + tallet + godina.
E Efter tal fra 5 og op står genitiv flertal: godina.
T #10 Ne verujem! Izgledaš mlađe! | Det tror jeg ikke på! Du ser yngre ud!
C Sig tak, og spørg, hvor gammel hun bliver.
R Hvala! A koliko ti [puniš]? | Tak! Og hvor mange fylder du?
A Hvala! A koliko ti imaš godina? ; Hvala! A ti?
B «Og hvor meget» og så «du fylder». Ordet for år kan udelades.
E Puniti godine er «at fylde år»: puniš er «du fylder».
T #11 Danas punim trideset. | I dag fylder jeg tredive.
C Sig, at det er en god alder.
R To su dobre [godine]! | Det er gode år!
A To su lepe godine! ; Super! Dobre godine!
B På serbisk siger man «det er gode år», i flertal: to su.
E Godine er flertal, derfor su og dobre.
Z Hvala! Hajde, počinje muzika! | Tak! Kom, musikken begynder!
! Man ønsker også tillykke med sve najbolje, «alt det bedste».

# a1-beba | Komšinica i beba | Naboen og babyen | Gospođa Jasna | stepenice | Du møder en nabo på trappen med en barnevogn. I siger Vi (De) til hinanden.
T Dobar dan! Kako ste? | Goddag! Hvordan har De det?
C Sig, at du har det godt, og spørg, hvad babyen hedder.
R Dobro, hvala. Kako se zove [beba]? | Godt, tak. Hvad hedder babyen?
A Hvala, dobro. Kako se zove beba? ; Dobar dan! Dobro, hvala. A kako se beba zove? ; Dobro sam, hvala. Kako se zove beba?
B Spørgsmålet begynder med kako (hvordan), og se kommer lige efter.
E Beba er «baby» og er hunkøn, også om en dreng.
T Zove se Luka. Ima šest meseci. | Han hedder Luka. Han er seks måneder.
C Sig, at han er meget sød.
R Veoma je [sladak]! | Han er meget sød!
A Mnogo je sladak! ; Baš je sladak! ; Jako je sladak! ; Luka je veoma sladak! ; On je veoma sladak!
B Veoma (meget) først, så je, og så tillægsordet.
E Sladak er «sød», både om børn og om mad. Luka er en dreng, derfor uden endelse.
T #4 Hvala! A Vi, da li imate decu? | Tak! Og De, har De børn?
C Sig nej, men din søster har tre.
R Nemam, ali moja sestra ima [troje]. | Nej, men min søster har tre.
A Ne, ali moja sestra ima troje. ; Nemam, ali sestra ima troje dece.
B «Jeg har ikke» er ét ord: nemam. Så ali og «min søster har».
E Om børn bruger man troje, ikke tri.
T #5 Onda znate kako je! | Så ved De, hvordan det er!
C Sig ja, små børn sover aldrig.
R Da, mala deca [nikad|nikada] ne spavaju! | Ja, små børn sover aldrig!
A Da, deca nikad ne spavaju!
B «Aldrig» kræver også ne foran verbet.
E Nikad er «aldrig». Nikada er det samme.
T Tačno! Luka noću ne spava. | Det er rigtigt! Luka sover ikke om natten.
C Spørg, om hun har brug for hjælp med posen.
R Da li Vam treba [pomoć] sa kesom? | Har De brug for hjælp med posen?
A Treba li Vam pomoć sa kesom? ; Da li Vam treba pomoć? ; Mogu li da pomognem? ; Treba li Vam pomoć?
B Serbisk siger «er hjælp nødvendig for Dem?». Vam er «for Dem» og står på anden plads.
E Pomoć er «hjælp», af verbet «hjælpe».
T Joj, hvala Vam! Ja stanujem na trećem spratu. | Åh, tak! Jeg bor på tredje sal.
C Sig, at det ikke er noget problem.
R Nije [problem]. | Det er ikke noget problem.
A Nema problema. ; Nema na čemu. ; To nije problem. ; Nije to problem.
B «Er ikke» er ét ord: nije.
E Problem er det samme ord som på dansk. Nema problema siges lige så tit.
T #6 Evo, ova je teška. Pazite! | Her, den her er tung. Pas på!
C Sig, at den virkelig er tung, og spørg, hvad der er i den.
R Stvarno! Šta je [unutra]? | Ja, virkelig! Hvad er der indeni?
A Da, teška je! Šta je unutra? ; Šta je u kesi?
B «Virkelig» er stvarno. Så «hvad er» og «indeni».
E Unutra er «indeni, inde».
T #7 Mleko, pelene i jedna lubenica! | Mælk, bleer og en vandmelon!
C Spørg, hvorfor I ikke tager elevatoren.
R Zašto ne idemo [liftom]? | Hvorfor tager vi ikke elevatoren?
A A lift? ; Da li lift radi?
B «Med elevatoren» er instrumentalis: -om, uden præposition.
E Lift bliver til liftom, som autobusom.
T #8 Lift ne radi. Zovem ih svaki dan! | Elevatoren virker ikke. Jeg ringer til dem hver dag!
C Sig, at du også kan ringe.
R Mogu i ja da [zovem]. | Jeg kan også ringe.
A I ja mogu da zovem. ; Mogu i ja da ih zovem.
B «Kan» + også jeg + da + verbet i nutid.
E Efter mogu da står verbet i jeg-form: zovem.
T #9 Hvala! Evo nas, treći sprat. | Tak! Så er vi her, tredje sal.
C Sig, at babyen sover nu.
R Vidite, Luka sada [spava]! | Se, nu sover Luka!
A Luka sada spava! ; Vidite, beba spava!
B «De kan se» er vidite. Så navnet, «nu» og verbet.
E Spava er «sover» om én person.
T #10 Konačno! Hoćete li kafu? | Endelig! Vil De have kaffe?
C Sig tak, men ikke nu. Hun skal også sove!
R Hvala, ali sada i Vi [spavajte]! | Tak, men sov også De nu!
A Hvala, ali ne sada. Spavajte i Vi!
B «Tak, men nu», så «også De» og bydeform på -jte.
E Spavajte er «sov!» til en, man siger Vi til.
T #11 Ha! Dobra ideja! Kako se Vi zovete? | Ha! Det er en god idé! Hvad hedder De?
C Sig dit navn, og at du bor på første sal.
R Kim. Ja [stanujem] na prvom spratu. | Kim. Jeg bor på første sal.
A Zovem se Kim. Stanujem na prvom spratu. ; Kim. Živim na prvom spratu.
B Navnet, så verbet og «på første sal» i lokativ.
E Stanujem er «jeg bor» om en bolig. Živim er også godt.
Z Vi ste zlatni! | De er guld værd!
! Komšija bruges også som venlig tiltale til en nabo, man ikke kender navnet på. Til en kvinde siger man komšinice.
`),
  ...parseTalks('A1', 'Arbejde og skole', `
# a1-posao | Čime se baviš? | Hvad laver du? | Stefan | savamala | Du er til en lille fest og taler med Stefan, som du ikke kender. I er unge og siger ti (du).
T Čime se baviš? | Hvad laver du?
C Sig, at du arbejder i et dansk firma.
R Radim u danskoj [firmi]. | Jeg arbejder i et dansk firma.
A Ja radim u danskoj firmi. ; U danskoj firmi radim. ; Radim u jednoj danskoj firmi.
B «Jeg arbejder» er radim. Stedet kommer efter u, og både tillægsord og navneord får endelse.
E Firma er hunkøn på -a, og efter u om et sted bliver det firmi.
T #4 Danska firma u Beogradu? Šta prodaje? | Et dansk firma i Beograd? Hvad sælger det?
C Sig, at det sælger møbler.
R Prodaje [nameštaj]. | Det sælger møbler.
A Nameštaj. ; Prodajemo nameštaj.
B Verbet om én ting og så varen i akkusativ.
E Nameštaj er «møbler», men ordet er ental på serbisk.
T #5 Aha! Ja imam dansku lampu! Veoma je stara. | Nå! Jeg har en dansk lampe! Den er meget gammel.
C Spørg, om den virker.
R Da li još uvek [radi]? | Virker den stadig?
A Da li radi? ; A da li radi?
B «Stadig» er još uvek. Verbet er det samme som «arbejder».
E Radi betyder både «arbejder» og «virker».
T Naravno! A da li voliš svoj posao? | Selvfølgelig! Og kan du lide dit job?
C Sig ja, men du arbejder meget.
R Da, ali [mnogo] radim. | Ja, men jeg arbejder meget.
A Da, ali radim mnogo. ; Volim, ali mnogo radim. ; Volim ga, ali mnogo radim. ; Da, volim ga, ali mnogo radim.
B «Meget» står tit før verbet på serbisk.
E Mnogo er «meget» eller «mange», når det handler om mængde.
T #6 Kakve su kolege? | Hvordan er kollegerne?
C Sig, at de er gode og sjove.
R Dobre su i [zabavne]. | De er gode og sjove.
A Kolege su dobre i zabavne. ; Dobri su i zabavni.
B Kolege bøjes som hunkøn i flertal: -e på begge ord.
E Zabavne retter sig efter kolege.
T #7 A šef? | Og chefen?
C Sig, at chefen taler meget.
R Šef mnogo [priča]. | Chefen snakker meget.
A Šef puno priča. ; Dobar je, ali mnogo priča.
B «Meget» står foran verbet, og verbet er om én person.
E Priča er «snakker, fortæller».
T A koliko dana radiš? | Og hvor mange dage arbejder du?
C Sig, at du arbejder fra mandag til fredag.
R Radim od ponedeljka do [petka]. | Jeg arbejder fra mandag til fredag.
A Od ponedeljka do petka. ; Pet dana, od ponedeljka do petka. ; Ja radim od ponedeljka do petka.
B Fra … til er od … do, og begge dage står i genitiv med -a.
E Petak bliver til petka: endelsen -a kommer på, og a'et i midten falder ud.
T #8 Kao skoro svi. Radiš li i od kuće? | Som næsten alle. Arbejder du også hjemmefra?
C Sig ja, om fredagen.
R Da, [petkom]. | Ja, om fredagen.
A Petkom. ; Da, petkom radim od kuće.
B «Om fredagen», hver uge, er ét ord: dagen i instrumentalis.
E Petkom er «om fredagen», altså hver fredag. U petak er «på fredag».
T #9 Blago tebi! Ja ne mogu od kuće. | Heldige dig! Det kan jeg ikke hjemmefra.
C Spørg, hvad han så laver.
R Zašto? Čime se [baviš]? | Hvorfor? Hvad laver du?
A A čime se ti baviš? ; Šta radiš?
B «Hvad beskæftiger du dig med» har se på plads nummer to.
E Baviš se er «du beskæftiger dig».
T Ja sam pekar. Radim noću! | Jeg er bager. Jeg arbejder om natten!
C Spørg, hvornår han sover.
R A kad [spavaš]? | Og hvornår sover du?
A Kad spavaš? ; Kada spavaš? ; A kada spavaš? ; A kad ti spavaš?
B Spørgeordet først, så verbet i «du».
E Spavati hører til -am-verberne: spavam, spavaš.
T #10 Dobro pitanje! Ujutru, kad svi rade. | Godt spørgsmål! Om morgenen, når alle arbejder.
C Spørg, hvad han bager.
R A šta [pečeš]? | Og hvad bager du?
A Šta pečeš? ; Da li pečeš hleb?
B «Og hvad» og så verbet peći om du.
E Pečeš er «du bager», af peći.
T #11 Hleb, kifle i burek. | Brød, kifler og burek.
C Sig, at du elsker burek, og spørg, hvor bageriet er.
R Volim burek! Gde je [pekara]? | Jeg elsker burek! Hvor er bageriet?
A Obožavam burek! Gde je pekara? ; Gde je tvoja pekara?
B «Jeg elsker» og varen. Så «hvor er» og stedet.
E Pekara er «bageri», pekar er «bager».
T #12 Na Dorćolu. Dođi u šest, sve je toplo! | På Dorćol. Kom klokken seks, så er det hele varmt!
C Sig, at det er meget tidligt, men at du kommer.
R To je rano, ali [dolazim]! | Det er tidligt, men jeg kommer!
A Veoma rano, ali dolazim! ; Rano je, ali dolazim!
B «Det er tidligt», så ali og ét verbum.
E Dolazim er «jeg kommer».
Z Važi! Prvi burek je besplatan! | Aftale! Den første burek er gratis!
! Spørgsmålet čime se baviš? er ordret «hvad beskæftiger du dig med?».

# a1-cas | Na času srpskog | I serbisktimen | Nastavnica | studentski | Din lærer begynder timen. I siger Vi (De) til hinanden.
T #4 Dobar dan! Kako ste danas? | Goddag! Hvordan har De det i dag?
C Sig godt, og spørg, hvor du kan sidde.
R Dobro, hvala. Gde mogu da [sednem]? | Godt, tak. Hvor kan jeg sætte mig?
A Dobro. Gde mogu da sedim? ; Dobro, hvala. Gde da sednem?
B «Hvor kan jeg» er gde mogu. Så da og verbet i jeg-form.
E Sednem er «jeg sætter mig», af sesti.
T #5 Ovde, pored Pjera. On je iz Francuske. | Her, ved siden af Pierre. Han er fra Frankrig.
C Hils på Pierre, og sig dit navn.
R Zdravo! Ja sam Kim, [drago] mi je. | Hej! Jeg er Kim, det glæder mig.
A Zdravo, Pjer! Zovem se Kim. ; Ćao! Ja sam Kim. Drago mi je!
B En hilsen, dit navn og «det er mig kært».
E Drago mi je siger man, når man møder nogen.
T Da li imate domaći? | Har De lavet lektier?
C Sig ja, men at opgave tre er svær.
R Imam, ali treći [zadatak] je težak. | Ja, men den tredje opgave er svær.
A Da, ali treći zadatak je težak. ; Imam, ali je treći zadatak težak. ; Da, imam, ali treći zadatak je težak.
B Et «ja» kan være verbet selv: imam. «Den tredje» er et tillægsord og står før ordet.
E Zadatak er «opgave» og hankøn, derfor treći og težak.
T Šta ne razumete? | Hvad forstår De ikke?
C Sig, at du ikke forstår det her ord.
R Ne razumem ovu [reč]. | Jeg forstår ikke det her ord.
A Ovu reč. ; Ne razumem ovu reč ovde. ; Ja ne razumem ovu reč.
B Ordet er det, du ikke forstår, så det står i akkusativ. Reč er hunkøn: ovu.
E Reč er hunkøn, selv om det ender på en konsonant. Navneordet ser ens ud, men ova bliver til ovu.
T «Često» znači «mnogo puta». | «Često» betyder «mange gange».
C Spørg, hvordan man skriver det.
R Kako se to [piše]? | Hvordan skrives det?
A Kako se piše? ; A kako se piše? ; Kako se piše ta reč? ; A kako se to piše?
B «Man skriver» er se + verbet i «han»-formen.
E Pisati hedder pišem, og «det skrives» er piše se. Se rykker op på anden plads.
T Ovako: č, e, s, t, o. Da li je sada jasno? | Sådan her: č, e, s, t, o. Er det klart nu?
C Sig ja, nu er det klart, og sig tak.
R Da, sada je [jasno]. Hvala! | Ja, nu er det klart. Tak!
A Da, jasno je. Hvala! ; Jeste, sada je jasno. Hvala! ; Da, jasno. Hvala! ; Sada je jasno, hvala.
B Sada er første led, je er andet.
E Jasno ender på -o, fordi sætningen ikke har noget bestemt subjekt: «det er klart».
T #6 Odlično. Sada Vi: jedna rečenica sa «često». | Fint. Nu Dem: en sætning med «često».
C Lav en sætning: du drikker ofte kaffe.
R Često [pijem] kafu. | Jeg drikker tit kaffe.
A Ja često pijem kafu. ; Često pijem čaj.
B «Ofte» står først, så verbet og kaffe i akkusativ.
E Pijem er «jeg drikker», af piti.
T #7 Bravo! A sada pitajte Pjera. | Bravo! Og spørg nu Pierre.
C Spørg Pierre, om han ofte laver mad. I siger ti.
R Da li često [kuvaš]? | Laver du tit mad?
A Pjer, da li često kuvaš? ; Kuvaš li često?
B Da li gør det til et spørgsmål. Så «ofte» og verbet.
E Kuvaš er «du laver mad».
T #8 Pjer kaže: nikad! Danas učimo i brojeve. | Pierre siger: aldrig! I dag lærer vi også tal.
C Sig, at du kan tallene til hundrede.
R Znam [brojeve] do sto. | Jeg kan tallene til hundrede.
A Ja znam brojeve do sto. ; Znam do sto!
B «Jeg kan, kender» er znam. Tallene står i akkusativ flertal.
E Broj bliver til brojeve i akkusativ flertal.
T #9 Da vidimo! Koliko je trideset plus dvanaest? | Lad os se! Hvad er tredive plus tolv?
C Giv svaret.
R Četrdeset [dva]. | Toogfyrre.
A To je četrdeset dva. ; Četrdeset i dva.
B Tieren først og så eneren, modsat dansk.
E 42 er četrdeset dva: 40 og 2.
T #10 Tačno! Domaći je na strani dvadeset. | Rigtigt! Lektien er på side tyve.
C Spørg, hvilken opgave det er.
R Koji [zadatak]? | Hvilken opgave?
A Koja vežba? ; Koji je zadatak?
B «Hvilken» passer til hankøn: koji. Så ordet for opgave.
E Zadatak er hankøn, derfor koji.
T #11 Četvrti. Nije težak! | Den fjerde. Den er ikke svær!
C Spørg, hvornår den næste time er.
R Kad je sledeći [čas]? | Hvornår er den næste time?
A Kada je sledeći čas? ; Kad je čas?
B «Hvornår er» er kad je. «Næste» ender på -i i hankøn.
E Čas er «undervisningstime».
Z U četvrtak. Vidimo se! | På torsdag. Vi ses!
! Znači betyder «betyder», men i daglig tale også «altså».

# a1-kolega | Nova koleginica | Den nye kollega | Dragana | centar | Det er din første dag på kontoret. Dragana viser dig rundt. På arbejdet siger I ti (du).
T Ćao! Ja sam Dragana, radimo zajedno. | Hej! Jeg er Dragana, vi arbejder sammen.
C Sig, at det glæder dig, og spørg, hvor dit bord er.
R Drago mi je. Gde je moj [sto]? | Rart at møde dig. Hvor er mit bord?
A Drago mi je! A gde je moj sto? ; Ćao! Drago mi je. Gde je moj sto? ; Drago mi je, Dragana. Gde je moj sto?
B Det faste udtryk først, så spørgsmålet: hvor er + min + ting.
E Sto er «bord» og er hankøn: moj sto.
T Ovde, pored prozora. | Her, ved vinduet.
C Sig, at det er fint, og spørg, hvor køkkenet er.
R Super! A gde je [kuhinja]? | Super! Og hvor er køkkenet?
A Odlično! Gde je kuhinja? ; Super. Gde je kuhinja? ; Lepo! A gde je kuhinja?
B A binder spørgsmålet til det, I talte om: «og hvor er …?»
E Kuhinja er «køkken» og hunkøn.
T Levo, na kraju hodnika. Tu pijemo kafu. | Til venstre, for enden af gangen. Der drikker vi kaffe.
C Spørg, hvornår mødet begynder.
R Kad [počinje] sastanak? | Hvornår begynder mødet?
A Kada počinje sastanak? ; A kad počinje sastanak? ; Kad je sastanak? ; A kada počinje sastanak?
B Spørgeord, verbum og så subjekt, ligesom på dansk.
E Počinjati er «at begynde»: počinjem, počinje.
T U deset. Imamo vremena za kafu! | Klokken ti. Vi har tid til en kaffe!
C Sig, at det er en god idé.
R To je dobra [ideja]! | Det er en god idé!
A Dobra ideja! ; Super ideja! ; To je odlična ideja! ; Odlična ideja!
B To je + tillægsord + navneord. Idé er hunkøn.
E Ideja er hunkøn, derfor dobra.
T #4 Kako piješ kafu? Sa šećerom? | Hvordan drikker du din kaffe? Med sukker?
C Sig uden sukker, men med mælk.
R Bez šećera, ali sa [mlekom]. | Uden sukker, men med mælk.
A Bez šećera, sa mlekom. ; Samo sa mlekom.
B Bez har genitiv (-a), sa har instrumentalis (-om).
E Mleko bliver til mlekom efter sa.
T #5 Evo! A ovo je Goran, naš šef. | Værsgo! Og det her er Goran, vores chef.
C Hils pænt på Goran, og sig dit navn.
R Dobar dan, ja sam Kim. [Drago] mi je. | Goddag, jeg er Kim. Det glæder mig.
A Dobar dan! Kim, drago mi je.
B En høflig hilsen, dit navn og «det glæder mig».
E Drago mi je passer både til ti og Vi.
T #6 On malo govori, ali je dobar šef. | Han taler ikke meget, men han er en god chef.
C Spørg, hvem kvinden ved døren er.
R A ko je ona [žena] pored vrata? | Og hvem er kvinden derovre ved døren?
A Ko je ona žena? ; A ko je ona?
B «Hvem er den dér» er ko je ona. «Ved siden af» har genitiv.
E Vrata er altid flertal. Efter pored: vrata.
T #7 To je Milena. Ona zna sve u firmi! | Det er Milena. Hun ved alt i firmaet!
C Sig fint, for du har mange spørgsmål.
R Odlično, imam mnogo [pitanja]! | Fint, jeg har mange spørgsmål!
A Super! Imam mnogo pitanja. ; Dobro, imam puno pitanja!
B «Mange» er mnogo, og ordet bagefter står i genitiv flertal.
E Mnogo pitanja: «mange spørgsmål».
T #8 Pitaj slobodno! | Spørg bare!
C Spørg, hvor printeren er.
R Gde je [štampač]? | Hvor er printeren?
A A gde je štampač?
B Spørgeordet, je og tingen i grundform.
E Štampač er «printer».
T #9 Tu, ali često ne radi! | Her, men den virker tit ikke!
C Spørg, hvem der reparerer den.
R Ko ga [popravlja]? | Hvem reparerer den?
A A ko ga popravlja? ; Ko popravlja štampač?
B «Den» er ga og står på plads nummer to, lige efter «hvem».
E Popravlja er «reparerer» om én person.
T #10 Milena! Uvek Milena! | Milena! Altid Milena!
C Spørg, hvor de spiser frokost.
R Ha! A gde [ručate]? | Ha! Og hvor spiser I frokost?
A Gde ručate? ; A gde vi ručamo?
B «Og hvor» og så verbet ručati om «I».
E Ručate er «I spiser frokost».
T #11 U kafani preko puta. Hoćeš sa nama? | På kafanaen over for. Vil du med os?
C Sig gerne, og spørg hvornår.
R Hoću, rado! U koliko [sati]? | Ja, gerne! Hvad tid?
A Rado! Kada? ; Hoću! Kad? ; Može! U koliko sati?
B «Jeg vil» og «gerne». Så «i hvor mange timer».
E U koliko sati er «hvad tid».
Z U jedan. A sada brzo, počinje sastanak! | Klokken et. Og nu hurtigt, mødet begynder!
! Ja častim er «jeg giver». Det siger man tit, og næste gang er det din tur.

# a1-ispit | Pred ispit | Før eksamen | Ana | biblioteka | Din veninde Ana sidder på biblioteket med en stor stak bøger.
T Joj, sutra imam ispit! | Åh, i morgen har jeg eksamen!
C Spørg, hvad hun læser til.
R Šta [učiš]? | Hvad læser du?
A A šta učiš? ; Šta sada učiš? ; Iz čega imaš ispit?
B To ord: hvad + verbet «lære, læse til» i «du».
E Učiti er både «at lære» og «at læse lektier».
T Istoriju. Ova knjiga ima petsto strana! | Historie. Den her bog har fem hundrede sider!
C Sig, at det er meget, og spørg, om hun vil have kaffe.
R To je mnogo! Hoćeš li [kafu]? | Det er meget! Vil du have kaffe?
A Mnogo! Hoćeš kafu? ; To je baš mnogo! Hoćeš li kafu? ; Mnogo je to! Hoćeš li kafu? ; To je mnogo. Da li hoćeš kafu?
B Kaffen er det, hun skal have: akkusativ.
E Kafa bliver til kafu, når det er det, man vil have.
T Hoću, ali nemam vremena. | Ja, men jeg har ikke tid.
C Sig, at du henter en kaffe til hende.
R Ja [donosim] kafu za tebe. | Jeg henter en kaffe til dig.
A Donosim ti kafu. ; Ja ti donosim kafu. ; Donosim kafu za tebe.
B «Komme med» er ét verbum, donositi. «Til dig» er za tebe.
E Donositi er «at komme med, bringe»: donosim.
T #4 Hvala! A možeš li i malo da mi pomogneš? | Tak! Og kan du også hjælpe mig lidt?
C Sig selvfølgelig, og spørg hvordan.
R Naravno! [Kako]? | Selvfølgelig! Hvordan?
A Naravno! Kako mogu da pomognem? ; Da, naravno! Kako?
B To ord: «selvfølgelig» og spørgeordet om måden.
E Kako er «hvordan».
T #5 Ti pitaš, a ja odgovaram. Evo knjige! | Du spørger, og jeg svarer. Her er bogen!
C Spørg, hvornår Første Verdenskrig begynder.
R Kada [počinje] Prvi svetski rat? | Hvornår begynder Første Verdenskrig?
A Kad počinje Prvi svetski rat?
B «Hvornår», verbet og så krigens navn.
E Počinje er «begynder», af počinjati.
T #6 To je lako: hiljadu devetsto četrnaeste! | Det er let: nitten hundrede og fjorten!
C Sig, at det er rigtigt, og at hun ved alt.
R [Tačno]! Ti sve znaš! | Rigtigt! Du ved alt!
A Tačno! Znaš sve! ; Bravo! Ti sve znaš!
B «Rigtigt» er ét ord på -o. Så «du», «alt» og verbet.
E Tačno er «det er rigtigt».
T #7 Ne znam! Pitaj me još nešto. | Nej, jeg gør ikke! Spørg mig om noget mere.
C Spørg, hvem Nikola Tesla er.
R [Ko] je Nikola Tesla? | Hvem er Nikola Tesla?
A A ko je Nikola Tesla?
B Spørgeordet om en person, så je og navnet.
E Ko er «hvem», šta er «hvad».
T #8 Ha! To svi znaju! To nije na ispitu. | Ha! Det ved alle! Det kommer ikke til eksamen.
C Sig, at så er eksamen let.
R Onda je ispit [lak]! | Så er eksamen let!
A Ispit je onda lak! ; Onda nije težak!
B Onda står først, og je kommer lige efter.
E Lak er «let» i hankøn.
T #9 Nije! Profesor je strog. | Nej! Professoren er streng.
C Spørg, hvornår eksamen er.
R Kad je [ispit]? | Hvornår er eksamen?
A U koliko sati je ispit? ; Kada je ispit?
B Spørgeordet om tid, je og ordet for eksamen.
E Ispit er hankøn og «eksamen».
T #10 U devet ujutru. A ja učim do ponoći! | Klokken ni om morgenen. Og jeg læser til midnat!
C Sig nej, hun skal sove.
R Ne, moraš da [spavaš]! | Nej, du skal sove!
A Ne! Treba da spavaš! ; Moraš da spavaš!
B «Du skal, er nødt til» er moraš. Så da og verbet om du.
E Efter moraš da står spavaš i du-form.
T #11 Imaš pravo. Još deset strana, pa kući. | Du har ret. Ti sider til, og så hjem.
C Sig okay, ti sider, og så går I.
R Dobro, deset strana, pa [idemo]! | Okay, ti sider, og så går vi!
A U redu, pa idemo! ; Dobro, još deset strana!
B «Okay», tallet og siderne, så pa og «vi går».
E Pa er «og så». Idemo er «vi går».
T Baš ti hvala na svemu! | Tusind tak for det hele!
C Ønsk hende held og lykke i morgen.
R [Srećno] sutra! | Held og lykke i morgen!
A Srećno! ; Mnogo sreće sutra! ; Mnogo sreće! ; Srećno na ispitu!
B Ét ord for «held og lykke», og så tidspunktet.
E Srećno er «held og lykke» og siges før en eksamen eller en rejse.
Z Hvala! Treba mi. | Tak! Det har jeg brug for.
! Man kan også sige srećno som farvel til en, der skal ud at rejse.
`),
  ...parseTalks('A1', 'Marked og butikker', `
# a1-pijaca | Na pijaci | På markedet | Prodavac | paprika | Du køber grøntsager lørdag formiddag. Sælgeren siger Vi (De).
T Izvolite! Paradajz je danas odličan! | Værsgo! Tomaterne er fremragende i dag!
C Spørg, hvad et kilo koster.
R Koliko košta [kilogram|kilo]? | Hvad koster et kilo?
A Pošto je kilogram? ; Koliko je kilogram? ; Koliko košta kilogram paradajza? ; Pošto je paradajz? ; Koliko košta paradajz?
B «Hvor meget koster» er koliko košta, og så det, du spørger om.
E Kilogram er hankøn. I daglig tale siger man også kilo.
T Dvesta dinara. | To hundrede dinarer.
C Bed om to kilo.
R Dva [kilograma|kila], molim. | To kilo, tak.
A Dva kilograma, molim Vas. ; Može dva kilograma. ; Onda dva kilograma, molim. ; Dajte mi dva kilograma, molim.
B Tallet, tingen og molim. Efter to får hankøn -a.
E Efter 2, 3 og 4 får hankøn endelsen -a: dva kilograma.
T #4 Za salatu ili za sos? | Til salat eller til sovs?
C Sig til salat.
R Za [salatu]. | Til salat.
A Za salatu, molim.
B «Til» er za med akkusativ.
E Salata bliver til salatu efter za.
T #5 Onda uzmite ove, slatke su. Probajte! | Så tag de her, de er søde. Smag!
C Sig tak, og at den er meget sød.
R Hvala! Veoma je [sladak]! | Tak! Den er meget sød!
A Hvala! Sladak je! ; Mm, sladak je!
B Paradajz er hankøn, så «sød» står i hankøn.
E Sladak er «sød» i hankøn.
T Kao šećer! Želite li i papriku? | Som sukker! Vil De også have peberfrugt?
C Sig ja, fem røde peberfrugter.
R Da, pet crvenih [paprika]. | Ja, fem røde peberfrugter.
A Da, pet crvenih paprika, molim. ; Može, pet crvenih paprika. ; Pet crvenih paprika, molim.
B Fra 5 og op står alt i genitiv flertal: tillægsordet får -ih, og navneordet ender på -a.
E Efter fem står genitiv flertal. Af paprika bliver det igen paprika.
T #6 Ove su odlične za pečenje. | De her er fremragende til at stege.
C Spørg, hvor længe de skal steges.
R Koliko dugo se [peku]? | Hvor længe steger man dem?
A Koliko se peku? ; Koliko dugo?
B «Hvor længe» er koliko dugo. Med se bliver det «man steger».
E Peku se: «de steges».
T #7 Pola sata u rerni. Pa malo ulja i belog luka. | En halv time i ovnen. Og så lidt olie og hvidløg.
C Spørg, om han også har hvidløg.
R Da li imate i beli [luk]? | Har De også hvidløg?
A Imate li i beli luk? ; Imate li beli luk?
B «Har De også» og så «hvid» og «løg» i akkusativ.
E Beli luk er «hvidløg», altså hvidt løg.
T #8 Imam, domaći je! Jedan ili dva? | Ja, det er hjemmedyrket! Et eller to?
C Sig, at ét er nok.
R Jedan je [dosta]. | Et er nok.
A Jedan je dovoljno. ; Samo jedan.
B Tallet i hankøn, je og «nok».
E Dosta er «nok» og bøjes ikke. Dovoljno er det samme.
T Još nešto? | Ellers andet?
C Sig, at det er det hele.
R To je [sve], hvala. | Det er det hele, tak.
A Ne, to je sve. ; To je sve. ; Ne, hvala, to je sve. ; Ne, hvala. ; Sve, hvala.
B Tre ord: «det er alt».
E Sve er «alt».
T #9 Šesto dinara, molim. | Seks hundrede dinarer, tak.
C Sig, at du kun har tusind dinarer.
R Imam samo [hiljadu] dinara. | Jeg har kun tusind dinarer.
A Imam samo hiljadu. ; Izvolite, hiljadu dinara.
B «Jeg har kun» er imam samo. Tusind står i akkusativ.
E Hiljada bliver til hiljadu.
T #10 Nema problema. Evo četiristo. | Det er ikke noget problem. Her er fire hundrede.
C Sig tak, og spørg, om han også sælger om søndagen.
R Hvala! Da li radite [nedeljom]? | Tak! Har De åbent om søndagen?
A Hvala! Radite li nedeljom? ; Hvala. Da li ste tu i nedeljom?
B «Om søndagen», hver uge, er dagen i instrumentalis.
E Nedeljom er «om søndagen».
Z Radim, do dva! Hvala i prijatno! | Ja, til klokken to! Tak og hav det godt!
! Pošto? er en kort måde at spørge om prisen på et marked.

# a1-majica | Mala veličina | For lille størrelse | Prodavačica | knez | Du er i en tøjbutik i Knez Mihailova. Ekspedienten siger Vi (De).
T Dobar dan! Mogu li da Vam pomognem? | Goddag! Kan jeg hjælpe Dem?
C Sig, at du leder efter en blå jakke.
R Tražim plavu [jaknu]. | Jeg leder efter en blå jakke.
A Dobar dan! Tražim plavu jaknu. ; Da, tražim plavu jaknu. ; Dobar dan. Da, tražim plavu jaknu.
B Jakken er det, du leder efter: akkusativ. Både farven og jakken får -u.
E Jakna er hunkøn på -a: jaknu.
T #4 Za zimu ili za proleće? | Til vinter eller til forår?
C Sig til vinteren.
R Za [zimu]. | Til vinteren.
A Za zimu, molim. ; Zimsku jaknu.
B «Til» er za med akkusativ.
E Zima bliver til zimu.
T #5 Evo jedne veoma tople. | Her er en meget varm.
C Sig, at den er smuk, men den er ikke blå.
R Lepa je, ali nije [plava]. | Den er smuk, men den er ikke blå.
A Lepa je, ali je zelena! ; Da, ali nije plava.
B Jakna er hunkøn: begge ord ender på -a. «Er ikke» er nije.
E Plava retter sig efter jakna.
T #6 Tačno, zelena je! Evo i plave. | Rigtigt, den er grøn! Her er også en blå.
C Sig, at du kan lide den her.
R Ova mi se [sviđa]. | Den her kan jeg godt lide.
A Sviđa mi se! ; Ova je lepa!
B «Den behager mig»: ova, så mi se og verbet.
E Sviđa mi se er «jeg kan lide» om noget, man ser.
T Koji broj nosite? | Hvilken størrelse bruger De?
C Sig, at du bruger fyrre.
R Nosim [broj] četrdeset. | Jeg bruger størrelse fyrre.
A Četrdeset. ; Broj četrdeset. ; Nosim četrdeset.
B Nosim er både «jeg bærer» og «jeg bruger» om tøj.
E Broj er «nummer» og bruges om størrelser i tøj og sko.
T #7 Dobro. Kabina je tamo, levo. | Godt. Prøverummet er derovre til venstre.
C Spørg, om der er et spejl derinde.
R Hvala. Da li ima [ogledalo]? | Tak. Er der et spejl?
A Ima li ogledalo? ; Hvala. Gde je ogledalo?
B «Er der» er da li ima.
E Ogledalo er «spejl», intetkøn.
T Ima, unutra. Polako … Kako Vam stoji? | Ja, derinde. Tag Dem god tid … Hvordan sidder den?
C Sig, at den er for lille.
R Mala mi [je]. | Den er for lille til mig.
A Premala je. ; Premala mi je. ; Mala je. ; Jakna mi je mala. ; Malo mi je mala.
B Ordret «lille for mig er»: tillægsordet først, så de to små ord, og je sidst.
E Er der flere små ord, kommer je til sidst: mala mi je.
T Nema problema. Evo veći broj. | Det er ikke noget problem. Her er et større nummer.
C Sig, at den er god, og at du tager den.
R Ova je dobra. [Uzimam] je. | Den her er god. Jeg tager den.
A Dobra je. Uzimam je. ; Ova je super. Uzimam je. ; Ova je dobra. Kupujem je. ; Odlična je. Uzimam je.
B Jakken er hunkøn: ova, dobra og je (den).
E Uzimati er «at tage»: uzimam. Jeg tager den er uzimam je.
T #8 Ta boja Vam lepo stoji! | Den farve klæder Dem!
C Sig tak, og spørg om prisen.
R Hvala! [Koliko] košta? | Tak! Hvad koster den?
A Hvala! Koliko je? ; Hvala! A koja je cena?
B «Tak», og så «hvor meget» og «koster».
E Koliko er «hvor meget».
T #9 Šest hiljada. Ali danas je popust! | Seks tusind. Men i dag er der rabat!
C Spørg, hvor stor rabatten er.
R Koliki je [popust]? | Hvor stor er rabatten?
A Koliko? ; A koliki je popust?
B «Hvor stor» er koliki i hankøn.
E Popust er «rabat» og hankøn.
T #10 Dvadeset odsto. Znači, četiri hiljade osamsto. | Tyve procent. Altså fire tusind otte hundrede.
C Sig fint, og spørg, om du kan betale med kort.
R Super! Mogu li da platim [karticom]? | Super! Kan jeg betale med kort?
A Može li karticom? ; Odlično! Mogu li karticom?
B «Kan jeg» er mogu li. Så da og verbet, og kortet i instrumentalis.
E Kartica bliver til karticom: «med kort».
Z Naravno. Kasa je desno. | Selvfølgelig. Kassen er til højre.
! Størrelser på tøj er de samme tal som i resten af Europa.

# a1-zamena | Zamena | At bytte | Prodavac | kisobran | Du har købt en sweater i går og vil bytte den. I siger Vi (De).
T Izvolite? | Kan jeg hjælpe?
C Sig, at du vil bytte den her sweater.
R Želim da [zamenim] ovaj džemper. | Jeg vil gerne bytte den her sweater.
A Dobar dan! Želim da zamenim ovaj džemper. ; Mogu li da zamenim ovaj džemper? ; Hoću da zamenim ovaj džemper. ; Da li mogu da zamenim ovaj džemper?
B To verber efter hinanden: želim da + det andet verbum, også i «jeg».
E Zameniti er «at bytte, udskifte»: zamenim efter želim da.
T Zašto? Šta nije u redu? | Hvorfor? Hvad er der i vejen?
C Sig, at den er for stor.
R Prevelik [je]. | Den er for stor.
A Veliki je. ; Prevelik mi je. ; Veliki mi je. ; Džemper je prevelik. ; Suviše je velik.
B «For stor» er ét ord: pre- foran velik. Je kan ikke stå først.
E Sweateren er hankøn, derfor prevelik uden endelse, og je kommer bagefter.
T #4 Vidim. To je najveći broj! Koji broj nosite? | Det kan jeg se. Det er det største nummer! Hvilken størrelse bruger De?
C Sig, at du bruger medium.
R Nosim [srednji] broj. | Jeg bruger medium.
A Srednji. ; Srednji broj.
B «Jeg bruger, har på» er nosim. Så «mellem» og «nummer».
E Srednji er «mellem, medium».
T #5 Da li je džemper nov? | Er sweateren ny?
C Sig ja, prisen sidder stadig på.
R Da, [cena] je još tu. | Ja, prisen er her stadig.
A Jeste, nov je. ; Da, evo cene.
B «Prisen er stadig her»: je står på plads nummer to.
E Cena er «pris». Også: prismærket.
T Da li imate račun? | Har De kvitteringen?
C Sig ja, her er den.
R Da, [evo] ga. | Ja, her er den.
A Imam, evo ga. ; Evo ga. ; Da, evo računa. ; Imam. Izvolite. ; Da. Izvolite.
B Evo er «her er», når man rækker noget frem. Račun er hankøn: ga.
E Evo ga er «her er den». Er tingen hunkøn, siger man evo je.
T Hoćete li manji broj ili novac? | Vil De have et mindre nummer eller pengene?
C Bed om et mindre nummer.
R Manji [broj], molim. | Et mindre nummer, tak.
A Hoću manji broj. ; Manji broj, molim Vas. ; Može manji broj. ; Želim manji broj, molim.
B Brug de samme ord som i spørgsmålet, og sæt molim til.
E Broj er hankøn og ændrer sig ikke, når det er det, du beder om.
T #6 Joj, sivi nemamo u srednjem broju! | Åh, den grå har vi ikke i medium!
C Spørg, hvilke farver de har.
R Koje [boje] imate? | Hvilke farver har I?
A A koje boje imate? ; Koje boje ima?
B «Hvilke» i hunkøn flertal: koje. Så ordet og «har I».
E Boje er flertal af boja.
T #7 Crveni, zeleni i crni. | Rød, grøn og sort.
C Spørg, om du kan se den grønne.
R Mogu li da vidim [zeleni]? | Kan jeg se den grønne?
A Mogu li da vidim taj zeleni? ; Zeleni, molim.
B «Kan jeg» + da + «ser». Så farven alene.
E Zeleni er «den grønne», nemlig džemper.
T #8 Izvolite. Od vune je, veoma je topao. | Værsgo. Den er af uld, den er meget varm.
C Spørg, hvor prøverummet er.
R Gde je [kabina]? | Hvor er prøverummet?
A A gde je kabina?
B Spørgeordet om sted, je og ordet i grundform.
E Kabina er «prøverum».
T #9 Tamo, pored ogledala. I? | Derovre, ved siden af spejlet. Nå?
C Sig, at den er perfekt.
R Ovaj je [savršen]! | Den her er perfekt!
A Savršen je! ; Odličan je!
B «Den her» i hankøn er ovaj. Så je og «perfekt».
E Savršen passer til hankøn: džemper.
T #10 Drago mi je! I malo je jeftiniji. | Det glæder mig! Og den er lidt billigere.
C Spørg, hvor meget du får tilbage.
R Super! Koliko [dobijam] nazad? | Super! Hvor meget får jeg tilbage?
A Koliko dobijam? ; Odlično! Koliko nazad?
B «Hvor meget», så «jeg får» og «tilbage».
E Dobijam er «jeg får».
T #11 Petsto dinara. Izvolite. | Fem hundrede dinarer. Værsgo.
C Sig tak, og spørg, om du skal skrive under.
R Hvala. Treba li [potpis]? | Tak. Skal der en underskrift til?
A Hvala. Da li treba potpis?
B «Er der brug for» er treba li.
E Potpis er «underskrift».
Z Ne treba. Uživajte u džemperu! | Nej, det behøves ikke. God fornøjelse med sweateren!
! Račun er både «regning» på en café og «kvittering» i en butik.

# a1-knjizara | U knjižari | I boghandlen | Knjižarka | knjizara | Du leder efter en let bog på serbisk. I siger Vi (De).
T Dobar dan, izvolite. | Goddag, kan jeg hjælpe?
C Sig, at du leder efter en let bog på serbisk.
R Tražim laku [knjigu] na srpskom. | Jeg leder efter en let bog på serbisk.
A Dobar dan! Tražim laku knjigu na srpskom. ; Tražim jednu laku knjigu na srpskom. ; Da li imate laku knjigu na srpskom?
B Bogen er det, du leder efter: -u i begge ord. «På serbisk» er na srpskom.
E Knjiga er hunkøn på -a: knjigu.
T #4 Da li učite srpski? | Lærer De serbisk?
C Sig ja, i seks måneder.
R Da, [učim] šest meseci. | Ja, jeg har lært det i seks måneder.
A Da, šest meseci. ; Učim srpski šest meseci.
B Serbisk bruger nutid om noget, der stadig er i gang.
E Učim šest meseci: «jeg lærer (nu på sjette måned)».
T #5 Šest meseci? Bravo! Šta volite da čitate? | Seks måneder? Bravo! Hvad kan De lide at læse?
C Sig, at du kan lide korte historier.
R Volim kratke [priče]. | Jeg kan godt lide korte historier.
A Kratke priče. ; Volim da čitam kratke priče.
B «Jeg kan lide» og så «korte historier» i akkusativ flertal.
E Priče er flertal af priča.
T Da li čitate ćirilicu? | Læser De kyrillisk?
C Sig ja, men langsomt.
R Da, ali [polako|sporo]. | Ja, men langsomt.
A Čitam, ali polako. ; Da, ali polako čitam. ; Čitam, ali sporo. ; Malo.
B Ét lille ord efter ali er nok.
E Polako er «langsomt, stille og roligt». Sporo er også rigtigt.
T Onda imam nešto za Vas: priče za decu. | Så har jeg noget til Dem: historier for børn.
C Sig, at det er perfekt, og spørg om prisen.
R [Savršeno]! Koliko košta? | Perfekt! Hvad koster den?
A Odlično! Koliko košta? ; Super! Koliko košta? ; Savršeno! Koliko to košta? ; Savršeno. Pošto je?
B Et udråb og så det faste spørgsmål om prisen.
E Savršeno er «perfekt».
T Osamsto dinara. Da li je to poklon? | Otte hundrede dinarer. Er det en gave?
C Sig nej, bogen er til dig selv.
R Ne, knjiga je za [mene]. | Nej, bogen er til mig.
A Ne, za mene je. ; Ne, to je za mene. ; Ne, za mene. ; Ne, ja je kupujem za sebe.
B Efter za skal du bruge den lange form for «mig».
E Efter en præposition hedder det mene, ikke me.
T #6 Odlična je i za odrasle! Ima i slike. | Den er også fremragende til voksne! Den har også billeder.
C Sig fint, og spørg, om de har en ordbog.
R Super! Da li imate [rečnik]? | Super! Har I en ordbog?
A Imate li i rečnik? ; Odlično! Imate li rečnik?
B «Har I» er da li imate. Så ordet i akkusativ.
E Rečnik er «ordbog», af reč, «ord».
T #7 Imamo, na onoj polici. Veliki ili mali? | Ja, på hylden derovre. Stor eller lille?
C Sig en lille, til lommen.
R Mali, za [džep]. | En lille, til lommen.
A Mali, molim. ; Jedan mali.
B «Lille» i hankøn, så za og «lomme».
E Džep er «lomme».
T #8 Evo ga. Još nešto? | Her er den. Ellers andet?
C Spørg, hvad et postkort koster.
R Koliko košta ova [razglednica]? | Hvad koster det her postkort?
A A koliko košta razglednica? ; Koliko koštaju razglednice?
B «Hvad koster» og så «den her» i hunkøn.
E Razglednica er «postkort».
T #9 Sto dinara. Lepa je, zar ne? | Hundrede dinarer. Det er smukt, ikke?
C Sig ja, og at du tager tre.
R Da! Uzimam [tri]. | Ja! Jeg tager tre.
A Da, lepa je. Tri, molim. ; Jeste! Uzimam tri.
B «Ja», og så «jeg tager» og tallet.
E Uzimam er «jeg tager, køber».
T #10 Za porodicu? | Til familien?
C Sig ja, til mor, far og en ven.
R Da, za mamu, tatu i jednog [druga]. | Ja, til mor, far og en ven.
A Da, za mamu i tatu. ; Za mamu, tatu i druga.
B Za har akkusativ. Også tata bøjes som hunkøn: tatu.
E Drug bliver til druga, fordi det er en person.
T #11 Pišite im na srpskom! | Skriv til dem på serbisk!
C Sig, at så forstår de ikke noget!
R Onda ne [razumeju] ništa! | Så forstår de ikke noget!
A Ali oni ne razumeju srpski! ; Ne razumeju ništa!
B Onda først, så ne + verbet om «de» og ništa.
E Razumeju er «de forstår».
Z Ha! To je tačno. Uživajte u čitanju! | Ha! Det er rigtigt. God fornøjelse med læsningen!
! Bøger på serbisk trykkes både med kyrilliske og latinske bogstaver.
`),
  ...parseTalks('A1', 'Mad og restaurant', `
# a1-sto | Rezervacija | Bordbestilling | Konobar | jelo | Du ringer til en restaurant. Tjeneren siger Vi (De).
T Dobar dan, restoran «Dunav», izvolite. | Goddag, restaurant «Dunav», værsgo.
C Sig, at du vil bestille et bord til i aften.
R Želim da rezervišem [sto] za večeras. | Jeg vil gerne bestille et bord til i aften.
A Dobar dan! Želim da rezervišem sto za večeras. ; Mogu li da rezervišem sto za večeras? ; Da li mogu da rezervišem sto za večeras? ; Hoću da rezervišem sto za večeras.
B Želim da + verbum i «jeg». Derefter det, du bestiller, og «til i aften».
E Sto er en ting i hankøn og ændrer sig ikke i akkusativ.
T Za koliko osoba? | Til hvor mange personer?
C Sig, at det er til fire personer.
R Za četiri [osobe]. | Til fire personer.
A Za četvoro. ; Za četiri osobe, molim. ; Četiri osobe. ; Nas je četvoro.
B Za + tallet + person. Efter fire får hunkøn -e.
E Osoba er hunkøn, og efter 2, 3 og 4 er endelsen -e.
T #4 Dobro. Da li dolazite sa decom? | Godt. Kommer I med børn?
C Sig ja, med et barn på otte år.
R Da, sa jednim [detetom]. | Ja, med et barn.
A Da, jedno dete. ; Da, imamo jedno dete.
B Efter sa står instrumentalis: jednim og -om.
E Dete bliver til detetom efter sa.
T Razumem. U koliko sati dolazite? | Jeg forstår. Hvad tid kommer I?
C Sig klokken halv otte.
R U [pola] osam. | Klokken halv otte.
A Pola osam. ; U pola osam, molim. ; U pola osam, ako može. ; U devetnaest i trideset.
B «Klokken» er u. Halv siges som på dansk, med den næste time.
E Pola osam er 7.30, ligesom «halv otte».
T #5 Žao mi je, tada je sve zauzeto. | Jeg er ked af det, på det tidspunkt er alt optaget.
C Spørg, om det kan blive klokken otte.
R Da li [može] u osam? | Går det klokken otte?
A Može li u osam? ; A u osam?
B «Kan det» er da li može. Klokkeslættet med u.
E Može er «det kan lade sig gøre».
T #6 Može! Unutra ili u bašti? | Ja! Inde eller i haven?
C Sig i haven, hvis det ikke er koldt.
R U bašti, ako nije [hladno]. | I haven, hvis det ikke er koldt.
A U bašti, molim. ; Napolju, ako nije hladno.
B «Hvis» er ako. «Det er ikke» er nije.
E Hladno er «koldt» om vejret.
T #7 Nije, imamo grejalice. | Nej, vi har varmelamper.
C Spørg, om bordet er ved floden.
R Da li je sto pored [reke]? | Er bordet ved floden?
A Je li sto pored reke? ; Da li je to pored reke?
B «Ved siden af» er pored med genitiv.
E Reka bliver til reke efter pored.
T #8 Jeste! To je poslednji slobodan sto. | Ja! Det er det sidste ledige bord.
C Sig, at du er heldig, og spørg, om de har fisk.
R Super! Da li imate [ribu]? | Super! Har I fisk?
A Odlično! Imate li ribu? ; Imam sreće! Imate li ribu?
B «Har I» og så fisken i akkusativ.
E Riba bliver til ribu.
T #9 Naravno, riba je naš specijalitet! | Selvfølgelig, fisk er vores specialitet!
C Sig dejligt, for din mor elsker fisk.
R Divno, moja mama [voli] ribu! | Skønt, min mor elsker fisk!
A Odlično! Mama voli ribu. ; Super! Moja majka voli ribu!
B «Min mor» og så verbet om én person.
E Voli er «elsker, kan lide» om én person.
T Lepo! Kako se prezivate? | Dejligt! Hvad hedder De til efternavn?
C Sig, at dit efternavn er Jensen.
R [Prezivam] se Jensen. | Jeg hedder Jensen til efternavn.
A Jensen. ; Moje prezime je Jensen. ; Na ime Jensen. ; Ja se prezivam Jensen.
B «At hedde til efternavn» er sit eget verbum med se. Se står på anden plads.
E Prezivati se: prezivam se. Efternavnet selv er prezime.
T #10 Jensen. A Vaš broj telefona? | Jensen. Og Deres telefonnummer?
C Spørg, om det er i orden med et dansk nummer.
R Imam danski [broj]. Može? | Jeg har et dansk nummer. Går det?
A Da li može danski broj? ; Moj broj je danski.
B «Jeg har» og nummeret. Så et kort spørgsmål på ét ord.
E Broj er hankøn: danski broj.
T #11 Nema problema. Recite! | Det er ikke noget problem. Sig frem!
C Giv ham et nummer, og sig tak for hjælpen.
R Dvadeset tri, [četrdeset] pet. Hvala! | Treogtyve, femogfyrre. Tak!
A Dva, tri, četiri, pet. Hvala!
B Sig tallene to og to. Tieren kommer altid først.
E 45 er četrdeset pet.
Z Hvala! Četiri osobe, u osam, na ime Jensen. Vidimo se! | Tak! Fire personer, klokken otte, i navnet Jensen. Vi ses!
! Mange spiser sent i Serbien, så klokken halv otte er tidligt i en restaurant.

# a1-meso | Šta preporučujete? | Hvad anbefaler De? | Konobarica | pljeskavica | Du sidder i en kafana og kan ikke bestemme dig. I siger Vi (De).
T #4 Dobro veče! Za koliko osoba? | Godaften! Til hvor mange personer?
C Sig til to. En ven kommer senere.
R Za dvoje. Prijatelj dolazi [kasnije]. | Til to. En ven kommer senere.
A Za dve osobe. Prijatelj dolazi kasnije.
B Om to personer siger man dvoje. Så «en ven kommer senere».
E Kasnije er «senere».
T #5 Može ovaj sto, pored muzike? | Er det her bord i orden, ved musikken?
C Spørg, om der er et mere roligt bord.
R Imate li [mirniji] sto? | Har De et mere roligt bord?
A Ima li mirniji sto? ; Može li neki mirniji sto?
B «Har De» er imate li. «Mere rolig» ender på -iji.
E Miran er «rolig», mirniji er «mere rolig».
T #6 Naravno, tamo u uglu. Evo jelovnik. | Selvfølgelig, derovre i hjørnet. Her er menukortet.
C Spørg, om de også har det på engelsk.
R Da li imate i [engleski]? | Har De også et engelsk?
A Imate li jelovnik na engleskom? ; A na engleskom?
B Bare «også et engelsk» er nok, for man ved, det er menukortet.
E Engleski er hankøn som jelovnik.
T #7 Nemamo, ali ja rado objašnjavam! | Nej, men jeg forklarer gerne!
C Sig tak, og at du vil lære serbisk.
R Hvala! Ja [želim] da učim srpski. | Tak! Jeg vil gerne lære serbisk.
A Super! Učim srpski! ; Hvala! Hoću da učim srpski.
B «Jeg ønsker» + da + «jeg lærer».
E Želim er «jeg ønsker».
T Odlično! Jeste li spremni da naručite? | Fint! Er De klar til at bestille?
C Spørg, hvad hun anbefaler.
R Šta [preporučujete]? | Hvad anbefaler De?
A Šta Vi preporučujete? ; Ne znam. Šta preporučujete? ; Šta je dobro danas? ; Šta mi preporučujete?
B Ét verbum i De-form efter šta. Verber på -ivati får -uje-.
E Preporučivati er «at anbefale»: preporučujem, preporučujete.
T Ćevapi su odlični. Da li jedete meso? | Ćevapi er fremragende. Spiser De kød?
C Sig ja, men ikke svinekød.
R Da, ali ne jedem [svinjetinu]. | Ja, men jeg spiser ikke svinekød.
A Jedem, ali ne svinjetinu. ; Da, ali ne svinjetinu. ; Jedem meso, ali ne jedem svinjetinu.
B Svinekødet er det, du ikke spiser: akkusativ, også efter ne.
E Svinjetina er hunkøn på -a: svinjetinu. Kødord ender på -etina: piletina er kylling.
T Onda piletina sa povrćem. | Så kylling med grøntsager.
C Sig, at det er fint, og bed om en salat til.
R Može. I jednu [salatu], molim. | Ja, gerne. Og en salat, tak.
A U redu. I jednu salatu, molim. ; Može, i jednu salatu. ; Odlično. I salatu, molim. ; Može, i salatu, molim Vas.
B «Og» + det, du beder om, i akkusativ: både «en» og «salat» får -u.
E Salata er hunkøn og er det, du bestiller: salatu.
T #8 Koju? Šopsku ili srpsku? | Hvilken? Šopska eller srpska?
C Spørg, hvad forskellen er.
R Koja je [razlika]? | Hvad er forskellen?
A A koja je razlika? ; Šta je razlika?
B «Hvilken er forskellen»: koja, fordi ordet er hunkøn.
E Razlika er «forskel».
T #9 Šopska ima sir, a srpska nema. | Šopska har ost, og det har srpska ikke.
C Sig så med ost.
R Onda sa [sirom], molim. | Så med ost, tak.
A Onda šopsku. ; Šopsku, molim.
B «Så» er onda. Sa har instrumentalis.
E Sir bliver til sirom efter sa.
T A za piće? | Og at drikke?
C Bed om en mineralvand og et glas rødvin.
R Kiselu vodu i [čašu] crnog vina. | En danskvand og et glas rødvin.
A Kiselu vodu i čašu crnog vina, molim. ; Jednu kiselu vodu i čašu crnog vina. ; Mineralnu vodu i čašu crnog vina. ; Kisela voda i čaša crnog vina, molim.
B Begge ting er det, du beder om: -u. Det, der er i glasset, står i genitiv: crnog vina.
E Čaša er «glas»: čašu. Efter den står indholdet i genitiv.
T #10 Odmah. A desert? Imamo baklavu. | Med det samme. Og dessert? Vi har baklava.
C Sig måske senere.
R Možda [kasnije]. | Måske senere.
A Kasnije, hvala. ; Možda posle.
B To ord: «måske» og «senere».
E Možda er «måske», kasnije er «senere».
T #11 Evo i Vašeg prijatelja! Zar ne? | Der er også Deres ven! Ikke?
C Sig ja, og at han altid kommer for sent!
R Da! On uvek [kasni]! | Ja! Han kommer altid for sent!
A Jeste! Uvek kasni! ; Da, to je on!
B «Ja, han altid» og så verbet.
E Kasni er «kommer for sent, er forsinket».
Z Ha! Odmah donosim piće za dvoje. | Ha! Jeg kommer med drikkevarer til to med det samme.
! På serbisk er rødvin «sort»: crno vino.

# a1-recept | Kako se pravi? | Hvordan laver man det? | Baka Mira | tri-sesira | Du hjælper Markos bedstemor i køkkenet. Hun siger du, og du siger Vi (De) til hende.
T Danas pravimo šopsku salatu. | I dag laver vi šopska-salat.
C Spørg, hvad I har brug for.
R Šta nam [treba]? | Hvad har vi brug for?
A Šta treba? ; A šta nam treba? ; Šta nam treba za salatu?
B Serbisk siger «hvad er nødvendigt for os?». Nam er «for os» og står på anden plads.
E Trebati bruges mest i formen treba: «der er brug for».
T Paradajz, krastavac, luk i sir. | Tomater, agurk, løg og ost.
C Spørg, hvor kniven er.
R Gde je [nož]? | Hvor er kniven?
A A gde je nož? ; Dobro. Gde je nož? ; U redu. Gde je nož?
B Det enkle spørgsmål: gde je + tingen.
E Nož er «kniv» og hankøn.
T Na stolu, pored hleba. Ti sečeš paradajz. | På bordet ved siden af brødet. Du skærer tomaterne.
C Spørg, om du også skal skære løget.
R Da li [sečem] i luk? | Skal jeg også skære løget?
A Da li da sečem i luk? ; A luk? ; Sečem li i luk? ; Da li treba da sečem i luk?
B I betyder både «og» og «også». Her står det foran løget: «også løget».
E Seći er «at skære»: sečem, sečeš. K-lyden er blevet til č.
T Naravno! Ali pazi na oči! | Selvfølgelig! Men pas på øjnene!
C Sig, at det lugter dejligt.
R Baš lepo [miriše]! | Det dufter dejligt!
A Lepo miriše! ; Mnogo lepo miriše! ; Super miriše! ; Miriše baš lepo!
B «Det dufter» er ét ord, miriše. «Dejligt» står foran.
E Mirisati er «at dufte»: miriše, med š, ligesom pisati, piše.
T #4 Vidi, ti plačeš! | Se, du græder!
C Sig ja, løget er stærkt.
R Da, luk je [jak]! | Ja, løget er stærkt!
A Luk je jak! ; Da, luk je ljut!
B Løg er hankøn på serbisk, så «stærk» er kort.
E Jak er «stærk». Ljut er «stærk» om krydret mad.
T #5 Evo maramica. A sada krastavac. | Her er et lommetørklæde. Og nu agurken.
C Spørg, om det er godt sådan her.
R Da li je [ovako] dobro? | Er det godt sådan her?
A Ovako? ; Je li ovako dobro?
B «Er det» + «sådan her» + «godt».
E Ovako er «sådan her».
T #6 Malo manje. Tako! Imaš talenta! | Lidt mindre. Sådan! Du har talent!
C Sig tak, og spørg, om hun har salt.
R Hvala! Gde je [so]? | Tak! Hvor er saltet?
A Hvala! A gde je so? ; Hvala! Imate li so?
B «Hvor er» og så et meget kort ord.
E So er «salt» og er hunkøn på serbisk.
T #7 Tu, u crvenoj kutiji. I malo ulja. | Her, i den røde dåse. Og lidt olie.
C Spørg, om hun også kommer eddike i.
R A da li ide i [sirće]? | Og skal der også eddike i?
A A sirće? ; Da li treba i sirće?
B «Går der også» er da li ide i. Så ordet.
E Sirće er «eddike», intetkøn.
T #8 Ne u moju salatu! Nikad! | Ikke i min salat! Aldrig!
C Sig okay, du forstår.
R Dobro, [razumem]! | Okay, jeg forstår!
A U redu, razumem! ; Razumem, baka!
B «Okay» og så ét verbum i jeg-form.
E Razumem er «jeg forstår».
T #9 Na kraju sir. Mnogo sira, kao sneg! | Til sidst ost. Meget ost, som sne!
C Sig, at det ser smukt ud.
R Salata lepo [izgleda]! | Salaten ser dejlig ud!
A Lepo izgleda! ; Baš lepo izgleda!
B «Salaten», så «smukt» og verbet «ser ud».
E Izgleda er «ser ud» om én ting.
T #10 Hvala! Gde je Marko? | Tak! Hvor er Marko?
C Sig, at han sover i stuen.
R [Spava] u dnevnoj sobi. | Han sover i stuen.
A On spava u dnevnoj sobi. ; Marko spava!
B Verbet først, så «i stuen» i lokativ.
E Spava er «han sover». Dnevna soba er stuen.
T #11 Uvek spava kad mi radimo! | Han sover altid, når vi arbejder!
C Spørg, om du skal vække ham.
R Da li da ga [probudim]? | Skal jeg vække ham?
A Da ga probudim?
B «Skal jeg» er da li da. «Ham» er ga og står foran verbet.
E Probudim er «jeg vækker».
Z Da! Kaži mu da je ručak gotov. Jedemo! | Ja! Sig til ham, at frokosten er klar. Vi spiser!
! Revet hvid ost på toppen hører med til en šopska salata.

# a1-kafa-poziv | Poziv na kafu | En invitation til kaffe | Jelena | sok | Din veninde Jelena skriver til dig. I skriver sammen og aftaler at ses.
T Imaš li vremena za kafu u sredu? | Har du tid til en kaffe på onsdag?
C Sig, at du desværre ikke kan på onsdag.
R Nažalost, ne [mogu] u sredu. | Desværre kan jeg ikke på onsdag.
A U sredu ne mogu, nažalost. ; Nažalost, u sredu ne mogu. ; Ne mogu u sredu. ; U sredu nemam vremena.
B Nažalost (desværre) først, så «kan ikke». Dagen står efter u.
E Ne mogu er «jeg kan ikke». Moći er uregelmæssigt: mogu, možeš.
T #4 Šteta! Šta radiš u sredu? | Ærgerligt! Hvad laver du på onsdag?
C Sig, at du har serbiskkursus.
R Imam [kurs] srpskog. | Jeg har serbiskkursus.
A Imam čas srpskog. ; Idem na kurs srpskog.
B «Jeg har» + kurset + «af serbisk» på -og.
E Kurs er hankøn, så akkusativ ser ud som grundformen.
T #5 Bravo! Ja sada učim španski. | Bravo! Jeg lærer spansk nu.
C Spørg hvorfor spansk.
R [Zašto] španski? | Hvorfor spansk?
A Španski? Zašto? ; A zašto španski?
B Spørgeordet og så sproget.
E Zašto er «hvorfor».
T #6 Zato što moj dečko živi u Madridu! | Fordi min kæreste bor i Madrid!
C Sig, at nu forstår du.
R Aha, sada [razumem]! | Nå, nu forstår jeg!
A Sada razumem! ; Aha! Razumem!
B «Nå», «nu» og verbet i jeg-form.
E Razumem er «jeg forstår».
T A u četvrtak? | Hvad så med torsdag?
C Sig, at torsdag er fint, og spørg hvornår.
R Četvrtak je super. U [koliko] sati? | Torsdag er super. Hvad tid?
A U četvrtak mogu. U koliko sati? ; U četvrtak može. U koliko? ; Može! U koliko sati? ; Može u četvrtak. Kada?
B «Hvad tid» er u koliko sati, ordret «klokken hvor mange timer».
E Efter koliko står genitiv flertal: koliko sati.
T U pet, posle posla? | Klokken fem, efter arbejde?
C Foreslå klokken seks, fordi du arbejder til fem.
R Može u šest? Radim [do] pet. | Kan det blive klokken seks? Jeg arbejder til fem.
A Da li može u šest? Radim do pet. ; Može li u šest? Radim do pet. ; U šest? Radim do pet. ; Može u šest, jer radim do pet?
B Može er også «kan det lade sig gøre?». «Til» om tid er do.
E Do er «til, indtil»: do pet.
T Dogovoreno! Gde? | Aftalt! Hvor?
C Foreslå caféen ved siden af biblioteket.
R U kafiću pored [biblioteke]. | På caféen ved siden af biblioteket.
A Kafić pored biblioteke? ; U kafiću pored biblioteke, može? ; Može u kafiću pored biblioteke?
B U + sted i lokativ. Pored (ved siden af) kræver genitiv.
E Efter pored står genitiv: biblioteka bliver til biblioteke.
T #7 Tamo je uvek gužva! | Der er altid fyldt!
C Sig, at du så reserverer et bord.
R Onda ja [rezervišem] sto. | Så reserverer jeg et bord.
A Onda rezervišem sto. ; Ja rezervišem!
B Onda, «jeg» og verbet. Bordet til sidst.
E Rezervišem er «jeg reserverer».
T #8 Odlično! Da zovem i Nikolu? | Fint! Skal jeg også ringe til Nikola?
C Sig selvfølgelig, og spørg, hvordan han har det.
R Naravno! [Kako] je on? | Selvfølgelig! Hvordan har han det?
A Da, naravno! Kako je Nikola? ; Zovi ga! Kako je?
B «Selvfølgelig», så «hvordan er han».
E Kako je on? betyder «hvordan har han det?».
T #9 Super, ima novi posao! | Super, han har fået nyt job!
C Sig dejligt, og så er det et bord til tre.
R Lepo! Onda sto za [troje]. | Dejligt! Så er det et bord til tre.
A Super! Onda nas je troje. ; Lepo! Onda sto za tri osobe.
B «Så bord til» og tallet om tre personer.
E Troje er «tre (personer)».
T #10 Tako je! A ako kasnim? | Præcis! Og hvis jeg kommer for sent?
C Sig, at det ikke gør noget, du venter.
R Nema veze, ja [čekam]. | Det gør ikke noget, jeg venter.
A Nije problem, čekam te. ; Nema problema, čekam!
B «Det gør ikke noget» er nema veze. Så «jeg venter».
E Čekam er «jeg venter».
T #11 Ti si zlato! Čujemo se! | Du er guld værd! Vi tales ved!
C Sig, at I ses på torsdag.
R [Vidimo] se u četvrtak! | Vi ses på torsdag!
A Vidimo se! ; Važi, vidimo se u četvrtak!
B Verbet for «vi ser», så se og dagen med u.
E Vidimo se er «vi ses».
Z Jedva čekam! | Jeg glæder mig!
! Dogovoreno! er en kort måde at sige «det er en aftale» på.
`),
  ...parseTalks('A1', 'Rejse og transport', `
# a1-karta | Karta za Niš | Billet til Niš | Službenica | kiosk | Du køber billet på busstationen. I siger Vi (De).
T Izvolite? | Kan jeg hjælpe?
C Bed om en billet til Niš.
R Jednu [kartu] za Niš, molim. | En billet til Niš, tak.
A Dobar dan! Jednu kartu za Niš, molim. ; Jednu kartu za Niš. ; Molim Vas, jednu kartu za Niš. ; Želim jednu kartu za Niš.
B Billetten er det, du beder om: -u i både «en» og «billet». «Til» en by er her za.
E Karta er hunkøn på -a: kartu. Om billetter siger man za + byen.
T #4 Za danas ili za sutra? | Til i dag eller til i morgen?
C Sig til i morgen.
R Za [sutra]. | Til i morgen.
A Za sutra, molim. ; Za sutra ujutru.
B «Til» er za. Ordet for i morgen bøjes ikke.
E Sutra er «i morgen».
T U jednom pravcu ili povratnu? | Enkelt eller retur?
C Sig, at du vil have retur.
R [Povratnu], molim. | Retur, tak.
A Povratnu. ; Povratnu kartu, molim. ; Hoću povratnu kartu. ; Povratnu, molim Vas.
B Ordet «billet» kan udelades. Tillægsordet beholder endelsen -u.
E Povratna karta er en returbillet. Den er stadig det, du beder om: povratnu.
T #5 Kad se vraćate? | Hvornår kommer De tilbage?
C Sig søndag aften.
R U [nedelju] uveče. | Søndag aften.
A U nedelju. ; Vraćam se u nedelju uveče.
B «På søndag» er u med akkusativ. Så «om aftenen».
E Nedelja bliver til nedelju efter u.
T #6 Nedeljom je gužva. Može u šest? | Der er trængsel om søndagen. Går det klokken seks?
C Sig, at seks er fint.
R [Može], šest je dobro. | Ja, seks er fint.
A U šest je dobro. ; Da, šest je u redu.
B «Ja, det går» er ét ord. Så tallet, je og «godt».
E Može er «det går, ja».
T #7 Sedište pored prozora? | En plads ved vinduet?
C Sig ja, gerne ved vinduet.
R Da, pored [prozora], molim. | Ja, ved vinduet, tak.
A Da, molim. ; Može, pored prozora.
B «Ved siden af» er pored med genitiv på -a.
E Prozor bliver til prozora efter pored.
T #8 Dobro. Plaćate gotovinom ili karticom? | Godt. Betaler De kontant eller med kort?
C Sig med kort.
R [Karticom], molim. | Med kort, tak.
A Plaćam karticom. ; Karticom.
B «Med kort» er ét ord i instrumentalis: -om.
E Kartica bliver til karticom.
T Hvala. Autobus ide u deset i petnaest. | Tak. Bussen kører klokken kvart over ti.
C Spørg, hvor længe rejsen varer.
R Koliko dugo [traje] put? | Hvor længe varer turen?
A Koliko traje put? ; A koliko traje put? ; Koliko traje putovanje? ; Koliko dugo putujemo?
B Koliko (dugo) er «hvor længe», så verbet og til sidst turen.
E Trajati er «at vare»: traje.
T Oko tri sata. | Cirka tre timer.
C Spørg, hvilken perron bussen kører fra.
R Sa kog [perona] ide? | Fra hvilken perron kører den?
A Sa kog perona ide autobus? ; A sa kog perona ide? ; Koji je peron? ; Koji peron?
B «Fra» om en perron er sa + genitiv.
E Peron er hankøn, og i genitiv får det -a.
T #9 Sa perona broj šest. Imate li veliki prtljag? | Fra perron nummer seks. Har De meget bagage?
C Sig, at du kun har en kuffert.
R Imam samo jedan [kofer]. | Jeg har kun en kuffert.
A Samo jedan kofer. ; Jedan kofer.
B «Jeg har kun» er imam samo. Kufferten er hankøn.
E Kofer er «kuffert».
T #10 Kofer ide dole, pored ostalih stvari. | Kufferten skal ned, sammen med de andre ting.
C Spørg, om bussen holder pause.
R Da li autobus pravi [pauzu]? | Holder bussen pause?
A Ima li pauzu? ; Da li ima pauza?
B «Gør bussen en pause»: verbet praviti og akkusativ på -u.
E Pauza bliver til pauzu.
T #11 Da, jednu, petnaest minuta. | Ja, én, femten minutter.
C Sig fint, og spørg, hvor du kan købe vand.
R Odlično. Gde mogu da [kupim] vodu? | Fint. Hvor kan jeg købe vand?
A Super. Gde mogu da kupim vodu? ; Hvala. Gde ima vode?
B «Hvor kan jeg» + da + «køber». Vand i akkusativ.
E Kupim er «jeg køber», af kupiti.
Z Na kiosku, tu iza. Srećan put! | I kiosken, her bagved. God tur!
! Srećan put er «god rejse», ordret «lykkelig vej».

# a1-taksi | Taksi | Taxa | Taksista | autoput | Du skal til lufthavnen med taxa. I siger Vi (De).
T Dobro veče, kuda idemo? | Godaften, hvor skal vi hen?
C Sig, at I skal til lufthavnen.
R Na [aerodrom], molim. | Til lufthavnen, tak.
A Dobro veče! Na aerodrom, molim. ; Idemo na aerodrom. ; Do aerodroma, molim. ; Na aerodrom, molim Vas.
B «Til lufthavnen» er na + akkusativ. Ordet er en ting i hankøn og ændrer sig ikke.
E Aerodrom tager na, og I er på vej derhen: akkusativ.
T #4 Imate li kofere? | Har De kufferter?
C Sig ja, to. Den ene er tung.
R Da, dva. Jedan je [težak]. | Ja, to. Den ene er tung.
A Da, imam dva kofera. ; Dva. Jedan je veoma težak.
B Tallet og så «den ene er tung», alt i hankøn.
E Težak er «tung» og «svær».
T #5 Uf, stvarno! Šta je unutra? | Puh, ja! Hvad er der i den?
C Sig, at det er serbiske bøger.
R Srpske [knjige]! | Serbiske bøger!
A Knjige! ; To su srpske knjige.
B Begge ord ender på -e: hunkøn flertal.
E Knjige er flertal af knjiga.
T Svaka čast! U koliko sati je Vaš let? | Respekt! Hvornår går Deres fly?
C Sig, at flyet går klokken ni.
R [Let] je u devet. | Flyet går klokken ni.
A U devet. ; U devet sati. ; Moj let je u devet. ; Avion ide u devet.
B Let er flyveturen. «Går» siger man bare med je (er).
E Let er «flyvning», af verbet for at flyve. Maskinen hedder avion.
T Nema problema, imamo vremena. | Det er ikke noget problem, vi har god tid.
C Spørg, hvad det cirka koster.
R Koliko to [otprilike] košta? | Hvad koster det cirka?
A Koliko otprilike košta? ; Koliko košta otprilike? ; A koliko to otprilike košta? ; Koliko to košta?
B «Cirka» er ét ord og står tit før verbet.
E Otprilike er «cirka, omtrent».
T Oko tri hiljade dinara. | Cirka tre tusind dinarer.
C Spørg, om du kan betale med kort.
R Mogu li da platim [karticom]? | Kan jeg betale med kort?
A Da li mogu da platim karticom? ; A mogu li da platim karticom? ; Može kartica? ; Da li može karticom?
B Mogu li da + verbum i «jeg». «Med kort» er ét ord med endelsen -om.
E «Med» et redskab er instrumentalis uden præposition: kartica bliver til karticom.
T #6 Naravno. Vežite se, molim. Kuda letite? | Selvfølgelig. Spænd Dem fast, tak. Hvor flyver De hen?
C Sig hjem, til Danmark.
R [Kući], u Dansku. | Hjem, til Danmark.
A U Dansku, kući. ; Letim kući, u Dansku.
B «Hjem» er ét ord uden præposition. Så u med akkusativ.
E Kući er «hjem». Kod kuće er «hjemme».
T #7 Kako Vam se sviđa Beograd? | Hvad synes De om Beograd?
C Sig, at byen er super, men ikke trafikken.
R Grad je super, ali [saobraćaj] nije! | Byen er super, men det er trafikken ikke!
A Super je, ali je gužva! ; Beograd je super, ali saobraćaj nije!
B «Byen er super», så ali, det nye ord og nije.
E Saobraćaj er «trafik».
T #8 Ha! To znam, vozim dvadeset godina! | Ha! Det ved jeg, jeg har kørt i tyve år!
C Spørg, om han kan lide sit job.
R Da li [volite] svoj posao? | Kan De lide Deres job?
A Volite li svoj posao? ; A da li volite posao?
B Høfligt spørgsmål: verbet om Vi. «Deres eget» er svoj.
E Volite er «De kan lide».
T #9 Volim! Svaki dan čujem nove priče. | Ja! Jeg hører nye historier hver dag.
C Spørg, hvilken der er den bedste.
R Koja je [najbolja]? | Hvilken er den bedste?
A A koja je najbolja priča? ; Ispričajte mi jednu!
B «Hvilken er» i hunkøn: koja je. Den bedste begynder med naj-.
E Najbolja er «den bedste» om en historie (priča).
T #10 Jedan čovek ide na odmor, a žena čeka kod kuće! | En mand tager på ferie, og konen venter derhjemme!
C Spørg, om han har glemt hende.
R [Zaboravio] je ženu?! | Har han glemt sin kone?!
A Ne! Zaboravio je ženu? ; Stvarno? Bez žene?
B Datid om en mand: verbet på -o og je. Konen i akkusativ.
E Zaboravio je er «han har glemt».
T #11 Da! Vraćamo se sto na sat! | Ja! Vi kører tilbage med hundrede i timen!
C Sig, at det er sjovt, men ikke for hende.
R To je smešno, ali ne za [nju]! | Det er sjovt, men ikke for hende!
A Smešno! Ali ne za ženu!
B «Det er sjovt», så «men ikke for» og «hende» efter za.
E Nju er «hende» efter præposition: za nju.
Z Tačno! Evo, stigli smo. Srećan put! | Præcis! Så er vi fremme. God tur!
! Aftal prisen, eller se efter taxameteret, før I kører. I byen er det nemmest at ringe efter en taxa.

# a1-voz | Kasni voz | Det forsinkede tog | Putnik | pruga | Du venter på et tog, der ikke kommer. En mand på perronen taler til dig. I siger Vi (De).
T Izvinite, da li čekate voz za Novi Sad? | Undskyld, venter De på toget til Novi Sad?
C Sig ja, men toget er forsinket.
R Da, ali voz [kasni]. | Ja, men toget er forsinket.
A Da, ali kasni. ; Čekam, ali voz kasni. ; Da, voz kasni.
B «Er forsinket» er ét verbum: kasniti.
E Kasniti: kasnim, kasni. Det bruges både om tog og mennesker.
T Koliko kasni? | Hvor meget?
C Sig tyve minutter.
R Dvadeset [minuta]. | Tyve minutter.
A Kasni dvadeset minuta. ; Oko dvadeset minuta. ; Voz kasni dvadeset minuta.
B Tallet og så minutterne i genitiv flertal.
E Fra 5 og op står genitiv flertal: minuta.
T Joj! A ja imam sastanak. Kuda Vi putujete? | Åh nej! Og jeg har et møde. Hvor skal De hen?
C Sig, at du skal besøge en veninde.
R Idem kod [prijateljice|drugarice]. | Jeg skal hen til en veninde.
A Idem kod drugarice. ; Putujem kod prijateljice. ; Idem kod jedne prijateljice. ; Idem u posetu prijateljici.
B «Hen til en person» er kod + genitiv, også når man er på vej.
E Prijateljica er hunkøn på -a, og i genitiv får den -e.
T #4 Lepo! Da li ona tamo studira? | Dejligt! Studerer hun der?
C Sig ja, hun studerer medicin.
R Da, studira [medicinu]. | Ja, hun læser medicin.
A Jeste, medicinu. ; Ona studira medicinu.
B Verbet om én person og så faget i akkusativ.
E Medicina bliver til medicinu.
T #5 Odlično! Moj sin hoće da bude veterinar. | Fint! Min søn vil være dyrlæge.
C Spørg, hvor gammel han er.
R Koliko on [ima] godina? | Hvor gammel er han?
A Koliko ima godina? ; A koliko ima godina?
B «Hvor mange år har han»: verbet «har» om én person.
E Ima er «han har».
T #6 Tek sedam! Ali leči sve naše mačke. | Kun syv! Men han behandler alle vores katte.
C Spørg, hvor mange katte de har.
R Koliko [mačaka] imate? | Hvor mange katte har I?
A A koliko imate mačaka? ; Koliko ih imate?
B Efter koliko står ordet i genitiv flertal, med et ekstra a.
E Mačka bliver til mačaka: «(af) katte».
T #7 Četiri! A pas se krije. | Fire! Og hunden gemmer sig.
C Sig stakkels hund.
R [Jadan] pas! | Stakkels hund!
A Jadni pas! ; Siromah pas!
B Et tillægsord i hankøn og så dyret.
E Jadan er «stakkels».
T #8 Ha! Hoćete li jednu krofnu? | Ha! Vil De have en berliner?
C Sig mange tak, du elsker berlinere.
R Hvala puno! Obožavam [krofne]! | Mange tak! Jeg elsker berlinere!
A Hvala! Volim krofne! ; Rado, hvala!
B «Mange tak», så «jeg elsker» og flertal på -e.
E Krofne er flertal af krofna.
T #9 Izvolite. Slušajte, nešto kažu! | Værsgo. Hør, de siger noget!
C Spørg, hvad de siger.
R Ne razumem. Šta [kažu]? | Jeg forstår det ikke. Hvad siger de?
A Šta kažu? ; Izvinite, šta kažu?
B «Jeg forstår ikke», så «hvad» og verbet om «de».
E Kažu er «de siger».
T #10 Još pet minuta! Uvek isto! | Fem minutter mere! Altid det samme!
C Sig, at der så er tid til en krofne mere.
R Onda ima vremena za još [jednu]! | Så er der tid til en til!
A Onda još jednu krofnu! ; Dobro, još jedna krofna!
B «Så er der tid til» er onda ima vremena za. Så «en til».
E Jednu er akkusativ i hunkøn, for det er en krofna.
T #11 Ha, tako je! Kako se zovete? | Ha, præcis! Hvad hedder De?
C Sig dit navn, og spørg, hvad han hedder.
R Ja sam Kim. A kako se [Vi] zovete? | Jeg er Kim. Og hvad hedder De?
A Zovem se Kim. A Vi? ; Kim, drago mi je. A Vi?
B Dit navn, og så det samme spørgsmål tilbage med «De».
E Vi får tryk, når man spørger tilbage.
T Zoran, drago mi je! Evo, dolazi voz! | Zoran, det glæder mig! Se, nu kommer toget!
C Sig endelig, og ønsk ham god tur.
R Konačno! Srećan [put]! | Endelig! God tur!
A Napokon! Srećan put! ; Konačno! Srećno! ; Konačno! Srećan Vam put!
B Et udråb og det faste udtryk med «lykkelig vej».
E Put er «vej, rejse» og hankøn, derfor srećan.
Z Hvala, i Vama! | Tak, i lige måde!
! I Vama er «i lige måde». Til en ven siger man i tebi.

# a1-skretanje | Kako do muzeja? | Hvordan kommer man til museet? | Prolaznica | muzej | Du er gået forkert og spørger en kvinde på gaden. I siger Vi (De).
T Da li tražite nešto? | Leder De efter noget?
C Sig ja, og spørg, hvordan du kommer til museet.
R Da. Kako da dođem do [muzeja]? | Ja. Hvordan kommer jeg til museet?
A Da, kako da dođem do muzeja? ; Da, tražim muzej. ; Da. Gde je muzej? ; Da. Kako mogu da dođem do muzeja?
B «Hvordan kommer jeg til» er kako da dođem do + genitiv.
E Do kræver genitiv: muzej bliver til muzeja.
T #4 Koji muzej? Imamo ih mnogo! | Hvilket museum? Vi har mange!
C Sig, at du ikke kender navnet, men at der er gamle billeder.
R Ne znam ime, ali ima stare [slike]. | Jeg kender ikke navnet, men det har gamle billeder.
A Ne znam. Tamo su stare slike.
B «Jeg kender ikke navnet», så «men det har» og akkusativ flertal.
E Slike er flertal af slika, «billede, maleri».
T #5 Aha, galerija! Ali Vi idete u pogrešnom pravcu. | Nå, galleriet! Men De går i den forkerte retning.
C Sig, at du har et kort.
R Stvarno? Ali imam [mapu]! | Virkelig? Men jeg har et kort!
A Ali ja imam mapu! ; Stvarno? Evo, ovo je mapa.
B «Virkelig?» er ét ord. Så «men jeg har» og akkusativ.
E Mapa bliver til mapu.
T #6 Okrenite je! Sever je gore. | Vend det! Nord er opad.
C Sig, at nu forstår du, og sig tak.
R Joj! Sada [vidim]! Hvala! | Åh! Nu kan jeg se det! Tak!
A Aha, sada vidim! ; Joj! Sada razumem, hvala!
B Et udbrud, «nu» og verbet i jeg-form.
E Vidim er «jeg ser».
T Nema na čemu! Idite pravo do semafora, pa levo. | Det var så lidt! Gå lige ud til trafiklyset og så til venstre.
C Gentag: lige ud og så til venstre.
R [Pravo], pa levo. Da li je daleko? | Lige ud og så til venstre. Er det langt?
A Pravo, pa onda levo. Je li daleko? ; Pravo i onda levo. Da li je daleko? ; Pravo, pa levo. Je li daleko? ; Pravo pa levo.
B Gentag retningerne, og bind dem sammen med pa (og så).
E Pravo er «lige ud». Det må ikke forveksles med desno, «til højre».
T Nije, pet minuta peške. Muzej je preko puta parka. | Nej, fem minutter til fods. Museet ligger over for parken.
C Spørg, om museet er åbent i dag.
R Da li je muzej danas [otvoren]? | Er museet åbent i dag?
A Da li je danas otvoren? ; Je li muzej danas otvoren? ; A da li je otvoren danas? ; Da li muzej radi danas?
B Da li begynder spørgsmålet, og je kommer lige efter.
E Muzej er hankøn, derfor otvoren uden endelse.
T Mislim da jeste. Ponedeljkom ne radi. | Det tror jeg. Om mandagen har det lukket.
C Sig mange tak for hjælpen.
R Hvala Vam na [pomoći]! | Tak for hjælpen!
A Hvala na pomoći! ; Mnogo Vam hvala! ; Hvala puno na pomoći! ; Hvala Vam mnogo! ; Hvala Vam puno na pomoći!
B «Tak for» er hvala na.
E Pomoć er hunkøn på konsonant, og efter na får det -i.
T #7 Molim! I ja idem do semafora. | Det var så lidt! Jeg skal også til trafiklyset.
C Spørg, om I skal følges.
R Idemo [zajedno]? | Skal vi følges?
A Super! Idemo zajedno! ; Hoćemo li zajedno?
B Verbet om «vi» og så «sammen».
E Zajedno er «sammen».
T #8 Hajdemo! Odakle ste? | Lad os gå! Hvor kommer De fra?
C Sig fra Danmark, og spørg, om hun bor her.
R Iz Danske. Da li Vi [živite] ovde? | Fra Danmark. Bor De her?
A Iz Danske sam. A Vi, živite li ovde?
B Iz har genitiv. Så et høfligt spørgsmål om at bo.
E Živite er «De bor».
T #9 Da, u ovoj ulici. Mirna je, zar ne? | Ja, i den her gade. Den er rolig, ikke?
C Sig ja, og at der er mange træer.
R Da, i ima mnogo [drveća]. | Ja, og der er mange træer.
A Da, lepa je! ; Jeste, i ima mnogo drveća.
B «Og der er mange» er i ima mnogo med genitiv.
E Drveće er «træer» samlet. Efter mnogo: drveća.
T #10 Evo semafora. Vidite onu belu zgradu? | Her er trafiklyset. Kan De se den hvide bygning dér?
C Sig ja, og spørg, om det er museet.
R Vidim. Da li je [to] muzej? | Ja. Er det museet?
A Da! Je li to muzej? ; Da, vidim. To je muzej?
B «Jeg ser» er ét ord. Så «er det» og ordet.
E To er «det», når man peger på noget.
Z Jeste! Uživajte! Prijatno! | Ja! God fornøjelse! Hav det godt!
! Ponedeljkom er «om mandagen». Mange museer i Serbien har lukket den dag.
`),
  ...parseTalks('A1', 'Hjemme og i boligen', `
# a1-stan | Stan za izdavanje | Lejlighed til leje | Gospodin Ilić | zgrada | Du ser på en lejlighed. Udlejeren siger Vi (De).
T Ovo je dnevna soba, a desno je kuhinja. | Det her er stuen, og til højre er køkkenet.
C Sig, at lejligheden er meget lys.
R Stan je veoma [svetao]. | Lejligheden er meget lys.
A Stan je baš svetao. ; Veoma je svetao. ; Stan je mnogo svetao. ; Stan je vrlo svetao.
B Stan er hankøn, så tillægsordet har ingen endelse.
E Svetao er «lys» i hankøn. I hunkøn bliver o'et til et l: svetla soba.
T #4 Da, i miran je. Dvorište je iza. | Ja, og den er rolig. Gården ligger bagved.
C Spørg, hvor mange værelser der er.
R Koliko [soba] ima? | Hvor mange værelser er der?
A Koliko ima soba? ; A koliko soba ima stan?
B «Hvor mange» og så genitiv flertal, hvor endelsen er -a.
E Soba har samme form i genitiv flertal: koliko soba.
T #5 Dve. Ovo je spavaća soba. Krevet je nov. | To. Det her er soveværelset. Sengen er ny.
C Spørg, om du kan åbne vinduet.
R Mogu li da [otvorim] prozor? | Må jeg åbne vinduet?
A Da li mogu da otvorim prozor?
B «Må jeg» er mogu li. Så da og verbet i jeg-form.
E Otvorim er «jeg åbner».
T #6 Naravno. Vidite, to je naša trešnja. | Selvfølgelig. Se, det er vores kirsebærtræ.
C Sig skønt, og spørg, hvor badeværelset er.
R Divno! A gde je [kupatilo]? | Skønt! Og hvor er badeværelset?
A Lepo! Gde je kupatilo? ; Divno! A kupatilo?
B Et udbrud på ét ord, så «og hvor er» og rummet.
E Kupatilo er «badeværelse», intetkøn.
T #7 Ovde. Mašina za veš je nova. | Her. Vaskemaskinen er ny.
C Spørg, om varmen virker godt om vinteren.
R Da li [grejanje] radi dobro? | Virker varmen godt?
A Da li je zimi toplo? ; Kakvo je grejanje?
B «Virker» er radi. «Godt» til sidst.
E Grejanje er «varme» i et hus.
T #8 Odlično radi, zimi je toplo. | Den virker fremragende, det er varmt om vinteren.
C Spørg, hvem der bor ovenpå.
R A ko živi [gore]? | Og hvem bor ovenpå?
A Ko stanuje gore? ; Ko živi gore?
B «Og hvem bor» og så et stedsord.
E Gore er «oppe, ovenpå», dole er «nede».
T #9 Jedna mirna gospođa. I njen papagaj! | En stille dame. Og hendes papegøje!
C Spørg, om papegøjen også er stille.
R Da li je i papagaj [miran]? | Er papegøjen også stille?
A A papagaj? ; Je li i papagaj miran?
B «Er også papegøjen» og tillægsordet i hankøn.
E Miran er «rolig, stille» i hankøn.
T Skoro uvek! Imate li još pitanja? | Næsten altid! Har De flere spørgsmål?
C Spørg, hvad huslejen er.
R Kolika je [kirija|stanarina]? | Hvor høj er huslejen?
A Koliko je kirija? ; Da. Kolika je kirija? ; Koliko košta stan? ; Koliko se plaća mesečno? ; Kolika je mesečna kirija?
B «Hvor stor» er kolika, fordi huslejen er hunkøn.
E Kirija er «husleje» i daglig tale. Stanarina betyder det samme.
T Četiristo evra mesečno. | Fire hundrede euro om måneden.
C Spørg, om der er en elevator.
R Da li zgrada ima [lift]? | Har bygningen elevator?
A Ima li lift? ; Da li ima lift? ; A da li zgrada ima lift? ; Postoji li lift? ; Da li postoji lift?
B Ima er både «har» og «der er».
E Lift er «elevator» og en ting i hankøn, så den ændrer sig ikke.
T Ima, ali ne radi uvek. | Ja, men den virker ikke altid.
C Sig, at du vil tænke over det.
R Želim da [razmislim] malo. | Jeg vil gerne tænke lidt over det.
A Moram malo da razmislim. ; Želim malo da razmislim. ; Moram da razmislim. ; Hoću da razmislim malo.
B To verber med da imellem, begge i «jeg».
E Razmisliti er «at tænke over noget»: razmislim efter želim da.
T #10 Naravno. Ali danas dolaze još dve osobe. | Selvfølgelig. Men der kommer to personer mere i dag.
C Spørg, om du kan ringe i aften.
R Mogu li da zovem [večeras]? | Kan jeg ringe i aften?
A Da li mogu da zovem večeras? ; Zovem Vas večeras, može?
B «Kan jeg» + da + «ringer». Så tiden på ét ord.
E Večeras er «i aften».
T #11 Može, do devet. Evo mog broja. | Ja, til klokken ni. Her er mit nummer.
C Sig tak, og at du virkelig godt kan lide lejligheden.
R Hvala! Stan mi se baš [sviđa]! | Tak! Jeg kan virkelig godt lide lejligheden!
A Hvala! Stan je super! ; Baš mi se sviđa, hvala!
B «Lejligheden behager mig virkelig»: mi se på plads nummer to.
E Sviđa mi se er «jeg kan lide» om noget, man har set.
Z Drago mi je! Čujemo se večeras. | Det glæder mig! Vi tales ved i aften.
! Huslejer i Serbien bliver tit nævnt i euro, selv om man betaler i dinarer i butikkerne.

# a1-voda | Nema vode! | Der er ikke noget vand! | Gospodin Petrović | novi-beograd | Der kommer ikke noget vand ud af hanen. Du banker på hos naboen. I siger Vi (De).
T Dobro veče! Šta se dešava? | Godaften! Hvad sker der?
C Undskyld, og sig, at der ikke er noget vand hos dig.
R Izvinite, kod mene nema [vode]. | Undskyld, der er ikke noget vand hos mig.
A Izvinite, nema vode kod mene. ; Dobro veče! Kod mene nema vode. ; Izvinite, u mom stanu nema vode. ; Nema vode u mom stanu.
B «Hos mig» er kod mene. Nema (der er ikke) kræver genitiv.
E Efter nema står genitiv: voda bliver til vode.
T Ni kod nas. Rade nešto u ulici. | Heller ikke hos os. De laver noget nede på gaden.
C Spørg, hvor længe der ikke er vand.
R [Dokad|Do kad|Do kada] nema vode? | Hvor længe er der ikke vand?
A Do kada nema vode? ; A do kad nema vode? ; Koliko dugo nema vode? ; Do kad?
B «Indtil hvornår» er do + kad.
E Dokad er «indtil hvornår». Man kan også skrive do kad i to ord.
T Do deset uveče, mislim. | Til klokken ti i aften, tror jeg.
C Spørg, om han har en flaske vand.
R Da li imate jednu [flašu] vode? | Har De en flaske vand?
A Imate li flašu vode? ; Da li imate flašu vode? ; A da li imate jednu flašu vode? ; Mogu li da dobijem flašu vode?
B Flasken er det, man har: -u. Indholdet står i genitiv: vode.
E Flaša er hunkøn: flašu. Det, der er i den, står i genitiv.
T Naravno, evo dve. | Selvfølgelig, her er to.
C Sig tak, og at han er meget venlig.
R Hvala! Veoma ste [ljubazni]. | Tak! De er meget venlig.
A Hvala Vam! Baš ste ljubazni. ; Hvala Vam, veoma ste ljubazni. ; Hvala! Vi ste veoma ljubazni. ; Mnogo Vam hvala!
B Med Vi står både verbet og tillægsordet i flertal, også til én person.
E Ljubazan bliver ljubazni med den høflige tiltale Vi.
T #4 Nema na čemu, komšije smo! Uđite malo! | Det var så lidt, vi er jo naboer! Kom lidt indenfor!
C Sig tak, men at du ikke vil forstyrre.
R Hvala, ali ne želim da [smetam]. | Tak, men jeg vil ikke forstyrre.
A Hvala, ne želim da smetam.
B «Jeg ønsker ikke» + da + verbet i jeg-form.
E Smetam er «jeg forstyrrer».
T #5 Ne smetate! Kafa je baš gotova. | De forstyrrer ikke! Kaffen er lige blevet færdig.
C Bliv overrasket: kaffe uden vand?
R Kafa? [Bez] vode? | Kaffe? Uden vand?
A Kako kafa bez vode? ; Ali nema vode!
B «Uden» har genitiv: -e.
E Bez er «uden»: bez vode.
T #6 Ha! Mi uvek imamo vodu u flašama. | Ha! Vi har altid vand på flasker.
C Sig, at de er kloge.
R Vi ste [pametni]! | I er kloge!
A Baš ste pametni! ; Pametno!
B «I er» er vi ste. Tillægsordet ender på -i i flertal.
E Pametni er «kloge».
T #7 Ne, samo stari! Ovo je svako leto. | Nej, bare gamle! Det er sådan hver sommer.
C Spørg hvorfor.
R [Zašto] baš leti? | Hvorfor lige om sommeren?
A Zašto? ; A zašto leti?
B Spørgeordet, så «lige, netop» og «om sommeren».
E Leti er «om sommeren», zimi er «om vinteren».
T #8 Zgrada je stara, a cevi još starije! | Bygningen er gammel, og rørene er endnu ældre!
C Spørg, hvor længe han har boet her.
R Koliko dugo [živite] ovde? | Hvor længe har De boet her?
A Od kada živite ovde? ; Koliko dugo stanujete ovde?
B Serbisk bruger nutid, for han bor her stadig.
E Živite er «De bor».
T #9 Četrdeset godina. Znam sve komšije. | Fyrre år. Jeg kender alle naboerne.
C Spørg, om naboerne er søde.
R Kakve su [komšije]? | Hvordan er naboerne?
A A kakve su komšije? ; Da li su komšije dobre?
B «Hvordan er» i flertal: kakve su. Ordet bøjes som hunkøn.
E Komšije er flertal af komšija.
T #10 Dobre, ali radoznale! O, čujete li? | Gode, men nysgerrige! Åh, kan De høre det?
C Sig ja, vandet løber!
R Da, [voda] teče! | Ja, vandet løber!
A Da! Ima vode! ; Čujem! To je voda!
B Det, der løber, og så verbet på -e.
E Teče er «løber, flyder».
T #11 Vidite? Nije ni deset! | Ser De? Klokken er ikke engang ti!
C Sig super, og tak for kaffen.
R Super! Hvala na [kafi]! | Super! Tak for kaffen!
A Odlično! Hvala za kafu! ; Hvala puno na kafi!
B «Tak for» er hvala na med lokativ.
E Kafa bliver til kafi efter na.
Z Nema na čemu. Laku noć! | Det var så lidt. Godnat!
! Nema bruges hele tiden: nema vode, nema problema, nema vremena.

# a1-ciscenje | Ko čisti danas? | Hvem gør rent i dag? | Luka | vesernica | Du deler lejlighed med Luka, og det er lørdag.
T Dobro jutro! Joj, kuhinja je prljava. | Godmorgen! Åh, køkkenet er beskidt.
C Spørg, hvem der gør rent i dag.
R Ko danas [čisti]? | Hvem gør rent i dag?
A Ko čisti danas? ; A ko danas čisti? ; Da, ko danas čisti?
B Ko er «hvem» og tager verbet i «han»-formen.
E Čistiti er «at gøre rent»: čistim, čistiš, čisti.
T Možemo zajedno. Ja perem sudove. | Vi kan gøre det sammen. Jeg vasker op.
C Sig, at du gør badeværelset rent.
R Dobro, ja čistim [kupatilo]. | Godt, jeg gør badeværelset rent.
A Onda ja čistim kupatilo. ; U redu, ja čistim kupatilo. ; Ja čistim kupatilo. ; Super, ja čistim kupatilo.
B Ja er med her, fordi du stiller dig over for Luka: «jeg gør så …».
E Kupatilo er intetkøn og ændrer sig ikke i akkusativ.
T #4 Odlično! Sve je u ormaru. | Fint! Det hele er i skabet.
C Spørg, hvor svampen er.
R A gde je [sunđer]? | Og hvor er svampen?
A Gde je sunđer? ; Ne vidim sunđer.
B «Og hvor er» og tingen i grundform.
E Sunđer er «svamp» til rengøring.
T #5 Joj, nemamo! Evo jedna stara krpa. | Åh, det har vi ikke! Her er en gammel klud.
C Sig, at det er hans T-shirt!
R Ali to je tvoja [majica]! | Men det er din T-shirt!
A To nije krpa, to je majica! ; To je tvoja majica!
B «Men det er» + «din» i hunkøn + tøjet.
E Majica er «T-shirt».
T #6 Nije više! Ima tri rupe. | Ikke mere! Den har tre huller.
C Spørg, om du må sætte musik på.
R Ha! Mogu li da pustim [muziku]? | Ha! Må jeg sætte musik på?
A Dobro! Može muzika? ; Hoćemo li muziku?
B «Må jeg» + da + «sætter på». Musikken i akkusativ.
E Muzika bliver til muziku.
T #7 Može! Ali nešto veselo! | Ja! Men noget muntert!
C Sig selvfølgelig: gammel rock.
R Naravno! Stari [rok]! | Selvfølgelig! Gammel rock!
A Može! Stari srpski rok! ; Važi, stari rok!
B «Selvfølgelig» og så tillægsordet i hankøn foran musikken.
E Rok er hankøn: stari rok.
T #8 Super! A ko usisava? | Super! Og hvem støvsuger?
C Sig, at du ikke kan lide støvsugeren.
R Ja ne volim [usisivač]! | Jeg kan ikke lide støvsugeren!
A Ne ja! ; Ti! Ja ne volim usisivač.
B «Jeg kan ikke lide» og så maskinen i akkusativ.
E Usisivač er «støvsuger».
T #9 Ni ja! Glava ili pismo? | Heller ikke jeg! Plat eller krone?
C Vælg plat (hoved).
R [Glava]! | Plat!
A Pismo! ; Biram glavu!
B Den side af mønten, hvor der er et hoved.
E Glava er «hoved». Pismo er «brev», men her «krone».
T #10 I … glava je! Dobro, ja usisavam. | Og … det er plat! Okay, jeg støvsuger.
C Sig, at du har held i dag!
R Danas imam [sreće]! | I dag er jeg heldig!
A Ha! Imam sreće! ; Super, imam sreće!
B «I dag har jeg» og så «held» i genitiv.
E Sreće er genitiv af sreća: «noget held».
T A ko ide u prodavnicu? Nemamo hleba. | Og hvem går i butikken? Vi har ikke noget brød.
C Sig, at du går bagefter.
R Ja idem [posle]. | Jeg går bagefter.
A Ja, posle. ; Ja mogu posle. ; Ja idem kasnije. ; Idem ja posle.
B Tidsordet kan stå til sidst.
E Posle alene er «bagefter». Foran et navneord er det «efter».
T Super! Kupi i mleko, molim te. | Super! Køb også mælk, vær sød.
C Sig, at det er i orden, men at han laver aftensmad.
R U redu, ali ti praviš [večeru]. | I orden, men du laver aftensmad.
A Može, ali ti praviš večeru. ; Dobro, ali ti kuvaš večeru. ; U redu, ali ti kuvaš. ; Važi, ali ti praviš večeru.
B Ti er med for at lægge tryk på, at det er ham.
E Večera er hunkøn og er det, han skal lave: večeru.
T #11 Dogovoreno! Danas su palačinke! | Aftalt! I dag er det pandekager!
C Spørg: med marmelade eller med ost?
R Sa [džemom] ili sa sirom? | Med marmelade eller med ost?
A Super! Sa džemom? ; Slatke ili slane?
B Sa har instrumentalis, så begge ord ender på -om.
E Džem bliver til džemom.
Z I jedno i drugo! Gladni smo! | Begge dele! Vi er sultne!
! Važi! er «det er en aftale» eller «okay» blandt venner.

# a1-kljuc | Gde su ključevi? | Hvor er nøglerne? | Marija | soba | Du skal ud ad døren, men kan ikke finde nøglerne. Marija er din bofælle.
T Šta tražiš? | Hvad leder du efter?
C Sig, at du leder efter dine nøgler.
R Tražim svoje [ključeve]. | Jeg leder efter mine nøgler.
A Tražim ključeve. ; Svoje ključeve. ; Ključeve. ; Ne znam gde su moji ključevi.
B Nøglerne er det, du leder efter: akkusativ flertal, -e.
E Ključ, ključevi i flertal, og i akkusativ flertal ključeve.
T Da li su u torbi? | Er de i tasken?
C Sig nej, de er ikke i tasken.
R Ne, [nisu] u torbi. | Nej, de er ikke i tasken.
A Nisu. ; Ne, nisu. ; Nisu u torbi. ; Ne, tamo nisu.
B «Er ikke» om flere ting er ét ord.
E Su bliver til nisu, når det nægtes.
T #4 Da li su u jakni? | Er de i jakken?
C Spørg, hvilken jakke hun mener.
R U [kojoj] jakni? | I hvilken jakke?
A Kojoj? ; Koja jakna?
B «Hvilken» i lokativ hunkøn ender på -oj.
E Kojoj følger jakni, som er lokativ af jakna.
T #5 U plavoj, na vratima. | I den blå, på døren.
C Sig, at der kun er en gammel billet.
R Tu je samo stara [karta]. | Der er kun en gammel billet.
A Ne, samo stara karta. ; Nisu, samo karta.
B «Her er kun» er tu je samo. Så hunkøn på -a.
E Karta er «billet» og «kort».
T #6 A kuhinja? Ti često ostaviš stvari u kuhinji. | Og køkkenet? Du lader tit ting ligge i køkkenet.
C Sig, at du kigger i køleskabet også.
R [Gledam] i u frižideru! | Jeg kigger også i køleskabet!
A Nisu ni u frižideru! ; Gledam svuda!
B Verbet i jeg-form, så «også» og «i» med lokativ.
E Gledam er «jeg kigger, ser».
T #7 Ha! I? Šta ima tamo? | Ha! Nå? Hvad er der derinde?
C Sig, at der kun er ost og mælk!
R Samo [sir] i mleko! | Kun ost og mælk!
A Ništa! Samo sir i mleko. ; Sir i mleko!
B «Kun» og så to madvarer med i imellem.
E Sir er «ost».
T #8 U koliko sati počinje posao? | Hvad tid begynder arbejdet?
C Sig, at det begynder om tyve minutter!
R Za dvadeset [minuta]! | Om tyve minutter!
A Počinje za dvadeset minuta!
B «Om» noget tid er za. Så tallet og genitiv flertal.
E Za dvadeset minuta er «om tyve minutter».
T #9 Polako, imaš još vremena. | Rolig nu, du har stadig tid.
C Sig nej, for bussen kører nu!
R Nemam, autobus ide [sada]! | Nej, bussen kører nu!
A Ne, autobus dolazi sada! ; Nemam! Autobus ide!
B «Det har jeg ikke» er ét ord. Så bussen, «går» og «nu».
E Sada er «nu».
T Pogledaj na stolu, pored lampe. | Kig på bordet ved siden af lampen.
C Sig, at her er de, og sig tak.
R [Evo] ih! Hvala ti! | Her er de! Tak!
A Evo ih! Hvala! ; Evo ih, hvala! ; Tu su! Hvala! ; Tu su! Hvala ti! ; Da, tu su!
B Evo + det lille ord for «dem».
E Evo er «her er» og følges af ih, når der er flere.
T Nema na čemu. Kad se vraćaš? | Det var så lidt. Hvornår kommer du hjem?
C Sig, at du kommer tilbage klokken otte.
R Vraćam [se] u osam. | Jeg kommer tilbage klokken otte.
A U osam. ; Oko osam. ; Ja se vraćam u osam. ; Vraćam se oko osam.
B Vraćati se har altid se, og se står på anden plads.
E Se er en del af verbet og er ens for alle personer.
T #10 U osam? Onda ja pravim večeru. | Klokken otte? Så laver jeg aftensmad.
C Spørg, hvad hun laver.
R Super! A šta [praviš]? | Super! Og hvad laver du?
A Odlično! Šta kuvaš? ; Super! Šta praviš?
B «Og hvad» og så verbet om du.
E Praviš er «du laver».
T #11 Punjene paprike! | Fyldte peberfrugter!
C Sig, at det er din yndlingsret.
R To je moje [omiljeno] jelo! | Det er min yndlingsret!
A Moje omiljeno jelo! ; Super! Obožavam paprike!
B Jelo er intetkøn, så begge ord foran ender på -e og -o.
E Omiljeno er «yndlings-» i intetkøn.
Z Važi! Nemoj da kasniš na večeru! | Okay! Kom ikke for sent til aftensmaden!
! Nemoj da … er den almindelige måde at sige «lad være med at …» på.
`),
  ...parseTalks('A1', 'Fritid og planer', `
# a1-hobi | Slobodno vreme | Fritid | Vuk | bazen | Du taler med Vuk i omklædningsrummet i svømmehallen.
T Da li često plivaš? | Svømmer du tit?
C Sig ja, to gange om ugen.
R Da, dva [puta] nedeljno. | Ja, to gange om ugen.
A Dva puta nedeljno. ; Da, plivam dva puta nedeljno. ; Plivam dva puta nedeljno.
B Tallet + gange + «ugentligt». Efter to får hankøn -a.
E Put er her «gang»: jedan put, dva puta, pet puta.
T #4 Kako plivaš? Kraul ili prsno? | Hvordan svømmer du? Crawl eller brystsvømning?
C Sig kun brystsvømning.
R Samo [prsno]. | Kun brystsvømning.
A Prsno. ; Plivam prsno.
B «Kun» og så svømmearten, der ender på -o.
E Prsno er «brystsvømning».
T #5 I ja! Voda je danas hladna, zar ne? | Også mig! Vandet er koldt i dag, ikke?
C Sig ja, det er iskoldt!
R Da, [ledena] je! | Ja, det er iskoldt!
A Jeste, veoma je hladna! ; Da, baš je hladna!
B Voda er hunkøn, så ordet ender på -a. Så je.
E Ledena er «iskold», af led, «is».
T #6 Posle idem u saunu. Hoćeš i ti? | Bagefter går jeg i sauna. Vil du med?
C Sig ja, sauna er den bedste del!
R Hoću, to je najbolji [deo]! | Ja, det er den bedste del!
A Da! Volim saunu! ; Hoću! Sauna je super!
B «Det er» + «bedste» i hankøn + ordet.
E Deo er «del» og hankøn.
T Tako je! Inače, ja i trčim. Ali ne volim zimu. | Præcis! Ellers løber jeg også. Men jeg kan ikke lide vinteren.
C Spørg, hvor han løber.
R Gde [trčiš]? | Hvor løber du?
A A gde trčiš? ; Gde ti trčiš? ; A gde ti trčiš?
B To ord: gde og verbet i «du».
E Trčati hedder trčim, trčiš, selv om grundformen ender på -ati.
T Na Adi, oko jezera. Hoćeš sa mnom? | På Ada, rundt om søen. Vil du med?
C Sig ja, gerne, men at du løber langsomt.
R Može, ali ja trčim [polako|sporo]. | Ja, gerne, men jeg løber langsomt.
A Hoću, ali trčim polako. ; Može, ali trčim sporo. ; Da, ali ja trčim polako. ; Hoću, ali ja trčim sporo.
B Ali (men) og så din egen sætning. Ja lægger tryk på «jeg».
E Polako er «langsomt, roligt». Sporo betyder også «langsomt».
T Nema veze, ja isto! U nedelju ujutru? | Det gør ikke noget, også mig! Søndag morgen?
C Sig, at søndag klokken ti er fint.
R U nedelju u [deset] je super. | Søndag klokken ti er super.
A Može, u nedelju u deset. ; U nedelju u deset, može. ; Može u deset. ; Super, u nedelju u deset.
B Først dagen med u, så klokkeslættet med u.
E U bruges både om dagen og om klokkeslættet.
T #7 Dogovoreno. Imaš li dobre patike? | Aftalt. Har du gode løbesko?
C Sig ja, men de er gamle.
R Imam, ali su [stare]. | Ja, men de er gamle.
A Da, ali stare su. ; Imam stare patike.
B «Jeg har», så «men er» og flertal hunkøn på -e.
E Patike er flertal, derfor su og stare.
T #8 Nije važno. Posle uvek idemo na kafu. | Det er ikke vigtigt. Bagefter tager vi altid ud at drikke kaffe.
C Spørg, hvem der ellers kommer.
R Ko još [dolazi]? | Hvem kommer ellers?
A A ko još dolazi? ; Ko još trči?
B «Hvem ellers» er ko još. Så verbet om én person.
E Dolazi er «kommer».
T #9 Moja sestra i njen pas. On je najbrži! | Min søster og hendes hund. Den er hurtigst!
C Spørg, hvad hunden hedder.
R Kako se [zove] pas? | Hvad hedder hunden?
A A kako se zove? ; Kako se zove njen pas?
B «Hvordan kalder sig» og så dyret.
E Zove se er «hedder» om én.
T #10 Munja! | Lynet!
C Sig, at det er et godt navn til en hurtig hund.
R Dobro ime za [brzog] psa! | Et godt navn til en hurtig hund!
A Dobro ime! ; Super ime!
B Za har akkusativ. Hunden lever, så endelserne er -og og -a.
E Brz bliver til brzog, fordi det er et levende hankøn.
Z Vidimo se u nedelju! Ponesi vodu! | Vi ses på søndag! Tag vand med!
! Nema veze er «det gør ikke noget». Det er lige så brugt som nema problema.

# a1-film | U bioskop? | I biografen? | Teodora | svetla | Teodora foreslår, at I skal ud i aften.
T Šta radiš večeras? | Hvad laver du i aften?
C Sig, at du ikke har nogen planer.
R Nemam [planove]. | Jeg har ingen planer.
A Ništa. ; Ništa posebno. ; Nemam planova. ; Večeras nemam planove. ; Ne radim ništa.
B «Har ikke» er ét ord: nemam.
E Plan, planovi i flertal, og i akkusativ flertal planove. Mange siger også nemam planova.
T Hoćeš li u bioskop? Ima jedan nov film. | Vil du med i biografen? Der er en ny film.
C Spørg, hvad slags film det er.
R Kakav je to [film]? | Hvad er det for en film?
A Kakav je film? ; A kakav je to film? ; Koji film? ; Kakav film?
B «Hvad for en slags» er kakav. Je står på anden plads.
E Film er hankøn, derfor kakav. I hunkøn er det kakva.
T Komedija. Kažu da je smešna. | En komedie. De siger, den er sjov.
C Sig, at du elsker komedier.
R Super, volim [komedije]! | Super, jeg elsker komedier!
A Volim komedije! ; Odlično, volim komedije! ; Ja volim komedije!
B Det, man elsker, står i akkusativ. Flertal i hunkøn ser ens ud: -e.
E Komedija, flertal komedije. Endelsen er den samme i nominativ og akkusativ flertal.
T #4 Ali titlovi su samo na srpskom. | Men underteksterne er kun på serbisk.
C Sig, at det ikke er noget problem, det er god øvelse.
R Nema problema, to je dobra [vežba]! | Det er ikke noget problem, det er god øvelse!
A Nije problem! Dobra vežba! ; Super, učim srpski!
B «Det er god» i hunkøn: dobra. Så ordet for øvelse.
E Vežba er «øvelse».
T #5 Ako ne razumeš, pitaj me. | Hvis du ikke forstår noget, så spørg mig.
C Sig, at man ikke må tale i biografen!
R U bioskopu se ne [priča]! | I biografen taler man ikke!
A Ali u bioskopu ne pričamo! ; Ne u bioskopu!
B «I biografen» først. «Man taler ikke» er se ne + verbet.
E Se + priča er «man taler».
T #6 Ja šapućem! Da zovem i Marka? | Jeg hvisker! Skal jeg også ringe til Marko?
C Sig ja, men at han ler meget højt!
R Da, ali on se [glasno] smeje! | Ja, men han ler højt!
A Zovi ga! Ali glasno se smeje.
B «Ja, men han» + se + «højt» + verbet.
E Glasno er «højt» om lyd.
T #7 Previše glasno! Ali onda je zabavno. | Alt for højt! Men så er det sjovt.
C Spørg, hvilken biograf det er.
R U kom [bioskopu] je film? | I hvilken biograf går filmen?
A A gde je film? ; U kom bioskopu?
B «I hvilken» er u kom. Ordet får -u i lokativ.
E Bioskop bliver til bioskopu.
T #8 U onom malom, u centru. | I den lille, i centrum.
C Spørg, om I skal gå derhen.
R Idemo [peške]? | Skal vi gå derhen?
A Da li idemo peške? ; Može peške?
B Verbet om «vi» og så «til fods».
E Peške er «til fods».
T #9 Može, lepo je veče. Napred ili pozadi? | Ja, det er en dejlig aften. Foran eller bagved?
C Sig bagved.
R [Pozadi], molim! | Bagved, tak!
A Pozadi! ; Bolje pozadi.
B Det modsatte af napred.
E Pozadi er «bagved, bagest».
T Film počinje u devet. Ja kupujem karte. | Filmen begynder klokken ni. Jeg køber billetterne.
C Sig, at du så køber popcorn.
R Onda ja kupujem [kokice]. | Så køber jeg popcorn.
A Dobro, ja kupujem kokice. ; A ja kupujem kokice. ; Super, ja kupujem kokice. ; Onda ja kupujem kokice i sok.
B Onda (så) først, og ja for at vise, at det er din del.
E Kokice er popcorn og er altid flertal.
T #10 Slatke ili slane? | Søde eller salte?
C Sig salte, selvfølgelig.
R [Slane], naravno! | Salte, selvfølgelig!
A Slane! ; Naravno, slane!
B Kokice er flertal hunkøn, så ordet ender på -e.
E Slane er «salte».
T #11 Ti znaš šta je dobro! A posle filma? | Du ved, hvad der er godt! Og efter filmen?
C Foreslå en is.
R Idemo na [sladoled]? | Skal vi ud og have en is?
A Sladoled? ; Posle filma sladoled!
B «Vi går til»: na med akkusativ.
E Sladoled er hankøn og ser ud som grundformen.
Z Dogovoreno, ispred bioskopa u pola devet! | Aftalt, foran biografen klokken halv ni!
! Film vises på originalsproget med serbiske undertekster, så engelsk film er nemt at følge.

# a1-vikend | Plan za vikend | En plan for weekenden | Marko | vodopad | Marko vil ud af byen i weekenden. I er gode venner.
T Šta radimo za vikend? | Hvad skal vi lave i weekenden?
C Foreslå, at I tager op i bjergene.
R Idemo na [planinu]? | Skal vi tage i bjergene?
A Hajde da idemo na planinu! ; Možemo da idemo na planinu. ; Hajdemo na planinu! ; Da idemo na planinu?
B Idemo er både «vi går» og «skal vi gå?». Bjergene er na + akkusativ.
E I er på vej derhen: planina bliver til planinu.
T Može! Na Zlatibor ili na Taru? | Ja, lad os det! Til Zlatibor eller Tara?
C Sig til Tara, fordi det er roligt der.
R Na Taru, jer je tamo [mirno]. | Til Tara, for der er roligt.
A Na Taru, tamo je mirno. ; Na Taru, zato što je tamo mirno. ; Taru, jer je mirno. ; Na Taru, tamo je baš mirno.
B Efter jer (fordi) kommer je med det samme.
E Mirno er «roligt». Det ender på -o, når det handler om et sted i almindelighed.
T #4 Slažem se! Gde spavamo? | Enig! Hvor sover vi?
C Foreslå et lille hus i skoven.
R U maloj kući u [šumi]? | I et lille hus i skoven?
A U šumi? ; Ima li neka mala kuća?
B «I» er u med lokativ: -oj, -i og igen -i.
E Šuma bliver til šumi.
T #5 Moj stric ima kuću tamo! Ali nema struje. | Min farbror har et hus der! Men der er ingen strøm.
C Spørg, om der er vand.
R A da li ima [vode]? | Og er der vand?
A A voda? ; Ima li vode?
B «Og er der» er a da li ima. Så genitiv: noget vand.
E Voda bliver til vode i genitiv.
T #6 Ima, ali je hladna kao led! | Ja, men det er koldt som is!
C Spørg, om der er bjørne.
R Da li tamo ima [medveda]? | Er der bjørne dér?
A A medvedi? ; Ima li medveda?
B «Er der dér» og så genitiv flertal på -a.
E Medved bliver til medveda.
T #7 Ima, ali oni se plaše nas. | Ja, men de er bange for os.
C Sig, at du også er bange for dem!
R I ja se plašim [njih]! | Jeg er også bange for dem!
A A ja se plašim medveda! ; I ja njih!
B «Også jeg» + se + verbet. «Dem» står i genitiv.
E Plašiti se har genitiv: njih.
T #8 Ne brini! Mi pevamo, pa nas čuju. | Bare rolig! Vi synger, så de kan høre os.
C Sig, at du synger meget dårligt.
R Ja [loše] pevam! | Jeg synger dårligt!
A Ali ja ne pevam dobro! ; Ja pevam veoma loše!
B «Jeg» + «dårligt» + verbet.
E Loše er «dårligt».
T #9 Još bolje! Onda medvedi beže! | Endnu bedre! Så løber bjørnene!
C Sig tusind tak (for sjov).
R Ha, baš ti [hvala]! | Ha, tusind tak skal du have!
A Hvala ti puno! ; Ha ha, hvala!
B «Lige dig tak»: baš ti og så takkeordet.
E Baš ti hvala er «tusind tak» og kan også være ironisk.
T Imaš li dobre cipele? | Har du gode sko?
C Sig ja, men at du har brug for en varm jakke.
R Imam, ali mi treba topla [jakna]. | Ja, men jeg har brug for en varm jakke.
A Da, ali mi treba topla jakna. ; Imam, ali nemam toplu jaknu. ; Da, ali nemam toplu jaknu.
B Serbisk siger «mig er en varm jakke nødvendig», så jakken er subjekt og står i grundform.
E Ved treba er det, man har brug for, subjekt: topla jakna uden -u.
T Ja imam dve. Krećemo u subotu u sedam. | Jeg har to. Vi kører lørdag klokken syv.
C Sig, at det er tidligt, men okay.
R To je [rano], ali dobro. | Det er tidligt, men okay.
A Rano je, ali dobro. ; Rano, ali može. ; Rano je, ali u redu. ; To je rano, ali može.
B To je + tidsord, og ali før indrømmelsen.
E Rano er «tidligt». Det modsatte er kasno.
T #10 Spavaš u kolima! Ja vozim. | Du kan sove i bilen! Jeg kører.
C Sig, at du så laver sandwicher.
R Onda ja [pravim] sendviče. | Så laver jeg sandwicher.
A A ja pravim sendviče! ; Ja pravim hranu!
B Onda først, så «jeg» og verbet.
E Pravim er «jeg laver».
T #11 Odlično! Mnogo sendviča, molim te! | Fint! Mange sandwicher, tak!
C Spørg, om ti er nok.
R Da li je deset [dosta]? | Er ti nok?
A Deset? ; Je li deset dosta?
B «Er» + tallet + «nok».
E Dosta er «nok» og bøjes ikke.
Z Za mene jeste! A za tebe? Vidimo se! | Til mig, ja! Og til dig? Vi ses!
! Tara er en nationalpark i det vestlige Serbien med skov og udsigt over floden Drina.

# a1-utakmica | Utakmica | Kampen | Deda Stevan | pivo | Du er hjemme hos Marko, og hans bedstefar ser fodbold. Han siger du, og du siger Vi (De).
T Sedi, sedi! Počinje utakmica. | Sæt dig, sæt dig! Kampen begynder.
C Spørg, hvem der spiller.
R Ko [igra]? | Hvem spiller?
A A ko igra? ; Ko večeras igra? ; Hvala. Ko igra?
B Ko er «hvem» og tager verbet i «han»-formen, også når det er to hold.
E Igrati: igram, igraš, igra.
T Naši, naravno! U belim majicama. | Vores, selvfølgelig! I de hvide trøjer.
C Spørg, hvad resultatet er.
R Koji je [rezultat]? | Hvad er resultatet?
A Kakav je rezultat? ; A koji je rezultat? ; Koliko je?
B «Hvilket» er koji, fordi resultatet er hankøn.
E Rezultat er «resultat» og hankøn.
T Još je nula nula. Hoćeš li sok ili pivo? | Det er stadig nul nul. Vil du have juice eller øl?
C Bed om en juice.
R [Sok], molim Vas. | Juice, tak.
A Sok, molim. ; Sok, hvala. ; Može sok. ; Hoću sok, hvala. ; Jedan sok, molim.
B Det enkle er nok: tingen og molim Vas.
E Sok er hankøn og en ting og ændrer sig ikke.
T #4 Evo ga. Da li u Danskoj vole fudbal? | Her er den. Kan de lide fodbold i Danmark?
C Sig ja, alle ser fodbold.
R Da, svi [gledaju] fudbal! | Ja, alle ser fodbold!
A Vole, naravno! ; Da, mnogo vole fudbal!
B «Alle» er svi, og så verbet om «de».
E Gledaju er «de ser».
T #5 Pametan narod! Vidi ovoga, broj deset! | Et klogt folk! Se ham her, nummer ti!
C Spørg, hvem han er.
R [Ko] je on? | Hvem er han?
A A ko je to? ; Ko je broj deset?
B Spørgeordet om en person, så je og «han».
E Ko er «hvem».
T #6 Naš kapiten! Brz je kao vetar! | Vores anfører! Han er hurtig som vinden!
C Spørg, om bedstefar også spiller fodbold.
R A da li Vi [igrate] fudbal? | Og spiller De fodbold?
A Igrate li i Vi fudbal?
B Et høfligt spørgsmål med Vi og verbet «spille».
E Igrate er «De spiller».
T #7 Ja? Sa osamdeset godina? Samo u glavi! | Mig? Med firs år? Kun i hovedet!
C Sig, at hovedet også er vigtigt!
R I glava je [važna]! | Hovedet er også vigtigt!
A Glava je važna! ; To je isto važno!
B «Også hovedet er» og tillægsordet i hunkøn.
E Važna er «vigtig» i hunkøn.
T #8 O ne! Penal za njih! Ne mogu da gledam! | Åh nej! Straffespark til dem! Jeg kan ikke se på det!
C Sig, at du ser for ham.
R Ja [gledam] za Vas! | Jeg ser for Dem!
A Nema problema, ja gledam!
B «Jeg ser» og så za med «Dem».
E Gledam er «jeg ser».
T #9 I? I? Šta je bilo? | Nå? Nå? Hvad skete der?
C Sig, at målmanden har bolden!
R Golman ima [loptu]! | Målmanden har bolden!
A Nije gol! ; Nema gola!
B Personen, «har» og bolden i akkusativ.
E Lopta bliver til loptu.
T #10 Bravo! Koliko još igraju? | Bravo! Hvor længe spiller de endnu?
C Sig fem minutter mere.
R Još pet [minuta]. | Fem minutter mere.
A Pet minuta. ; Još samo pet minuta!
B «Mere, endnu» er još. Så tallet og genitiv flertal.
E Pet minuta: efter pet står genitiv flertal.
T Gol! Gol! Vidiš li ti ovo?! | Mål! Mål! Ser du det?!
C Sig, at det er fantastisk.
R [Fantastično|Neverovatno]! | Fantastisk!
A To je fantastično! ; Ovo je fantastično! ; Super! ; Bravo! ; Sjajno! ; Odlično!
B Ét udråb er nok, og det ender på -o.
E Fantastično ender på -o, fordi det er «det»: det er fantastisk.
T #11 Ti nam donosiš sreću! Dolazi opet! | Du bringer os held! Kom igen!
C Sig, at du så kommer hver søndag!
R Onda dolazim svake [nedelje]! | Så kommer jeg hver søndag!
A Važi, svake nedelje! ; Dolazim svaki put!
B «Så kommer jeg» og «hver» i genitiv: -e, -e.
E Svake nedelje er «hver søndag» og også «hver uge».
Z Važi! Marko, donesi kolače za Kim! | Aftale! Marko, kom med kager til Kim!
! Naši, «vores», siger man om landsholdet eller sit eget hold.
`),
  ...parseTalks('A1', 'Sundhed og problemer', `
# a1-lekar | Kod lekara | Hos lægen | Doktorka | drvored | Du er hos lægen, fordi du er syg. I siger Vi (De).
T Dobar dan. Šta Vas boli? | Goddag. Hvor gør det ondt?
C Sig, at du har ondt i halsen.
R Boli me [grlo]. | Jeg har ondt i halsen.
A Dobar dan. Boli me grlo. ; Grlo me boli. ; Grlo. ; Grlo me jako boli.
B Ordret «gør ondt mig halsen»: me er akkusativ og står på anden plads, og halsen er subjekt.
E Grlo er «hals» indvendig. Det er subjekt og står i grundform.
T Imate li temperaturu? | Har De feber?
C Sig ja, otteogtredive.
R Da, trideset [osam]. | Ja, otteogtredive.
A Da, imam trideset osam. ; Imam, trideset osam. ; Trideset osam.
B Tiere først, så enere, uden «og»: «tredive otte».
E Osam er otte. Man kan sætte i imellem, men det er ikke nødvendigt.
T #4 Od kada Vas boli? | Hvor længe har det gjort ondt?
C Sig siden i går.
R Od [juče]. | Siden i går.
A Od juče uveče. ; Boli me od juče.
B «Siden» er od, og dagen før i dag bøjes ikke.
E Juče er «i går».
T #5 Da li i kašljete? | Hoster De også?
C Sig ja, især om natten.
R Da, najviše [noću]. | Ja, mest om natten.
A Da, noću. ; Kašljem noću.
B «Mest» er najviše. «Om natten» er ét ord.
E Noću er «om natten», danju er «om dagen».
T #6 Da vidim grlo … Jeste, malo je crveno. | Lad mig se halsen … Ja, den er lidt rød.
C Spørg, om det er slemt.
R Da li je to [opasno]? | Er det farligt?
A Je li opasno? ; Je li to nešto opasno?
B «Er det» og så et ord på -o.
E Opasno er «farligt».
T #7 Nije, ne brinite. Dišite duboko, molim. | Nej, bare rolig. Træk vejret dybt, tak.
C Spørg: sådan her?
R [Ovako]? | Sådan her?
A Ovako, da? ; Da li je ovako dobro?
B Ét ord, mens du viser det.
E Ovako er «sådan her».
T Odlično. Pijte mnogo čaja i odmarajte se. | Fremragende. Drik meget te, og hvil Dem.
C Spørg, om du har brug for en medicin.
R Da li mi treba neki [lek]? | Har jeg brug for noget medicin?
A Treba li mi lek? ; Da li mi treba lek? ; A da li mi treba neki lek? ; Da li moram da uzimam neki lek?
B Serbisk siger «er et middel nødvendigt for mig?». Mi er «for mig».
E Lek er «medicin». Det er subjekt ved treba og står i grundform.
T Da, ove tablete, tri puta dnevno. | Ja, de her tabletter, tre gange om dagen.
C Spørg, om det er før eller efter måltidet.
R Pre ili [posle] jela? | Før eller efter maden?
A Pre jela ili posle jela? ; A pre ili posle jela? ; Da li ih uzimam pre ili posle jela?
B De to modsatte tidsord med ili imellem og så «maden» i genitiv.
E Pre er «før», og posle er «efter». Begge kræver genitiv: jelo bliver til jela.
T #8 Posle jela. Jeste li alergični na nešto? | Efter maden. Er De allergisk over for noget?
C Sig ja, over for nødder.
R Da, na [orahe]. | Ja, over for valnødder.
A Na orahe. ; Da, imam alergiju na orahe.
B «Over for» er na med akkusativ flertal på -e.
E Orasi er «valnødder», i akkusativ orahe.
T #9 Dobro, to nije problem. Ostanite kod kuće. | Godt, det er ikke noget problem. Bliv hjemme.
C Spørg, hvor mange dage.
R Koliko [dana]? | Hvor mange dage?
A A koliko dana? ; Koliko dugo?
B «Hvor mange» og så genitiv flertal.
E Dan bliver til dana.
T #10 Tri dana. Radite li? | Tre dage. Arbejder De?
C Sig ja, og at du har brug for et papir til arbejdet.
R Da, treba mi [papir] za posao. | Ja, jeg har brug for et papir til arbejdet.
A Da. Treba mi potvrda za posao.
B «Jeg har brug for» er treba mi. Så tingen og za.
E Papir er «papir».
T #11 Naravno, evo. Dođite opet u petak. | Selvfølgelig, her. Kom igen på fredag.
C Sig tak, og spørg, hvad tid.
R Hvala. U koliko [sati]? | Tak. Hvad tid?
A Hvala. Kada? ; U redu. U koliko sati?
B «I hvor mange timer» er den faste måde at spørge på.
E U koliko sati er «hvad tid».
Z U deset. Brzo ozdravite! | Klokken ti. God bedring!
! Alarmnummeret 112 virker også i Serbien, og til ambulancen kan man ringe 194.

# a1-izgubljen | Izgubljen telefon | Den tabte telefon | Službenik | semafor | Du har glemt din telefon i bussen og spørger i kontoret for hittegods. I siger Vi (De).
T Izvolite, kako mogu da pomognem? | Værsgo, hvordan kan jeg hjælpe?
C Sig, at din telefon er i bussen.
R Moj [telefon] je u autobusu. | Min telefon er i bussen.
A Telefon mi je u autobusu. ; Dobar dan! Moj telefon je u autobusu. ; Mislim da je moj telefon u autobusu. ; Tražim svoj telefon. U autobusu je.
B Telefonen er subjekt. Stedet er u + lokativ.
E Telefon er hankøn, derfor moj.
T U kom autobusu? | I hvilken bus?
C Sig, at det er bus nummer treogtyve.
R U autobusu [broj] dvadeset tri. | I bus nummer treogtyve.
A Broj dvadeset tri. ; U broju dvadeset tri. ; Autobus broj dvadeset tri. ; Dvadeset tri.
B Broj er «nummer» og står før tallet.
E Broj ændrer sig ikke her, for det er en betegnelse efter bussen.
T #4 Gde obično sedite, napred ili pozadi? | Hvor plejer De at sidde, foran eller bagved?
C Sig bagved, ved vinduet.
R [Pozadi], pored prozora. | Bagved, ved vinduet.
A Uvek pozadi, pored prozora. ; Pozadi.
B Stedsordet først. Pored har genitiv på -a.
E Pozadi er «bagved».
T #5 Dobro. Zovem vozača … Ne javlja se. | Godt. Jeg ringer til chaufføren … Han svarer ikke.
C Spørg, om du kan vente her.
R Mogu li da [čekam] ovde? | Kan jeg vente her?
A Da li mogu da čekam? ; Mogu li ovde da čekam?
B «Kan jeg» + da + verbet i jeg-form.
E Čekam er «jeg venter».
T #6 Naravno, sedite. Ljudi zaborave sve! | Selvfølgelig, sæt Dem. Folk glemmer alt!
C Spørg hvad for eksempel.
R [Šta], na primer? | Hvad for eksempel?
A Na primer? ; Šta sve?
B Spørgeordet om ting og så «for eksempel».
E Na primer er «for eksempel».
T #7 Kišobrane, torbe … i jednog zeca! | Paraplyer, tasker … og en kanin!
C Bliv overrasket: en levende kanin?
R [Živog] zeca? | En levende kanin?
A Zeca? ; Stvarno? Zeca?
B Gentag ordet, og sæt «levende» foran med endelsen -og.
E Živ bliver til živog, fordi zec er et levende hankøn.
T #8 Da! Sada živi kod mene. | Ja! Nu bor den hos mig.
C Spørg, hvad den hedder.
R Kako se [zove]? | Hvad hedder den?
A A kako se zove? ; Kako se zove zec?
B Det samme spørgsmål som om en person.
E Zove se er «hedder».
T Karta! Ha ha! A kakav je Vaš telefon? | Billet! Ha ha! Og hvordan ser Deres telefon ud?
C Sig, at den er sort og ny.
R Crn je i [nov]. | Den er sort og ny.
A Crn i nov. ; Telefon je crn i nov. ; Nov je i crn. ; Moj telefon je crn i nov.
B Første tillægsord, så je, så resten.
E Telefon er hankøn: nov uden endelse.
T #9 Ima li masku? | Har den et cover?
C Sig ja, et gult.
R Ima, [žutu]. | Ja, et gult.
A Da, žutu. ; Ima žutu masku.
B Maska er hunkøn, og det er den, telefonen har: -u.
E Žuta bliver til žutu i akkusativ.
T #10 Vozač zove! Trenutak … | Chaufføren ringer! Et øjeblik …
C Sig, at du håber, han har den.
R [Nadam] se da ga ima! | Jeg håber, han har den!
A Nadam se! ; Nadam se da je tamo!
B «Jeg håber» har altid se. Så da, «den» og «har».
E Nadam se er «jeg håber».
T Crn, žuta maska … Da, ima ga! | Sort, gult cover … Ja, han har den!
C Sig, at det er din telefon, og sig tusind tak.
R To je moj telefon! Hvala Vam [puno|mnogo]! | Det er min telefon! Tusind tak!
A Da, to je moj! Hvala Vam mnogo! ; Jeste, to je on! Hvala Vam! ; To je on! Mnogo Vam hvala! ; To je moj telefon! Mnogo Vam hvala!
B To je om det, du ser. Takken får «meget» til sidst.
E Puno og mnogo er begge «meget, mange».
T #11 Dođite u pet. Imate li ličnu kartu? | Kom klokken fem. Har De et id-kort?
C Sig, at du har et pas.
R Imam [pasoš]. Može? | Jeg har et pas. Går det?
A Da li može pasoš? ; Imam samo pasoš.
B «Jeg har» og dokumentet. Så ét ord som spørgsmål.
E Pasoš er «pas».
Z Može! Imate sreće! | Ja! De er heldig!
! Imate sreće er «De er heldig», ordret «De har held».

# a1-internet | Ne radi internet | Internettet virker ikke | Podrška | krovovi | Du ringer til internetudbyderen. I siger Vi (De).
T Dobar dan, korisnička podrška. | Goddag, kundeservice.
C Sig, at internettet ikke virker.
R Dobar dan. Internet ne [radi]. | Goddag. Internettet virker ikke.
A Internet ne radi. ; Dobar dan! Ne radi mi internet. ; Kod mene ne radi internet. ; Ne radi internet.
B «Virker» er det samme ord som «arbejder».
E Raditi er «at arbejde» og om ting «at virke». Ne står lige foran.
T #4 Žao mi je. Koja je Vaša adresa? | Det er jeg ked af. Hvad er Deres adresse?
C Giv adressen: Knez Miloš-gaden 5.
R Ulica kneza [Miloša], broj pet. | Knez Miloš-gaden nummer 5.
A Kneza Miloša pet. ; Kneza Miloša, broj pet.
B «Fyrst Miloš’ gade»: begge navneord står i genitiv på -a.
E Miloš bliver til Miloša i genitiv.
T #5 Trenutak … A prezime? | Et øjeblik … Og efternavnet?
C Sig Jensen.
R [Prezime] je Jensen. | Efternavnet er Jensen.
A Jensen. ; Ja sam Kim Jensen.
B Gentag ordet fra spørgsmålet, så je og navnet.
E Prezime er «efternavn», ime er «fornavn, navn».
T Hvala, vidim Vas. Od kada ne radi? | Tak, jeg kan se Dem. Hvor længe har det ikke virket?
C Sig siden i morges.
R Od [jutros]. | Siden i morges.
A Ne radi od jutros. ; Od jutros ne radi.
B Od er «siden» eller «fra». Ordet for «i morges» er ét ord.
E Jutros er «i morges», af jutro (morgen). På samme måde er večeras «i aften».
T Da li svetli crveno svetlo? | Lyser det røde lys?
C Sig nej, det grønne lys lyser.
R Ne, svetli [zeleno] svetlo. | Nej, det grønne lys lyser.
A Ne, zeleno. ; Ne, svetlo je zeleno. ; Ne, zeleno svetli.
B Svetlo er intetkøn, så farven ender på -o.
E Zelen er «grøn», og i intetkøn zeleno.
T Isključite uređaj i čekajte pet minuta. | Sluk for apparatet, og vent fem minutter.
C Sig okay, du venter.
R U redu, [čekam]. | I orden, jeg venter.
A Dobro, čekam. ; Važi, čekam. ; U redu. Hvala. ; Dobro. Čekam pet minuta.
B Ét verbum i «jeg» er nok.
E Čekati: čekam. Jeg venter.
T #6 Da li danas radite od kuće? | Arbejder De hjemmefra i dag?
C Sig ja, og at du har et møde klokken ti.
R Da, imam [sastanak] u deset. | Ja, jeg har et møde klokken ti.
A Da, a u deset imam sastanak!
B «Jeg har» og ordet for møde, så klokkeslættet.
E Sastanak er «møde».
T #7 Ne brinite! Sada uključite uređaj. | Bare rolig! Tænd nu for apparatet.
C Sig okay, nu lyser det blå lys.
R U redu. Sada svetli [plavo] svetlo. | I orden. Nu lyser det blå lys.
A Dobro. Sada je svetlo plavo.
B Det er den samme sætning som med det grønne lys, bare med en anden farve.
E Plavo er intetkøn som svetlo.
T #8 To je dobro! Otvorite neki sajt. | Det er godt! Åbn en hjemmeside.
C Sig, at det virker, men meget langsomt.
R Radi, ali veoma [sporo]. | Det virker, men meget langsomt.
A Radi, ali sporo! ; Otvara se, ali sporo.
B «Virker» er ét ord. Så «men meget» og et ord på -o.
E Sporo er «langsomt».
T #9 Šaljem novi signal … A sada? | Jeg sender et nyt signal … Og nu?
C Sig, at nu er det hurtigt.
R Super, sada je [brzo]! | Super, nu er det hurtigt!
A Sada radi! ; Da! Sada je brzo!
B «Nu er det» er sada je. Så det modsatte af sporo.
E Brzo er «hurtigt».
T #10 Drago mi je! Mogu li još nešto da uradim? | Det glæder mig! Kan jeg gøre mere for Dem?
C Spørg, om det kan ske igen.
R Da li to može [opet] da se desi? | Kan det ske igen?
A A ako opet ne radi?
B «Kan det» + «igen» + da se + «sker».
E Opet er «igen».
T #11 Nadam se da ne! Ali zovite nas. | Det håber jeg ikke! Men ring til os.
C Spørg, hvornår de har åbent.
R Kada [radite]? | Hvornår har I åbent?
A Do kada radite? ; A kada radite?
B Spørgeordet om tid og så «arbejde» om «I».
E Radite er «I arbejder» og «I har åbent».
T #12 Od nula do dvadeset četiri! | Døgnet rundt!
C Sig fint, og sig mange tak for hjælpen.
R Odlično! Hvala na [pomoći]! | Fint! Tak for hjælpen!
A Super! Hvala Vam puno!
B «Tak for» er hvala na med lokativ.
E Pomoć bliver til pomoći.
Z Hvala na strpljenju! Srećno na sastanku! | Tak for tålmodigheden! Held og lykke til mødet!
! Ne radi siger man om alt, der er i stykker eller lukket: lift ne radi, muzej ne radi.

# a1-policija | Gde je moja torba? | Hvor er min taske? | Policajac | skupstina | Din taske er væk, og du taler med en betjent. I siger Vi (De).
T Dobar dan. U čemu je problem? | Goddag. Hvad er problemet?
C Sig, at din taske er væk.
R Nema moje [torbe]! | Min taske er væk!
A Dobar dan. Nema moje torbe. ; Ne mogu da nađem svoju torbu. ; Ne znam gde je moja torba.
B Nema er «er her ikke, er væk» og kræver genitiv.
E Efter nema står genitiv: moja torba bliver til moje torbe.
T #4 Polako. Gde je bila torba? | Tag det roligt. Hvor var tasken?
C Sig her, på bænken.
R Ovde, na [klupi]. | Her, på bænken.
A Tu, na klupi. ; Na klupi, pored mene.
B «På» er na med lokativ på -i.
E Klupa bliver til klupi.
T #5 Da li je neko bio pored Vas? | Var der nogen ved siden af Dem?
C Sig ja, en gammel dame.
R Da, jedna stara [gospođa]. | Ja, en gammel dame.
A Jeste, jedna gospođa. ; Da, stara žena.
B «En gammel» i hunkøn: -a, -a. Så personen.
E Gospođa er «dame, fru».
T Kakva je torba? | Hvordan ser tasken ud?
C Sig, at det er en stor, brun taske.
R Velika [braon|smeđa] torba. | En stor, brun taske.
A To je velika braon torba. ; Velika je i braon. ; Velika i braon. ; Velika smeđa torba.
B Størrelsen før farven, som på dansk. Tasken er hunkøn: velika.
E Braon er «brun» og bøjes ikke. Smeđa betyder det samme og bøjes.
T Šta je u torbi? | Hvad er der i tasken?
C Sig dit pas, penge og nøgler.
R Moj [pasoš], novac i ključevi. | Mit pas, penge og nøgler.
A Pasoš, novac i ključevi. ; Pasoš, ključevi i novac. ; U torbi su pasoš, novac i ključevi.
B En liste i grundform: det er subjektet for «er».
E Pasoš er «pas» og hankøn, derfor moj.
T #6 Koji pasoš? | Hvilket pas?
C Sig et dansk.
R [Danski] pasoš. | Et dansk pas.
A Danski. ; Ja sam iz Danske.
B Landets tillægsord i hankøn og med lille bogstav.
E Danski er «dansk».
T #7 Ali dobro govorite srpski! | Men De taler godt serbisk!
C Sig tak, men at du er meget bekymret nu.
R Hvala, ali sada se [brinem]! | Tak, men lige nu er jeg bekymret!
A Hvala! Ali gde je torba?
B «Tak, men nu» + se + verbet i jeg-form.
E Brinem se er «jeg er bekymret».
T #8 Razumem. Kako se zovete? | Det forstår jeg. Hvad hedder De?
C Sig Kim Jensen.
R [Zovem] se Kim Jensen. | Jeg hedder Kim Jensen.
A Kim Jensen. ; Ja sam Kim Jensen.
B Verbet, det lille ord se og dit navn.
E Zovem se er «jeg hedder».
T #9 Čekajte … Vidite li onu gospođu? Maše nam! | Vent … Kan De se damen dér? Hun vinker til os!
C Sig ja, det er den gamle dame!
R Da, to je [ona] stara gospođa! | Ja, det er den gamle dame!
A To je ona! ; Da! To je ta gospođa!
B «Det er den dér» i hunkøn og så «gammel dame».
E Ona betyder både «hun» og «den dér».
T Da li je to ona torba tamo, pored klupe? | Er det den taske derovre, ved siden af bænken?
C Sig ja, det er den, og sig tak til Gud.
R Da, to je ona! [Hvala] bogu! | Ja, det er den! Gudskelov!
A Jeste, to je ona! Hvala bogu! ; Da! Hvala bogu! ; Da, to je ona! Hvala Vam! ; Da, to je moja torba! Hvala bogu!
B Tasken er hunkøn, så «den» er ona. «Gudskelov» er ordret «tak til Gud».
E Hvala bogu er «gudskelov»: bog står i dativ, bogu.
T #10 Gospođa kaže da čuva torbu za Vas. | Damen siger, at hun passer på tasken for Dem.
C Sig tak til damen, og at hun er meget venlig.
R Hvala Vam, gospođo! Veoma ste [ljubazni]! | Tak, frue! De er meget venlig!
A Hvala Vam puno, gospođo!
B Tiltale: gospođo. Med Vi står tillægsordet i flertal.
E Vi ste ljubazni siger man høfligt til én person.
T #11 Ona pita da li hoćete sendvič. | Hun spørger, om De vil have en sandwich.
C Sig ja, du elsker Serbien!
R Da, hvala! [Volim] Srbiju! | Ja tak! Jeg elsker Serbien!
A Hoću! Obožavam Srbiju! ; Rado, hvala!
B «Ja tak» og så «jeg elsker» med landet i akkusativ.
E Volim er «jeg elsker».
Z Ha! Ali pazite na stvari! Prijatan dan! | Ha! Men pas på Deres ting! Hav en god dag!
! Politiets nummer i Serbien er 192.
`),
]
