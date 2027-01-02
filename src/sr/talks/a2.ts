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
T A kakvo je bilo vreme? | Og hvordan var vejret?
C Sig, at det regnede om lørdagen, men var varmt om søndagen.
R U subotu je [padala] kiša, ali u nedelju je bilo toplo. | Det regnede om lørdagen, men søndag var det varmt.
A U subotu je padala kiša, a u nedelju je bilo toplo. ; Padala je kiša u subotu, ali u nedelju je bilo toplo.
B Regnen er hunkøn: -la. «Det var» er bilo. Det lille je står efter dagen.
E Kiša er hunkøn, derfor padala. «Det var varmt» har intet subjekt, derfor bilo.
T Joj! A gde ste spavali? | Åh! Og hvor sov I?
C Sig, at I sov hos en ven.
R [Spavali] smo kod prijatelja. | Vi sov hos en ven.
A Kod prijatelja. ; Kod jednog prijatelja. ; Spavali smo kod jednog prijatelja.
B «Vi sov» i datid: formen på -li + det lille ord for «vi». «Hos» er kod + genitiv.
E Spavati er regelmæssigt: spava- + -li.
Z Sledeći put idem i ja! | Næste gang tager jeg med!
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
R Nisam! [Potpuno] sam mokar. | Nej! Jeg er helt våd.
A Nisam! Skroz sam mokar. ; Nisam! Potpuno sam mokra. ; Ne! Potpuno sam mokar. ; Nisam, mokra sam. ; Nisam, mokar sam.
B Et kort nej i datid er nisam. En mand er mokar, en kvinde mokra.
E Potpuno er «helt». Er du kvinde, siger du mokra sam.
T Uđi brzo! Naručio sam ti čaj. | Kom hurtigt ind! Jeg har bestilt te til dig.
C Sig tak, og at du betaler i dag.
R Hvala ti! Danas ja [plaćam]. | Tak! I dag betaler jeg.
A Hvala! Danas plaćam ja. ; Hvala! Ja plaćam danas. ; Hvala, danas ja častim. ; Hvala ti! Ja častim!
B Ja er med for at lægge tryk på «jeg».
E Plaćati: plaćam. Man kan også sige ja častim, «jeg giver».
Z E, tako može! | Ja, så er det i orden!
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
Z Sedi ovde, pored mene. | Sæt dig her, ved siden af mig.
! Trojica er «tre mænd». Om mænd har serbisk særlige ord for antal: dvojica, trojica.

# a2-nesreca | Šta se desilo? | Hvad er der sket? | Komšinica Jasna | prelaz | Du kommer haltende hjem med en bandage på foden. Jasna møder dig i opgangen. I siger Vi (De).
T Gospode! Šta se desilo? | Du godeste! Hvad er der sket?
C Sig, at det er en dum historie med en cykel.
R Glupa priča sa [biciklom]. | En dum historie med en cykel.
A To je glupa priča sa biciklom. ; To je glupa priča s biciklom. ; Pad s bicikla. ; Mala nesreća sa biciklom.
B «Med» er sa + instrumentalis.
E Bicikl er hankøn: instrumentalis på -om.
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
T Hvala bogu! Ja ću Vam kupiti hleb i mleko. | Gudskelov! Jeg skal nok købe brød og mælk til Dem.
C Sig, at hun virkelig er den bedste nabo.
R Vi ste stvarno [najbolja] komšinica! | De er virkelig den bedste nabo!
A Stvarno ste najbolja komšinica! ; Vi ste najbolja komšinica! ; Hvala Vam! Vi ste najbolja komšinica!
B «Den bedste» er naj- + «bedre». Naboen er en kvinde: -a.
E Dobar bliver til bolji og najbolji, og i hunkøn najbolja.
Z Ma hajde! Samo Vi odmarajte. | Ih, hold da op! De skal bare hvile Dem.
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
T Blago vama! Koliko dugo ćete ostati? | Hvor er I heldige! Hvor længe bliver I?
C Sig, at I bliver i ti dage.
R [Ostaćemo] deset dana. | Vi bliver i ti dage.
A Deset dana. ; Ostajemo deset dana. ; Mi ćemo ostati deset dana.
B Verbet står først: fjern -ti, og sæt «vi vil» på. Tidsrummet har ingen præposition.
E Ostati: osta- + ćemo. I ét ord, når det står først.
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
Z Dogovoreno! | Aftalt!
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
Z Hvala ti! Posle selidbe pečemo roštilj! | Tak! Efter flytningen griller vi!
! Når venner hjælper med at flytte, giver værten mad bagefter. Det er en del af aftalen.

