import { parseStories } from '../dsl'

// Fortsættelsen af «Ida u Beogradu» (de første fire kapitler står i stories.ts). Kun prezent og korte sætninger.

export const STORIES_A0 = parseStories('A0', `
# ida-5 | Porodica | kuca:0, jelo:3
p Danas je nedelja. Ida je kod Marka. Ovo je njegova porodica: mama Vesna, tata Dragan i baba Mira.
> I dag er det søndag. Ida er hjemme hos Marko. Det her er hans familie: mor Vesna, far Dragan og bedstemor Mira.
p – Dobar dan! Ja sam Ida. / – Dobro došla! – kaže mama. – Ručak je spreman. / – Mama je dobra kuvarica – kaže Marko. – Ali i baba!
> – Goddag! Jeg er Ida. / – Velkommen! siger mor. – Frokosten er klar. / – Mor er en god kok, siger Marko. – Men det er bedstemor også!
p Porodica je velika, a sto je mali. Supa je topla. Hleb je topao. Burek je iz pekare. / – Hoćeš li još supe? – pita baba. / – Ne, hvala. Nisam gladna – kaže Ida.
> Familien er stor, men bordet er lille. Suppen er varm. Brødet er varmt. Bureken er fra bageriet. / – Vil du have mere suppe? spørger bedstemor. / – Nej tak. Jeg er ikke sulten, siger Ida.
p – Nije gladna? – kaže baba. – Evo bureka! Evo sira! / Marko kaže tiho: / – Baba ne razume tu reč. Kod nas si uvek gladna.
> – Ikke sulten? siger bedstemor. – Her er burek! Her er ost! / Marko siger stille: / – Det ord forstår bedstemor ikke. Hjemme hos os er du altid sulten.
p Ručak je dug. Posle ručka Ida gleda staru sliku. / – Ko je ovo? / – To sam ja – kaže baba. – A ovo je deda. Ovo je moja porodica, i ti si sada tu.
> Frokosten er lang. Efter frokosten ser Ida på et gammelt billede. / – Hvem er det? / – Det er mig, siger bedstemor. – Og det her er bedstefar. Det her er min familie, og nu er du her også.
N porodica | familie (hunkøn) | porodica | Min familie er i Danmark. | Moja [porodica] je u Danskoj. | Porodica er «familie». Den er hunkøn, derfor moja.
N baba | bedstemor (hunkøn) | baba | Min bedstemor er gammel. | Moja [baba|baka] je stara. | Baba er «bedstemor». Baka betyder det samme.
N gladan | sulten | gladan, gladna | Hun er sulten. | Ona je [gladna]. | Ona er «hun», derfor gladna. En mand er gladan.
N ručak | frokost, middag (hankøn) | ručak, ručka | Frokosten er klar. | [Ručak] je spreman. | Ručak er hankøn, derfor spreman.
G dug=lang ; ja=mig, jeg ; tu=det, den<taj ; još=mere
? Hvem bor der i huset? | Marko, hans mor og far og bedstemor Mira.
? Hvorfor giver bedstemor Ida mere mad? | Hun «forstår ikke» ordene «ikke sulten».
? Hvem er på det gamle billede? | Bedstemor som ung og bedstefar.
F Personerne er digtet. Søndagsfrokost hos familien er almindeligt i Serbien, og gæster får tit budt mad flere gange.
U Serbisk mad | Cucina_serba

# ida-6 | Voz za Novi Sad | pruga:0, kuca:2, karlovci:4
p Ida i Marko su na stanici. Stanica je velika. Voz za Novi Sad je brz i nov. / – Dve karte, molim – kaže Marko. / – Izvolite. Voz ide u devet.
> Ida og Marko er på stationen. Stationen er stor. Toget til Novi Sad er hurtigt og nyt. / – To billetter, tak, siger Marko. / – Værsgo. Toget kører klokken ni.
p – Gde je naše mesto? – pita Ida. / – Ovde, kraj prozora. / Ida gleda kroz prozor: kuće, drveće i Dunav. / – Da li si gladna? – pita Marko. – Baba misli na tebe. Imam burek.
> – Hvor er vores plads? spørger Ida. / – Her, ved vinduet. / Ida ser ud ad vinduet: huse, træer og Donau. / – Er du sulten? spørger Marko. – Bedstemor tænker på dig. Jeg har burek.
p Novi Sad je lep grad. Ulice su mirne, a kuće su žute i crvene. / – Ovde stanuje moja sestra – kaže Marko. – Ona je deo porodice, ali nema vremena. Uvek radi!
> Novi Sad er en smuk by. Gaderne er rolige, og husene er gule og røde. / – Her bor min søster, siger Marko. – Hun er en del af familien, men hun har ikke tid. Hun arbejder altid!
p Na drugoj strani reke je velika tvrđava. To je Petrovaradin. / – Opet tvrđava! – kaže Ida. / – Srbija ima mnogo tvrđava – kaže Marko.
> På den anden side af floden er en stor fæstning. Det er Petrovaradin. / – En fæstning igen! siger Ida. / – Serbien har mange fæstninger, siger Marko.
p Uveče su opet na stanici. Voz dolazi. Ida je umorna i srećna. / – Hvala za ovaj dan – kaže ona. / Marko ne govori ništa. On opet spava kraj prozora.
> Om aftenen er de på stationen igen. Toget kommer. Ida er træt og glad. / – Tak for den her dag, siger hun. / Marko siger ingenting. Han sover igen ved vinduet.
N voz | tog (hankøn) | voz | Hvor er toget? | Gde je [voz]? | Voz er «tog».
N stanica | station (hunkøn) | stanica, stanici | Stationen er tæt på. | [Stanica] je blizu. | Her er stationen subjekt og står i grundform. Efter na hedder det na stanici.
N prozor | vindue (hankøn) | prozor, prozora | Vinduet er stort. | [Prozor] je veliki. | Prozor er hankøn, derfor veliki.
N opet | igen | opet | Det regner igen. | [Opet] pada kiša. | Opet er «igen». Ordet bøjes ikke.
G voz ide=toget kører ; strani=side<strana ; drugoj=anden<drugi ; misli na=tænker på<misliti ; ne govori ništa=siger ingenting<govoriti
? Hvornår kører toget? | Klokken ni: u devet.
? Hvem tænker på, om Ida er sulten? | Bedstemor. Hun har givet burek med.
? Hvad laver Marko på vej hjem? | Han sover ved vinduet.
F Mellem Beograd og Novi Sad kører der et hurtigtog, og fæstningen Petrovaradin ligger på den anden side af Donau. Personerne og afgangen klokken ni er digtet.
U Novi Sad | Novi_Sad
U Petrovaradin | Petrovaradin

# ida-7 | Kiša | kisobran:0, biblioteka:1, macka:3
p Danas pada kiša. Ulica je prazna i siva. Ida nema kišobran. / – Gde je stanica? Gde je autobus? – misli ona.
> I dag regner det. Gaden er tom og grå. Ida har ikke nogen paraply. / – Hvor er stoppestedet? Hvor er bussen? tænker hun.
p Autobus ne dolazi. Ali tu je biblioteka. Vrata su otvorena. Unutra je toplo i tiho.
> Bussen kommer ikke. Men her er et bibliotek. Døren er åben. Indenfor er der varmt og stille.
p – Dobar dan. Šta tražite? – pita žena. / – Tražim … toplo mesto – kaže Ida. – Pada kiša, a ja nemam kišobran. / Žena se smeje. / – Ovo je dobro mesto za kišu. Izvolite, sedite. Da li volite knjige?
> – Goddag. Hvad leder De efter? spørger en kvinde. / – Jeg leder efter … et varmt sted, siger Ida. – Det regner, og jeg har ikke nogen paraply. / Kvinden ler. / – Det her er et godt sted til regn. Værsgo, sæt Dem ned. Kan De lide bøger?
p Kraj prozora spava crna mačka. Ida ima malu knjigu. To je knjiga za decu. Ona čita polako: / – «Mačka je crna. Mačka ima kuću.» Razumem! Sve razumem!
> Ved vinduet sover en sort kat. Ida har en lille bog. Det er en bog for børn. Hun læser langsomt: / – «Katten er sort. Katten har et hus.» Jeg forstår det! Jeg forstår det hele!
p Opet gleda kroz prozor. Kiša više ne pada. Ali Ida ne ide kući. Ona čita. Kišobran joj više ne treba.
> Hun ser ud ad vinduet igen. Det regner ikke mere. Men Ida går ikke hjem. Hun læser. Hun har ikke brug for en paraply mere.
N kiša | regn (hunkøn) | kiša, kišu | Regnen er kold. | [Kiša] je hladna. | Kiša er «regn». Den er hunkøn, derfor hladna.
N kišobran | paraply (hankøn) | kišobran | Min paraply er sort. | Moj [kišobran] je crn. | Kišobran er lavet af kiša, «regn», og braniti, «beskytte».
N knjiga | bog (hunkøn) | knjiga, knjigu, knjige | Bogen er ny. | [Knjiga] je nova. | Her er bogen subjekt: knjiga. Er det den, man har eller læser, hedder det knjigu.
N mačka | kat (hunkøn) | mačka | Hvor er katten? | Gde je [mačka]? | Mačka er «kat», også når man ikke ved, om det er en han eller hun.
G joj=hun (ordret «til hende»)<ona ; treba=har brug for<trebati ; se smeje=ler<smejati se ; više ne=ikke mere ; čita=læser<čitati
? Hvorfor går Ida ind på biblioteket? | Det regner, og hun har ikke nogen paraply.
? Hvilken slags bog læser hun? | En bog for børn.
? Hvad gør hun, da regnen holder op? | Hun bliver siddende og læser.
F På skiltet på billedet står der БИБЛИОТЕКА, bibliotek, med kyrilliske bogstaver. Ida, kvinden og katten er digtet.
U Det kyrilliske alfabet på serbisk | Alfabeto_cirillico_serbo

# ida-8 | Srećan rođendan! | baloni:0, pekara-bw:1, sok:3
p Danas je subota, i danas je Markov rođendan. Ida ima poklon. To je knjiga o Danskoj. Mačka je na slici!
> I dag er det lørdag, og i dag er det Markos fødselsdag. Ida har en gave. Det er en bog om Danmark. Der er en kat på billedet!
p Ida je prvo u pekari. / – Dobar dan! Imate li tortu? / – Da. Je li to za rođendan? / – Jeste! / – Imamo malu tortu sa čokoladom. / – Odlično! Koliko košta? / Torta nije skupa.
> Først er Ida hos bageren. / – Goddag! Har De lagkage? / – Ja. Er det til en fødselsdag? / – Ja, det er det! / – Vi har en lille lagkage med chokolade. / – Fint! Hvad koster den? / Kagen er ikke dyr.
p – Srećan rođendan, Marko! / – Hvala! Uđi, svi su tu! / Porodica je tu, i prijatelji. Svi pevaju, a muzika je glasna.
> – Tillykke med fødselsdagen, Marko! / – Tak! Kom ind, alle er her! / Familien er her, og vennerne. Alle synger, og musikken er høj.
p – Ovo je poklon za tebe – kaže Ida. / – Kakav lep poklon! Hvala! / – A torta? – pita baba. – Gde je torta? Ja sam gladna! / Svi se smeju.
> – Det her er en gave til dig, siger Ida. / – Sikke en fin gave! Tak! / – Og kagen? spørger bedstemor. – Hvor er kagen? Jeg er sulten! / Alle ler.
p Sada je kasno. Ida gleda grad kroz prozor. Beograd ne spava. / – Sutra idem u Dansku – kaže ona tiho. / – Ali dolaziš opet – kaže Marko. / – Naravno. Ovde imam prijatelja. I babu!
> Nu er det sent. Ida ser på byen gennem vinduet. Beograd sover ikke. / – I morgen rejser jeg til Danmark, siger hun stille. / – Men du kommer igen, siger Marko. / – Selvfølgelig. Her har jeg en ven. Og en bedstemor!
N rođendan | fødselsdag (hankøn) | rođendan | Min fødselsdag er i dag. | Moj [rođendan] je danas. | Rođendan er «fødselsdag». Den er hankøn, derfor moj.
N poklon | gave (hankøn) | poklon | Det her er en gave til dig. | Ovo je [poklon] za tebe. | Poklon er «gave».
N torta | lagkage (hunkøn) | torta, tortu | Kagen er god. | [Torta] je dobra. | Torta er en lagkage eller festkage. En lille kage hedder kolač.
N svi | alle | svi | Er alle her? | Da li su [svi] ovde? | Svi er «alle» om mennesker og er flertal, derfor su.
G kakav=sikke en, hvilken ; pevaju=synger<pevati ; je li=er det<biti ; se smeju=ler<smejati se ; idem=rejser (jeg)<ići ; o=om ; glasna=høj (om lyd)<glasan
? Hvad får Marko i gave? | En bog om Danmark.
? Hvem spørger efter kagen? | Bedstemor.
? Hvor skal Ida hen i morgen? | Hjem til Danmark.
F Personerne er digtet. Hos bagere i Beograd kan man både få brød, burek og kager.
U Beograd | Belgrado
`)
