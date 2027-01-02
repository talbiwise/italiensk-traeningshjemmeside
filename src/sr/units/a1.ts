import { parseUnits } from '../dsl'

// Lektionerne på A1: verberne i nutid, de første kasus, flertal, pronominer og hverdagens ord.
// Kasus kaldes med de navne, som brugeren kender: nominativ, akkusativ, dativ og genitiv, og desuden lokativ og vokativ.

export const UNITS_A1 = parseUnits('A1', `
@ glagoli-am | glagoli | Verber på -am: gledati
K Mange verber på -ati får -am, når det er «jeg»: gledati, gledam. «De» ender på -aju.
S Tag grundformen, og fjern -ti: gleda-.
S Sæt endelsen på: -m, -š, intet, -mo, -te, -ju.
S Sæt ne foran, hvis det er nægtende.
H | pevati, synge
R ja | pevam
R ti | pevaš
R on, ona | peva
R mi | pevamo
R vi, Vi | pevate
R oni | pevaju
X Ana peva veoma lepo. | Ana synger meget smukt.
X Deca se igraju u parku. | Børnene leger i parken.
M Verbet viser personen | Ja, ti og mi siger man kun med tryk: Ja kuvam, a ti čitaš. «Jeg laver mad, og du læser.»
P Find personen, og byg formen efter pevati i tabellen.
1 Jeg læser en bog. | [Čitam<čitati] knjigu. | (Ja) čitam: -m er «jeg».
2 Hvad ser du på? | Šta [gledaš<gledati]? | -š er «du». «På» ligger i verbet.
3 Min mor laver mad. | Moja majka [kuva<kuvati]. | Mor er «hun», og den form har ingen ekstra endelse.
4 Vi venter på bussen. | [Čekamo<čekati] autobus. | (Mi) čekamo. Der er ingen præposition: man «venter bussen».
5 Hører I musik? | Da li [slušate<slušati] muziku? | -te er «I». Slušati er «at lytte til».
6 Børnene sover. | Deca [spavaju<spavati]. | Børnene er «de»: -ju.
7 Jeg kender ikke Ana. | Ne [znam<znati] Anu. | Znati er både «at vide» og «at kende».
8 Marko spiller fodbold. | Marko [igra<igrati] fudbal. | Igrati er «at spille» om sport. Der er ingen præposition.
9 Butikken åbner klokken otte. | Prodavnica se [otvara<otvarati] u osam. | Butikken er ental: otvara. Se viser, at den «åbnes».
10 Hvorfor svarer du ikke? | Zašto ne [odgovaraš<odgovarati]? | -š er «du», og ne står lige foran verbet.
11 Vi går tur hver dag. | [Šetamo<šetati] svaki dan. | (Mi) šetamo. Svaki dan er «hver dag».
12 De svømmer i floden. | Oni [plivaju<plivati] u reci. | Oni er «de»: -ju.

@ glagoli-im | glagoli | Verber på -im: raditi
K Verber på -iti og mange på -eti får -im, når det er «jeg»: raditi, radim og voleti, volim. «De» ender på -e.
S Fjern -iti eller -eti.
S Sæt endelsen på: -im, -iš, -i, -imo, -ite, -e.
S Pas på «de»: rade, ikke radiju.
H | misliti, tænke
R ja | mislim
R ti | misliš
R on, ona | misli
R mi | mislimo
R vi, Vi | mislite
R oni | misle
X Mislim da je dobro. | Jeg synes, det er godt.
X Oni ne misle tako. | Det synes de ikke.
M Trčati og držati | Nogle få verber på -ati hører til her, fordi de har č, ž, š eller j før endelsen: trčati, trčim (løbe) og stajati, stojim (stå).
P Find personen, og byg formen efter misliti i tabellen.
M Hvordan ved jeg, hvilken gruppe? | Du kan ikke altid se det på grundformen. Lær derfor «jeg»-formen med det samme: gledati, gledam og držati, držim.
1 Hvor arbejder din bror? | Gde [radi<raditi] tvoj brat? | Din bror er «han»: -i.
2 Vi lærer serbisk. | [Učimo<učiti] srpski. | (Mi) učimo: -imo er «vi».
3 De taler engelsk. | Oni [govore<govoriti] engleski. | Oni er «de»: -e.
4 Elsker du mig? | Da li me [voliš<voleti]? | -iš er «du». Me er «mig».
5 Jeg ser ikke nøglen. | Ne [vidim<videti] ključ. | (Ja) vidim. Videti er «at se, få øje på», gledati er «at se på».
6 Mine forældre bor i Aarhus. | Moji roditelji [žive<živeti] u Orhusu. | Forældrene er «de»: -e.
7 Hvad ønsker De? | Šta [želite<želeti]? | Høflig tiltale: -ite.
8 Hun går altid i sort. | Ona uvek [nosi<nositi] crno. | Ona er «hun»: -i. Nositi er «at bære» og «at gå med».
9 Hvornår kommer I? | Kada [dolazite<dolaziti]? | I er vi: -ite.
10 Jeg betaler med kort. | [Plaćam<plaćati] karticom. | Pas på: plaćati hører til -am-verberne: plaćam. Karticom er «med kort».
11 Børnene løber. | Deca [trče<trčati]. | Trčati hedder trčim, trčiš … og «de» er trče.
12 Jeg sidder ved vinduet. | [Sedim<sedeti] pored prozora. | (Ja) sedim. Sedeti er «at sidde».

@ glagoli-em | glagoli | Verber på -em: ići, piti, pisati
K Den sidste gruppe får -em, når det er «jeg». Stammen ændrer sig tit, så lær «jeg»-formen sammen med verbet: pisati, pišem. «De» ender på -u.
S Lær to former: grundform og «jeg».
S Skift -m ud med -š, intet, -mo eller -te.
S «De» ender på -u: pišem, pišu.
H | zvati, kalde | kupovati, købe
R ja | zovem | kupujem
R ti | zoveš | kupuješ
R on, ona | zove | kupuje
R mi | zovemo | kupujemo
R vi, Vi | zovete | kupujete
R oni | zovu | kupuju
X Kako se zovu tvoja deca? | Hvad hedder dine børn?
X Uvek kupujem hleb ovde. | Jeg køber altid brød her.
M -ovati bliver til -ujem | Alle verber på -ovati får -ujem: putovati, putujem (rejse), stanovati, stanujem (bo) og kupovati, kupujem (købe).
M Jesti og razumeti | Jesti (spise) hedder jedem, og «de» er jedu. Razumeti hedder razumem, men «de» er razumeju.
P Lær «jeg»-formen udenad: ići idem, pisati pišem. Resten følger tabellen.
1 Jeg drikker ikke kaffe. | Ne [pijem<piti] kafu. | (Ja) pijem. Der kommer et j ind mellem i og e.
2 Hvad spiser du? | Šta [jedeš<jesti]? | Jesti: jedem, jedeš.
3 Vi går i biografen. | [Idemo<ići] u bioskop. | Ići: idem, idemo. Man kan også sige det som «lad os gå».
4 Ana skriver en mail. | Ana [piše<pisati] mejl. | Pisati: s bliver til š, pišem, piše.
5 Mine venner rejser meget. | Moji prijatelji mnogo [putuju<putovati]. | Putovati: putujem. Vennerne er «de»: -u.
6 Hvor bor du? | Gde [stanuješ<stanovati]? | Stanovati: stanujem, stanuješ.
7 De drikker te. | Oni [piju<piti] čaj. | Oni er «de»: pijem bliver til piju.
8 Forstår De mig? | Da li me [razumete<razumeti]? | Høflig tiltale: -te.
9 Han kan ikke svømme. | On ne [ume<umeti] da pliva. | Umeti er «at kunne», fordi man har lært det. Om mulighed bruger man moći.
10 Hvorfor går de hjem? | Zašto oni [idu<ići] kući? | Oni er «de»: idem bliver til idu.
11 Hun vasker bilen. | Ona [pere<prati] auto. | Prati er helt uregelmæssigt: perem, pereš, pere.
12 Jeg ringer til dig i aften. | [Zovem<zvati] te večeras. | Zvati: zovem. Ringe til nogen er zvati + akkusativ: te.
13 Jeg står op klokken syv. | [Ustajem<ustajati] u sedam. | Ustajati: ustajem, uden det andet -aj-.

@ modalni | glagoli | Kunne, ville, skulle: mogu da radim
K Efter «kan», «vil», «skal» og «må» kommer da + et verbum i samme person: mogu da radim, «jeg kan arbejde». Begge verber bøjes.
S Vælg det første verbum: moći (kunne), hteti (ville), morati (være nødt til), smeti (måtte), želeti (ønske).
S Sæt da.
S Bøj det andet verbum i samme person som det første.
H | moći, kunne | hteti, ville
R ja | mogu | hoću
R ti | možeš | hoćeš
R on, ona | može | hoće
R mi | možemo | hoćemo
R vi, Vi | možete | hoćete
R oni | mogu | hoće
L De andre bøjes regelmæssigt
R morati, være nødt til | moram, moraš, mora, moramo, morate, moraju
R smeti, måtte | smem, smeš, sme, smemo, smete, smeju
R želeti, ønske | želim, želiš, želi, želimo, želite, žele
R umeti, kunne (have lært) | umem, umeš, ume, umemo, umete, umeju
R ne hteti, ikke ville | neću, nećeš, neće, nećemo, nećete, neće
X Možeš da sedneš ovde. | Du kan sætte dig her.
X Smem li da uđem? | Må jeg komme ind?
M Vil ikke | «Vil ikke» er ét ord: neću, nećeš, neće, nećemo, nećete, neće. Neću da idem: «jeg vil ikke gå».
M Med grundform | Man kan også høre grundformen: mogu raditi. I Serbien er da + nutid det almindelige i talesprog.
P Først det lille hjælpeverbum, så da, så det andet verbum i samme person.
1 Kan du hjælpe mig? | [Možeš<moći] li da mi pomogneš? | Moći: mogu, možeš. G bliver til ž.
2 Jeg kan ikke komme i dag. | Ne [mogu<moći] da dođem danas. | (Ja) mogu er den eneste nutidsform på -u for «jeg» sammen med hoću.
3 Hvad vil du købe? | Šta [hoćeš<hteti] da kupiš? | Hteti: hoću, hoćeš.
4 Vi skal arbejde i morgen. | [Moramo<morati] da radimo sutra. | Morati er «at være nødt til»: moram, moramo.
5 Jeg vil gerne lære serbisk. | Želim [da] učim srpski. | Mellem de to verber står da.
6 Hun vil ikke sove. | Ona [neće<ne hteti] da spava. | Ne + hoće bliver til neće i ét ord.
7 Må man ryge her? | Da li [sme<smeti] da se puši ovde? | Smeti er «at måtte, have lov til». Se puši er «man ryger».
8 De kan ikke vente. | Oni ne mogu da [čekaju<čekati]. | Det andet verbum står også i «de»: čekaju.
9 Jeg vil drikke vand. | Hoću da [pijem<piti] vodu. | Hoću er «jeg», så piti skal også stå i «jeg»: pijem.
10 Vil I gå en tur? | Da li [hoćete<hteti] da šetate? | I er vi: hoćete.
11 Du skal hvile dig. | [Moraš<morati] da se odmoriš. | -š er «du».
12 Jeg vil ikke have kaffe, tak. | [Neću<ne hteti] kafu, hvala. | Nægtelsen af hoću er neću.
13 Vi kan se floden herfra. | Odavde [možemo<moći] da vidimo reku. | (Mi) možemo.
14 De må ikke ryge her. (flere personer) | Oni ne [smeju<smeti] da puše ovde. | Oni er «de»: smeju.
15 Kan du svømme? (har du lært det) | Da li [umeš<umeti] da plivaš? | Umeti er «kunne» om noget, man har lært. -š er «du».

@ povratni | glagoli | Verber med se
K Nogle verber har se med: zvati se (hedde), vraćati se (vende tilbage). Se er det samme for alle personer, og det står på anden plads i sætningen.
S Bøj verbet, som du plejer.
S Brug altid se. Det skifter ikke til noget som «mig» eller «dig».
S Sæt se på anden plads: Zovem se Ida. Ja se zovem Ida.
H | smejati se, le
R ja | smejem se
R ti | smeješ se
R on, ona | smeje se
R mi | smejemo se
R vi, Vi | smejete se
R oni | smeju se
X Oni se uvek smeju. | De ler altid.
X Kako se zoveš? | Hvad hedder du?
M Kun på serbisk | Nogle verber har se, uden at dansk har «sig»: igrati se (lege), smejati se (le), šaliti se (lave sjov) og bojati se (være bange).
P Der er altid et se. Spørg, om det er verbet eller se, der mangler, og om se står på anden plads.
1 Jeg hedder Marko. | Zovem [se] Marko. | Zvati se er «at hedde». Se er ens for alle personer.
2 Hvornår vender du tilbage? | Kada se [vraćaš<vraćati se]? | Vraćati se er «at vende tilbage». Kada er første led, se er andet.
3 Vi ses i morgen. | [Vidimo<videti se] se sutra. | Videti se er «at ses». Se betyder her «hinanden».
4 Børnene leger. | Deca [se] igraju. | Igrati se er «at lege», og igrati er «at spille».
5 Hun klæder sig hurtigt på. | Ona se brzo [oblači<oblačiti se]. | Oblačiti se er «at klæde sig på». Ona er «hun»: -i.
6 Jeg føler mig godt tilpas. | Dobro se [osećam<osećati se]. | Osećati se er «at føle sig»: -am.
7 Hvad sker der? | Šta se [dešava<dešavati se]? | Dešavati se er «at ske». Šta er ental: dešava.
8 Jeg er bange for hunde. | [Bojim<bojati se] se pasa. | Bojati se er «at være bange for». Det, man er bange for, står i genitiv.
9 Hvorfor ler du? | Zašto se [smeješ<smejati se]? | Smejati se er «at le»: -š er «du».
10 Vi mødes foran teatret. | [Nalazimo<nalaziti se] se ispred pozorišta. | Nalaziti se er «at mødes», men det kan også betyde «at ligge» om et sted.

@ akuzativ | padezi | Akkusativ: det, man gør noget ved
K Det, man ser, køber, har eller elsker, står i akkusativ. Kun hunkøn på -a ændrer sig tydeligt: knjiga bliver til knjigu. Ting i hankøn og alt i intetkøn ser ud som i grundformen.
S Spørg: hvem eller hvad gør man noget ved?
S Ender ordet på -a, så skift til -u.
S Er det en ting i hankøn eller et ord i intetkøn, så lad det være.
S Tillægsord i hunkøn får også -u: dobru knjigu.
H køn | grundform | akkusativ
R hunkøn | slika | sliku
R hankøn, ting | telefon | telefon
R intetkøn | pismo | pismo
X Gledam dobru seriju. | Jeg ser en god serie.
X Tražim ključ. | Jeg leder efter nøglen.
M Efter præposition | Akkusativ står også efter za (til, for), kroz (gennem) og efter u og na, når man er på vej: idem u školu.
M Hunkøn på konsonant | Noć, reč og stvar (ting) ser ens ud: jednu reč. Men tallet og tillægsordet viser kønnet.
P Det er noget, man gør noget ved. Se på grundformens sidste bogstav.
1 Jeg læser avis. | Čitam [novine<novine]. | Novine er «avis» og altid flertal. Det er hunkøn flertal og ser ens ud i akkusativ.
2 Ana køber en gul taske. | Ana kupuje žutu [torbu<torba]. | Torba ender på -a: torbu. Farven får også -u.
3 Vi drikker hvidvin. | Pijemo belo [vino<vino]. | Vino er intetkøn og ændrer sig ikke.
4 Har du en blyant? | Imaš li [olovku<olovka]? | Olovka ender på -a og er det, man har: olovku.
5 Marko leder efter et job. | Marko traži [posao<posao]. | Posao er en ting i hankøn og ændrer sig ikke.
6 Jeg elsker den her by. | Volim ovaj [grad<grad]. | Grad er en ting i hankøn: ingen ændring.
7 De sælger huset. | Oni prodaju [kuću<kuća]. | Kuća ender på -a: kuću.
8 Vil du have suppe? | Hoćeš li [supu<supa]? | Supa er det, man vil have: supu.
9 Jeg vasker op hver aften. (ordret «vasker tallerkenerne») | Svako veče perem [sudove<sudovi]. | Sudovi er hankøn flertal. I akkusativ flertal får hankøn -e.
10 Hun har en lille hund og en sort kat. | Ona ima malog psa i crnu [mačku<mačka]. | Mačka ender på -a: mačku. Hunden er et levende væsen i hankøn og følger en anden regel.
11 Jeg venter på den røde bus. | Čekam [crveni<crven] autobus. | Autobus er en ting i hankøn, så farven ser ud som i grundformen: crveni.
12 Vi ser en ny film. | Gledamo [novi<nov] film. | Film er en ting i hankøn, så novi ændrer sig ikke.
13 Jeg kender den gade. | Znam tu [ulicu<ulica]. | Ulica bliver til ulicu, og ta bliver til tu.

@ akuzativ-zivo | padezi | Akkusativ: mennesker og dyr
K Hankøn har to slags ord. Ting ændrer sig ikke, men mennesker og dyr får -a i akkusativ: vidim hotel, men vidim brata.
S Er det et menneske eller et dyr i hankøn? Så -a.
S Tillægsordet får -og: dobrog prijatelja.
S Hunkøn er stadig -u: vidim sestru.
H | grundform | akkusativ
R ting | moj ključ | moj ključ
R menneske | moj sin | mog sina
R kvinde | moja ćerka | moju ćerku
X Da li poznaješ mog muža? | Kender du min mand?
X Imam dobrog šefa. | Jeg har en god chef.
M Moj bliver til mog | Moj, tvoj og svoj har en kort og en lang form: mog eller mojeg, tvog eller tvojeg. Den korte er mest almindelig.
M Mænd på -a | Tata, kolega og komšija bøjes som hunkøn: vidim tatu, vidim kolegu. Men «min» følger hankøn: mog tatu.
P Er det et levende væsen eller en ting? Og ender ordet på en konsonant eller på -a?
1 Jeg har en bror. | Imam [brata<brat]. | Brat er et menneske i hankøn: -a.
2 Kender du Marko? | Da li znaš [Marka<Marko]? | Marko er en mand: o’et skifter til -a.
3 Jeg ser Ana. | Vidim [Anu<Ana]. | Ana ender på -a: -u, som alle hunkønsord.
4 Vi venter på lægen. | Čekamo [lekara<lekar]. | Lekar er et menneske: -a.
5 Hun elsker sin mand. | Ona voli svog [muža<muž]. | Muž er et menneske: -a. Svog er «sin».
6 De har en hund. | Oni imaju [psa<pas]. | Pas er et dyr: -a. A’et i midten falder ud: psa.
7 Jeg hører ikke læreren. | Ne čujem [nastavnika|profesora<nastavnik]. | Nastavnik er et menneske: -a. I gymnasiet og på universitetet siger man profesor.
8 Kan du se den hest? | Vidiš li onog [konja<konj]? | Konj er et dyr: -a.
9 Jeg venter på en ven. | Čekam [prijatelja|druga<prijatelj]. | Prijatelj er et menneske: -a. Drug bliver på samme måde til druga.
10 Jeg spørger min far. | Pitam [tatu|oca<tata]. | Tata er en mand, men ender på -a og bøjes som hunkøn: tatu. Det mere formelle otac bliver til oca.
11 Kender du min nabo? | Poznaješ li mog [komšiju<komšija]? | Komšija ender på -a: komšiju. «Min» følger hankøn: mog.
12 Jeg har en god ven i Niš. | Imam [dobrog<dobar] prijatelja u Nišu. | Vennen er et menneske i hankøn, så tillægsordet får -og.

@ lokativ | padezi | Lokativ: hvor noget er
K Når noget er et sted, står stedet i lokativ efter u (i) og na (på). Hankøn og intetkøn får -u, hunkøn på -a får -i: u gradu, u školi.
S Spørg gde? (hvor?). Er svaret et sted, hvor noget er, så brug lokativ.
S Hankøn og intetkøn: -u.
S Hunkøn på -a: -i. K, g og h ændrer sig tit foran -i: reka, u reci.
S Vælg u eller na: de fleste rum og byer har u, flader og begivenheder har na.
H køn | grundform | hvor?
R hankøn | park | u parku
R intetkøn | pozorište | u pozorištu
R hunkøn | bolnica | u bolnici
X Knjiga je na stolu. | Bogen er på bordet.
X Moja sestra živi u Danskoj. | Min søster bor i Danmark.
M Lande på -ska | Danska, Hrvatska og Nemačka er egentlig tillægsord og får -oj: u Danskoj, u Hrvatskoj. Srbija får -i: u Srbiji.
M Na og ikke u | Na står ved na poslu (på arbejde), na fakultetu (på universitetet), na pijaci (på markedet), na moru (ved havet) og na selu (på landet).
M K, g, h | Foran -i bliver k til c, g til z og h til s: banka, u banci og knjiga, u knjizi. Navne og nogle få ord er undtaget.
P Stedet er der, hvor noget er, ikke der, man er på vej hen. Hankøn og intetkøn får -u, hunkøn -i.
1 Jeg bor i Beograd. | Živim u [Beogradu<Beograd]. | Beograd er hankøn: -u.
2 Børnene er i skole. | Deca su u [školi<škola]. | Škola er hunkøn på -a: -i.
3 Nøglerne er på bordet. | Ključevi su na [stolu<sto]. | Sto er hankøn. Stammen er stol-, så l’et kommer frem: stolu.
4 Han arbejder på et hospital. | On radi u [bolnici<bolnica]. | Bolnica er hunkøn på -a: -i.
5 Mælken er i køleskabet. | Mleko je u [frižideru<frižider]. | Frižider er hankøn: -u.
6 Vi bor på landet. | Živimo na [selu<selo]. | Selo er intetkøn: -u. «På landet» er na selu, ordret «på landsby».
7 Jeg er på arbejde. | Ja sam na [poslu<posao]. | Posao er hankøn. Stammen er posl-: na poslu.
8 Billedet er på væggen. | Slika je na [zidu<zid]. | Zid er hankøn: -u.
9 Hun er på markedet. | Ona je na [pijaci<pijaca]. | Pijaca er hunkøn på -a: -i. Marked tager na.
10 Der står noget i bogen. | Nešto piše u [knjizi<knjiga]. | Knjiga er hunkøn på -a. G bliver til z foran -i.
11 De bor i Serbien. | Oni žive u [Srbiji<Srbija]. | Srbija er hunkøn på -a: -i.
12 Jeg bor i Danmark. | Živim u [Danskoj<Danska]. | Danska bøjes som et tillægsord: -oj.
13 Fisken er i floden. | Riba je u [reci<reka]. | Reka er hunkøn på -a. K bliver til c foran -i.
14 Vi er ved havet. | Mi smo na [moru<more]. | More er intetkøn: -u. «Ved havet» er na moru.

@ gde-kuda | padezi | Er du der, eller er du på vej?
K Efter u og na er der to muligheder. Er du på vej derhen, så brug akkusativ: idem u školu. Er du der allerede, så brug lokativ: ja sam u školi.
S Kig på verbet. Ići, putovati og stavljati er bevægelse hen til noget.
S På vej: akkusativ. Hunkøn -u, resten som grundformen.
S Der allerede: lokativ. Hunkøn -i, resten -u.
H | på vej | der allerede
R pošta | idem u poštu | u pošti sam
R hotel | idem u hotel | u hotelu sam
R more | idem na more | na moru sam
X Idem na posao. | Jeg skal på arbejde.
X Ana je na poslu. | Ana er på arbejde.
M Kući og kod kuće | «Hjem» er kući uden præposition: idem kući. «Hjemme» er kod kuće.
M Hjem til en person | Til en person bruger man kod + genitiv i begge tilfælde: idem kod Ane, ja sam kod Ane.
P Er verbet bevægelse hen til stedet, eller er noget der allerede?
1 Jeg går i skole. | Idem u [školu<škola]. | Ići er bevægelse: akkusativ, škola bliver til školu.
2 Hun er i biografen. | Ona je u [bioskopu<bioskop]. | Hun er der allerede: lokativ, -u.
3 Vi skal i biografen. | Idemo u [bioskop<bioskop]. | Vi er på vej: akkusativ. Bioskop er en ting i hankøn og ændrer sig ikke.
4 Jeg rejser til Serbien. | Putujem u [Srbiju<Srbija]. | Rejsen er bevægelse: akkusativ, -u.
5 Marko bor i Serbien. | Marko živi u [Srbiji<Srbija]. | Han er der allerede: lokativ, -i.
6 Skal du til stranden? | Ideš li na [plažu<plaža]? | På vej: plaža bliver til plažu.
7 Vi er på stranden. | Na [plaži<plaža] smo. | Vi er der: lokativ, -i.
8 Jeg lægger bogen på bordet. | Stavljam knjigu na [sto<sto]. | Bogen flyttes hen til bordet: akkusativ. Sto er en ting i hankøn.
9 Bogen ligger på bordet. | Knjiga je na [stolu<sto]. | Bogen er der allerede: lokativ, stolu.
10 De skal ud på landet. | Oni idu na [selo<selo]. | På vej: akkusativ. Intetkøn ændrer sig ikke.
11 Min bror er på universitetet. | Moj brat je na [fakultetu<fakultet]. | Han er der: lokativ, -u.
12 Skal vi på markedet? | Idemo li na [pijacu<pijaca]? | På vej: pijaca bliver til pijacu.
13 Jeg rejser til Danmark i morgen. | Sutra putujem u [Dansku<Danska]. | På vej: akkusativ, -u.

@ genitiv | padezi | Genitiv: fra, uden, ved og til
K Efter iz (fra), od (fra, af), do (til), bez (uden), kod (hos), pored (ved siden af), blizu (tæt på), posle (efter) og ispred (foran) står genitiv. Hankøn og intetkøn får -a, hunkøn på -a får -e.
S Find præpositionen.
S Hankøn og intetkøn: -a.
S Hunkøn på -a: -e.
S Tillægsord: -og i hankøn og intetkøn, -e i hunkøn.
H køn | grundform | genitiv
R hankøn | hotel | pored hotela
R intetkøn | selo | blizu sela
R hunkøn | kuća | ispred kuće
X Kafa bez šećera, molim. | Kaffe uden sukker, tak.
X Autobus ide od stanice do centra. | Bussen kører fra stationen til centrum.
M Iz eller od? | Iz er «ud af, fra» om steder: iz Danske, iz škole. Od er «fra» om personer og om et udgangspunkt: poklon od Ane, od ponedeljka.
M Ejer | Genitiv viser også, hvem noget tilhører: auto mog brata, «min brors bil». Ejeren kommer efter tingen.
P Find præpositionen. Hankøn og intetkøn får -a, hunkøn på -a får -e.
1 Jeg er fra Danmark. | Ja sam iz [Danske<Danska]. | Iz + genitiv: hunkøn -e.
2 Vi bor tæt på centrum. | Živimo blizu [centra<centar]. | Blizu + genitiv. Centar er hankøn: -a, og a’et i midten falder ud.
3 Te uden mælk, tak. | Čaj bez [mleka<mleko], molim. | Bez + genitiv: intetkøn -a.
4 Jeg er hos Ana. | Ja sam kod [Ane<Ana]. | Kod + genitiv: hunkøn -e. «Hos nogen» er altid kod.
5 Banken er ved siden af posthuset. | Banka je pored [pošte<pošta]. | Pored + genitiv: pošta bliver til pošte.
6 Efter arbejde går jeg hjem. | Posle [posla<posao] idem kući. | Posle + genitiv. Posao har stammen posl-: posla.
7 Det er en gave fra min bror. | To je poklon od mog [brata<brat]. | Od om en person, der giver. Brat bliver til brata, og moj til mog.
8 Taxaen er foran hotellet. | Taksi je ispred [hotela<hotel]. | Ispred + genitiv: -a.
9 Det er min mors ur. | To je sat moje [majke<majka]. | Ejeren står i genitiv efter tingen: majka bliver til majke.
10 Vi arbejder fra mandag til fredag. | Radimo od ponedeljka do [petka<petak]. | Do + genitiv. Petak bliver til petka, for a’et falder ud.
11 Jeg kommer fra arbejde. | Dolazim [s|sa] posla. | De steder, der har na, har s(a) som «fra»: na poslu, s posla.
12 Efter skole spiller de fodbold. | Posle [škole<škola] igraju fudbal. | Posle + genitiv: hunkøn -e.
13 Kaffen er fra Brasilien. | Kafa je iz [Brazila<Brazil]. | Brazil er hankøn: -a.
14 Der er en park tæt på mit hus. | Park je blizu moje [kuće<kuća]. | Blizu + genitiv: kuća bliver til kuće.

@ brojevi-genitiv | padezi | To kaffe og fem øl: tal og endelser
K Efter tal får navneordet en særlig endelse. Efter 2, 3 og 4: dva grada, dve knjige. Fra 5 og op, og efter mnogo (mange) og koliko (hvor mange): genitiv flertal, pet gradova, pet knjiga.
S 1 er et tillægsord: jedan grad, jedna knjiga.
S 2, 3, 4: hankøn og intetkøn -a, hunkøn -e.
S 5 og op: genitiv flertal. Det ender næsten altid på -a.
S 21 og 31 er som 1, og 22 er som 2.
H | 2, 3, 4 | 5 og op
R hotel | dva hotela | pet hotela
R žena | dve žene | pet žena
R grad | dva grada | pet gradova
R sat | dva sata | pet sati
X Imam tri brata. | Jeg har tre brødre.
X Čekam deset minuta. | Jeg venter i ti minutter.
M Særlige former | Sat bliver til sati, dan til dana, godina til godina, čovek til ljudi og dinar til dinara.
M Koliko, mnogo, malo | De opfører sig som 5: koliko ljudi, mnogo knjiga, malo vremena. Kan det ikke tælles, er det genitiv ental: malo vode.
P Er tallet 2, 3 eller 4, eller er det 5 eller højere?
1 To kaffe, tak. | Dve [kafe<kafa], molim. | Efter dve får hunkøn -e.
2 Jeg har tre billetter. | Imam tri [karte<karta]. | 2, 3, 4: hunkøn -e.
3 Den koster fem hundrede dinarer. | Košta petsto [dinara<dinar]. | Fra 5 og op: genitiv flertal, dinara.
4 Klokken er fem. | Sada je pet [sati<sat]. | Sat har den særlige form sati efter 5 og op.
5 Klokken er to. | Sada je dva [sata<sat]. | 2, 3, 4: hankøn -a.
6 Jeg er tredive år. | Imam trideset [godina<godina]. | Genitiv flertal af godina er godina, men a’et er langt.
7 Hun er toogtyve år. | Ona ima dvadeset dve [godine<godina]. | Det er det sidste tal, der bestemmer: dve, altså -e.
8 Der er mange mennesker her. | Ovde ima mnogo [ljudi<čovek]. | Flertal af čovek er ljudi, og genitiv flertal er også ljudi.
9 Vi bliver syv dage. | Ostajemo sedam [dana<dan]. | Dan bliver til dana efter 5 og op.
10 To øl og en vand. | Dva [piva<pivo] i jedna voda. | Pivo er intetkøn: -a efter dva.
11 Hvor mange børn har du? | Koliko [dece<deca] imaš? | Deca er et særligt ord i hunkøn ental og bliver til dece.
12 Jeg har to søstre. | Imam dve [sestre<sestra]. | 2, 3, 4: hunkøn -e.
13 Seks æbler, tak. | Šest [jabuka<jabuka], molim. | Fra 5 og op: genitiv flertal, jabuka.
14 Bussen kommer om ti minutter. | Autobus dolazi za deset [minuta<minut]. | Genitiv flertal af minut er minuta. «Om» er her za.

@ mnozina | padezi | Flertal: gradovi, knjige, sela
K Flertal i grundform: hankøn får -i, hunkøn på -a får -e, og intetkøn får -a. Korte hankønsord får tit -ovi eller -evi: grad, gradovi.
S Find kønnet.
S Hankøn: -i, og ved ord på én stavelse -ovi. Efter č, ć, š, ž, đ, j, lj og nj: -evi.
S Hunkøn: -e. Intetkøn: -a.
S Tillægsord: -i, -e, -a.
H køn | ental | flertal
R hankøn | telefon | telefoni
R hankøn, kort | sok | sokovi
R hunkøn | žena | žene
R intetkøn | pismo | pisma
X Ovi sokovi su hladni. | De her juicer er kolde.
X Velika sela su retka. | Store landsbyer er sjældne.
M K, g, h foran -i | K bliver til c, g til z og h til s: učenik er učenici, momak er momci og uspeh er uspesi.
M Korte ord uden -ov | Nogle få korte ord får kun -i: dan, dani (dage), konj, konji (heste), zub, zubi (tænder) og pas, psi (hunde).
M Helt uregelmæssige | Čovek, ljudi (mennesker). Dete, deca (børn). Brat, braća (brødre). Deca og braća har verbet i flertal.
M Altid flertal | Vrata (dør), novine (avis), pantalone (bukser), naočare (briller) og leđa (ryg).
P Find kønnet. Kort hankøn får -ovi eller -evi, langt hankøn -i, hunkøn -e og intetkøn -a.
1 Nøglerne er her. | [Ključevi<ključ] su ovde. | Ključ er kort og ender på č: -evi.
2 Bøgerne er gamle. | [Knjige<knjiga] su stare. | Hunkøn på -a: -e.
3 De er studerende. | Oni su [studenti<student]. | Student er hankøn med to stavelser: -i.
4 Byerne er smukke. | [Gradovi<grad] su lepi. | Grad har én stavelse: -ovi.
5 Hvor er børnene? | Gde su [deca<dete]? | Flertal af dete er deca.
6 Mine venner kommer. | Moji [prijatelji<prijatelj] dolaze. | Prijatelj har flere stavelser: -i.
7 Æblerne er røde. | Jabuke su [crvene<crven]. | Hunkøn flertal: både navneord og tillægsord får -e.
8 Vinduerne er store. | [Prozori<prozor] su veliki. | Prozor har to stavelser: -i.
9 De her landsbyer er små. | Ova [sela<selo] su mala. | Intetkøn flertal: -a. Ova og mala får også -a.
10 Folk er venlige her. | [Ljudi<čovek] su ovde ljubazni. | Flertal af čovek er ljudi.
11 Hotellerne er dyre. | [Hoteli<hotel] su skupi. | Hotel har to stavelser: -i.
12 Mine brødre bor i Danmark. | Moja [braća<brat] žive u Danskoj. | Flertal af brat er braća. «Mine» er moja, men verbet står i flertal.
13 Husene er hvide. | Kuće su [bele<beo]. | Hunkøn flertal: bele. L’et kommer frem foran endelsen.
14 Torvene er fulde af mennesker. | [Trgovi<trg] su puni ljudi. | Trg har én stavelse: -ovi.

@ mnozina-posle-brojeva | padezi | Flertal efter tal, og når man gør noget ved dem
K I flertal har hunkøn og intetkøn samme form i nominativ og akkusativ: knjige, sela. Hankøn får -e i akkusativ: vidim gradove. Efter fem og op og efter «mange» står genitiv flertal, tit med -a: pet gradova, mnogo knjiga.
S Gør man noget ved dem? Hankøn -e, hunkøn -e, intetkøn -a.
S Står der et tal fra fem og op, mnogo, malo eller koliko? Genitiv flertal.
S Genitiv flertal er mest -a: studenata, knjiga, sela.
H | nominativ | akkusativ | genitiv
R hankøn | studenti | studente | studenata
R hankøn, kort ord | gradovi | gradove | gradova
R hunkøn | knjige | knjige | knjiga
R hunkøn, to konsonanter | sestre | sestre | sestara
R intetkøn | sela | sela | sela
L Steder i flertal: -ima og -ama
R i byerne | u gradovima
R i bøgerne | u knjigama
R i landsbyerne | u selima
L Uregelmæssige
R mennesker | ljudi, ljude, ljudi
R børn | deca, decu, dece
R dage | dani, dane, dana
X Imam mnogo prijatelja. | Jeg har mange venner.
X Vidiš li one ljude? | Kan du se de mennesker dér?
M Et ekstra a | Står der to konsonanter sidst i stammen, kommer der tit et a imellem i genitiv flertal: sestra, sestara og devojka, devojaka. Nogle får -i i stedet: torba, torbi.
P Se på det, der står foran. Er det et tal fra fem og op eller «mange», er det genitiv. Er det et verbum, er det akkusativ.
1 Jeg kender de studerende. | Poznajem [studente<student]. | Akkusativ flertal, hankøn: -e.
2 Der er fem studerende her. | Ovde je pet [studenata<student]. | Efter pet: genitiv flertal, og der kommer et a ind.
3 Hun læser mange bøger. | Ona čita mnogo [knjiga<knjiga]. | Efter mnogo: genitiv flertal. I hunkøn falder -a og -e væk, og der kommer et langt -a.
4 Jeg køber bøgerne. | Kupujem [knjige<knjiga]. | Akkusativ flertal, hunkøn: -e.
5 Hvor mange byer er det? | Koliko je to [gradova<grad]? | Efter koliko: genitiv flertal.
6 Vi elsker gamle byer. | Volimo stare [gradove<grad]. | Akkusativ flertal, hankøn: -ove.
7 Jeg har seks søstre. | Imam šest [sestara<sestra]. | Genitiv flertal med et ekstra a.
8 Der er mange mennesker i parken. | U parku ima mnogo [ljudi<ljudi]. | Genitiv flertal af ljudi er ens med nominativ.
9 Jeg ser børnene. | Vidim [decu<deca]. | Deca bøjes som et hunkønsord i ental: decu.
10 Vi bliver syv dage. | Ostajemo sedam [dana<dan]. | Efter sedam: genitiv flertal, dana.
11 Serberne bor ikke kun i byerne. | Srbi ne žive samo u [gradovima<grad]. | Et sted i flertal: -ima.

@ redni-brojevi | reci | Første, anden, tredje
K «Første» er prvi. Rækketal er tillægsord, så de retter sig efter navneordet: prvi dan, prva ulica, prvo pitanje. Man skriver dem tit som tal med punktum: 5. sprat.
S De tre første er særlige: prvi, drugi, treći.
S Resten er tallet + -i: pet, peti; deset, deseti.
S Ved store tal er det kun det sidste, der ændrer sig: dvadeset prvi.
H | hankøn | hunkøn | intetkøn
R 1. | prvi | prva | prvo
R 2. | drugi | druga | drugo
R 3. | treći | treća | treće
R 4. | četvrti | četvrta | četvrto
R 5. | peti | peta | peto
R 6. | šesti | šesta | šesto
R 7. | sedmi | sedma | sedmo
R 8. | osmi | osma | osmo
R 9. | deveti | deveta | deveto
R 10. | deseti | deseta | deseto
L Videre
R 11. | jedanaesti
R 12. | dvanaesti
R 15. | petnaesti
R 20. | dvadeseti
R 21. | dvadeset prvi
R 30. | trideseti
R 31. | trideset prvi
R 100. | stoti
X Danas je treći maj. | I dag er det den tredje maj.
X Ovo je moj prvi dan u Beogradu. | Det er min første dag i Beograd.
M Drugi | Drugi er både «anden» og «en anden»: drugi sprat, «anden sal», og drugi autobus, «en anden bus».
M Datoer | «Den femte» er peti, når datoen er i grundform: Danas je peti jun. «Den femte juni» om, hvornår noget sker, er petog juna med endelsen -og.
P De tre første lærer man udenad. Resten bygger på tallet. Endelsen følger navneordet.
1 Vi bor på første sal. Det er … sal. | To je [prvi] sprat. | Sprat er hankøn: prvi. | Det begynder med p og ligner ikke tallet 1.
2 Den anden gade til venstre. | [Druga<drugi] ulica levo. | Ulica er hunkøn: druga.
3 Det er min tredje kaffe i dag. | To je moja [treća<treći] kafa danas. | Kafa er hunkøn: treća.
4 I dag er det den fjerde april. | Danas je [četvrti|4.] april. | Četiri bliver til četvrti. | Tallet er četiri, men midten ændrer sig.
5 Bus nummer fem er den femte bus. | Ovo je [peti|5.] autobus. | Pet + -i. | Tallet + -i.
6 Det er den sjette dag. | Ovo je [šesti|6.] dan. | Šest + -i. | Tallet + -i.
7 Kapitel syv er det syvende. | Ovo je [sedmo<sedmi] poglavlje. | Sedam mister a’et: sedmi. Poglavlje er intetkøn: sedmo.
8 I morgen er det den ottende marts. | Sutra je [osmi|8.] mart. | Osam mister a’et: osmi. | Tallet + -i, men a’et falder ud.
9 Min fødselsdag er den niende maj. Datoen er … maj. | [Deveti|9.] maj. | Devet + -i. | Tallet + -i.
10 Det er hendes tiende bog. | To je njena [deseta<deseti] knjiga. | Knjiga er hunkøn: deseta.
11 I dag er det den tolvte juli. | Danas je [dvanaesti|12.] jul. | Dvanaest + -i. | Tallet + -i.
12 Han bor på tyvende sal. Det er … sal. | To je [dvadeseti|20.] sprat. | Dvadeset + -i. | Tallet + -i.
13 I dag er det den enogtyvende maj. | Danas je dvadeset [prvi] maj. | Kun det sidste led bliver til et rækketal. | Kun enerne bliver til et rækketal.
14 Hvad er det første spørgsmål? | Koje je [prvo<prvi] pitanje? | Pitanje er intetkøn: prvo.

@ perfekt-prvi | glagoli | I går: de første sætninger i datid
K Datid har to dele: sam, si, je, smo, ste eller su + en form af verbet, der viser, om det er en mand eller en kvinde: radio sam (mand), radila sam (kvinde).
S Fjern -ti fra grundformen: radi-.
S Mand: -o. Kvinde: -la. Flere: -li.
S Sæt den lille form af «at være» på anden plads.
S Nej: nisam, nisi, nije, nismo, niste, nisu foran.
H person | mand | kvinde
R jeg | gledao sam | gledala sam
R du | gledao si | gledala si
R han, hun | gledao je | gledala je
R vi | gledali smo | gledale smo
R I, De | gledali ste | gledale ste
R de | gledali su | gledale su
L Nogle få er uregelmæssige
R ići, gå | išao, išla, išli
R doći, komme | došao, došla, došli
R jesti, spise | jeo, jela, jeli
R moći, kunne | mogao, mogla, mogli
R biti, være | bio, bila, bili
X Juče sam gledala film. | I går så jeg en film. (kvinde)
X Nisam imao vremena. | Jeg havde ikke tid. (mand)
M Mere på A2 | Her er det nok at kunne sige, hvad du lavede i går. På A2 kommer spørgsmål, nægtelser og flere uregelmæssige verber.
P Find først ud af, om det er en mand, en kvinde eller flere. Fjern så -ti, og sæt endelsen på.
1 Jeg arbejdede i går. (mand) | Juče sam [radio<raditi]. | En mand: -o.
2 Jeg arbejdede i går. (kvinde) | Juče sam [radila<raditi]. | En kvinde: -la.
3 Ana købte brød. | Ana je [kupila<kupiti] hleb. | Ana er en kvinde: -la.
4 Marko så en film. | Marko je [gledao<gledati] film. | Marko er en mand: -o.
5 Vi spiste burek. | [Jeli<jesti] smo burek. | Flere: -li. Jesti mister s og t: jeli.
6 De var hjemme. | [Bili<biti] su kod kuće. | Flere: -li.
7 Hun var træt. | Ona [je] bila umorna. | Ona er «hun», og det lille verbum er je. | Den lille form af «at være», der passer til «hun».
8 Jeg sov ikke. (kvinde) | [Nisam] spavala. | Nisam er «jeg har ikke» i datid. | Den nægtende form af sam.
9 Jeg drak kaffe i morges. (mand) | Jutros sam [pio<piti] kafu. | En mand: -o.
10 Ida gik i parken. | Ida je [išla<ići] u park. | Ići er uregelmæssigt: išla om en kvinde.

@ instrumental-prvi | padezi | Med bus, med Ana: de første «med»
K «Med» om transport har ingen præposition på serbisk, men endelsen -om: autobusom. «Sammen med nogen» er sa + den samme endelse: sa Anom.
S Transport og redskab: intet «med», bare -om.
S Sammen med nogen: sa (eller s) + -om.
S Efter bløde lyde som j, lj, nj, č og ć bliver -om til -em: prijateljem.
H | grundform | med
R hankøn | voz | vozom
R hankøn, blød | prijatelj | sa prijateljem
R hunkøn | sestra | sa sestrom
R intetkøn | mleko | s mlekom
L Personer
R med mig | sa mnom
R med dig | s tobom
R med ham | s njim
R med hende | s njom
R med os | s nama
R med jer, Dem | s vama
R med dem | s njima
X Idem na posao biciklom. | Jeg cykler på arbejde.
X Kafa s mlekom, molim. | Kaffe med mælk, tak.
M Hele historien | Endelsen hedder instrumentalis. På A2 kommer tillægsord og flertal med.
P Er det noget, man kører i eller bruger, er der ingen præposition. Er det sammen med nogen, er der sa. Endelsen er -om, og efter bløde lyde -em.
1 Jeg tager bussen på arbejde. | Idem na posao [autobusom<autobus]. | Transport: bare -om, intet «med».
2 Vi rejser med tog. | Putujemo [vozom<voz]. | Transport: -om.
3 Hun er i byen med Marko. | Ona je u gradu sa [Markom<Marko]. | Sammen med nogen: sa + -om. O’et i Marko erstattes.
4 Jeg bor sammen med min søster. | Živim sa [sestrom<sestra]. | Sestra bliver til sestrom.
5 Te med citron, tak. | Čaj s [limunom<limun], molim. | S + -om: limunom.
6 Kom med mig! | Dođi sa [mnom]! | «Med mig» er sa mnom. | Ordet for «mig» her begynder med mn.
7 Jeg vil snakke med dig. | Želim da pričam s [tobom]. | «Med dig» er s tobom. | Ordet for «dig» her begynder med t og ender på -om.
8 Ida spiser med sin ven. | Ida ruča s [prijateljem<prijatelj]. | Lj er en blød lyd: -em.
9 Jeg kører i bil. | Idem [autom|kolima<auto]. | Auto bliver til autom. Man siger også kolima.

@ vokativ | padezi | Vokativ: når du kalder på nogen
K Når du taler direkte til nogen, får navnet tit en særlig endelse: Marko!, men Petre!, mama!, gospodine! Den hedder vokativ.
S Mandsnavne og ord på en konsonant: -e, og efter bløde lyde -u.
S Mange kvindenavne på -a ændrer sig ikke: Ana! Ida! Ord på -ica får -e: Milice!
S Marko, Branko og navne på -o ændrer sig ikke.
H | grundform | når man kalder
R hr. | gospodin | gospodine!
R fru | gospođa | gospođo!
R ven | drug | druže!
L Dem, du hører tit
R gospodin, hr. | gospodine
R gospođa, fru | gospođo
R gospođica, frøken | gospođice
R doktor, læge | doktore
R prijatelj, ven | prijatelju
R brat, bror | brate
R sin, søn | sine
R deca, børn | deco
R ljudi, folk | ljudi
X Druže, gde si? | Hej, hvor er du? (til en ven)
X Gospođo, ovo je Vaše! | Frue, det her er Deres!
M G bliver til ž | Foran -e bliver g til ž og k til č: drug, druže! čovek, čoveče! Det sidste bruges som «mand dog!».
P Taler du til en mand, en kvinde eller et barn? Se på det sidste bogstav i grundformen.
1 Undskyld, hr.! (til en fremmed mand) | Izvinite, [gospodine<gospodin]! | Gospodin ender på en konsonant: -e.
2 Goddag, frue! | Dobar dan, [gospođo<gospođa]! | Gospođa får -o, når man kalder.
3 Petar, hvor er du? | [Petre<Petar], gde si? | Petar ender på en konsonant: -e, og a’et falder ud.
4 Ven, kom her! | [Prijatelju<prijatelj], dođi ovamo! | Prijatelj ender på en blød lyd: -u.
5 Mor, hvor er mine sko? | [Mama<mama], gde su moje cipele? | Mama og tata ændrer sig ikke.
6 Hej, by! Hej, Beograd! | Zdravo, [Beograde<Beograd]! | Beograd ender på en konsonant: -e. Man kan kalde på en by.
7 Kære Ana! | [Draga<drag] Ana! | Ana er en kvinde, derfor draga. Navnet ændrer sig ikke.
8 Doktor, det gør ondt her! | [Doktore<doktor], boli me ovde! | Doktor ender på en konsonant: -e. Til en kvindelig læge siger man doktorka.
9 Goddag, frøken! | Dobar dan, [gospođice<gospođica]! | Ord på -ica får -e.
10 Hej, bror! | Ćao, [brate<brat]! | Ord på en konsonant får -e.
11 Børn, kom her! | [Deco<deca], dođite ovamo! | Deca bliver til deco, når man kalder på dem.
12 Skat, hvor er du? (ordret «sol») | [Sunce] moje, gde si? | Intetkøn ændrer sig ikke. Man kan kalde en, man holder af, for «min sol». | Det, der skinner på himlen.

@ prisvojne | recenice | Min, din, hans, hendes
K Min og din retter sig efter det, man ejer, ikke efter ejeren: moj auto, moja kuća, moje dete. Det gælder også njegov (hans) og njen (hendes).
S Find ejeren: moj, tvoj, njegov, njen, naš, vaš, njihov.
S Find kønnet på det, man ejer.
S Sæt endelsen på: hankøn intet, hunkøn -a, intetkøn -o eller -e.
H | hankøn | hunkøn | intetkøn
R min | moj | moja | moje
R din | tvoj | tvoja | tvoje
R hans | njegov | njegova | njegovo
R hendes | njen | njena | njeno
R vores | naš | naša | naše
R jeres, Deres | vaš | vaša | vaše
R deres | njihov | njihova | njihovo
L Flertal
R mine | moji, moje, moja
R dine | tvoji, tvoje, tvoja
R hans | njegovi, njegove, njegova
R hendes | njeni, njene, njena
R vores | naši, naše, naša
R jeres, Deres | vaši, vaše, vaša
R deres | njihovi, njihove, njihova
X Njegova žena je lekarka. | Hans kone er læge.
X Naši prijatelji dolaze večeras. | Vores venner kommer i aften.
M Personens navn | Af navne laver man små tillægsord: Marko, Markov auto (Markos bil) og Ana, Anin auto (Anas bil). De retter sig også efter tingen: Markova kuća, Anina kuća.
M Čiji? | «Hvis» er čiji, čija, čije: Čiji je ovo auto? Čija je ovo torba?
P Først ejeren, så kønnet på det, der ejes. Endelsen følger det, der ejes.
1 Min søster bor her. | [Moja<moj] sestra stanuje ovde. | Sestra er hunkøn: moja.
2 Hvad er dit navn? | Kako je [tvoje<tvoj] ime? | Ime er intetkøn: tvoje.
3 Hendes bror er læge. | [Njen<njen] brat je lekar. | Ejeren er en kvinde: njen. Broren er hankøn, så der er ingen endelse.
4 Hans datter er syv år. | [Njegova<njegov] ćerka ima sedam godina. | Ejeren er en mand: njegov-. Datteren er hunkøn: -a.
5 Vores hus er gammelt. | [Naša<naš] kuća je stara. | Kuća er hunkøn: naša.
6 Er det Deres taske? | Da li je ovo [Vaša<Vaš] torba? | Torba er hunkøn: Vaša. Den høflige form skrives med stort.
7 Deres børn er søde. | [Njihova<njihov] deca su slatka. | Deca bøjes her som -a: njihova deca.
8 Det er Markos bil. | To je [Markov<Marko] auto. | Af Marko laver man Markov. Auto er hankøn, så der er ingen endelse.
9 Hvor er Anas telefon? | Gde je [Anin<Ana] telefon? | Af Ana laver man Anin. Telefon er hankøn.
10 Hvis nøgler er det? | [Čiji] su ovo ključevi? | Čiji er «hvis». Ključevi er hankøn flertal: čiji. | Spørgeordet begynder med č.
11 Vores navne er danske. | [Naša<naš] imena su danska. | Imena er intetkøn flertal: naša.
12 Mine forældre er pensionister. | [Moji<moj] roditelji su u penziji. | Roditelji er hankøn flertal: moji.

@ zamenice-ak | recenice | Mig, dig, ham, hende
K De små ord for «mig», «dig» og «ham» i akkusativ er me, te, ga, je, nas, vas og ih. De kan ikke stå først, men skal på anden plads: Vidim te. Ja te vidim.
S Find ud af, hvem eller hvad der bliver gjort noget ved.
S Er det en ting, så brug ordets køn: hankøn og intetkøn ga, hunkøn je.
S Sæt det lille ord på anden plads.
H person | kort form | med tryk
R mig | me | mene
R dig | te | tebe
R ham, den, det | ga | njega
R hende, den | je | nju
R os | nas | nas
R jer, Dem | vas, Vas | vas, Vas
R dem | ih | njih
L Den, der gør noget
R jeg | ja
R du | ti
R han, den, det | on, ono
R hun, den | ona
R vi | mi
R I, De | vi, Vi
R de | oni (kun kvinder: one)
X Čekam te ovde. | Jeg venter på dig her.
X Da li ga poznaješ? | Kender du ham?
M Med tryk og efter præposition | De lange former bruges efter præpositioner og med tryk: poklon za tebe, «en gave til dig», og volim samo nju, «jeg elsker kun hende».
M Je eller ju? | Står der allerede et je (er) lige efter, siger man ju: video ju je, «han så hende».
P Hvem eller hvad gør man noget ved? Er det en ting, så find ordets køn.
1 Jeg elsker dig. | Volim [te]. | Det er dig, der bliver elsket: te.
2 Kan du høre mig? | Da li [me] čuješ? | Det er mig, man hører: me. Det står lige efter da li.
3 Hvor er Marko? Jeg kan ikke se ham. | Gde je Marko? Ne vidim [ga]. | Marko er hankøn: ga.
4 Det er en god bog. Jeg læser den. | To je dobra knjiga. Čitam [je]. | Knjiga er hunkøn: je.
5 De venter på os. | Čekaju [nas]. | Det er os, man venter på: nas.
6 Jeg kender dem godt. | Dobro [ih] poznajem. | Flere personer: ih. Dobro er første led, ih er andet.
7 Hvor er nøglen? Jeg leder efter den. | Gde je ključ? Tražim [ga]. | Ključ er hankøn: ga.
8 Jeg ringer til hende i morgen. | Zovem [je] sutra. | Zvati har akkusativ: je er «hende».
9 Jeg forstår Dem ikke. | Ne razumem [Vas|vas]. | Høflig tiltale: Vas.
10 Gaven er til dig. | Poklon je za [tebe]. | Efter en præposition bruger man den lange form.
11 Vinen er god. Smag den! | Vino je dobro. Probaj [ga]! | Vino er intetkøn: ga.
12 Æblerne? Jeg køber dem nu. | Jabuke? Sada [ih] kupujem. | Jabuke er flertal: ih, uanset køn.
13 Hun hører os ikke. | Ona [nas] ne čuje. | «Os» er nas i både den korte og den lange form. | Ordet for «os» er på tre bogstaver.
14 Jeg venter på jer. | Čekam [vas]. | «Jer» er vas. Med stort, Vas, er det høfligt «Dem». | Det ligner «os», men begynder med et andet bogstav.
15 Jeg ser kun hende. | Vidim samo [nju]. | Efter samo («kun») er der tryk på ordet, og så bruges den lange form nju. | Den lange form af «hende».

@ pokazne | recenice | Den her, den der: ovaj, taj, onaj
K Serbisk har tre ord, hvor dansk har to. Ovaj er tæt på mig, taj er tæt på dig eller noget, vi lige har talt om, og onaj er langt fra os begge.
S Hvor er tingen: hos mig, hos dig eller langt væk?
S Find kønnet på navneordet.
S Sæt endelsen på: ovaj, ova, ovo.
H | hankøn | hunkøn | intetkøn
R tæt på mig | ovaj | ova | ovo
R tæt på dig | taj | ta | to
R langt væk | onaj | ona | ono
L Flertal: de her, de der
R tæt på mig | ovi, ove, ova
R tæt på dig | ti, te, ta
R langt væk | oni, one, ona
X Ovaj čaj je topao, a onaj je hladan. | Den her te er varm, og den der er kold.
X Ta ideja je dobra. | Den idé er god.
M Ovo er også «det her» | Alene, uden navneord, bruger man intetkøn om alt: Ovo je moja sestra. To je moj brat.
M I akkusativ | Hunkøn får -u: ovu knjigu, tu ženu. Mennesker i hankøn får -og: ovog čoveka, tog čoveka.
P Hvor er tingen, og hvilket køn har den?
1 Den her bog er god. (jeg har den i hånden) | [Ova<ovaj] knjiga je dobra. | Tæt på mig og hunkøn: ova.
2 Det her hotel er dyrt. (vi står i det) | [Ovaj] hotel je skup. | Tæt på mig og hankøn: ovaj. | Det er tæt på, og hotel er hankøn.
3 Hvem er den mand derovre? | Ko je [onaj] čovek tamo? | Langt væk og hankøn: onaj. | Han er langt væk, og čovek er hankøn.
4 Den kjole klæder dig. (du har den på) | [Ta<taj] haljina ti lepo stoji. | Tæt på dig og hunkøn: ta.
5 Hvad er det her? | Šta je [ovo]? | Uden navneord bruger man intetkøn: ovo.
6 Jeg køber den her taske. | Kupujem [ovu<ovaj] torbu. | Tasken er det, man køber: akkusativ hunkøn, ovu.
7 Det hus derovre er vores. | [Ona<onaj] kuća tamo je naša. | Langt væk og hunkøn: ona. Det ligner ordet for «hun».
8 De her sko er nye. | [Ove<ovaj] cipele su nove. | Hunkøn flertal: ove.
9 Den film kender jeg. (den, du taler om) | Znam [taj] film. | Noget, vi lige har talt om: taj. Film er en ting og ændrer sig ikke i akkusativ. | Den er lige blevet nævnt, og film er hankøn.
10 De børn er søde. (dem, du taler om) | [Ta<taj] deca su slatka. | Deca bøjes som -a: ta deca.
11 De her bøger er mine. | [Ove<ovaj] knjige su moje. | Knjige er hunkøn flertal: ove.
12 De mænd dér er mine venner. (tæt på dig) | [Ti<taj] ljudi su moji prijatelji. | Ljudi er hankøn flertal: ti. Det ligner ordet for «du».

@ red-reci | recenice | Ordstilling: de små ord på anden plads
K De små ord uden tryk (sam, si, je, se, me, te, ga, mi, ti) kan ikke stå først. De står efter det første led i sætningen, og er der flere, har de en fast rækkefølge.
S Find det første led: et ord eller en gruppe, der hører sammen.
S Sæt alle de små ord lige efter.
S Rækkefølgen er: li, så sam/si/smo, så mi/ti/mu, så me/te/ga, så se, og je til sidst.
X Danas sam umoran. | I dag er jeg træt. (mand)
X Moj brat se zove Ivan. | Min bror hedder Ivan.
M Ja kan udelades | Ja sam umoran og umoran sam er begge rigtige. Uden ja rykker et andet ord frem.
M Efter da, kad og jer | Efter da, kad, jer og ako kommer de små ord med det samme: mislim da je dobro. Men i og a (og) tæller ikke som første led: a ja sam umoran.
P Det lille ord kan ikke stå først. Hvad er det første led?
1 I dag er jeg hjemme. | Danas [sam] kod kuće. | Danas er første led, og sam kommer lige efter.
2 Han hedder Ivan. | On [se] zove Ivan. | On er første led, se er andet, og verbet kommer derefter.
3 Jeg ved, at hun er her. | Znam da [je] ona ovde. | Lige efter da kommer det lille verbum.
4 Hedder du Ana? | Da li [se] zoveš Ana? | Da li er første led, og se kommer lige efter.
5 Jeg kender dig. | Ja [te] znam. | Ja er første led, og te er andet.
6 Hvornår er du fri? (til en mand) | Kada [si] slobodan? | Spørgeordet er første led, si er andet.
7 Vi er trætte i dag. | Mi [smo] danas umorni. | Mi er første led, smo er andet.
8 Min kone er læge. | Moja žena [je] lekarka. | «Min kone» hører sammen og er ét led. Je kommer efter.
9 Hvor mødes vi? | Gde [se] nalazimo? | Gde er første led, se er andet.
10 Jeg tror, at de er derhjemme. | Mislim da [su] kod kuće. | Efter da kommer su med det samme. «De» ligger i verbet.

@ veznici | recenice | Og, men, eller, fordi
K Serbisk har to ord for «og». I lægger sammen: Ana i Marko. A stiller to ting over for hinanden: Ana radi, a Marko spava. «Men» er ali.
S Læg sammen: i.
S Sammenlign eller skift person: a.
S Det andet overrasker eller er imod: ali.
H ord | betydning
R ili | eller
R jer, zato što | fordi
R pa | og så, derfor
R zato | derfor
R nego | men derimod (efter «ikke»)
X Nije skupo, nego jeftino. | Det er ikke dyrt, men billigt.
X Kasno je, pa idemo kući. | Det er sent, så vi går hjem.
M Hvorfor? Fordi! | Zašto? Zato što … eller Jer … Begynder du svaret med «fordi», så brug zato što. Midt i sætningen kan du bruge begge.
P Lægger ordet sammen, sammenligner det, eller giver det en grund?
1 Jeg køber brød og mælk. | Kupujem hleb [i] mleko. | To ting lægges sammen: i.
2 Jeg arbejder, og du sover! | Ja radim, [a] ti spavaš! | To personer stilles over for hinanden: a.
3 Byen er lille, men smuk. | Grad je mali, [ali] lep. | Det andet overrasker efter det første: ali.
4 Te eller kaffe? | Čaj [ili] kafa? | Ili er «eller».
5 Jeg kommer ikke, fordi jeg er syg. (kvinde) | Ne dolazim [jer|zato što] sam bolesna. | Jer og zato što giver begge en grund.
6 Han er ikke læge, men lærer. | On nije lekar, [nego|već] nastavnik. | Efter «ikke» og med en rettelse: nego. Već kan bruges på samme måde.
7 Det regner, så vi bliver hjemme. | Pada kiša, [pa|zato] ostajemo kod kuće. | Pa viser, hvad der følger af det: «og så».
8 Jeg ved, at du har travlt. | Znam [da] imaš posla. | «At» efter vide og tro er da.
9 Jeg er sulten. Derfor laver jeg mad. (kvinde) | Gladna sam. [Zato] kuvam. | Zato er «derfor».
10 Når jeg har tid, læser jeg. | [Kad|Kada] imam vremena, čitam. | Kad eller kada er «når».

@ kuca-i-stan | reci | Hus og lejlighed
K Kuća er et hus, stan er en lejlighed, og soba er et værelse. «Hjemme» er kod kuće, også når man bor i lejlighed.
S Lær ordet sammen med kønnet: ovaj stan, ova soba.
S «I rummet» er u + lokativ: u kuhinji, u stanu.
X Živim u malom stanu. | Jeg bor i en lille lejlighed.
X Lift ne radi. | Elevatoren virker ikke.
M Sprat | Prizemlje er stueetagen, og prvi sprat er første sal. Na trećem spratu er «på tredje sal».
= stan | lejlighed | Min lejlighed er lille. | Moj [stan] je mali.
= sprat | etage, sal | Vi bor på anden sal. | Stanujemo na drugom [spratu]. | Lokativ efter na: -u.
= kupatilo | badeværelse | Badeværelset er optaget. | [Kupatilo] je zauzeto.
= dnevna soba | stue | Stuen er stor og lys. | [Dnevna soba] je velika i svetla. | Ordret «dagsværelse».
= spavaća soba | soveværelse | Katten sover i soveværelset. | Mačka spava u [spavaćoj sobi]. | Lokativ efter u: tillægsordet får -oj og soba -i.
= nameštaj | møbler | Møblerne er gamle. | [Nameštaj] je star. | Nameštaj er ental på serbisk, derfor je star.
= ogledalo | spejl | Spejlet er på væggen. | [Ogledalo] je na zidu.
= lampa | lampe | Jeg køber en ny lampe. | Kupujem novu [lampu]. | Det, man køber, står i akkusativ.
= frižider | køleskab | Køleskabet er tomt. | [Frižider] je prazan.
= šporet | komfur | Suppen står på komfuret. | Supa je na [šporetu]. | Lokativ efter na: -u.
= balkon | altan | Vi drikker kaffe på altanen. | Pijemo kafu na [balkonu|terasi]. | Lokativ efter na: -u. Mange siger også terasa.
= lift | elevator | Hvor er elevatoren? | Gde je [lift]?
= stepenice | trappe | Trappen er til højre. | [Stepenice] su desno. | Trappen er flertal på serbisk, ordret «trin», derfor su.
= komšiluk | nabolag | Det er et roligt nabolag. | Ovo je miran [komšiluk|kraj].
= kuhinja | køkken | Køkkenet er lille. | [Kuhinja] je mala.
= krevet | seng | Sengen er blød. | [Krevet] je mekan.
= ormar | skab | Tøjet er i skabet. | Odeća je u [ormaru]. | Efter u om et sted får hankøn -u.
= pod | gulv | Gulvet er koldt. | [Pod] je hladan.
= zid | væg | Væggen er hvid. | [Zid] je beo.
= ključ | nøgle | Hvor er min nøgle? | Gde je moj [ključ]?
= terasa | terrasse | Terrassen er stor. | [Terasa] je velika.
= dvorište | gård, have | Børnene er i gården. | Deca su u [dvorištu]. | Efter u om et sted får intetkøn -u.

@ licni-podaci | reci | Navn, adresse og alder
K På et kontor eller et hotel bliver du spurgt om ime (fornavn), prezime (efternavn), adresa og broj telefona. Alder siger man med imati: imam trideset godina.
S Lær svarene som hele sætninger.
S Alder: imam + tal + godina. Efter 1 godinu, efter 2, 3 og 4 godine, ellers godina.
S Høfligt spørger man med Vi: Kako se zovete? Koliko imate godina?
H spørgsmål | dansk
R Kako se zovete? | Hvad hedder De?
R Odakle ste? | Hvor kommer De fra?
R Gde stanujete? | Hvor bor De?
R Koliko imate godina? | Hvor gammel er De?
R Koji je Vaš broj telefona? | Hvad er Deres telefonnummer?
X Imam trideset dve godine. | Jeg er 32 år.
X Zovem se Ana Petrović. | Jeg hedder Ana Petrović.
= ime | fornavn, navn | Hvad er Deres navn? (ordret «hvordan er») | Kako je Vaše [ime]? | Ime er intetkøn: Vaše.
= prezime | efternavn | Mit efternavn er langt. | Moje [prezime] je dugačko.
= adresa | adresse | Hvad er din adresse? | Koja je tvoja [adresa]?
= broj | nummer, tal | Jeg bor i nummer fem. | Stanujem na [broju] pet. | Na + lokativ: -u.
= godina | år | Min søn er fire år. | Moj sin ima četiri [godine]. | Efter 2, 3 og 4: godine.
= rođen | født | Hun er født i Odense. | Ona je [rođena] u Odenseu. | En kvinde er rođena og en mand rođen.
= državljanstvo | statsborgerskab | Jeg har dansk statsborgerskab. | Imam dansko [državljanstvo].
= oženjen | gift (om en mand) | Min bror er gift. | Moj brat je [oženjen]. | En gift kvinde er udata.
= udata | gift (om en kvinde) | Min søster er gift. | Moja sestra je [udata].
= potpis | underskrift | Her mangler underskriften. | Ovde nedostaje [potpis].
= imejl | e-mail | Hvad er Deres e-mail? | Koji je Vaš [imejl|mejl]?
= pasoš | pas | Her er mit pas. | Evo [mog pasoša|pasoša]. | Evo har genitiv: -a.

@ kolicine | reci | Et kilo, en flaske, et stykke
K På markedet siger du mængden og derefter varen i genitiv: kilogram paradajza, flaša vode. Genitiv er -a i hankøn og intetkøn og -e i hunkøn.
S Sig mængden i akkusativ: jednu flašu, pola kile.
S Varen i genitiv ental: vode, hleba, mleka.
S Kan varen tælles, så brug genitiv flertal: kilogram jabuka.
H mængde | vare | dansk
R čaša | vode | et glas vand
R parče | hleba | et stykke brød
R litar | mleka | en liter mælk
R kilogram | jabuka | et kilo æbler
R šolja | čaja | en kop te
X Flašu vina, molim. | En flaske vin, tak.
X Koliko košta kilogram sira? | Hvad koster et kilo ost?
M Kilo og deka | I daglig tale siger man kilo eller kila: pola kile, «et halvt kilo». Deset deka er hundrede gram, og det hører man tit ved pålægsdisken.
= kilogram | kilo | Et kilo tomater, tak. | [Kilogram|Kilo|Kilu] paradajza, molim.
= litar | liter | En liter mælk, tak. | [Litar] mleka, molim.
= flaša | flaske | En flaske vand, tak. | [Flašu] vode, molim. | Det, man beder om, står i akkusativ: -u.
= parče | stykke | Et stykke kage, tak. | [Parče|Komad] kolača, molim.
= šolja | kop | Jeg vil gerne have en kop te. | Želim [šolju] čaja. | Akkusativ: -u.
= čaša | glas | Et glas vand, tak. | [Čašu] vode, molim. | Akkusativ: -u.
= kesa | pose | Jeg har ikke brug for en pose. | Ne treba mi [kesa].
= kutija | æske, pakke | En æske småkager, tak. | [Kutiju] keksa, molim. | Akkusativ: -u.
= pola | halv | Et halvt kilo æbler, tak. | [Pola] kile jabuka, molim. | Pola har genitiv: kile.
= gram | gram | To hundrede gram ost, tak. | Dvesta [grama] sira, molim. | Efter tal: genitiv flertal, grama.
= dosta | nok | Det er nok, tak. | [Dosta] je, hvala.
= još | mere, endnu | Lidt mere, tak. | [Još] malo, molim.

@ slobodno-vreme | reci | Fritid
K «Jeg kan godt lide at» er volim da + verbum i samme person: volim da čitam. Man kan også bruge et navneord: volim muziku.
S Volim da + «jeg»-form, voliš da + «du»-form.
S Spille en sport: igrati: igram fudbal.
S Spille et instrument: svirati: sviram gitaru.
H dansk | serbisk
R spille fodbold | igrati fudbal
R spille guitar | svirati gitaru
R dyrke sport | baviti se sportom
R gå i biografen | ići u bioskop
R se en serie | gledati seriju
X Šta radiš u slobodno vreme? | Hvad laver du i din fritid?
X Volim da plivam. | Jeg kan godt lide at svømme.
M Igrati eller svirati? | På dansk spiller man både fodbold og guitar. På serbisk er det igrati om sport og spil og svirati om instrumenter. Igrati er også «danse».
= fudbal | fodbold | Børnene spiller fodbold. | Deca igraju [fudbal].
= svirati | spille (et instrument) | Min bror spiller guitar. | Moj brat [svira] gitaru.
= muzika | musik | Hvilken musik kan du lide? | Kakvu [muziku] voliš? | Akkusativ: -u.
= film | film | Filmen er lang. | [Film] je dug.
= pozorište | teater | Vi går i teatret i aften. | Večeras idemo u [pozorište]. | På vej hen til: akkusativ, og intetkøn ændrer sig ikke.
= bioskop | biograf | Vi er i biografen. | Mi smo u [bioskopu]. | Et sted: -u.
= serija | serie | Jeg ser en ny serie. | Gledam novu [seriju]. | Akkusativ: -u.
= šetnja | gåtur | Skal vi gå en tur? (ordret «i en gåtur») | Idemo u [šetnju]? | På vej til: akkusativ, -u.
= plivanje | svømning | Svømning er sundt. | [Plivanje] je zdravo.
= slikati | male; fotografere | Hun maler smukt. | Ona lepo [slika]. | Slikati er både «male» og «tage et billede».
= igra | spil, leg | Det er en god leg. | To je dobra [igra].
= utakmica | kamp | Kampen begynder klokken otte. | [Utakmica] počinje u osam.
= hobi | hobby | Har du en hobby? | Da li imaš neki [hobi]?

@ posao-i-skola | reci | Arbejde og skole
K «Jeg er læge» er ja sam lekar, uden «en». Mange job har en form til mænd og en til kvinder: lekar og lekarka, student og studentkinja.
S Vælg formen efter personens køn.
S Brug radim kao + grundform: radim kao konobar, «jeg arbejder som tjener».
S «På arbejde» er na poslu, «i skole» er u školi.
X Radim kao konobar. | Jeg arbejder som tjener.
X Ona je profesorka srpskog. | Hun er serbisklærer.
M Đak, učenik, student | Đak og učenik går i skole, student læser på universitetet.
= nastavnik | lærer (mand) | Læreren er streng. | [Nastavnik] je strog. | En kvindelig lærer er nastavnica. I de første klasser siger man učitelj og učiteljica.
= učenik | elev | Eleverne skriver. | [Učenici|Đaci] pišu. | Flertal: k bliver til c foran -i.
= čas | time, lektion | Timen begynder klokken ni. | [Čas] počinje u devet. | Čas er en undervisningstime, og sat er en time på uret.
= ispit | eksamen | I morgen har jeg eksamen. | Sutra imam [ispit].
= zadatak | opgave | Opgaven er svær. | [Zadatak] je težak.
= domaći | lektier | Har du lektier for? | Imaš li [domaći]? | Domaći er kort for domaći zadatak, «hjemmeopgave».
= kancelarija | kontor | Kontoret er på femte sal. | [Kancelarija] je na petom spratu.
= firma | firma | Jeg arbejder i et dansk firma. | Radim u danskoj [firmi]. | Lokativ efter u: -i.
= šef | chef | Min chef er venlig. | Moj [šef] je ljubazan. | En kvindelig chef er šefica.
= kolega | kollega | Min kollega er syg. | Moj [kolega] je bolestan. | Det ender på -a, men er hankøn om en mand. En kvinde er koleginica.
= sastanak | møde | Mødet er klokken ti. | [Sastanak] je u deset.
= plata | løn | Lønnen er god. | [Plata] je dobra.
= odmor | ferie, pause | Vi er på ferie. | Mi smo na [odmoru]. | Lokativ efter na: -u.
= godišnji | ferie fra arbejdet | I juli har jeg ferie. | U julu imam [godišnji|godišnji odmor]. | Kort for godišnji odmor, «årlig ferie».
= lekar | læge | Hendes mand er læge. | Njen muž je [lekar|doktor]. | En kvinde er lekarka.
= konobar | tjener | Min bror er tjener. | Moj brat je [konobar]. | En kvinde er konobarica.
= vozač | chauffør | Chaufføren er træt. | [Vozač] je umoran.
= prodavačica | ekspedient (kvinde) | Ekspedienten er venlig. | [Prodavačica] je ljubazna. | En mand er prodavac.
= policajac | politimand | Hendes far er politimand. | Njen otac je [policajac].
= računar | computer | Min computer er gammel. | Moj [računar|kompjuter] je star. | Kompjuter siger man også.

@ sat-i-vreme | reci | Hvad er klokken?
K Koliko je sati? er «hvad er klokken?». «Klokken fem» er u pet, «halv seks» er pola šest, ligesom på dansk, og «kvart over» er petnaest.
S Hele timer: u + tallet: u osam.
S Halv: pola + den næste time, ligesom på dansk: pola osam er 7.30.
S Over: timen + i + minutterne: osam i deset. I: minutter + do + timen: deset do osam.
H klokken | serbisk
R 7.00 | sedam sati
R 7.10 | sedam i deset
R 7.15 | sedam i petnaest
R 7.30 | pola osam
R 7.50 | deset do osam
L Dagens dele
R om morgenen | ujutru
R om formiddagen | pre podne
R om eftermiddagen | po podne
R om aftenen | uveče
R om natten | noću
X Vidimo se u pola osam. | Vi ses klokken halv otte.
X Radim od devet do pet. | Jeg arbejder fra ni til fem.
M Dele af dagen | Ujutru (om morgenen), pre podne (om formiddagen), po podne (om eftermiddagen), uveče (om aftenen), noću (om natten).
P «Klokken» er u. Halv siges som på dansk, med den næste time.
M Flere måder at sige halv på | Pola osam er 7.30. Du kan også høre sedam i trideset, og nogle siger sedam i po. Alle tre betyder det samme.
1 Klokken er halv fem. | Sada je [pola] pet. | Pola er «halv», og som på dansk nævner man den næste time. | Ordet begynder med p og betyder «halvdelen».
2 Jeg står op klokken seks. | Ustajem [u] šest. | «Klokken» om et tidspunkt er u. | Ét bogstav.
3 Klokken er ti minutter i tre. | Sada je deset [do] tri. | Do er «til»: ti til tre. | Ordret «ti til tre».
4 Klokken er ti minutter over tre. | Sada je tri [i] deset. | Serbisk siger «tre og ti». | Ordret «tre og ti».
5 Klokken er kvart over ni. | Sada je devet i [petnaest]. | Et kvarter er femten minutter: i petnaest. | Hvor mange minutter er et kvarter?
6 Vi spiser frokost om eftermiddagen. | Ručamo po [podne]. | Podne er «middag», og po podne er «efter middag». | Ordet betyder «middag», klokken tolv.
7 Om aftenen læser jeg. | [Uveče|Naveče] čitam. | Uveče er «om aftenen». | Det er lavet af veče.
8 Toget kører om natten. | Voz ide [noću]. | Noću er «om natten», af noć. | Det er lavet af noć.
9 Jeg arbejder fra otte til fire. | Radim [od] osam do četiri. | Fra … til er od … do. | To bogstaver. Det modsatte er do.
10 Hvad er klokken? | [Koliko] je sati? | Serbisk spørger «hvor mange timer er det?». | Spørgeordet for «hvor mange».
11 Filmen varer to timer. | Film traje dva [sata<sat]. | Efter 2, 3 og 4 får sat endelsen -a.
12 Bussen kommer om fem minutter. | Autobus dolazi [za] pet minuta. | «Om» et stykke tid er za + akkusativ. | Det er samme ord som i «en gave til dig».

@ dan-i-rutina | reci | En almindelig dag
K Når du fortæller om din dag, bruger du nutid og små tidsord: prvo (først), onda (så), posle (bagefter), uvek (altid), često (tit), ponekad (nogle gange), nikad (aldrig).
S Begynd med tidspunktet: Ujutru ustajem u sedam.
S Bind handlingerne sammen med prvo, onda og posle.
S Nikad kræver ne foran verbet: nikad ne kasnim.
L Hvor tit?
R altid | uvek
R som regel | obično
R tit | često
R nogle gange | ponekad
R sjældent | retko
R aldrig | nikad
X Nikad ne pijem kafu uveče. | Jeg drikker aldrig kaffe om aftenen.
X Prvo se tuširam, a onda doručkujem. | Først går jeg i bad, og så spiser jeg morgenmad.
M Dobbelt nægtelse | På serbisk siger man «jeg gør aldrig ikke»: nikad ne …, nikada nisam … Det er helt normalt.
= doručkovati | spise morgenmad | Jeg spiser morgenmad klokken otte. | [Doručkujem] u osam. | -ovati bliver til -ujem.
= ručati | spise frokost | Vi spiser frokost på arbejdet. | [Ručamo] na poslu. | (Mi) ručamo.
= večerati | spise aftensmad | De spiser aftensmad sent. | Oni [večeraju] kasno. | Oni er «de»: -ju.
= tuširati se | gå i bad | Jeg går i bad om morgenen. | Ujutru se [tuširam]. | (Ja) tuširam. Se står på anden plads.
= ustajati | stå op | Hvornår står du op? | Kad [ustaješ]? | Du: -š.
= kasniti | komme for sent | Bussen er forsinket. | Autobus [kasni]. | Bussen er ental: -i. Kasniti er både «at komme for sent» og «at være forsinket».
= odmarati se | hvile sig, slappe af | Om søndagen slapper vi af. | Nedeljom se [odmaramo]. | (Mi) odmaramo. Nedeljom er «om søndagen».
= vežbati | øve sig, træne | Jeg øver mig hver dag. | [Vežbam] svaki dan. | (Ja) vežbam.
= čistiti | gøre rent | Om lørdagen gør jeg rent i lejligheden. | Subotom [čistim] stan. | (Ja) čistim.
= uvek | altid | Han kommer altid for sent. | On [uvek] kasni.
= često | tit | Vi går tit i biografen. | [Često] idemo u bioskop.
= ponekad | nogle gange | Nogle gange laver jeg mad. | [Ponekad|Nekad] kuvam.
= nikad | aldrig | Jeg ryger aldrig. | [Nikad|Nikada] ne pušim. | Husk ne foran verbet.
= svaki dan | hver dag | Jeg øver mig hver dag. | Vežbam [svaki dan|svakog dana]. | Svakog dana betyder det samme.
= retko | sjældent | Jeg drikker sjældent te. | [Retko] pijem čaj.
= prvo | først | Først drikker jeg kaffe. | [Prvo] pijem kafu.
= posle | bagefter | Bagefter går jeg på arbejde. | [Posle|Onda|Zatim] idem na posao. | Onda er «så, derefter».
= juče | i går | I går var det søndag. | [Juče] je bila nedelja.

@ odeca | reci | Tøj
K «At have på» er nositi. Det, man har på, står i akkusativ: nosim crvenu haljinu. «Det klæder dig» er to ti lepo stoji.
S Find ordets køn, og giv farven samme endelse.
S Husk akkusativ: hunkøn på -a får -u.
S Bukser, briller og nogle sko er flertal.
X Nosim plavu košulju. | Jeg har en blå skjorte på.
X Ove pantalone su prevelike. | De her bukser er for store.
M Størrelse | «Hvilken størrelse bruger De?» er koji broj nosite? «Den er for lille til mig» er malo mi je eller mala mi je, alt efter ordets køn.
= jakna | jakke | Jeg leder efter min jakke. | Tražim svoju [jaknu]. | Akkusativ: -u.
= košulja | skjorte | Skjorten er hvid. | [Košulja] je bela.
= haljina | kjole | Hun har en rød kjole på. | Ona nosi crvenu [haljinu]. | Akkusativ: -u.
= pantalone | bukser | Mine bukser er sorte. | Moje [pantalone] su crne. | Altid flertal i hunkøn, derfor moje og su.
= cipele | sko | Skoene er nye. | [Cipele] su nove. | Én sko er cipela.
= čarape | strømper, sokker | Hvor er mine strømper? | Gde su moje [čarape]?
= kaput | frakke | Det er koldt, tag frakke på. | Hladno je, obuci [kaput]. | Kaput er en ting i hankøn og ændrer sig ikke i akkusativ.
= kapa | hue | Huen er varm. | [Kapa] je topla.
= džemper | sweater | Sweateren er grøn. | [Džemper] je zelen.
= suknja | nederdel | Nederdelen er kort. | [Suknja] je kratka.
= naočare | briller | Jeg kan ikke finde mine briller. | Ne vidim svoje [naočare]. | Altid flertal.
= rukavice | handsker | Jeg har ikke nogen handsker. | Nemam [rukavice].
= veličina | størrelse | Hvilken størrelse er det? | Koja je to [veličina]? | I butikken siger man tit bare broj, «nummer».

@ prevoz | reci | Transport
K «At køre med» noget er ići + instrumentalis uden præposition: idem autobusom, «jeg tager bussen». Det er nok at kunne nogle få: autobusom, vozom, autom, peške (til fods).
S Bevægelsen hen til stedet er u eller na + akkusativ.
S Transportmidlet får -om, når det er hankøn: vozom, autobusom.
S Til fods er ét ord: peške.
X Idem na posao autobusom. | Jeg tager bussen på arbejde.
X Ona ide peške. | Hun går til fods.
M På bussen og i bilen | Man sidder u autobusu, u vozu og u avionu, altså «i» dem alle sammen.
= voz | tog | Toget er forsinket. | [Voz] kasni.
= autobuska stanica | busstation | Hvor er busstationen? | Gde je [autobuska stanica]?
= železnička stanica | banegård | Taxaen kører til banegården. | Taksi ide do [železničke stanice]. | Do + genitiv: -e i begge ord.
= karta | billet | Jeg køber billet til Niš. | Kupujem [kartu] za Niš. | Akkusativ: -u.
= povratna karta | returbillet | En returbillet, tak. | Jednu [povratnu kartu], molim. | Akkusativ: -u i begge ord. Uden ordet «returbillet» kan man sige povratnu.
= aerodrom | lufthavn | Vi skal til lufthavnen. | Idemo na [aerodrom]. | Aerodrom tager na og er en ting i hankøn.
= avion | fly | Flyet er stort. | [Avion] je veliki.
= bicikl | cykel | Jeg har en ny cykel. | Imam nov [bicikl]. | En ting i hankøn ændrer sig ikke i akkusativ.
= raskrsnica | vejkryds | Ved krydset til venstre. | Na [raskrsnici] levo. | Lokativ: -i.
= semafor | trafiklys | Trafiklyset er rødt. | Crveno je na [semaforu]. | Lokativ: -u. Ordret «det er rødt på trafiklyset».
= peške | til fods | Vi går til fods. | Idemo [peške|pešice].
= vozač | chauffør | Chaufføren er venlig. | [Vozač] je ljubazan.
= gužva | trængsel, trafikprop | Der er altid trængsel i byen. | U gradu je uvek [gužva].
= polazak | afgang | Afgangen er klokken ni. | [Polazak] je u devet. | Ankomst er dolazak.
= auto | bil | Min bil er rød. | Moj [auto] je crven. | Auto ender på -o, men er hankøn.
= taksi | taxa | Taxaen er her. | [Taksi] je ovde.
= tramvaj | sporvogn | Sporvognen kører ikke i dag. | [Tramvaj] ne ide danas.
= autobus | bus | Bussen er fuld. | [Autobus] je pun.
= most | bro | Broen er gammel. | [Most] je star.

@ put-i-pravac | reci | Find vej
K Når nogen forklarer vejen, hører du idite («gå»), skrenite («drej») og tre retninger: levo, desno og pravo. Derefter kommer tit et sted: iza crkve, «bag kirken».
S Idite pravo: gå ligeud.
S Skrenite levo eller desno: drej til venstre eller højre.
S Hvor er det? Pored (ved siden af), ispred (foran), iza (bag ved) og blizu (tæt på) har genitiv: pored banke.
H serbisk | dansk
R pored banke | ved siden af banken
R ispred crkve | foran kirken
R iza škole | bag skolen
R blizu parka | tæt på parken
R preko puta pošte | over for posthuset
R između banke i pošte | mellem banken og posthuset
R na uglu | på hjørnet
R kod semafora | ved trafiklyset
X Skrenite levo kod semafora. | Drej til venstre ved trafiklyset.
X Hotel je preko puta stanice. | Hotellet ligger over for stationen.
M Langt eller tæt på? | Spørg: Da li je daleko? Svaret er tit pet minuta peške, «fem minutter til fods».
= levo | til venstre | Drej til venstre! | Skrenite [levo]!
= desno | til højre | Apoteket er til højre. | Apoteka je [desno].
= pravo | ligeud | Gå ligeud til broen. | Idite [pravo] do mosta.
= ugao | hjørne | Banken er på hjørnet. | Banka je na [uglu]. | Ugao bliver til uglu efter na.
= iza | bag ved | Parken er bag kirken. | Park je [iza] crkve. | Iza har genitiv: crkve.
= ispred | foran | Bussen holder foran hotellet. | Autobus je [ispred] hotela. | Ispred har genitiv: hotela.
= pored | ved siden af | Caféen er ved siden af banken. | Kafić je [pored|kraj] banke. | Pored har genitiv: banke.
= između | mellem | Hotellet ligger mellem parken og floden. | Hotel je [između] parka i reke. | Mellem to ting: begge i genitiv.
= blizu | tæt på | Skolen er tæt på. | Škola je [blizu].
= daleko | langt væk | Lufthavnen er langt væk. | Aerodrom je [daleko].
= preko puta | over for | Bageriet er over for stationen. | Pekara je [preko puta] stanice. | Preko puta har genitiv: stanice.
= skrenuti | dreje | Drej til højre! (høfligt) | [Skrenite] desno!
= ulaz | indgang | Hvor er indgangen? | Gde je [ulaz]?
= izlaz | udgang | Udgangen er dér. | [Izlaz] je tamo.
`)