# a2-poziv-vecera | Dođite na večeru | Kom til middag | Gospođa Nada | jelo | Din værtinde inviterer dig og din ven. I siger Vi (De).
T Dođite u petak na večeru, Vi i Vaš prijatelj! | Kom til middag på fredag, De og Deres ven!
C Sig tak, og at I kommer med glæde.
R Hvala Vam! [Rado] ćemo doći. | Tak! Vi kommer med glæde.
A Hvala! Rado ćemo doći. ; Hvala na pozivu! Rado ćemo doći. ; Hvala Vam, doći ćemo sa zadovoljstvom. ; Hvala Vam! Veoma rado!
B «Gerne» står først, så «vi vil» og til sidst grundformen.
E Rado er «gerne». Det er første led, så ćemo står alene på anden plads.
T Da li postoji nešto što ne jedete? | Er der noget, I ikke spiser?
C Sig, at din ven ikke spiser kød.
R Moj prijatelj ne [jede] meso. | Min ven spiser ikke kød.
A Prijatelj ne jede meso. ; Da, moj prijatelj ne jede meso. ; On ne jede meso. ; Moj prijatelj je vegetarijanac.
B Vennen er «han», så verbet står i han-formen.
E Jesti: jedem, jedeš, jede.
T Nema problema, napraviću posnu sarmu. | Ikke noget problem, jeg laver sarma uden kød.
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
Z U sedam. I nemojte da jedete pre toga! | Klokken syv. Og spis ikke noget inden!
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
T Baš mi je žao! Da li ti nešto treba? | Det er jeg ked af! Har du brug for noget?
C Sig nej tak, du skal bare sove.
R Ne, hvala. Samo [moram] da spavam. | Nej tak. Jeg skal bare sove.
A Ne treba, hvala. Samo moram da spavam. ; Ne, hvala. Treba samo da spavam. ; Ništa, hvala. Moram samo da spavam.
B «Er nødt til» + da + nutid i «jeg».
E Morati: moram da spavam.
T Dobro, javi se sutra. I pij čaj! | Okay, giv lyd i morgen. Og drik te!
C Lov at skrive til hende i morgen.
R [Javiću] ti se sutra. | Jeg giver lyd i morgen.
A Javljam ti se sutra. ; Hoću! Pisaću ti sutra. ; Pisaću ti sutra. ; Važi, javiću ti se sutra.
B «Give lyd fra sig» er javiti se + dativ. Verbet først, så ti, så se.
E Javiti se: javi- + ću. Små ord: ti før se.
Z Brzo ozdravi! | God bedring!
! Je l' da? er «ikke også?» og siges hele tiden i daglig tale.
`),
  ...parseTalks('A2', 'På restaurant', `
# a2-porudzbina | Šta biste želeli? | Hvad kunne De tænke Dem? | Konobar | splavovi | Du er ude at spise med en ven. Tjeneren siger Vi (De).
T Dobro veče! Jeste li izabrali? | Godaften! Har I valgt?
C Sig, at I først tager to supper.
R Prvo ćemo [uzeti] dve supe. | Først tager vi to supper.
A Prvo dve supe, molim Vas. ; Jesmo. Prvo dve supe, molim. ; Jesmo. Prvo ćemo dve supe. ; Uzećemo prvo dve supe.
B Prvo er første led, så «vi vil» står på anden plads og grundformen efter.
E Uzeti er «tage», det afsluttede verbum: I bestiller én gang.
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
T Izvrsno. I flašu crnog vina? | Udmærket. Og en flaske rødvin?
C Sig kun to glas, for I kører bil.
R Samo dve čaše, jer [vozimo]. | Kun to glas, for vi kører bil.
A Samo dve čaše. Vozimo. ; Samo dve čaše, vozimo. ; Ne, samo dve čaše, jer vozimo.
B Efter to får hunkøn -e. Jer giver grunden.
E Voziti er «køre»: vozimo er «vi kører».
Z Onda donosim i veliku flašu vode. | Så kommer jeg også med en stor flaske vand.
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
Z A kafa i kolač su na račun kuće! | Og kaffe og kage er på husets regning!
! Na račun kuće er «på husets regning». Man bliver tit budt en kaffe eller en rakija.

