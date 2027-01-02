import { parseTalks } from '../dsl'

// Samtalerne på B1, emne for emne. Formatet er forklaret i dsl.ts. Id'er og replikkernes rækkefølge må ikke ændres.
// Kondicional og datid i «jeg»-form røber kønnet, så svarene bruger «vi», nutid, fremtid eller en vending uden køn.

export const TOPICS_B1 = ['Fortæl en historie', 'Arbejde og uddannelse', 'Bolig og naboer', 'Ting, der går galt', 'Mening og diskussion', 'Venner og følelser', 'Kultur og traditioner', 'Planer og drømme']

export const TALKS_B1 = [
  ...parseTalks('B1', 'Fortæl en historie', `
# b1-lift | Zaglavljeni u liftu | Fanget i elevatoren | Milica | zgrada | Du kommer for sent til aftensmad hos Milica, fordi I sad fast i elevatoren.
T Gde ste vi? Večera se ohladila! | Hvor har I været? Maden er blevet kold!
C Undskyld, og sig, at I sad fast i elevatoren.
R Izvini, [zaglavili] smo se u liftu. | Undskyld, vi sad fast i elevatoren.
A Izvini, bili smo zaglavljeni u liftu. ; Zaglavili smo se u liftu. ; Izvini, lift je stao.
B «Sidde fast» er zaglaviti se. Formen på -li og det lille ord for «vi» kommer før se.
E Zaglaviti se er afsluttet: det skete én gang. Det lille ord for «vi» står før se.
T Ne mogu da verujem! Koliko dugo? | Det er løgn! Hvor længe?
C Sig, at I ventede næsten en time.
R [Čekali] smo skoro sat vremena. | Vi ventede næsten en time.
A Skoro sat vremena. ; Skoro jedan sat. ; Čekali smo skoro jedan sat. ; Bili smo tamo skoro sat vremena.
B Det uafsluttede «vente» i datid + «næsten» + «en times tid».
E Et tidsrum uden za kræver det uafsluttede verbum: čekati.
T I šta ste radili sve to vreme? | Og hvad lavede I al den tid?
C Sig, at mens I ventede, fortalte naboen vittigheder.
R Dok smo čekali, komšija je [pričao] viceve. | Mens vi ventede, fortalte naboen vittigheder.
A Komšija je pričao viceve. ; Dok smo čekali, komšija nam je pričao viceve. ; Komšija nam je pričao viceve.
B «Mens» er dok. To ting på samme tid: begge verber er uafsluttede.
E Pričao er uafsluttet, for det foregik, mens I ventede.
T Ha-ha! A ko vas je izvukao? | Ha-ha! Og hvem fik jer ud?
C Sig, at mesteren til sidst kom og åbnede døren.
R Na kraju je došao majstor i [otvorio] vrata. | Til sidst kom mesteren og åbnede døren.
A Majstor je došao i otvorio vrata. ; Na kraju je majstor otvorio vrata. ; Došao je majstor i otvorio vrata.
B «Til sidst» er na kraju. To handlinger i en kæde: begge verber er afsluttede.
E Otvorio er afsluttet: det næste, der sker i historien.
Z Dobro je. Sedite, podgrejaću supu! | Godt så. Sæt jer, jeg varmer suppen!
! Zaglaviti se bruges også om en dør eller en skuffe, der sidder fast.

# b1-macka-krov | Mačka na krovu | Katten på taget | Vasa | macka | Vasa så brandbilen på gaden og vil høre, hvad der skete.
T Šta se desilo? Video sam vatrogasce! | Hvad skete der? Jeg så brandvæsenet!
C Sig, at katten klatrede op på taget.
R Mačka se [popela] na krov. | Katten klatrede op på taget.
A Mačka se popela na krov zgrade. ; Naša mačka se popela na krov. ; Moja mačka se popela na krov.
B «Klatre op» er popeti se. Katten er hunkøn. Efter na står retningen i akkusativ.
E Popela er hunkøn af popeti se. Je falder væk efter se.
T Pa kako je izašla? | Hvordan kom den da ud?
C Sig, at nogen havde glemt at lukke vinduet.
R Neko je [zaboravio] da zatvori prozor. | Nogen glemte at lukke vinduet.
A Neko nije zatvorio prozor. ; Neko je ostavio otvoren prozor. ; Prozor je bio otvoren.
B «Nogen» er neko og får verbet i hankøn. Derefter da + det afsluttede «lukke».
E Neko (nogen) bøjes altid som hankøn: zaboravio.
T A zašto nije sama sišla? | Og hvorfor kom den ikke selv ned?
C Sig, at den var bange, fordi det var højt.
R Bojala se jer je bilo [visoko]. | Den var bange, fordi det var højt.
A Plašila se jer je bilo visoko. ; Bilo je visoko i bojala se. ; Bojala se, bilo je visoko.
B «Være bange» er bojati se i datid, hunkøn. «Det var» uden subjekt er intetkøn.
E «Det var højt» har intet subjekt, derfor intetkøn: bilo, visoko.
T I? Da li je sad dobro? | Og? Har den det godt nu?
C Sig, at den har det godt og sover hele dagen.
R Dobro je i [spava] ceo dan. | Den har det godt og sover hele dagen.
A Dobro je. Spava ceo dan. ; Jeste, spava ceo dan. ; Dobro je, ceo dan spava.
B «Have det godt» er biti dobro. «Hele dagen» står i akkusativ uden præposition.
E Han-formen spava bruges også om katten: ona spava.
Z Mačke! Uvek se vrate kad su gladne. | Katte! De kommer altid tilbage, når de er sultne.
! Brandvæsenet hedder vatrogasci, og én brandmand er vatrogasac.

# b1-izgubljeni | Kako smo se izgubili | Da vi for vild | Marko | planina | Du fortæller Marko om en tur i bjergene.
T Kako je bilo na planini? | Hvordan var det i bjergene?
C Sig, at det var smukt, men at I for vild.
R Bilo je lepo, ali smo se [izgubili]. | Det var smukt, men vi for vild.
A Bilo je prelepo, ali smo se izgubili. ; Lepo, ali smo se izgubili. ; Bilo je lepo, ali izgubili smo se.
B «Fare vild» er izgubiti se. Efter «men» kommer det lille ord for «vi» og så se.
E Efter ali kan de små ord stå med det samme: ali smo se.
T Stvarno? Zar niste imali mapu? | Virkelig? Havde I da ikke et kort?
C Sig, at I havde et kort, men at telefonen løb tør for strøm.
R Imali smo mapu, ali se telefon [ispraznio]. | Vi havde et kort, men telefonen løb tør for strøm.
A Mapa je bila u telefonu, a telefon se ispraznio. ; Jesmo, ali se telefon ispraznio. ; Imali smo, ali telefon je bio prazan.
B «Løbe tør for strøm» er isprazniti se: blive tom. Telefonen er hankøn.
E Prazan er «tom», og isprazniti se er «blive tom».
T I šta ste uradili? | Og hvad gjorde I?
C Sig, at I fulgte stien ned til landsbyen.
R Išli smo [stazom] do sela. | Vi fulgte stien til landsbyen.
A Pratili smo stazu do sela. ; Išli smo stazom dole do sela. ; Spustili smo se stazom do sela.
B «Gå ad en vej» siges med instrumentalis uden præposition. «Hen til» er do + genitiv.
E Ići stazom er «gå ad stien»: instrumentalis uden præposition.
T Da li vas je bilo strah? | Var I bange?
C Sig: lidt, indtil I så lys i et hus.
R Malo, [dok] nismo videli svetlo u jednoj kući. | Lidt, indtil vi så lys i et hus.
A Malo, a onda smo videli svetlo u jednoj kući. ; Jeste malo, dok nismo videli svetlo. ; Da, dok nismo videli svetlo u jednoj kući.
B «Indtil» er dok + en nægtelse. I datid står nægtelsen i det lille ord: nismo.
E Dok nismo videli betyder «indtil vi så», selv om der står en nægtelse.
Z Sledeći put idem s vama. Poznajem svaku stazu! | Næste gang tager jeg med. Jeg kender hver sti!
! Strah me je er «jeg er bange», ordret «frygt er mig».

# b1-novcanik | Nađen novčanik | Den fundne pung | Policajac | prelaz | Du har fundet en pung i bussen og går ind på politistationen.
T Dobar dan. Izvolite? | Goddag. Hvad kan jeg hjælpe med?
C Sig, at I har fundet en pung i bussen.
R Dobar dan. [Našli] smo novčanik u autobusu. | Goddag. Vi har fundet en pung i bussen.
A Našli smo novčanik u autobusu. ; Dobar dan, našli smo ovaj novčanik u autobusu. ; Našli smo jedan novčanik u autobusu.
B «Finde» er naći, og i datid bliver stammen naš-. Derefter tingen i akkusativ.
E Naći bliver i datid našao, našla, našli.
T U kojem autobusu? | I hvilken bus?
C Sig i linje 31, cirka klokken ni.
R U [liniji] trideset jedan, oko devet sati. | I linje 31, cirka klokken ni.
A Na liniji trideset jedan, oko devet. ; U trideset jedinici, oko devet. ; Linija trideset jedan, oko devet sati.
B «I» om et sted: lokativ. «Cirka» er oko.
E Linija er hunkøn: lokativ liniji.
T Da li ste gledali šta je unutra? | Har De set, hvad der er i den?
C Sig, at der er penge og et kørekort i den.
R Unutra ima [novca] i jedna vozačka dozvola. | Der er penge og et kørekort i den.
A Unutra su novac i vozačka dozvola. ; Ima novca i vozačka dozvola. ; U njemu su novac i jedna vozačka dozvola.
B «Der er noget» er ima + genitiv. «Kørekort» er to ord: køre + tilladelse.
E Ima novca er «der er (nogle) penge»: genitiv.
T Hvala vam. Vlasnik će se obradovati. | Tak. Ejeren bliver glad.
C Spørg, om De skal skrive jeres navn et sted.
R Da li treba negde da [upišemo] ime? | Skal vi skrive vores navn et sted?
A Treba li negde da upišemo ime? ; Da li negde treba da napišemo ime? ; Da li vam treba naše ime?
B «Skal» er her treba da. «Et sted» er negde. Det afsluttede verbum er «skrive ind».
E Upisati er «skrive ind i noget»: upišem, upišemo.
Z Da, ovde, molim vas. Svaka čast! | Ja, her, tak. Det er flot gjort!
! Svaka čast er ros: «al ære» eller «godt gået».
`),
  ...parseTalks('B1', 'Arbejde og uddannelse', `
# b1-razgovor-posao | Razgovor za posao | Jobsamtalen | Gospođa Kovač | novi-beograd | Du er til samtale i et lille firma i Novi Beograd.
T Dobro došli. Recite mi nešto o sebi. | Velkommen. Fortæl mig noget om Dem selv.
C Sig, at du kommer fra Danmark og har fem års erfaring.
R Dolazim iz Danske i imam pet godina [iskustva]. | Jeg kommer fra Danmark og har fem års erfaring.
A Ja sam iz Danske i imam pet godina iskustva. ; Iz Danske sam i imam pet godina iskustva. ; Dolazim iz Danske. Imam pet godina iskustva.
B «Fra» er iz + genitiv. Efter fem står «år» i genitiv flertal, og «erfaring» også i genitiv.
E Mængden (pet godina) styrer genitiv: iskustva.
T Zašto želite da radite kod nas? | Hvorfor vil De arbejde hos os?
C Sig, at jeres projekter interesserer dig meget.
R Vaši projekti me veoma [zanimaju]. | Deres projekter interesserer mig meget.
A Veoma me zanimaju vaši projekti. ; Zanimaju me vaši projekti. ; Vaši projekti me veoma interesuju.
B Projekterne er subjekt i flertal. Den, der er interesseret, står i akkusativ.
E Zanima me er «det interesserer mig». Flertal: zanimaju me.
T Šta biste rekli da je vaša najbolja osobina? | Hvad vil De sige er Deres bedste egenskab?
C Sig, at du lærer hurtigt og godt kan lide at arbejde i et team.
R Brzo učim i volim da radim u [timu]. | Jeg lærer hurtigt og kan godt lide at arbejde i et team.
A Brzo učim i volim timski rad. ; Brzo učim. Volim da radim u timu. ; Učim brzo i volim rad u timu.
B To ting i nutid, bundet sammen med i. Efter «kan lide» kommer da + nutid.
E Efter u om et sted står lokativ: timu.
T Imate li vi pitanja za mene? | Har De spørgsmål til mig?
C Spørg, om man kan arbejde hjemmefra.
R Da li može da se radi od [kuće]? | Kan man arbejde hjemmefra?
A Može li da se radi od kuće? ; Da li je moguće raditi od kuće? ; Da li se može raditi od kuće?
B «Man kan» er može da se + han-formen. «Hjemmefra» er od + genitiv.
E Raditi od kuće er fast: «arbejde hjemmefra».
Z Dva dana nedeljno, naravno. Javićemo vam se do petka. | To dage om ugen, selvfølgelig. De hører fra os senest fredag.
! Do petka er «senest fredag». Javiti se er «give lyd fra sig».

# b1-slobodan-dan | Slobodan dan | En fridag | Šef | novi-beograd | Du vil bede din chef om en fridag. Chefen siger De til dig.
T Izvolite, sedite. O čemu se radi? | Værsgo, sid ned. Hvad drejer det sig om?
C Spørg, om du må få fri på fredag.
R Da li bih u petak [mogao|mogla] da dobijem slobodan dan? | Kunne jeg få fri på fredag?
A Da li mogu da dobijem slobodan dan u petak? ; Može li slobodan dan u petak? ; Da li mogu u petak da dobijem slobodan dan?
B Det høflige «kunne jeg» er bih + formen på -o eller -la. «Få» er dobiti.
E Mogao siger en mand, mogla en kvinde.
T Hm, petak nije lak dan. Da li je hitno? | Hm, fredag er ikke en nem dag. Haster det?
C Sig, at du skal hente familien i lufthavnen.
R Moram da [dočekam] porodicu na aerodromu. | Jeg skal hente familien i lufthavnen.
A Treba da dočekam porodicu na aerodromu. ; Dolazi mi porodica i moram na aerodrom. ; Porodica mi dolazi u petak.
B «Være nødt til» + da + det afsluttede «tage imod». Familien står i akkusativ.
E Dočekati er «tage imod nogen, der kommer». Man venter dem: dočekam.
T A ko će završiti izveštaj? | Og hvem gør rapporten færdig?
C Sig, at den bliver færdig senest torsdag.
R Izveštaj će biti [gotov] do četvrtka. | Rapporten bliver færdig senest torsdag.
A Biće gotov do četvrtka. ; Završiću ga do četvrtka. ; Izveštaj će biti završen do četvrtka.
B Futur af «være»: će biti. Rapporten er hankøn. «Senest» er do + genitiv.
E Gotov er «færdig», og do četvrtka er «senest torsdag».
T U tom slučaju, može. | I så fald er det i orden.
C Sig mange tak, og at du arbejder længere på mandag.
R Hvala vam mnogo! U ponedeljak ću raditi [duže]. | Mange tak! På mandag arbejder jeg længere.
A Mnogo vam hvala! U ponedeljak radim duže. ; Puno hvala. U ponedeljak ću raditi duže. ; Hvala! Radiću duže u ponedeljak.
B Tak til en, man siger De til, kræver vam. Futur: det lille ord står efter dagen.
E Dug bliver til duži, og som biord duže.
Z Nema potrebe. Uživajte s porodicom! | Det behøver De ikke. Nyd det med familien!
! O čemu se radi? er fast: «hvad drejer det sig om?».

# b1-ispit | Posle ispita | Efter eksamen | Jovana | studentski | Jovana har lige været til eksamen, og du vil høre, hvordan det gik.
T Uf, gotovo je! | Puh, så er det overstået!
C Spørg, hvordan det gik.
R Kako je [prošlo]? | Hvordan gik det?
A Kako je bilo? ; I, kako je prošlo? ; Kako je prošao ispit?
B «Gå (godt eller skidt)» er proći. Uden subjekt står det i intetkøn i datid.
E Kako je prošlo? er fast. Uden subjekt: -lo.
T Dobro, mislim. Profesor je postavio tri teška pitanja. | Godt, tror jeg. Professoren stillede tre svære spørgsmål.
C Spørg, om hun vidste alle svarene.
R Da li si znala sve [odgovore]? | Vidste du alle svarene?
A Jesi li znala sve odgovore? ; Jesi li sve znala? ; Da li si sve znala?
B Jovana er en kvinde: -la. «Alle svarene» står i akkusativ flertal.
E Akkusativ flertal i hankøn ender på -e: sve odgovore.
T Dva jesam, treći nisam. Rezultati su u sredu. | To kunne jeg, det tredje ikke. Resultaterne kommer på onsdag.
C Sig, at hun sikkert har bestået.
R Sigurno si [položila]! | Du har helt sikkert bestået!
A Sigurno si prošla! ; Položila si, sigurno! ; Ma, sigurno si položila.
B «Bestå» er položiti (en eksamen). Det lille ord for «du» står efter «sikkert».
E Položiti er «bestå», polagati er «gå til eksamen».
T Iz tvojih usta u božje uši! | Gid du får ret! (ordret: fra din mund til Guds ører)
C Sig, at I skal fejre det med en kage.
R Hajde da to [proslavimo] tortom! | Kom, lad os fejre det med en kage!
A Hajde da proslavimo! ; Idemo na tortu! ; Hajde da proslavimo uz tortu!
B «Lad os» er hajde da + vi-formen af det afsluttede «fejre».
E Proslaviti er afsluttet: proslavimo. Tortom er instrumentalis.
Z Čekaj do srede! … Dobro, može i danas. | Vent til onsdag! … Okay, i dag er også fint.
! På serbiske universiteter er 6 den laveste karakter, man består med, og 10 den højeste.

# b1-novi-kolega | Novi kolega | Den nye kollega | Filip | centar | Filip begynder på dit arbejde i dag, og du viser ham rundt. I siger du.
T Zdravo, ja sam Filip. Prvi dan mi je. | Hej, jeg er Filip. Det er min første dag.
C Byd velkommen, og tilbyd at vise ham kontoret.
R Dobro došao! Hoćeš da ti [pokažem] kancelariju? | Velkommen! Skal jeg vise dig kontoret?
A Dobro došao! Pokazaću ti kancelariju. ; Dobro došao! Da ti pokažem kancelariju? ; Zdravo, dobro došao! Hoćeš da ti pokažem kancelariju?
B Til én mand hedder det dobro došao. «Skal jeg …?» er hoćeš da + jeg-formen.
E Pokazati: pokažem. Den, man viser noget, står i dativ: ti.
T Može, hvala. Gde se ovde pije kafa? | Ja tak. Hvor drikker man kaffe her?
C Sig, at køkkenet er for enden af gangen.
R Kuhinja je na kraju [hodnika]. | Køkkenet er for enden af gangen.
A Na kraju hodnika. ; U kuhinji, na kraju hodnika. ; Kafa je u kuhinji, na kraju hodnika.
B «For enden af» er na kraju + genitiv.
E Na kraju har genitiv: hodnika.
T A kakav je šef? | Og hvordan er chefen?
C Sig, at han er streng, men retfærdig.
R Strog je, ali [pravedan]. | Han er streng, men retfærdig.
A On je strog, ali pravedan. ; Strog, ali pravedan. ; Šef je strog, ali pravedan.
B To tillægsord i hankøn med «men» imellem. Uden «han» kommer det første tillægsord før je.
E Pravedan kommer af pravda, «retfærdighed».
T Dobro je. I kad je ručak? | Det er godt. Og hvornår er der frokost?
C Sig klokken tolv, og at han kan gå med jer.
R U dvanaest. Možeš da [ideš] s nama. | Klokken tolv. Du kan gå med os.
A U podne. Hajde s nama! ; U dvanaest. Hajde s nama. ; U dvanaest, možeš s nama.
B Klokkeslæt med u. Derefter «du kan» + da + du-formen af «gå». «Med os» er instrumentalis.
E Ići: idem, ideš. Med os: s nama.
Z Odlično, hvala! Već mi se sviđa. | Super, tak! Jeg kan allerede lide det.
! Dobrodošli eller dobro došli siges til flere eller høfligt, dobro došla til en kvinde.
`),
  ...parseTalks('B1', 'Bolig og naboer', `
# b1-stanodavac | Računi i depozit | Regninger og depositum | Stanodavac | kuca | Du ser på en lejlighed og taler med udlejeren.
T Evo, ovo je stan. Šta mislite? | Værsgo, her er lejligheden. Hvad synes De?
C Sig, at den er lys, og spørg, hvor meget huslejen er.
R Svetao je. Kolika je [kirija]? | Den er lys. Hvor høj er huslejen?
A Lepo, svetao je. Kolika je kirija? ; Stan je svetao. Kolika je kirija? ; Svetao je. Koliko je kirija?
B Lejligheden er hankøn. «Hvor stor» om huslejen er hunkøn.
E Kolika (hvor stor) retter sig efter kirija, som er hunkøn.
T Kao što piše u oglasu. Depozit je jedna kirija. | Som der står i annoncen. Depositummet er én måneds husleje.
C Spørg, om regningerne er inkluderet.
R Da li su računi [uključeni]? | Er regningerne inkluderet?
A Jesu li računi uključeni? ; Da li su računi uključeni u cenu? ; A računi? Da li su uključeni?
B «Regningerne» er hankøn flertal, og «inkluderet» ender på det samme.
E Uključen kommer af uključiti. Flertal i hankøn: uključeni.
T Grejanje jeste, struja i internet nisu. | Varmen er, strøm og internet er ikke.
C Spørg, fra hvornår lejligheden er ledig.
R Od kada je stan [slobodan]? | Fra hvornår er lejligheden ledig?
A Od kad je stan slobodan? ; Kad je stan slobodan? ; Od kada je slobodan?
B «Fra hvornår» er od kada. «Ledig» er det samme ord som «fri».
E Slobodan er både «fri» og «ledig».
T Od prvog u mesecu. | Fra den første i måneden.
C Sig, at du gerne vil tænke over det, og at du ringer i morgen.
R Želim da [razmislim]. Zvaću vas sutra. | Jeg vil gerne tænke over det. Jeg ringer til Dem i morgen.
A Moram da razmislim. Javiću vam se sutra. ; Razmisliću i zvaću vas sutra. ; Želim da razmislim. Javljam se sutra.
B «Tænke over det» er razmisliti, afsluttet. Futur af zvati: zva- + ću.
E Razmisliti er «tænke det igennem»: razmislim.
Z Naravno. Ali nemojte dugo, ima dosta interesovanja. | Selvfølgelig. Men vent ikke for længe, der er en del interesse.
! Nogle steder siger man også stanarina om huslejen.

# b1-buka | Buka u dva noću | Larm klokken to om natten | Komšija Dejan | svetla | Din nabo har holdt fest til langt ud på natten. I siger du.
T Ćao, komšo! Kako si? | Hej, nabo! Hvordan går det?
C Sig, at du er træt, fordi musikken spillede til klokken tre.
R Slabo, muzika je [svirala] do tri. | Ikke så godt, musikken spillede til klokken tre.
A Ne baš dobro, muzika je svirala do tri. ; Loše spavam, muzika je svirala do tri. ; Loše. Muzika je svirala do tri noću.
B Musikken er subjekt i hunkøn. «Til klokken tre» er do + tallet.
E Svirati er uafsluttet: det varede længe. Hunkøn: -la.
T Uh, izvini! Slavili smo moj rođendan. | Uh, undskyld! Vi fejrede min fødselsdag.
C Ønsk tillykke, men bed ham sige til næste gang.
R Srećan rođendan! Ali sledeći put nam [javi]. | Tillykke! Men sig til næste gang.
A Srećan rođendan! Samo nam javi sledeći put. ; Srećan rođendan! Ali javi nam sledeći put. ; Srećan rođendan! Sledeći put mi se javi.
B «Næste gang» står i akkusativ uden præposition. Bydeform af javiti: kort og uden -iti.
E Javiti er «give besked»: bydeform javi.
T Važi. Da li se čulo i kod Nade? | Aftale. Kunne det også høres hos Nada?
C Sig, at det kunne høres i hele bygningen.
R Čulo se u [celoj] zgradi. | Det kunne høres i hele bygningen.
A Čulo se svuda. ; Čulo se po celoj zgradi. ; Jeste, čulo se u celoj zgradi.
B «Man kunne høre» er čulo se, uden subjekt. Efter u om et sted: lokativ.
E Zgrada er hunkøn: lokativ celoj zgradi.
T Joj, sramota! Odneću joj tortu. | Åh, hvor pinligt! Jeg tager kage med op til hende.
C Sig, at det er en god idé, og spørg, om der er et stykke til jer.
R Dobra ideja! A ima li parče i za [nas]? | God idé! Og er der også et stykke til os?
A Odlična ideja! Ima li i za nas? ; Dobra ideja. Ima li parče za mene? ; Dobra ideja! A da li ima parče i za nas?
B «Er der» er ima li. «Til os» er za + akkusativ.
E Za har akkusativ: za nas, za mene.
Z Dva parčeta, komšo! Jedno za svaki sat buke. | To stykker, nabo! Et for hver times larm.
! Komšo! er den hyggelige måde at råbe «nabo!» på, til både mænd og kvinder.

# b1-majstor | Curi slavina | Hanen drypper | Majstor Ljuba | kofa | Vandhanen i køkkenet drypper, og mester Ljuba kommer forbi. I siger De.
T Dobar dan. Gde curi? | Goddag. Hvor drypper det?
C Sig, at hanen i køkkenet har dryppet siden i går.
R Slavina u kuhinji curi od [juče]. | Hanen i køkkenet har dryppet siden i går.
A Curi slavina u kuhinji, od juče. ; U kuhinji. Slavina curi od juče. ; Od juče curi slavina u kuhinji.
B Det er stadig i gang, så verbet står i nutid. «Siden» er od.
E Noget, der begyndte før og stadig varer, står i nutid på serbisk.
T Aha. Da li ste zatvorili vodu? | Aha. Har De lukket for vandet?
C Sig ja, og at I har sat en spand under.
R Jesmo, i [stavili] smo kofu ispod. | Ja, og vi har sat en spand under.
A Jesmo. Stavili smo kofu ispod. ; Da, i stavili smo kofu. ; Jesmo, a ispod smo stavili kofu.
B Kort «ja» for «vi» i datid er jesmo. Spanden står i akkusativ.
E Staviti er afsluttet: «sætte, lægge». Flere: -li.
T Pametno. Treba zameniti ovaj deo. | Klogt. Den her del skal skiftes.
C Spørg, hvor længe det varer.
R Koliko će to [trajati]? | Hvor længe vil det vare?
A Koliko traje? ; Koliko dugo će trajati? ; Koliko vremena treba?
B Futur: det lille ord će + grundformen. Det lille ord kommer lige efter spørgeordet.
E Efter će står grundformen: trajati.
T Pola sata, ako imam pravi deo u autu. | En halv time, hvis jeg har den rigtige del i bilen.
C Spørg, om han vil have kaffe imens.
R Hoćete li [kafu] u međuvremenu? | Vil De have kaffe imens?
A Jeste li za kafu u međuvremenu? ; Hoćete li kafu dok radite? ; Može kafa u međuvremenu?
B Høfligt spørgsmål: hoćete li + akkusativ. «Imens» er u međuvremenu.
E Kafa er det, han får: akkusativ kafu.
Z E, sad ste rekli pravu reč! | Ja, nu sagde De det rigtige ord!
! «Jeste li za kafu?» er et meget almindeligt tilbud. Man siger tit ja.

# b1-selidba | Pomoć oko selidbe | Hjælp til flytningen | Marko | stepenice | I skal flytte på lørdag, og du spørger Marko, om han kan hjælpe.
T Čujem da se selite! Kad? | Jeg hører, I flytter! Hvornår?
C Sig på lørdag, og spørg, om han kan hjælpe.
R U subotu. Da li bi [mogao] da nam pomogneš? | På lørdag. Kunne du hjælpe os?
A U subotu. Možeš li da nam pomogneš? ; U subotu. Da li možeš da nam pomogneš? ; Selimo se u subotu. Da li bi mogao da pomogneš?
B Høfligt spørgsmål til en mand: bi + formen på -o. «Os» er her dativ.
E Pomoći har dativ: nam. Marko er en mand: mogao.
T Naravno. Imate li kombi? | Selvfølgelig. Har I en varevogn?
C Sig, at din kollega låner jer sin.
R Kolega će nam [pozajmiti] svoj. | En kollega låner os sin.
A Kolega nam pozajmljuje svoj. ; Da, kolega će nam pozajmiti kombi. ; Kolega će nam dati svoj kombi.
B Futur: će + det afsluttede «låne ud». «Sin egen» retter sig efter subjektet.
E Svoj: bilen er kollegaens, og kollegaen er subjekt.
T Super. Šta je najteže? | Super. Hvad er det tungeste?
C Sig vaskemaskinen, for der er ingen elevator.
R Veš mašina, jer [nema] lifta. | Vaskemaskinen, for der er ingen elevator.
A Veš mašina. Nema lifta. ; Veš mašina, zato što nema lifta. ; Najteža je veš mašina, jer nema lifta.
B «For» er jer. «Der er ikke» har genitiv efter sig.
E Nema + genitiv: lifta.
T Koji sprat? | Hvilken etage?
C Sig den fjerde, men at pizzaen er på jer.
R Četvrti, ali mi [častimo] picom! | Fjerde, men vi giver pizza!
A Četvrti. Ali mi častimo picom! ; Četvrti, ali pica je naša! ; Četvrti, ali posle mi častimo.
B Etagen er hankøn. «Give, spendere» er častiti, og det, man giver, står i instrumentalis.
E Častiti er «give, spendere»: ja častim, mi častimo.
Z Četvrti bez lifta? Onda dve pice. | Fjerde uden elevator? Så bliver det to pizzaer.
! Ja častim! er «jeg giver!». Den, der har fødselsdag, giver som regel de andre noget.
`),
  ...parseTalks('B1', 'Ting, der går galt', `
# b1-izgubljen-kofer | Kofer nije stigao | Kufferten kom ikke | Službenica | avion | Din kuffert er ikke kommet frem. Du står ved skranken i lufthavnen.
T Izvolite, kako mogu da pomognem? | Værsgo, hvordan kan jeg hjælpe?
C Sig, at din kuffert ikke er kommet.
R Moj kofer nije [stigao]. | Min kuffert er ikke kommet.
A Nije stigao moj kofer. ; Kofer mi nije stigao. ; Nema mog kofera.
B Kufferten er hankøn. Nægtet datid: nije + formen på -o.
E Stići bliver til stigao og stigla.
T Kojim letom ste došli? | Hvilket fly kom De med?
C Sig med flyet fra København klokken to.
R Letom iz Kopenhagena u [dva]. | Med flyet fra København klokken to.
A Iz Kopenhagena, u dva. ; Letom u dva iz Kopenhagena. ; Avionom iz Kopenhagena, u dva.
B «Med flyet» er instrumentalis uden præposition. «Fra» er iz + genitiv.
E Klokkeslæt står med u og tallet.
T Kako izgleda kofer? | Hvordan ser kufferten ud?
C Sig, at den er blå, mellemstor og har et rødt bånd.
R Plav je, srednje veličine, sa crvenom [trakom]. | Den er blå, mellemstor og med et rødt bånd.
A Plav, srednje veličine, sa crvenom trakom. ; Plav je, srednji, i ima crvenu traku. ; Plav je i ima crvenu traku.
B Egenskaben «mellemstor» står i genitiv: «af middel størrelse». «Med» er sa + instrumentalis.
E Sa + instrumentalis i hunkøn: crvenom trakom.
T Poslaćemo ga na vašu adresu čim stigne. | Vi sender den til Deres adresse, så snart den kommer.
C Spørg, hvornår det cirka bliver.
R [Kada] će to biti, otprilike? | Hvornår bliver det cirka?
A Kad će to otprilike biti? ; A kad otprilike? ; Kada mogu da ga očekujem?
B Spørgeordet først, så det lille ord for futur og «være» i grundform.
E Futur af «være»: će biti.
Z Najverovatnije sutra pre podne. | Højst sandsynligt i morgen formiddag.
! Čim stigne: efter «så snart» står det afsluttede verbum i nutid, også om fremtiden.

# b1-pokvaren-telefon | Telefon ne radi | Telefonen virker ikke | Serviser | trafika | Din telefon er faldet i vandet, og du er hos en reparatør. I siger De.
T Dobar dan. Šta nije u redu s telefonom? | Goddag. Hvad er der galt med telefonen?
C Sig, at den er faldet i vandet.
R [Pao] je u vodu. | Den er faldet i vandet.
A Upao je u vodu. ; Telefon je pao u vodu. ; Telefon mi je pao u vodu.
B Telefonen er hankøn. Retning: u + akkusativ.
E Pasti bliver i datid til pao og pala.
T Kad se to desilo? | Hvornår skete det?
C Sig i går aftes, og at den siden da ikke kan tændes.
R Sinoć, i od tada ne može da se [uključi]. | I går aftes, og siden da kan den ikke tændes.
A Sinoć. Od tada ne može da se uključi. ; Sinoć, i od tada neće da se uključi. ; Sinoć, i sad ne radi.
B «I går aftes» er ét ord. «Siden da» er od tada. «Tænde» er uključiti.
E Uključiti se er «tændes». Det modsatte er isključiti.
T Ostavite mi ga do sutra. Ne obećavam ništa. | Lad mig beholde den til i morgen. Jeg lover ikke noget.
C Sig, at billederne er det vigtigste.
R Najvažnije su mi [slike]. | Det vigtigste for mig er billederne.
A Važne su mi samo slike. ; Najvažnije su mi fotografije. ; Slike su mi najvažnije.
B «Det vigtigste» er naj- + den højere grad. «For mig» er dativ: mi.
E Slike er subjekt i flertal, derfor su.
T Pokušaću da ih spasim. | Jeg prøver at redde dem.
C Sig tak, og spørg, hvad det kommer til at koste.
R Hvala! Koliko će to da [košta]? | Tak! Hvad kommer det til at koste?
A Hvala. Koliko će koštati? ; Hvala vam! Koliko to košta? ; Hvala! Koliko će me to koštati?
B Spørgeordet, det lille ord for futur og så «koste».
E Futur kan også laves med će da + nutid: će da košta.
Z Ako ne uspem, ništa. | Hvis det ikke lykkes, ingenting.
! Uspeti er «lykkes»: Uspelo je! «Det lykkedes!»

# b1-reklamacija | Reklamacija | Reklamationen | Prodavačica | prodavac | Skoene, du købte for en uge siden, er gået i stykker. I siger De.
T Dobar dan, izvolite. | Goddag, værsgo.
C Sig, at skoene gik i stykker efter en uge.
R Cipele su se [pocepale] posle nedelju dana. | Skoene gik i stykker efter en uge.
A Ove cipele su se pocepale posle nedelju dana. ; Cipele su se pocepale posle jedne nedelje. ; Posle nedelju dana cipele su se pocepale.
B Skoene er hunkøn flertal. «Gå i stykker» om tøj og sko er pocepati se.
E Pocepati se er «blive revet i stykker». Cipele: -le.
T Imate li račun? | Har De kvitteringen?
C Sig, at du har den, og at I ikke har gået med dem i regnvejr.
R Imam. I nismo ih [nosili] po kiši. | Ja. Og vi har ikke gået med dem i regnvejr.
A Da, evo ga. Nismo ih nosili po kiši. ; Imam, izvolite. Nisu nošene po kiši. ; Imam račun. Nismo ih nosili po kiši.
B «Dem» er ih og står efter nægtelsen. «I regnvejr» er po + lokativ.
E Nositi er uafsluttet: «gå med» tøj og sko.
T Možemo da ih zamenimo ili da vam vratimo novac. | Vi kan bytte dem eller give Dem pengene tilbage.
C Sig, at du helst vil have pengene tilbage.
R [Radije] bih novac nazad. | Jeg vil hellere have pengene tilbage.
A Vratite mi novac, molim vas. ; Više volim da mi vratite novac. ; Novac nazad, molim vas.
B «Hellere» er radije. Det lille ord for «jeg ville» står lige efter.
E Radije bih er «jeg vil hellere». Uden flere verber viser det ikke kønnet.
T Naravno. Potpišite ovde. | Selvfølgelig. Skriv under her.
C Sig tak for hjælpen.
R Hvala vam na [pomoći]. | Tak for hjælpen.
A Hvala na pomoći. ; Hvala vam puno na pomoći. ; Hvala lepo na pomoći.
B «Tak for» er hvala na + lokativ.
E Pomoć er hunkøn på konsonant: lokativ pomoći.
Z Nema na čemu. Prijatno! | Selv tak. Hav det godt!
! Račun er både «regning», «kvittering» og «konto».

# b1-zatvoren-put | Put je zatvoren | Vejen er spærret | Policajka | pruga | Du kører i bil med en ven, og en betjent standser jer. I siger De.
T Dobar dan. Ovuda ne možete dalje. | Goddag. I kan ikke køre videre ad den her vej.
C Spørg, hvad der er sket.
R Dobar dan. Šta se [desilo]? | Goddag. Hvad er der sket?
A Šta se desilo? ; Šta se dogodilo? ; Dobar dan, zašto?
B «Ske» er desiti se. «Hvad» er intetkøn, og je falder væk efter se.
E Šta er intetkøn: desilo. Dogoditi se betyder det samme.
T Drvo je palo na put. Čekamo radnike. | Et træ er faldet ned over vejen. Vi venter på arbejderne.
C Spørg, om der er en anden vej til Zlatibor.
R Da li [postoji] drugi put do Zlatibora? | Findes der en anden vej til Zlatibor?
A Ima li drugog puta do Zlatibora? ; Postoji li drugi put do Zlatibora? ; Kako drugačije da stignemo do Zlatibora?
B «Findes der» er postojati i nutid, og vejen er subjekt. «Til» er do + genitiv.
E Postojati er «findes»: postoji. Med ima ville der stå genitiv.
T Vratite se do mosta, pa levo kroz selo. | Kør tilbage til broen og så til venstre gennem landsbyen.
C Spørg, hvor meget længere det er.
R Koliko je to [duže]? | Hvor meget længere er det?
A A koliko je to duže? ; Koliko duže traje? ; Koliko je taj put duži?
B «Længere» er den højere grad af dug. Efter to står det i intetkøn.
E Dug, duži, og i intetkøn duže.
T Dvadesetak minuta. Vozite polako, put je uzak. | En tyve minutters tid. Kør langsomt, vejen er smal.
C Sig tak, og at I vil passe på.
R Hvala, [pazićemo]. | Tak, vi passer på.
A Hvala vam, pazićemo. ; Hvala, vozićemo polako. ; Hvala! Bićemo pažljivi.
B Futur for «vi» skrives sammen med verbet, når det står først.
E Paziti i futur: pazi- + -ćemo.
Z Srećan put! | God tur!
! Dvadesetak er «en tyve stykker». Endelsen -ak efter et tal betyder «cirka».
`),
  ...parseTalks('B1', 'Mening og diskussion', `
# b1-grad-selo | Grad ili selo? | By eller land? | Jovana | sljive | Jovana overvejer at flytte på landet og vil høre, hvad du synes.
T Razmišljam da se preselim na selo. Šta ti misliš? | Jeg overvejer at flytte på landet. Hvad synes du?
C Sig, at luften er bedre dér, men at der er mindre arbejde.
R Tamo je vazduh bolji, ali ima manje [posla]. | Luften er bedre dér, men der er mindre arbejde.
A Vazduh je bolji, ali ima manje posla. ; Na selu je vazduh bolji, ali ima manje posla. ; Vazduh je tamo bolji, ali nema mnogo posla.
B «Bedre» er hankøn som luften. «Mindre» om en mængde er manje + genitiv.
E Manje har genitiv: posao bliver til posla.
T Mogu da radim od kuće. Treba mi samo internet. | Jeg kan arbejde hjemmefra. Jeg har kun brug for internet.
C Spørg, om hun ikke ville savne vennerne.
R Zar ti ne bi [nedostajali] prijatelji? | Ville du ikke savne vennerne?
A A prijatelji? Zar ti ne bi nedostajali? ; Da li bi ti nedostajali prijatelji? ; Zar ti neće nedostajati prijatelji?
B De, man savner, er subjekt i flertal. Den, der savner, står i dativ. Nægtet kondicional: ne bi.
E Nedostajati: vennerne «mangler dig», derfor nedostajali.
T Bi, ali mogu da dolaze vikendom. | Jo, men de kan komme i weekenderne.
C Sig, at hun har ret, og at du i hvert fald kommer.
R U pravu si. Ja sigurno [dolazim]! | Du har ret. Jeg kommer helt sikkert!
A Imaš pravo. Ja sigurno dolazim! ; U pravu si. Ja ću sigurno doći. ; U pravu si, ja dolazim sigurno!
B «Have ret» er biti u pravu. Nutid kan bruges om planer.
E Dolazim i nutid kan handle om fremtiden ligesom på dansk.
T Dogovoreno! Ti kopaš baštu, ja kuvam. | Aftalt! Du graver haven, jeg laver mad.
C Sig, at I så hellere må bytte.
R Hajde bolje da se [zamenimo]! | Lad os hellere bytte!
A Bolje da se zamenimo! ; A da se zamenimo? ; Može, ali da se zamenimo!
B «Lad os» er hajde da. «Bytte med hinanden» har se med.
E Zameniti se er «bytte plads eller rolle»: zamenimo.
Z Ha! Znala sam da ćeš to reći. | Ha! Jeg vidste, du ville sige det.
! Vikendom er «i weekenderne»: instrumentalis om noget, der gentager sig.

# b1-telefoni | Telefoni za stolom | Telefoner ved bordet | Gospođa Nada | pljeskavica | Gospođa Nada synes, at alle sidder med deres telefon. I siger De.
T Pogledajte ih! Niko ni s kim ne priča. | Se dem! Ingen taler med nogen.
C Sig, at hun har ret, og at det er blevet en vane.
R U pravu ste, to je postala [navika]. | De har ret, det er blevet en vane.
A Imate pravo, to je postala navika. ; Slažem se, to je postala navika. ; U pravu ste. Postala je to navika.
B Høfligt «du har ret»: u pravu ste. «Blive» er postati, og det retter sig efter vanen.
E Navika er hunkøn, derfor postala.
T U moje vreme se za stolom razgovaralo. | I min tid talte man sammen ved bordet.
C Sig, at man uden telefon ikke ville kunne skrive til dem, der er langt væk.
R Ali bez telefona ne [bismo] mogli da pišemo onima koji su daleko. | Men uden telefon kunne vi ikke skrive til dem, der er langt væk.
A Ali telefonom možemo da pišemo onima koji su daleko. ; Da, ali bez telefona ne bismo mogli da se čujemo s porodicom. ; Ali bez telefona ne bismo mogli da pišemo porodici.
B «Uden» er bez + genitiv. Nægtet kondicional for «vi». «Til dem, der» er dativ + koji.
E Det lille ord for «vi ville» er bismo.
T To je tačno. Unuk mi svaki dan šalje slike iz Beča. | Det er rigtigt. Mit barnebarn sender mig billeder fra Wien hver dag.
C Foreslå, at telefonerne bliver i tasken under middagen.
R Možda telefoni treba da ostanu u torbi [tokom] večere. | Måske skal telefonerne blive i tasken under middagen.
A Neka telefoni ostanu u torbi tokom večere. ; Možda da ostavimo telefone u torbi za vreme večere. ; Predlažem da telefoni ostanu u torbi tokom večere.
B «I løbet af» er én præposition med genitiv. Telefonerne er subjekt i flertal.
E Tokom har genitiv: večere. Za vreme betyder det samme.
T Odlično! Recite vi njima, mene ne slušaju. | Udmærket! Sig De det til dem, mig hører de ikke på.
C Sig, at I prøver det med det samme.
R Dobro, [probaćemo] odmah. | Godt, vi prøver med det samme.
A Važi, probaćemo odmah. ; Dobro, odmah ćemo probati. ; Može, hajde da probamo odmah.
B Futur for «vi» skrives sammen med verbet, når det står først i sætningen.
E Probati: proba- + -ćemo.
Z A posle večere da mi pokažete kako se šalje ona slika što se smeje. | Og efter middagen viser De mig, hvordan man sender det billede, der griner.
! U moje vreme er «i min tid». Det hører man tit fra ældre.

# b1-prevoz | Autom ili biciklom? | I bil eller på cykel? | Petar | drvored | Petar kører i bil på arbejde hver dag og klager over køen.
T Opet sam stajao u gužvi ceo sat! | Jeg holdt i kø en hel time igen!
C Spørg, hvorfor han ikke cykler.
R Zašto ne ideš [biciklom]? | Hvorfor cykler du ikke?
A A zašto ne voziš bicikl? ; Zašto ne voziš bicikl? ; Što ne ideš biciklom?
B Transportmidlet står i instrumentalis uden præposition.
E Ići biciklom er «cykle»: instrumentalis -om.
T Po ovom saobraćaju? To je opasno. | I den her trafik? Det er farligt.
C Sig, at der i Danmark er cykelstier næsten overalt.
R U Danskoj skoro svuda ima [biciklističkih] staza. | I Danmark er der cykelstier næsten overalt.
A U Danskoj ima biciklističkih staza skoro svuda. ; Kod nas skoro svuda ima biciklističkih staza. ; U Danskoj postoje biciklističke staze skoro svuda.
B «Overalt» er svuda. Efter ima om en mængde står genitiv flertal.
E Genitiv flertal: tillægsordet på -ih, staza på -a.
T Lako je vama, tamo je sve ravno! | I har det nemt, der er alt fladt!
C Sig, at det er sandt, men at det blæser hele tiden.
R Istina, ali stalno [duva] vetar. | Det er sandt, men det blæser hele tiden.
A To je istina, ali stalno duva vetar. ; Jeste, ali kod nas stalno duva vetar. ; Tačno, ali vetar stalno duva.
B «Det blæser» siges med vinden som subjekt. «Hele tiden» er stalno.
E Duvati er «blæse»: vetar duva.
T Dobro, probaću. Ali samo ako ne pada kiša. | Okay, jeg prøver. Men kun hvis det ikke regner.
C Sig, at der ikke er dårligt vejr, kun forkert tøj.
R Ne postoji loše vreme, samo [pogrešna] odeća. | Der findes ikke dårligt vejr, kun forkert påklædning.
A Nema lošeg vremena, samo loša odeća. ; Ne postoji loše vreme, već samo loša odeća. ; Ne postoji loše vreme, samo loša odeća.
B «Der findes ikke» er ne postoji. «Tøj» er hunkøn ental på serbisk.
E Odeća er hunkøn ental: pogrešna.
Z To je rekao neko ko nije bio u Beogradu u januaru. | Det har en sagt, som ikke har været i Beograd i januar.
! Košava er navnet på den kolde vind, der blæser i Beograd om efteråret og vinteren.

# b1-turisti | Previše turista? | For mange turister? | Taksista | autoput | Taxachaufføren spørger, hvad du synes om byen. I siger De.
T I, kako vam se sviđa Beograd? | Nå, hvad synes De om Beograd?
C Sig, at folk er venlige, og at byen aldrig sover.
R Ljudi su ljubazni, a grad nikad ne [spava]. | Folk er venlige, og byen sover aldrig.
A Sviđa mi se. Ljudi su ljubazni, a grad nikad ne spava. ; Ljudi su ljubazni i grad nikad ne spava. ; Veoma! Ljudi su ljubazni, a grad nikad ne spava.
B «Folk» er flertal. «Aldrig» kræver også nægtelse ved verbet.
E Dobbelt nægtelse: nikad ne spava.
T To je tačno. Ali kirije su porasle zbog turista. | Det er rigtigt. Men huslejerne er steget på grund af turisterne.
C Sig, at det er det samme i København.
R Isto je i u [Kopenhagenu]. | Det er det samme i København.
A I u Kopenhagenu je isto. ; Tako je i u Kopenhagenu. ; U Kopenhagenu je isto.
B «Det samme» er isto. «Også i» er i u + lokativ.
E Lokativ i hankøn: -u.
T S druge strane, ja živim od turista. | På den anden side lever jeg af turisterne.
C Sig, at det vigtigste er at finde en balance.
R Najvažnije je [naći] ravnotežu. | Det vigtigste er at finde en balance.
A Važno je naći ravnotežu. ; Najvažnije je da se nađe ravnoteža. ; Treba naći ravnotežu.
B «Det vigtigste er» + grundform, når man taler i almindelighed.
E Efter važno je og najvažnije je kan man bruge grundform: naći.
T Lepo rečeno. Evo, stigli smo. | Godt sagt. Sådan, vi er fremme.
C Sig tak for samtalen, og at han kan beholde byttepengene.
R Hvala na razgovoru. [Zadržite] kusur! | Tak for snakken. Behold resten!
A Hvala na razgovoru, kusur je vaš. ; Hvala, bilo je lepo razgovarati. Zadržite kusur. ; Hvala vam na razgovoru! U redu je, zadržite kusur.
B «Tak for» er hvala na + lokativ. Høflig bydeform: -ite.
E Zadržati er «beholde»: zadržite.
Z Hvala vama! Uživajte u gradu. | Selv tak! Nyd byen.
! Uživati u + lokativ er «nyde».
`),
  ...parseTalks('B1', 'Venner og følelser', `
# b1-svadja | Posvađali smo se | Vi er blevet uvenner | Milica | kisobran | Milica er ked af det, fordi hun er blevet uvenner med sin søster.
T Posvađala sam se sa sestrom. | Jeg er blevet uvenner med min søster.
C Spørg, hvad I skændtes om (hende og søsteren).
R Oko [čega] ste se posvađale? | Hvad blev I uvenner om?
A Zbog čega ste se posvađale? ; Zbog čega? ; O čemu se radi?
B «Skændes om» er oko + genitiv. To kvinder: -le.
E Oko og zbog har genitiv: šta bliver til čega.
T Zaboravila je mamin rođendan. Opet! | Hun glemte mors fødselsdag. Igen!
C Sig, at hun måske har for meget at lave.
R Možda ima previše [posla]. | Måske har hun for meget at lave.
A Možda ima mnogo posla. ; Možda je imala previše posla. ; Možda ima previše obaveza.
B «Måske» er možda. «For meget» er previše + genitiv.
E Previše har genitiv: posla.
T Možda. Ali rekla sam joj ružne stvari. | Måske. Men jeg sagde grimme ting til hende.
C Råd hende til at ringe og undskylde.
R Pozovi je i [izvini] se. | Ring til hende, og sig undskyld.
A Zovi je i izvini se. ; Treba da je pozoveš i da se izviniš. ; Na tvom mestu, ja bih je odmah zvao. ; Na tvom mestu, ja bih je odmah zvala.
B To bydeformer til en ven med i imellem. «Hende» i akkusativ er je.
E Izviniti se: bydeform izvini se.
T A ako se ne javi? | Og hvis hun ikke tager den?
C Sig, at hun så skal skrive, at hun savner hende.
R Onda joj napiši da ti [nedostaje]. | Så skriv til hende, at du savner hende.
A Onda joj piši da ti nedostaje. ; Pošalji joj poruku da ti nedostaje. ; Onda napiši da ti nedostaje.
B «Til hende» er joj. «Du savner hende» siges «hun mangler dig».
E Nedostaje: søsteren er subjekt, og ti er den, der savner.
Z Hvala ti. Na tebe uvek mogu da računam. | Tak. Dig kan jeg altid regne med.
! Posvađati se er «blive uvenner», og pomiriti se er «blive gode venner igen».

# b1-zaljubljen | Zaljubljen sam | Jeg er forelsket | Filip | svece | Filip er forelsket i en kollega og vil have et godt råd.
T Moram nešto da ti kažem. Zaljubio sam se. | Jeg må fortælle dig noget. Jeg er blevet forelsket.
C Spørg i hvem.
R U [koga]? | I hvem?
A Stvarno? U koga? ; Ma daj! U koga? ; U koga si se zaljubio?
B «Forelsket i» er u + akkusativ. «Hvem» skal altså stå i akkusativ.
E Ko bliver i akkusativ til koga.
T U Anu s posla. Ali ona ne zna. | I Ana fra arbejdet. Men hun ved det ikke.
C Spørg, hvorfor han ikke inviterer hende på kaffe.
R Zašto je ne [pozoveš] na kafu? | Hvorfor inviterer du hende ikke på kaffe?
A Pa pozovi je na kafu! ; Zašto je ne zoveš na kafu? ; Pozovi je na kafu!
B «Hende» er je og står før nægtelsen. «Invitere på» er pozvati na + akkusativ.
E Pozvati: pozovem, pozoveš.
T A šta ako kaže ne? | Hvad nu hvis hun siger nej?
C Sig, at han så i det mindste ved det.
R Onda ćeš [bar] znati. | Så ved du det i det mindste.
A Bar ćeš znati. ; Onda bar znaš. ; U tom slučaju ćeš bar znati.
B Futur: det lille ord for «du» står på anden plads. «I det mindste» er et kort ord.
E Bar er «i det mindste». Man siger også barem.
T Lako je tebi da kažeš! Dobro. Sutra. Ili u ponedeljak. | Det er nemt for dig at sige! Okay. I morgen. Eller på mandag.
C Sig, at det skal være i dag, og at du krydser fingre.
R Danas! Držim ti [palčeve]. | I dag! Jeg krydser fingre for dig.
A Ne, danas! Držim ti palčeve. ; Danas! Držim ti fige. ; Mora danas! Držim palčeve.
B Ordret «jeg holder tommelfingrene for dig», og den, det er for, står i dativ.
E Palac er «tommelfinger». Flertal i akkusativ: palčeve.
Z Dobro, idem! Ako se ne vratim, znaš gde sam. | Okay, jeg går! Hvis jeg ikke kommer tilbage, ved du, hvor jeg er.
! Zaljubljen er «forelsket», og en kvinde siger zaljubljena.

# b1-utehe | Loš dan | En dårlig dag | Nikola | kisna-ulica | Nikola har fået afslag på et job. Du prøver at trøste ham.
T Nisam dobio posao. | Jeg fik ikke jobbet.
C Sig, at det gør dig ondt.
R Baš mi je [žao]. | Det er jeg virkelig ked af.
A Žao mi je. ; Mnogo mi je žao. ; Jao, žao mi je.
B En fast vending: den, der er ked af det, står i dativ.
E Žao mi je er «det er jeg ked af». Žao ændrer sig aldrig.
T Kažu da nemam dovoljno iskustva. | De siger, at jeg ikke har nok erfaring.
C Spørg, hvordan man skal få erfaring, hvis ingen giver en chance.
R Kako da stekneš iskustvo ako ti niko ne da [šansu]? | Hvordan skal du få erfaring, hvis ingen giver dig en chance?
A A kako da stekneš iskustvo bez posla? ; Pa kako da stekneš iskustvo ako ti niko ne pruži šansu? ; Kako da imaš iskustvo ako ti niko ne da šansu?
B «Hvordan skal …?» er kako da + nutid. «Ingen» kræver nægtelse ved verbet.
E Šansa er det, man giver: akkusativ -u.
T Upravo to! Možda nisam dovoljno dobar. | Netop! Måske er jeg ikke god nok.
C Sig, at det ikke er sandt, og at han er den bedste, du kender.
R Nije istina. Ti si [najbolji] koga znam. | Det er ikke sandt. Du er den bedste, jeg kender.
A To nije istina. Najbolji si. ; Ma nije istina! Ti si najbolji. ; Nije tačno. Ti si najbolji koga poznajem.
B Den højeste grad begynder med naj-. Om et menneske er «som» her koga.
E Dobar, bolji, najbolji.
T Hvala. Lepo je to čuti. | Tak. Det er rart at høre.
C Foreslå, at I går en tur, så han kan tænke på noget andet.
R Hajde da [prošetamo], da misliš na nešto drugo. | Lad os gå en tur, så du kan tænke på noget andet.
A Hajde u šetnju, da misliš na nešto drugo. ; Idemo u šetnju! ; Hajde da prošetamo malo.
B «Lad os» er hajde da + vi-formen af «gå en tur». «Tænke på» er misliti na + akkusativ.
E Prošetati er afsluttet: «gå en tur». Mi prošetamo.
Z Može. Samo da uzmem jaknu. | Ja. Jeg skal bare have min jakke.
! Glavu gore! er en opmuntring: «op med hovedet!».

# b1-stari-drug | Sto godina! | Det er hundrede år siden! | Stefan | knez | Du møder en gammel ven på gaden.
T Nemoguće! Jesi li to ti? | Det er umuligt! Er det dig?
C Sig hej, og at I ikke har set hinanden i hundrede år.
R Stefane! Nismo se [videli] sto godina! | Stefan! Vi har ikke set hinanden i hundrede år!
A Zdravo, Stefane! Nismo se videli sto godina! ; Ćao, Stefane! Dugo se nismo videli! ; Stefane! Koliko se dugo nismo videli!
B Når man råber på Stefan, står navnet i vokativ. «Hinanden» er se.
E Videti se er «ses, mødes». Flere: videli.
T Kakvo iznenađenje! Šta ima novo? | Sikke en overraskelse! Hvad er der af nyt?
C Sig, at I er flyttet, og at I venter et barn.
R Preselili smo se i čekamo [bebu]. | Vi er flyttet, og vi venter et barn.
A Preselili smo se i čekamo dete. ; Čekamo bebu! I preselili smo se. ; Preselili smo se, i čekamo bebu!
B Først noget, der er sket (datid), så noget, der er i gang (nutid).
E Čekati har akkusativ: bebu.
T Ma nemoj! Čestitam! | Nej, virkelig! Tillykke!
C Sig tak, og spørg, hvad han laver nu.
R Hvala! A čime se ti sad [baviš]? | Tak! Og hvad laver du nu?
A Hvala! A šta ti radiš? ; Hvala ti! A čime se ti baviš? ; Hvala! A ti, šta radiš sad?
B «Beskæftige sig med» er baviti se + instrumentalis: čime.
E Čime se baviš? er den almindelige måde at spørge til nogens arbejde på.
T Otvorio sam kafić, ovde iza ugla. Svratite! | Jeg har åbnet en café, lige her om hjørnet. Kig forbi!
C Lov, at I kommer forbi i løbet af ugen.
R [Svratićemo] tokom nedelje, obećavam! | Vi kigger forbi i løbet af ugen, det lover jeg!
A Svratićemo ove nedelje, obećavam. ; Obećavam, svratićemo tokom nedelje. ; Hoćemo, svratićemo tokom nedelje!
B «Kigge forbi» er svratiti. Futur for «vi» skrives sammen, når verbet står først.
E Svratiti: svrati- + -ćemo.
Z Držim te za reč! Prva kafa je na moj račun. | Jeg holder dig op på det! Den første kaffe er på min regning.
! Sto godina er bare «meget længe». Man siger også sto puta, «hundrede gange».
`),
  ...parseTalks('B1', 'Kultur og traditioner', `
# b1-slava | Prvi put na slavi | Første gang til slava | Milica | hleb | Milica har inviteret dig til familiens slava, og du spørger om skikkene.
T U subotu nam je slava. Dolaziš, je l' da? | På lørdag holder vi slava. Du kommer, ikke?
C Sig ja, og spørg, hvad man tager med.
R Dolazim! Šta se [nosi] na slavu? | Jeg kommer! Hvad tager man med til slava?
A Naravno! Šta se nosi na slavu? ; Dolazim. Šta treba da ponesem? ; Dolazim! A šta se nosi?
B «Man tager med» er se + han-formen af «bære».
E Nositi i han-formen med se: «man tager med».
T Obično vino ili neka bombonjera. I ne cveće u parnom broju! | Som regel vin eller en æske chokolade. Og ikke blomster i lige antal!
C Spørg, hvorfor ikke i lige antal.
R A zašto ne u [parnom] broju? | Hvorfor ikke i lige antal?
A Zašto ne paran broj? ; A zašto? ; Zašto baš ne u parnom broju?
B Gentag hendes ord: u + lokativ om antallet.
E Lokativ i hankøn: parnom broju.
T Paran broj se nosi na sahranu. | Lige antal tager man med til begravelser.
C Sig, at det er godt at vide, og at I køber fem roser.
R Dobro je znati! [Kupićemo] pet ruža. | Godt at vide! Vi køber fem roser.
A Dobro je da znam. Doneću pet ruža. ; Dobro da znam! Kupićemo pet ruža. ; Dobro je što to znam. Kupićemo pet ruža.
B «Godt at vide» er dobro je + grundform. Efter fem står genitiv flertal.
E Futur: kupi- + -ćemo. Fem roser: pet ruža.
T Savršeno. A kad uđeš, prvo probaj žito. | Perfekt. Og når du kommer ind, så smag først på žito.
C Spørg, hvad žito er.
R A šta [je] to žito? | Hvad er žito?
A Šta je žito? ; A šta je žito? ; Žito? Šta je to?
B «Hvad er det» + ordet selv i grundform.
E «Hvad er det» er šta je to. Žito betyder egentlig «korn, hvede».
Z Kuvana pšenica sa orasima i šećerom. Videćeš, ukusno je! | Kogt hvede med valnødder og sukker. Du skal se, det smager godt!
! Slava er familiens fest for dens skytshelgen. Hver familie har sin egen dato, og den går i arv.

# b1-pozoriste | Karte za predstavu | Billetter til forestillingen | Blagajnica | muzej | Du vil købe billetter til teatret. I siger De.
T Dobar dan, izvolite. | Goddag, værsgo.
C Bed om to billetter til i aften.
R Dve [karte] za večeras, molim vas. | To billetter til i aften, tak.
A Dobar dan, dve karte za večeras, molim. ; Da li imate dve karte za večeras? ; Dobar dan. Dve karte za večeras.
B Efter to i hunkøn står formen på -e. «Til i aften» er za + ordet for «i aften».
E Dve karte: hunkøn efter to.
T Žao mi je, večeras je rasprodato. | Det er jeg ked af, der er udsolgt i aften.
C Spørg, om der er noget på fredag.
R Ima li nešto za [petak]? | Er der noget på fredag?
A A za petak? ; Da li ima nešto za petak? ; Imate li nešto za petak?
B «Er der» er ima li, og za har akkusativ.
E Petak er hankøn og en ting: akkusativ ser ud som grundformen.
T Imam dva mesta u desetom redu, ali nisu jedno pored drugog. | Jeg har to pladser på tiende række, men de er ikke ved siden af hinanden.
C Sig, at det ikke gør noget, og spørg, hvor længe forestillingen varer.
R Nema veze. Koliko traje [predstava]? | Det gør ikke noget. Hvor længe varer forestillingen?
A Nije važno. Koliko traje predstava? ; U redu je. Koliko traje predstava? ; Nema veze, uzimamo. Koliko traje predstava?
B «Det gør ikke noget» er nema veze. Forestillingen er subjekt.
E Predstava er hunkøn og subjekt: grundform.
T Dva i po sata, s pauzom. | To en halv time, med pause.
C Sig, at I tager dem, og at du betaler med kort.
R Uzimamo ih. Plaćam [karticom]. | Vi tager dem. Jeg betaler med kort.
A Važi, uzimamo. Plaćam karticom. ; Može, uzećemo ih. Plaćam karticom. ; Uzimamo ih. Mogu li da platim karticom?
B «Dem» er ih efter verbet. Midlet står i instrumentalis uden præposition.
E Plaćati karticom: instrumentalis -om.
Z Izvolite. Početak je u osam, nemojte da kasnite! | Værsgo. Det begynder klokken otte, kom ikke for sent!
! Rasprodato er «udsolgt», og rasprodaja er «udsalg».

# b1-knjiga | Koju knjigu da čitam? | Hvilken bog skal jeg læse? | Knjižarka | knjizara | Du leder efter en bog på serbisk, der ikke er for svær. I siger De.
T Dobar dan. Tražite nešto određeno? | Goddag. Leder De efter noget bestemt?
C Sig, at du leder efter en bog, der ikke er for svær.
R Tražim knjigu [koja] nije preteška. | Jeg leder efter en bog, der ikke er for svær.
A Da, tražim knjigu koja nije teška. ; Tražim nešto što nije preteško. ; Tražim laku knjigu na srpskom.
B Bogen er hunkøn og subjekt i ledsætningen. «For svær» har et lille pre- foran.
E Koja peger på knjiga og er subjekt i ledsætningen.
T Učite srpski? Lepo! Možda knjigu priča. | De lærer serbisk? Dejligt! Måske en novellesamling.
C Spørg, om historierne er korte.
R Da li su priče [kratke]? | Er historierne korte?
A Jesu li priče kratke? ; A da li su kratke? ; Jesu li kratke?
B Historierne er hunkøn flertal, og det er tillægsordet også.
E Hunkøn flertal: -e.
T Jesu, po pet-šest strana. I smešne su. | Ja, fem-seks sider hver. Og de er sjove.
C Spørg, om hun selv har læst den.
R Da li ste je vi [čitali]? | Har De selv læst den?
A Jeste li je vi pročitali? ; A da li ste je čitali? ; Da li ste je pročitali?
B Høfligt i datid: formen på -li, også til én. «Den» om bogen er je.
E Med Vi står formen på -li, også til én kvinde.
T Tri puta! Poklonila sam je i sestri. | Tre gange! Jeg har også givet den til min søster.
C Sig, at du tager den, og at hun har overbevist dig.
R Uzimam je. [Ubedili] ste me! | Jeg tager den. De har overbevist mig!
A Ubedili ste me, uzimam je! ; Onda je uzimam. Ubedili ste me. ; Ubedili ste me! Uzimam.
B «Den» efter verbet. «Overbevise» er ubediti, og høflig datid ender på -li.
E Ubediti nekoga: «overbevise nogen». Me er akkusativ.
Z Javite mi kako vam se dopala! | Sig til, hvad De synes om den!
! Dopasti se og svideti se betyder begge «falde i ens smag».

# b1-predrasude | Kakvi su Danci? | Hvordan er danskerne? | Ana | tri-sesira | Ana er nysgerrig efter danske vaner.
T Je l' istina da Danci stalno voze bicikl? | Er det rigtigt, at danskerne cykler hele tiden?
C Sig ja, mange cykler på arbejde, også om vinteren.
R Jeste, mnogi idu biciklom na posao, čak i [zimi]. | Ja, mange cykler på arbejde, selv om vinteren.
A Da, mnogi idu na posao biciklom, i zimi. ; Istina je. Mnogi voze bicikl i zimi. ; Jeste, mnogi i zimi idu biciklom na posao.
B «Mange (mennesker)» er mnogi. «Selv» er čak i. «Om vinteren» er ét ord.
E Zimi er «om vinteren» og leti «om sommeren».
T A da li ste zaista hladni? | Og er I virkelig kølige?
C Sig, at I ser sådan ud, indtil man lærer jer at kende.
R Tako izgledamo, [dok] nas ne upoznaš. | Det ser sådan ud, indtil man lærer os at kende.
A Samo dok nas ne upoznaš. ; Izgledamo tako dok nas ne upoznaš. ; Ne, samo tako izgledamo.
B «Se ud» er izgledati. «Indtil» er to små ord omkring det, der følger: dok … ne.
E Dok … ne er «indtil». Det afsluttede upoznati følger efter.
T Šta ti je ovde bilo najčudnije? | Hvad synes du var det mærkeligste her?
C Sig, at man drikker kaffe i tre timer.
R To što se kafa pije tri [sata]. | At man drikker kaffe i tre timer.
A Kafa koja traje tri sata! ; To da se kafa pije tri sata. ; To što kafa traje tri sata.
B «Det, at» er to što. «Man drikker» er se + han-formen. Efter tre: -a.
E Efter tri står hankøn på -a: sata.
T To nije kafa, to je druženje! | Det er ikke kaffe, det er samvær!
C Sig, at det er det, du kommer til at savne mest.
R To će mi najviše [nedostajati]. | Det kommer jeg til at savne mest.
A Baš to će mi nedostajati. ; I to će mi najviše nedostajati. ; To će mi nedostajati najviše.
B Det, man savner, er subjekt. Futur: det lille ord og så mi.
E Efter će står grundformen: nedostajati.
Z Onda nemoj da ideš! Konobar, još dve! | Så lad være med at tage af sted! Tjener, to til!
! Druženje kommer af drug, «kammerat», og betyder at være sammen med venner.
`),
  ...parseTalks('B1', 'Planer og drømme', `
# b1-lutrija | Da dobijemo na lutriji | Hvis vi vandt i lotto | Marko | dinari | Marko har købt en lottokupon, og I drømmer.
T Šta biste uradili da dobijete milion? | Hvad ville I gøre, hvis I vandt en million?
C Sig, at I ville købe et hus ved havet.
R [Kupili] bismo kuću na moru. | Vi ville købe et hus ved havet.
A Mi bismo kupili kuću na moru. ; Kupili bismo jednu kuću na moru. ; Verovatno bismo kupili kuću na moru.
B Kondicional for «vi»: formen på -li + bismo. «Ved havet» er na + lokativ.
E Kupiti er afsluttet: ét køb. Kupili bismo.
T A da li biste i dalje radili? | Og ville I stadig arbejde?
C Sig ja, men kun tre dage om ugen.
R Bismo, ali samo tri dana [nedeljno]. | Ja, men kun tre dage om ugen.
A Da, ali samo tri dana nedeljno. ; Radili bismo, ali samo tri dana nedeljno. ; Verovatno, ali samo tri dana nedeljno.
B Kort svar i kondicional: gentag det lille ord. «Om ugen» er ét ord.
E Nedeljno er «om ugen», mesečno «om måneden».
T Ja bih putovao godinu dana. | Jeg ville rejse i et år.
C Spørg, hvor han først ville tage hen.
R Gde bi prvo [otišao]? | Hvor ville du tage hen først?
A Kuda bi prvo otišao? ; A gde bi prvo otišao? ; Gde bi prvo putovao?
B «Ville» for «du» er bi. Marko er en mand: -o.
E Otići bliver til otišao. Kuda er «hvorhen», men mange siger gde.
T U Japan! A onda kod vas, u vašu kuću na moru. | Til Japan! Og så til jer, til jeres hus ved havet.
C Sig, at han altid er velkommen, hvis han betaler billetten selv.
R Uvek si dobrodošao, [ako] sam platiš kartu. | Du er altid velkommen, hvis du selv betaler billetten.
A Uvek si dobrodošao, ali kartu plaćaš sam! ; Dobrodošao si, ako sam platiš kartu. ; Uvek si dobrodošao, samo ako sam platiš kartu.
B «Hvis» om noget muligt er ako + nutid. «Selv» om en mand er sam.
E Et muligt «hvis» er ako, ikke kad bi.
Z S milionom? Bez problema! | Med en million? Intet problem!
! Milion er på serbisk det samme som på dansk, men en milliard hedder milijarda.

# b1-putovanje-plan | Plan za leto | Sommerplaner | Jovana | vodopad | Jovana og du planlægger en tur i Serbien til sommer.
T Gde ćemo ovog leta? More ili planina? | Hvor skal vi hen til sommer? Hav eller bjerge?
C Sig, at du foretrækker bjergene på grund af varmen.
R Više volim planinu, zbog [vrućine]. | Jeg foretrækker bjergene på grund af varmen.
A Planina, zbog vrućine. ; Ja sam za planinu, zbog vrućine. ; Planina, leti je prevruće.
B «Foretrække» er više voleti. «På grund af» har genitiv.
E Zbog har genitiv: vrućine.
T Slažem se. Na Tari ima vidikovaca i medveda. | Enig. På Tara er der udsigtspunkter og bjørne.
C Spørg, om bjørnene er farlige.
R Da li su medvedi [opasni]? | Er bjørnene farlige?
A Jesu li medvedi opasni? ; Medveda? Jesu li opasni? ; A da li su medvedi opasni?
B Bjørnene er hankøn flertal, og det er tillægsordet også.
E Opasan mister a'et i flertal: opasni.
T Beže od ljudi. Samo ne ostavljaj hranu napolju. | De løber fra mennesker. Bare lad være med at efterlade mad udenfor.
C Foreslå, at I lejer en lille træhytte.
R Hajde da [iznajmimo] malu drvenu kućicu. | Lad os leje en lille træhytte.
A Možemo da iznajmimo malu drvenu kućicu. ; Da iznajmimo malu kućicu? ; Hajde da iznajmimo neku malu kućicu.
B «Lad os» er hajde da + vi-formen af «leje». Hytten står i akkusativ med to tillægsord foran.
E Iznajmiti er «leje»: iznajmim, iznajmimo.
T Odlično! Ja ću naći kućicu, a ti? | Super! Jeg finder hytten, og du?
C Sig, at du laver listen over det, I skal have med.
R Ja ću napraviti [spisak] stvari. | Jeg laver listen over ting.
A Ja pravim spisak stvari. ; Ja ću da napravim spisak. ; Ja ću napraviti spisak za put.
B Futur: det lille ord efter ja + grundformen. «Liste over» har genitiv.
E Spisak er «liste». Det, der står på den, kommer i genitiv: stvari.
Z Prva stvar na spisku: sprej protiv komaraca! | Det første på listen: myggespray!
! Tara er en nationalpark i det vestlige Serbien.

# b1-jezik | Zašto učiš srpski? | Hvorfor lærer du serbisk? | Gospodin Petrović | kalemegdan-park | En ældre herre på en bænk hører din accent. I siger De.
T Lepo govorite srpski! Koliko dugo učite? | De taler flot serbisk! Hvor længe har De lært det?
C Sig, at du har lært det i næsten et år.
R Učim skoro [godinu] dana. | Jeg har lært det i næsten et år.
A Hvala! Učim skoro godinu dana. ; Hvala vam. Skoro godinu dana. ; Skoro godinu dana.
B Det er stadig i gang, så verbet står i nutid. «Et års tid» er godinu dana.
E Et tidsrum står i akkusativ: godinu dana.
T A zašto baš srpski? | Og hvorfor lige serbisk?
C Sig, at du vil kunne tale med folk på deres eget sprog.
R Želim da razgovaram s ljudima na njihovom [jeziku]. | Jeg vil gerne tale med folk på deres eget sprog.
A Da bih mogao da razgovaram s ljudima. ; Da bih mogla da razgovaram s ljudima. ; Zato što želim da razgovaram s ljudima na njihovom jeziku.
B «Tale med» er razgovarati s + instrumentalis. «På et sprog» er na + lokativ.
E Jezik: lokativ jeziku. Det er folks sprog, ikke dit, derfor ikke svoj.
T Lepo. A šta vam je najteže? | Smukt. Og hvad er det sværeste?
C Sig kasus, men at du bliver bedre dag for dag.
R Padeži. Ali svakog dana je [lakše]. | Kasus. Men det bliver lettere for hver dag.
A Padeži, ali svakim danom je lakše. ; Najteži su padeži, ali svakog dana je lakše. ; Padeži! Ali polako, biće bolje.
B «Lettere» er den højere grad af lak i intetkøn. «Hver dag» står i genitiv.
E Lak, lakši, og som biord lakše.
T Ne brinite. I mi grešimo! | Vær ikke bekymret. Vi laver også fejl!
C Sig, at det trøster dig, og spørg, om han spiller skak.
R To me teši! [Igrate] li šah? | Det trøster mig! Spiller De skak?
A To me teši. Da li igrate šah? ; Hvala, to me teši! Da li vi igrate šah? ; E, to me teši! Igrate li vi šah?
B Høfligt spørgsmål med verbet først og li. «Skak» står i akkusativ.
E Igrati: igram, igrate. Med li står verbet forrest.
Z Svaki dan, već četrdeset godina. Sedite! | Hver dag, i fyrre år allerede. Sæt Dem!
! I parken på Kalemegdan sidder der tit folk og spiller skak.

# b1-pet-godina | Za pet godina | Om fem år | Ida | krovovi | Ida og du sidder på taget og taler om fremtiden.
T Gde vidiš sebe za pet godina? | Hvor ser du dig selv om fem år?
C Sig, at du håber, at du har dit eget lille firma.
R Nadam se da ću imati [svoju] malu firmu. | Jeg håber, at jeg har mit eget lille firma.
A Nadam se da ću imati malu firmu. ; Imaću svoju malu firmu, nadam se. ; Voleo bih da imam svoju malu firmu. ; Volela bih da imam svoju malu firmu.
B «Håbe» er nadati se, og efter da kommer futur. «Egen» retter sig efter firmaet.
E Firma er hunkøn: akkusativ svoju malu firmu.
T Čime bi se bavila firma? | Hvad skulle firmaet lave?
C Sig, at I ville reparere gamle cykler.
R Popravljali [bismo] stare bicikle. | Vi ville reparere gamle cykler.
A Mi bismo popravljali stare bicikle. ; Popravkom starih bicikala. ; Popravljali bismo i prodavali stare bicikle.
B Kondicional for «vi», uafsluttet, for det er noget, man gør igen og igen.
E Det lille ord for «vi ville» er bismo.
T Super ideja! Ja bih volela da pišem priče. | Fed idé! Jeg ville elske at skrive historier.
C Sig, at hun skal begynde allerede i dag.
R Pa [počni] već danas! | Jamen begynd allerede i dag!
A Počni odmah! ; Onda počni već danas! ; Zašto ne počneš već danas?
B Bydeform af «begynde» til en ven. «Allerede» er već.
E Početi: počnem, og i bydeform počni.
T Možda i hoću. Prva priča: dvoje na krovu. | Det gør jeg måske. Første historie: to på et tag.
C Sig, at du glæder dig til at læse den.
R Jedva [čekam] da je pročitam! | Jeg glæder mig til at læse den!
A Jedva čekam! ; Jedva čekam da pročitam! ; Jedva čekam da je čitam!
B «Glæde sig til» er jedva čekati, ordret «knap nok vente». Historien er hunkøn: je.
E Jedva čekam er fast: «jeg kan næsten ikke vente».
Z Prvo moram da je napišem! | Først skal jeg skrive den!
! Za pet godina er «om fem år», og pre pet godina er «for fem år siden».
`),
]
