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
T Gde ideš? | Hvor skal du hen?
C Sig, at du skal hjem.
R Idem [kući]. | Jeg skal hjem.
A Kući. ; Kući idem. ; Ja idem kući.
B «Jeg går» er ét ord, for endelsen -m er «jeg». «Hjem» er også ét ord, uden «til».
E Kući er «hjem», når man er på vej. Er man der allerede, hedder det kod kuće.
T Imaš li vremena za kafu? | Har du tid til en kaffe?
C Sig ja, gerne.
R [Može]! | Ja, gerne!
A Može. ; Da, može! ; Da, imam. ; Imam. ; Naravno! ; Da, naravno!
B Ét lille ord er nok. Ordret betyder det «det kan man».
E Može hører du hele tiden. Det betyder «ja, gerne» eller «det er i orden».
Z Odlično! Idemo! | Fint! Så går vi!
! Når en serber spørger om en kaffe, betyder det en snak, ikke kun noget at drikke. Det kan godt tage en time eller to.

# kurs | Na kursu | På sprogkurset | Nastavnica | cas | Det er første dag på dit serbiskkursus. Læreren (nastavnica) siger Vi (De).
T Dobar dan! Kako se zovete? | Goddag! Hvad hedder De?
C Sig, at du hedder Kim.
R [Zovem] se Kim. | Jeg hedder Kim.
A Ja sam Kim. ; Dobar dan! Zovem se Kim. ; Dobar dan! Ja sam Kim. ; Kim. ; Ja se zovem Kim.
B Ordret «kalder mig Kim». Se kan ikke stå først, så verbet kommer før.
E Spørgsmålet har formen for De, zovete. I svaret er det «jeg», zovem.
T Odakle ste? | Hvor kommer De fra?
C Sig, at du er fra Danmark.
R Iz [Danske]. | Fra Danmark.
A Ja sam iz Danske. ; Iz Danske sam.
B To ord er nok: «fra Danmark». Efter iz skifter Danska endelse fra -a til -e.
E Danmark er Danska, men efter iz bliver det Danske.
T Koje jezike govorite? | Hvilke sprog taler De?
C Sig, at du taler dansk og engelsk.
R Govorim danski i [engleski]. | Jeg taler dansk og engelsk.
A Danski i engleski. ; Danski, engleski. ; Govorim engleski i danski. ; Ja govorim danski i engleski.
B «Jeg taler» er ét ord på -m. Sprog ender på -ski og har lille begyndelsesbogstav.
E Engleski er engelsk. Sprog skrives med lille bogstav på serbisk, ligesom på dansk.
T A zašto učite srpski? | Og hvorfor lærer De serbisk?
C Sig, at du har en ven i Beograd.
R Imam prijatelja u [Beogradu]. | Jeg har en ven i Beograd.
A Imam druga u Beogradu. ; Imam drugaricu u Beogradu. ; Imam prijateljicu u Beogradu.
B «Jeg har» er imam. Personen, man har, får en endelse: prijatelj bliver prijatelja. Efter «i» får byen -u.
E Beograd bliver Beogradu efter u, når man fortæller, hvor noget er.
Z Lepo! Izvolite, sedite. | Hvor dejligt! Værsgo, sæt Dem ned.
! Prijatelj er en nær ven. Drug (mand) og drugarica (kvinde) er en ven eller kammerat i daglig tale.

# komsija | Novi komšija | Den nye nabo | Gospodin Petrović | stepenice | En ældre nabo står ved døren. I siger Vi (De) til hinanden.
T Dobar dan! Vi ste novi ovde? | Goddag! De er ny her?
C Sig ja, det er jeg. Sig, hvad du hedder: Kim.
R Da, [jesam]. Ja sam Kim. | Ja, det er jeg. Jeg er Kim.
A Jesam. Ja sam Kim. ; Da. Ja sam Kim. ; Da, jesam. Zovem se Kim. ; Da. Zovem se Kim.
B Det korte svar bruger den lange form af «er». Derefter kommer navnet med den korte form.
E Sam kan ikke stå alene. I et kort svar hedder det jesam.
T Petrović, drago mi je! | Petrović, det glæder mig!
C Sig, at det også glæder dig.
R I meni je [drago]. | Det glæder også mig.
A Drago mi je! ; Drago mi je. ; I meni. ; I meni je drago!
B I betyder her «også», og meni er «mig» med tryk. Resten kender du fra drago mi je.
E Drago mi je, «det glæder mig». Med tryk på personen siger man i meni je drago, «også mig».
T Na kom ste spratu? | På hvilken etage bor De?
C Sig: på anden etage.
R Na [drugom]. | På anden.
A Na drugom spratu. ; Na drugom sam spratu. ; Stanujem na drugom spratu.
B To ord er nok: «på» og «anden». Ordenstallet får endelsen -om ligesom kom i spørgsmålet.
E Drugi er «anden». Efter na om et sted får det endelsen -om. Stueetagen hedder prizemlje.
Z Ako Vam nešto treba, tu sam! | Hvis De mangler noget, er jeg her!
! Naboer hilser altid på hinanden på trappen. Et dobar dan er nok.