# a2-racun-zajedno | Zajedno ili odvojeno? | Samlet eller hver for sig? | Konobar | dinari | I er fire venner, som har spist. Tjeneren siger Vi (De).
T Da li je sve bilo u redu? | Var alt i orden?
C Sig, at alt var meget lækkert.
R Sve je [bilo] veoma ukusno! | Alt var meget lækkert!
A Da, sve je bilo odlično! ; Sve je bilo odlično! ; Bilo je veoma ukusno! ; Da, bilo je veoma ukusno. ; Jeste, sve je bilo veoma ukusno!
B Sve (alt) er intetkøn, så både «var» og tillægsordet ender på -o.
E Biti i datid: sve je bilo.
T Drago mi je. Zajedno ili odvojeno? | Det glæder mig. Samlet eller hver for sig?
C Sig samlet, du betaler.
R [Zajedno], molim. Ja plaćam. | Samlet, tak. Jeg betaler.
A Zajedno. Ja plaćam. ; Zajedno, ja častim. ; Zajedno, ja plaćam. ; Zajedno, molim Vas. Ja častim.
B Gentag ordet fra spørgsmålet, og brug ja, så der er tryk på «jeg».
E Zajedno er «sammen», odvojeno er «adskilt».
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
Z I donesi mi parče, da vidim! | Og tag et stykke med til mig, så jeg kan se!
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
T Odakle ste? Dobro govorite srpski! | Hvor kommer De fra? De taler godt serbisk!
C Sig tak, og at du har lært i et år.
R Hvala! [Učim] već godinu dana. | Tak! Jeg har lært i et år.
A Hvala! Učim ga godinu dana. ; Hvala Vam! Učim srpski već godinu dana. ; Hvala! Učim srpski godinu dana. ; Iz Danske. Učim već godinu dana.
B Serbisk bruger nutid, når noget begyndte før og stadig er i gang.
E Učim već godinu dana: «jeg har lært i et år og lærer stadig».
T Bravo! Evo, gotovo. Kako Vam se sviđa? | Flot! Sådan, færdig. Hvad synes De om det?
C Sig, at du er meget glad for det.
R Veoma mi se [sviđa]! | Det kan jeg virkelig godt lide!
A Mnogo mi se sviđa! ; Baš mi se sviđa! ; Super je! Veoma mi se sviđa! ; Odlično je, mnogo mi se sviđa!
B Det, man kan lide, er subjekt. Personen er mi, og rækkefølgen er mi se.
E Sviđati se: det er ental, derfor sviđa.
Z Drago mi je! Vidimo se za mesec dana. | Det glæder mig! Vi ses om en måned.
! Za mesec dana er «om en måned», ordret «om en måned af dage».

# a2-popravka | Popravka telefona | Telefonen skal repareres | Majstor | kiosk | Din telefon er faldet på gulvet. Reparatøren siger Vi (De).
T Dobar dan. U čemu je problem? | Goddag. Hvad er problemet?
C Sig, at skærmen er gået i stykker.
R [Ekran] se razbio. | Skærmen er gået i stykker.
A Razbio se ekran. ; Ekran je razbijen. ; Telefon mi je pao i ekran se razbio. ; Ekran mi se razbio.
B Skærmen er hankøn og subjekt. Efter se falder je væk.
E Ekran er «skærm». Razbiti se er «gå i stykker».
T Da vidim … Da li se uključuje? | Lad mig se … Kan den tændes?
C Sig ja, men lyden virker ikke.
R Da, ali [zvuk] ne radi. | Ja, men lyden virker ikke.
A Uključuje se, ali zvuk ne radi. ; Da, ali nema zvuka. ; Da, ali ne radi zvuk. ; Uključuje se, ali nema zvuka.
B «Virker» er raditi. Lyden er subjekt.
E Zvuk er «lyd» og hankøn.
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
Z Evo Vam potvrda. Vidimo se sutra! | Her er en kvittering. Vi ses i morgen!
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
T Avionom ili običnom poštom? | Med fly eller almindelig post?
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
Z Popunite ovaj formular, molim. | Udfyld den her formular, tak.
! I køen spørger man ko je poslednji?, «hvem er den sidste?», og så ved man, hvem man kommer efter.

# a2-vracanje | Kupovina cipela | Skokøb | Prodavac | centar | Du prøver sko. I siger Vi (De).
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
T Da li Vam treba kesa? | Har De brug for en pose?
C Sig nej tak, du tager dem på nu.
R Ne treba, [nosim] ih odmah. | Nej tak, jeg har dem på med det samme.
A Ne, hvala. Nosim ih odmah. ; Ne treba, hvala. ; Ne, hvala, nosim ih odmah. ; Ne, hvala. Obuću ih odmah.
B «Have på» er nositi, og skoene er «dem».
E Nositi: nosim. At tage sko på er obuti, og tøj er obući.
Z E, neka su sa srećom! | Held og lykke med dem!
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
