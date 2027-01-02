import { parseStories } from '../dsl'

// «Ida i novi stan»: Ida er tilbage i Beograd for at lære serbisk. Kun nutid, men nu med kasus og lidt længere sætninger.

export const STORIES_A1 = parseStories('A1', `
# ida-a1-1 | Peti sprat | zgrada:0, krovovi:5
p Septembar je, i Ida je opet u Beogradu. Ali sada ne ostaje samo nedelju dana. Ostaje šest meseci! Uči srpski i traži stan.
> Det er september, og Ida er i Beograd igen. Men nu bliver hun ikke kun en uge. Hun bliver i seks måneder! Hun lærer serbisk og leder efter en lejlighed.
p Zgrada je stara i siva. Gospođa Nada čeka Idu ispred vrata. U ruci ima veliki ključ. / – Dobar dan! Stan je na petom spratu – kaže ona. / – A gde je lift? – pita Ida. / – Lift postoji. Ali ne radi.
> Bygningen er gammel og grå. Fru Nada venter på Ida foran døren. Hun har en stor nøgle i hånden. / – Goddag! Lejligheden er på femte sal, siger hun. / – Og hvor er elevatoren? spørger Ida. / – Der er en elevator. Men den virker ikke.
p Ida ima težak kofer. Prvi sprat. Drugi sprat. Na trećem spratu stoji jedan stariji čovek sa malim psom. / – Dobar dan, komšinice! – kaže on. – Ja sam Vasa, Vaš novi komšija. Kofer je težak, a ja imam vremena. / – Hvala Vam, ali … / – Nema «ali»! – kaže komšija i uzima kofer.
> Ida har en tung kuffert. Første sal. Anden sal. På tredje sal står en ældre mand med en lille hund. / – Goddag, nabo! siger han. – Jeg er Vasa, Deres nye nabo. Kufferten er tung, og jeg har tid. / – Tak, men … / – Der er ikke noget «men»! siger naboen og tager kufferten.
p Stan je mali: jedna soba, kuhinja i kupatilo. U sobi su krevet, sto i dve stolice. Na zidu je stara slika Dunava. / – Nije veliki – kaže gospođa Nada. – Ali pogledajte kroz prozor.
> Lejligheden er lille: et værelse, et køkken og et badeværelse. I værelset er der en seng, et bord og to stole. På væggen hænger et gammelt billede af Donau. / – Den er ikke stor, siger fru Nada. – Men se ud ad vinduet.
p Ida gleda. Vidi crvene krovove, jednu crkvu i, daleko, reku. Peti sprat je visoko. Sada zna zašto voli ovaj stan.
> Ida kigger. Hun ser røde tage, en kirke og, langt væk, floden. Femte sal er højt oppe. Nu ved hun, hvorfor hun kan lide den her lejlighed.
p – Koliko košta? – pita. / – Trista evra mesečno. I jedna kafa nedeljno kod mene – kaže gospođa Nada. / Ida se smeje i uzima ključ. Ključ je težak i star, kao zgrada. / – A kad lift počinje da radi? / – Uskoro – kaže komšija Vasa. – Tako kažu već deset godina.
> – Hvad koster den? spørger hun. / – Tre hundrede euro om måneden. Og en kop kaffe om ugen hos mig, siger fru Nada. / Ida ler og tager nøglen. Nøglen er tung og gammel, ligesom bygningen. / – Og hvornår begynder elevatoren at virke? / – Snart, siger naboen Vasa. – Det har de sagt i ti år.
N stan | lejlighed (hankøn) | stan, stanu | Min lejlighed er lille. | Moj [stan] je mali. | Stan er hankøn, derfor moj og mali.
N ključ | nøgle (hankøn) | ključ, ključa | Jeg kan ikke finde nøglen. | Ne mogu da nađem [ključ]. | Nøglen er det, man ikke kan finde. En ting i hankøn ændrer sig ikke i akkusativ.
N sprat | etage, sal (hankøn) | sprat, spratu | Hun bor på femte sal. | Ona stanuje na petom [spratu]. | Efter na om et sted står lokativ: -u.
N lift | elevator (hankøn) | lift, lifta | Elevatoren virker ikke. | [Lift] ne radi. | Elevatoren er subjekt og står i grundform.
N komšija | nabo (mand) | komšija, komšiju | Min nabo har en hund. | Moj [komšija] ima psa. | Komšija ender på -a, men er hankøn om en mand, derfor moj.
N težak | tung, svær | težak, teška | Kufferten er tung. | Kofer je [težak]. | Kofer er hankøn: težak. I hunkøn falder a’et ud: teška.
? Hvor længe bliver Ida i Beograd denne gang? | Seks måneder.
? Hvem hjælper Ida med kufferten? | Naboen Vasa fra tredje sal.
? Hvad siger de om elevatoren? | At den snart kommer til at virke, og det har de sagt i ti år.
F Personerne og bygningen er digtet. Prisen er også digtet.
U Belgrado (italiensk Wikipedia) | Belgrado

# ida-a1-2 | Prvi čas | studentski:0, cas:2
p Ponedeljak je. Ida ide na kurs srpskog jezika. Škola je u centru, blizu Studentskog trga. Ona ne čeka lift, ide peške sa petog sprata. / – Srećno! – kaže komšija Vasa. Njegov pas maše repom.
> Det er mandag. Ida skal på kursus i serbisk. Skolen ligger i centrum, tæt på Studentski trg. Hun venter ikke på elevatoren, hun går ned fra femte sal. / – Held og lykke! siger naboen Vasa. Hans hund logrer.
p Čas počinje u devet. Ida dolazi u pet do devet. Nastavnica se zove Olga. Ona je niska i brza, i ne govori engleski. / – Na mom času svi govore samo srpski – kaže nastavnica. – I ja, i vi!
> Timen begynder klokken ni. Ida kommer fem minutter i ni. Læreren hedder Olga. Hun er lille og hurtig, og hun taler ikke engelsk. / – I min time taler alle kun serbisk, siger læreren. – Både jeg og I!
p Pored Ide sedi Pjer iz Francuske. On uči srpski zbog ljubavi: njegova devojka je iz Niša. Iza njih sedi Ajše iz Turske. Ona već zna mnogo reči, jer turski i srpski imaju mnogo istih reči: jastuk, čarapa, šećer.
> Ved siden af Ida sidder Pierre fra Frankrig. Han lærer serbisk på grund af kærligheden: hans kæreste er fra Niš. Bag dem sidder Ayşe fra Tyrkiet. Hun kan allerede mange ord, for tyrkisk og serbisk har mange ens ord: pude, strømpe, sukker.
p – Prvi zadatak je lak – kaže nastavnica. – Svako kaže jednu reč koju voli. / – Ljubav – kaže Pjer. / – Kajmak! – kaže Ajše. Svi se smeju. / Pjer ne zna šta je kajmak, ali razume smeh. Ida misli. Koju reč voli? / – Polako – kaže ona.
> – Den første opgave er let, siger læreren. – Hver især siger et ord, I kan lide. / – Kærlighed, siger Pierre. / – Kajmak! siger Ayşe. Alle ler. / Pierre ved ikke, hvad kajmak er, men han forstår latteren. Ida tænker. Hvilket ord kan hun lide? / – Polako (roligt), siger hun.
p – Odlična reč! – kaže nastavnica Olga. – To je i moja omiljena reč. Drugi zadatak je težak: polako učite, ali učite svaki dan. To je zadatak za ceo život!
> – Et fremragende ord! siger læreren Olga. – Det er også mit yndlingsord. Den anden opgave er svær: lær langsomt, men lær hver dag. Det er en opgave for hele livet!
p Posle časa Ida ne razume sve, ali razume mnogo. Ispred škole traži ključ od stana. Nema ga u torbi! Gde je? U džepu. Polako, Ida, polako.
> Efter timen forstår Ida ikke alt, men hun forstår meget. Foran skolen leder hun efter nøglen til lejligheden. Den er ikke i tasken! Hvor er den? I lommen. Rolig, Ida, rolig.
N čas | time, lektion (hankøn) | čas, časa, času | Timen begynder klokken ni. | [Čas] počinje u devet. | Čas er en undervisningstime og er her subjekt.
N nastavnica | lærer (kvinde) | nastavnica, nastavnicu | Jeg kan ikke høre læreren. (en kvinde) | Ne čujem [nastavnicu]. | Læreren er den, man ikke hører: akkusativ, -u.
N reč | ord (hunkøn) | reč, reči | Jeg forstår ikke det ord. | Ne razumem tu [reč]. | Reč er hunkøn på en konsonant og ændrer sig ikke i akkusativ ental, men ta bliver til tu.
N zadatak | opgave (hankøn) | zadatak, zadatka | Opgaven er let. | [Zadatak] je lak. | Zadatak er hankøn, derfor lak.
N polako | langsomt, roligt | polako | Tal langsomt, vær venlig. | Govorite [polako], molim Vas. | Polako bøjes ikke.
N razumeti | forstå | razumeti, razume, razumem | Hun forstår ikke alt. | Ona ne [razume] sve. | Ona er «hun»: razume. Ne står lige foran.
? Hvorfor lærer Pierre serbisk? | Hans kæreste er fra Niš.
? Hvorfor kan Ayşe allerede mange ord? | Tyrkisk og serbisk har mange ens ord.
? Hvor er Idas nøgle? | I lommen.
F Kurset og personerne er digtet. Ordene jastuk, čarapa og šećer findes på tyrkisk som yastık, çorap og şeker. Studentski trg er en virkelig plads i centrum.
U Det serbiske sprog (italiensk Wikipedia) | Lingua_serba

# ida-a1-3 | Miris paprike | prodavac:0, paprika:3
p Subota je, i Ida nema čas. U celoj zgradi miriše na pečenu papriku. Na svakom spratu! / – Šta se dešava? – pita Ida komšiju. / – Jesen je – kaže Vasa. – Sada svi prave ajvar. Ti ne znaš šta je ajvar? Idemo na pijacu!
> Det er lørdag, og Ida har ikke undervisning. I hele bygningen dufter der af bagte peberfrugter. På hver etage! / – Hvad sker der? spørger Ida naboen. / – Det er efterår, siger Vasa. – Nu laver alle ajvar. Ved du ikke, hvad ajvar er? Vi går på markedet!
p Pijaca je puna ljudi. Na pijaci su velike crvene paprike. Komšija Vasa ne kupuje odmah. Prvo gleda, onda pita, pa onda opet gleda. / – Koliko košta kilogram? / – Sto pedeset – kaže prodavac. / – Mnogo! / – Za Vas, sto trideset.
> Markedet er fuldt af mennesker. På markedet er der store, røde peberfrugter. Naboen Vasa køber ikke med det samme. Først kigger han, så spørger han, og så kigger han igen. / – Hvad koster et kilo? / – Hundrede og halvtreds, siger sælgeren. / – Det er meget! / – For Dem hundrede og tredive.
p Kupuju dvadeset kilograma. Dvadeset! Kesa je teška, a Ida nosi dve. Lift, naravno, ne radi.
> De køber tyve kilo. Tyve! Posen er tung, og Ida bærer to. Elevatoren virker selvfølgelig ikke.
p U Nadinoj kuhinji je toplo. Nada peče papriku, Vasa je čisti, a Ida meša. Ajvar se meša dugo, dva ili tri sata. Meša levom rukom, pa meša desnom. Ruka je boli. / – Da li je gotovo? – pita. / – Polako – kaže Nada. – Ajvar voli strpljenje. / Ida zna tu reč: polako!
> I Nadas køkken er der varmt. Nada bager peberfrugterne, Vasa renser dem, og Ida rører. Man rører i ajvar længe, to eller tre timer. Hun rører med venstre hånd, og så rører hun med højre. Hun har ondt i armen. / – Er den færdig? spørger hun. / – Roligt, siger Nada. – Ajvar elsker tålmodighed. / Det ord kender Ida: polako!
p Uveče je na stolu petnaest tegli. Ida stavlja ajvar na topao hleb. Ćuti. Jede. Opet ćuti. / – Šta kažeš? – pita Nada. / – Kako se kaže na srpskom kad nešto nije dobro, nego mnogo, mnogo bolje? / – Kaže se «mljac» – kaže Vasa.
> Om aftenen står der femten glas på bordet. Ida kommer ajvar på varmt brød. Hun tier. Hun spiser. Hun tier igen. / – Hvad siger du? spørger Nada. / – Hvad siger man på serbisk, når noget ikke er godt, men meget, meget bedre? / – Man siger «mljac», siger Vasa.
p Ida nosi svoju teglu u stan. Sutra ide na kurs i nosi ajvar za nastavnicu Olgu, za Pjera i za Ajše. Tegla je topla, kao ova kuća.
> Ida tager sit glas med ned i lejligheden. I morgen skal hun på kursus og tager ajvar med til læreren Olga, til Pierre og til Ayşe. Glasset er varmt, ligesom det her hus.
N paprika | peberfrugt (hunkøn) | paprika, papriku, paprike, paprici | Nada bager peberfrugterne. | Nada peče [papriku|paprike]. | Det, hun bager, står i akkusativ. Ental papriku bruges tit om hele portionen, ligesom «hun køber fisk».
N pijaca | marked (hunkøn) | pijaca, pijaci, pijacu | Vi går på markedet. | Idemo na [pijacu]. | I er på vej derhen: akkusativ, -u.
N tegla | glas, krukke (hunkøn) | tegla, teglu, tegli | Glasset er varmt. | [Tegla] je topla. | Tegla er et glas med låg. Et drikkeglas er čaša.
N mešati | røre, blande | mešati, meša | Ida rører i maden. | Ida [meša] jelo. | Ida er «hun»: meša. Maden er det, man rører, så der er ingen præposition.
N topao | varm | topao, topla, toplo, toplom | Brødet er varmt. | Hleb je [topao]. | Hleb er hankøn: topao. I hunkøn bliver o’et til l: topla.
N nositi | bære, tage med | nositi, nosi | Ida bærer to poser. | Ida [nosi] dve kese. | Ida er «hun»: nosi.
? Hvorfor dufter hele bygningen? | Alle er ved at lave ajvar.
? Hvor meget peberfrugt køber de? | Tyve kilo.
? Hvem giver Ida ajvar? | Læreren Olga, Pierre og Ayşe.
F Ajvar laves af bagte røde peberfrugter om efteråret, og mange familier laver den hjemme i store portioner. Personerne og priserne er digtet.
U Ajvar (italiensk Wikipedia) | Ajvar

# ida-a1-4 | Mačka sa krova | macka:0, krovovi:2
p Petak uveče. Napolju pada kiša. Ida sedi za stolom i uči nove reči. Pred njom je tegla ajvara i topao hleb. Odjednom čuje nešto čudno. Mjau! / Ide do prozora. Na krovu, ispod prozora, sedi mala siva mačka. Krov je mokar. Mačka je mokra i gladna.
> Fredag aften. Det regner udenfor. Ida sidder ved bordet og lærer nye ord. Foran hende står et glas ajvar og varmt brød. Pludselig hører hun noget mærkeligt. Mjav! / Hun går hen til vinduet. På taget under vinduet sidder en lille grå kat. Taget er vådt. Katten er våd og sulten.
p – Dođi, maco! – kaže Ida i otvara prozor. Mačka gleda Idu. Ida gleda mačku. Mačka ne dolazi. / – Da li si gladna? Hoćeš li sir? Mleko? / Mačka čuje reč «sir» i odmah ulazi.
> – Kom, mis! siger Ida og åbner vinduet. Katten ser på Ida. Ida ser på katten. Katten kommer ikke. / – Er du sulten? Vil du have ost? Mælk? / Katten hører ordet «ost» og kommer straks ind.
p Mačka jede sir, pije vodu i spava na Idinom krevetu. Ali čija je? Ida uzima telefon i zove Marka. / – Nemam pojma šta da radim! Mačka je u mom stanu. / – Mačka zna šta radi – kaže Marko. – Pitaj komšije.
> Katten spiser ost, drikker vand og sover på Idas seng. Men hvis er den? Ida tager telefonen og ringer til Marko. / – Jeg aner ikke, hvad jeg skal gøre! Der er en kat i min lejlighed. / – Katten ved godt, hvad den gør, siger Marko. – Spørg naboerne.
p Ujutru Ida nosi mačku od vrata do vrata i traži njenu kuću. Na četvrtom spratu kažu: nije naša. Na drugom spratu niko ne otvara. Gospođa Nada ne voli mačke, ali pita: «Da li je gladna?» Komšija Vasa traži svoje naočare i dugo gleda. / – Ta mačka? To je Mica! Ona nema jedan dom. Ona ima ceo krov.
> Om morgenen bærer Ida katten fra dør til dør og leder efter dens hjem. På fjerde sal siger de: den er ikke vores. På anden sal er der ingen, der åbner. Fru Nada kan ikke lide katte, men spørger: «Er den sulten?» Naboen Vasa leder efter sine briller og kigger længe. / – Den kat? Det er Mica! Hun har ikke ét hjem. Hun har hele taget.
p – Kako to misliš? / – Ponedeljkom jede kod mene. Utorkom kod pekara. A petkom, kad pada kiša, traži nov prozor.
> – Hvordan mener du? / – Om mandagen spiser hun hos mig. Om tirsdagen hos bageren. Og om fredagen, når det regner, leder hun efter et nyt vindue.
p Ida se smeje. Uveče opet pada kiša, i ona otvara prozor. Na stolu je malo sira. Mica ulazi kao gospođa, bez reči, i spava na toplom krevetu do jutra.
> Ida ler. Om aftenen regner det igen, og hun åbner vinduet. På bordet er der lidt ost. Mica kommer ind som en frue, uden et ord, og sover i den varme seng til om morgenen.
N mačka | kat (hunkøn) | mačka, mačku, mačke | Ida ser på katten. | Ida gleda [mačku]. | Katten er den, hun ser på: akkusativ, -u.
N krov | tag (hankøn) | krov, krova, krovu | Katten er på taget. | Mačka je na [krovu]. | Katten er der allerede: lokativ, -u.
N prozor | vindue (hankøn) | prozor, prozora | Åbn vinduet, vær sød. | Otvori [prozor], molim te. | En ting i hankøn ændrer sig ikke i akkusativ.
N kiša | regn (hunkøn) | kiša, kišu | Det regner. | Pada [kiša]. | På serbisk «falder regnen»: regnen er subjekt og står i grundform.
N tražiti | lede efter | tražiti, traži | Katten leder efter mad. | Mačka [traži] hranu. | Katten er «hun»: traži. Der er ingen præposition.
N gladan | sulten | gladan, gladna | Katten er sulten. | Mačka je [gladna]. | Mačka er hunkøn, derfor gladna.
? Hvad får katten til at komme ind? | Ordet «ost».
? Hvem kender katten? | Naboen Vasa. Den hedder Mica.
? Hvad gør Mica, når det regner om fredagen? | Hun leder efter et nyt vindue.
F Historien og katten er digtet. Katten på billedet bor ved kirkemuseet i Beograd.
U Huskatten (italiensk Wikipedia) | Felis_catus

# ida-a1-5 | Put na planinu | planina:0, vodopad:3
p Oktobar. Marko ima auto, slobodan vikend i ideju: / – Idemo na planinu! Na Mokru Goru. Tamo je vazduh čist, a noć je tiha. / – A Mica? – pita Ida. / – Mica je mačka sa krova. Ona ima celu zgradu.
> Oktober. Marko har en bil, en fri weekend og en idé: / – Vi tager op i bjergene! Til Mokra Gora. Der er luften ren, og natten er stille. / – Og Mica? spørger Ida. / – Mica er en kat fra taget. Hun har hele bygningen.
p Put traje četiri sata. Napolju pada kiša, ali u kolima je toplo. Marko peva, Ida gleda kroz prozor. Prvo vidi ravnicu, onda brda, a onda veliku zelenu planinu. / – Da li je to Tara? – pita. / – Jeste. Ta planina je na granici. Iza nje je Bosna.
> Turen tager fire timer. Det regner udenfor, men i bilen er der varmt. Marko synger, Ida ser ud ad vinduet. Først ser hun sletten, så bakker og så et stort, grønt bjerg. / – Er det Tara? spørger hun. / – Ja. Det bjerg ligger på grænsen. Bag det ligger Bosnien.
p Spavaju kod Markovog prijatelja Milana. On živi sam u drvenoj kući pored šume, sa dva psa i deset ovaca. / – Dobro došli! Kuća je mala, a šuma je velika – kaže Milan. – Jeste li gladni?
> De sover hos Markos ven Milan. Han bor alene i et træhus ved siden af skoven med to hunde og ti får. / – Velkommen! Huset er lille, men skoven er stor, siger Milan. – Er I sultne?
p Ujutru idu kroz šumu do vodopada. Put je uzak i mokar, ali to je lep put. Ida nema dobre cipele, ali ne govori ništa. Voda pada sa stene i peva. Nema telefona, nema auta, nema buke. Samo voda, drveće i tišina. Ida pije vodu sa izvora. Hladna je!
> Om morgenen går de gennem skoven til vandfaldet. Stien er smal og våd, men det er en smuk sti. Ida har ikke gode sko, men hun siger ikke noget. Vandet falder ned fra klippen og synger. Der er ingen telefon, ingen biler, ingen larm. Kun vand, træer og stilhed. Ida drikker vand fra kilden. Det er koldt!
p Jedan žut list pada pred Idu. / – Kako se kaže kad je tako tiho? – pita Ida. / – Kaže se «tišina» – odgovara Milan. – Ali kod nas ljudi ne govore tu reč. Mi je samo slušamo.
> Et gult blad falder ned foran Ida. / – Hvad siger man, når der er så stille? spørger Ida. / – Man siger «tišina» (stilhed), svarer Milan. – Men hos os siger folk ikke det ord. Vi lytter bare til den.
p U nedelju uveče su opet u gradu. Semafori, autobusi, ljudi. Ida otvara prozor i traži tišinu. Nema je. Ali na krovu sedi Mica i gleda je: gde si ti, i gde je moj sir?
> Søndag aften er de i byen igen. Trafiklys, busser, mennesker. Ida åbner vinduet og leder efter stilheden. Den er der ikke. Men på taget sidder Mica og ser på hende: hvor har du været, og hvor er min ost?
N planina | bjerg (hunkøn) | planina, planinu, planini | Vi tager op i bjergene. | Idemo na [planinu]. | På vej: akkusativ, -u. Serbisk siger «på bjerget» i ental.
N put | vej, tur (hankøn) | put, puta | Turen tager fire timer. | [Put] traje četiri sata. | Put er både «vej» og «rejse» og er her subjekt.
N šuma | skov (hunkøn) | šuma, šumu, šume | De går gennem skoven. | Idu kroz [šumu]. | Kroz (gennem) kræver akkusativ: -u.
N tišina | stilhed (hunkøn) | tišina, tišinu | Jeg kan lide stilheden. | Volim [tišinu]. | Det, man kan lide, står i akkusativ: -u.
N voda | vand (hunkøn) | voda, vodu, vode | Vandet er koldt. | [Voda] je hladna. | Voda er hunkøn, derfor hladna.
N padati | falde | padati, pada | Det regner hele dagen. | Ceo dan [pada] kiša. | Regnen er subjekt: pada.
? Hvor sover de? | Hos Markos ven Milan i et træhus ved skoven.
? Hvad fortæller Ida ikke? | At hun ikke har gode sko på.
? Hvem venter på Ida i byen? | Katten Mica på taget.
F Mokra Gora og Tara ligger i det vestlige Serbien tæt på grænsen til Bosnien-Hercegovina. Billedet af vandfaldet er taget ved Mokra Gora. Det andet billede viser et bjerg i Serbien, men ikke Tara. Milan er digtet.
U Parco nazionale di Tara (italiensk Wikipedia) | Parco_nazionale_di_Tara

# ida-a1-6 | Slava | svece:1, hleb:4
p Decembar je hladan. Na vratima stana na petom spratu stoji gospođa Nada. / – Devetnaestog decembra imamo slavu. Sveti Nikola! Ti dolaziš. To nije pitanje.
> December er kold. Ved døren til lejligheden på femte sal står fru Nada. / – Den nittende december har vi slava. Sankt Nikolaj! Du kommer. Det er ikke et spørgsmål.
p Ida zove Marka. / – Šta je slava? I šta nosim? / – Slava je porodični praznik – kaže Marko. – Svaka porodica ima svog sveca. Gori sveća, na stolu je kolač i dolaze gosti. Nosiš cveće ili vino. I ne jedeš ceo dan pre toga!
> Ida ringer til Marko. / – Hvad er slava? Og hvad skal jeg tage med? / – Slava er en familiefest, siger Marko. – Hver familie har sin helgen. Der brænder et lys, på bordet står et brød (kolač), og der kommer gæster. Du tager blomster eller vin med. Og du spiser ikke hele dagen før det!
p Vrata su otvorena. – Srećna slava! – kaže Ida i daje cveće. U sobi je dvadeset ljudi, a soba je mala. Porodica i gosti su svi tu. Na stolu gori velika sveća. Pored nje su kolač i žito. / – Prvo žito – kaže Nada tiho. – Jedna kašika. / Žito je slatko, sa orasima.
> Døren er åben. – Glædelig slava! siger Ida og giver hende blomsterne. Der er tyve mennesker i stuen, og stuen er lille. Familien og gæsterne er her alle sammen. På bordet brænder et stort lys. Ved siden af det står kolač og žito. / – Først žito, siger Nada stille. – Én skefuld. / Žito er sødt og har valnødder i.
p Onda počinje ručak. Supa. Riba, jer je post. Pa opet riba. Pa salata, pa ajvar, naš ajvar! Svaki gost sedi, jede i priča. Niko ne gleda na sat. / – Jedi, jedi – kaže komšija Vasa. – Gost ne sme da bude gladan.
> Så begynder middagen. Suppe. Fisk, for det er faste. Og så fisk igen. Og så salat, og så ajvar, vores ajvar! Hver gæst sidder, spiser og snakker. Ingen ser på uret. / – Spis, spis, siger naboen Vasa. – En gæst må ikke være sulten.
p – A kod vas, u Danskoj? – pita Nadin sin. – Ko je vaš svetac? / Ida misli. / – Nemamo sveca. Ali u decembru i mi palimo sveće. Mnogo sveća, na svakom prozoru. / – Onda ste vi skoro kao mi – kaže on. – Samo bez ribe.
> – Og hos jer i Danmark? spørger Nadas søn. – Hvem er jeres helgen? / Ida tænker. / – Vi har ikke nogen helgen. Men i december tænder vi også lys. Mange lys, i hvert vindue. / – Så er I næsten ligesom os, siger han. – Bare uden fisken.
p Napolju pada sneg. Ulica je bela i tiha; ista tišina kao na planini. Ida stoji na vratima. / – Hvala na pozivu – kaže. / – Kakav poziv? – kaže Nada. – Za slavu se ne zove. Ko je porodica, zna put.
> Udenfor sner det. Gaden er hvid og stille, den samme stilhed som i bjergene. Ida står ved døren. / – Tak for invitationen, siger hun. / – Hvilken invitation? siger Nada. – Man inviterer ikke til slava. Den, der er familie, kender vejen.
N slava | slava, familiens helgendag (hunkøn) | slava, slavu | Vi har slava i december. | U decembru imamo [slavu]. | Slava er det, man har: akkusativ, -u.
N sveća | lys, stearinlys (hunkøn) | sveća, sveće, sveću | Lyset står på bordet. | [Sveća] je na stolu. | Sveća er et stearinlys. Lys fra en lampe er svetlo.
N gost | gæst (hankøn) | gost, gosti, gosta | Gæsterne kommer klokken to. | [Gosti] dolaze u dva. | Flertal i hankøn: -i. Verbet står også i flertal.
N porodica | familie (hunkøn) | porodica, porodice | Min familie er stor. | Moja [porodica] je velika. | Porodica er hunkøn, derfor moja og velika.
N svetac | helgen (hankøn) | svetac, sveca | Hver familie har sin helgen. | Svaka porodica ima svog [sveca]. | En helgen er en person: -a i akkusativ. A’et i midten falder ud, og t og c smelter sammen.
N vrata | dør (altid flertal) | vrata, vratima | Døren er åben. | [Vrata] su otvorena. | Vrata er altid flertal i intetkøn, derfor su og otvorena.
? Hvad må man tage med til en slava? | Blomster eller vin.
? Hvorfor er der fisk på bordet? | Det er faste.
? Hvad fortæller Ida om Danmark? | At man også tænder mange lys i december.
F Slava er en serbisk-ortodoks skik, og hver familie fejrer sin egen helgen. Nikoljdan er den 19. december og en af de mest udbredte. Den falder i fasten før jul, så maden er uden kød. Det er også rigtigt, at man efter gammel skik ikke inviterer. Personerne er digtet.
U Slava (italiensk Wikipedia) | Slava
`)