# dete | Koliko imaš godina? | Hvor gammel er du? | Milica | baloni | Du taler med nabopigen Milica. Til børn siger man ti (du).
T Zdravo! Ja sam Milica. A ti? | Hej! Jeg er Milica. Og du?
C Sig, at du er Kim, og spørg, hvor gammel hun er.
R Ja sam Kim. [Koliko] imaš godina? | Jeg er Kim. Hvor gammel er du?
A Ja sam Kim. Koliko godina imaš? ; Zdravo! Ja sam Kim. Koliko imaš godina? ; Kim. Koliko imaš godina?
B På serbisk spørger man «hvor mange år har du?». Spørgeordet for «hvor mange» står først.
E Koliko er «hvor mange» og «hvor meget». Man har sine år på serbisk, ligesom på fransk og italiensk.
T Imam sedam godina. Ideš li i ti u školu? | Jeg er syv år. Går du også i skole?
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
Z Super! I ja hoću mačku! | Super! Jeg vil også have en kat!
! Spørg kun børn og nære venner om alder. Høfligt hedder det koliko imate godina.

# rastanak | Vidimo se! | Vi ses! | Jelena | zalazak | Det er aften, og du skal gå fra et besøg hos Jelena. I er blevet dus.
T Već ideš? | Går du allerede?
C Sig ja, det er sent.
R Da, [kasno] je. | Ja, det er sent.
A Kasno je. ; Da, već je kasno. ; Da. Kasno je. ; Moram, kasno je.
B «Det» har ikke noget ord på serbisk. «Er» (je) kan ikke stå først, så «sent» kommer før.
E Kasno er «sent», og rano er «tidligt».
T Hvala na poseti! | Tak for besøget!
C Sig tak for kaffen.
R Hvala na [kafi]! | Tak for kaffen!
A Hvala tebi na kafi! ; Hvala za kafu! ; Hvala na kafi.
B «Tak for» er hvala na. Det, man takker for, får en ny endelse: -a bliver til -i.
E Efter hvala na bliver kafa til kafi. Hvala za kafu hører man også i daglig tale.
T Nema na čemu. Vidimo se u subotu? | Selv tak. Ses vi på lørdag?
C Sig ja, på lørdag.
R Da, u [subotu]! | Ja, på lørdag!
A U subotu! ; Da, vidimo se u subotu! ; Vidimo se u subotu! ; Može, u subotu!
B «På» om ugedage er u, og dagen får -u i stedet for -a.
E Subota er lørdag, og u subotu er «på lørdag».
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
T Još nešto? | Ellers andet?
C Bed om en yoghurt.
R Da, i jedan [jogurt]. | Ja, og en yoghurt.
A I jedan jogurt. ; Jedan jogurt, molim. ; Da, jedan jogurt, molim. ; I jogurt, molim. ; Da, i jogurt.
B «Også» og «og» er samme ord: i. Yoghurt er hankøn, så «en» er jedan.
E Jogurt er hankøn og en ting, så det ser ens ud, når det er det, man køber. Man drikker det til burek.
T Za ovde ili za poneti? | Til at spise her eller tage med?
C Sig, at det er til at tage med.
R Za [poneti], hvala. | Til at tage med, tak.
A Za poneti. ; Za poneti, molim. ; Poneti, hvala.
B Gentag den halvdel af spørgsmålet, der passer.
E Poneti er «at tage med». Za ovde er «til her».
Z Izvolite. Prijatno! | Værsgo. Velbekomme!
! Burek med yoghurt er en klassisk morgenmad. Bed om en halv eller en hel (ceo) portion, hvis den skæres af en rund tærte.

# restoran | U restoranu | På restaurant | Konobar | jelo | Du kommer til en restaurant om aftenen. Tjeneren siger Vi (De).
T Dobro veče! Za koliko osoba? | Godaften! Til hvor mange personer?
C Sig: til to, tak.
R Za [dvoje], molim. | Til to, tak.
A Dvoje. ; Za dvoje. ; Za dve osobe, molim. ; Za dve osobe. ; Dobro veče! Za dvoje, molim.
B Za er «til» eller «for». Om to personer bruger man et særligt ord, der ligner dva.
E Dvoje er «to» om en mand og en kvinde eller om personer i almindelighed. Za dve osobe er også rigtigt.
T Izvolite jelovnik. Šta želite da pijete? | Værsgo, menukortet. Hvad vil De drikke?
C Bed om en øl og en vand.
R Jedno [pivo] i jednu vodu. | En øl og en vand.
A Jedno pivo i jednu vodu, molim. ; Pivo i vodu, molim. ; Jednu vodu i jedno pivo. ; Jednu vodu i jedno pivo, molim.
B Øl er intetkøn, så «en» er jedno. Vand er hunkøn og det, du beder om, så både «en» og «vand» får -u.
E Pivo ender på -o og er intetkøn. Det ser ens ud, når det er det, man beder om.
T A za jelo? | Og at spise?
C Bed om ćevapi og en salat.
R Ćevape i [salatu], molim. | Ćevapi og en salat, tak.
A Ćevape i jednu salatu, molim. ; Ćevapi i salata, molim. ; Ćevape i salatu. ; Jednu salatu i ćevape, molim. ; Salatu i ćevape, molim.
B Det, du bestiller, står i akkusativ. Flertal på -i får -e, og hunkøn på -a får -u.
E Salata er hunkøn. Som det, man bestiller, hedder den salatu.
T Da li je sve u redu? | Er alt i orden?
C Sig, at alt er meget godt.
R Sve je veoma [dobro]. | Alt er meget godt.
A Da, sve je odlično. ; Sve je odlično. ; Da, hvala. ; Da, sve je veoma dobro. ; Sve je jako dobro. ; Da, sve je u redu.
B «Alt» er sve. Verbet er ental, og «godt» ender på -o.
E Sve er intetkøn ental, derfor dobro.
Z Drago mi je! Prijatno! | Det glæder mig! Velbekomme!
! Ćevapi er små, grillede kødpølser. Man spiser dem med brød, løg og måske kajmak, en cremet ost.

