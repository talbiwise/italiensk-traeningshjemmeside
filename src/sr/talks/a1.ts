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
T Rano! A šta doručkuješ? | Tidligt! Og hvad spiser du til morgenmad?
C Sig, at du drikker kaffe og spiser brød med ost.
R Pijem kafu i jedem [hleb] sa sirom. | Jeg drikker kaffe og spiser brød med ost.
A Hleb sa sirom i kafu. ; Jedem hleb sa sirom i pijem kafu. ; Kafu i hleb sa sirom. ; Pijem kafu i jedem hleb i sir.
B To små sætninger med i imellem. Kaffen er det, du drikker: kafu. «Med ost» er sa sirom.
E Hleb er en ting i hankøn og ændrer sig ikke, når det er det, du spiser.
T Da li ideš na posao autobusom? | Tager du bussen på arbejde?
C Sig nej, du går til fods.
R Ne, idem [peške]. | Nej, jeg går.
A Ne, peške. ; Ne, na posao idem peške. ; Ne, idem na posao peške. ; Ne, ja idem peške.
B «Jeg går» er idem, og det gælder alle måder at komme frem på. Derfor skal du sige «til fods».
E Peške er «til fods». Ordet bøjes ikke.
T A šta radiš uveče? | Og hvad laver du om aftenen?
C Sig, at du ofte læser eller ser en serie.
R Često čitam ili gledam [seriju]. | Jeg læser tit eller ser en serie.
A Čitam ili gledam seriju. ; Često čitam ili gledam serije. ; Uveče često čitam ili gledam seriju. ; Obično čitam ili gledam seriju.
B Tidsordet først, og så to verber i «jeg» med ili (eller) imellem.
E Serija er hunkøn og er det, du ser: seriju.
Z Ja isto! Koju seriju gledaš sada? | Også mig! Hvilken serie ser du nu?
! Ja isto er en hurtig måde at sige «også mig» på.

# a1-braca | Imaš li braću? | Har du søskende? | Nikola | kuca | Nikola er en kammerat. I sidder på en bænk og taler om familien.
T Imaš li braću ili sestre? | Har du brødre eller søstre?
C Sig, at du har en bror og to søstre.
R Imam brata i dve [sestre]. | Jeg har en bror og to søstre.
A Imam jednog brata i dve sestre. ; Da, imam brata i dve sestre. ; Da, brata i dve sestre. ; Brata i dve sestre.
B Broren er et levende væsen i hankøn: brata. Efter dve får hunkøn -e.
E Efter 2, 3 og 4 får hunkøn endelsen -e: dve sestre.
T Gde oni žive? | Hvor bor de?
C Sig, at de bor i Danmark.
R Žive u [Danskoj]. | De bor i Danmark.
A U Danskoj. ; Oni žive u Danskoj. ; Svi žive u Danskoj.
B «De bor» er žive. Landet står efter u, og de er der allerede.
E Danska bøjes som et tillægsord, så efter u hedder det Danskoj.
T A tvoj brat, čime se bavi? | Og din bror, hvad laver han?
C Sig, at han arbejder på et hospital.
R Radi u [bolnici]. | Han arbejder på et hospital.
A On radi u bolnici. ; U bolnici radi. ; Moj brat radi u bolnici.
B «Han arbejder» er ét ord, radi. Derefter stedet med u.
E Bolnica ender på -a og er det sted, han er: bolnici.
T Da li dolaze u Beograd? | Kommer de til Beograd?
C Sig ja, de kommer om sommeren.
R Da, dolaze na [leto]. | Ja, de kommer til sommer.
A Da, na leto. ; Da, dolaze leti. ; Da, leti. ; Dolaze na leto.
B «De kommer» er dolaze. «Til sommer» er na leto.
E Leto er «sommer». Na leto er den kommende sommer, og leti er «om sommeren» i almindelighed.
Z Super! Onda idemo svi zajedno na Adu! | Super! Så tager vi alle sammen til Ada!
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
T Knjiga! Baš volim knjige. Hoćeš li tortu? | En bog! Jeg elsker bøger. Vil du have lagkage?
C Sig ja tak, et lille stykke.
R Hoću, jedno malo [parče], hvala. | Ja tak, et lille stykke.
A Da, jedno malo parče, hvala. ; Može, jedno malo parče. ; Hoću, hvala. ; Malo parče, hvala. ; Da, malo parče, molim.
B Hoću alene er «ja, det vil jeg». Parče er intetkøn, så «et lille» ender på -o begge steder.
E Parče er «stykke». Det er intetkøn, derfor jedno malo.
T A koliko ti imaš godina? | Og hvor gammel er du?
C Sig, at du er fyrretyve år.
R Imam četrdeset [godina]. | Jeg er fyrre år.
A Četrdeset. ; Četrdeset godina. ; Ja imam četrdeset godina.
B På serbisk «har» man år: imam + tallet + godina.
E Efter tal fra 5 og op står genitiv flertal: godina.
Z Ne verujem! Izgledaš mlađe! | Det tror jeg ikke på! Du ser yngre ud!
! Man ønsker også tillykke med sve najbolje, «alt det bedste».

