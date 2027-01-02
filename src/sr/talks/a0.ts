import { parseTalks } from '../dsl'

// Samtalerne på A0, emne for emne. Formatet er forklaret i dsl.ts. Id'er og replikkernes rækkefølge må ikke ændres.

export const TOPICS_A0 = ['At møde folk', 'Kafić og restaurant', 'Indkøb', 'Find vej', 'Hotel og bolig', 'Familie og hverdag', 'Aftaler', 'Når du har brug for hjælp']

export const TALKS_A0 = [
  ...parseTalks('A0', 'At møde folk', `
# drugar | Ćao, kako si? | Hej, hvordan går det? | Marko | prelaz | Du møder din ven Marko på gaden. I siger ti (du) til hinanden.
T Ćao! Kako si? | Hej! Hvordan har du det?
C Hils, og sig, at du har det super.
R Ćao! [Super] sam. | Hej! Jeg har det super.
A Ćao! Super. ; Ćao, super sam. ; Zdravo! Super sam. ; Odlično sam. ; Super.
B «Er» (sam) kan ikke stå først, så ordet for «super» kommer før: ordret «super er jeg».
E Super betyder det samme på dansk og serbisk. Man kan også sige odlično, «fremragende».
T #3 Super! Ja sam malo umoran. | Super! Jeg er lidt træt.
C Spørg hvorfor.
R [Zašto]? | Hvorfor?
A Zašto si umoran? ; A zašto?
B Ét ord er nok: dagen efter i dag. Det er spørgeordet, der spørger om en grund.
E Zašto er «hvorfor».
T #4 Mnogo radim. A kako je Ana? | Jeg arbejder meget. Og hvordan har Ana det?
C Sig, at hun har det godt.
R Ona je [dobro]. | Hun har det godt.
A Dobro je. ; Ana je dobro.
B «Hun har det» er ona je, og så det samme ord som i dobro sam.
E Dobro er «godt». Serbisk siger «hun er godt».
T Gde ideš? | Hvor skal du hen?
C Sig, at du skal hjem.
R Idem [kući]. | Jeg skal hjem.
A Kući. ; Kući idem. ; Ja idem kući.
B «Jeg går» er ét ord, for endelsen -m er «jeg». «Hjem» er også ét ord, uden «til».
E Kući er «hjem», når man er på vej. Er man der allerede, hedder det kod kuće.
T #5 Ja idem u grad. Danas je lep dan! | Jeg skal til byen. Det er en smuk dag i dag!
C Sig ja, det er varmt.
R Da, [toplo] je. | Ja, det er varmt.
A Da, danas je toplo. ; Toplo je.
B «Det» står ikke på serbisk. Ordet for «varmt» kommer før je.
E Toplo er «varmt». Je kan ikke stå først.
T Imaš li vremena za kafu? | Har du tid til en kaffe?
C Sig ja, gerne.
R [Može]! | Ja, gerne!
A Može. ; Da, može! ; Da, imam. ; Imam. ; Naravno! ; Da, naravno!
B Ét lille ord er nok. Ordret betyder det «det kan man».
E Može hører du hele tiden. Det betyder «ja, gerne» eller «det er i orden».
T #6 Znaš li gde je kafić «Kod Nade»? | Ved du, hvor caféen «Kod Nade» ligger?
C Sig nej. Spørg, hvor den er.
R Ne. [Gde] je? | Nej. Hvor er den?
A Ne znam. Gde je? ; Ne, gde je?
B «Den» udelades. Spørgeordet for sted kommer først.
E Gde er «hvor». Je viser, at det er «den».
T #7 Blizu, kraj parka. Kafa je tamo odlična. | Tæt på, ved parken. Kaffen er fremragende der.
C Spørg, om de også har kager.
R Da li imaju i [kolače]? | Har de også kager?
A Imaju li i kolače? ; Imaju li kolače?
B Begynd med da li. «Også» er i foran ordet.
E Kolače er flertal af kolač i akkusativ: det, de har.
T #8 Imaju! Torta je moja omiljena. | Ja! Lagkage er min favorit.
C Sig super. Sig, at du er sulten nu: du vil have lagkage.
R Super! [Hoću] tortu! | Super! Jeg vil have lagkage!
A Super! I ja hoću tortu! ; Odlično! Hoću tortu!
B «Jeg vil have» er ét ord. Lagkagen er det, du vil have: -u.
E Hoću er «jeg vil (have)». Torta bliver til tortu.
T #9 Ja častim! Danas je moj dan. | Jeg giver! Det er min dag i dag.
C Sig mange tak. Spørg, om I skal gå nu.
R Hvala puno! Idemo [sada]? | Mange tak! Skal vi gå nu?
A Hvala! Idemo sada? ; Hvala puno! Idemo?
B «Vi går» er idemo. Med spørgsmålstegn bliver det til «skal vi gå?».
E Sada er «nu».
Z Idemo! Kafić je otvoren do deset. | Ja, lad os gå! Caféen har åbent til ti.
! Når en serber spørger om en kaffe, betyder det en snak, ikke kun noget at drikke. Det kan godt tage en time eller to.

# kurs | Na kursu | På sprogkurset | Nastavnica | cas | Det er første dag på dit serbiskkursus. Læreren (nastavnica) siger Vi (De).
T Dobar dan! Kako se zovete? | Goddag! Hvad hedder De?
C Sig, at du hedder Kim.
R [Zovem] se Kim. | Jeg hedder Kim.
A Ja sam Kim. ; Dobar dan! Zovem se Kim. ; Dobar dan! Ja sam Kim. ; Kim. ; Ja se zovem Kim.
B Ordret «kalder mig Kim». Se kan ikke stå først, så verbet kommer før.
E Spørgsmålet har formen for De, zovete. I svaret er det «jeg», zovem.
T #4 Ja sam Vesna. Drago mi je! | Jeg er Vesna. Det glæder mig!
C Sig, at det også glæder dig.
R I meni je [drago]. | Det glæder også mig.
A Drago mi je! ; I meni!
B I betyder «også», og meni er «mig». Resten er som i drago mi je.
E Drago er «kært». I meni er «også mig».
T Odakle ste? | Hvor kommer De fra?
C Sig, at du er fra Danmark.
R Iz [Danske]. | Fra Danmark.
A Ja sam iz Danske. ; Iz Danske sam.
B To ord er nok: «fra Danmark». Efter iz skifter Danska endelse fra -a til -e.
E Danmark er Danska, men efter iz bliver det Danske.
T #5 Danska! Da li je tamo hladno? | Danmark! Er det koldt dér?
C Sig ja, om vinteren er det koldt.
R Da, [zimi] je hladno. | Ja, om vinteren er det koldt.
A Da, zimi. ; Da, hladno je zimi.
B «Om vinteren» er ét ord, lavet af zima. Det står først, og så kommer je.
E Zimi er «om vinteren».
T Koje jezike govorite? | Hvilke sprog taler De?
C Sig, at du taler dansk og engelsk.
R Govorim danski i [engleski]. | Jeg taler dansk og engelsk.
A Danski i engleski. ; Danski, engleski. ; Govorim engleski i danski. ; Ja govorim danski i engleski.
B «Jeg taler» er ét ord på -m. Sprog ender på -ski og har lille begyndelsesbogstav.
E Engleski er engelsk. Sprog skrives med lille bogstav på serbisk, ligesom på dansk.
T #6 Odlično! A Vaš srpski je već dobar. | Fremragende! Og Deres serbisk er allerede godt.
C Sig tak, men du taler kun lidt.
R Hvala, ali govorim samo [malo]. | Tak, men jeg taler kun lidt.
A Hvala. Govorim malo. ; Hvala, ali govorim malo srpski.
B «Jeg taler» er govorim. Samo er «kun».
E Malo er «lidt».
T A zašto učite srpski? | Og hvorfor lærer De serbisk?
C Sig, at du har en ven i Beograd.
R Imam prijatelja u [Beogradu]. | Jeg har en ven i Beograd.
A Imam druga u Beogradu. ; Imam drugaricu u Beogradu. ; Imam prijateljicu u Beogradu.
B «Jeg har» er imam. Personen, man har, får en endelse: prijatelj bliver prijatelja. Efter «i» får byen -u.
E Beograd bliver Beogradu efter u, når man fortæller, hvor noget er.
T #7 Lepo! Kako se zove prijatelj? | Hvor dejligt! Hvad hedder vennen?
C Sig, at han hedder Marko.
R [Zove] se Marko. | Han hedder Marko.
A On se zove Marko. ; Marko.
B «Han» udelades. Formen for «han» har ingen endelse.
E Zove se er «han hedder». Zovem se er «jeg hedder».
T #8 Kurs je ponedeljkom i sredom. | Kurset er om mandagen og om onsdagen.
C Spørg, hvad tid det begynder.
R U koliko [sati]? | Klokken hvor meget?
A Kada? ; U koliko sati počinje?
B Spørg med u + «hvor mange» + det samme ord som i «klokken er fem».
E U koliko sati er «hvad tid».
T #9 U šest. Knjiga je ovde, na stolu. | Klokken seks. Bogen er her, på bordet.
C Spørg, hvad bogen koster.
R Koliko [košta] knjiga? | Hvad koster bogen?
A Koliko košta? ; A koliko košta knjiga?
B Spørgeordet, så verbet, så tingen.
E Košta er «koster» om én ting.
T #10 Ništa! Knjiga je za Vas. | Ikke noget! Bogen er til Dem.
C Sig mange tak. Den er smuk!
R Hvala puno! [Lepa] je! | Mange tak! Den er smuk!
A Hvala! Lepa je! ; Hvala puno! Veoma je lepa!
B Knjiga er hunkøn, så «smuk» ender på -a.
E Lepa er hunkøn, fordi knjiga er hunkøn.
Z Nema na čemu. Izvolite, sedite. Počinjemo! | Selv tak. Værsgo, sæt Dem ned. Vi begynder!
! Prijatelj er en nær ven. Drug (mand) og drugarica (kvinde) er en ven eller kammerat i daglig tale.

# komsija | Novi komšija | Den nye nabo | Gospodin Petrović | stepenice | En ældre nabo står ved døren. I siger Vi (De) til hinanden.
T Dobar dan! Vi ste novi ovde? | Goddag! De er ny her?
C Sig ja, det er jeg. Sig, hvad du hedder: Kim.
R Da, [jesam]. Ja sam Kim. | Ja, det er jeg. Jeg er Kim.
A Jesam. Ja sam Kim. ; Da. Ja sam Kim. ; Da, jesam. Zovem se Kim. ; Da. Zovem se Kim.
B Det korte svar bruger den lange form af «er». Derefter kommer navnet med den korte form.
E Sam kan ikke stå alene. I et kort svar hedder det jesam.
T #3 Kim! To nije srpsko ime. Odakle ste? | Kim! Det er ikke et serbisk navn. Hvor kommer De fra?
C Sig, at du er fra Danmark.
R Ja sam iz [Danske]. | Jeg er fra Danmark.
A Iz Danske sam. ; Iz Danske.
B «Fra» er iz, og landet får -e til sidst.
E Iz har genitiv: Danska bliver til Danske.
T Petrović, drago mi je! | Petrović, det glæder mig!
C Sig, at det også glæder dig.
R I meni je [drago]. | Det glæder også mig.
A Drago mi je! ; Drago mi je. ; I meni. ; I meni je drago!
B I betyder her «også», og meni er «mig» med tryk. Resten kender du fra drago mi je.
E Drago mi je, «det glæder mig». Med tryk på personen siger man i meni je drago, «også mig».
T #4 Moja žena se zove Mira. Ona je sada na poslu. | Min kone hedder Mira. Hun er på arbejde nu.
C Spørg, hvor hun arbejder.
R [Gde] radi? | Hvor arbejder hun?
A Gde ona radi? ; A gde radi?
B «Hun» udelades. Spørgeordet for sted og så verbet.
E Gde er «hvor». Radi er «hun arbejder».
T #5 U bolnici. Ona je lekarka. A Vi? | På hospitalet. Hun er læge. Og De?
C Sig, at du arbejder på en skole.
R Ja radim u [školi]. | Jeg arbejder på en skole.
A Radim u školi. ; U školi.
B «På» en skole er u, og stedet får -i.
E Škola bliver til školi, når noget er dér.
T Na kom ste spratu? | På hvilken etage bor De?
C Sig: på anden etage.
R Na [drugom]. | På anden.
A Na drugom spratu. ; Na drugom sam spratu. ; Stanujem na drugom spratu.
B To ord er nok: «på» og «anden». Ordenstallet får endelsen -om ligesom kom i spørgsmålet.
E Drugi er «anden». Efter na om et sted får det endelsen -om. Stueetagen hedder prizemlje.
T #6 Ja sam na prvom. Da li imate decu? | Jeg bor på første. Har De børn?
C Sig nej, men du har en hund.
R Nemam, ali imam [psa]. | Nej, men jeg har en hund.
A Ne, ali imam psa. ; Nemam, ali imam jednog psa.
B «Jeg har ikke» er ét ord. Hunden er levende og får -a.
E Pas bliver til psa: et levende væsen i hankøn får -a.
T #7 Lepo! Volim pse. Da li je veliki? | Hvor dejligt! Jeg elsker hunde. Er den stor?
C Sig nej, den er lille og rolig.
R Nije, [mali] je i miran. | Nej, den er lille og rolig.
A Ne, mali je i miran. ; Nije. Mali je.
B Pas er hankøn. Je kommer efter det første tillægsord.
E Mali er «lille» i hankøn.
T #8 Dobro. A lift danas ne radi! | Godt. Og elevatoren virker ikke i dag!
C Sig, at det ikke er noget problem.
R Nije [problem]. | Det er ikke noget problem.
A To nije problem. ; Nema problema.
B «Det er ikke» er ét ord, og «noget» udelades.
E Nije problem siger man hele tiden.
T #9 Hoćete li kafu kod nas u nedelju? | Vil De have kaffe hos os på søndag?
C Sig ja tak. Spørg hvornår.
R Hoću, hvala. [Kada]? | Ja tak. Hvornår?
A Da, hvala. Kada? ; Hoću, hvala. U koliko sati?
B «Jeg vil» er svaret på hoćete li. Derefter spørgeordet for tid.
E Kada er «hvornår».
Z U četiri. Ako Vam nešto treba, tu sam! | Klokken fire. Hvis De mangler noget, er jeg her!
! Naboer hilser altid på hinanden på trappen. Et dobar dan er nok.

# dete | Koliko imaš godina? | Hvor gammel er du? | Milica | baloni | Du taler med nabopigen Milica. Til børn siger man ti (du).
T Zdravo! Ja sam Milica. A ti? | Hej! Jeg er Milica. Og du?
C Sig, at du er Kim, og spørg, hvor gammel hun er.
R Ja sam Kim. [Koliko] imaš godina? | Jeg er Kim. Hvor gammel er du?
A Ja sam Kim. Koliko godina imaš? ; Zdravo! Ja sam Kim. Koliko imaš godina? ; Kim. Koliko imaš godina?
B På serbisk spørger man «hvor mange år har du?». Spørgeordet for «hvor mange» står først.
E Koliko er «hvor mange» og «hvor meget». Man har sine år på serbisk, ligesom på fransk og italiensk.
T #3 Ti si star! Ideš li u školu? | Du er gammel! Går du i skole?
C Sig ja, men kun om onsdagen: du lærer serbisk.
R Da, [učim] srpski. | Ja, jeg lærer serbisk.
A Idem. Učim srpski. ; Da! Učim srpski.
B «Jeg lærer» er ét ord og ender på -m. Sprog står med lille bogstav.
E Učim er «jeg lærer, jeg læser på».
T Imam sedam godina. A ti? | Jeg er syv år. Og du?
C Sig nej, du arbejder.
R Ne, ja [radim]. | Nej, jeg arbejder.
A Ne, radim. ; Ne. Ja radim. ; Ne idem. Radim. ; Radim.
B Verbet er raditi, og «jeg» ender på -im. Ja tager man med, fordi man stiller sig over for hende: «jeg derimod».
E (Ja) radim er «jeg arbejder»: endelsen -m er «jeg».
T Imaš li psa? | Har du en hund?
C Sig nej, men du har en kat.
R Nemam, ali imam [mačku]. | Nej, men jeg har en kat.
A Ne, ali imam mačku. ; Nemam. Imam mačku. ; Ne, imam mačku. ; Nemam psa, ali imam mačku.
B «Har ikke» er ét ord, nemam. Katten er det, du har, så -a bliver til -u.
E Mačka er «kat». Som det, man har, står den i akkusativ: mačku.
T #4 Kako se zove? | Hvad hedder den?
C Sig, at den hedder Luna.
R [Zove] se Luna. | Den hedder Luna.
A Luna. ; Ona se zove Luna.
B «Den» udelades. Brug samme vending som om mennesker.
E Zove se er «den, han eller hun hedder».
T #5 Koje je boje? | Hvilken farve har den?
C Sig, at den er sort og hvid.
R [Crna] je i bela. | Den er sort og hvid.
A Crna i bela. ; Ona je crna i bela.
B Mačka er hunkøn, så begge farver ender på -a.
E Crna og bela er hunkøn.
T #6 Ja imam bicikl! Hoćeš da vidiš? | Jeg har en cykel! Vil du se den?
C Sig ja, og spørg, hvor den er.
R Hoću! [Gde] je? | Ja! Hvor er den?
A Da! Gde je? ; Hoću. A gde je?
B «Jeg vil» og så spørgeordet for sted.
E Gde er «hvor».
T #7 Evo ga! Crven je i nov. | Her er den! Den er rød og ny.
C Sig, at den er smuk.
R [Lep] je! | Den er smuk!
A Veoma je lep! ; Lep bicikl!
B Bicikl er hankøn, så ordet har ingen endelse.
E Lep er «smuk» i hankøn.
T #8 Mama me zove. Ručak! | Mor kalder på mig. Frokost!
C Spørg, hvad der er til frokost.
R [Šta] je za ručak? | Hvad er der til frokost?
A Šta ima za ručak? ; A šta je za ručak?
B «Der» udelades. «Til» er za.
E Šta er «hvad».
T #9 Palačinke! Volim palačinke! | Pandekager! Jeg elsker pandekager!
C Sig det samme, og sig velbekomme.
R I ja! [Prijatno]! | Også mig! Velbekomme!
A I ja volim palačinke! Prijatno! ; I ja! Ćao, Milice! Prijatno!
B «Også mig» er to korte ord. Så det, man siger før maden.
E Prijatno er «velbekomme».
T #10 Kad dolaziš opet? | Hvornår kommer du igen?
C Sig i morgen.
R [Sutra]! | I morgen!
A Dolazim sutra! ; Vidimo se sutra!
B Ét ord er nok: dagen efter i dag.
E Sutra er «i morgen».
Z Super! I ja hoću mačku! | Super! Jeg vil også have en kat!
! Spørg kun børn og nære venner om alder. Høfligt hedder det koliko imate godina.

# rastanak | Vidimo se! | Vi ses! | Jelena | zalazak | Det er aften, og du skal gå fra et besøg hos Jelena. I er blevet dus.
T Već ideš? | Går du allerede?
C Sig ja, det er sent.
R Da, [kasno] je. | Ja, det er sent.
A Kasno je. ; Da, već je kasno. ; Da. Kasno je. ; Moram, kasno je.
B «Det» har ikke noget ord på serbisk. «Er» (je) kan ikke stå først, så «sent» kommer før.
E Kasno er «sent», og rano er «tidligt».
T #3 Šteta! Napolju pada kiša. | Det er synd! Det regner udenfor.
C Sig, at det ikke er noget problem. Du har en paraply.
R Nije problem. Imam [kišobran]. | Det er ikke noget problem. Jeg har en paraply.
A Nema problema, imam kišobran. ; Imam kišobran.
B Paraplyen er en ting i hankøn, så den ændrer sig ikke.
E Kišobran kommer af kiša, «regn».
T #4 Dobro. Da li ideš peške? | Godt. Går du?
C Sig nej, du tager bussen.
R Ne, idem [autobusom]. | Nej, jeg tager bussen.
A Ne, autobusom. ; Ne, idem na autobus.
B «Med bussen» er ét ord: bussen med en endelse.
E Autobusom er «med bus».
T Hvala na poseti! | Tak for besøget!
C Sig tak for kaffen.
R Hvala na [kafi]! | Tak for kaffen!
A Hvala tebi na kafi! ; Hvala za kafu! ; Hvala na kafi.
B «Tak for» er hvala na. Det, man takker for, får en ny endelse: -a bliver til -i.
E Efter hvala na bliver kafa til kafi. Hvala za kafu hører man også i daglig tale.
T #5 I hvala za cveće! Veoma je lepo. | Og tak for blomsterne! De er meget smukke.
C Sig, at det var så lidt. Sig, at kagen er fantastisk.
R Nema na čemu! Torta je [odlična]! | Det var så lidt! Kagen er fantastisk!
A Nema na čemu. Kolač je odličan! ; Molim! Torta je odlična!
B Torta er hunkøn, så tillægsordet ender på -a.
E Odlična er «fremragende» i hunkøn.
T #6 Evo, uzmi jedno parče za sutra! | Her, tag et stykke til i morgen!
C Sig tak, hun er meget sød.
R Hvala, ti si baš [dobra]! | Tak, du er virkelig sød!
A Hvala puno! Baš si dobra! ; Hvala, ti si veoma dobra!
B «Du er» er ti si. Jelena er en kvinde, så ordet ender på -a.
E Dobra er hunkøn. Baš er «virkelig».
T Nema na čemu. Vidimo se u subotu? | Selv tak. Ses vi på lørdag?
C Sig ja, på lørdag.
R Da, u [subotu]! | Ja, på lørdag!
A U subotu! ; Da, vidimo se u subotu! ; Vidimo se u subotu! ; Može, u subotu!
B «På» om ugedage er u, og dagen får -u i stedet for -a.
E Subota er lørdag, og u subotu er «på lørdag».
T #7 Hoćeš li i ti na koncert u subotu? | Vil du også med til koncert på lørdag?
C Spørg, hvor koncerten er.
R Gde je [koncert]? | Hvor er koncerten?
A A gde je koncert? ; Gde je?
B Spørgeordet for sted, så je og tingen.
E Koncert er hankøn og har ingen endelse her.
T #8 U parku, u osam. Karta je petsto dinara. | I parken, klokken otte. En billet koster fem hundrede dinarer.
C Sig, at du gerne vil.
R [Može], rado! | Ja, gerne!
A Hoću, rado! ; Može! ; Da, rado!
B To korte ord: «det kan godt lade sig gøre» og «gerne».
E Može bruges som «ja, gerne».
T #9 Super! Piši mi kad si kod kuće! | Super! Skriv til mig, når du er hjemme!
C Sig i orden. Sig godnat.
R [Važi]. Laku noć! | Det er en aftale. Godnat!
A U redu. Laku noć! ; Dobro. Laku noć!
B Først ordet, man siger ved en aftale, så hilsenen til natten.
E Važi er «det er en aftale, okay».
Z Laku noć! | Godnat!
! Laku noć siger man kun, når man går eller skal sove. Det er ikke en hilsen, når man kommer.
`),
  ...parseTalks('A0', 'Kafić og restaurant', `
# burek | U pekari | Hos bageren | Prodavačica | pekara | Du står i et bageri om morgenen. I siger Vi (De) til hinanden.
T Dobro jutro! Izvolite? | God morgen! Hvad skulle det være?
C Hils, og bed om en burek med ost.
R Dobro jutro! Burek sa [sirom], molim. | God morgen! En burek med ost, tak.
A Burek sa sirom, molim. ; Jedan burek sa sirom, molim. ; Dobro jutro! Jedan burek sa sirom, molim. ; Dobro jutro! Burek sa sirom, molim Vas.
B Sig tingen først, så «med ost», og slut med molim. Efter «med» får osten endelsen -om.
E Sir er «ost». Efter sa bliver det til sirom. Med kød hedder det sa mesom.
T #3 Topao je, izvolite. Veliki ili mali? | Den er varm, værsgo. Stor eller lille?
C Sig en lille, tak.
R [Mali], molim. | En lille, tak.
A Jedan mali, molim. ; Mali burek, molim.
B Burek er hankøn.
E Mali er «lille» i hankøn.
T Još nešto? | Ellers andet?
C Bed om en yoghurt.
R Da, i jedan [jogurt]. | Ja, og en yoghurt.
A I jedan jogurt. ; Jedan jogurt, molim. ; Da, jedan jogurt, molim. ; I jogurt, molim. ; Da, i jogurt.
B «Også» og «og» er samme ord: i. Yoghurt er hankøn, så «en» er jedan.
E Jogurt er hankøn og en ting, så det ser ens ud, når det er det, man køber. Man drikker det til burek.
T #4 Običan ili voćni? | Naturel eller med frugt?
C Sig naturel.
R [Običan], molim. | Naturel, tak.
A Običan, hvala. ; Jedan običan, molim.
B Gentag det ord, du vil have.
E Običan er ordret «almindelig».
T #5 Imamo i kiflice. Sada su gotove! | Vi har også små horn. De er lige blevet færdige!
C Spørg, hvad de koster.
R Koliko [koštaju]? | Hvad koster de?
A A koliko koštaju? ; Koliko koštaju kiflice?
B Der er flere, så verbet ender på -ju.
E Koštaju er flertal. Om én ting er det košta.
T #6 Trideset dinara jedna. | Tredive dinarer stykket.
C Bed om to.
R [Dve], molim. | To, tak.
A Dve kiflice, molim. ; Onda dve, molim.
B Kiflica er hunkøn, og «to» har sin egen form dér.
E Dve er «to» i hunkøn.
T Za ovde ili za poneti? | Til at spise her eller tage med?
C Sig, at det er til at tage med.
R Za [poneti], hvala. | Til at tage med, tak.
A Za poneti. ; Za poneti, molim. ; Poneti, hvala.
B Gentag den halvdel af spørgsmålet, der passer.
E Poneti er «at tage med». Za ovde er «til her».
T #7 Dvesta šezdeset dinara. | To hundrede og tres dinarer.
C Giv pengene. Spørg, om I også har kaffe.
R Izvolite. Da li imate i [kafu]? | Værsgo. Har I også kaffe?
A Izvolite. Imate li i kafu? ; Evo. Da li imate kafu?
B «Har De» er imate. «Også» er i foran ordet.
E Kafa bliver til kafu: det, man har.
T #8 Nemamo, ali kafić je tu, pored. | Det har vi ikke, men caféen ligger lige ved siden af.
C Sig super, og spørg, om den er åben nu.
R Super. Da li je [otvoren] sada? | Super. Er den åben nu?
A Da li je sada otvoren? ; Super. Je li otvoren sada?
B Kafić er hankøn, så «åben» har ingen endelse.
E Otvoren er «åben» i hankøn.
T #9 Jeste, radi od sedam. | Ja, den har åbent fra klokken syv.
C Sig tak og farvel.
R Hvala. Do [viđenja]! | Tak. Farvel!
A Hvala, prijatno! ; Hvala. Prijatan dan!
B Brug den høflige afsked.
E Do viđenja er ordret «på gensyn».
Z Izvolite. Prijatno! | Værsgo. Velbekomme!
! Burek med yoghurt er en klassisk morgenmad. Bed om en halv eller en hel (ceo) portion, hvis den skæres af en rund tærte.

# restoran | U restoranu | På restaurant | Konobar | jelo | Du kommer til en restaurant om aftenen. Tjeneren siger Vi (De).
T Dobro veče! Za koliko osoba? | Godaften! Til hvor mange personer?
C Sig: til to, tak.
R Za [dvoje], molim. | Til to, tak.
A Dvoje. ; Za dvoje. ; Za dve osobe, molim. ; Za dve osobe. ; Dobro veče! Za dvoje, molim.
B Za er «til» eller «for». Om to personer bruger man et særligt ord, der ligner dva.
E Dvoje er «to» om en mand og en kvinde eller om personer i almindelighed. Za dve osobe er også rigtigt.
T #4 Ovaj sto je slobodan. Ili hoćete napolju? | Det her bord er ledigt. Eller vil I sidde ude?
C Sig ude, tak.
R [Napolju], molim. | Ude, tak.
A Napolju, hvala. ; Hoćemo napolju, molim.
B Gentag det ene af de to forslag.
E Napolju er «udenfor».
T Izvolite jelovnik. Šta želite da pijete? | Værsgo, menukortet. Hvad vil De drikke?
C Bed om en øl og en vand.
R Jedno [pivo] i jednu vodu. | En øl og en vand.
A Jedno pivo i jednu vodu, molim. ; Pivo i vodu, molim. ; Jednu vodu i jedno pivo. ; Jednu vodu i jedno pivo, molim.
B Øl er intetkøn, så «en» er jedno. Vand er hunkøn og det, du beder om, så både «en» og «vand» får -u.
E Pivo ender på -o og er intetkøn. Det ser ens ud, når det er det, man beder om.
T #5 Da li je voda s gasom ili bez? | Er vandet med eller uden brus?
C Sig uden brus.
R [Bez] gasa, molim. | Uden brus, tak.
A Bez, molim. ; Bez gasa.
B «Uden» + gas i genitiv, altså med -a.
E Bez er «uden» og har genitiv: gasa.
T A za jelo? | Og at spise?
C Bed om ćevapi og en salat.
R Ćevape i [salatu], molim. | Ćevapi og en salat, tak.
A Ćevape i jednu salatu, molim. ; Ćevapi i salata, molim. ; Ćevape i salatu. ; Jednu salatu i ćevape, molim. ; Salatu i ćevape, molim.
B Det, du bestiller, står i akkusativ. Flertal på -i får -e, og hunkøn på -a får -u.
E Salata er hunkøn. Som det, man bestiller, hedder den salatu.
T #6 Velika ili mala porcija? | Stor eller lille portion?
C Sig en stor. Du er sulten: du vil spise meget.
R [Velika]! | En stor!
A Velika, molim. ; Velika porcija, molim.
B Porcija er hunkøn, så ordet ender på -a.
E Velika er «stor» i hunkøn.
T #7 Hoćete li i luk? | Vil De også have løg?
C Sig nej tak, uden løg.
R Ne, hvala. Bez [luka]. | Nej tak. Uden løg.
A Bez luka, molim. ; Ne, bez luka, hvala.
B «Uden» har genitiv, så løget får -a.
E Luk bliver til luka efter bez.
T #8 Evo, izvolite. Hleb je još topao! | Her, værsgo. Brødet er stadig varmt!
C Sig tak. Spørg, hvad det er (peg på den røde sovs).
R Hvala. A [šta] je ovo? | Tak. Og hvad er det her?
A Hvala. Šta je ovo? ; Hvala! Šta je to?
B «Det her» er ovo. Spørgeordet om en ting kommer først.
E Šta er «hvad».
T #9 To je ajvar. Od paprike. Domaći je! | Det er ajvar. Af peberfrugt. Den er hjemmelavet!
C Spørg, om den er stærk.
R Da li je [ljut]? | Er den stærk?
A Je li ljut? ; A da li je ljut?
B «Den» udelades. Ajvar er hankøn.
E Ljut er «stærk» om mad og «vred» om mennesker.
T Da li je sve u redu? | Er alt i orden?
C Sig, at alt er meget godt.
R Sve je veoma [dobro]. | Alt er meget godt.
A Da, sve je odlično. ; Sve je odlično. ; Da, hvala. ; Da, sve je veoma dobro. ; Sve je jako dobro. ; Da, sve je u redu.
B «Alt» er sve. Verbet er ental, og «godt» ender på -o.
E Sve er intetkøn ental, derfor dobro.
T #10 Hoćete li još nešto? Kafu, kolač? | Vil De have mere? Kaffe, kage?
C Sig nej tak. Bed om regningen.
R Ne, hvala. [Račun], molim. | Nej tak. Regningen, tak.
A Ne, hvala. Račun! ; Samo račun, molim.
B Sig først nej tak, og så bare det ord, du har brug for.
E Račun er «regning».
Z Odmah! Hvala i dođite opet! | Med det samme! Tak, og kom igen!
! Ćevapi er små, grillede kødpølser. Man spiser dem med brød, løg og måske kajmak, en cremet ost.

# sladoled | Sladoled | En is | Prodavac | trafika | Du vil købe en is ved en kiosk i parken.
T Izvolite! Koji sladoled želite? | Værsgo! Hvilken is vil De have?
C Bed om chokolade.
R [Čokoladu], molim. | Chokolade, tak.
A Čokolada, molim. ; Sladoled od čokolade, molim. ; Jedan od čokolade, molim. ; Od čokolade, molim. ; Čokoladu, molim Vas.
B Sig smagen, og slut med molim. Det, du beder om, får -u i stedet for -a.
E Čokolada bliver til čokoladu, fordi det er det, du beder om. Mange siger også bare čokolada.
T Odlično! Mali ili veliki? | Fremragende! Lille eller stor?
C Sig en stor.
R [Veliki], molim. | En stor, tak.
A Veliki. ; Jedan veliki, molim. ; Veliki, molim Vas.
B Gentag det ord, der passer. Is er hankøn, så «stor» ender på -i.
E Sladoled er hankøn, derfor veliki. Det modsatte er mali.
T #3 Hoćete li još jedan ukus? Jagoda je sveža. | Vil De have en smag mere? Jordbær er frisk.
C Sig ja, også jordbær.
R Da, i [jagodu], molim. | Ja, også jordbær, tak.
A Da, čokoladu i jagodu, molim. ; Može i jagodu.
B «Også» er i. Det, du vil have, får -u.
E Jagoda bliver til jagodu.
T #4 Lep dan danas, zar ne? | Dejlig dag i dag, ikke?
C Sig ja, det er meget varmt.
R Da, veoma je [toplo]. | Ja, det er meget varmt.
A Da, toplo je. ; Jeste, veoma je toplo.
B «Det» udelades. Veoma kommer først og så je.
E Toplo er «varmt».
T #5 Juče je bilo i trideset stepeni! | I går var der hele tredive grader!
C Sig uf! Spørg, om de også har koldt vand.
R Uf! Da li imate i hladnu [vodu]? | Uf! Har De også koldt vand?
A Imate li i hladnu vodu? ; Uf! Imate li hladnu vodu?
B Voda er hunkøn: både «koldt» og «vand» får -u.
E Voda bliver til vodu: det, man har.
T #6 Imam. Mala flaša? | Ja. En lille flaske?
C Sig ja, en lille flaske. Spørg, hvad det koster i alt.
R Da. [Koliko] je to? | Ja. Hvor meget bliver det?
A Da, mala. Koliko je to? ; Da. Koliko košta?
B Spørg «hvor meget er det».
E Koliko er «hvor meget».
T Trista dinara, molim. | Tre hundrede dinarer, tak.
C Giv pengene, og sig værsgo.
R [Izvolite]. | Værsgo.
A Izvolite! ; Evo, izvolite. ; Evo. ; Hvala, izvolite.
B Det er det samme ord, som sælgeren begyndte med. Man siger det, når man rækker noget frem.
E Izvolite siger begge parter: den, der sælger, og den, der giver noget.
T #7 Evo i salvete. Sladoled se brzo topi! | Her er også en serviet. Isen smelter hurtigt!
C Sig tak. Sig, at isen er stor!
R Hvala. Sladoled je [velik]! | Tak. Isen er stor!
A Hvala! Velik je! ; Hvala. Veliki je!
B Is er hankøn. Efter «er» bruger man den korte form af «stor».
E Velik er «stor» efter «er». Foran ordet er det veliki.
T #8 Hvala. A odakle ste Vi? | Tak. Og hvor kommer De fra?
C Sig fra Danmark. Der er is dyr!
R Iz Danske. Tamo je sladoled [skup]! | Fra Danmark. Der er is dyrt!
A Ja sam iz Danske. Tamo je skup sladoled! ; Iz Danske. Sladoled je tamo skup!
B Stedet først: tamo je. Is er hankøn.
E Skup er «dyr» i hankøn.
T #9 Skup? A naš je dobar i jeftin! | Dyrt? Men vores er god og billig!
C Sig ja, den er fantastisk!
R Da, [odličan] je! | Ja, den er fantastisk!
A Jeste, odličan je! ; Da, veoma je dobar!
B Sladoled er hankøn. Je kommer efter tillægsordet.
E Odličan er «fremragende» i hankøn.
Z Hvala! Prijatno! | Tak! Velbekomme!
! Prisen er digtet. I kiosker er det godt at have kontanter: dinari.

# caj | Čaj ili kafa? | Te eller kaffe? | Jelena | sok | Du er på besøg hos Jelena. I siger ti (du) til hinanden.
T Šta želiš da piješ? Čaj ili kafu? | Hvad vil du drikke? Te eller kaffe?
C Sig te, tak.
R [Čaj], molim. | Te, tak.
A Čaj. ; Čaj, hvala. ; Može čaj. ; Može čaj, hvala. ; Želim čaj, molim.
B Nævn det, du vælger, og slut med molim. Te er hankøn og en ting, så endelsen skifter ikke.
E Čaj ser ens ud, om det er det, der smager godt, eller det, du beder om.
T #3 Imam crni i zeleni. | Jeg har sort og grøn.
C Sig den grønne.
R [Zeleni], molim. | Den grønne, tak.
A Zeleni čaj, molim. ; Može zeleni.
B Čaj er hankøn. Gentag den farve, du vil have.
E Zeleni er «den grønne» i hankøn.
T Sa šećerom? | Med sukker?
C Sig uden sukker, tak.
R Bez [šećera], molim. | Uden sukker, tak.
A Bez šećera. ; Ne, bez šećera. ; Ne, hvala. ; Ne, hvala. Bez šećera. ; Bez šećera, hvala.
B «Uden» er bez, og sukkeret får -a bagefter. Med sa fik det -om.
E Šećer bliver til šećera efter bez og til šećerom efter sa.
T #4 A mleko? Ili limun? | Og mælk? Eller citron?
C Sig citron.
R [Limun], molim. | Citron, tak.
A Može limun. ; Limun, hvala.
B Limun er en ting i hankøn og ændrer sig ikke.
E Limun er «citron».
T #5 Evo. Pazi, vruć je! | Her. Pas på, den er varm!
C Sig tak. Sig, at koppen er smuk.
R Hvala. Šolja je baš [lepa]. | Tak. Koppen er virkelig smuk.
A Hvala. Šolja je lepa! ; Hvala! Lepa šolja!
B Šolja er hunkøn. Baš er «virkelig».
E Lepa er hunkøn, fordi šolja er hunkøn.
T #6 To je bakina šolja. Veoma je stara. | Det er bedstemors kop. Den er meget gammel.
C Spørg, hvor bedstemoren bor.
R A gde [živi] baka? | Og hvor bor bedstemor?
A Gde živi tvoja baka? ; Gde je baka?
B Spørgeordet for sted, verbet for «hun bor», og så personen.
E Živi er «hun bor, hun lever».
T #7 Na selu, blizu Novog Sada. Ima kokoške! | På landet, tæt på Novi Sad. Hun har høns!
C Sig skønt! Spørg, om hun også har en hund.
R Divno! Da li ima i [psa]? | Skønt! Har hun også en hund?
A Ima li i psa? ; Divno! Ima li psa?
B «Har hun» er da li ima. Hunden er levende og får -a.
E Pas bliver til psa.
T #8 Ima dva! I jednu lenju mačku. | Hun har to! Og en doven kat.
C Spørg, om det er hendes hus på billedet.
R Je li ovo njena [kuća]? | Er det her hendes hus?
A Da li je ovo njena kuća? ; Ovo je njena kuća?
B «Er det her» er je li ovo. Huset er hunkøn: njena.
E Kuća er «hus».
T #9 Jeste! Leti smo uvek tamo. | Ja! Om sommeren er vi der altid.
C Sig, at det er et smukt hus.
R To je lepa [kuća]. | Det er et smukt hus.
A Lepa kuća! ; Kuća je lepa!
B To je og så tillægsord og ting i hunkøn.
E Kuća er hunkøn, derfor lepa.
T Hoćeš li kolač? | Vil du have en kage?
C Sig ja, gerne. Kagen er god!
R Hoću, hvala. Kolač je [dobar]! | Ja tak. Kagen er god!
A Da, hvala. Kolač je dobar! ; Može! Kolač je dobar! ; Da, hoću. Kolač je dobar! ; Hoću! Kolač je odličan! ; Hoću, hvala. Kolač je odličan!
B Svar med det samme verbum som i spørgsmålet, i formen for «jeg». Kage er hankøn, så «god» har ingen endelse.
E Kolač er hankøn, derfor dobar. Hoćeš er «vil du», og hoću er «jeg vil».
Z Drago mi je! Uzmi još jedan! | Det glæder mig! Tag en til!
! Siger du nej, bliver du tit spurgt igen. Et venligt ne mogu više, hvala (jeg kan ikke mere, tak) hjælper.

# ziveli | Živeli! | Skål! | Marko | pivo | Du sidder på en bar med Marko. I siger ti (du).
T Evo nas! Hoćeš li pivo ili vino? | Så er vi her! Vil du have øl eller vin?
C Sig, at du vil have øl.
R Hoću [pivo]. | Jeg vil have en øl.
A Pivo. ; Pivo, molim. ; Ja hoću pivo. ; Pivo, hvala. ; Može pivo.
B «Jeg vil» er hoću, ét ord. Øl er intetkøn og skifter ikke endelse.
E Pivo er intetkøn og ser ens ud i akkusativ.
T #3 Svetlo ili tamno? | Lys eller mørk?
C Sig en lys.
R [Svetlo], molim. | En lys, tak.
A Svetlo. ; Jedno svetlo, molim.
B Pivo er intetkøn, så ordet ender på -o.
E Svetlo er «lys» i intetkøn.
T #4 I ja. Dva svetla piva! | Også mig. To lyse øl!
C Spørg, om I også skal spise noget.
R Hoćemo li i [nešto] da jedemo? | Skal vi også spise noget?
A Da li imaju hranu? ; Hoćemo li i da jedemo?
B «Vil vi» er hoćemo li. «At spise» er da jedemo.
E Nešto er «noget».
T #5 Može! Sir i kulen? | Ja! Ost og krydret pølse?
C Spørg, hvad kulen er.
R [Šta] je kulen? | Hvad er kulen?
A A šta je kulen? ; Šta je to?
B Spørgeordet om en ting, så je og det nye ord.
E Šta er «hvad».
T #6 To je ljuta kobasica. Odlična je! | Det er en stærk pølse. Den er fremragende!
C Sig, at du gerne vil smage.
R [Hoću] da probam! | Jeg vil gerne smage!
A Može, hoću da probam! ; Može! Hoću da probam.
B «Jeg vil» + da + «jeg smager».
E Hoću da probam er «jeg vil smage».
T Evo. Živeli! | Værsgo. Skål!
C Sig skål.
R [Živeli]! | Skål!
A Živeli, Marko! ; Živeli. ; Živeo! ; Živeo, Marko!
B Det er det samme ord til alle. Det kommer af «at leve».
E Živeli er ordret «må vi leve». Til én mand kan man også sige živeo.
T #7 Ja volim subotu. Nema posla, nema škole! | Jeg elsker lørdag. Intet arbejde, ingen skole!
C Spørg, hvad han laver i morgen.
R Šta radiš [sutra]? | Hvad laver du i morgen?
A A šta radiš sutra? ; Šta radiš u nedelju?
B «Hvad laver du» + dagen efter i dag.
E Sutra er «i morgen».
T #8 Spavam do deset! A ti? | Jeg sover til ti! Og du?
C Sig, at du også sover.
R I ja [spavam]! | Jeg sover også!
A Spavam i ja! ; I ja!
B «Også jeg» er i ja. Verbet ender på -m.
E Spavam er «jeg sover».
T #9 A kako se to kaže na danskom? | Og hvordan siger man det på dansk?
C Sig, at man siger «skål».
R Kaže se «[skol]». | Man siger «skål».
A «Skol»! ; Mi kažemo «skol».
B «Man siger» er kaže se. Skriv det danske ord, som det lyder på serbisk.
E Serbisk skriver ord, som de lyder: å bliver til o.
T #10 Skol! Je li dobro? | Skol! Er det rigtigt?
C Ros ham: bravo, meget godt!
R [Bravo]! Veoma dobro! | Bravo! Meget godt!
A Odlično! ; Da, bravo! ; Veoma dobro!
B Det samme udråb som på dansk, og så «meget godt».
E Bravo er ens på begge sprog.
T Kakvo je pivo? | Hvordan er øllen?
C Sig, at den er kold og god.
R Hladno je i [dobro]. | Den er kold og god.
A Dobro je i hladno. ; Dobro i hladno. ; Hladno i dobro. ; Pivo je hladno i dobro. ; Odlično je. ; Dobro je.
B Begge tillægsord passer til pivo, der er intetkøn, og ender på -o. «Er» (je) kommer efter det første.
E Pivo er intetkøn, derfor dobro og hladno.
Z Naravno! Srpsko pivo! | Selvfølgelig! Serbisk øl!
! Se den anden i øjnene, når I skåler. Det er uhøfligt at lade være.
`),
  ...parseTalks('A0', 'Indkøb', `
# prodavnica | U prodavnici | I butikken | Prodavac | bundeva | Du er i den lille butik på hjørnet.
T Dobar dan! Izvolite? | Goddag! Hvad skulle det være?
C Bed om brød og mælk.
R Hleb i [mleko], molim. | Brød og mælk, tak.
A Jedan hleb i mleko, molim. ; Dobar dan! Hleb i mleko, molim. ; Mleko i hleb, molim. ; Jedan hleb i jedno mleko, molim.
B To ting med i imellem, og molim til sidst. Ingen af ordene skifter endelse: det ene er en ting i hankøn, det andet er intetkøn.
E Mleko er intetkøn og ser ens ud, når det er det, man køber.
T Beli ili crni hleb? | Hvidt eller mørkt brød?
C Sig mørkt.
R [Crni], molim. | Mørkt, tak.
A Crni. ; Crni hleb, molim. ; Crni, molim Vas. ; Crni hleb.
B Gentag det ord, der passer. Brød er hankøn, så farven ender på -i.
E Crni betyder «sort», men om brød betyder det mørkt. Beli er hvid.
T #4 Tek je stigao. Još nešto? | Det er lige kommet. Ellers andet?
C Spørg, om de har æg.
R Da li imate [jaja]? | Har De æg?
A Imate li jaja? ; Da. Da li imate jaja?
B «Har De» er imate. Æg er flertal.
E Jaja er flertal af jaje.
T #5 Imamo. Šest ili deset? | Ja. Seks eller ti?
C Sig seks.
R [Šest], molim. | Seks, tak.
A Šest jaja, molim. ; Šest je dosta.
B Gentag tallet, og sig tak.
E Šest er 6. Husk š.
T #6 A voće? Banane su danas jeftine. | Og frugt? Bananerne er billige i dag.
C Sig godt, så tre bananer.
R Dobro, [tri] banane. | Godt, tre bananer.
A Može, tri banane, molim. ; Onda tri banane.
B Efter 2, 3 og 4 ender hunkønsord på -e.
E Tri banane: efter tri får navneordet en særlig form.
T Da li želite kesu? | Vil De have en pose?
C Sig nej tak, du har en.
R Ne, hvala. [Imam]. | Nej tak. Jeg har en.
A Ne, hvala. Imam kesu. ; Ne treba, hvala. ; Ne, hvala. ; Ne treba, hvala. Imam.
B Nej tak først. Derefter er verbet «jeg har» nok, for begge ved, at det er posen.
E Imam er «jeg har». Det, man taler om, behøver ikke nævnes igen.
T #7 To je osamsto pedeset dinara. | Det bliver otte hundrede og halvtreds dinarer.
C Bed personen gentage det.
R [Koliko], molim? | Hvor meget, undskyld?
A Izvinite, koliko? ; Koliko, izvinite?
B Brug bare spørgeordet for «hvor meget» og et høfligt ord.
E Koliko er «hvor meget».
T #8 Osamsto pedeset. Tu piše, vidite? | Otte hundrede og halvtreds. Det står dér, kan De se?
C Sig, at nu forstår du.
R Aha, sada [razumem]. | Nå, nu forstår jeg.
A Da, razumem. ; Sada razumem, hvala.
B «Nu» står først, og så «jeg forstår».
E Razumem er «jeg forstår».
T Karticom ili gotovinom? | Med kort eller kontant?
C Sig med kort.
R [Karticom], molim. | Med kort, tak.
A Karticom. ; Karticom, hvala. ; Mogu li karticom?
B Gentag det ord, der passer. Endelsen -om betyder her «med».
E Kartica er «kort», og karticom er «med kort». Her er der ikke brug for ordet sa.
T #9 Ups, aparat ne radi! Imate li gotovinu? | Ups, maskinen virker ikke! Har De kontanter?
C Sig ja, værsgo: tusind dinarer.
R Da, izvolite. [Hiljadu] dinara. | Ja, værsgo. Tusind dinarer.
A Imam. Evo hiljadu dinara. ; Da, evo hiljadu dinara.
B Tallet kommer før dinara.
E Hiljadu er 1000.
Z Izvolite račun. Prijatan dan! | Værsgo, kvitteringen. Hav en god dag!
! Račun er både regningen på en restaurant og kvitteringen i en butik.

# pijaca | Kilogram jabuka | Et kilo æbler | Prodavačica | prodavac | Du køber frugt på et marked (pijaca).
T Izvolite! Sve je domaće! | Værsgo! Alt er hjemmedyrket!
C Spørg, hvad æblerne koster.
R [Koliko] koštaju jabuke? | Hvad koster æblerne?
A Pošto su jabuke? ; Koliko su jabuke? ; Dobar dan! Koliko koštaju jabuke? ; Koliko koštaju?
B Spørgeordet «hvor meget» står først. Æblerne er flere, så verbet ender på -ju.
E Koliko er «hvor meget». Košta er om én ting, koštaju om flere. På markedet siger man også pošto.
T #3 Dobro jutro, dobro jutro! Prva kupovina danas? | Godmorgen, godmorgen! Første indkøb i dag?
C Sig ja, og at markedet er smukt.
R Da! Pijaca je baš [lepa]. | Ja! Markedet er virkelig smukt.
A Da. Pijaca je lepa! ; Da! Veoma je lepa!
B Pijaca er hunkøn. Baš er «virkelig».
E Lepa er hunkøn, fordi pijaca er hunkøn.
T Sto dinara kilogram. Crvene ili zelene? | Hundrede dinarer kiloet. Røde eller grønne?
C Bed om et kilo.
R [Kilogram], molim. | Et kilo, tak.
A Jedan kilogram, molim. ; Kilo, molim. ; Jedno kilo, molim. ; Kilogram jabuka, molim. ; Kilo jabuka, molim.
B Mængden er nok, og så molim.
E Kilogram er hankøn. I daglig tale siger man kilo.
T #4 Crvene? Probajte jednu! | Røde? Smag et!
C Sig tak. Sig, at det er sødt.
R Hvala! [Slatka] je! | Tak! Det er sødt!
A Hvala. Veoma je slatka! ; Hvala! Dobra je!
B Jabuka er hunkøn. Je kommer bagefter.
E Slatka er «sød» i hunkøn.
T #5 Da, to su naše jabuke, iz Šumadije. | Ja, det er vores egne æbler fra Šumadija.
C Spørg, om det er langt væk.
R Da li je to [daleko]? | Er det langt væk?
A Je li to daleko? ; Da li je daleko?
B Et ja- eller nej-spørgsmål om et sted.
E Daleko er «langt væk».
T #6 Nije, sat vremena kolima. | Nej, en time i bil.
C Spørg, om hun også har tomater.
R Imate li i [paradajz]? | Har De også tomater?
A Da li imate i paradajz? ; Imate li paradajz?
B «Har De» + «også» + varen. Den står i ental på serbisk.
E Paradajz er «tomat» og «tomater» som vare.
T #7 Imam! Pola kilograma? | Ja! Et halvt kilo?
C Sig ja, et halvt kilo, tak.
R Da, [pola] kilograma, molim. | Ja, et halvt kilo, tak.
A Da, pola, molim. ; Može pola kilograma.
B «Halvt» kommer først, og så kilogram med -a.
E Pola er «halv».
T Hoćete li i kruške? Veoma su slatke. | Vil De også have pærer? De er meget søde.
C Sig nej tak, kun æbler.
R Ne, hvala. Samo [jabuke]. | Nej tak. Kun æbler.
A Ne, samo jabuke. ; Ne, hvala, samo jabuke. ; Samo jabuke, hvala. ; Ne, hvala.
B Nej tak først, og så «kun» + det, du vil have.
E Jabuka er ét æble, jabuke er flere. Hunkøn på -a får -e i flertal.
T #8 Dobro! Sto pedeset dinara. | Godt! Hundrede og halvtreds dinarer.
C Giv pengene. Spørg, om hun har en pose.
R Izvolite. Imate li [kesu]? | Værsgo. Har De en pose?
A Izvolite. Da li imate kesu? ; Evo. Imate li kesu?
B Værsgo, og så «har De» + det, du mangler, med -u.
E Kesa bliver til kesu.
T #9 Naravno, evo. Dolazite li opet u subotu? | Selvfølgelig, her. Kommer De igen på lørdag?
C Sig ja, hver lørdag!
R Da, svake [subote]! | Ja, hver lørdag!
A Da, dolazim! ; Da, u subotu!
B «Hver» er svake, og dagen får -e.
E Svake subote er «hver lørdag».
Z Evo, i jedna jabuka gratis! | Værsgo, og et æble gratis!
! Priserne er digtet. Kom tidligt, for mange markeder er mest i gang om formiddagen.

# majica | Crvena majica | Den røde T-shirt | Prodavačica | prelaz | Du ser på tøj i en butik. Ekspedienten siger Vi (De).
T Dobar dan! Mogu li da pomognem? | Goddag! Kan jeg hjælpe?
C Sig, at du kun kigger, tak.
R Samo [gledam], hvala. | Jeg kigger bare, tak.
A Samo gledam. ; Ne, hvala. Samo gledam. ; Hvala, samo gledam. ; Ne, samo gledam, hvala.
B «Bare» eller «kun» er samo. Verbet er gledati, og «jeg» ender på -am.
E (Ja) gledam er «jeg kigger»: endelsen -m er «jeg».
T #4 Naravno! Imamo popust danas. | Selvfølgelig! Vi har rabat i dag.
C Sig fint. Spørg, hvor stor den er.
R Odlično! [Koliki] je? | Fint! Hvor stor er den?
A Super! Koliki je popust? ; Koliki je popust?
B Spørgeordet ligner «hvor meget», men ender på -i, for popust er hankøn.
E Koliki er «hvor stor».
T #5 Dvadeset posto. Majice su tu, pantalone su tamo. | Tyve procent. T-shirts er her, bukser er der.
C Sig, at du leder efter en T-shirt.
R Tražim [majicu]. | Jeg leder efter en T-shirt.
A Tražim jednu majicu. ; Majicu, molim.
B «Jeg leder efter» er ét ord, og tingen får -u.
E Majica bliver til majicu.
T Ova majica je nova. | Den her T-shirt er ny.
C Spørg, om I har en rød.
R Da li imate [crvenu]? | Har De en rød?
A Imate li crvenu? ; Da li imate crvenu majicu? ; Imate li crvenu majicu? ; A crvenu?
B Da li gør det til et spørgsmål, og imate er «De har». Trøjen er det, man har, så farven får -u.
E Crvena er «rød» om hunkøn. Her er det det, man har, altså akkusativ: crvenu.
T #6 Imamo i plavu, zelenu i belu. | Vi har også en blå, en grøn og en hvid.
C Sig, at rød er din yndlingsfarve.
R Crvena je moja omiljena [boja]. | Rød er min yndlingsfarve.
A Moja omiljena boja je crvena. ; Volim crvenu.
B «Farve» er hunkøn: moja omiljena. Rød står først.
E Boja er «farve».
T Imamo. Koji broj nosite? | Det har vi. Hvilken størrelse bruger De?
C Sig, at du bruger medium: M.
R [Nosim] M. | Jeg bruger M.
A M, molim. ; M. ; Treba mi M. ; Moj broj je M.
B Verbet er nositi, «at have på», og «jeg» ender på -im.
E Nosim er både «jeg bærer» og «jeg går med». Broj er «nummer» og bruges om størrelser.
T Izvolite. Kabina je tamo. | Værsgo. Prøverummet er derovre.
C Sig tak. Den er smuk!
R Hvala. [Lepa] je! | Tak. Den er smuk!
A Hvala! Lepa je. ; Hvala. Majica je lepa! ; Hvala. Veoma je lepa! ; Hvala, lepa je!
B T-shirten er hunkøn, så «smuk» ender på -a. «Er» kommer efter.
E Majica er hunkøn, derfor lepa.
T #7 Dobro stoji? Ili je mala? | Passer den? Eller er den for lille?
C Sig, at den er god. Spørg, hvad den koster.
R Dobra je. Koliko [košta]? | Den er god. Hvad koster den?
A Dobro stoji. Koliko košta? ; Dobra je. A koliko košta?
B Majica er hunkøn: dobra je. Så prisen.
E Košta er «koster» om én ting.
T #8 Osamsto dinara sa popustom. | Otte hundrede dinarer med rabatten.
C Sig, at du tager den.
R [Uzimam] je! | Jeg tager den!
A Uzimam! ; Dobro, uzimam je.
B «Jeg tager» er ét ord, og «den» er je.
E Uzimam er «jeg tager». Je er her «den» i hunkøn.
T #9 Hoćete li i čarape? Tri para za dvesta. | Vil De også have sokker? Tre par for to hundrede.
C Sig nej tak, kun T-shirten.
R Ne, hvala. Samo [majicu]. | Nej tak. Kun T-shirten.
A Ne, samo majicu, hvala. ; Ne, hvala, samo majicu.
B «Kun» er samo, og tingen får -u.
E Majicu er det, du vil have: akkusativ.
Z I nije skupa! | Og den er ikke dyr!
! Majica er en T-shirt. Det betyder også «lille mor», så lad dig ikke forvirre.

# suvenir | Suvenir | En souvenir | Prodavac | kiosk | Du ser på souvenirs i en bod ved Kalemegdan.
T Dobar dan! Izvolite, gledajte slobodno! Odakle ste? | Goddag! Værsgo, se Dem bare omkring! Hvor kommer De fra?
C Sig, at du er fra Danmark.
R Ja sam [iz] Danske. | Jeg er fra Danmark.
A Iz Danske. ; Iz Danske sam. ; Dobar dan! Ja sam iz Danske.
B «Jeg er» + «fra» + landet. Landet skifter endelse efter «fra».
E Iz er «fra» om lande og byer.
T #4 O, Danska! Da li je ovo prvi put u Srbiji? | Åh, Danmark! Er det første gang i Serbien?
C Sig ja, og at Beograd er en smuk by.
R Da! Beograd je lep [grad]. | Ja! Beograd er en smuk by.
A Da. Beograd je veoma lep! ; Da, prvi put!
B Byen, så je, så tillægsord og ting i hankøn.
E Grad er «by».
T #5 Hvala! Tražite nešto za sebe ili poklon? | Tak! Leder De efter noget til Dem selv eller en gave?
C Sig en gave til din mor.
R [Poklon] za majku. | En gave til min mor.
A Tražim poklon za majku. ; Poklon za mamu.
B «Til» er za, og majka får -u.
E Poklon er «gave». Za har akkusativ: majku.
T Evo, ova šolja je veoma lepa! | Se her, den her kop er meget smuk!
C Spørg, hvad den koster.
R Koliko [košta]? | Hvad koster den?
A Koliko košta šolja? ; Koliko košta ova šolja? ; Koliko je? ; Pošto je?
B Spørgeordet først, så verbet i ental. «Den» behøver du ikke sige.
E Košta er «koster» om én ting. Om flere ting er det koštaju.
T #6 Ručni rad! Moja žena ih pravi. | Håndarbejde! Min kone laver dem.
C Sig, at hendes arbejde er smukt.
R Njen [rad] je veoma lep. | Hendes arbejde er meget smukt.
A Veoma je lepo! ; Lepo radi!
B «Hendes» er njen ved hankøn. Brug det ord, sælgeren lige sagde.
E Rad er «arbejde» om det, man laver.
T Hiljadu dinara. | Tusind dinarer.
C Sig, at det er dyrt.
R To je [skupo]. | Det er dyrt.
A Skupo je. ; Malo je skupo. ; To je malo skupo. ; Jao, skupo! ; Skupo!
B «Det» er to, og når man taler om «det», ender tillægsordet på -o.
E Skupo er «dyrt». Det modsatte er jeftino, «billigt».
T Dobro, za Vas osamsto! | Godt, for Dem otte hundrede!
C Sig, at det er i orden, og at du tager den.
R U redu, [uzimam]. | I orden, jeg tager den.
A Može, uzimam. ; U redu. ; Može! ; Dobro, uzimam. ; U redu. Uzimam.
B U redu er «i orden». Verbet er uzimati, «at tage», med -am for «jeg».
E (Ja) uzimam er «jeg tager». «Den» kan udelades.
T #7 Dobro! Hoćete li plavu ili crvenu? | Godt! Vil De have den blå eller den røde?
C Sig den blå.
R [Plavu], molim. | Den blå, tak.
A Može plava. ; Plavu šolju, molim.
B Šolja er hunkøn, og det, du vil have, får -u.
E Plavu er akkusativ af plava.
T #8 Plava, kao Dunav! Evo i mala kesa. | Blå som Donau! Her er også en lille pose.
C Sig tak. Spørg, hvor Donau er.
R Hvala. A gde je [Dunav]? | Tak. Og hvor er Donau?
A Hvala! Gde je Dunav? ; Hvala. Da li je Dunav daleko?
B «Og» er her a. Floden er hankøn.
E Dunav er Donau.
T #9 Tu, iza tvrđave. Vidite vodu? | Der, bag fæstningen. Kan De se vandet?
C Sig ja, du ser den! Den er stor!
R Da, [vidim]! Veliki je! | Ja, jeg ser den! Den er stor!
A Vidim! Veliki je! ; Da, vidim. Velik je!
B «Jeg ser» er ét ord og ender på -m.
E Vidim er «jeg ser». Dunav er hankøn: veliki.
Z Hvala! Dobro došli u Srbiju! | Tak! Velkommen til Serbien!
! Priserne er digtet. I boder og på markeder kan man godt spørge, om prisen kan blive lidt lavere. I butikker gør man det ikke.

# apoteka | U apoteci | På apoteket | Apotekarka | semafor | Du har hovedpine og går på apoteket (apoteka).
T Dobar dan. Izvolite? | Goddag. Hvad kan jeg hjælpe med?
C Sig, at du har hovedpine.
R Boli me [glava]. | Jeg har hovedpine.
A Dobar dan. Boli me glava. ; Dobar dan, boli me glava. ; Imam glavobolju.
B Serbisk siger «gør ondt mig hovedet». Det, der gør ondt, står til sidst i grundformen.
E Glava er «hoved». Det er hovedet, der gør noget, derfor nominativ. «Mig» er me.
T #3 Od kada? | Siden hvornår?
C Sig fra i morges.
R Od [jutros]. | Siden i morges.
A Od jutra. ; Boli me od jutros.
B «Siden» er od. «I morges» er ét ord, lavet af jutro.
E Jutros er «i morges».
T #4 A temperatura? | Og feber?
C Sig nej, kun hovedet.
R Nemam. Samo [glava]. | Det har jeg ikke. Kun hovedet.
A Ne, samo glava. ; Nemam temperaturu. Samo glava.
B «Jeg har ikke» er ét ord. «Kun» er samo.
E Glava er «hoved».
T #5 Da li pijete dovoljno vode? Danas je vruće. | Drikker De nok vand? Det er varmt i dag.
C Sig, at du kun drikker kaffe.
R Pijem samo [kafu]! | Jeg drikker kun kaffe!
A Ne, pijem samo kafu. ; Samo kafu!
B «Jeg drikker» er pijem. Det, man drikker, får -u.
E Kafa bliver til kafu.
T #6 Eh, kafa nije voda! Pijte vodu. | Åh, kaffe er ikke vand! Drik vand.
C Sig, at hun har ret.
R Da, imate [pravo]. | Ja, De har ret.
A U pravu ste. ; Da, u pravu ste.
B «De har» er imate. «Ret» er det samme ord som «ligeud».
E Imate pravo er «De har ret».
T Dobro. Imate li alergije? | Godt. Har De allergier?
C Sig nej, det har du ikke.
R Ne, [nemam]. | Nej, det har jeg ikke.
A Nemam. ; Nemam alergije. ; Ne, nemam alergije. ; Ne.
B «Har ikke» er ét ord, lavet af ne og imam.
E Ne + imam bliver til nemam i ét ord. Det kan godt stå alene.
T Ove tablete su dobre. Jedna ujutru, jedna uveče. | De her tabletter er gode. Én om morgenen, én om aftenen.
C Gentag for at være sikker: én om morgenen, én om aftenen?
R Jedna ujutru, jedna [uveče]? | Én om morgenen, én om aftenen?
A Jedna ujutru i jedna uveče? ; Ujutru i uveče? ; Jednu ujutru, jednu uveče?
B Gentag ordene. «Om morgenen» og «om aftenen» er ét ord hver og begynder med u.
E Uveče er «om aftenen», ujutru «om morgenen». U er vokset sammen med veče og jutro.
T #7 Tako je. I uvek u isto vreme. | Præcis. Og altid på samme tid.
C Spørg om maden: før eller efter maden?
R Pre ili [posle] jela? | Før eller efter maden?
A Posle jela? ; Pre jela?
B To små ord om tid med ili imellem og så «mad» i genitiv: jela.
E Posle er «efter» og har genitiv.
T #8 Posle jela. I puno vode! | Efter maden. Og masser af vand!
C Spørg, hvad det koster.
R U redu. [Koliko] košta? | I orden. Hvad koster det?
A Hvala. Koliko košta? ; Dobro. Koliko je to?
B «I orden», og så spørg om prisen.
E Koliko er «hvor meget».
T #9 Trista dinara. Izvolite račun. | Tre hundrede dinarer. Værsgo, kvitteringen.
C Sig tak og farvel.
R Hvala. [Prijatno]! | Tak. Farvel!
A Hvala. Do viđenja! ; Hvala, prijatan dan!
B Ordet siges før maden, men også, når man går ud af en butik.
E Prijatno bruges også som «hav det godt».
Z Tako je. Brzo ozdravite! | Sådan er det. God bedring!
! Apoteket har tit et grønt kors. På kyrillisk står der АПОТЕКА.
`),
  ...parseTalks('A0', 'Find vej', `
# gde-je | Gde je tvrđava? | Hvor er fæstningen? | Prolaznica | zindan | Du spørger en fremmed på gaden om vej.
T Da, izvolite? Treba Vam pomoć? | Ja, værsgo? Har De brug for hjælp?
C Sig undskyld, og spørg, hvor fæstningen er.
R Izvinite, gde je [tvrđava]? | Undskyld, hvor er fæstningen?
A Izvinite, gde je Kalemegdan? ; Oprostite, gde je tvrđava? ; Gde je tvrđava, molim Vas? ; Izvinite, gde je tvrđava, molim Vas?
B Den høflige undskyldning først. Derefter «hvor er» + stedet i grundform.
E Tvrđava er «fæstning», med đ. Stedet, man spørger efter, står i grundform.
T #3 Kalemegdan? Vidite li onaj park? | Kalemegdan? Kan De se parken dér?
C Sig ja, du ser parken.
R Da, [vidim] park. | Ja, jeg ser parken.
A Da, vidim. ; Vidim ga.
B «Jeg ser» ender på -m. Parken ændrer sig ikke.
E Vidim er «jeg ser».
T #4 Tvrđava je u parku. | Fæstningen ligger i parken.
C Spørg, om det er langt væk.
R Da li je [daleko]? | Er det langt væk?
A Je li daleko? ; A da li je daleko?
B Et ja- eller nej-spørgsmål: da li je + ordet.
E Daleko er «langt væk».
T Nije daleko. Samo pravo. | Det er ikke langt væk. Bare ligeud.
C Gentag: ligeud?
R [Pravo]? | Ligeud?
A Samo pravo? ; Pravo, da? ; Idem pravo? ; Znači, pravo?
B Gentag ordet for retningen. Så får du det bekræftet.
E Pravo er «ligeud». Til venstre er levo, og til højre er desno.
T Da, pet minuta. | Ja, fem minutter.
C Sig mange tak.
R Hvala [puno]! | Mange tak!
A Hvala! ; Hvala lepo! ; Hvala Vam! ; Mnogo hvala! ; Hvala Vam puno! ; Hvala mnogo!
B «Tak» først og så et ord for «meget».
E Puno betyder «meget» eller «fuldt». Hvala lepo er lige så almindeligt.
T #5 I ja idem tamo. Idemo zajedno? | Jeg skal også derhen. Skal vi følges?
C Sig ja, gerne! Sig, hvad du hedder: Kim.
R Rado! Ja [sam] Kim. | Gerne! Jeg er Kim.
A Može! Zovem se Kim. ; Hvala, rado! Ja sam Kim.
B «Gerne», og så «jeg er» + navnet.
E Sam er «jeg er».
T #6 Ja sam Sanja. Da li je ovo Vaš prvi dan ovde? | Jeg er Sanja. Er det Deres første dag her?
C Sig nej, den anden.
R Ne, [drugi]. | Nej, den anden.
A Ne, ovo je drugi dan. ; Drugi dan.
B Dag er hankøn. Det er rækketallet af «to».
E Drugi er «anden».
T #7 Evo nas! Ovo je ulaz. Lepo, zar ne? | Så er vi her! Det er indgangen. Flot, ikke?
C Sig ja, meget smukt! Spørg, om der er billet.
R Veoma lepo! Treba li [karta]? | Meget smukt! Skal man have billet?
A Da, lepo je! Da li treba karta? ; Veoma je lepo! Koliko košta karta?
B «Er nødvendig» er treba. Billetten er det, der er nødvendigt.
E Karta er «billet».
T #8 Ne, ulaz je besplatan. Muzej se plaća. | Nej, der er gratis adgang. Museet koster noget.
C Spørg, hvornår museet har åbent.
R Kada [radi] muzej? | Hvornår har museet åbent?
A Do kada radi muzej? ; Da li muzej radi sada?
B Spørgeordet for tid. Et museum «arbejder», når det har åbent.
E Radi er «arbejder» og «har åbent».
T #9 Od deset do pet. Ja idem levo. Ćao! | Fra ti til fem. Jeg skal til venstre. Hej hej!
C Sig mange tak for hjælpen. Farvel!
R Hvala na [pomoći]! Do viđenja! | Tak for hjælpen! Farvel!
A Hvala puno! Do viđenja! ; Hvala na pomoći! Ćao!
B «Tak for» er hvala na. Hjælp får -i.
E Pomoć bliver til pomoći.
Z Nema na čemu! | Selv tak!
! Begynd altid med izvinite, før du spørger. Det åbner døre.

# levo-desno | Levo ili desno? | Til venstre eller højre? | Prolaznik | biblioteka | Du leder efter biblioteket og spørger en mand på gaden.
T Dobar dan. Izgubili ste se? Šta tražite? | Goddag. Er De faret vild? Hvad leder De efter?
C Sig, at du leder efter biblioteket.
R Tražim [biblioteku]. | Jeg leder efter biblioteket.
A Dobar dan. Tražim biblioteku. ; Biblioteku. ; Izvinite, tražim biblioteku.
B Verbet er tražiti, og «efter» ligger i verbet. Det, man leder efter, får -u i stedet for -a.
E Biblioteka er hunkøn. Her er det det, du leder efter, altså akkusativ: biblioteku.
T #3 Narodnu ili gradsku? | Nationalbiblioteket eller bybiblioteket?
C Sig, at du ikke ved det. Den er stor og gammel.
R Ne znam. [Velika] je i stara. | Det ved jeg ikke. Den er stor og gammel.
A Ne znam. Stara je i velika. ; Velika je i stara.
B Biblioteka er hunkøn, så begge tillægsord ender på -a.
E Velika og stara er hunkøn.
T #4 Aha, gradska! Je li to u ulici Kneza Mihaila? | Nå, bybiblioteket! Ligger det i Knez Mihailova-gaden?
C Sig ja, du har adressen her.
R Da, evo [adresa]. | Ja, her er adressen.
A Da, imam adresu. ; Jeste. Evo adrese.
B «Her er» er ét ord, når man viser noget frem.
E Adresa er «adresse».
T Ovde desno, pa levo. | Her til højre, og så til venstre.
C Spørg, om det er langt væk.
R Da li je [daleko]? | Er det langt væk?
A Je li daleko? ; Je l' daleko? ; Je li to daleko? ; Da li je to daleko?
B Da li gør det til et spørgsmål. Derefter verbet og ordet for «langt væk».
E Daleko er «langt væk», og blizu er «tæt på».
T Ne, sasvim je blizu. Pored pošte. | Nej, det er helt tæt på. Ved siden af posthuset.
C Sig: fint, tak.
R [Odlično], hvala! | Fint, tak!
A Super, hvala! ; Dobro, hvala. ; Odlično. Hvala! ; U redu, hvala. ; Hvala!
B Et ord, der viser, at du er glad for svaret, og så tak.
E Odlično er «fremragende» og bruges hele tiden som «fint» eller «super».
T #5 Vidite li poštu? Žuta zgrada. | Kan De se posthuset? Den gule bygning.
C Sig nej. Spørg, om det er til højre.
R Ne. Da li je [desno]? | Nej. Er det til højre?
A Ne vidim. Je li desno? ; Ne vidim. Da li je desno?
B Et ja- eller nej-spørgsmål om retningen.
E Desno er «til højre».
T #6 Ne, levo! Kod semafora. | Nej, til venstre! Ved trafiklyset.
C Sig, at nu ser du den.
R Aha, sada je [vidim]! | Nå, nu ser jeg den!
A Da, vidim! ; Sada vidim!
B «Nu», så det lille «den», så «jeg ser».
E Vidim er «jeg ser». Je er her «den».
T #7 Tako je. Volite li da čitate? | Præcis. Kan De lide at læse?
C Sig ja, du elsker bøger.
R Da, volim [knjige]! | Ja, jeg elsker bøger!
A Da, veoma! ; Volim knjige!
B «Jeg elsker» + bøger i flertal: -e.
E Knjige er flertal af knjiga.
T #8 I ja! Tamo je i mali kafić. Kafa je odlična. | Det gør jeg også! Der er også en lille café. Kaffen er fremragende.
C Spørg, om biblioteket har åbent i dag.
R Da li biblioteka [radi] danas? | Har biblioteket åbent i dag?
A Radi li danas biblioteka? ; Da li danas radi biblioteka?
B En butik eller et bibliotek «arbejder», når det har åbent.
E Radi er «arbejder, har åbent».
T #9 Radi, do osam uveče. | Ja, til klokken otte om aftenen.
C Sig super. Sig tak for hjælpen.
R Super! Hvala na [pomoći]! | Super! Tak for hjælpen!
A Odlično, hvala! ; Super, hvala puno!
B «Tak for» er hvala na.
E Pomoć bliver til pomoći efter na.
Z Prijatan dan! | Hav en god dag!
! Biblioteka er et sted, hvor man låner bøger. En butik, der sælger dem, hedder knjižara.

# autobus | Na stanici | Ved stoppestedet | Studentkinja | kisna-ulica | Du står ved et stoppested. En ung kvinde siger ti (du) til dig.
T Zdravo! Treba ti pomoć? | Hej! Har du brug for hjælp?
C Spørg, hvor bus nummer 24 er.
R Gde je [autobus] dvadeset četiri? | Hvor er bus 24?
A Gde je autobus broj dvadeset četiri? ; Gde je dvadeset četiri? ; Da, gde je autobus dvadeset četiri? ; Gde je dvadesetčetvorka?
B «Hvor er» + bussen + tallet. Store tal siges ligesom på engelsk: tyve fire.
E Autobus er hankøn. Tallet kommer bagefter.
T Tu je, preko puta. Ideš u centar? | Den er der, på den anden side af gaden. Skal du til centrum?
C Sig ja, du skal til centrum.
R Da, idem u [centar]. | Ja, jeg skal til centrum.
A Da, u centar. ; Da. Idem u centar. ; Idem u centar. ; Da.
B Gentag spørgsmålet, men skift «du» ud med «jeg»: -š bliver til -m.
E U centar er «til centrum», når man er på vej. Er man der, hedder det u centru.
T #3 Imaš li kartu? | Har du en billet?
C Sig nej. Spørg, hvor du køber den.
R Nemam. Gde se [kupuje]? | Nej. Hvor køber man den?
A Ne. Gde je kiosk? ; Ne. Gde kupujem kartu?
B «Man køber» er se + verbet.
E Kupuje se er «man køber».
T #4 U Beogradu je autobus besplatan! | I Beograd er bussen gratis!
C Sig wow, det er godt!
R Stvarno? To je [odlično]! | Virkelig? Det er fantastisk!
A Super! To je dobro! ; Stvarno? Super!
B «Det er» er to je, og så ordet på -o.
E Odlično er «fantastisk» om «det».
T I ja! Idemo zajedno. | Også mig! Lad os følges ad.
C Sig super, tak.
R [Super], hvala! | Super, tak!
A Super! Hvala! ; Odlično, hvala! ; Može, hvala! ; Hvala! ; Super!
B To små ord er nok.
E Super bruger alle aldre i Serbien.
T #5 Kako se zoveš? | Hvad hedder du?
C Sig, at du hedder Kim. Spørg: og du?
R Zovem se Kim. A [ti]? | Jeg hedder Kim. Og du?
A Ja sam Kim. A ti? ; Kim. A ti?
B «Jeg hedder» er to ord. «Og du?» begynder med a.
E Ti er «du».
T #6 Milena. Studiram muziku. Ti nisi odavde? | Milena. Jeg læser musik. Du er ikke herfra?
C Sig nej, du er fra Danmark. Du er turist.
R Ne, ja sam iz [Danske]. | Nej, jeg er fra Danmark.
A Nisam, ja sam iz Danske. ; Ne. Iz Danske sam.
B «Fra» har genitiv: -e.
E Iz Danske er «fra Danmark».
T #7 Super! Šta hoćeš da vidiš u centru? | Super! Hvad vil du se i centrum?
C Sig museet og fæstningen.
R Muzej i [tvrđavu]. | Museet og fæstningen.
A Hoću da vidim muzej i tvrđavu. ; Tvrđavu i muzej.
B Det, man vil se, er akkusativ. Kun hunkøn ændrer sig: -u.
E Tvrđava bliver til tvrđavu.
T #8 Muzej je danas zatvoren. Ponedeljak je! | Museet er lukket i dag. Det er mandag!
C Sig øv. Så kun fæstningen.
R Šteta. Onda [samo] tvrđavu. | Ærgerligt. Så kun fæstningen.
A Šteta! Onda samo tvrđava. ; Šteta. Onda idem na tvrđavu.
B «Øv» er ét ord, «så» er onda.
E Samo er «kun».
T #9 Tvrđava je najlepša uveče. | Fæstningen er smukkest om aftenen.
C Spørg, hvor du skal stå af.
R Gde [silazim]? | Hvor skal jeg af?
A A gde silazim? ; Gde treba da siđem?
B «Jeg står af» er ét ord, der ender på -m.
E Silazim er «jeg står af».
Z Evo ga, ide! | Der er den, den kommer!
! Linjen og nummeret er digtet. Et stoppested hedder stanica, og den store busstation hedder autobuska stanica.

# taksi | Taksi | Taxa | Taksista | semafor | Du sætter dig ind i en taxa.
T Dobar dan! Gde idemo? | Goddag! Hvor skal vi hen?
C Sig til hotellet, tak.
R Do [hotela], molim. | Til hotellet, tak.
A U hotel, molim. ; Do hotela, molim Vas. ; Dobar dan! Do hotela, molim. ; Dobar dan! U hotel, molim.
B Do er «hen til». Hankøn får -a bagefter.
E Hotel bliver til hotela efter do. U hotel, «ind på hotellet», kan man også sige.
T Koji hotel? | Hvilket hotel?
C Sig, at hotellet er i centrum.
R Hotel je u [centru]. | Hotellet er i centrum.
A U centru je. ; Hotel u centru. ; U centru. ; Hotel je u centru grada.
B Hotellet ligger et sted, så efter u får stedet endelsen -u.
E Centar er «centrum». Om et sted, hvor noget er, hedder det u centru, og a’et falder ud.
T #3 Centar je velik! Koja ulica? | Centrum er stort! Hvilken gade?
C Sig, at her er adressen.
R Evo, ovde je [adresa]. | Se, her er adressen.
A Evo adrese. ; Evo, imam adresu.
B «Her er» og så ordet, der ligner det danske.
E Adresa er «adresse».
T #4 Aha, znam. Dobar hotel! Je li ovo Vaš prvi put ovde? | Nå, det kender jeg. Et godt hotel! Er det Deres første gang her?
C Sig ja. Spørg, hvor længe I skal køre.
R Da. Koliko [minuta] do hotela? | Ja. Hvor mange minutter er der til hotellet?
A Da. Da li je daleko? ; Da. Koliko je daleko hotel?
B «Hvor mange» + minutter med -a + «til hotellet».
E Minuta er genitiv flertal: «minutter».
T #5 Dvadeset. Gužva je, petak je! | Tyve. Der er trængsel, det er fredag!
C Sig, at det ikke er noget problem. Du har tid.
R Nije problem, imam [vremena]. | Det er ikke noget problem, jeg har tid.
A Nema problema, imam vremena. ; U redu, imam vremena.
B «Jeg har tid» har tid i genitiv: -na.
E Vremena er genitiv af vreme.
T #6 Odlično. Vidite, ono je Narodna skupština. | Fint. Se, det dér er parlamentet.
C Sig, at det er en stor bygning.
R To je velika [zgrada]! | Det er en stor bygning!
A Velika zgrada! ; Lepa zgrada!
B Zgrada er hunkøn: velika.
E Zgrada er «bygning».
T #7 Da li Vam smeta muzika? | Generer musikken Dem?
C Sig nej. Musikken er god!
R Ne, muzika je [dobra]! | Nej, musikken er god!
A Ne. Muzika je odlična! ; Ne, dobra je!
B Muzika er hunkøn: -a.
E Dobra er hunkøn.
T #8 To je moja ćerka! Ona peva. | Det er min datter! Hun synger.
C Sig bravo! Spørg, hvad hun hedder.
R Bravo! Kako se [zove]? | Bravo! Hvad hedder hun?
A Stvarno? Kako se zove? ; Bravo! Kako se ona zove?
B «Hun hedder» er zove se. Spørgeordet er kako.
E Zove er formen for «han, hun».
T #9 Sofija. Zapamtite to ime! | Sofija. Husk det navn!
C Sig, at det er et smukt navn.
R Lepo [ime]! | Et smukt navn!
A To je lepo ime! ; Ime je lepo.
B Navn er intetkøn, så «smuk» ender på -o.
E Ime er «navn» og intetkøn.
T Evo, stigli smo. Osamsto dinara. | Så er vi her. Otte hundrede dinarer.
C Giv pengene, sig værsgo, og bed om en kvittering.
R Izvolite. [Račun], molim. | Værsgo. En kvittering, tak.
A Izvolite. Račun, molim Vas. ; Izvolite. I račun, molim. ; Izvolite. Mogu li da dobijem račun?
B Ræk pengene frem med izvolite, og nævn så det, du vil have.
E Račun er kvittering eller regning. Det er hankøn og en ting, så det skifter ikke.
Z Hvala, prijatno! | Tak, hav det godt!
! Prisen er digtet. Brug en taxa med taxameter eller en app, og spørg om prisen, før du kører fra lufthavnen.

# karta | Jednu kartu, molim | En billet, tak | Blagajnik | muzej | Du køber billet ved skranken på et museum.
T Dobar dan, izvolite. | Goddag, hvad skulle det være?
C Bed om to billetter.
R Dve [karte], molim. | To billetter, tak.
A Dobar dan. Dve karte, molim. ; Dobar dan! Dve karte, molim. ; Dve karte, molim Vas.
B Billet er hunkøn, så «to» er dve. Efter to får ordet -e.
E Karta bliver til karte efter dve, tri og četiri.
T #3 Za izložbu ili za ceo muzej? | Til udstillingen eller hele museet?
C Sig til hele museet.
R Za ceo [muzej]. | Til hele museet.
A Za ceo muzej, molim. ; Ceo muzej, molim.
B Gentag det sidste forslag med «til» foran.
E Za har akkusativ. Muzej ændrer sig ikke.
T Da li ste student? | Er De studerende?
C Sig nej, det er du ikke.
R Ne, [nisam]. | Nej, det er jeg ikke.
A Nisam. ; Ne. ; Nisam student. ; Ne, nisam student.
B «Er ikke» for «jeg» er ét ord, lavet af ni og sam.
E Nisam kan godt stå alene, selv om sam ikke kan.
T #4 Onda hiljadu dinara. | Så bliver det tusind dinarer.
C Spørg, om du kan betale med kort.
R Može li [karticom]? | Går det med kort?
A Da li može karticom? ; Mogu li da platim karticom?
B «Går det?» er može li. «Med kort» er ét ord.
E Karticom er «med kort».
T #5 Može. Evo karte i mapa. | Ja. Her er billetterne og et kort.
C Sig tak. Spørg, om mapperne er på engelsk.
R Hvala. Da li je mapa na [engleskom]? | Tak. Er kortet på engelsk?
A Hvala. Je li mapa na engleskom? ; Hvala. Imate li mapu na engleskom?
B Mapa er hunkøn. «På engelsk» er na + sproget med -om.
E Na engleskom er «på engelsk».
T #6 Jeste. Torbu ostavite tamo, molim. | Ja. Lad venligst tasken stå derovre.
C Spørg, om du også må tage billeder.
R U redu. Smem li da [slikam]? | I orden. Må jeg tage billeder?
A Dobro. Da li smem da slikam? ; U redu. Mogu li da slikam?
B «Må jeg» er smem li. Derefter da og «jeg fotograferer».
E Slikam er «jeg tager billeder».
T #7 Smete, ali bez blica. | Ja, men uden blitz.
C Spørg, hvor elevatoren er.
R Dobro. Gde je [lift]? | Godt. Hvor er elevatoren?
A A gde je lift? ; U redu. Gde je lift?
B Spørgeordet for sted og så tingen.
E Lift er «elevator».
T #8 Lift ne radi danas, žao mi je. Stepenice su desno. | Elevatoren virker ikke i dag, desværre. Trappen er til højre.
C Sig, at det ikke er noget problem.
R [Nije] problem. | Det er ikke noget problem.
A Nema problema. ; U redu, nije problem.
B «Er ikke» er ét ord.
E Nije er «er ikke».
T #9 A za decu imamo i vodiča. Imate li decu? | Og til børn har vi også en guide. Har De børn?
C Sig ja, et barn. Det er lille.
R Da, [jedno] dete. Malo je. | Ja, et barn. Det er lille.
A Imam jedno malo dete. ; Da, jedno. Malo je.
B Barn er intetkøn, så «et» og «lille» ender på -o.
E Jedno er «et» i intetkøn.
T Muzej radi do šest. | Museet har åbent til klokken seks.
C Spørg, hvor indgangen er.
R Gde je [ulaz]? | Hvor er indgangen?
A Hvala. Gde je ulaz? ; Dobro. Gde je ulaz? ; A gde je ulaz?
B «Hvor er» + stedet i grundform.
E Ulaz er «indgang», og izlaz er «udgang». U er ind, og iz er ud.
Z Tu, levo. Počnite od prvog sprata. Prijatan obilazak! | Der, til venstre. Begynd på første sal. God rundtur!
! Om et museum eller en butik siger man radi, «arbejder», når det har åbent. Åbningstiden her er digtet.
`),
  ...parseTalks('A0', 'Hotel og bolig', `
# hotel | U hotelu | På hotellet | Recepcionerka | hotel | Du kommer til dit hotel. Receptionisten siger Vi (De).
T Dobro veče! Dobro došli! | Godaften! Velkommen!
C Hils, og sig, at du har en reservation.
R Dobro veče! Imam [rezervaciju]. | Godaften! Jeg har en reservation.
A Dobro veče. Imam rezervaciju. ; Dobro veče! Ja imam rezervaciju. ; Hvala! Imam rezervaciju.
B «Jeg har» er ét ord. Det, du har, får -u i stedet for -a.
E Rezervacija er hunkøn. Her er det det, du har, altså rezervaciju.
T Na koje ime? | I hvilket navn?
C Sig navnet: Kim Hansen.
R [Na] ime Kim Hansen. | I navnet Kim Hansen.
A Kim Hansen. ; Ja sam Kim Hansen. ; Zovem se Kim Hansen. ; Na Kim Hansen.
B Brug den samme præposition som i spørgsmålet, og så ime og navnet.
E Na ime er «i navnet». Dansk siger «i», men serbisk siger na, «på».
T #4 Da, tu ste. Dve noći? | Ja, De er her. To nætter?
C Sig nej, tre nætter.
R Ne, [tri] noći. | Nej, tre nætter.
A Ne, tri. ; Tri noći.
B Ret tallet. Nat ender på -i efter tallet.
E Tri er 3. Noć bliver til noći.
T #5 Tri, u redu. Hoćete li sobu na ulicu ili na dvorište? | Tre, i orden. Vil De have et værelse mod gaden eller mod gården?
C Sig gården: der er roligt.
R Na [dvorište], molim. | Mod gården, tak.
A Na dvorište. Tamo je mirno. ; Može na dvorište.
B Gentag forslaget med na foran.
E Dvorište er «gård» og intetkøn.
T Soba broj pet. Pasoš, molim. | Værelse nummer fem. Passet, tak.
C Giv passet, og sig værsgo.
R [Izvolite], pasoš. | Værsgo, passet.
A Izvolite. ; Izvolite pasoš. ; Evo, izvolite. ; Evo pasoša.
B Det er det ord, man altid siger, når man rækker noget frem.
E Izvolite er den høflige form af «værsgo».
T #6 Hvala. Evo ključ. Lift je desno. | Tak. Her er nøglen. Elevatoren er til højre.
C Spørg, om der er internet på værelset.
R Ima li [internet] u sobi? | Er der internet på værelset?
A Da li u sobi ima interneta? ; Da li ima internet?
B «Er der» er ima li. «På værelset» er u + -i.
E Internet er hankøn og ens på begge sprog.
T #7 Ima, lozinka je na stolu. | Ja, koden ligger på bordet.
C Spørg, om der er en restaurant tæt på.
R Ima li blizu neki [restoran]? | Er der en restaurant tæt på?
A Ima li restoran blizu? ; Gde je restoran?
B «Er der» er ima li. «En eller anden» er neki.
E Restoran er hankøn.
T #8 Jeste, na uglu. Kuhinja radi do jedanaest. | Ja, på hjørnet. Køkkenet har åbent til elleve.
C Sig super, du er meget sulten: du vil spise nu.
R Super! Hoću da [jedem]! | Super! Jeg vil gerne spise!
A Odlično! Hoću da jedem. ; Super, hvala!
B «Jeg vil» + da + «jeg spiser».
E Jedem er «jeg spiser».
T #9 Probajte sarmu! Moja preporuka. | Prøv sarma! Det er min anbefaling.
C Spørg, hvad sarma er.
R [Šta] je sarma? | Hvad er sarma?
A A šta je sarma? ; Šta je to?
B Spørgeordet om en ting, så je og ordet.
E Šta er «hvad».
T #10 Meso i pirinač u kupusu. Domaće! | Kød og ris i kålblade. Hjemmelavet!
C Sig, at det lyder godt. Spørg, hvornår der er morgenmad.
R Odlično! A kada je [doručak]? | Fremragende! Og hvornår er der morgenmad?
A Super! Kada je doručak? ; Dobro. A kada je doručak?
B Spørgeordet for tid, så je og måltidet om morgenen.
E Doručak er «morgenmad».
T Doručak je od sedam do deset. | Morgenmaden er fra syv til ti.
C Sig tak og godnat.
R Hvala. Laku [noć]! | Tak. Godnat!
A Hvala, laku noć! ; Hvala! Laku noć! ; Hvala lepo. Laku noć!
B Tak først. Godnat er to ord, og det sidste betyder «nat».
E Noć er hunkøn, selv om det ender på en konsonant. Laku noć siger man, når man går i seng.
Z Laku noć! | Godnat!
! Når man kommer til et hotel, skal det melde dig til politiet. Derfor beder de om passet.

# topla-voda | Nema tople vode | Der er ikke noget varmt vand | Recepcioner | soba | Du ringer til receptionen fra dit værelse.
T Recepcija, izvolite? | Receptionen, hvad kan jeg hjælpe med?
C Sig, at du har et problem.
R Imam [problem]. | Jeg har et problem.
A Dobar dan. Imam problem. ; Dobro veče. Imam problem. ; Dobar dan, imam problem. ; Izvinite, imam problem.
B «Jeg har» + tingen. Den er hankøn og en ting, så den skifter ikke.
E Problem hedder det samme på begge sprog.
T Kakav problem? | Hvad slags problem?
C Sig, at der ikke er varmt vand.
R [Nema] tople vode. | Der er ikke varmt vand.
A Nemam toplu vodu. ; Nema vode. ; Nema tople vode u sobi. ; Voda nije topla. ; Voda je hladna.
B «Der er ikke» er ét ord på serbisk. Det, der mangler, får -e i stedet for -a.
E Nema er «der er ikke», og ima er «der er». Efter nema bliver topla voda til tople vode.
T #3 Od kada nema vode? | Hvor længe har der ikke været vand?
C Sig siden i morges.
R Od [jutros]. | Siden i morges.
A Od jutra. ; Od jutros nema tople vode.
B «Siden» er od, og «i morges» er ét ord.
E Jutros er «i morges».
T #4 A hladna voda? | Og det kolde vand?
C Sig, at der er koldt vand.
R Hladna voda [radi]. | Det kolde vand virker.
A Ima hladne vode. ; Hladna je u redu.
B Ting «arbejder», når de virker.
E Radi er «virker, arbejder».
T Koja soba, molim? | Hvilket værelse?
C Sig værelse nummer otte.
R Soba broj [osam]. | Værelse nummer otte.
A Osam. ; Broj osam. ; Soba osam. ; To je soba broj osam.
B «Værelse» + «nummer» + tallet.
E Osam er 8, og sedam er 7.
T #5 Osam, dobro. Da li je bojler uključen? Crveno svetlo? | Otte, godt. Er vandvarmeren tændt? Et rødt lys?
C Spørg, hvor vandvarmeren er.
R A gde je [bojler]? | Og hvor er vandvarmeren?
A Gde je bojler? ; Ne znam. Gde je bojler?
B Brug det ord, receptionisten lige sagde.
E Bojler er «vandvarmer».
T #6 U kupatilu, iznad vrata. | På badeværelset, over døren.
C Sig, at du ser den. Der er ikke noget lys.
R Vidim ga. Nema [svetla]. | Jeg ser den. Der er ikke noget lys.
A Da, vidim. Nema svetla. ; Vidim. Svetlo ne radi.
B «Der er ikke» er nema, og lyset får -a.
E Nema har genitiv: svetlo bliver til svetla.
T #7 Aha! Pritisnite dugme, molim. | Aha! Tryk på knappen, tak.
C Sig et øjeblik … Nu er der et rødt lys!
R Momenat … Sada je [crveno]! | Et øjeblik … Nu er den rød!
A Sada ima svetla! ; Momenat. Da, sada je crveno!
B «Lys» er intetkøn, så farven ender på -o.
E Crveno er «rød» i intetkøn.
T #8 Odlično! Za trideset minuta ima tople vode. | Fint! Om tredive minutter er der varmt vand.
C Sig tak. Bed også om et håndklæde.
R Hvala! Treba mi i jedan [peškir]. | Tak! Jeg mangler også et håndklæde.
A Hvala! Imate li i peškir? ; Hvala. I jedan peškir, molim.
B «Jeg mangler» er treba mi. Ét: tingen er hankøn.
E Peškir er «håndklæde».
T #9 Naravno. Veliki ili mali? | Selvfølgelig. Et stort eller et lille?
C Sig et stort.
R [Veliki], molim. | Et stort, tak.
A Jedan veliki, molim. ; Veliki, hvala.
B Peškir er hankøn.
E Veliki er «stor» i hankøn.
Z Odmah dolazimo! Izvinite za problem. | Vi kommer med det samme! Undskyld ulejligheden.
! Nema er et af de nyttigste ord på serbisk: nema problema, nema na čemu, nema vode.

# sifra | Lozinka | Adgangskoden | Domaćin | soba | Du har lejet et værelse hos Nikola. I siger ti (du).
T Evo, ovo je tvoja soba. | Her, det er dit værelse.
C Sig, at værelset er smukt.
R Soba je veoma [lepa]! | Værelset er meget smukt!
A Soba je lepa! ; Lepa je! ; Lepa soba! ; Veoma je lepa! ; Soba je odlična!
B Værelse er hunkøn, så «smuk» ender på -a.
E Soba er hunkøn, derfor lepa.
T Hvala! Treba ti još nešto? | Tak! Mangler du andet?
C Spørg, hvad koden til internettet er.
R Koja je [lozinka] za internet? | Hvad er koden til internettet?
A Koja je šifra za internet? ; Koja je lozinka? ; Koja je šifra? ; Koja je lozinka za vaj-faj? ; Koja je šifra za vaj-faj?
B Serbisk spørger «hvilken er koden?». Spørgeordet passer til koden, der er hunkøn.
E Lozinka er «adgangskode». Mange siger også šifra.
T #3 Kuhinja je desno. Sve je tvoje: kafa, čaj, šećer. | Køkkenet er til højre. Det hele er dit: kaffe, te, sukker.
C Sig mange tak. Spørg, om der også er mælk.
R Hvala puno! Ima li i [mleka]? | Mange tak! Er der også mælk?
A Hvala! Da li ima i mleka? ; Hvala puno! Ima li mleko?
B «Er der» er ima li, og mælken får -a.
E Mleko bliver til mleka: «noget mælk».
T #4 Ima, u frižideru. | Ja, i køleskabet.
C Spørg, om der er en butik i nærheden.
R Ima li blizu neka [prodavnica]? | Er der en butik tæt på?
A Da li je neka prodavnica blizu? ; Gde je prodavnica?
B «Er der» er ima li. «En eller anden» er neka i hunkøn.
E Prodavnica er «butik» og hunkøn.
T #5 Jeste, preko puta. Radi do deset. | Ja, på den anden side af gaden. Den har åbent til ti.
C Sig fint.
R [Odlično]! | Fint!
A Super! ; Dobro, hvala!
B Ét ord, og det ender på -o.
E Odlično er «fremragende, fint».
T Tu je, na papiru. Duga je! | Den står der, på papiret. Den er lang!
C Spørg, hvor badeværelset er.
R A gde je [kupatilo]? | Og hvor er badeværelset?
A Gde je kupatilo? ; Hvala. A gde je kupatilo? ; Hvala. Gde je kupatilo? ; Gde je toalet?
B A skifter til et nyt spørgsmål. Derefter «hvor er» + rummet.
E Kupatilo er badeværelset i et hjem. På café spørger man efter toalet.
T #6 Druga vrata levo. Čisti peškiri su tamo. | Anden dør til venstre. Der ligger rene håndklæder.
C Sig tak. Sig, at koden ikke virker.
R Hvala. Lozinka ne [radi]. | Tak. Koden virker ikke.
A Hvala! Ali lozinka ne radi. ; Hvala. Internet ne radi.
B «Ikke» står foran verbet. Ting «arbejder», når de virker.
E Ne radi er «virker ikke».
T #7 Pazi, ovo nije nula, ovo je slovo O. | Pas på, det er ikke et nul, det er bogstavet O.
C Sig nå! Sig, at nu virker det.
R Aha! Sada [radi]! | Nå! Nu virker det!
A Da, sada radi! ; Sada je dobro!
B «Nu» + «virker».
E Radi er «virker».
T #8 Super. Evo i ključevi: mali i veliki. Mali je za ulaz. | Super. Her er også nøglerne: en lille og en stor. Den lille er til indgangen.
C Spørg, om den store er til lejligheden.
R A veliki je za [stan]? | Og den store er til lejligheden?
A Veliki je za stan? ; Da li je veliki za stan?
B «Til» er za. Boligen er hankøn og ændrer sig ikke.
E Stan er «lejlighed».
T #9 Tako je! U gradu ima mnogo dobrih restorana. Pitaj me sve! | Præcis! Der er mange gode restauranter i byen. Spørg mig om alt!
C Sig tak. I morgen. Nu vil du sove.
R Hvala! Sutra. Sada hoću da [spavam]. | Tak! I morgen. Nu vil jeg sove.
A Hvala, sutra! ; Hvala! Sada idem da spavam.
B «Nu», «jeg vil» + da + «jeg sover».
E Spavam er «jeg sover».
Z Naravno! Laku noć! | Selvfølgelig! Godnat!
! Hjemme tager mange serbere skoene af ved døren og giver gæster hjemmesko, papuče.
`),
  ...parseTalks('A0', 'Familie og hverdag', `
# porodica | Moja porodica | Min familie | Jelena | kuca | Du viser Jelena et billede af din familie. I siger ti (du).
T Ko je ovo? | Hvem er det?
C Sig, at det er din mor.
R Ovo je moja [majka]. | Det er min mor.
A To je moja majka. ; Moja majka. ; Ovo je moja mama. ; To je moja mama. ; Moja mama.
B «Det her er» + «min» + personen. Mor er hunkøn, så «min» ender på -a.
E Majka er «mor». I daglig tale siger man mama.
T Lepa je! A ovo? | Hun er smuk! Og det her?
C Sig, at det er din bror. Han er læge.
R To je moj brat. On je [lekar]. | Det er min bror. Han er læge.
A Moj brat. On je lekar. ; Ovo je moj brat. On je lekar. ; To je moj brat. Lekar je. ; To je moj brat. On je doktor.
B Bror er hankøn, så «min» har ingen endelse. «Læge» står uden noget ord for «en».
E Lekar er «læge». Man siger også doktor i daglig tale.
T #3 A gde radi? | Og hvor arbejder han?
C Sig, at han arbejder på et hospital i København.
R Radi u [bolnici] u Kopenhagenu. | Han arbejder på et hospital i København.
A U bolnici u Kopenhagenu. ; On radi u bolnici.
B To steder: u + -i og u + -u.
E Bolnica bliver til bolnici.
T Imaš li i sestru? | Har du også en søster?
C Sig ja, du har to søstre.
R Da, imam [dve] sestre. | Ja, jeg har to søstre.
A Da, dve. ; Imam dve sestre. ; Da. Imam dve sestre. ; Imam dve.
B Søster er hunkøn. «To» har en særlig form til hunkøn.
E Dve bruges om hunkøn, dva om hankøn og intetkøn. Sestra bliver til sestre efter to.
T #4 Dve! Jesu li starije ili mlađe? | To! Er de ældre eller yngre?
C Sig, at den ene er ældre, og den anden er yngre.
R Jedna je starija, a druga je [mlađa]. | Den ene er ældre, og den anden er yngre.
A Jedna starija i jedna mlađa. ; Jedna je starija, druga je mlađa.
B «Den ene …, den anden …»: jedna je …, a druga je …
E Mlađa er «yngre» i hunkøn.
T #5 A ko je ova beba? | Og hvem er babyen her?
C Sig, at det er din søsters barn.
R To je dete moje [sestre]. | Det er min søsters barn.
A Dete moje sestre. ; To je beba moje sestre.
B «Min søsters» er genitiv: moje + søster med -e. Det kommer efter barnet.
E Sestra bliver til sestre: genitiv.
T #6 Slatka je! Kako se zove? | Hun er sød! Hvad hedder hun?
C Sig, at hun hedder Ema. Hun er et år.
R Zove se Ema. Ima jednu [godinu]. | Hun hedder Ema. Hun er et år.
A Ema. Ima godinu dana. ; Zove se Ema. Ona ima jednu godinu.
B Alder siger man med «har». Et år er akkusativ: -u.
E Godina bliver til godinu efter jednu.
T #7 I tvoj tata? Nije na slici. | Og din far? Han er ikke på billedet.
C Sig, at far tager billedet!
R Tata [slika]! | Far tager billedet!
A Moj tata slika! ; On slika!
B «Han tager billeder» er ét verbum uden endelse efter stammen.
E Slika er «han fotograferer» og også «billede».
T #8 Ha! Moj tata isto! A čiji je pas? | Ha! Det gør min far også! Og hvis er hunden?
C Sig, at det er jeres hund. Han er gammel.
R To je naš [pas]. Star je. | Det er vores hund. Den er gammel.
A Naš je. Star je. ; To je naš stari pas.
B «Vores» er naš i hankøn. Je kommer efter «gammel».
E Pas er «hund» og hankøn.
T #9 Lepi ste svi! Nedostaju ti? | I er alle sammen smukke! Savner du dem?
C Sig ja, meget. Spørg: og din familie?
R Da, mnogo. A tvoja [porodica]? | Ja, meget. Og din familie?
A Da, veoma. A tvoja porodica? ; Da. A gde je tvoja porodica?
B «Og din» er a tvoja i hunkøn.
E Porodica er «familie».
T #10 Moja je u Nišu. Idem tamo za vikend. | Min er i Niš. Jeg tager derned i weekenden.
C Sig, at det er dejligt. Spørg, om hun har en bror.
R Lepo! Imaš li [brata]? | Dejligt! Har du en bror?
A To je lepo! Da li imaš brata? ; Lepo! Imaš li i ti brata?
B En person i hankøn får -a i akkusativ.
E Brat bliver til brata.
Z Velika porodica! | En stor familie!
! Fætre og kusiner kalder man tit brat og sestra, så en serber kan have mange brødre.

# posao | Šta radiš? | Hvad laver du? | Marko | novi-beograd | Marko spørger, hvad du laver. I siger ti (du).
T Šta radiš u Danskoj? | Hvad laver du i Danmark?
C Sig, at du arbejder på en skole.
R Radim u [školi]. | Jeg arbejder på en skole.
A Ja radim u školi. ; U školi. ; U školi radim.
B Verbet er raditi, og «jeg» ender på -im. Efter u om et sted får skolen -i i stedet for -a.
E Škola bliver til školi, når man fortæller, hvor man er eller arbejder.
T #3 Ti si nastavnik? Koji predmet? | Er du lærer? Hvilket fag?
C Sig engelsk og musik.
R [Engleski] i muziku. | Engelsk og musik.
A Engleski i muzika. ; Radim engleski i muziku.
B Sproget ender på -ski. Musik får -u.
E Engleski er «engelsk». Muzika bliver til muziku.
T #4 Koliko dece ima u razredu? | Hvor mange børn er der i klassen?
C Sig fireogtyve. De er søde.
R Dvadeset [četiri]. Dobri su! | Fireogtyve. De er søde!
A Dvadeset četvoro. ; Ima dvadeset četiri.
B Tieren først, og så eneren.
E Četiri er 4. Husk č.
T Zanimljivo! Da li voliš svoj posao? | Spændende! Kan du lide dit arbejde?
C Sig ja, det er et godt arbejde.
R Da, to je dobar [posao]. | Ja, det er et godt arbejde.
A Da, volim. ; Volim. To je dobar posao. ; Da. To je dobar posao. ; Da, posao je dobar. ; Da, dobar je.
B «Det er» + «god» + «arbejde». Arbejde er hankøn, så «god» har ingen endelse.
E Posao ender på -o, men er hankøn. Derfor dobar og ikke dobro.
T #5 Kada počinješ ujutru? | Hvornår begynder du om morgenen?
C Sig klokken otte. Du går tidligt op.
R U [osam]. Ustajem rano. | Klokken otte. Jeg står tidligt op.
A Počinjem u osam. ; U osam ujutru.
B «Klokken» er u. «Jeg står op» er ét ord.
E Osam er 8.
T #6 Uf! Ja spavam do deset! | Uf! Jeg sover til ti!
C Spørg, hvad han laver.
R A šta ti [radiš]? | Og hvad laver du?
A A šta radiš ti? ; Šta ti radiš?
B «Og du, hvad …»: a šta ti + verbet på -š.
E Radiš er «du laver, du arbejder».
T Ja sam student. Nemam novca! | Jeg er studerende. Jeg har ingen penge!
C Sig, at det ikke er noget problem. Kaffen er din (du giver).
R Nije problem. Ja [častim]! | Det er ikke noget problem. Jeg giver!
A Nema problema. Ja častim! ; Nema problema! Ja častim. ; Ja častim! ; Nije problem, ja častim!
B «Det er ikke» er ét ord. Ja siger man her, fordi det netop er dig, der betaler.
E Častiti er at give omgangen eller betale for andre. (Ja) častim er «jeg giver».
T #7 Hvala! Ali od septembra radim u kafiću. | Tak! Men fra september arbejder jeg på en café.
C Sig tillykke! Spørg, hvilken café.
R Čestitam! U kom [kafiću]? | Tillykke! På hvilken café?
A Bravo! Gde? ; Čestitam! Koji kafić?
B «På hvilken» er u kom, og stedet får -u.
E Kafić bliver til kafiću.
T #8 Ovde, u ovom! Gazda je moj ujak. | Her, på den her! Ejeren er min onkel.
C Sig super! Så er kaffen gratis?
R Super! Onda je kafa [besplatna]? | Super! Så er kaffen gratis?
A Super! Kafa je onda besplatna? ; Je li kafa onda besplatna?
B «Så» er onda, og je kommer lige efter. Kaffe er hunkøn.
E Besplatna er «gratis» i hunkøn.
T #9 Za tebe, uvek! | For dig, altid!
C Sig skål med kaffe! Sig, at du kommer hver dag.
R Dolazim svaki [dan]! | Jeg kommer hver dag!
A Onda dolazim svaki dan! ; Super, dolazim svaki dan!
B «Jeg kommer» + «hver» + dag, uden præposition.
E Svaki dan er «hver dag».
Z Važi! Biće mi drago. | Det er en aftale! Det bliver jeg glad for.
! Man deler sjældent regningen. Den ene giver i dag og den anden næste gang.

# vreme | Kakvo je vreme? | Hvordan er vejret? | Mama | kisobran | Din ven Ana ringer til sin mor og rækker dig telefonen. Hun siger ti (du) til dig.
T Zdravo, dušo! Kakvo je vreme tamo? | Hej, skat! Hvordan er vejret der?
C Sig, at det regner.
R Pada [kiša]. | Det regner.
A Kiša pada. ; Kiša. ; Zdravo! Pada kiša. ; Ovde pada kiša.
B Serbisk siger «falder regn». Der er intet ord for «det».
E Kiša er «regn», og pada er «falder». Sne er sneg: pada sneg.
T #3 Imaš li kišobran? | Har du en paraply?
C Sig ja, en stor sort en.
R Imam, veliki [crni]. | Ja, en stor sort.
A Da, imam veliki crni kišobran. ; Da, crni.
B Kišobran er hankøn, så begge ord ender på -i.
E Crni er «sort» i hankøn foran et navneord.
T Jao! Da li je hladno tamo? | Uh! Er det koldt dér?
C Sig nej, det er varmt.
R Nije, [toplo] je. | Nej, det er varmt.
A Ne, toplo je. ; Nije. Toplo je. ; Nije hladno. Toplo je. ; Toplo je.
B Et kort nej er «er ikke» i ét ord. Om vejret ender tillægsordet på -o, og «er» kommer bagefter.
E Toplo er «varmt» om vejret. Der er intet «det», så formen er intetkøn.
T #4 A vetar? Ana nikad nema kapu! | Og vinden? Ana har aldrig en hue på!
C Sig, at det ikke blæser. Hun har hue på!
R Nema [vetra]. Ima kapu! | Der er ingen vind. Hun har en hue!
A Vetra nema. Ana ima kapu! ; Nema vetra, a Ana ima kapu.
B «Der er ingen» + vind i genitiv: -a.
E Vetar bliver til vetra: nema har genitiv.
T #5 Dobro! A da li jedete? Šta jedete? | Godt! Og spiser I? Hvad spiser I?
C Sig ja: suppe, kød og salat.
R Da: supu, meso i [salatu]. | Ja: suppe, kød og salat.
A Jedemo supu, meso i salatu. ; Da, supu i salatu.
B Det, man spiser, er akkusativ: hunkøn får -u, intetkøn ændrer sig ikke.
E Salata bliver til salatu.
T #6 Odlično! Ana ne jede voće, reci joj! | Fremragende! Ana spiser ikke frugt, sig det til hende!
C Sig ok. Sig: Ana, mor siger: frugt!
R Ana, mama kaže: [voće]! | Ana, mor siger: frugt!
A U redu. Ana, voće! ; Ana, jedi voće!
B Navnet, så «mor siger», så det, hun skal spise.
E Voće er «frugt» og altid ental.
T #7 Ha ha! Ti si zlatno dete! Kada dolaziš? | Ha ha! Du er et guldbarn! Hvornår kommer du?
C Spørg, om det er ok på søndag.
R Da li je [nedelja] u redu? | Er søndag i orden?
A Možda u nedelju? ; Može li u nedelju?
B Et ja- eller nej-spørgsmål med dagen i grundform.
E Nedelja er «søndag».
T Ovde je sunčano! Dođi kod nas! | Her er der solskin! Kom hjem til os!
C Sig tak, gerne!
R Hvala, [rado]! | Tak, gerne!
A Rado, hvala! ; Hvala! Rado! ; Hvala, može! ; Hvala! ; Rado!
B Tak først, og så ét ord for «gerne».
E Rado er «gerne» eller «med glæde». Može er mere dagligdags.
T #8 Šta voliš da jedeš? Sarmu? Pitu? | Hvad kan du lide at spise? Sarma? Tærte?
C Sig, at du elsker alt!
R Volim [sve]! | Jeg elsker det hele!
A Ja volim sve! ; Sve! Volim sve!
B «Jeg elsker» + «alt».
E Sve er «alt, det hele».
T #9 Dobro, pravim i sarmu i pitu! | Godt, jeg laver både sarma og tærte!
C Sig mange tak. Spørg, hvad tid.
R Hvala puno! U koliko [sati]? | Mange tak! Hvad tid?
A Hvala! Kada? ; Hvala puno! A kada?
B «Hvad tid» er u koliko + det ord, der bruges om klokken.
E Sati er «timer, klokken».
Z Ručak je u dva! | Der er frokost klokken to!
! Dušo er ordret «sjæl» og betyder skat. Mange ældre siger det også til deres børns venner.

# dan | Koji je danas dan? | Hvilken dag er det? | Kolega | jutro | Du er på arbejde og taler med en kollega. I siger ti (du).
T Koji je danas dan? | Hvilken dag er det i dag?
C Sig, at det er fredag.
R Danas je [petak]. | I dag er det fredag.
A Petak. ; Petak je. ; Petak! ; Danas je petak!
B «I dag er» + dagen. Ugedage har lille begyndelsesbogstav.
E Petak er «fredag», af pet, fem: den femte dag.
T #3 Konačno! Nedelja je bila duga. | Endelig! Ugen har været lang.
C Sig ja, du vil hjem.
R Da, hoću [kući]! | Ja, jeg vil hjem!
A Da! Idem kući! ; I ja hoću kući!
B «Jeg vil» + «hjem» i ét ord.
E Kući er «hjem», uden præposition.
T Super, sutra ne radimo! Šta radiš sutra? | Super, i morgen arbejder vi ikke! Hvad laver du i morgen?
C Sig, at du skal på markedet.
R Idem na [pijacu]. | Jeg skal på markedet.
A Sutra idem na pijacu. ; Na pijacu. ; Idem na pijacu sutra.
B «Jeg går» + na + stedet. Man er på vej, så -a bliver til -u.
E Pijaca bliver til pijacu, når man er på vej derhen. Er man der, hedder det na pijaci.
T #4 Koju? Kalenić? | Hvilket? Kalenić?
C Sig ja, der er frugten god.
R Da, tamo je [voće] dobro. | Ja, dér er frugten god.
A Da! Voće je tamo odlično. ; Da, tamo je dobro voće.
B «Dér er» + ting + tillægsord i intetkøn.
E Voće er «frugt», intetkøn ental.
T #5 Ja idem na Kalenić svake subote. Idemo zajedno? | Jeg tager på Kalenić hver lørdag. Skal vi følges?
C Sig gerne. Spørg hvornår.
R Rado! [Kada]? | Gerne! Hvornår?
A Može! Kada? ; Rado! U koliko sati?
B «Gerne» og spørgeordet for tid.
E Kada er «hvornår».
T #6 U devet. Posle je velika gužva. | Klokken ni. Senere er der stor trængsel.
C Sig, at ni er for tidligt. Foreslå ti.
R Devet je rano. Može u [deset]? | Ni er tidligt. Går det klokken ti?
A Rano je! Može u deset? ; U devet je rano. U deset?
B Sig «ni er tidligt», og spørg så «går det klokken ti».
E Deset er 10. Devet er 9.
T #7 Ha! Dobro, u deset. Kafa prvo? | Ha! Godt, klokken ti. Kaffe først?
C Sig selvfølgelig! Først kaffe, så frugt.
R Naravno! Prvo kafa, [onda] voće. | Selvfølgelig! Først kaffe, så frugt.
A Da! Prvo kafa, pa voće. ; Naravno, prvo kafa!
B «Først … så …» er prvo … onda …
E Onda er «så, derefter».
T A u nedelju? | Og på søndag?
C Sig, at du sover om søndagen.
R U nedelju [spavam]! | På søndag sover jeg!
A Spavam! ; Spavam. ; U nedelju ja spavam! ; Ja spavam!
B Dagen først med u. Verbet er spavati, og «jeg» ender på -am.
E (Ja) spavam er «jeg sover». Nedelja er søndag, men det betyder også «uge».
T #8 Ceo dan? | Hele dagen?
C Sig ja, og om aftenen ser du en film.
R Da, a uveče [gledam] film. | Ja, og om aftenen ser jeg en film.
A Da! Uveče gledam film. ; Ne, uveče gledam film.
B «Og» er her a. «Jeg ser» ender på -m.
E Gledam er «jeg ser på».
T #9 Koji film? Imaš li neku ideju? | Hvilken film? Har du en idé?
C Sig en serbisk film. Du lærer jo serbisk.
R Srpski [film]. Učim srpski! | En serbisk film. Jeg lærer serbisk!
A Neki srpski film! ; Neki srpski. Učim srpski!
B Film er hankøn. Srpski er både tillægsordet og sproget.
E Film er hankøn: srpski film.
Z I ja! Dobar film i dobar vikend! | Det gør jeg også! God film og god weekend!
! Ugen begynder mandag: ponedeljak, dagen efter nedelja. Utorak er tirsdag, sreda onsdag og četvrtak torsdag.

# hobi | Šta voliš? | Hvad kan du lide? | Ana | ada | Du lærer Ana at kende. I siger ti (du).
T Šta voliš da radiš? | Hvad kan du lide at lave?
C Sig, at du elsker musik.
R Volim [muziku]. | Jeg elsker musik.
A Ja volim muziku. ; Muziku. ; Volim da slušam muziku. ; Muziku volim.
B «Jeg elsker» eller «jeg kan lide» er ét ord. Det, man kan lide, får -u.
E Muzika bliver til muziku, for det er det, man elsker: akkusativ.
T #3 Koju muziku slušaš? | Hvilken musik hører du?
C Sig rock og jazz.
R [Rok] i džez. | Rock og jazz.
A Slušam rok i džez. ; Volim rok i džez.
B Begge ord ligner de danske, men skrives, som de lyder.
E Rok og džez skrives på serbisk, som de udtales.
T #4 Sviraš li nešto? | Spiller du noget?
C Sig ja, lidt guitar.
R Da, malo [gitaru]. | Ja, lidt guitar.
A Malo sviram gitaru. ; Da, sviram gitaru.
B «Lidt» + instrumentet med -u.
E Gitara bliver til gitaru.
T I ja! Da li voliš i sport? | Også mig! Kan du også lide sport?
C Sig lidt. Du kan lide fodbold.
R Malo. Volim [fudbal]. | Lidt. Jeg kan lide fodbold.
A Da, malo. Volim fudbal. ; Malo. Fudbal. ; Da, volim fudbal. ; Volim fudbal.
B «Lidt» er ét ord. Fodbold er hankøn og en ting, så det skifter ikke endelse.
E Fudbal ser ens ud i grundform og akkusativ.
T #5 Igraš li fudbal ili samo gledaš? | Spiller du fodbold, eller ser du det bare?
C Sig, at du kun ser det, med en øl.
R Samo [gledam], uz pivo! | Jeg ser det bare, med en øl til!
A Samo gledam! ; Ne igram, samo gledam.
B «Bare» er samo. Verbet ender på -m.
E Gledam er «jeg ser».
T Ja ne volim fudbal. Volim knjige. | Jeg kan ikke lide fodbold. Jeg kan lide bøger.
C Spørg, hvilken bog hun læser nu.
R Koju [knjigu] čitaš sada? | Hvilken bog læser du nu?
A Koju knjigu sada čitaš? ; Koju knjigu čitaš? ; Šta čitaš? ; Šta sada čitaš?
B Bogen er det, hun læser, så både «hvilken» og «bog» får -u. Verbet ender på -š for «du».
E Knjiga bliver til knjigu i akkusativ. Koja bliver på samme måde til koju.
T #6 Jednu dansku! Ali na srpskom. Ti voliš da čitaš? | En dansk! Men på serbisk. Kan du lide at læse?
C Sig ja, om aftenen læser du altid.
R Da, uveče uvek [čitam]. | Ja, om aftenen læser jeg altid.
A Da, čitam uveče. ; Volim! Uveče uvek čitam.
B «Om aftenen» + «altid» + «jeg læser».
E Čitam er «jeg læser».
T #7 A da li kuvaš? | Og laver du mad?
C Sig ja, men ikke godt.
R Da, ali ne [dobro]! | Ja, men ikke godt!
A Kuvam, ali ne dobro. ; Malo! Ne kuvam dobro.
B «Men ikke» er ali ne. Ordet ender på -o.
E Dobro er her «godt», hvordan man gør det.
T #8 Ja volim da kuvam! Hoćeš li na večeru u petak? | Jeg elsker at lave mad! Vil du komme til middag på fredag?
C Sig meget gerne. Spørg, hvad du skal tage med.
R Rado! Šta da [donesem]? | Gerne! Hvad skal jeg tage med?
A Hoću, hvala! Šta da donesem? ; Rado! Donosim vino.
B «Hvad skal jeg» er šta da + «jeg tager med».
E Donesem er «jeg tager med, bringer».
T #9 Samo gitaru! | Kun guitaren!
C Sig aftale! På fredag.
R Važi! U [petak]! | Aftale! På fredag!
A Može! Vidimo se u petak! ; U redu. U petak!
B «På» om en dag er u.
E Petak er «fredag».
Z Biće super! Ćao! | Det bliver super! Hej hej!
! Volim betyder både «jeg elsker» og «jeg kan lide». Til en person betyder volim te «jeg elsker dig».
`),
  ...parseTalks('A0', 'Aftaler', `
# sutra | Vidimo se sutra | Vi ses i morgen | Marko | kafic | Marko vil mødes. I siger ti (du).
T Ej, zdravo! Hoćeš li na kafu sutra? | Hej, goddag! Skal vi drikke kaffe i morgen?
C Sig ja. Spørg hvornår.
R Može. [Kada]? | Gerne. Hvornår?
A Hoću. Kada? ; Da. Kada? ; Može! Kad? ; Može. U koliko sati? ; Da, može. Kada?
B «Ja, gerne» er ét ord. Derefter spørgeordet om tid.
E Kada er «hvornår». I daglig tale siger man også kad.
T U pet? | Klokken fem?
C Sig, at du ikke kan klokken fem. Foreslå klokken seks.
R Ne mogu u pet. U [šest]? | Jeg kan ikke klokken fem. Klokken seks?
A Ne mogu. U šest? ; U pet ne mogu. U šest? ; Ne mogu u pet. Može u šest? ; Ne mogu. Može u šest?
B «Kan ikke» er to ord: ne mogu. «Klokken» er bare u + tallet.
E U šest er «klokken seks». Sati, «timer», kan man sige bagefter.
T #3 Šta radiš u pet? | Hvad laver du klokken fem?
C Sig, at du har serbisktime.
R Imam [čas] srpskog. | Jeg har serbisktime.
A Učim srpski. ; U pet imam čas.
B «Jeg har» + time + «i serbisk» med -og.
E Čas er «undervisningstime».
T #4 Bravo! Šest je dobro za mene. | Bravo! Klokken seks passer mig godt.
C Spørg, om Jelena også kommer.
R [Dolazi] li i Jelena? | Kommer Jelena også?
A Da li dolazi i Jelena? ; A Jelena?
B Verbet står først, så li. «Også» står foran navnet.
E Dolazi er «kommer» om én person. Li gør det til et spørgsmål.
T #5 Ne može, radi do osam. Ali dolazi Ana. | Hun kan ikke, hun arbejder til otte. Men Ana kommer.
C Sig dejligt, Ana er sjov.
R Super, Ana je [zabavna]! | Super, Ana er sjov!
A Odlično! Ana je super! ; Lepo, Ana je zabavna!
B Ana er en kvinde, så ordet ender på -a.
E Zabavna er «sjov, underholdende» i hunkøn.
T Može. Gde? | Det er i orden. Hvor?
C Sig foran biblioteket.
R Ispred [biblioteke]. | Foran biblioteket.
A Ispred biblioteke, može? ; Pored biblioteke. ; Kod biblioteke. ; Ispred biblioteke?
B Ispred er «foran». Hunkøn får -e bagefter.
E Biblioteka bliver til biblioteke efter ispred, pored, kod og do.
T #6 Ispred ulaza, važi. A ako pada kiša? | Foran indgangen, aftale. Og hvis det regner?
C Sig, at så er du inde.
R Onda sam [unutra]. | Så er jeg inde.
A Unutra! ; Onda čekam unutra.
B «Så» står først, og sam kommer lige efter.
E Unutra er «inde».
T #7 Koji kafić hoćeš? | Hvilken café vil du på?
C Sig den nye café ved parken.
R Novi [kafić] kod parka. | Den nye café ved parken.
A Onaj novi, kod parka. ; Novi kafić pored parka.
B «Ny» i hankøn, så stedet, så «ved» + -a.
E Kafić er hankøn. Kod har genitiv: parka.
T #8 Onaj sa dobrim kolačima? Odlično! | Den med de gode kager? Fremragende!
C Sig ja! Sig, at du betaler denne gang.
R Da! Ovaj put ja [plaćam]! | Ja! Denne gang betaler jeg!
A Da! Ja častim! ; Da. Ja plaćam!
B «Denne gang» er ovaj put. «Jeg» har tryk og skal siges.
E Plaćam er «jeg betaler».
Z Važi! Vidimo se sutra u šest! | Det er en aftale! Vi ses i morgen klokken seks!
! Važi betyder «det er en aftale» og er meget almindeligt blandt venner.

# telefon | Telefonski broj | Telefonnummeret | Ana | trafika | Ana vil skrive til dig. I siger ti (du).
T Hoćeš li na izlet u subotu? Daj mi svoj broj, pišem ti! | Vil du med på tur på lørdag? Giv mig dit nummer, så skriver jeg!
C Sig værsgo, og begynd: nul, seks, fire.
R Evo: nula, šest, [četiri]. | Her: nul, seks, fire.
A Nula, šest, četiri. ; Evo. Nula, šest, četiri. ; Nula šest četiri.
B Evo er «her er», når man giver noget. Sig så cifrene et ad gangen.
E Četiri er 4, med č. Nula er nul.
T Polako! Nula, šest, četiri … | Rolig! Nul, seks, fire …
C Fortsæt: fem, to, ni.
R Pet, dva, [devet]. | Fem, to, ni.
A Pet, dva, devet! ; Pet dva devet.
B Brug de almindelige tælleord.
E Devet er 9, og deset er 10. Kun ét bogstav skiller dem.
T #3 Da li je to srpski broj? | Er det et serbisk nummer?
C Sig ja, det er nyt.
R Jeste, [nov] je. | Ja, det er nyt.
A Da, nov je. ; Da, to je novi broj.
B Broj er hankøn. Je kommer efter tillægsordet.
E Nov er «ny» i hankøn.
T #4 Zovem te sada, da probam! | Jeg ringer til dig nu for at prøve!
C Sig, at den ikke ringer.
R Ne [zvoni]. | Den ringer ikke.
A Telefon ne zvoni. ; Hm, ne zvoni.
B «Ikke» + «den ringer» om en telefon.
E Zvoni er «ringer» om lyden.
T #5 Čekaj: na kraju devet ili deset? | Vent: ni eller ti til sidst?
C Sig ni!
R [Devet]! Ne deset! | Ni! Ikke ti!
A Devet! ; Na kraju je devet.
B De to tal ligner hinanden. Sig først det rigtige.
E Devet er 9, deset er 10.
T #6 Aha! Sada? | Nå! Og nu?
C Sig ja, nu ringer den!
R Da, sada [zvoni]! | Ja, nu ringer den!
A Zvoni! ; Da! Sada zvoni!
B «Nu» + «den ringer».
E Zvoni er «ringer».
T #7 Super! Sačuvaj i moj broj. | Super! Gem også mit nummer.
C Spørg, hvordan man skriver hendes efternavn.
R Kako se piše tvoje [prezime]? | Hvordan skriver man dit efternavn?
A Kako ti je prezime? ; Kako se zoveš? Ana …?
B «Hvordan skriver man» er kako se piše. Ordet er intetkøn: tvoje.
E Prezime er «efternavn».
T #8 Jović. J, o, v, i, ć. Meko ć! | Jović. J, o, v, i, ć. Blødt ć!
C Sig tak, nu har du det. Spørg, hvor turen går hen.
R Hvala! A gde [idemo]? | Tak! Og hvor skal vi hen?
A Hvala. Gde idemo? ; Hvala! Gde idemo u subotu?
B «Vi går, vi tager» ender på -mo.
E Idemo er «vi går, vi tager af sted».
T #9 Na Avalu! To je planina blizu Beograda. | Til Avala! Det er et bjerg tæt på Beograd.
C Spørg, om I skal have noget med at spise.
R Da li nosimo [hranu]? | Tager vi mad med?
A Nosimo li hranu? ; Šta nosimo?
B «Vi bærer, tager med» er nosimo. Maden får -u.
E Hrana bliver til hranu.
T #10 Da, sendviče i vodu. Sve ti pišem. | Ja, sandwicher og vand. Jeg skriver det hele til dig.
C Sig, at du laver sandwicherne.
R Ja [pravim] sendviče! | Jeg laver sandwicher!
A Dobro, ja pravim sendviče. ; Sendvič je moj posao!
B «Jeg laver» ender på -m.
E Pravim er «jeg laver».
T Hvala. Pišem ti večeras! | Tak. Jeg skriver til dig i aften!
C Sig super, vi ses.
R Super, [vidimo] se! | Super, vi ses!
A Super. Vidimo se! ; Može, vidimo se! ; Odlično, vidimo se! ; Važi, vidimo se!
B «Vi ser» ender på -mo, og se betyder her «hinanden».
E Vidimo er «vi ser». Endelsen -mo er altid «vi».
Z Ćao! | Hej hej!
! I telefonen siger man halo eller molim, når man tager den.

# rodjendan | Srećan rođendan! | Tillykke med fødselsdagen! | Marko | baloni | Marko holder fødselsdag, og du kommer med en gave. I siger ti (du).
T Zdravo! Uđi, uđi! | Hej! Kom ind, kom ind!
C Ønsk tillykke med fødselsdagen.
R Srećan [rođendan]! | Tillykke med fødselsdagen!
A Srećan rođendan, Marko! ; Zdravo! Srećan rođendan! ; Sve najbolje! ; Ćao! Srećan rođendan! ; Srećan ti rođendan!
B «Lykkelig» + «fødselsdag». Dagen er hankøn.
E Rođendan er «fødselsdag», af roditi, føde, og dan, dag.
T #3 Ovo je moja mama. Mama, ovo je Kim. | Det er min mor. Mor, det er Kim.
C Hils høfligt på moren.
R Dobar dan! Drago mi [je]! | Goddag! Det glæder mig!
A Dobro veče! Drago mi je! ; Drago mi je, gospođo!
B En høflig hilsen og så «det er mig kært».
E Drago mi je siger man, når man møder nogen første gang.
T Hvala! Šta je ovo? | Tak! Hvad er det?
C Sig, at det er en gave til ham.
R To je poklon [za] tebe. | Det er en gave til dig.
A Poklon za tebe! ; Poklon! ; Ovo je poklon za tebe. ; To je poklon za tebe!
B «Det er» + «gave» + «til dig». «Dig» har en lang form efter en præposition.
E Za er «til» eller «for», når noget er til nogen. Efter za hedder «dig» tebe.
T #4 Hvala ti! Mogu li da otvorim sada? | Tak! Må jeg åbne den nu?
C Sig ja, selvfølgelig! Åbn den!
R Naravno! [Otvori]! | Selvfølgelig! Åbn den!
A Da, otvori! ; Da, naravno!
B «Selvfølgelig», og så en opfordring, der ender på -i.
E Otvori er bydeform: «åbn!».
T O, knjiga! Divno! Hvala! A sada: hoćeš tortu? | Åh, en bog! Skønt! Tak! Og nu: Vil du have lagkage?
C Sig ja, et lille stykke.
R Da, [malo], hvala. | Ja, lidt, tak.
A Malo, hvala. ; Da, jedno malo parče. ; Jedno malo parče, hvala. ; Može, malo. ; Hoću, malo.
B Du behøver kun «ja», «lidt» og «tak».
E Malo er «lidt». Parče er «et stykke»: jedno malo parče.
T #5 To je mamina torta, od čokolade. | Det er mors lagkage, med chokolade.
C Ros den: lagkagen er fantastisk!
R Torta je [odlična]! | Lagkagen er fantastisk!
A Mmm, odlična je! ; Torta je veoma dobra!
B Torta er hunkøn, så tillægsordet ender på -a.
E Odlična er «fremragende» i hunkøn.
T #6 Ona pravi i najbolju pitu! Poznaješ li Anu? | Hun laver også den bedste tærte! Kender du Ana?
C Sig ja, I går på kursus sammen.
R Da, idemo [zajedno] na kurs. | Ja, vi går på kursus sammen.
A Da! Mi idemo zajedno na kurs. ; Da, sa kursa.
B «Vi går» ender på -mo. «Sammen» er ét ord.
E Zajedno er «sammen».
T #7 Aha! A ono je moj brat Stefan. On peva! | Nå! Og det dér er min bror Stefan. Han synger!
C Spørg, hvor gammel Marko er i dag.
R A koliko imaš [godina]? | Og hvor gammel er du?
A Koliko godina imaš danas? ; Koliko imaš godina?
B På serbisk «har» man år: hvor mange + «du har» + år.
E Godina er genitiv flertal efter koliko.
T #8 Dvadeset pet! Star sam! | Femogtyve! Jeg er gammel!
C Sig nej! Du er ung!
R Ne! Ti si [mlad]! | Nej! Du er ung!
A Nisi star! ; Nije istina, mlad si!
B «Du er» er ti si. Marko er en mand, så ordet har ingen endelse.
E Mlad er «ung» i hankøn.
T #9 Ha, hvala! Evo i Jelene. Sada pevamo! | Ha, tak! Der er Jelena også. Nu synger vi!
C Sig, at du ikke kender sangen.
R Ne znam tu [pesmu]! | Jeg kender ikke den sang!
A Ali ne znam pesmu! ; Ne znam srpsku pesmu!
B «Jeg kender ikke» + «den» + sangen, begge med -u.
E Pesma bliver til pesmu: det, man kender.
T #10 Nije teško! Samo: «Danas nam je divan dan!» | Det er ikke svært! Bare: «I dag har vi en dejlig dag!»
C Sig ok, du synger med! Skål!
R U redu, [pevam] i ja! Živeli! | I orden, jeg synger også! Skål!
A Dobro, pevam! Živeli! ; Može! Živeli!
B «Jeg synger» + «også jeg». Så det, man siger med glasset i hånden.
E Pevam er «jeg synger».
Z Živeli! | Skål!
! Man ønsker også sve najbolje, «alt det bedste». Fødselaren giver tit kage eller en omgang på arbejdet.

# sati | Koliko je sati? | Hvad er klokken? | Prolaznica | saborna | En kvinde på gaden spørger dig om tiden. I siger Vi (De).
T Izvinite, koliko je sati? | Undskyld, hvad er klokken?
C Sig, at den er tre.
R Tri [sata]. | Klokken er tre.
A Tri. ; Sada je tri sata. ; Tri je. ; Tri sata je. ; Sada je tri.
B Tallet først, og så «timer». Efter 2, 3 og 4 ender ordet på -a.
E Sat er «time» eller «ur»: jedan sat, tri sata, pet sati.
T Već tri! Kasnim! A kada dolazi autobus? | Allerede tre! Jeg er sent på den! Og hvornår kommer bussen?
C Sig, at du ikke ved det.
R Ne [znam]. | Det ved jeg ikke.
A Ne znam, izvinite. ; Ne znam, žao mi je. ; Ja ne znam. ; Izvinite, ne znam.
B Ne + verbet «at vide» i formen for «jeg». Der er intet ord for «det».
E (Ja) znam er «jeg ved»: endelsen -m er «jeg». Ne står lige foran.
T #3 A koji autobus čekate? | Og hvilken bus venter De på?
C Sig nummer seksogtyve.
R Broj dvadeset [šest]. | Nummer seksogtyve.
A Dvadeset šest. ; Čekam dvadeset šest.
B Tieren først, så eneren.
E Šest er 6.
T #4 I ja! Idem na posao. A Vi? | Det gør jeg også! Jeg skal på arbejde. Og De?
C Sig, at du skal til Kalemegdan.
R [Idem] na Kalemegdan. | Jeg skal til Kalemegdan.
A Na Kalemegdan. ; Ja idem na Kalemegdan.
B Verbet og så «på» (na). Navnet er hankøn og ændrer sig ikke.
E Idem er «jeg går, jeg skal hen». Kalemegdan er parken med fæstningen.
T #5 Lepo! Vreme je danas divno. | Hvor dejligt! Vejret er skønt i dag.
C Sig ja, det er solskin.
R Da, [sunčano] je. | Ja, det er solskin.
A Jeste, sunčano je. ; Da, lepo je vreme.
B «Det» udelades. Ordet er lavet af sunce, «sol».
E Sunčano er «solrigt».
T #6 Znate li gde je dobar kafić tamo? | Ved De, hvor der er en god café dér?
C Sig nej. Du er ikke herfra.
R Ne. Nisam [odavde]. | Nej. Jeg er ikke herfra.
A Ne znam, nisam odavde. ; Ne znam. Ja sam iz Danske.
B «Jeg er ikke» er ét ord. «Herfra» er også ét.
E Odavde er «herfra».
T #7 Stvarno? Vaš srpski je odličan! | Virkelig? Deres serbisk er fremragende!
C Sig mange tak. Du lærer hver dag.
R Hvala puno! [Učim] svaki dan. | Mange tak! Jeg lærer hver dag.
A Hvala! Učim srpski svaki dan. ; Hvala lepo! Učim.
B «Jeg lærer» ender på -m. «Hver dag» har ingen præposition.
E Učim er «jeg lærer».
T #8 Evo autobusa! Ali … broj dvadeset četiri. | Der er bussen! Men … nummer fireogtyve.
C Sig nej, det er ikke vores.
R Ne, to nije [naš]. | Nej, det er ikke vores.
A To nije naš autobus. ; Nije naš.
B «Det er ikke» er to nije. Autobus er hankøn.
E Naš er «vores» i hankøn.
T #9 Evo sada našeg! Hoćete li da sednete? | Der er vores! Vil De sidde?
C Sig nej tak. Hun må gerne sidde: værsgo.
R Ne, hvala. [Izvolite] Vi! | Nej tak. Værsgo, De!
A Ne treba, hvala. Izvolite! ; Ne, hvala. Vi izvolite!
B Det høflige «værsgo» + det høflige «De».
E Izvolite er høfligt. Til en ven er det izvoli.
T O, baš ste ljubazni! Hvala Vam! | Åh, hvor er De venlig! Tak!
C Sig selv tak, og farvel.
R Nema na čemu. Do [viđenja]! | Selv tak. Farvel!
A Nema na čemu. Prijatan dan! ; Molim. Do viđenja! ; Nema na čemu! Do viđenja!
B To faste udtryk: «der er ikke noget at takke for» og «på gensyn».
E Do viđenja er «på gensyn», af videti, at se.
Z Do viđenja! | Farvel!
! Ništa er «ingenting» og bruges som «glem det» eller «det gør ikke noget».
`),
  ...parseTalks('A0', 'Når du har brug for hjælp', `
# ne-razumem | Ne razumem | Jeg forstår ikke | Prodavačica | pekara-bw | Ekspedienten taler hurtigt. Du skal få hende til at sige det igen.
T Hoćete li s mesom ili sa sirom? | Vil De have med kød eller med ost?
C Sig undskyld, du forstår ikke.
R Izvinite, ne [razumem]. | Undskyld, jeg forstår ikke.
A Ne razumem. ; Izvinite, ja ne razumem. ; Ne razumem, izvinite. ; Izvinite. Ne razumem.
B Den høflige undskyldning, og så ne + «forstår» med -m for «jeg».
E (Ja) razumem er «jeg forstår». Ne står lige foran verbet.
T S mesom? Ili sa sirom? | Med kød? Eller med ost?
C Bed hende tale langsommere.
R [Sporije], molim Vas. | Langsommere, tak.
A Polako, molim Vas. ; Molim Vas, sporije. ; Molim Vas, polako. ; Sporije, molim. ; Polako, molim.
B Ét ord for «langsommere» og så molim Vas, der er mere høfligt end molim.
E Sporije er «langsommere». Polako, «langsomt, stille og roligt», virker lige så godt.
T Meso … ili … sir? | Kød … eller … ost?
C Nu forstår du. Bed om ost.
R A, razumem! Sa [sirom], molim. | Nå, jeg forstår! Med ost, tak.
A Razumem! Sa sirom, molim. ; Sa sirom, molim. ; Sir, molim. ; A, sir! Sa sirom, molim.
B A er her «nå». Så «med» + ost, der får -om.
E Sir bliver til sirom efter sa. «Med kød» er s mesom: foran m kan man nøjes med s.
T #3 To je trista dinara. | Det bliver tre hundrede dinarer.
C Bed hende skrive det.
R Možete li to da [napišete]? | Kan De skrive det?
A Napišite, molim Vas. ; Možete li da napišete?
B «Kan De» er možete li, og så da + verbet på -te.
E Napišete er «De skriver», når det sker én gang.
T #4 Naravno. Evo: 300. | Selvfølgelig. Her: 300.
C Sig, at nu er det klart. Giv pengene.
R Sada je jasno. [Izvolite]. | Nu er det klart. Værsgo.
A Aha, trista! Izvolite. ; Sada razumem. Izvolite.
B «Nu» + je + «klart». Så det høflige ord, når man rækker noget frem.
E Izvolite siger man også, når man betaler.
T #5 Učite srpski? Dugo? | Lærer De serbisk? Længe?
C Sig nej, kun tre måneder.
R Ne, samo tri [meseca]. | Nej, kun tre måneder.
A Ne dugo. Tri meseca. ; Samo tri meseca.
B «Kun» er samo. Efter tri får måneden -a.
E Mesec bliver til meseca efter 2, 3 og 4.
T #6 To je malo! A već razumete! | Det er ikke længe! Og De forstår allerede!
C Sig, at du forstår, når hun taler langsomt.
R Razumem kada govorite [sporo]. | Jeg forstår, når De taler langsomt.
A Da, kada govorite sporo! ; Razumem, ali samo sporo!
B «Jeg forstår» + «når» + «De taler» + «langsomt».
E Sporo er «langsomt». Sporije er «langsommere».
T #7 Ha ha! Svi kažu da govorim brzo. | Ha ha! Alle siger, at jeg taler hurtigt.
C Spørg, hvad ordet «brzo» betyder.
R Šta [znači] «brzo»? | Hvad betyder «brzo»?
A A šta znači «brzo»? ; Ne razumem «brzo».
B «Hvad» + «betyder» + ordet.
E Znači er «betyder». Det spørgsmål får du brug for hver dag.
T #8 Brzo: kao auto! Sporo: kao puž. | Brzo: som en bil! Sporo: som en snegl.
C Sig tak. I dag kan du to nye ord!
R Hvala! Sada znam dve nove [reči]! | Tak! Nu kan jeg to nye ord!
A Super, hvala! Dve nove reči! ; Hvala! Učim nove reči.
B «Nu kan jeg» + «to nye» i hunkøn + «ord».
E Reč er hunkøn på en konsonant: dve reči.
T #9 Evo i jedna kiflica gratis, za učenje! | Og her er et lille horn gratis, for indsatsen!
C Sig mange tak! I morgen kommer du igen.
R Hvala puno! Dolazim [sutra]! | Mange tak! Jeg kommer i morgen!
A Hvala! Vidimo se sutra! ; Hvala puno! Sutra opet!
B «Jeg kommer» ender på -m, og så dagen efter i dag.
E Sutra er «i morgen».
Z Bravo! Vidimo se! | Flot! Vi ses!
! Folk bliver glade, når man prøver. Siger du malo govorim srpski, taler de tit langsommere.

# lekar | Kod lekara | Hos lægen | Lekarka | zgrada | Du har det skidt og er hos lægen. Hun siger Vi (De).
T Dobar dan. Šta Vas boli? | Goddag. Hvor gør det ondt?
C Sig, at du har ondt i halsen.
R Boli me [grlo]. | Jeg har ondt i halsen.
A Dobar dan. Boli me grlo. ; Grlo. ; Dobar dan, boli me grlo.
B «Gør ondt» + «mig» + det, der gør ondt, i grundform.
E Grlo er «hals», den indvendige. Det er halsen, der gør ondt, så den står i nominativ.
T #3 Otvorite usta, molim. Da, crveno je. | Åbn munden. Ja, den er rød.
C Spørg, om det er slemt.
R Da li je to [opasno]? | Er det farligt?
A Je li opasno? ; Da li je opasno?
B «Er det» er da li je to. Ordet ender på -o.
E Opasno er «farligt».
T #4 Nije, ne brinite. Od kada Vas boli? | Nej, vær ikke bekymret. Hvor længe har det gjort ondt?
C Sig siden i går.
R Od [juče]. | Siden i går.
A Od juče uveče. ; Boli me od juče.
B «Siden» er od. Dagen før i dag.
E Juče er «i går».
T Imate li temperaturu? | Har De feber?
C Sig ja, lidt.
R Da, [malo]. | Ja, lidt.
A Malo. ; Imam, malo. ; Da, imam malo. ; Da, imam. ; Imam.
B To små ord er nok.
E Malo er «lidt». Temperatura bruges om feber.
T #5 Da li kašljete? | Hoster De?
C Sig ja, om natten hoster du.
R Da, noću [kašljem]. | Ja, om natten hoster jeg.
A Da, noću. ; Da, kašljem noću.
B «Om natten» er ét ord. Verbet ender på -m.
E Kašljem er «jeg hoster».
T #6 Da li uzimate neke lekove? | Tager De nogen medicin?
C Sig nej, kun vitaminer.
R Ne, samo [vitamine]. | Nej, kun vitaminer.
A Ne uzimam. Samo vitamine. ; Samo vitamine.
B «Kun» er samo. Flertal i hankøn, det, man tager, får -e.
E Vitamine er akkusativ flertal.
T #7 Dobro. Sada dišite duboko. Odlično. | Godt. Træk nu vejret dybt. Fint.
C Spørg, om du må gå på arbejde.
R Mogu li da [idem] na posao? | Kan jeg gå på arbejde?
A Da li mogu na posao? ; Da li mogu da idem na posao?
B «Kan jeg» er mogu li, og så da + «jeg går».
E Idem er «jeg går».
T #8 Ne! Tri dana ste kod kuće. | Nej! De bliver hjemme i tre dage.
C Sig i orden. Spørg, hvad du skal drikke.
R Dobro. Šta da [pijem]? | Godt. Hvad skal jeg drikke?
A U redu. A šta da pijem? ; Dobro. Da li da pijem čaj?
B «Hvad skal jeg» er šta da + «jeg drikker».
E Pijem er «jeg drikker».
T Popijte čaj sa medom i spavajte. Evo i recepta. | Drik te med honning, og sov. Her er også en recept.
C Sig i orden, tak, doktor.
R U [redu]. Hvala, doktorka. | I orden. Tak, doktor.
A U redu, hvala. ; U redu. Hvala! ; Dobro. Hvala, doktorka. ; Dobro, hvala. ; U redu, hvala, doktorka.
B «I orden» er to ord. Til en kvindelig læge siger man doktorka.
E U redu er «i orden», af red, orden eller række.
T #9 Dođite opet u petak, molim. | Kom igen på fredag, tak.
C Spørg, hvad tid på fredag.
R U koliko [sati] u petak? | Hvad tid på fredag?
A U petak? U koliko sati? ; A kada u petak?
B «Hvad tid» er u koliko + det ord, der bruges om klokken.
E Sati er «timer, klokken».
T #10 U deset. Sestra Vam piše termin. | Klokken ti. Sygeplejersken skriver tiden til Dem.
C Sig tak og farvel.
R Hvala Vam. Do [viđenja]! | Tak skal De have. Farvel!
A Hvala! Do viđenja, doktorka! ; Hvala puno! Prijatno!
B Den høflige afsked.
E Do viđenja er «på gensyn».
Z Brzo ozdravite! | God bedring!
! I alvorlige tilfælde ringer man 194 til ambulancen, hitna pomoć.

# izgubljeno | Gde je moj telefon? | Hvor er min telefon? | Konobarica | sok | Du har glemt din telefon på en café og kommer tilbage.
T Dobar dan! Da li je sve u redu? | Goddag! Er alt i orden?
C Sig nej. Du leder efter din telefon.
R Nije. Tražim svoj [telefon]. | Nej. Jeg leder efter min telefon.
A Ne. Tražim telefon. ; Nije. Tražim telefon. ; Ne. Tražim svoj telefon. ; Tražim telefon. ; Ne, tražim telefon.
B Et kort nej er «er ikke». «Min» om ens egen ting er svoj. Telefon er hankøn og skifter ikke.
E Telefon er en ting i hankøn og ser ens ud, når man leder efter den.
T #3 Gde ste sedeli? | Hvor sad De?
C Sig dér, ved vinduet.
R Tamo, kod [prozora]. | Dér, ved vinduet.
A Tamo, pored prozora. ; Kod prozora.
B «Ved» er kod, og vinduet får -a.
E Prozor bliver til prozora: kod har genitiv.
T #4 Hm, na stolu nema ničega. | Hm, der ligger ikke noget på bordet.
C Spørg, om den er under bordet.
R A da li je [ispod] stola? | Og er den under bordet?
A Možda ispod stola? ; Da li je ispod stola?
B Et ja- eller nej-spørgsmål med «under» + bord i genitiv: stola.
E Ispod er «under».
T #5 Ispod stola je samo mačka! | Under bordet er der kun en kat!
C Sig, at den er sød, men du leder efter telefonen!
R Slatka je, ali tražim [telefon]! | Den er sød, men jeg leder efter telefonen!
A Lepa mačka! Ali tražim telefon. ; Ha ha! Ali gde je moj telefon?
B «Den er sød, men …»: ali. Telefonen er en ting og ændrer sig ikke.
E Mačka er hunkøn: slatka.
T Kakav je telefon? | Hvordan ser telefonen ud?
C Sig, at den er sort.
R Telefon je [crn]. | Telefonen er sort.
A Crn je. ; Crn. ; Crni. ; Telefon je crn i nov.
B Hankøn efter «er»: tillægsordet har ingen endelse.
E Crn er «sort» efter «er». Lige foran navneordet siger man crni telefon.
T #6 Crn … A maska? Koje je boje? | Sort … Og coveret? Hvilken farve har det?
C Sig, at coveret er grønt.
R Maska je [zelena]. | Coveret er grønt.
A Zelena. ; Zelena je.
B Maska er hunkøn: -a.
E Zelena er «grøn» i hunkøn.
T #7 Čekajte, pitam kolegu. Kako se zovete? | Vent, jeg spørger en kollega. Hvad hedder De?
C Sig, at du hedder Kim.
R [Zovem] se Kim. | Jeg hedder Kim.
A Ja sam Kim. ; Kim.
B «Jeg hedder» er to ord. Verbet ender på -m.
E Zovem se er «jeg hedder».
T #8 Kolega kaže da ima jedan telefon! | Kollegaen siger, at han har en telefon!
C Sig super! Spørg, hvor den er.
R Super! [Gde] je? | Super! Hvor er den?
A Stvarno? Gde je? ; Odlično! Gde je?
B «Den» udelades. Spørg om et sted.
E Gde er «hvor».
T Je li ovo on? | Er det den her?
C Sig ja, det er den! Mange tak!
R [Jeste]! Hvala puno! | Ja, det er den! Mange tak!
A Da! Hvala puno! ; Jeste! Hvala! ; Da, to je on! Hvala! ; Jeste, hvala puno! ; Jeste! Hvala Vam puno! ; Da! Hvala!
B Det korte ja til «er det?» er den lange form af «er».
E Je kan ikke stå alene. Derfor er svaret jeste.
T #9 Jao, baterija je prazna! | Uh, batteriet er fladt!
C Sig, at det ikke er noget problem. Bestil en kaffe.
R Nije problem! Jednu [kafu], molim. | Det er ikke noget problem! En kaffe, tak.
A Nema problema. Kafu, molim! ; Nije problem. I jednu kafu, molim!
B Det, man bestiller, får -u i begge ord.
E Kafa bliver til kafu.
Z Odmah! A telefon čuvajte! | Med det samme! Og pas på telefonen!
! Har du mistet noget, kan du sige izgubio sam (mand) eller izgubila sam (kvinde) og så tingen.
`),
]