# sladoled | Sladoled | En is | Prodavac | trafika | Du vil købe en is ved en kiosk i parken.
T Izvolite! Koji sladoled želite? | Værsgo! Hvilken is vil De have?
C Bed om chokolade.
R [Čokoladu], molim. | Chokolade, tak.
A Čokolada, molim. ; Sladoled od čokolade, molim. ; Jedan od čokolade, molim. ; Od čokolade, molim. ; Čokoladu, molim Vas.
B Sig smagen, og slut med molim. Det, du beder om, får -u i stedet for -a.
E Čokolada bliver til čokoladu, fordi det er det, du beder om. Mange siger også bare čokolada.
T Mali ili veliki? | Lille eller stor?
C Sig en stor.
R [Veliki], molim. | En stor, tak.
A Veliki. ; Jedan veliki, molim. ; Veliki, molim Vas.
B Gentag det ord, der passer. Is er hankøn, så «stor» ender på -i.
E Sladoled er hankøn, derfor veliki. Det modsatte er mali.
T Dvesta dinara. | To hundrede dinarer.
C Giv pengene, og sig værsgo.
R [Izvolite]. | Værsgo.
A Izvolite! ; Evo, izvolite. ; Evo. ; Hvala, izvolite.
B Det er det samme ord, som sælgeren begyndte med. Man siger det, når man rækker noget frem.
E Izvolite siger begge parter: den, der sælger, og den, der giver noget.
Z Hvala! Prijatno! | Tak! Velbekomme!
! Prisen er digtet. I kiosker er det godt at have kontanter: dinari.

# caj | Čaj ili kafa? | Te eller kaffe? | Jelena | sok | Du er på besøg hos Jelena. I siger ti (du) til hinanden.
T Šta želiš da piješ? Čaj ili kafu? | Hvad vil du drikke? Te eller kaffe?
C Sig te, tak.
R [Čaj], molim. | Te, tak.
A Čaj. ; Čaj, hvala. ; Može čaj. ; Može čaj, hvala. ; Želim čaj, molim.
B Nævn det, du vælger, og slut med molim. Te er hankøn og en ting, så endelsen skifter ikke.
E Čaj ser ens ud, om det er det, der smager godt, eller det, du beder om.
T Sa šećerom? | Med sukker?
C Sig uden sukker, tak.
R Bez [šećera], molim. | Uden sukker, tak.
A Bez šećera. ; Ne, bez šećera. ; Ne, hvala. ; Ne, hvala. Bez šećera. ; Bez šećera, hvala.
B «Uden» er bez, og sukkeret får -a bagefter. Med sa fik det -om.
E Šećer bliver til šećera efter bez og til šećerom efter sa.
T Hoćeš li kolač? | Vil du have en kage?
C Sig ja, gerne. Kagen er god!
R Hoću, hvala. Kolač je [dobar]! | Ja tak. Kagen er god!
A Da, hvala. Kolač je dobar! ; Može! Kolač je dobar! ; Da, hoću. Kolač je dobar! ; Hoću! Kolač je odličan! ; Hoću, hvala. Kolač je odličan!
B Svar med det samme verbum som i spørgsmålet, i formen for «jeg». Kage er hankøn, så «god» har ingen endelse.
E Kolač er hankøn, derfor dobar. Hoćeš er «vil du», og hoću er «jeg vil».
Z Drago mi je! Uzmi još jedan! | Det glæder mig! Tag en til!
! Siger du nej, bliver du tit spurgt igen. Et venligt ne mogu više, hvala (jeg kan ikke mere, tak) hjælper.