# a1-beba | Komšinica i beba | Naboen og babyen | Gospođa Jasna | stepenice | Du møder en nabo på trappen med en barnevogn. I siger Vi (De) til hinanden.
T Dobar dan, komšija! Kako ste? | Goddag, nabo! Hvordan har De det?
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
T Hvala! Ali noću ne spava. | Tak! Men han sover ikke om natten.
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
T Zanimljivo! Da li voliš svoj posao? | Spændende! Kan du lide dit job?
C Sig ja, men du arbejder meget.
R Da, ali [mnogo] radim. | Ja, men jeg arbejder meget.
A Da, ali radim mnogo. ; Volim, ali mnogo radim. ; Volim ga, ali mnogo radim. ; Da, volim ga, ali mnogo radim.
B «Meget» står tit før verbet på serbisk.
E Mnogo er «meget» eller «mange», når det handler om mængde.
T A koliko dana radiš? | Og hvor mange dage arbejder du?
C Sig, at du arbejder fra mandag til fredag.
R Radim od ponedeljka do [petka]. | Jeg arbejder fra mandag til fredag.
A Od ponedeljka do petka. ; Pet dana, od ponedeljka do petka. ; Ja radim od ponedeljka do petka.
B Fra … til er od … do, og begge dage står i genitiv med -a.
E Petak bliver til petka: endelsen -a kommer på, og a'et i midten falder ud.
T Ja radim noću. Ja sam pekar. | Jeg arbejder om natten. Jeg er bager.
C Spørg, hvornår han sover.
R A kad [spavaš]? | Og hvornår sover du?
A Kad spavaš? ; Kada spavaš? ; A kada spavaš? ; A kad ti spavaš?
B Spørgeordet først, så verbet i «du».
E Spavati hører til -am-verberne: spavam, spavaš.
Z Dobro pitanje! Ujutru, kad svi rade. | Godt spørgsmål! Om morgenen, når alle arbejder.
! Spørgsmålet čime se baviš? er ordret «hvad beskæftiger du dig med?».

# a1-cas | Na času srpskog | I serbisktimen | Nastavnica | studentski | Din lærer begynder timen. I siger Vi (De) til hinanden.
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
Z Odlično. Idemo dalje! | Fint. Vi går videre!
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
Z Onda idemo! Ja častim. | Så går vi! Jeg giver.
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
T Ti si pravi prijatelj! | Du er en rigtig ven!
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
T Evo. Želite li i papriku? | Værsgo. Vil De også have peberfrugt?
C Sig ja, fem røde peberfrugter.
R Da, pet crvenih [paprika]. | Ja, fem røde peberfrugter.
A Da, pet crvenih paprika, molim. ; Može, pet crvenih paprika. ; Pet crvenih paprika, molim.
B Fra 5 og op står alt i genitiv flertal: tillægsordet får -ih, og navneordet ender på -a.
E Efter fem står genitiv flertal. Af paprika bliver det igen paprika.
T Još nešto? | Ellers andet?
C Sig, at det er det hele.
R To je [sve], hvala. | Det er det hele, tak.
A Ne, to je sve. ; To je sve. ; Ne, hvala, to je sve. ; Ne, hvala. ; Sve, hvala.
B Tre ord: «det er alt».
E Sve er «alt».
Z Petsto pedeset dinara. Hvala i prijatno! | Fem hundrede og halvtreds dinarer. Tak og hav det godt!
! Pošto? er en kort måde at spørge om prisen på et marked.