# ziveli | Živeli! | Skål! | Marko | pivo | Du sidder på en bar med Marko. I siger ti (du).
T Hoćeš li pivo ili vino? | Vil du have øl eller vin?
C Sig, at du vil have øl.
R Hoću [pivo]. | Jeg vil have en øl.
A Pivo. ; Pivo, molim. ; Ja hoću pivo. ; Pivo, hvala. ; Može pivo.
B «Jeg vil» er hoću, ét ord. Øl er intetkøn og skifter ikke endelse.
E Pivo er intetkøn og ser ens ud i akkusativ.
T Evo. Živeli! | Værsgo. Skål!
C Sig skål.
R [Živeli]! | Skål!
A Živeli, Marko! ; Živeli. ; Živeo! ; Živeo, Marko!
B Det er det samme ord til alle. Det kommer af «at leve».
E Živeli er ordret «må vi leve». Til én mand kan man også sige živeo.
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
T Da li želite kesu? | Vil De have en pose?
C Sig nej tak, du har en.
R Ne, hvala. [Imam]. | Nej tak. Jeg har en.
A Ne, hvala. Imam kesu. ; Ne treba, hvala. ; Ne, hvala. ; Ne treba, hvala. Imam.
B Nej tak først. Derefter er verbet «jeg har» nok, for begge ved, at det er posen.
E Imam er «jeg har». Det, man taler om, behøver ikke nævnes igen.
T Karticom ili gotovinom? | Med kort eller kontant?
C Sig med kort.
R [Karticom], molim. | Med kort, tak.
A Karticom. ; Karticom, hvala. ; Mogu li karticom?
B Gentag det ord, der passer. Endelsen -om betyder her «med».
E Kartica er «kort», og karticom er «med kort». Her er der ikke brug for ordet sa.
Z Izvolite račun. Prijatan dan! | Værsgo, kvitteringen. Hav en god dag!
! Račun er både regningen på en restaurant og kvitteringen i en butik.

# pijaca | Kilogram jabuka | Et kilo æbler | Prodavačica | prodavac | Du køber frugt på et marked (pijaca).
T Izvolite! Sve je domaće! | Værsgo! Alt er hjemmedyrket!
C Spørg, hvad æblerne koster.
R [Koliko] koštaju jabuke? | Hvad koster æblerne?
A Pošto su jabuke? ; Koliko su jabuke? ; Dobar dan! Koliko koštaju jabuke? ; Koliko koštaju?
B Spørgeordet «hvor meget» står først. Æblerne er flere, så verbet ender på -ju.
E Koliko er «hvor meget». Košta er om én ting, koštaju om flere. På markedet siger man også pošto.
T Sto dinara kilogram. | Hundrede dinarer kiloet.
C Bed om et kilo.
R [Kilogram], molim. | Et kilo, tak.
A Jedan kilogram, molim. ; Kilo, molim. ; Jedno kilo, molim. ; Kilogram jabuka, molim. ; Kilo jabuka, molim.
B Mængden er nok, og så molim.
E Kilogram er hankøn. I daglig tale siger man kilo.
T Hoćete li i kruške? Veoma su slatke. | Vil De også have pærer? De er meget søde.
C Sig nej tak, kun æbler.
R Ne, hvala. Samo [jabuke]. | Nej tak. Kun æbler.
A Ne, samo jabuke. ; Ne, hvala, samo jabuke. ; Samo jabuke, hvala. ; Ne, hvala.
B Nej tak først, og så «kun» + det, du vil have.
E Jabuka er ét æble, jabuke er flere. Hunkøn på -a får -e i flertal.
Z Evo, i jedna jabuka gratis! | Værsgo, og et æble gratis!
! Priserne er digtet. Kom tidligt, for mange markeder er mest i gang om formiddagen.

# majica | Crvena majica | Den røde T-shirt | Prodavačica | prelaz | Du ser på tøj i en butik. Ekspedienten siger Vi (De).
T Dobar dan! Mogu li da pomognem? | Goddag! Kan jeg hjælpe?
C Sig, at du kun kigger, tak.
R Samo [gledam], hvala. | Jeg kigger bare, tak.
A Samo gledam. ; Ne, hvala. Samo gledam. ; Hvala, samo gledam. ; Ne, samo gledam, hvala.
B «Bare» eller «kun» er samo. Verbet er gledati, og «jeg» ender på -am.
E (Ja) gledam er «jeg kigger»: endelsen -m er «jeg».
T Ova majica je nova. | Den her T-shirt er ny.
C Spørg, om I har en rød.
R Da li imate [crvenu]? | Har De en rød?
A Imate li crvenu? ; Da li imate crvenu majicu? ; Imate li crvenu majicu? ; A crvenu?
B Da li gør det til et spørgsmål, og imate er «De har». Trøjen er det, man har, så farven får -u.
E Crvena er «rød» om hunkøn. Her er det det, man har, altså akkusativ: crvenu.
T Imamo. Koji broj? | Det har vi. Hvilken størrelse?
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
Z I nije skupa! | Og den er ikke dyr!
! Majica er en T-shirt. Det betyder også «lille mor», så lad dig ikke forvirre.