# a1-majica | Mala veličina | For lille størrelse | Prodavačica | knez | Du er i en tøjbutik i Knez Mihailova. Ekspedienten siger Vi (De).
T Dobar dan! Mogu li da Vam pomognem? | Goddag! Kan jeg hjælpe Dem?
C Sig, at du leder efter en blå jakke.
R Tražim plavu [jaknu]. | Jeg leder efter en blå jakke.
A Dobar dan! Tražim plavu jaknu. ; Da, tražim plavu jaknu. ; Dobar dan. Da, tražim plavu jaknu.
B Jakken er det, du leder efter: akkusativ. Både farven og jakken får -u.
E Jakna er hunkøn på -a: jaknu.
T Koji broj nosite? | Hvilken størrelse bruger De?
C Sig, at du bruger fyrre.
R Nosim [broj] četrdeset. | Jeg bruger størrelse fyrre.
A Četrdeset. ; Broj četrdeset. ; Nosim četrdeset.
B Nosim er både «jeg bærer» og «jeg bruger» om tøj.
E Broj er «nummer» og bruges om størrelser i tøj og sko.
T Izvolite. Kako Vam stoji? | Værsgo. Hvordan sidder den?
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
Z Odlično! Kasa je desno. | Fint! Kassen er til højre.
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
Z U redu. Samo trenutak. | I orden. Et øjeblik.
! Račun er både «regning» på en café og «kvittering» i en butik.

# a1-knjizara | U knjižari | I boghandlen | Knjižarka | knjizara | Du leder efter en let bog på serbisk. I siger Vi (De).
T Dobar dan, izvolite. | Goddag, kan jeg hjælpe?
C Sig, at du leder efter en let bog på serbisk.
R Tražim laku [knjigu] na srpskom. | Jeg leder efter en let bog på serbisk.
A Dobar dan! Tražim laku knjigu na srpskom. ; Tražim jednu laku knjigu na srpskom. ; Da li imate laku knjigu na srpskom?
B Bogen er det, du leder efter: -u i begge ord. «På serbisk» er na srpskom.
E Knjiga er hunkøn på -a: knjigu.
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
Z Uživajte u čitanju! | God fornøjelse med læsningen!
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
T U koliko sati? | Hvad tid?
C Sig klokken halv otte.
R U [pola] osam. | Klokken halv otte.
A Pola osam. ; U pola osam, molim. ; U pola osam, ako može. ; U devetnaest i trideset.
B «Klokken» er u. Halv siges som på dansk, med den næste time.
E Pola osam er 7.30, ligesom «halv otte».
T Kako se prezivate? | Hvad hedder De til efternavn?
C Sig, at dit efternavn er Jensen.
R [Prezivam] se Jensen. | Jeg hedder Jensen til efternavn.
A Jensen. ; Moje prezime je Jensen. ; Na ime Jensen. ; Ja se prezivam Jensen.
B «At hedde til efternavn» er sit eget verbum med se. Se står på anden plads.
E Prezivati se: prezivam se. Efternavnet selv er prezime.
Z U redu, gospodine ili gospođo Jensen. Vidimo se večeras! | I orden, hr. eller fru Jensen. Vi ses i aften!
! Mange spiser sent i Serbien, så klokken halv otte er tidligt i en restaurant.

# a1-meso | Šta preporučujete? | Hvad anbefaler De? | Konobarica | pljeskavica | Du sidder i en kafana og kan ikke bestemme dig. I siger Vi (De).
T Jeste li spremni da naručite? | Er I klar til at bestille?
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
T A za piće? | Og at drikke?
C Bed om en mineralvand og et glas rødvin.
R Kiselu vodu i [čašu] crnog vina. | En danskvand og et glas rødvin.
A Kiselu vodu i čašu crnog vina, molim. ; Jednu kiselu vodu i čašu crnog vina. ; Mineralnu vodu i čašu crnog vina. ; Kisela voda i čaša crnog vina, molim.
B Begge ting er det, du beder om: -u. Det, der er i glasset, står i genitiv: crnog vina.
E Čaša er «glas»: čašu. Efter den står indholdet i genitiv.
Z Odmah donosim piće. | Jeg kommer med drikkevarerne med det samme.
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
Z Kad je gotovo, jedemo svi zajedno! | Når den er færdig, spiser vi alle sammen!
! Revet hvid ost på toppen hører med til en šopska salata.