# suvenir | Suvenir | En souvenir | Prodavac | kiosk | Du ser på souvenirs i en bod ved Kalemegdan.
T Dobar dan! Odakle ste? | Goddag! Hvor kommer De fra?
C Sig, at du er fra Danmark.
R Ja sam [iz] Danske. | Jeg er fra Danmark.
A Iz Danske. ; Iz Danske sam. ; Dobar dan! Ja sam iz Danske.
B «Jeg er» + «fra» + landet. Landet skifter endelse efter «fra».
E Iz er «fra» om lande og byer.
T Evo, ova šolja je veoma lepa! | Se her, den her kop er meget smuk!
C Spørg, hvad den koster.
R Koliko [košta]? | Hvad koster den?
A Koliko košta šolja? ; Koliko košta ova šolja? ; Koliko je? ; Pošto je?
B Spørgeordet først, så verbet i ental. «Den» behøver du ikke sige.
E Košta er «koster» om én ting. Om flere ting er det koštaju.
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
Z Hvala! Dobro došli u Srbiju! | Tak! Velkommen til Serbien!
! Priserne er digtet. I boder og på markeder kan man godt spørge, om prisen kan blive lidt lavere. I butikker gør man det ikke.

# apoteka | U apoteci | På apoteket | Apotekarka | semafor | Du har hovedpine og går på apoteket (apoteka).
T Dobar dan. Izvolite? | Goddag. Hvad kan jeg hjælpe med?
C Sig, at du har hovedpine.
R Boli me [glava]. | Jeg har hovedpine.
A Dobar dan. Boli me glava. ; Dobar dan, boli me glava. ; Imam glavobolju.
B Serbisk siger «gør ondt mig hovedet». Det, der gør ondt, står til sidst i grundformen.
E Glava er «hoved». Det er hovedet, der gør noget, derfor nominativ. «Mig» er me.
T Imate li alergije? | Har De allergier?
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
Z Tako je. Brzo ozdravite! | Sådan er det. God bedring!
! Apoteket har tit et grønt kors. På kyrillisk står der АПОТЕКА.
`),
  ...parseTalks('A0', 'Find vej', `
# gde-je | Gde je tvrđava? | Hvor er fæstningen? | Prolaznica | zindan | Du spørger en fremmed på gaden om vej.
T Da, izvolite? | Ja, hvad kan jeg hjælpe med?
C Sig undskyld, og spørg, hvor fæstningen er.
R Izvinite, gde je [tvrđava]? | Undskyld, hvor er fæstningen?
A Izvinite, gde je Kalemegdan? ; Oprostite, gde je tvrđava? ; Gde je tvrđava, molim Vas? ; Izvinite, gde je tvrđava, molim Vas?
B Den høflige undskyldning først. Derefter «hvor er» + stedet i grundform.
E Tvrđava er «fæstning», med đ. Stedet, man spørger efter, står i grundform.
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
Z Nema na čemu! | Selv tak!
! Begynd altid med izvinite, før du spørger. Det åbner døre.

# levo-desno | Levo ili desno? | Til venstre eller højre? | Prolaznik | biblioteka | Du leder efter biblioteket og spørger en mand på gaden.
T Dobar dan. Šta tražite? | Goddag. Hvad leder De efter?
C Sig, at du leder efter biblioteket.
R Tražim [biblioteku]. | Jeg leder efter biblioteket.
A Dobar dan. Tražim biblioteku. ; Biblioteku. ; Izvinite, tražim biblioteku.
B Verbet er tražiti, og «efter» ligger i verbet. Det, man leder efter, får -u i stedet for -a.
E Biblioteka er hunkøn. Her er det det, du leder efter, altså akkusativ: biblioteku.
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
T I ja! Idemo zajedno. | Også mig! Lad os følges ad.
C Sig super, tak.
R [Super], hvala! | Super, tak!
A Super! Hvala! ; Odlično, hvala! ; Može, hvala! ; Hvala! ; Super!
B To små ord er nok.
E Super bruger alle aldre i Serbien.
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
T Da li ste student? | Er De studerende?
C Sig nej, det er du ikke.
R Ne, [nisam]. | Nej, det er jeg ikke.
A Nisam. ; Ne. ; Nisam student. ; Ne, nisam student.
B «Er ikke» for «jeg» er ét ord, lavet af ni og sam.
E Nisam kan godt stå alene, selv om sam ikke kan.
T Muzej radi do šest. | Museet har åbent til klokken seks.
C Spørg, hvor indgangen er.
R Gde je [ulaz]? | Hvor er indgangen?
A Hvala. Gde je ulaz? ; Dobro. Gde je ulaz? ; A gde je ulaz?
B «Hvor er» + stedet i grundform.
E Ulaz er «indgang», og izlaz er «udgang». U er ind, og iz er ud.
Z Tu, levo. Prijatan obilazak! | Der, til venstre. God rundtur!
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
T Soba broj pet. Pasoš, molim. | Værelse nummer fem. Passet, tak.
C Giv passet, og sig værsgo.
R [Izvolite], pasoš. | Værsgo, passet.
A Izvolite. ; Izvolite pasoš. ; Evo, izvolite. ; Evo pasoša.
B Det er det ord, man altid siger, når man rækker noget frem.
E Izvolite er den høflige form af «værsgo».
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
T Koja soba, molim? | Hvilket værelse?
C Sig værelse nummer otte.
R Soba broj [osam]. | Værelse nummer otte.
A Osam. ; Broj osam. ; Soba osam. ; To je soba broj osam.
B «Værelse» + «nummer» + tallet.
E Osam er 8, og sedam er 7.
Z Odmah dolazimo! | Vi kommer med det samme!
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
T Tu je, na papiru. | Den står der, på papiret.
C Spørg, hvor badeværelset er.
R A gde je [kupatilo]? | Og hvor er badeværelset?
A Gde je kupatilo? ; Hvala. A gde je kupatilo? ; Hvala. Gde je kupatilo? ; Gde je toalet?
B A skifter til et nyt spørgsmål. Derefter «hvor er» + rummet.
E Kupatilo er badeværelset i et hjem. På café spørger man efter toalet.
Z Druga vrata levo. | Anden dør til venstre.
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
T Imaš li i sestru? | Har du også en søster?
C Sig ja, du har to søstre.
R Da, imam [dve] sestre. | Ja, jeg har to søstre.
A Da, dve. ; Imam dve sestre. ; Da. Imam dve sestre. ; Imam dve.
B Søster er hunkøn. «To» har en særlig form til hunkøn.
E Dve bruges om hunkøn, dva om hankøn og intetkøn. Sestra bliver til sestre efter to.
Z Velika porodica! | En stor familie!
! Fætre og kusiner kalder man tit brat og sestra, så en serber kan have mange brødre.

# posao | Šta radiš? | Hvad laver du? | Marko | novi-beograd | Marko spørger, hvad du laver. I siger ti (du).
T Šta radiš u Danskoj? | Hvad laver du i Danmark?
C Sig, at du arbejder på en skole.
R Radim u [školi]. | Jeg arbejder på en skole.
A Ja radim u školi. ; U školi. ; U školi radim.
B Verbet er raditi, og «jeg» ender på -im. Efter u om et sted får skolen -i i stedet for -a.
E Škola bliver til školi, når man fortæller, hvor man er eller arbejder.
T Zanimljivo! Da li voliš svoj posao? | Spændende! Kan du lide dit arbejde?
C Sig ja, det er et godt arbejde.
R Da, to je dobar [posao]. | Ja, det er et godt arbejde.
A Da, volim. ; Volim. To je dobar posao. ; Da. To je dobar posao. ; Da, posao je dobar. ; Da, dobar je.
B «Det er» + «god» + «arbejde». Arbejde er hankøn, så «god» har ingen endelse.
E Posao ender på -o, men er hankøn. Derfor dobar og ikke dobro.
T Ja sam student. Nemam novca! | Jeg er studerende. Jeg har ingen penge!
C Sig, at det ikke er noget problem. Kaffen er din (du giver).
R Nije problem. Ja [častim]! | Det er ikke noget problem. Jeg giver!
A Nema problema. Ja častim! ; Nema problema! Ja častim. ; Ja častim! ; Nije problem, ja častim!
B «Det er ikke» er ét ord. Ja siger man her, fordi det netop er dig, der betaler.
E Častiti er at give omgangen eller betale for andre. (Ja) častim er «jeg giver».
Z Ti si pravi drug! | Du er en rigtig ven!
! Man deler sjældent regningen. Den ene giver i dag og den anden næste gang.

# vreme | Kakvo je vreme? | Hvordan er vejret? | Mama | kisobran | Din ven Ana ringer til sin mor og rækker dig telefonen. Hun siger ti (du) til dig.
T Zdravo, dušo! Kakvo je vreme tamo? | Hej, skat! Hvordan er vejret der?
C Sig, at det regner.
R Pada [kiša]. | Det regner.
A Kiša pada. ; Kiša. ; Zdravo! Pada kiša. ; Ovde pada kiša.
B Serbisk siger «falder regn». Der er intet ord for «det».
E Kiša er «regn», og pada er «falder». Sne er sneg: pada sneg.
T Jao! Da li je hladno? | Uh! Er det koldt?
C Sig nej, det er varmt.
R Nije, [toplo] je. | Nej, det er varmt.
A Ne, toplo je. ; Nije. Toplo je. ; Nije hladno. Toplo je. ; Toplo je.
B Et kort nej er «er ikke» i ét ord. Om vejret ender tillægsordet på -o, og «er» kommer bagefter.
E Toplo er «varmt» om vejret. Der er intet «det», så formen er intetkøn.
T Ovde je sunčano! Dođi kod nas! | Her er der solskin! Kom hjem til os!
C Sig tak, gerne!
R Hvala, [rado]! | Tak, gerne!
A Rado, hvala! ; Hvala! Rado! ; Hvala, može! ; Hvala! ; Rado!
B Tak først, og så ét ord for «gerne».
E Rado er «gerne» eller «med glæde». Može er mere dagligdags.
Z Ručak je u dva! | Der er frokost klokken to!
! Dušo er ordret «sjæl» og betyder skat. Mange ældre siger det også til deres børns venner.