# a1-kafa-poziv | Poziv na kafu | En invitation til kaffe | Jelena | sok | Din veninde Jelena skriver til dig. I skriver sammen og aftaler at ses.
T Imaš li vremena za kafu u sredu? | Har du tid til en kaffe på onsdag?
C Sig, at du desværre ikke kan på onsdag.
R Nažalost, ne [mogu] u sredu. | Desværre kan jeg ikke på onsdag.
A U sredu ne mogu, nažalost. ; Nažalost, u sredu ne mogu. ; Ne mogu u sredu. ; U sredu nemam vremena.
B Nažalost (desværre) først, så «kan ikke». Dagen står efter u.
E Ne mogu er «jeg kan ikke». Moći er uregelmæssigt: mogu, možeš.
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
Z Super, vidimo se! | Super, vi ses!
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
T U jednom pravcu ili povratnu? | Enkelt eller retur?
C Sig, at du vil have retur.
R [Povratnu], molim. | Retur, tak.
A Povratnu. ; Povratnu kartu, molim. ; Hoću povratnu kartu. ; Povratnu, molim Vas.
B Ordet «billet» kan udelades. Tillægsordet beholder endelsen -u.
E Povratna karta er en returbillet. Den er stadig det, du beder om: povratnu.
T Autobus ide u deset i petnaest. | Bussen kører klokken kvart over ti.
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
Z Sa perona broj šest. Srećan put! | Fra perron nummer seks. God tur!
! Srećan put er «god rejse», ordret «lykkelig vej».

# a1-taksi | Taksi | Taxa | Taksista | autoput | Du skal til lufthavnen med taxa. I siger Vi (De).
T Dobro veče, kuda idemo? | Godaften, hvor skal vi hen?
C Sig, at I skal til lufthavnen.
R Na [aerodrom], molim. | Til lufthavnen, tak.
A Dobro veče! Na aerodrom, molim. ; Idemo na aerodrom. ; Do aerodroma, molim. ; Na aerodrom, molim Vas.
B «Til lufthavnen» er na + akkusativ. Ordet er en ting i hankøn og ændrer sig ikke.
E Aerodrom tager na, og I er på vej derhen: akkusativ.
T U koliko sati je Vaš let? | Hvornår går Deres fly?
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
Z Naravno. Vežite se, molim. | Selvfølgelig. Spænd Dem fast, tak.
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
T Lepo! Evo, dolazi voz! | Dejligt! Se, nu kommer toget!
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
T Idite pravo do semafora, pa levo. | Gå lige ud til trafiklyset og så til venstre.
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
Z Nema na čemu. Prijatno! | Det var så lidt. Hav det godt!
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
T Da, prozori su veliki. Imate li pitanja? | Ja, vinduerne er store. Har De spørgsmål?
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
Z Naravno. Zovite me sutra. | Selvfølgelig. Ring til mig i morgen.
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
Z Nema na čemu, komšije smo! | Det var så lidt, vi er jo naboer!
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
Z Dogovoreno! Danas su palačinke! | Aftalt! I dag er det pandekager!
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
T Super! Ja trčim, ali ne volim zimu. | Super! Jeg løber, men jeg kan ikke lide vinteren.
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
Z Dogovoreno. Ponesi vodu! | Aftalt. Tag vand med!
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
T Film počinje u devet. Ja kupujem karte. | Filmen begynder klokken ni. Jeg køber billetterne.
C Sig, at du så køber popcorn.
R Onda ja kupujem [kokice]. | Så køber jeg popcorn.
A Dobro, ja kupujem kokice. ; A ja kupujem kokice. ; Super, ja kupujem kokice. ; Onda ja kupujem kokice i sok.
B Onda (så) først, og ja for at vise, at det er din del.
E Kokice er popcorn og er altid flertal.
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
Z Spavaš u kolima! | Du kan sove i bilen!
! Tara er en nationalpark i det vestlige Serbien med skov og udsigt over floden Drina.