# dan | Koji je danas dan? | Hvilken dag er det? | Kolega | jutro | Du er på arbejde og taler med en kollega. I siger ti (du).
T Koji je danas dan? | Hvilken dag er det i dag?
C Sig, at det er fredag.
R Danas je [petak]. | I dag er det fredag.
A Petak. ; Petak je. ; Petak! ; Danas je petak!
B «I dag er» + dagen. Ugedage har lille begyndelsesbogstav.
E Petak er «fredag», af pet, fem: den femte dag.
T Super, sutra ne radimo! Šta radiš sutra? | Super, i morgen arbejder vi ikke! Hvad laver du i morgen?
C Sig, at du skal på markedet.
R Idem na [pijacu]. | Jeg skal på markedet.
A Sutra idem na pijacu. ; Na pijacu. ; Idem na pijacu sutra.
B «Jeg går» + na + stedet. Man er på vej, så -a bliver til -u.
E Pijaca bliver til pijacu, når man er på vej derhen. Er man der, hedder det na pijaci.
T A u nedelju? | Og på søndag?
C Sig, at du sover om søndagen.
R U nedelju [spavam]! | På søndag sover jeg!
A Spavam! ; Spavam. ; U nedelju ja spavam! ; Ja spavam!
B Dagen først med u. Verbet er spavati, og «jeg» ender på -am.
E (Ja) spavam er «jeg sover». Nedelja er søndag, men det betyder også «uge».
Z I ja! | Det gør jeg også!
! Ugen begynder mandag: ponedeljak, dagen efter nedelja. Utorak er tirsdag, sreda onsdag og četvrtak torsdag.

# hobi | Šta voliš? | Hvad kan du lide? | Ana | ada | Du lærer Ana at kende. I siger ti (du).
T Šta voliš da radiš? | Hvad kan du lide at lave?
C Sig, at du elsker musik.
R Volim [muziku]. | Jeg elsker musik.
A Ja volim muziku. ; Muziku. ; Volim da slušam muziku. ; Muziku volim.
B «Jeg elsker» eller «jeg kan lide» er ét ord. Det, man kan lide, får -u.
E Muzika bliver til muziku, for det er det, man elsker: akkusativ.
T I ja! Da li voliš i sport? | Også mig! Kan du også lide sport?
C Sig lidt. Du kan lide fodbold.
R Malo. Volim [fudbal]. | Lidt. Jeg kan lide fodbold.
A Da, malo. Volim fudbal. ; Malo. Fudbal. ; Da, volim fudbal. ; Volim fudbal.
B «Lidt» er ét ord. Fodbold er hankøn og en ting, så det skifter ikke endelse.
E Fudbal ser ens ud i grundform og akkusativ.
T Ja ne volim fudbal. Volim knjige. | Jeg kan ikke lide fodbold. Jeg kan lide bøger.
C Spørg, hvilken bog hun læser nu.
R Koju [knjigu] čitaš sada? | Hvilken bog læser du nu?
A Koju knjigu sada čitaš? ; Koju knjigu čitaš? ; Šta čitaš? ; Šta sada čitaš?
B Bogen er det, hun læser, så både «hvilken» og «bog» får -u. Verbet ender på -š for «du».
E Knjiga bliver til knjigu i akkusativ. Koja bliver på samme måde til koju.
Z Jednu dansku knjigu! | En dansk bog!
! Volim betyder både «jeg elsker» og «jeg kan lide». Til en person betyder volim te «jeg elsker dig».
`),
  ...parseTalks('A0', 'Aftaler', `
# sutra | Vidimo se sutra | Vi ses i morgen | Marko | kafic | Marko vil mødes. I siger ti (du).
T Hoćeš li na kafu sutra? | Skal vi drikke kaffe i morgen?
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
T Može. Gde? | Det er i orden. Hvor?
C Sig foran biblioteket.
R Ispred [biblioteke]. | Foran biblioteket.
A Ispred biblioteke, može? ; Pored biblioteke. ; Kod biblioteke. ; Ispred biblioteke?
B Ispred er «foran». Hunkøn får -e bagefter.
E Biblioteka bliver til biblioteke efter ispred, pored, kod og do.
Z Važi! Vidimo se! | Det er en aftale! Vi ses!
! Važi betyder «det er en aftale» og er meget almindeligt blandt venner.

# telefon | Telefonski broj | Telefonnummeret | Ana | trafika | Ana vil skrive til dig. I siger ti (du).
T Daj mi svoj broj! | Giv mig dit nummer!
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
T Hvala! Šta je ovo? | Tak! Hvad er det?
C Sig, at det er en gave til ham.
R To je poklon [za] tebe. | Det er en gave til dig.
A Poklon za tebe! ; Poklon! ; Ovo je poklon za tebe. ; To je poklon za tebe!
B «Det er» + «gave» + «til dig». «Dig» har en lang form efter en præposition.
E Za er «til» eller «for», når noget er til nogen. Efter za hedder «dig» tebe.
T O, knjiga! Divno! Hoćeš tortu? | Åh, en bog! Skønt! Vil du have lagkage?
C Sig ja, et lille stykke.
R Da, [malo], hvala. | Ja, lidt, tak.
A Malo, hvala. ; Da, jedno malo parče. ; Jedno malo parče, hvala. ; Može, malo. ; Hoću, malo.
B Du behøver kun «ja», «lidt» og «tak».
E Malo er «lidt». Parče er «et stykke»: jedno malo parče.
Z Živeli! | Skål!
! Man ønsker også sve najbolje, «alt det bedste». Fødselaren giver tit kage eller en omgang på arbejdet.

# sati | Koliko je sati? | Hvad er klokken? | Prolaznica | saborna | En kvinde på gaden spørger dig om tiden. I siger Vi (De).
T Izvinite, koliko je sati? | Undskyld, hvad er klokken?
C Sig, at den er tre.
R Tri [sata]. | Klokken er tre.
A Tri. ; Sada je tri sata. ; Tri je. ; Tri sata je. ; Sada je tri.
B Tallet først, og så «timer». Efter 2, 3 og 4 ender ordet på -a.
E Sat er «time» eller «ur»: jedan sat, tri sata, pet sati.
T Već tri! A kada dolazi autobus? | Allerede tre! Og hvornår kommer bussen?
C Sig, at du ikke ved det.
R Ne [znam]. | Det ved jeg ikke.
A Ne znam, izvinite. ; Ne znam, žao mi je. ; Ja ne znam. ; Izvinite, ne znam.
B Ne + verbet «at vide» i formen for «jeg». Der er intet ord for «det».
E (Ja) znam er «jeg ved»: endelsen -m er «jeg». Ne står lige foran.
T Ništa. Hvala Vam! | Det gør ikke noget. Tak!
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
Z Bravo! Izvolite! | Flot! Værsgo!
! Folk bliver glade, når man prøver. Siger du malo govorim srpski, taler de tit langsommere.

# lekar | Kod lekara | Hos lægen | Lekarka | zgrada | Du har det skidt og er hos lægen. Hun siger Vi (De).
T Dobar dan. Šta Vas boli? | Goddag. Hvor gør det ondt?
C Sig, at du har ondt i halsen.
R Boli me [grlo]. | Jeg har ondt i halsen.
A Dobar dan. Boli me grlo. ; Grlo. ; Dobar dan, boli me grlo.
B «Gør ondt» + «mig» + det, der gør ondt, i grundform.
E Grlo er «hals», den indvendige. Det er halsen, der gør ondt, så den står i nominativ.
T Imate li temperaturu? | Har De feber?
C Sig ja, lidt.
R Da, [malo]. | Ja, lidt.
A Malo. ; Imam, malo. ; Da, imam malo. ; Da, imam. ; Imam.
B To små ord er nok.
E Malo er «lidt». Temperatura bruges om feber.
T Popijte čaj i spavajte. | Drik te, og sov.
C Sig i orden, tak, doktor.
R U [redu]. Hvala, doktorka. | I orden. Tak, doktor.
A U redu, hvala. ; U redu. Hvala! ; Dobro. Hvala, doktorka. ; Dobro, hvala. ; U redu, hvala, doktorka.
B «I orden» er to ord. Til en kvindelig læge siger man doktorka.
E U redu er «i orden», af red, orden eller række.
Z Brzo ozdravite! | God bedring!
! I alvorlige tilfælde ringer man 194 til ambulancen, hitna pomoć.

# izgubljeno | Gde je moj telefon? | Hvor er min telefon? | Konobarica | sok | Du har glemt din telefon på en café og kommer tilbage.
T Dobar dan! Da li je sve u redu? | Goddag! Er alt i orden?
C Sig nej. Du leder efter din telefon.
R Nije. Tražim svoj [telefon]. | Nej. Jeg leder efter min telefon.
A Ne. Tražim telefon. ; Nije. Tražim telefon. ; Ne. Tražim svoj telefon. ; Tražim telefon. ; Ne, tražim telefon.
B Et kort nej er «er ikke». «Min» om ens egen ting er svoj. Telefon er hankøn og skifter ikke.
E Telefon er en ting i hankøn og ser ens ud, når man leder efter den.
T Kakav je telefon? | Hvordan ser telefonen ud?
C Sig, at den er sort.
R Telefon je [crn]. | Telefonen er sort.
A Crn je. ; Crn. ; Crni. ; Telefon je crn i nov.
B Hankøn efter «er»: tillægsordet har ingen endelse.
E Crn er «sort» efter «er». Lige foran navneordet siger man crni telefon.
T Je li ovo on? | Er det den her?
C Sig ja, det er den! Mange tak!
R [Jeste]! Hvala puno! | Ja, det er den! Mange tak!
A Da! Hvala puno! ; Jeste! Hvala! ; Da, to je on! Hvala! ; Jeste, hvala puno! ; Jeste! Hvala Vam puno! ; Da! Hvala!
B Det korte ja til «er det?» er den lange form af «er».
E Je kan ikke stå alene. Derfor er svaret jeste.
Z Nema na čemu! Prijatan dan! | Selv tak! Hav en god dag!
! Har du mistet noget, kan du sige izgubio sam (mand) eller izgubila sam (kvinde) og så tingen.
`),
]