# a1-utakmica | Utakmica | Kampen | Deda Dragan | pivo | Du er hjemme hos Marko, og hans bedstefar ser fodbold. Han siger du, og du siger Vi (De).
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
T Gol! Gol! Vidiš li ti ovo?! | Mål! Mål! Ser du det?!
C Sig, at det er fantastisk.
R [Fantastično|Neverovatno]! | Fantastisk!
A To je fantastično! ; Ovo je fantastično! ; Super! ; Bravo! ; Sjajno! ; Odlično!
B Ét udråb er nok, og det ender på -o.
E Fantastično ender på -o, fordi det er «det»: det er fantastisk.
Z Ti nam donosiš sreću! Ostani do kraja! | Du bringer os held! Bliv til slutningen!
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
T Dobro. Pijte mnogo čaja i odmarajte se. | Godt. Drik meget te, og hvil Dem.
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
Z Posle jela. Brzo ozdravite! | Efter maden. God bedring!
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
T A kakav je telefon? | Og hvordan ser telefonen ud?
C Sig, at den er sort og ny.
R Crn je i [nov]. | Den er sort og ny.
A Crn i nov. ; Telefon je crn i nov. ; Nov je i crn. ; Moj telefon je crn i nov.
B Første tillægsord, så je, så resten.
E Telefon er hankøn: nov uden endelse.
T Trenutak … Da, evo ga! | Et øjeblik … Ja, her er den!
C Sig, at det er din telefon, og sig tusind tak.
R To je moj telefon! Hvala Vam [puno|mnogo]! | Det er min telefon! Tusind tak!
A Da, to je moj! Hvala Vam mnogo! ; Jeste, to je on! Hvala Vam! ; To je on! Mnogo Vam hvala! ; To je moj telefon! Mnogo Vam hvala!
B To je om det, du ser. Takken får «meget» til sidst.
E Puno og mnogo er begge «meget, mange».
Z Imate sreće! Potpišite ovde, molim. | De er heldig! Skriv under her, tak.
! Imate sreće er «De er heldig», ordret «De har held».

# a1-internet | Ne radi internet | Internettet virker ikke | Podrška | krovovi | Du ringer til internetudbyderen. I siger Vi (De).
T Dobar dan, korisnička podrška. | Goddag, kundeservice.
C Sig, at internettet ikke virker.
R Dobar dan. Internet ne [radi]. | Goddag. Internettet virker ikke.
A Internet ne radi. ; Dobar dan! Ne radi mi internet. ; Kod mene ne radi internet. ; Ne radi internet.
B «Virker» er det samme ord som «arbejder».
E Raditi er «at arbejde» og om ting «at virke». Ne står lige foran.
T Od kada ne radi? | Siden hvornår?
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
Z Hvala na strpljenju! | Tak for tålmodigheden!
! Ne radi siger man om alt, der er i stykker eller lukket: lift ne radi, muzej ne radi.

# a1-policija | Gde je moja torba? | Hvor er min taske? | Policajac | skupstina | Din taske er væk, og du taler med en betjent. I siger Vi (De).
T Dobar dan. U čemu je problem? | Goddag. Hvad er problemet?
C Sig, at din taske er væk.
R Nema moje [torbe]! | Min taske er væk!
A Dobar dan. Nema moje torbe. ; Ne mogu da nađem svoju torbu. ; Ne znam gde je moja torba. ; Moje torbe nema!
B Nema er «er her ikke, er væk» og kræver genitiv.
E Efter nema står genitiv: moja torba bliver til moje torbe.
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
T Da li je to ona torba tamo, pored klupe? | Er det den taske derovre, ved siden af bænken?
C Sig ja, det er den, og sig tak til Gud.
R Da, to je ona! [Hvala] bogu! | Ja, det er den! Gudskelov!
A Jeste, to je ona! Hvala bogu! ; Da! Hvala bogu! ; Da, to je ona! Hvala Vam! ; Da, to je moja torba! Hvala bogu!
B Tasken er hunkøn, så «den» er ona. «Gudskelov» er ordret «tak til Gud».
E Hvala bogu er «gudskelov»: bog står i dativ, bogu.
Z Pazite na stvari! Prijatan dan! | Pas på Deres ting! Hav en god dag!
! Politiets nummer i Serbien er 192.
`),
]
