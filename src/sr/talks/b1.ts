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
T #4 I niko vas nije čuo? | Og der var ingen, der hørte jer?
C Sig, at I råbte, men at alle så fodbold.
R Vikali smo, ali svi su [gledali] utakmicu! | Vi råbte, men alle så kampen!
A Zvali smo, ali niko nije čuo. ; Svi su gledali fudbal!
B To handlinger, der stod på: begge verber i uafsluttet datid flertal.
E Gledali er uafsluttet: de var i gang med at se.
T #5 Naravno, finale! A zašto niste zvali telefonom? | Selvfølgelig, finalen! Og hvorfor ringede I ikke?
C Sig, at der ikke er signal i elevatoren.
R U liftu nema [signala]. | Der er ikke signal i elevatoren.
A Nije bilo signala. ; Nismo imali signal.
B «Der er ikke» er nema med genitiv. Stedet står først.
E Signal bliver til signala efter nema.
T #6 Ko je još bio unutra? | Hvem var der ellers derinde?
C Sig Vasa fra tredje og hans kat.
R Komšija Vasa i njegova [mačka]. | Naboen Vasa og hans kat.
A Vasa i mačka! ; Komšija sa mačkom.
B «Hans» retter sig efter dyret: hunkøn.
E Mačka er subjekt her, så den står i grundform.
T #7 Jadna mačka! Da li se plašila? | Stakkels kat! Var den bange?
C Sig nej, den var den eneste, der var rolig.
R Ne, jedina je bila [mirna]! | Nej, den var den eneste, der var rolig!
A Nije, spavala je! ; Ne, bila je mirnija od nas.
B «Den eneste» er jedina. Datid i hunkøn: je bila.
E Mirna følger mačka.
T I šta ste radili sve to vreme? | Og hvad lavede I al den tid?
C Sig, at mens I ventede, fortalte naboen vittigheder.
R Dok smo čekali, komšija je [pričao] viceve. | Mens vi ventede, fortalte naboen vittigheder.
A Komšija je pričao viceve. ; Dok smo čekali, komšija nam je pričao viceve. ; Komšija nam je pričao viceve.
B «Mens» er dok. To ting på samme tid: begge verber er uafsluttede.
E Pričao er uafsluttet, for det foregik, mens I ventede.
T #8 Vasa i njegovi vicevi! Ispričaj mi jedan. | Vasa og hans vittigheder! Fortæl mig en.
C Sig, at du har glemt dem, men at alle grinede.
R Ne sećam se, ali svi smo se [smejali]. | Jeg kan ikke huske dem, men vi grinede alle sammen.
A Zaboravljam ih! ; Bolje neka ih priča Vasa.
B «Jeg husker ikke» er ne sećam se. Så datid om «vi alle» med se.
E Smejati se er «at grine».
T #9 A da li je nekom bilo loše? | Var der nogen, der fik det dårligt?
C Sig nej, for Vasa havde jordbær i posen.
R Ne, Vasa je u kesi imao [jagode]. | Nej, Vasa havde jordbær i posen.
A Ne, jeli smo Vasine jagode!
B Datid om en mand: je imao. Det, han havde, i akkusativ flertal.
E Jagode er «jordbær» i flertal.
T #10 Znači, vi ste već večerali! | Så I har allerede spist aftensmad!
C Sig, at tre jordbær ikke er aftensmad!
R Tri jagode nisu [večera]! | Tre jordbær er ikke aftensmad!
A Gladni smo kao vukovi! ; Nismo, gladni smo!
B «Er ikke» i flertal: nisu. Så ordet i grundform.
E Efter tri står jagode, og verbet er flertal.
T Ha-ha! A ko vas je izvukao? | Ha-ha! Og hvem fik jer ud?
C Sig, at mesteren til sidst kom og åbnede døren.
R Na kraju je došao majstor i [otvorio] vrata. | Til sidst kom mesteren og åbnede døren.
A Majstor je došao i otvorio vrata. ; Na kraju je majstor otvorio vrata. ; Došao je majstor i otvorio vrata.
B «Til sidst» er na kraju. To handlinger i en kæde: begge verber er afsluttede.
E Otvorio er afsluttet: det næste, der sker i historien.
T #11 Koji majstor, Zoran? | Hvilken mester, Zoran?
C Sig ja, og at han lovede at reparere elevatoren.
R Da, i [obećao] je da će popraviti lift. | Ja, og han lovede at reparere elevatoren.
A Jeste, Zoran. Sutra popravlja lift.
B Løftet står efter da med fremtid: da će popraviti.
E Obećao er afsluttet datid: han gav sit løfte.
T #12 To obećava već deset godina! | Det har han lovet i ti år!
C Sig, at I går ned ad trappen fra nu af.
R Od sada idemo [stepenicama]. | Fra nu af tager vi trappen.
A Od danas samo peške! ; Nikad više liftom!
B «Fra nu af» er od sada. Vejen, man tager, står i instrumentalis.
E Stepenice er altid flertal: stepenicama.
T #13 Pametno! A šta je s vinom koje ste kupili? | Klogt! Og hvad med vinen, I købte?
C Sig, at I drak den i elevatoren!
R [Popili] smo ga u liftu! | Vi drak den i elevatoren!
A Vasa ga je otvorio! ; Nema ga više!
B Afsluttet datid om «vi». «Den» er ga, for vin er intetkøn.
E Popiti er «drikke op», piti er «drikke».
T #14 Ha! Sad razumem zašto su vicevi bili dobri! | Ha! Nu forstår jeg, hvorfor vittighederne var gode!
C Undskyld igen, og spørg, om hun er vred.
R Izvini još jednom. Da li se [ljutiš]? | Undskyld en gang til. Er du vred?
A Da li si ljuta? ; Nisi valjda ljuta?
B «Endnu en gang» er još jednom. Så spørgsmålet med se.
E Ljutiti se er «at være vred».
T #15 Kako da se ljutim? To je najbolji izgovor ove godine! | Hvordan kan jeg være vred? Det er årets bedste undskyldning!
C Sig, at det er sandt, og at Vasa kan bekræfte det.
R Ali istina je! Vasa može da [potvrdi]! | Men det er sandt! Vasa kan bekræfte det!
A Pitaj Vasu! ; Nije izgovor, istina je!
B «Kan» + da + verbet om «han».
E Potvrditi er «at bekræfte».
Z Dobro je. Sedite, podgrejaću supu! | Godt så. Sæt jer, jeg varmer suppen!
! Zaglaviti se bruges også om en dør eller en skuffe, der sidder fast.

# b1-macka-krov | Mačka na krovu | Katten på taget | Vasa | macka | Vasa så brandbilen på gaden og vil høre, hvad der skete.
T Šta se desilo? Video sam vatrogasce! | Hvad skete der? Jeg så brandvæsenet!
C Sig, at katten klatrede op på taget.
R Mačka se [popela] na krov. | Katten klatrede op på taget.
A Mačka se popela na krov zgrade. ; Naša mačka se popela na krov. ; Moja mačka se popela na krov.
B «Klatre op» er popeti se. Katten er hunkøn. Efter na står retningen i akkusativ.
E Popela er hunkøn af popeti se. Je falder væk efter se.
T Na krov? Pa kako je izašla? | Op på taget? Hvordan kom den da ud?
C Sig, at nogen havde glemt at lukke vinduet.
R Neko je [zaboravio] da zatvori prozor. | Nogen glemte at lukke vinduet.
A Neko nije zatvorio prozor. ; Neko je ostavio otvoren prozor. ; Prozor je bio otvoren.
B «Nogen» er neko og får verbet i hankøn. Derefter da + det afsluttede «lukke».
E Neko (nogen) bøjes altid som hankøn: zaboravio.
T #4 Neko? A ko? | Nogen? Hvem?
C Sig, at I alle siger, det ikke var jer!
R Svi kažu da [nisu] oni! | Alle siger, at det ikke var dem!
A Niko ne priznaje! ; To niko ne zna.
B Indirekte tale: det, der bliver sagt, står i nutid efter da.
E Nisu er «er ikke» om flere.
T #5 Ha! Kod nas je isto tako. A kad ste je primetili? | Ha! Sådan er det også hos os. Hvornår opdagede I den?
C Sig, da I hørte den miave.
R Kad smo čuli kako [mjauče]. | Da vi hørte, hvordan den miavede.
A Kad je počela da mjauče.
B «Da» om én gang er kad. Efter čuti kako står nutid.
E Mjauče er «miaver», af mjaukati.
T A zašto nije sama sišla? | Og hvorfor kom den ikke selv ned?
C Sig, at den var bange, fordi det var højt.
R Bojala se jer je bilo [visoko]. | Den var bange, fordi det var højt.
A Plašila se jer je bilo visoko. ; Bilo je visoko i bojala se. ; Bojala se, bilo je visoko.
B «Være bange» er bojati se i datid, hunkøn. «Det var» uden subjekt er intetkøn.
E «Det var højt» har intet subjekt, derfor intetkøn: bilo, visoko.
T #6 Na koji je krov otišla, na naš? | Hvilket tag gik den op på, vores?
C Sig nej, på taget af skolen.
R Ne, na krov [škole]. | Nej, på taget af skolen.
A Na školski krov. ; Na školu!
B Na med akkusativ, fordi den gik derop. Skolen i genitiv.
E Škola bliver til škole: «skolens tag».
T #7 Na školu! Pa to je četiri sprata! | Skolen! Det er jo fire etager!
C Sig, at alle børnene stod og kiggede.
R Sva deca su stajala i [gledala]. | Alle børnene stod og kiggede.
A Deca su prekinula čas! ; Cela škola je gledala!
B Deca har verbet i flertal, men datid ender på -la.
E Deca su gledala: su og -la.
T #8 A učiteljica? | Og lærerinden?
C Sig, at hun ringede til brandvæsenet.
R Ona je [pozvala] vatrogasce. | Hun ringede til brandvæsenet.
A Učiteljica je zvala pomoć.
B Afsluttet datid om en kvinde: je og -la. Brandfolkene i akkusativ.
E Pozvati er «ringe til, tilkalde».
T #9 I onda su došli s merdevinama? | Og så kom de med en stige?
C Sig ja, men stigen var for kort!
R Da, ali merdevine su bile [prekratke]! | Ja, men stigen var for kort!
A Jesu, ali prekratke! ; Merdevine nisu bile dovoljne.
B Stigen er flertal på serbisk: su bile. «For» er pre-.
E Merdevine er altid flertal: prekratke.
T #10 Ne mogu da verujem! Pa šta su uradili? | Det er løgn! Hvad gjorde de så?
C Sig, at en brandmand gik op på taget gennem vinduet.
R Jedan vatrogasac se popeo [kroz] prozor. | En brandmand klatrede op gennem vinduet.
A Jedan je izašao kroz prozor.
B Afsluttet datid om en mand med se. «Gennem» har akkusativ.
E Kroz er «gennem».
T #11 I mačka mu je prišla? | Og katten kom hen til ham?
C Sig nej, den løb ned af sig selv.
R Ne, onda je [sama] sišla! | Nej, så gik den selv ned!
A Nije, sišla je bez njega! ; Ne, pobegla je dole!
B «Så» + je + «selv» i hunkøn + datid på -la.
E Sama er «selv, alene» i hunkøn.
T I? Da li je sad dobro? | Og? Har den det godt nu?
C Sig, at den har det godt og sover hele dagen.
R Dobro je i [spava] ceo dan. | Den har det godt og sover hele dagen.
A Dobro je. Spava ceo dan. ; Jeste, spava ceo dan. ; Dobro je, ceo dan spava.
B «Have det godt» er biti dobro. «Hele dagen» står i akkusativ uden præposition.
E Han-formen spava bruges også om katten: ona spava.
T #12 I vatrogasac? | Og brandmanden?
C Sig, at han nu sad på taget, og børnene klappede!
R On je [ostao] na krovu, a deca su tapšala! | Han blev på taget, og børnene klappede!
A Deca su mu tapšala! ; On je sedeo gore, a mačka dole!
B To handlinger med a imellem. Ostati er afsluttet.
E Ostao er «blev tilbage», hankøn.
T #13 Jadan čovek! Morate da mu se zahvalite. | Stakkels mand! I må takke ham.
C Sig, at I vil bage en kage til brandfolkene.
R [Ispeći] ćemo tortu za vatrogasce. | Vi bager en kage til brandfolkene.
A Odnećemo im tortu. ; Već pravimo tortu!
B Grundformen på -ći skrives for sig: ispeći ćemo.
E Verber på -ći trækkes ikke sammen i fremtid.
T #14 Dobro! A mačka, da li je izvukla pouku? | Godt! Og katten, har den lært noget?
C Sig, at den sidder ved vinduet og kigger på taget!
R Sedi kraj prozora i [gleda] krov! | Den sidder ved vinduet og kigger på taget!
A Nije! Opet gleda krov!
B To verber i nutid. «Ved siden af» er kraj med genitiv.
E Gleda er nutid: det sker lige nu.
Z Mačke! Uvek se vrate kad su gladne. | Katte! De kommer altid tilbage, når de er sultne.
! Brandvæsenet hedder vatrogasci, og én brandmand er vatrogasac.

# b1-izgubljeni | Kako smo se izgubili | Da vi for vild | Marko | planina | Du fortæller Marko om en tur i bjergene.
T Kako je bilo na planini? | Hvordan var det i bjergene?
C Sig, at det var smukt, men at I for vild.
R Bilo je lepo, ali smo se [izgubili]. | Det var smukt, men vi for vild.
A Bilo je prelepo, ali smo se izgubili. ; Lepo, ali smo se izgubili. ; Bilo je lepo, ali izgubili smo se.
B «Fare vild» er izgubiti se. Efter «men» kommer det lille ord for «vi» og så se.
E Efter ali kan de små ord stå med det samme: ali smo se.
T Stvarno? Gde tačno? Zar niste imali mapu? | Virkelig? Hvor præcis? Havde I da ikke et kort?
C Sig, at I havde et kort, men at telefonen løb tør for strøm.
R Imali smo mapu, ali se telefon [ispraznio]. | Vi havde et kort, men telefonen løb tør for strøm.
A Mapa je bila u telefonu, a telefon se ispraznio. ; Jesmo, ali se telefon ispraznio. ; Imali smo, ali telefon je bio prazan.
B «Løbe tør for strøm» er isprazniti se: blive tom. Telefonen er hankøn.
E Prazan er «tom», og isprazniti se er «blive tom».
T #4 Papirna mapa nema bateriju! | Et papirkort har intet batteri!
C Sig, at du ved det nu!
R Sada to [znamo]! | Det ved vi nu!
A Da, pametni smo sada! ; Sledeći put nosimo mapu.
B «Nu» + «det» + verbet om «vi».
E Znamo er «vi ved».
T #5 Koliko je sati bilo? | Hvad var klokken?
C Sig, at det allerede var ved at blive mørkt.
R Već je padao [mrak]. | Mørket var allerede ved at falde på.
A Oko sedam, već je bilo mračno.
B Uafsluttet datid: det var i gang. På serbisk «falder» mørket.
E Mrak er «mørke».
T #6 Joj! Kako ste izgubili stazu? | Åh! Hvordan mistede I stien?
C Sig, at I ville tage en genvej.
R Hteli smo da idemo [prečicom]. | Vi ville tage en genvej.
A Tražili smo prečicu. ; Zbog prečice!
B Hteli smo da og nutid. Vejen, man tager, i instrumentalis.
E Prečica er «genvej»: prečicom.
T #7 Prečica! Moj deda kaže: preko preče, naokolo bliže! | En genvej! Min bedstefar siger: tværs over er kortere, men udenom er nærmere!
C Sig, at hans bedstefar er klog.
R Tvoj deda je [mudar]! | Din bedstefar er klog!
A Deda ima pravo! ; Pametan čovek!
B Deda bøjes som hunkøn, men er en mand: tvoj og hankøn.
E Mudar er «klog, vis».
T #8 Jeste! I onda, šta ste čuli? Vukove? | Ja! Og så, hvad hørte I? Ulve?
C Sig, at I hørte noget i buskene.
R Nešto se [čulo] iz žbunja. | Man kunne høre noget fra buskene.
A Čuli smo nešto u šumi!
B Se + intetkøn: «der hørtes noget».
E Čulo se er «man kunne høre».
T #9 Uh! Šta je bilo? | Uh! Hvad var det?
C Sig, at det var en ko!
R Bila je to [krava]! | Det var en ko!
A Krava! Obična krava!
B Bila retter sig efter dyret, som er hunkøn.
E Krava er «ko».
T #10 Ha! Krava zna put kući! | Ha! En ko kender vejen hjem!
C Sig præcis, I gik efter koen!
R Tačno! Išli smo [za] kravom! | Præcis! Vi gik efter koen!
A Da, pratili smo je!
B «Efter, bagved» med instrumentalis: -om.
E Za med instrumentalis er «bag, efter».
T I krava vas je dovela u selo? | Og koen førte jer til landsbyen?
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
T #11 Ko je živeo tamo? | Hvem boede der?
C Sig en gammel kone, der gav jer suppe.
R Jedna baka koja nam je dala [supu]. | En gammel kone, der gav os suppe.
A Neka baka. Dala nam je supu i hleb.
B «Der» er koja, fordi baka er hunkøn.
E Koja er subjekt i bisætningen: hun gav.
T #12 I njena je bila krava? | Og koen var hendes?
C Sig ja, og at den hedder Milka.
R Jeste, [zove] se Milka! | Ja, den hedder Milka!
A Da! Krava Milka!
B Ja på ét ord, så det faste verbum med se.
E Zove se er «hedder».
T #13 Spasila vas je Milka! Jeste li prespavali? | Milka reddede jer! Overnattede I?
C Sig ja, og at hendes barnebarn kørte jer om morgenen.
R Da, a ujutru nas je unuk [odvezao]. | Ja, og om morgenen kørte barnebarnet os.
A Jesmo. Ujutru smo se vratili kolima.
B «Om morgenen» + «os» + je + barnebarnet + afsluttet datid.
E Odvesti (bilen) er «køre hen»: odvezao.
Z Sledeći put idem s vama. Poznajem svaku stazu! | Næste gang tager jeg med. Jeg kender hver sti!
! Strah me je er «jeg er bange», ordret «frygt er mig».

# b1-novcanik | Nađen novčanik | Den fundne pung | Policajac | prelaz | Du har fundet en pung i bussen og går ind på politistationen.
T Dobar dan. Izvolite? | Goddag. Hvad kan jeg hjælpe med?
C Sig, at I har fundet en pung i bussen.
R Dobar dan. [Našli] smo novčanik u autobusu. | Goddag. Vi har fundet en pung i bussen.
A Našli smo novčanik u autobusu. ; Dobar dan, našli smo ovaj novčanik u autobusu. ; Našli smo jedan novčanik u autobusu.
B «Finde» er naći, og i datid bliver stammen naš-. Derefter tingen i akkusativ.
E Naći bliver i datid našao, našla, našli.
T Hvala što ste došli. U kojem autobusu? | Tak, fordi I kom. I hvilken bus?
C Sig i linje 31, cirka klokken ni.
R U [liniji] trideset jedan, oko devet sati. | I linje 31, cirka klokken ni.
A Na liniji trideset jedan, oko devet. ; U trideset jedinici, oko devet. ; Linija trideset jedan, oko devet sati.
B «I» om et sted: lokativ. «Cirka» er oko.
E Linija er hunkøn: lokativ liniji.
T #4 Gde ste tačno sedeli? | Hvor sad I præcis?
C Sig bagerst, og at pungen lå under sædet.
R Pozadi. Ležao je [ispod] sedišta. | Bagerst. Den lå under sædet.
A Na zadnjem sedištu. Bio je dole.
B «Lå» i hankøn, for pungen er hankøn. Så «under» med genitiv.
E Ispod er «under».
T #5 Da li je neko već pitao za njega? | Var der nogen, der spurgte efter den?
C Sig nej, chaufføren sagde, I skulle gå til politiet.
R Ne, vozač je rekao da [dođemo] ovamo. | Nej, chaufføren sagde, at vi skulle komme herhen.
A Nije. Vozač nas je poslao ovde.
B Opfordring i indirekte tale: rekao je da + nutid.
E Da dođemo er «at vi skulle komme».
T #6 Dobro je uradio. | Det gjorde han rigtigt i.
C Spørg, om mange taber deres pung.
R Da li ljudi često [gube] novčanike? | Taber folk ofte deres pung?
A Da li se to često dešava?
B «Folk» + «ofte» + verbet om «de». Pungene i akkusativ.
E Gubiti er «at miste», uafsluttet, for det sker tit.
T #7 Svaki dan! Telefone, ključeve, jednom i veštačke zube! | Hver dag! Telefoner, nøgler, en gang også et gebis!
C Sig, at det må være svært at spise frokost!
R Kako je taj čovek [ručao]?! | Hvordan spiste den mand frokost?!
A Ha! A čovek nije primetio?! ; Jadan čovek!
B Datid om en mand efter «hvordan».
E Ručati er «spise frokost».
T Da li ste gledali šta je unutra? | Har De set, hvad der er i den?
C Sig, at der er penge og et kørekort i den.
R Unutra ima [novca] i jedna vozačka dozvola. | Der er penge og et kørekort i den.
A Unutra su novac i vozačka dozvola. ; Ima novca i vozačka dozvola. ; U njemu su novac i jedna vozačka dozvola.
B «Der er noget» er ima + genitiv. «Kørekort» er to ord: køre + tilladelse.
E Ima novca er «der er (nogle) penge»: genitiv.
T #8 Koliko novca, otprilike? | Hvor mange penge cirka?
C Sig, at I ikke har talt dem.
R Nismo ga [brojali]. | Vi har ikke talt dem.
A Ne znamo, nismo gledali.
B «Ikke» i datid: nismo. «Dem» er ga, for novac er ental.
E Brojati er «at tælle».
T #9 Onda ćemo ga prebrojati zajedno. Takav je postupak. | Så tæller vi dem sammen. Sådan er proceduren.
C Sig, at det er i orden.
R Naravno, nema [problema]. | Selvfølgelig, det er ikke noget problem.
A U redu. ; Može, razumemo.
B Nema med genitiv: -a.
E Nema problema er det samme som «intet problem».
T #10 … Trideset hiljada dinara! | … Tredive tusind dinarer!
C Sig, at det er mange penge at gå rundt med.
R To je mnogo novca za [jedan] novčanik! | Det er mange penge til én pung!
A Uf, to je mnogo! ; Sigurno je zabrinut!
B Mnogo har genitiv. Za har akkusativ.
E Jedan følger novčanik i hankøn.
T Hm, ime na dozvoli je Dragan Ilić. Hvala Vam! Vlasnik će se obradovati. | Hm, navnet på kørekortet er Dragan Ilić. Tak! Ejeren bliver glad.
C Spørg, om De skal skrive jeres navn et sted.
R Da li treba negde da [upišemo] ime? | Skal vi skrive vores navn et sted?
A Treba li negde da upišemo ime? ; Da li negde treba da napišemo ime? ; Da li vam treba naše ime?
B «Skal» er her treba da. «Et sted» er negde. Det afsluttede verbum er «skrive ind».
E Upisati er «skrive ind i noget»: upišem, upišemo.
T #11 Da, ovde. I broj telefona, ako vlasnik želi da Vam se zahvali. | Ja, her. Og telefonnummeret, hvis ejeren vil takke jer.
C Sig, at det ikke er nødvendigt at takke.
R Ne [mora] da se zahvaljuje! | Han behøver ikke at takke!
A Nije potrebno! ; Ma, to je normalno.
B «Han behøver ikke» er ne mora. Så da se og verbet.
E Ne morati er «ikke behøve».
T #12 Čekajte … telefon zvoni. Halo? Da, gospodine Iliću! | Vent … telefonen ringer. Hallo? Ja, hr. Ilić!
C Gæt: er det ham med pungen?
R Da li je to [vlasnik]? | Er det ejeren?
A Je li to on? ; To je Dragan Ilić?
B «Er det» + personen i grundform.
E Vlasnik er «ejer».
T #13 Jeste! Kaže da su to pare za poklon ženi. | Ja! Han siger, at det er penge til en gave til hans kone.
C Spørg, hvornår hun har fødselsdag.
R Kad joj je [rođendan]? | Hvornår har hun fødselsdag?
A A kad ima rođendan? ; Nadam se da nije danas!
B «Hvornår er hendes»: joj i dativ og så je.
E Joj je rođendan: «hun har fødselsdag».
T #14 Danas! Stiže za pet minuta i plače od sreće! | I dag! Han er her om fem minutter og græder af lykke!
C Sig, at I venter og hilser på ham.
R Onda ćemo ga [sačekati]! | Så venter vi på ham!
A Ostajemo da ga upoznamo!
B Onda ćemo + «ham» + grundformen.
E Sačekati er «vente, til nogen kommer».
Z Da, ovde, molim Vas. Svaka čast! | Ja, her, tak. Det er flot gjort!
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
T #4 Pet godina! Gde ste radili pre? | Fem år! Hvor arbejdede De før?
C Sig i et firma, der lavede legetøj.
R U firmi koja [pravi] igračke. | I et firma, der laver legetøj.
A U jednoj fabrici igračaka.
B «Der» er koja, for firma er hunkøn. Verbet er om én ting.
E Koja er subjekt i bisætningen.
T #5 Zanimljivo! Šta ste tamo tačno radili? | Interessant! Hvad lavede De præcis dér?
C Sig, at dit arbejde var at tale med kunder.
R Moj posao su bili [kupci]. | Mit arbejde var kunderne.
A Razgovori s kupcima. ; Posao s kupcima iz cele Evrope.
B «Mit arbejde var» retter sig efter kunderne: su bili.
E Kupci er flertal af kupac.
T Zašto želite da radite kod nas? | Hvorfor vil De arbejde hos os?
C Sig, at jeres projekter interesserer dig meget.
R Vaši projekti me veoma [zanimaju]. | Deres projekter interesserer mig meget.
A Veoma me zanimaju vaši projekti. ; Zanimaju me vaši projekti. ; Vaši projekti me veoma interesuju.
B Projekterne er subjekt i flertal. Den, der er interesseret, står i akkusativ.
E Zanima me er «det interesserer mig». Flertal: zanimaju me.
T #6 Koji projekat Vam se najviše dopao? | Hvilket projekt kunne De bedst lide?
C Sig det med cykelstierne.
R Onaj o biciklističkim [stazama]. | Det om cykelstierne.
A Projekat sa biciklističkim stazama.
B O har lokativ flertal: -im og -ama.
E Staza er «sti»: stazama.
T #7 Očekivala sam to od nekog iz Danske! | Det havde jeg ventet fra en fra Danmark!
C Smil, og sig, at du også cykler til møder.
R Ja i na sastanke idem [biciklom]! | Jeg cykler også til møder!
A Naravno, i danas sam ovde biciklom!
B «Jeg også til møder» + verbet + transportmidlet i instrumentalis.
E Biciklom er «på cykel».
T Šta biste rekli da je Vaša najbolja osobina? | Hvad vil De sige er Deres bedste egenskab?
C Sig, at du lærer hurtigt og godt kan lide at arbejde i et team.
R Brzo učim i volim da radim u [timu]. | Jeg lærer hurtigt og kan godt lide at arbejde i et team.
A Brzo učim i volim timski rad. ; Brzo učim. Volim da radim u timu. ; Učim brzo i volim rad u timu.
B To ting i nutid, bundet sammen med i. Efter «kan lide» kommer da + nutid.
E Efter u om et sted står lokativ: timu.
T #8 A mana? Budite iskreni! | Og en svaghed? Vær ærlig!
C Sig, at du nogle gange er utålmodig.
R Ponekad nemam [strpljenja]. | Nogle gange har jeg ikke tålmodighed.
A Strpljenje mi nije jača strana.
B Nemam har genitiv: -a.
E Strpljenje er «tålmodighed».
T #9 To znam iz svog života! Kako radite pod pritiskom? | Det kender jeg fra mit eget liv! Hvordan arbejder De under pres?
C Sig, at du laver en liste og tager én ting ad gangen.
R Napravim spisak i radim [jedno] po jedno. | Jeg laver en liste og tager én ting ad gangen.
A Pravim spisak i ostajem na zemlji.
B Det, man plejer: først afsluttet, så uafsluttet. «Én ad én» er fast.
E Jedno po jedno er «én ting ad gangen».
T #10 Dobro. Na srpskom biste pisali i mejlove. | Godt. De skulle også skrive mails på serbisk.
C Sig, at det er muligt, hvis nogen retter kasus!
R Može, ako neko [ispravi] padeže! | Ja, hvis nogen retter kasus!
A Može, ali neko mora da ih pregleda.
B «Hvis» om noget muligt: ako med nutid.
E Ispraviti er «at rette».
T #11 Ispravljaću ih ja, to mi je hobi! | Jeg retter dem, det er min hobby!
C Sig, at du så lærer hurtigt!
R Onda ću brzo [naučiti]! | Så lærer jeg det hurtigt!
A Odlično, treba mi strog učitelj!
B Onda ću + «hurtigt» + afsluttet grundform.
E Naučiti er «at lære færdigt».
T Imate li Vi pitanja za mene? | Har De spørgsmål til mig?
C Spørg, om man kan arbejde hjemmefra.
R Da li može da se radi od [kuće]? | Kan man arbejde hjemmefra?
A Može li da se radi od kuće? ; Da li je moguće raditi od kuće? ; Da li se može raditi od kuće?
B «Man kan» er može da se + han-formen. «Hjemmefra» er od + genitiv.
E Raditi od kuće er fast: «arbejde hjemmefra».
T #12 Dva dana nedeljno, naravno. | To dage om ugen, selvfølgelig.
C Spørg, hvor mange der er i teamet.
R A koliko [ljudi] ima u timu? | Og hvor mange er der i teamet?
A Koliko vas ima u timu?
B Koliko har genitiv flertal.
E Ljudi har samme form i genitiv flertal.
T #13 Sedmoro, i jedan pas, Buba. | Syv, og en hund, Buba.
C Spørg, hvad Buba laver.
R A šta [radi] Buba? | Og hvad laver Buba?
A Ha! Buba je šef?
B «Og hvad» + verbet om én + navnet.
E Radi er «laver, arbejder».
T #14 Vodi sastanke! Koliku platu očekujete? | Den leder møderne! Hvilken løn forventer De?
C Sig, at du vil høre deres forslag først.
R Prvo bih da [čujem] vašu ponudu. | Jeg ville gerne høre jeres tilbud først.
A A kakva je vaša ponuda?
B Bih da + nutid er en høflig måde at sige «jeg ville gerne».
E Čuti er «at høre»: čujem.
T #15 Dobar odgovor! Kad biste mogli da počnete? | Godt svar! Hvornår ville De kunne begynde?
C Sig fra den første i næste måned.
R Od prvog [sledećeg] meseca. | Fra den første i næste måned.
A Već od prvog. ; Za mesec dana.
B Od har genitiv. «Næste måned» også i genitiv.
E Sledećeg er «næste» i genitiv hankøn.
Z Odlično. Javićemo Vam se do petka. A Buba je već mahala repom! | Fint. De hører fra os senest fredag. Og Buba har allerede logret!
! Do petka er «senest fredag». Javiti se er «give lyd fra sig».

# b1-slobodan-dan | Slobodan dan | En fridag | Šef | novi-beograd | Du vil bede din chef om en fridag. Chefen siger De til dig.
T Izvolite, sedite. O čemu se radi? | Værsgo, sid ned. Hvad drejer det sig om?
C Spørg, om du må få fri på fredag.
R Da li bih u petak [mogao|mogla] da dobijem slobodan dan? | Kunne jeg få fri på fredag?
A Da li mogu da dobijem slobodan dan u petak? ; Može li slobodan dan u petak? ; Da li mogu u petak da dobijem slobodan dan?
B Det høflige «kunne jeg» er bih + formen på -o eller -la. «Få» er dobiti.
E Mogao siger en mand, mogla en kvinde.
T Hm, petak. Tada svi hoće slobodno! Da li je hitno? | Hm, fredag. Der vil alle have fri! Haster det?
C Sig, at du skal hente familien i lufthavnen.
R Moram da [dočekam] porodicu na aerodromu. | Jeg skal hente familien i lufthavnen.
A Treba da dočekam porodicu na aerodromu. ; Dolazi mi porodica i moram na aerodrom. ; Porodica mi dolazi u petak.
B «Være nødt til» + da + det afsluttede «tage imod». Familien står i akkusativ.
E Dočekati er «tage imod nogen, der kommer». Man venter dem: dočekam.
T #4 Zar ne mogu da uzmu taksi? | Kan de ikke tage en taxa?
C Sig, at din mor er firs og kun taler dansk.
R Mama ima osamdeset godina i [govori] samo danski. | Min mor er firs og taler kun dansk.
A Mogu, ali mama ne govori srpski.
B Man «har» år. To verber om «hun» med i imellem.
E Govori er «taler» om én person.
T #5 Aha. Da li prvi put dolazi u Beograd? | Nå. Er det første gang, hun kommer til Beograd?
C Sig ja, hun har glædet sig i et halvt år.
R Da, [raduje] se već pola godine. | Ja, hun har glædet sig i et halvt år nu.
A Da, i jedva čeka!
B Nutid med već om noget, der stadig står på.
E Radovati se er «at glæde sig».
T #6 Šta ćete joj prvo pokazati? | Hvad vil De vise hende først?
C Sig Kalemegdan, og så bureken på hjørnet.
R Kalemegdan, pa [pekaru] na uglu! | Kalemegdan, og så bageriet på hjørnet!
A Prvo Kalemegdan, naravno!
B Det, man viser, står i akkusativ. Pa er «og så».
E Pekara bliver til pekaru.
T #7 Pametno! Ali imamo i mali problem … | Klogt! Men vi har også et lille problem …
C Spørg, om det er på grund af rapporten.
R Da li je to zbog [izveštaja]? | Er det på grund af rapporten?
A Zbog izveštaja? ; Koji problem?
B «På grund af» er zbog med genitiv: -a.
E Izveštaj er «rapport».
T Tako je. Ko će ga završiti? | Præcis. Hvem gør den færdig?
C Sig, at den bliver færdig senest torsdag.
R Izveštaj će biti [gotov] do četvrtka. | Rapporten bliver færdig senest torsdag.
A Biće gotov do četvrtka. ; Završiću ga do četvrtka. ; Izveštaj će biti završen do četvrtka.
B Futur af «være»: će biti. Rapporten er hankøn. «Senest» er do + genitiv.
E Gotov er «færdig», og do četvrtka er «senest torsdag».
T #8 Sigurno? Prošli put je kasnio tri dana. | Sikkert? Sidst kom den tre dage for sent.
C Sig, at denne gang er tallene allerede klar.
R Ovaj put su brojke već [spremne]. | Denne gang er tallene allerede klar.
A Da, brojke su već tu!
B «Denne gang» er ovaj put. Tallene er hunkøn flertal: -e.
E Spremne er «klar».
T #9 A prezentacija za ponedeljak? | Og præsentationen til mandag?
C Sig, at en kollega har lovet at hjælpe.
R Koleginica je [obećala] da će pomoći. | En kollega har lovet at hjælpe.
A Radimo je zajedno, koleginica i ja.
B Løfte i indirekte tale: obećala je da + fremtid.
E Obećala er datid om en kvinde.
T #10 Koja koleginica? | Hvilken kollega?
C Sig Sanja, og at du så tager hendes vagt i maj.
R Sanja, a ja ću je [zameniti] u maju. | Sanja, og så afløser jeg hende i maj.
A Sanja. Mi menjamo dane.
B A stiller to ting op. Ja ću + «hende» + grundformen.
E Zameniti nekoga er «at afløse nogen».
T #11 Vidim da ste na sve mislili. | Jeg kan se, at De har tænkt på alt.
C Sig, at du håber, det er nok til et ja.
R Nadam se da je to [dovoljno]! | Jeg håber, det er nok!
A Trudimo se! ; Da li je to «da»?
B Nadam se da + nutid. Så et ord på -o.
E Dovoljno er «nok, tilstrækkeligt».
T Jeste! Petak je Vaš. | Ja! Fredagen er Deres.
C Sig mange tak, og at du arbejder længere på mandag.
R Hvala Vam mnogo! U ponedeljak ću raditi [duže]. | Mange tak! På mandag arbejder jeg længere.
A Mnogo vam hvala! U ponedeljak radim duže. ; Puno hvala. U ponedeljak ću raditi duže. ; Hvala! Radiću duže u ponedeljak.
B Tak til en, man siger De til, kræver vam. Futur: det lille ord står efter dagen.
E Dug bliver til duži, og som biord duže.
T #12 Nema potrebe. Ali jedno pitanje … | Det behøver De ikke. Men ét spørgsmål …
C Sig, at han bare kan spørge.
R Da, [izvolite]? | Ja, værsgo?
A Recite! ; Naravno, pitajte!
B Høflig opfordring på ét ord.
E Izvolite bruges, når man beder nogen gå i gang.
T #13 Da li Vaša mama pravi one danske kolačiće? | Laver Deres mor de danske småkager?
C Sig ja, og at du tager en dåse med.
R Pravi! [Doneću] Vam jednu kutiju. | Ja! Jeg tager en dåse med til Dem.
A Da, i već ih nosi u koferu!
B Gentag verbet som «ja». Så fremtid i ét ord og «til Dem».
E Doneću kommer af doneti.
Z Nema potrebe. Uživajte s porodicom! | Det behøver De ikke. Nyd det med familien!
! O čemu se radi? er fast: «hvad drejer det sig om?».

# b1-ispit | Posle ispita | Efter eksamen | Jovana | studentski | Jovana har lige været til eksamen, og du vil høre, hvordan det gik.
T Uf, gotovo je! | Puh, så er det overstået!
C Spørg, hvordan det gik.
R Kako je [prošlo]? | Hvordan gik det?
A Kako je bilo? ; I, kako je prošlo? ; Kako je prošao ispit?
B «Gå (godt eller skidt)» er proći. Uden subjekt står det i intetkøn i datid.
E Kako je prošlo? er fast. Uden subjekt: -lo.
T Mislim dobro! Profesor je postavio tri teška pitanja. | Godt, tror jeg! Professoren stillede tre svære spørgsmål.
C Spørg, om hun vidste alle svarene.
R Da li si znala sve [odgovore]? | Vidste du alle svarene?
A Jesi li znala sve odgovore? ; Jesi li sve znala? ; Da li si sve znala?
B Jovana er en kvinde: -la. «Alle svarene» står i akkusativ flertal.
E Akkusativ flertal i hankøn ender på -e: sve odgovore.
T #4 Dva jesam, treće nisam. | To kunne jeg, det tredje ikke.
C Spørg, hvad det tredje var.
R A šta je bilo [treće] pitanje? | Og hvad var det tredje spørgsmål?
A Koje je bilo treće?
B Spørgsmål er intetkøn: bilo og -e.
E Treće er «tredje» i intetkøn.
T #5 Nešto o ratu iz 1876. Potpuno sam ga zaboravila! | Noget om krigen i 1876. Den havde jeg helt glemt!
C Spørg, hvad hun så svarede.
R I šta si [odgovorila]? | Og hvad svarede du?
A Pa šta si rekla?
B Datid om Jovana, en kvinde: si og -la.
E Odgovoriti er «at svare».
T #6 Pričala sam pet minuta o nečemu drugom! | Jeg talte i fem minutter om noget andet!
C Spørg, om professoren opdagede det.
R Da li je profesor to [primetio]? | Opdagede professoren det?
A A profesor? Šta je on rekao?
B Datid om en mand: je og -o.
E Primetiti er «at bemærke».
T #7 Smejao se i pitao me nešto lakše. | Han grinede og spurgte mig om noget lettere.
C Sig, at det er et godt tegn.
R To je dobar [znak]! | Det er et godt tegn!
A Super! Znači da te voli!
B «Det er» + hankøn uden endelse + ordet.
E Znak er «tegn».
T #8 Misliš? Ili mu je bilo žao mene! | Tror du? Eller også havde han ondt af mig!
C Sig, at hun altid tænker det værste.
R Uvek misliš na [najgore]! | Du tænker altid på det værste!
A Ne budi takva! ; Ma ne! Bila si dobra!
B Misliti na har akkusativ. «Det værste» er intetkøn.
E Najgore er højeste grad af loše.
T #9 Znam, i moja mama to kaže. Celu noć nisam spavala! | Det ved jeg, det siger min mor også. Jeg har ikke sovet hele natten!
C Spørg, hvor mange kopper kaffe hun har drukket.
R Koliko si kafa [popila]? | Hvor mange kopper kaffe har du drukket?
A A koliko kafe?
B Koliko med genitiv flertal. Datid om en kvinde.
E Popiti er «drikke op».
T #10 Pet! Ruke mi se tresu, vidi! | Fem! Mine hænder ryster, se!
C Sig, at hun skal have noget at spise.
R Treba nešto da [pojedeš]! | Du skal have noget at spise!
A Hajde da jedemo! ; Dosta kafe za danas!
B «Du bør» er treba da + afsluttet verbum om du.
E Pojesti er «spise (færdig)».
T #11 Imaš pravo. Rezultati su tek u sredu. | Du har ret. Resultaterne kommer først på onsdag.
C Spørg, hvad hun vil lave indtil da.
R Šta ćeš raditi do [tada]? | Hvad vil du lave indtil da?
A A do srede?
B Fremtid: šta ćeš + grundform. «Indtil da» er do og ét ord.
E Do tada er «indtil da».
T #12 Spavaću! I gledaću serije bez griže savesti. | Sove! Og se serier uden dårlig samvittighed.
C Sig, at det har hun fortjent.
R To si [zaslužila]! | Det har du fortjent!
A Tako treba! ; Zaslužila si!
B «Det» + si + datid om en kvinde.
E Zaslužiti er «at fortjene».
T Hvala! Ali mama me već pita da li sam položila. | Tak! Men mor spørger allerede, om jeg har bestået.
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
T #13 Čekaj do srede! Šta ako sam pala? | Vent til onsdag! Hvad hvis jeg er dumpet?
C Sig, at I så spiser kage for at trøste jer!
R Onda tortom [lečimo] tugu! | Så kurerer vi sorgen med kage!
A Onda jedemo dve torte!
B Midlet står i instrumentalis: -om. Verbet om «vi».
E Lečiti er «at helbrede».
T #14 Znači, torta u svakom slučaju? | Så altså kage under alle omstændigheder?
C Sig præcis, konditoriet har åbent nu.
R Tako je! Poslastičarnica je [otvorena]! | Præcis! Konditoriet er åbent!
A Naravno! Idemo odmah!
B «Præcis» er to ord. Konditoriet er hunkøn: -a.
E Otvorena følger poslastičarnica.
Z Ne mogu protiv toga! Idemo, ali čokoladna! | Det kan jeg ikke sige nej til! Kom, men det skal være chokolade!
! På serbiske universiteter er 6 den laveste karakter, man består med, og 10 den højeste.

# b1-novi-kolega | Novi kolega | Den nye kollega | Filip | centar | Filip begynder på dit arbejde i dag, og du viser ham rundt. I siger du.
T Zdravo, ja sam Filip. Prvi dan mi je. | Hej, jeg er Filip. Det er min første dag.
C Byd velkommen, og tilbyd at vise ham kontoret.
R Dobro došao! Hoćeš da ti [pokažem] kancelariju? | Velkommen! Skal jeg vise dig kontoret?
A Dobro došao! Pokazaću ti kancelariju. ; Dobro došao! Da ti pokažem kancelariju? ; Zdravo, dobro došao! Hoćeš da ti pokažem kancelariju?
B Til én mand hedder det dobro došao. «Skal jeg …?» er hoćeš da + jeg-formen.
E Pokazati: pokažem. Den, man viser noget, står i dativ: ti.
T #4 Hoću! Koliko ljudi radi ovde? | Ja! Hvor mange arbejder her?
C Sig tyve, men at halvdelen arbejder hjemmefra.
R Dvadeset, ali [pola] radi od kuće. | Tyve, men halvdelen arbejder hjemmefra.
A Oko dvadeset.
B «Halvdelen» er ét ord, og verbet står i ental.
E Pola er «halvdelen» og bøjes ikke.
T #5 A gde ću ja sedeti? | Og hvor skal jeg sidde?
C Sig ved vinduet, det bedste sted.
R Kraj prozora, to je najbolje [mesto]! | Ved vinduet, det er den bedste plads!
A Tamo, kod prozora.
B Kraj har genitiv. «Sted» er intetkøn: najbolje.
E Mesto er «sted, plads».
T #6 Sjajno! Zašto je slobodno? | Skønt! Hvorfor er den ledig?
C Sig, at det er koldt dér om vinteren!
R Zato što je tamo zimi [hladno]! | Fordi det er koldt dér om vinteren!
A Videćeš u januaru!
B Zato što + je på plads to. Så stedet, tiden og et ord på -o.
E Hladno er «koldt».
T #7 Ha! Doneću džemper. | Ha! Jeg tager en sweater med.
C Sig, at du har en ekstra i skabet.
R Imam jedan [rezervni] u ormaru. | Jeg har en ekstra i skabet.
A Ne treba, uzmi moj!
B «En» i hankøn + «ekstra» + lokativ på -u.
E Rezervni er «reserve-, ekstra».
T Ti si spas! Gde se ovde pije kafa? | Du er min redning! Hvor drikker man kaffe her?
C Sig, at køkkenet er for enden af gangen.
R Kuhinja je na kraju [hodnika]. | Køkkenet er for enden af gangen.
A Na kraju hodnika. ; U kuhinji, na kraju hodnika. ; Kafa je u kuhinji, na kraju hodnika.
B «For enden af» er na kraju + genitiv.
E Na kraju har genitiv: hodnika.
T #8 Da li se kafa plaća? | Skal man betale for kaffen?
C Sig nej, men at den, der drikker den sidste, laver ny.
R Ne, ali ko popije poslednju, pravi [novu]! | Nej, men den, der drikker den sidste, laver ny!
A Ne, ali prazan lonac se puni!
B «Den, der» er ko. Den nye i akkusativ: -u.
E Novu følger kafa i akkusativ.
T #9 Pravično! A kolege, kakve su? | Retfærdigt! Og kollegerne, hvordan er de?
C Sig, at de er søde, men at man ikke må tage Sanjas kop.
R Drage su, ali ne diraj Sanjinu [šolju]! | De er søde, men rør ikke Sanjas kop!
A Sve su super. Samo pazi na Sanjinu šolju!
B Forbud: ne + bydeform. «Sanjas» i akkusativ: -inu.
E Šolja er «kop»: šolju.
T #10 Zapamtiću! Koja je njena? | Det skal jeg huske! Hvilken er hendes?
C Sig den med katten, hun har haft den i ti år.
R Ona s mačkom, [ima] je deset godina. | Den med katten, hun har haft den i ti år.
A Ona bela, s mačkom.
B Nutid om noget, der stadig gælder. «Den» er je.
E Ima je deset godina: «hun har haft den i ti år».
T A kakav je šef? | Og hvordan er chefen?
C Sig, at han er streng, men retfærdig.
R Strog je, ali [pravedan]. | Han er streng, men retfærdig.
A On je strog, ali pravedan. ; Strog, ali pravedan. ; Šef je strog, ali pravedan.
B To tillægsord i hankøn med «men» imellem. Uden «han» kommer det første tillægsord før je.
E Pravedan kommer af pravda, «retfærdighed».
T #11 Kako da znam kad je ljut? | Hvordan ved jeg, når han er vred?
C Sig, at han så begynder at vande blomsterne.
R Onda počne da [zaliva] cveće! | Så begynder han at vande blomsterne!
A Kad zaliva cveće, beži!
B Početi da + uafsluttet verbum.
E Zalivati er «at vande».
T #12 A kad je zadovoljan? | Og når han er tilfreds?
C Sig, at han så synger på gangen.
R Tada [peva] na hodniku. | Så synger han på gangen.
A Peva! Veoma loše!
B «Så» om tid er tada. Verbet om «han».
E Peva er «synger».
T #13 Dobro da znam! Još nešto važno? | Godt at vide! Er der andet vigtigt?
C Sig, at der er kage hver fredag.
R Da, [petkom] jedemo kolače. | Ja, om fredagen spiser vi kage.
A Petkom ima kolača!
B «Om fredagen», hver uge: dagen i instrumentalis.
E Petkom er «hver fredag».
T #14 Ko ih donosi? | Hvem tager dem med?
C Sig altid den nyeste!
R Uvek najnoviji [kolega]! | Altid den nyeste kollega!
A Ha! Ti, naravno!
B Højeste grad: naj-. Kolega bøjes som hunkøn, men er hankøn her.
E Najnoviji kolega: tillægsordet viser hankøn.
T Razumeo! Moja baka peče odlično. I kad je ručak? | Forstået! Min bedstemor bager fremragende. Og hvornår er der frokost?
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
T #4 Četiristo pedeset evra. Mislim da je to pošteno. | Fire hundrede og halvtreds euro. Jeg synes, det er rimeligt.
C Sig, at der stod fire hundrede i annoncen.
R Ali u oglasu [piše] četiristo. | Men der står fire hundrede i annoncen.
A Zar ne piše četiristo u oglasu?
B «I annoncen står» er u oglasu piše: nutid om noget, der står skrevet.
E Piše er «der står».
T #5 Stvarno? To je star oglas … | Virkelig? Det er en gammel annonce …
C Sig, at den blev lagt op i går.
R [Objavljen] je juče! | Den blev lagt op i går!
A Ali juče ste ga objavili! ; Ima datum: juče.
B Passiv: et ord i hankøn + je + tiden.
E Objavljen er «offentliggjort».
T #6 Dobro, dobro, četiristo! Vi ste pažljivi. | Okay, okay, fire hundrede! De er opmærksom.
C Sig tak, og spørg, hvor stort depositummet er.
R Hvala. A koliki je [depozit]? | Tak. Og hvor stort er depositummet?
A U redu. Treba li i depozit?
B «Hvor stor er» i hankøn: koliki je.
E Depozit er «depositum».
T Kao što tamo piše: jedna kirija. | Som der står dér: én måneds husleje.
C Spørg, om regningerne er inkluderet.
R Da li su računi [uključeni]? | Er regningerne inkluderet?
A Jesu li računi uključeni? ; Da li su računi uključeni u cenu? ; A računi? Da li su uključeni?
B «Regningerne» er hankøn flertal, og «inkluderet» ender på det samme.
E Uključen kommer af uključiti. Flertal i hankøn: uključeni.
T #7 Zavisi od potrošnje. Imate li mnogo uređaja? | Det kommer an på brugen. Har De mange apparater?
C Sig kun en computer og en brødrister.
R Samo kompjuter i [toster]. | Kun en computer og en brødrister.
A Nemam mnogo: kompjuter i lampu.
B To apparater i hankøn efter samo.
E Toster er «brødrister».
T #8 Onda malo. Vidite, pogled na park! | Så ikke meget. Se, udsigt til parken!
C Sig, at den er skøn, men at der er fugt på væggen.
R Divno, ali na zidu ima [vlage]. | Skønt, men der er fugt på væggen.
A Lepo! A šta je ova mrlja na zidu?
B «Der er» er ima med genitiv. «På væggen» i lokativ.
E Vlaga er «fugt»: vlage.
T #9 Vlage? Gde? A, to … to je stara fleka. | Fugt? Hvor? Nå, det … det er en gammel plet.
C Sig, at den er våd!
R Ali [mokra] je! | Men den er våd!
A Nije stara, mokra je!
B Et ord i hunkøn først, så je.
E Mokra følger fleka.
T #10 Hm. Dobro, okrečiću pre nego što se uselite. | Hm. Godt, jeg maler, før De flytter ind.
C Bed om, at det kommer til at stå i kontrakten.
R Da li to može da [uđe] u ugovor? | Kan det komme med i kontrakten?
A Hoćete li to da napišete u ugovor?
B «Kan det» + da + verbet. U med akkusativ: ind i.
E Ući er «gå ind»: uđe.
T #11 Može, Vi ste kao moja žena! | Ja, De er ligesom min kone!
C Sig, at du tager det som en kompliment.
R To ću shvatiti kao [kompliment]! | Det tager jeg som en kompliment!
A Hvala! Vaša žena je pametna!
B «Det» + ću + grundform + «som».
E Kompliment er hankøn, og kao ændrer ikke kasus her.
T I jeste kompliment! Inače, grejanje je u ceni, struja i internet nisu. | Det er det også! For resten er varmen med i prisen, strøm og internet er ikke.
C Spørg, fra hvornår lejligheden er ledig.
R Od kada je stan [slobodan]? | Fra hvornår er lejligheden ledig?
A Od kad je stan slobodan? ; Kad je stan slobodan? ; Od kada je slobodan?
B «Fra hvornår» er od kada. «Ledig» er det samme ord som «fri».
E Slobodan er både «fri» og «ledig».
T #12 Od prvog. Da li imate kućne ljubimce? | Fra den første. Har De kæledyr?
C Sig nej, kun en plante ved navn Steva.
R Ne, samo jednu biljku, [zove] se Steva. | Nej, kun en plante, den hedder Steva.
A Samo biljke!
B Det, man har, i akkusativ. Så det faste verbum med se.
E Zove se er «hedder».
T #13 Steva je dobrodošao! Hoćete li da potpišemo? | Steva er velkommen! Skal vi skrive under?
C Sig, at du først vil læse kontrakten i ro og mag.
R Prvo bih da pročitam [ugovor] na miru. | Først vil jeg gerne læse kontrakten i ro og mag.
A Polako! Prvo da pročitam ugovor.
B Bih da + nutid er høfligt. «I fred» er na miru.
E Ugovor er «kontrakt».
T Naravno, evo primerka. Od prvog je slobodan. | Selvfølgelig, her er et eksemplar. Den er ledig fra den første.
C Sig, at du gerne vil tænke over det, og at du ringer i morgen.
R Želim da [razmislim]. Zvaću Vas sutra. | Jeg vil gerne tænke over det. Jeg ringer til Dem i morgen.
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
T #4 Hvala! Ali niste spavali, zar ne? | Tak! Men I fik ikke sovet, vel?
C Sig nej, og at I har lært alle sange udenad!
R Ne, ali sad znamo sve [pesme] napamet! | Nej, men nu kan vi alle sangene udenad!
A Nismo! Znamo i refren!
B Sve og ordet i akkusativ flertal.
E Napamet er «udenad».
T #5 Ha! Koja vam se najviše svidela? | Ha! Hvilken kunne I bedst lide?
C Sig den, I spillede syv gange!
R Ona koju ste pustili [sedam] puta! | Den, I spillede syv gange!
A Ona prva! I druga i deveta put!
B «Den, som» i akkusativ: ona koju. Puta er «gange».
E Sedam puta er «syv gange».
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
T #6 Zaslužili ste i tri! Ozbiljno, kako da to rešimo? | I har fortjent tre! Men alvorligt, hvordan løser vi det?
C Foreslå, at musikken stopper klokken tolv i weekenden.
R Neka muzika vikendom [prestane] u dvanaest. | Lad musikken stoppe klokken tolv i weekenden.
A Može do dvanaest vikendom?
B Neka + nutid er «lad … gøre».
E Prestati er «at stoppe»: prestane.
T #7 U dvanaest? Tada tek počinje žurka! | Klokken tolv? Det er jo først der, festen begynder!
C Foreslå så klokken ét, men uden bas.
R Onda do jedan, ali bez [basa]. | Så til klokken ét, men uden bas.
A Dobro, do jedan, ali tiše!
B Do jedan er «til ét». Bez har genitiv.
E Bas bliver til basa.
T #8 Bas je duša muzike, komšo! | Bassen er musikkens sjæl, nabo!
C Sig, at dens sjæl kommer ned gennem loftet!
R Ta duša prolazi kroz naš [plafon]! | Den sjæl går gennem vores loft!
A Ali mi spavamo ispod te duše!
B «Går gennem» + akkusativ.
E Plafon er «loft».
T #9 Dobro rečeno! Važi, bas do jedanaest. | Godt sagt! Okay, bas til klokken elleve.
C Spørg, hvad med hverdage.
R A [radnim] danima? | Og på hverdage?
A A šta je s ponedeljkom?
B «På hverdage» er instrumentalis flertal: -im og -ima.
E Radni dan er «hverdag».
T #10 Radnim danima sam miran kao riba. | På hverdage er jeg tavs som en fisk.
C Sig, at du hørte ham bore i væggen i tirsdags!
R A ko je u utorak [bušio] zid? | Og hvem borede i væggen i tirsdags?
A Stvarno? A bušilica u utorak?
B «Hvem» tager datid i hankøn: je og -o.
E Bušiti er «at bore».
T #11 Uh … to je bila polica. Mamina slika je pala. | Åh … det var en hylde. Mors billede faldt ned.
C Spørg, om hylden hænger nu.
R Da li polica sad [stoji]? | Hænger hylden nu?
A I? Da li je gotovo?
B «Står» bruges også om en hylde, der sidder fast.
E Stajati er «at stå»: stoji.
T #12 Malo ukrivo. Nisam majstor. | Lidt skævt. Jeg er ikke håndværker.
C Tilbyd at hjælpe med hylden.
R Pomoći ćemo ti oko [police]. | Vi hjælper dig med hylden.
A Hoćeš da ti pomognemo?
B Pomoći ćemo + «dig» i dativ. «Med» er her oko med genitiv.
E Polica bliver til police.
T #13 Ozbiljno? Posle svega? | Seriøst? Efter det hele?
C Sig, at en god nabo er bedre end en fjern slægtning.
R Bolji je dobar komšija nego dalek [rođak]! | Bedre en god nabo end en fjern slægtning!
A Zato su komšije tu!
B «Bedre er … end» er bolji je … nego.
E Rođak er «slægtning, fætter».
T #14 E, to je istina! Dođite u subotu na roštilj! | Ja, det er sandt! Kom til grill på lørdag!
C Sig gerne, og spørg, hvornår musikken begynder!
R Dolazimo! A kad [počinje] muzika? | Vi kommer! Og hvornår begynder musikken?
A Rado! A koliko će biti glasno?
B Verbet om «vi», så «og hvornår» og verbet om én ting.
E Počinje er «begynder».
Z U pet! A u jedanaest gasimo bas. Dajem reč! | Klokken fem! Og klokken elleve slukker vi bassen. Det giver jeg mit ord på!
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
T #4 Odlično. Da vidim … Ko je ovo stavljao? | Fint. Lad mig se … Hvem har sat det her op?
C Sig, at det var der allerede, da I flyttede ind.
R To je bilo tu kad smo se [uselili]. | Det var her, da vi flyttede ind.
A Ne znamo, tako smo ga našli.
B Tilstand i uafsluttet datid, og så én begivenhed efter kad.
E Useliti se er «at flytte ind».
T #5 Evo Vam savet: ne zovite više tog majstora! | Her er et råd: ring ikke til den håndværker mere!
C Spørg, om det er slemt.
R Zar je tako [loše]? | Er det så slemt?
A Uh! Šta je pogrešno?
B Zar viser overraskelse. Så «så» og et ord på -e.
E Loše er «dårligt, slemt».
T #6 Cev je vezana žicom! Čudo da nije poplavilo. | Røret er bundet med ståltråd! Et under, at det ikke har givet oversvømmelse.
C Sig, at naboen nedenunder klager over pletter.
R Komšija ispod se [žali] na fleke. | Naboen nedenunder klager over pletter.
A Zato komšija ima mokar plafon!
B Žaliti se na har akkusativ.
E Žali se na er «klager over».
T Onda na vreme! Treba zameniti cev i ovaj deo. | Så er det i tide! Røret og den her del skal skiftes.
C Spørg, hvor længe det varer.
R Koliko će to [trajati]? | Hvor længe vil det vare?
A Koliko traje? ; Koliko dugo će trajati? ; Koliko vremena treba?
B Futur: det lille ord će + grundformen. Det lille ord kommer lige efter spørgeordet.
E Efter će står grundformen: trajati.
T #7 Ceo dan. Nemam pravi deo u autu. | Hele dagen. Jeg har ikke den rigtige del i bilen.
C Spørg, hvad det kommer til at koste i alt.
R A koliko će [ukupno] koštati? | Og hvad kommer det til at koste i alt?
A Kolika je cena svega?
B Koliko će + «i alt» + grundformen.
E Ukupno er «i alt».
T #8 Petnaest hiljada, s delovima. | Femten tusind med reservedele.
C Sig, at du på telefonen hørte otte!
R Ali telefonom ste rekli [osam]! | Men i telefonen sagde De otte!
A Zar nismo rekli osam?
B «Per telefon» er instrumentalis. Høflig datid: ste og -li.
E Osam, nemlig tusind.
T #9 Za slavinu, da! Ali ovo je cev. | For hanen, ja! Men det her er et rør.
C Spørg, om han kan give en lidt lavere pris.
R Možemo li da se dogovorimo za [dvanaest]? | Kan vi blive enige om tolv?
A A za dvanaest?
B Dogovoriti se za har akkusativ: blive enige om.
E Dvanaest hiljada er 12.000.
T #10 Hm … dvanaest i po, ali u gotovini. | Hm … tolv en halv, men kontant.
C Sig, at det er en aftale, men at du vil have kvittering.
R Dogovoreno, ali s [računom]! | Aftalt, men med kvittering!
A Važi! A garancija?
B «Aftalt» er ét ord. S har instrumentalis: -om.
E Račun er «regning, kvittering».
T #11 Naravno, i dve godine garancije. | Selvfølgelig, og to års garanti.
C Spørg, hvornår I har vand igen.
R Kad ćemo opet imati [vodu]? | Hvornår har vi vand igen?
A Do kada nema vode?
B Kad ćemo + «igen» + grundform + akkusativ.
E Voda bliver til vodu.
T #12 Oko četiri. Napunite dva lonca. | Cirka klokken fire. Fyld to gryder.
C Sig, at du også fylder badekarret, for en sikkerheds skyld.
R Napunićemo i [kadu], za svaki slučaj. | Vi fylder også badekarret for en sikkerheds skyld.
A Dobro, i kadu!
B Fremtid om «vi» i ét ord. Det, man fylder, i akkusativ.
E Kada er «badekar» og også «hvornår»!
T #13 Pametni ste. Da su svi takvi! | De er klog. Gid alle var sådan!
C Spørg, hvad der er det værste, han har set.
R Šta je [najgore] što ste videli? | Hvad er det værste, De har set?
A A šta je bilo najčudnije?
B Efter «det værste» i intetkøn hedder «som» što.
E Najgore što: «det værste, som».
T #14 Zlatna ribica u cevi! Živa! | En guldfisk i røret! Levende!
C Bliv overrasket, og spørg, hvad han gjorde.
R Nemoguće! I šta ste [uradili]? | Umuligt! Og hvad gjorde De?
A Živa?! I gde je sada?
B Ét ord som udbrud. Så høflig datid af «gøre».
E Uraditi er afsluttet: «at gøre».
T #15 Živi kod mene, zove se Cevka. | Den bor hos mig og hedder Cevka (lille rør).
C Grin, og spørg, om Cevka spiser krummer.
R Ha! A da li Cevka jede [mrvice]? | Ha! Og spiser Cevka krummer?
A Šta jede Cevka?
B Da li + fisken + verbet om én + akkusativ flertal.
E Mrvice er «krummer».
T Jede sve! Uh, ova cev je baš stara. | Den spiser alt! Åh, det her rør er virkelig gammelt.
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
T #7 Opet? Pa selili ste se prošle godine! | Igen? I flyttede jo sidste år!
C Sig, at det er sidste gang.
R Ovo je [poslednji] put, obećavamo! | Det her er sidste gang, det lover vi!
A Nadamo se da je poslednji put!
B Put er «gang» her, hankøn.
E Poslednji er «sidste».
T #8 To ste rekli i prošli put! | Det sagde I også sidste gang!
C Spørg, om han kan hjælpe, selv om det er irriterende.
R Znam! Ali [hoćeš] li da nam pomogneš? | Ja, jeg ved det! Men vil du hjælpe os?
A Da, da! Možeš li da dođeš?
B Spørgsmål med li efter verbet. «Os» i dativ.
E Hoćeš li er «vil du».
T Hoću, ko bi drugi! Imate li kombi? | Ja, hvem ellers! Har I en varevogn?
C Sig, at din kollega låner jer sin.
R Kolega će nam [pozajmiti] svoj. | En kollega låner os sin.
A Kolega nam pozajmljuje svoj. ; Da, kolega će nam pozajmiti kombi. ; Kolega će nam dati svoj kombi.
B Futur: će + det afsluttede «låne ud». «Sin egen» retter sig efter subjektet.
E Svoj: bilen er kollegaens, og kollegaen er subjekt.
T #4 Super. Ko još dolazi? | Super. Hvem kommer ellers?
C Sig Nikola, og hans bror, der er vægtløfter.
R Nikola i njegov brat koji diže [tegove]. | Nikola og hans bror, der løfter vægte.
A Nikola i njegov jaki brat!
B «Der» er koji i hankøn. Vægtene i akkusativ flertal.
E Dizati tegove er «at løfte vægte».
T #5 Spašeni smo! | Vi er reddet!
C Sig, at broren har ondt i ryggen!
R Ali brata trenutno bole [leđa]! | Men broren har ondt i ryggen for tiden!
A Nažalost, bole ga leđa!
B Den, der har ondt, står i akkusativ: brata. Ryggen er flertal.
E Leđa er altid flertal: bole leđa.
T Naravno! Uvek tako. Šta je najteže? | Selvfølgelig! Sådan er det altid. Hvad er det tungeste?
C Sig vaskemaskinen, for der er ingen elevator.
R Veš mašina, jer [nema] lifta. | Vaskemaskinen, for der er ingen elevator.
A Veš mašina. Nema lifta. ; Veš mašina, zato što nema lifta. ; Najteža je veš mašina, jer nema lifta.
B «For» er jer. «Der er ikke» har genitiv efter sig.
E Nema + genitiv: lifta.
T #6 Zašto se uopšte selite? Stan vam je lep. | Hvorfor flytter I egentlig? Jeres lejlighed er fin.
C Sig, at ejeren vil sælge den.
R Vlasnik hoće da ga [proda]. | Ejeren vil sælge den.
A Gazda ga prodaje.
B «Vil» + da + «den» + afsluttet verbum.
E Prodati er «at sælge»: proda.
T Šteta! A novi, koji je sprat? | Ærgerligt! Og den nye, hvilken etage er den på?
C Sig den fjerde, men at pizzaen er på jer.
R Četvrti, ali mi [častimo] picom! | Fjerde, men vi giver pizza!
A Četvrti. Ali mi častimo picom! ; Četvrti, ali pica je naša! ; Četvrti, ali posle mi častimo.
B Etagen er hankøn. «Give, spendere» er častiti, og det, man giver, står i instrumentalis.
E Častiti er «give, spendere»: ja častim, mi častimo.
T #9 Četvrti bez lifta? Onda dve pice. | Fjerde uden elevator? Så bliver det to pizzaer.
C Sig aftale, og spørg, om han har et sækkevogn.
R Važi! Imaš li [kolica]? | Aftale! Har du en sækkevogn?
A Dogovoreno! A kolica?
B Ordet er altid flertal, intetkøn.
E Kolica er «lille vogn».
T #10 Ima ih moj ujak. Ali moram da mu kažem za šta su. | Det har min onkel. Men jeg må sige, hvad det er til.
C Sig, at onklen også er inviteret på pizza.
R I ujak je [pozvan] na picu! | Onklen er også inviteret på pizza!
A Neka i on dođe!
B Passiv: je + et ord i hankøn. Na har akkusativ.
E Pozvan er «inviteret».
T #11 On jede za trojicu! | Han spiser for tre!
C Sig, at I så køber fire.
R Onda [kupujemo] četiri! | Så køber vi fire!
A Dobro, četiri pice!
B «Så» + verbet om «vi» + tallet.
E Kupujemo er «vi køber».
T #12 Kad počinjemo? | Hvornår begynder vi?
C Sig klokken otte, før det bliver varmt.
R U osam, [pre] nego što bude vruće. | Klokken otte, før det bliver varmt.
A Rano, oko osam.
B «Før» foran en hel sætning er pre nego što.
E Pre nego što + nutid af biti: bude.
T #13 A knjige? Koliko ih imate? | Og bøgerne? Hvor mange har I?
C Sig, at I gav halvdelen til biblioteket.
R Pola smo dali [biblioteci]. | Vi gav halvdelen til biblioteket.
A Manje nego prošle godine!
B Modtageren står i dativ.
E Biblioteka bliver til biblioteci: k bliver til c.
T #14 Hvala bogu! Prošli put sam nosio enciklopediju. | Gudskelov! Sidst bar jeg et leksikon.
C Sig, at leksikonet stadig er der!
R Enciklopedija je još [uvek] tu! | Leksikonet er her stadig!
A Nju nismo dali!
B «Stadig» er to ord, her på hver side af je … tu.
E Još uvek er «stadig».
Z Znao sam! Onda tri pice samo za mene! | Jeg vidste det! Så vil jeg have tre pizzaer for mig selv!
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
T #4 Da li imate prtljažni listić? | Har De bagagekvitteringen?
C Sig, at den er klistret på boardingkortet.
R [Zalepljen] je na kartu, izvolite. | Den er klistret på billetten, værsgo.
A Evo ga. ; Da, izvolite.
B Passiv: et ord i hankøn + je. Na med akkusativ.
E Zalepljen er «klistret på».
T #5 Hvala. Hm … kofer je u Beču. | Tak. Hm … kufferten er i Wien.
C Spørg, hvad den laver i Wien!
R Šta on [radi] u Beču?! | Hvad laver den i Wien?!
A U Beču?! A mi smo ovde!
B «Den» er on, for kuffert er hankøn.
E Radi er «laver».
T #6 Presedanje je bilo prekratko. To se dešava. | Mellemlandingen var for kort. Det sker.
C Sig, at du har brug for den i dag, dit jakkesæt er i den.
R Ali odelo za [venčanje] je unutra! | Men tøjet til brylluppet er i den!
A Treba mi danas, sutra je svadba!
B Za har akkusativ: «til brylluppet».
E Venčanje er «vielse, bryllup».
T #7 Čije venčanje? | Hvis bryllup?
C Sig din bedste vens, i morgen klokken fem.
R Mog najboljeg [prijatelja], sutra u pet. | Min bedste vens, i morgen klokken fem.
A Najboljeg druga, sutra!
B «Min bedste vens» er genitiv: -og, -eg, -a.
E Prijatelja er genitiv: hvis bryllup.
T #8 Uh! Onda je hitno. Da vidim šta mogu. | Åh! Så haster det. Lad mig se, hvad jeg kan gøre.
C Sig tak, og spørg, hvornår næste fly kommer.
R Hvala! Kad [stiže] sledeći let? | Tak! Hvornår kommer det næste fly?
A A sledeći avion iz Beča?
B Nutid om en køreplan. Verbet om én ting.
E Stiže er «ankommer».
T #9 Večeras u jedanaest. Ako ga stave u taj avion … | I aften klokken elleve. Hvis de får den med det fly …
C Spørg, om hun kan ringe til dem.
R Da li biste mogli da ih [pozovete]? | Ville De kunne ringe til dem?
A Možete li da zovete Beč?
B Høflig kondicional: da li biste mogli da.
E Pozvati er «at ringe til»: pozovete.
T #10 Upravo zovem. … Grüß Gott! … Dobro je! | Jeg ringer lige nu. … Grüß Gott! … Det går!
C Spørg, hvad de sagde.
R Šta su [rekli]? | Hvad sagde de?
A I? Šta kažu?
B Datid om «de»: su og -li.
E Reći er «at sige»: rekli.
T #11 Tu je, stiže večeras. Opišite mi ga, za svaki slučaj. | Den er der, den kommer i aften. Beskriv den for en sikkerheds skyld.
C Spørg først, om hun mener farven.
R Mislite na [boju]? | Mener De farven?
A Boja, veličina?
B Misliti na har akkusativ: -u.
E Boja bliver til boju.
T Da, kako izgleda kofer? | Ja, hvordan ser kufferten ud?
C Sig, at den er blå, mellemstor og har et rødt bånd.
R Plav je, srednje veličine, sa crvenom [trakom]. | Den er blå, mellemstor og med et rødt bånd.
A Plav, srednje veličine, sa crvenom trakom. ; Plav je, srednji, i ima crvenu traku. ; Plav je i ima crvenu traku.
B Egenskaben «mellemstor» står i genitiv: «af middel størrelse». «Med» er sa + instrumentalis.
E Sa + instrumentalis i hunkøn: crvenom trakom.
T #12 Ima li nešto po čemu se prepoznaje? | Er der noget, man kan kende den på?
C Sig ja, der står «Ikke min» på den!
R Da, na njemu [piše] «Nije moj»! | Ja, der står «Ikke min» på den!
A Ima nalepnicu sa medvedom.
B «På den» i lokativ: na njemu. Så «der står».
E Piše er «der står».
T #13 Ha! To nije baš pomoglo! | Ha! Det hjalp vist ikke!
C Sig, at det var din vens idé!
R To je bila ideja mog [druga]! | Det var min vens idé!
A Mladoženjina ideja!
B «Min vens» i genitiv: -og, -a.
E Drug bliver til druga.
T Poslaćemo ga na Vašu adresu čim stigne. | Vi sender den til Deres adresse, så snart den kommer.
C Spørg, hvornår det cirka bliver.
R [Kada] će to biti, otprilike? | Hvornår bliver det cirka?
A Kad će to otprilike biti? ; A kad otprilike? ; Kada mogu da ga očekujem?
B Spørgeordet først, så det lille ord for futur og «være» i grundform.
E Futur af «være»: će biti.
T #14 Najkasnije do ponoći. Koji je hotel? | Senest ved midnat. Hvilket hotel?
C Sig, at du hellere vil vente her.
R Radije bih da [sačekam] ovde. | Jeg vil hellere vente her.
A Mogu li da ga sačekam?
B Radije bih da + nutid: «jeg ville hellere».
E Sačekati er «vente, til det kommer».
T #15 To je pet sati! Idite, odmorite se. Zvaću Vas lično. | Det er fem timer! Tag af sted, og hvil Dem. Jeg ringer selv.
C Sig, at De redder et bryllup!
R Spasli ste [venčanje]! | De har reddet brylluppet!
A Vi ste anđeo!
B Høflig afsluttet datid + akkusativ.
E Venčanje er intetkøn: samme form.
Z Onda nazdravite i za mene! | Så skål også for mig!
! Čim stigne: efter «så snart» står det afsluttede verbum i nutid, også om fremtiden.

# b1-pokvaren-telefon | Telefon ne radi | Telefonen virker ikke | Serviser | trafika | Din telefon er faldet i vandet, og du er hos en reparatør. I siger De.
T Dobar dan. Šta nije u redu s telefonom? | Goddag. Hvad er der galt med telefonen?
C Sig, at den er faldet i vandet.
R [Pao] je u vodu. | Den er faldet i vandet.
A Upao je u vodu. ; Telefon je pao u vodu. ; Telefon mi je pao u vodu.
B Telefonen er hankøn. Retning: u + akkusativ.
E Pasti bliver i datid til pao og pala.
T #4 U kakvu vodu? Čistu, slanu? | Hvilken slags vand? Rent, salt?
C Sig i suppen!
R U [supu]! | I suppen!
A Pa … to je bila supa.
B U med akkusativ, for den faldt derned.
E Supa bliver til supu.
T #5 U supu?! To mi je prvi put! | I suppen?! Det er første gang for mig!
C Sig, at du ville tage et billede af den.
R Hteli smo da [slikamo] supu! | Vi ville tage et billede af suppen!
A Bila je lepa supa, za sliku!
B «Vi ville» er hteli smo da + nutid om «vi».
E Slikati er «at fotografere».
T Ljudi slikaju sve! Kad se to desilo? | Folk tager billeder af alt! Hvornår skete det?
C Sig i går aftes, og at den siden da ikke kan tændes.
R Sinoć, i od tada ne može da se [uključi]. | I går aftes, og siden da kan den ikke tændes.
A Sinoć. Od tada ne može da se uključi. ; Sinoć, i od tada neće da se uključi. ; Sinoć, i sad ne radi.
B «I går aftes» er ét ord. «Siden da» er od tada. «Tænde» er uključiti.
E Uključiti se er «tændes». Det modsatte er isključiti.
T #6 Da li ste ga stavili u pirinač? | Lagde De den i ris?
C Sig ja, det stod der på internettet.
R Jesmo, tako [piše] na internetu. | Ja, sådan står der på internettet.
A Da, celu noć!
B Kort ja om «vi». «Der står» er piše.
E Na internetu er lokativ.
T #7 Pirinač je za sarmu, ne za telefone! | Ris er til sarma, ikke til telefoner!
C Spørg, om I så har gjort det værre.
R Znači, samo smo [pogoršali] stvar? | Altså har vi kun gjort det værre?
A Joj! Da li je to loše?
B «Altså, kun har vi» + afsluttet datid.
E Pogoršati er «gøre værre».
T #8 Malo. Sad ima i pirinča u njemu. | Lidt. Nu er der også ris i den.
C Spørg, om der er håb.
R Ima li [nade]? | Er der håb?
A Može li da se spase?
B Ima li med genitiv: -e.
E Nada er «håb» og også et navn.
T Ima je, ali malo. Šta Vam je najvažnije? | Ja, men kun lidt. Hvad er vigtigst for Dem?
C Sig, at billederne er det vigtigste.
R Najvažnije su mi [slike]. | Det vigtigste for mig er billederne.
A Važne su mi samo slike. ; Najvažnije su mi fotografije. ; Slike su mi najvažnije.
B «Det vigtigste» er naj- + den højere grad. «For mig» er dativ: mi.
E Slike er subjekt i flertal, derfor su.
T #9 Nemate kopiju? | Har De ikke en kopi?
C Sig nej, du udsatte det hele tiden.
R Ne, stalno to [odlažem]. | Nej, det udskyder jeg hele tiden.
A Nemam. Znam, to je glupo!
B «Hele tiden» med uafsluttet nutid i jeg-form.
E Odlagati er «at udskyde».
T #10 Kao svi. Šta je na slikama? | Som alle andre. Hvad er der på billederne?
C Sig din datters første skridt. (Eller sig: et barns første skridt.)
R Prvi koraci jednog [deteta]. | Et barns første skridt.
A Cela porodica, i baka.
B «Et barns» er genitiv: -og og -eta.
E Dete bliver til deteta.
T #11 Onda moramo da ih spasimo! | Så må vi redde dem!
C Spørg, hvordan han gør det.
R Kako se to [radi]? | Hvordan gør man det?
A A kako ćete to uraditi?
B Se med verbet om én ting: «man gør».
E Radi se er «det gøres».
T #12 Otvorim ga, osušim, i molim se bogu. | Jeg åbner den, tørrer den og beder til Gud.
C Sig, at du også vil bede!
R I mi ćemo se [moliti]! | Vi beder også!
A Onda ćemo zajedno!
B «Også vi» + ćemo + se + grundformen.
E Moliti se er «at bede (til Gud)».
T #13 … Čekajte, nešto svetli! | … Vent, der er noget, der lyser!
C Spørg begejstret, om den virker.
R Radi?! [Vidite] li slike? | Virker den?! Kan De se billederne?
A Ne verujem! Da li su slike tu?
B Ét verbum som spørgsmål. Så høfligt «ser De» med li.
E Videti er «at se»: vidite.
T Vidim ih! Ostavite mi ga do sutra. I nemojte više jesti s telefonom! | Jeg kan se dem! Lad mig beholde den til i morgen. Og spis ikke med telefonen mere!
C Sig tak, og spørg, hvad det kommer til at koste.
R Hvala! Koliko će to da [košta]? | Tak! Hvad kommer det til at koste?
A Hvala. Koliko će koštati? ; Hvala vam! Koliko to košta? ; Hvala! Koliko će me to koštati?
B Spørgeordet, det lille ord for futur og så «koste».
E Futur kan også laves med će da + nutid: će da košta.
T #14 Ako ne uspem, ništa. Ako uspem, jednu supu! | Hvis det ikke lykkes, ingenting. Hvis det lykkes, en suppe!
C Sig, at du selv laver den, uden telefon i!
R [Skuvaću] Vam je, bez telefona! | Jeg koger den til Dem, uden telefon!
A Važi, ali bez telefona unutra!
B Fremtid i ét ord, «til Dem» i dativ, «den» i akkusativ. Bez med genitiv.
E Skuvati er «koge færdig».
Z Dogovoreno! Dođite sutra, i ponesite kašiku! | Aftalt! Kom i morgen, og tag en ske med!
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
T #4 Hm. A gde ste hodali u njima? | Hm. Og hvor har De gået i dem?
C Sig kun på arbejde og hjem.
R Samo na posao i [nazad]. | Kun på arbejde og tilbage.
A Samo po gradu.
B Na med akkusativ om retning. Så ét stedsord.
E Nazad er «tilbage».
T #5 Možda ih niste pravilno čuvali? | Måske har De ikke passet rigtigt på dem?
C Sig, at sko ikke må gå i stykker på syv dage.
R Cipele ne smeju da se pocepaju za [sedam] dana! | Sko må ikke gå i stykker på syv dage!
A Ali stare su samo nedelju dana!
B «Må ikke» er ne smeju da. «På syv dage» er za + tallet.
E Za sedam dana er «i løbet af syv dage».
T #6 Moram da pitam šefa. | Jeg skal spørge chefen.
C Sig, at du venter, og at du kender dine rettigheder.
R Čekam. Znam svoja [prava]. | Jeg venter. Jeg kender mine rettigheder.
A U redu, pozovite ga.
B Svoj bruges, når det er subjektets egne. Akkusativ flertal: -a.
E Pravo er «ret, rettighed»: prava.
T #7 … Šef kaže da možemo da ih popravimo. | … Chefen siger, at vi kan reparere dem.
C Spørg, hvor længe det tager.
R A koliko bi to [trajalo]? | Og hvor længe ville det tage?
A Koliko traje popravka?
B Kondicional om «det»: bi + intetkøn -lo.
E Trajati er «at vare».
T #8 Tri nedelje. | Tre uger.
C Sig, at du så ikke har nogen sko.
R Šta ću nositi tri [nedelje]? | Hvad skal jeg have på i tre uger?
A Ali nemam druge cipele! ; Tri nedelje je previše.
B Šta ću + grundform. Efter tri står -e.
E Nedelja er «uge»: tri nedelje.
T #9 Razumem Vas. Da sam na Vašem mestu, i ja bih se ljutila. | Jeg forstår Dem. Hvis jeg var i Deres sted, ville jeg også være vred.
C Sig, at du ikke er vred på hende, kun på skoene.
R Ne ljutim se na [Vas], samo na cipele! | Jeg er ikke vred på Dem, kun på skoene!
A Vi niste krivi!
B Ljutiti se na har akkusativ.
E Vas er akkusativ af Vi.
T #10 Ha, hvala! Ljudi to često zaborave. | Ha, tak! Det glemmer folk tit.
C Spørg, hvilke andre muligheder der er.
R Koje još [mogućnosti] ima? | Hvilke andre muligheder er der?
A Šta još može?
B «Hvilke ellers» i hunkøn flertal: koje još.
E Mogućnost er hunkøn: mogućnosti.
T Možemo da ih zamenimo ili da Vam vratimo novac. | Vi kan bytte dem eller give Dem pengene tilbage.
C Sig, at du helst vil have pengene tilbage.
R [Radije] bih novac nazad. | Jeg vil hellere have pengene tilbage.
A Vratite mi novac, molim vas. ; Više volim da mi vratite novac. ; Novac nazad, molim vas.
B «Hellere» er radije. Det lille ord for «jeg ville» står lige efter.
E Radije bih er «jeg vil hellere». Uden flere verber viser det ikke kønnet.
T Može i to. Potpišite ovde. | Det kan også lade sig gøre. Skriv under her.
C Sig tak for hjælpen.
R Hvala Vam na [pomoći]. | Tak for hjælpen.
A Hvala na pomoći. ; Hvala vam puno na pomoći. ; Hvala lepo na pomoći.
B «Tak for» er hvala na + lokativ.
E Pomoć er hunkøn på konsonant: lokativ pomoći.
T #11 Nema na čemu. Da li da pogledate i nove? | Det var så lidt. Vil De også se på nogle nye?
C Sig ja, men nogle, der holder længere end en uge!
R Da, ali koje traju duže od [nedelju] dana! | Ja, men nogle, der holder længere end en uge!
A Može, ako su jače!
B «Som» er koje. Nedelju dana er et fast udtryk.
E Nedelju dana er «en uge», også efter od.
T #12 Ove su domaće, kožne. Nosim ih već pet godina. | De her er serbiske, i læder. Jeg har haft mine i fem år.
C Spørg, om hun har dem på lige nu.
R Da li su to te na Vašim [nogama]? | Er det dem, De har på fødderne?
A Te koje sada nosite?
B Na med lokativ flertal: -im og -ama.
E Noge bliver til nogama.
T #13 Jesu! Izgledaju kao nove, zar ne? | Ja! De ser ud som nye, ikke?
C Sig ja, og at du vil prøve dem.
R Da! Mogu li da ih [probam]? | Ja! Må jeg prøve dem?
A Stvarno! Imate li četrdeset jedan?
B «Må jeg» + da + «dem» + verbet i jeg-form.
E Probati er «at prøve».
T #14 Naravno. I dajem Vam popust, zbog neprijatnosti. | Selvfølgelig. Og jeg giver Dem rabat på grund af besværet.
C Sig, at det er meget fair.
R To je veoma [pošteno]. | Det er meget fair.
A Hvala, to je lepo od Vas!
B «Det er meget» og et ord på -o.
E Pošteno er «fair, ærligt».
Z Nema na čemu. A račun čuvajte kao zlato! | Det var så lidt. Og pas på kvitteringen som guld!
! Račun er både «regning», «kvittering» og «konto».

# b1-zatvoren-put | Put je zatvoren | Vejen er spærret | Policajka | pruga | Du kører i bil med en ven, og en betjent standser jer. I siger De.
T Dobar dan. Ovuda ne možete dalje. | Goddag. I kan ikke køre videre ad den her vej.
C Spørg, hvad der er sket.
R Dobar dan. Šta se [desilo]? | Goddag. Hvad er der sket?
A Šta se desilo? ; Šta se dogodilo? ; Dobar dan, zašto?
B «Ske» er desiti se. «Hvad» er intetkøn, og je falder væk efter se.
E Šta er intetkøn: desilo. Dogoditi se betyder det samme.
T #4 Drvo je palo na put. | Et træ er faldet ned over vejen.
C Spørg, om nogen er kommet til skade.
R Da li je neko [povređen]? | Er nogen kommet til skade?
A Je li neko povređen? ; Nadam se da su svi dobro!
B «Nogen» tager hankøn: je + et ord uden endelse.
E Povređen er «kommet til skade».
T #5 Srećom, nije. Samo jedna ovca se uplašila. | Heldigvis ikke. Kun et får blev forskrækket.
C Spørg, hvor længe man skal vente.
R Koliko će se [čekati]? | Hvor længe skal man vente?
A A koliko treba da čekamo?
B Fremtid med se: «der vil blive ventet».
E Čekati står i grundform efter će se.
T Ne znam. Čekamo radnike sa testerom. | Det ved jeg ikke. Vi venter på arbejderne med motorsaven.
C Spørg, om der er en anden vej til Zlatibor.
R Da li [postoji] drugi put do Zlatibora? | Findes der en anden vej til Zlatibor?
A Ima li drugog puta do Zlatibora? ; Postoji li drugi put do Zlatibora? ; Kako drugačije da stignemo do Zlatibora?
B «Findes der» er postojati i nutid, og vejen er subjekt. «Til» er do + genitiv.
E Postojati er «findes»: postoji. Med ima ville der stå genitiv.
T #6 Postoji. Da li poznajete ovaj kraj? | Ja. Kender De egnen her?
C Sig nej, og at navigationen ikke virker.
R Ne, a navigacija ne [radi]. | Nej, og navigationen virker ikke.
A Ne baš. Nemamo ni signal.
B A forbinder. Verbet er om én ting.
E Radi er «virker».
T Onda slušajte: vratite se do mosta, pa levo kroz selo. | Så hør her: kør tilbage til broen og så til venstre gennem landsbyen.
C Spørg, hvor meget længere det er.
R Koliko je to [duže]? | Hvor meget længere er det?
A A koliko je to duže? ; Koliko duže traje? ; Koliko je taj put duži?
B «Længere» er den højere grad af dug. Efter to står det i intetkøn.
E Dug, duži, og i intetkøn duže.
T #7 Dvadesetak minuta. Put je uzak. | En tyve minutters tid. Vejen er smal.
C Spørg, om den er asfalteret.
R Da li je [asfaltiran]? | Er den asfalteret?
A A kakav je put? Loš?
B Passiv form i hankøn, for vejen er hankøn.
E Asfaltiran ligner det danske ord.
T #8 Uglavnom. Posle crkve počinje makadam. | For det meste. Efter kirken begynder en grusvej.
C Spørg, om jeres lille bil kan klare det.
R Može li naš mali auto tamo da [prođe]? | Kan vores lille bil komme igennem dér?
A Da li će naš auto moći?
B «Kan» + li + subjektet + da + afsluttet verbum.
E Proći er «at komme igennem»: prođe.
T #9 Može, ako ne žurite. Pazite i na krave! | Ja, hvis I ikke har travlt. Pas også på køerne!
C Spørg, om køerne går på vejen.
R Zar [hodaju] po putu? | Går de på vejen?
A Krave na putu?
B Zar viser overraskelse. Po har lokativ.
E Hodati er «at gå»: hodaju.
T #10 One misle da je put njihov! | De tror, at vejen er deres!
C Sig, at I er på vej til en vens fødselsdag.
R Idemo drugu na [rođendan], kasnimo! | Vi skal til en vens fødselsdag, vi er sent på den!
A A mi kasnimo na rođendan!
B «Til en ven» i dativ, na med akkusativ.
E Rođendan er «fødselsdag».
T #11 Javite mu da kasnite, ali na parkingu, ne dok vozite! | Giv ham besked om, at I er forsinket, men på parkeringspladsen, ikke mens I kører!
C Sig selvfølgelig, din ven skriver beskeden.
R Naravno, suvozač će [pisati]! | Selvfølgelig, passageren skriver!
A Ja vozim, a prijatelj piše.
B «Den, der sidder ved siden af føreren» + će + grundform.
E Suvozač er «passageren på forsædet».
T #12 Odlično. Usput, u selu se prodaje najbolji sir. | Fint. Og for resten sælger de den bedste ost i landsbyen.
C Spørg, hvor man køber den.
R Gde se [kupuje]? | Hvor køber man den?
A Kod koga? ; Super! Gde?
B Se + verbet om én ting: «man køber».
E Kupuje se er «man køber».
T #13 Kod Radmile, zelena kapija. Recite da Vas šalje Vesna. | Hos Radmila, den grønne port. Sig, at Vesna har sendt jer.
C Sig, at det er jeres gave, og at hun har reddet jer.
R Hvala! To će biti [poklon] za druga! | Tak! Det bliver gaven til vores ven!
A Odlično, nemamo poklon!
B Fremtid: to će biti + grundform.
E Poklon er «gave».
T #14 Eto, svako zlo za neko dobro! | Dér kan I se, intet er så galt, at det ikke er godt for noget!
C Spørg, om I skal hilse Radmila.
R Da li da je [pozdravimo]? | Skal vi hilse hende?
A Pozdravićemo Radmilu!
B Da li da + «hende» + verbet om «vi».
E Pozdraviti er «at hilse»: pozdravimo.
T #15 Obavezno! I uzmite stariji sir, bolji je. | Endelig! Og tag den gamle ost, den er bedre.
C Sig, at du skriver det ned.
R [Zapisujemo]: zelena kapija, stari sir! | Vi skriver det ned: grøn port, gammel ost!
A Važi, stari sir!
B Uafsluttet nutid: vi er i gang med det.
E Zapisivati er «at skrive ned».
T Sjajno! Vozite polako, krave nemaju kočnice! | Fint! Kør langsomt, køerne har ingen bremser!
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
T #4 Znam. Ali ovde ne mogu da spavam od tramvaja. | Det ved jeg. Men her kan jeg ikke sove for sporvognen.
C Sig, at hanen på landet er værre!
R Na selu te budi [petao]! | På landet vækker hanen dig!
A Petao je gori od tramvaja!
B Stedet først, så «dig» og verbet og til sidst, hvem der gør det.
E Petao er «hane».
T #5 Petao bar ne radi vikendom! | Hanen arbejder i det mindste ikke i weekenden!
C Sig, at hanen ikke ved, at det er søndag!
R Petao ne zna da je [nedelja]! | Hanen ved ikke, at det er søndag!
A Radi, radi! Svaki dan!
B Ne zna da + nutid. Dagen i grundform.
E Nedelja er både «søndag» og «uge».
T #6 Ha! Od čega bih tamo živela, to je pitanje. | Ha! Hvad skulle jeg leve af dér, det er spørgsmålet.
C Spørg, hvilket arbejde hun har tænkt på.
R A na koji posao si [mislila]? | Og hvilket arbejde har du tænkt på?
A Šta bi tamo radila?
B Misliti na har akkusativ. Datid om en kvinde: si og -la.
E Mislila er hunkøn, fordi Jovana er en kvinde.
T Mogu da radim od kuće. Treba mi samo internet. | Jeg kan arbejde hjemmefra. Jeg har kun brug for internet.
C Spørg, om hun ikke ville savne vennerne.
R Zar ti ne bi [nedostajali] prijatelji? | Ville du ikke savne vennerne?
A A prijatelji? Zar ti ne bi nedostajali? ; Da li bi ti nedostajali prijatelji? ; Zar ti neće nedostajati prijatelji?
B De, man savner, er subjekt i flertal. Den, der savner, står i dativ. Nægtet kondicional: ne bi.
E Nedostajati: vennerne «mangler dig», derfor nedostajali.
T Nedostajali bi, ali mogu da dolaze vikendom. | Jo, men de kan komme i weekenderne.
C Sig, at hun har ret, og at du i hvert fald kommer.
R U pravu si. Ja sigurno [dolazim]! | Du har ret. Jeg kommer helt sikkert!
A Imaš pravo. Ja sigurno dolazim! ; U pravu si. Ja ću sigurno doći. ; U pravu si, ja dolazim sigurno!
B «Have ret» er biti u pravu. Nutid kan bruges om planer.
E Dolazim i nutid kan handle om fremtiden ligesom på dansk.
T #7 Samo me internet brine. Da li ga tamo uopšte ima? | Det er kun internettet, der bekymrer mig. Er der overhovedet internet dér?
C Sig, at hun må spørge ejeren.
R To [pitaj] vlasnika kuće. | Spørg ejeren af huset om det.
A Nemam pojma, moraš da pitaš!
B «Det» + bydeform + den, man spørger, i akkusativ.
E Pitaj er bydeform af pitati.
T #8 Pitala sam. Kaže: «Ima, kad ne pada kiša.» | Jeg har spurgt. Han siger: «Ja, når det ikke regner.»
C Grin, og spørg, hvor tit det regner.
R A koliko [često] pada kiša? | Og hvor tit regner det?
A Ha! Znači, leti ima interneta!
B «Hvor tit» er koliko često. Regnen «falder» på serbisk.
E Često er «tit, ofte».
T #9 Bolje ne pitaj! A od voza ima petnaest kilometara, i autobus ide dvaput dnevno. | Spørg hellere ikke! Og fra toget er der femten kilometer, og bussen kører to gange om dagen.
C Sig, at hun så har brug for en bil.
R Onda ti [treba] auto. | Så har du brug for en bil.
A Bez auta neće ići!
B «Dig» i dativ + treba + tingen i grundform.
E Treba mi, treba ti: «jeg, du har brug for».
T #10 Ili magarac! Kuća ima i štalu. | Eller et æsel! Huset har også en stald.
C Spørg, hvor stort huset er.
R A [kolika] je kuća? | Og hvor stort er huset?
A Štala! A kuća, je li velika?
B «Hvor stor» i hunkøn + je.
E Kolika spørger om størrelse: kuća er hunkøn.
T #11 Tri sobe, bašta, i orah ispred vrata. | Tre værelser, have og et valnøddetræ foran døren.
C Sig, at det lyder som et postkort.
R Zvuči kao sa [razglednice]! | Det lyder som taget fra et postkort!
A Kao u snu!
B «Det lyder som» er zvuči kao. Sa har genitiv: -e.
E Razglednica er «postkort».
T #12 Da, samo krov malo prokišnjava. | Ja, kun taget er lidt utæt.
C Sig, at hun skal tage derud en weekend først.
R Prvo [provedi] tamo jedan vikend! | Tilbring først en weekend dér!
A Probaj prvo nekoliko dana!
B Bydeform af «tilbringe» + sted + tid i akkusativ.
E Provesti er «at tilbringe»: provedi.
T #13 Pametno! Hoćeš li sa mnom? | Klogt! Vil du med?
C Sig ja, hvis taget holder.
R Hoću, ako krov [izdrži]! | Ja, hvis taget holder!
A Naravno, i nosim kišobran!
B «Hvis» er ako med nutid af et afsluttet verbum.
E Izdržati er «at holde til, klare».
T Dogovoreno! Ti kopaš baštu, ja kuvam. | Aftalt! Du graver haven, jeg laver mad.
C Sig, at I så hellere må bytte.
R Hajde bolje da se [zamenimo]! | Lad os hellere bytte!
A Bolje da se zamenimo! ; A da se zamenimo? ; Može, ali da se zamenimo!
B «Lad os» er hajde da. «Bytte med hinanden» har se med.
E Zameniti se er «bytte plads eller rolle»: zamenimo.
T #14 Ne znaš da kuvaš ili ne voliš da kopaš? | Kan du ikke lave mad, eller kan du ikke lide at grave?
C Sig, at din suppe er god, men din ryg er dårlig!
R Supa mi je dobra, ali [leđa] su loša! | Min suppe er god, men ryggen er dårlig!
A Kuvam odlično! A leđa me bole.
B «Min» med mi. Ryggen er flertal: su og -a.
E Leđa er altid flertal, intetkøn.
Z Ha! Znala sam da ćeš to reći. | Ha! Jeg vidste, du ville sige det.
! Vikendom er «i weekenderne»: instrumentalis om noget, der gentager sig.

# b1-telefoni | Telefoni za stolom | Telefoner ved bordet | Gospođa Nada | pljeskavica | Gospođa Nada synes, at alle sidder med deres telefon. I siger De.
T Pogledajte ih! Niko ni s kim ne priča. | Se dem! Ingen taler med nogen.
C Sig, at hun har ret, og at det er blevet en vane.
R U pravu ste, to je postala [navika]. | De har ret, det er blevet en vane.
A Imate pravo, to je postala navika. ; Slažem se, to je postala navika. ; U pravu ste. Postala je to navika.
B Høfligt «du har ret»: u pravu ste. «Blive» er postati, og det retter sig efter vanen.
E Navika er hunkøn, derfor postala.
T #4 Navika! Kod nas se to zvalo nevaspitanje! | En vane! Hos os hed det uopdragenhed!
C Spørg, hvordan det var hos hende derhjemme.
R A kako je bilo kod Vas u [detinjstvu]? | Og hvordan var det hos Dem i barndommen?
A Kako je bilo kad ste bili mali?
B Kod har genitiv. «I barndommen» er lokativ: -u.
E Detinjstvo er «barndom».
T #5 Otac je pričao, a mi smo slušali. Čak i kad je bilo dosadno! | Far fortalte, og vi lyttede. Selv når det var kedeligt!
C Spørg, hvad han fortalte om.
R O čemu je [pričao]? | Hvad fortalte han om?
A Šta je najviše pričao?
B «Hvad om» er o čemu: lokativ. Datid om en mand.
E Pričati er «at fortælle, tale».
T #6 O ratu, o konjima i o komšijama. | Om krigen, om heste og om naboerne.
C Sig, at naboerne stadig er det bedste emne!
R Komšije su i danas najbolja [tema]! | Naboerne er stadig det bedste emne!
A O komšijama i mi pričamo!
B «Også i dag» er i danas. «Det bedste» er hunkøn her.
E Tema er «emne», hunkøn.
T #7 Ha! Istina! Ali bar smo se gledali u oči. | Ha! Det er sandt! Men vi så i det mindste hinanden i øjnene.
C Sig, at du forstår hende godt.
R Potpuno Vas [razumem]. | Jeg forstår Dem helt og holdent.
A Da, to nedostaje.
B «Helt» + «Dem» i akkusativ + verbet i jeg-form.
E Razumeti har akkusativ.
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
T #8 Može … ali samo pogledajte ovo! Naš unuk ispred škole. | Ja … men se lige det her! Vores barnebarn foran skolen.
C Sig, at han ligner hende.
R [Liči] na Vas! | Han ligner Dem!
A Ima Vaše oči!
B «Ligne» er ličiti na med akkusativ.
E Liči er nutid om én person.
T #9 Svi to kažu! A ovo je njegov hrčak. | Det siger alle! Og det her er hans hamster.
C Grin, og spørg, om hamsteren også ligner hende.
R Da li i [hrčak] liči na Vas? | Ligner hamsteren også Dem?
A Ha! I on ima Vaše oči?
B Da li + «også» + subjektet + verbet.
E Hrčak er «hamster».
T #10 Bezobrazluk! Ali imamo iste obraze. | Sikke en frækhed! Men vi har de samme kinder.
C Spørg, hvor tit hun får billeder.
R Koliko [slika] dobijate dnevno? | Hvor mange billeder får De om dagen?
A Šalje li Vam slike svaki dan?
B Koliko har genitiv flertal: uden endelse.
E Slika bliver til slika i genitiv flertal.
T #11 Bar deset! Gledam ih i za vreme ručka. | Mindst ti! Jeg ser på dem også under frokosten.
C Sig, at hun så også sidder med telefonen ved bordet!
R Znači, i Vi ste za stolom s [telefonom]! | Så De sidder også ved bordet med telefonen!
A A-ha! I Vi gledate telefon za ručkom!
B «Altså» er znači. S har instrumentalis: -om.
E Telefon bliver til telefonom.
T #12 Uh … uhvatili ste me! To je nešto drugo. | Uh … De fangede mig! Det er noget andet.
C Foreslå en regel, der gælder for alle.
R Hajde da napravimo [pravilo] za sve! | Lad os lave en regel for alle!
A Ista pravila za sve!
B «Lad os» er hajde da. Det, man laver, i akkusativ.
E Pravilo er «regel», intetkøn.
T #13 Kakvo pravilo? | Hvilken regel?
C Sig, at den, der først tager telefonen, vasker op.
R Ko prvi [uzme] telefon, pere sudove! | Den, der først tager telefonen, vasker op!
A Telefoni ostaju u torbi!
B «Den, der» er ko + nutid af et afsluttet verbum.
E Uzeti er «at tage»: uzme.
T Odlično! Recite Vi njima, mene ne slušaju. | Udmærket! Sig De det til dem, mig hører de ikke på.
C Sig, at I prøver det med det samme.
R Dobro, [probaćemo] odmah. | Godt, vi prøver med det samme.
A Važi, probaćemo odmah. ; Dobro, odmah ćemo probati. ; Može, hajde da probamo odmah.
B Futur for «vi» skrives sammen med verbet, når det står først i sætningen.
E Probati: proba- + -ćemo.
T #14 Ne vredi! Slušaju samo kad hoće novac. | Det nytter ikke! De hører kun efter, når de vil have penge.
C Foreslå at tage wifi-koden!
R [Promenite] im lozinku za internet! | Skift deres kode til internettet!
A Isključite internet na sat!
B Høflig bydeform + «dem» i dativ + akkusativ.
E Promeniti er «at skifte».
T #15 Genijalno! Ali ne znam kako se to radi. | Genialt! Men jeg ved ikke, hvordan man gør.
C Sig, at du hjælper hende efter kagen.
R Pomoći ću Vam posle [kolača]. | Jeg hjælper Dem efter kagen.
A Pokazaću Vam, lako je!
B «Hjælpe» har dativ: Vam. Posle har genitiv.
E Kolač er «kage»: kolača.
Z A posle večere da mi pokažete kako se šalje ona slika što se smeje. | Og efter middagen viser De mig, hvordan man sender det billede, der griner.
! U moje vreme er «i min tid». Det hører man tit fra ældre.

# b1-prevoz | Autom ili biciklom? | I bil eller på cykel? | Petar | drvored | Petar kører i bil på arbejde hver dag og klager over køen.
T Opet sam stajao u gužvi ceo sat! | Jeg holdt i kø en hel time igen!
C Spørg, hvorfor han ikke cykler.
R Zašto ne ideš [biciklom]? | Hvorfor cykler du ikke?
A A zašto ne voziš bicikl? ; Zašto ne voziš bicikl? ; Što ne ideš biciklom?
B Transportmidlet står i instrumentalis uden præposition.
E Ići biciklom er «cykle»: instrumentalis -om.
T #4 Prvo, lenj sam. Drugo, nemam kondiciju. | For det første er jeg doven. For det andet har jeg ingen kondition.
C Sig, at konditionen kommer af sig selv.
R Kondicija dolazi [sama]! | Konditionen kommer af sig selv!
A Kondicija dolazi brzo!
B Subjektet først, så verbet og «selv» i hunkøn.
E Sama er «selv» i hunkøn.
T Treće, po ovom saobraćaju? To je opasno. | For det tredje, i den her trafik? Det er farligt.
C Sig, at der i Danmark er cykelstier næsten overalt.
R U Danskoj skoro svuda ima [biciklističkih] staza. | I Danmark er der cykelstier næsten overalt.
A U Danskoj ima biciklističkih staza skoro svuda. ; Kod nas skoro svuda ima biciklističkih staza. ; U Danskoj postoje biciklističke staze skoro svuda.
B «Overalt» er svuda. Efter ima om en mængde står genitiv flertal.
E Genitiv flertal: tillægsordet på -ih, staza på -a.
T #5 Da, a ovde vozači ne gledaju! | Ja, og her ser bilisterne sig ikke for!
C Spørg, om han selv ser sig for.
R A da li ti [gledaš]? | Og ser du dig for?
A Ti si takođe vozač!
B Ti nævnes for at lægge tryk på «du».
E Gledaš er «du ser, du kigger».
T #6 Ja? Pa … uglavnom. A ima i rupa na putu. | Jeg? Tja … for det meste. Og der er også huller i vejen.
C Sig, at der er en cykelsti langs Sava.
R Ali pored Save ima [staza]! | Men langs Sava er der en sti!
A Kraj reke nema automobila!
B Pored har genitiv. «Der er» er ima.
E Staza er «sti».
T #7 Ima, ali moja kancelarija nije kraj Save! | Ja, men mit kontor ligger ikke ved Sava!
C Spørg, hvor langt der er til arbejde.
R Koliko je [daleko] posao? | Hvor langt væk er arbejdet?
A Koliko kilometara imaš do posla?
B «Hvor langt» er koliko daleko, og je står på plads to.
E Daleko er «langt væk».
T #8 Četiri kilometra. | Fire kilometer.
C Sig forbløffet, at han brugte en time på fire kilometer!
R Četiri kilometra za [sat] vremena?! | Fire kilometer på en time?!
A Peške bi bilo brže!
B Efter četiri står -a. «På en time» er za sat vremena.
E Sat vremena er «en time».
T #9 Kad tako kažeš, zvuči glupo. | Når du siger det sådan, lyder det dumt.
C Sig, at det også er dyrt.
R I skupo! Koliko plaćaš [parking]? | Og dyrt! Hvor meget betaler du for parkering?
A I benzin je skup!
B «Betale» tager akkusativ uden præposition på serbisk.
E Parking er «parkering».
T #10 Ne pitaj! Za te pare bih kupio bicikl svake godine. | Spørg ikke! For de penge kunne jeg købe en cykel hvert år.
C Sig, at det er svaret!
R Eto, sam si [rekao]! | Dér kan du se, du sagde det selv!
A Eto odgovora!
B «Selv» er sam + si + datid om en mand.
E Reći er «at sige»: rekao.
T Lako je vama, tamo je sve ravno! | I har det nemt, der er alt fladt!
C Sig, at det er sandt, men at det blæser hele tiden.
R Istina, ali stalno [duva] vetar. | Det er sandt, men det blæser hele tiden.
A To je istina, ali stalno duva vetar. ; Jeste, ali kod nas stalno duva vetar. ; Tačno, ali vetar stalno duva.
B «Det blæser» siges med vinden som subjekt. «Hele tiden» er stalno.
E Duvati er «blæse»: vetar duva.
T #11 Vetar! A uzbrdo? Beograd ima više brda nego Rim! | Vind! Og op ad bakke? Beograd har flere bakker end Rom!
C Foreslå en elcykel.
R Za to postoje [električni] bicikli. | Til det findes der elcykler.
A Kupi električni bicikl!
B «Der findes» er postoje i flertal. To ord i hankøn flertal.
E Električni er «elektriske».
T #12 To je varanje! | Det er snyd!
C Sig, at en bil også har motor!
R A tvoj auto [nema] motor? | Og din bil har ingen motor?
A I auto ima motor!
B «Ikke har» er ét ord: nema.
E Nema er «har ikke».
T #13 Hm. A direktori, da li i oni voze bicikl? | Hm. Og direktørerne, cykler de også?
C Sig ja, også ministre.
R Da, i [ministri]! | Ja, også ministre!
A Svi, čak i ministri!
B «Også» er i. Flertal af mænd på -i.
E Ministar mister a i flertal: ministri.
T #14 Imaš odgovor na sve. Šta ako mi ga ukradu? | Du har svar på alt. Hvad hvis den bliver stjålet?
C Sig, at han skal købe en god lås.
R Kupi dobar [katanac]. | Køb en god lås.
A Dva katanca i miran san!
B Bydeform + tingen i akkusativ, hankøn.
E Katanac er «hængelås».
T #15 Ma dobro. A košulja? Doći ću sav mokar. | Ja ja. Og skjorten? Jeg kommer jo helt våd.
C Sig, at man kan have en ren med i tasken.
R Ponesi [čistu] u torbi. | Tag en ren med i tasken.
A Presvučeš se na poslu!
B Bydeform + «en ren» i akkusativ: -u.
E Čistu følger košulja.
T Dobro, probaću. Ali samo ako ne pada kiša. | Okay, jeg prøver. Men kun hvis det ikke regner.
C Sig, at der ikke er dårligt vejr, kun forkert tøj.
R Ne postoji loše vreme, samo [pogrešna] odeća. | Der findes ikke dårligt vejr, kun forkert påklædning.
A Nema lošeg vremena, samo loša odeća. ; Ne postoji loše vreme, već samo loša odeća. ; Ne postoji loše vreme, samo loša odeća.
B «Der findes ikke» er ne postoji. «Tøj» er hunkøn ental på serbisk.
E Odeća er hunkøn ental: pogrešna.
Z To je rekao neko ko nije bio u Beogradu u januaru. | Det har en sagt, som ikke har været i Beograd i januar.
! Košava er navnet på den kolde vind, der blæser i Beograd om efteråret og vinteren.

# b1-turisti | Previše turista? | For mange turister? | Taksista | autoput | Taxachaufføren spørger, hvad du synes om byen. I siger De.
T I, kako Vam se sviđa Beograd? | Nå, hvad synes De om Beograd?
C Sig, at folk er venlige, og at byen aldrig sover.
R Ljudi su ljubazni, a grad nikad ne [spava]. | Folk er venlige, og byen sover aldrig.
A Sviđa mi se. Ljudi su ljubazni, a grad nikad ne spava. ; Ljudi su ljubazni i grad nikad ne spava. ; Veoma! Ljudi su ljubazni, a grad nikad ne spava.
B «Folk» er flertal. «Aldrig» kræver også nægtelse ved verbet.
E Dobbelt nægtelse: nikad ne spava.
T #4 Nikad ne spava, ni moj komšija! Odakle ste? | Den sover aldrig, og det gør min nabo heller ikke! Hvor er De fra?
C Sig fra Danmark, og at du er her i ti dage.
R Iz Danske. Ostajemo [deset] dana. | Fra Danmark. Vi bliver i ti dage.
A Iz Danske, na odmoru!
B Iz har genitiv. Hvor længe: bare tal + dana.
E Efter deset står genitiv flertal: dana.
T #5 Danska! Imao sam jednog Danca prošle nedelje. Ostavio je kišobran. | Danmark! Jeg havde en dansker i sidste uge. Han glemte sin paraply.
C Sig, at det er typisk!
R To je [tipično] za nas! | Det er typisk for os!
A Ha! Bez kišobrana ne idemo nigde!
B «Det er» + et ord på -o. Za har akkusativ.
E Tipično ligner det danske ord.
T #6 Šta ste već videli? | Hvad har De allerede set?
C Sig Kalemegdan, og at I for vild i Zemun.
R Kalemegdan, a u Zemunu smo se [izgubili]. | Kalemegdan, og i Zemun for vi vild.
A Zemun! Tamo smo se izgubili.
B A stiller to ting op. Datid om «vi» med se.
E Izgubiti se er «at fare vild».
T #7 Odlično! Zemun se samo tako i upoznaje. | Udmærket! Det er sådan, man lærer Zemun at kende.
C Spørg, hvor de lokale spiser.
R Gde [jedu] domaći ljudi? | Hvor spiser de lokale?
A A gde Vi jedete?
B Gde + verbet om «de» + hvem.
E Domaći ljudi er «de lokale».
T #8 Kod moje žene! Ali može i «Kod Steve», iza pijace. | Hos min kone! Men «Kod Steve» bag markedet går også an.
C Sig tak, og spørg, om det er dyrt.
R Hvala! Da li je tamo [skupo]? | Tak! Er det dyrt dér?
A Super! A cene?
B Da li je + sted + et ord på -o.
E Skupo er «dyrt».
T #9 Još nije. Turisti ga nisu našli! | Ikke endnu. Turisterne har ikke fundet det!
C Lov, at du ikke siger det til nogen.
R Nikome [nećemo] reći! | Vi siger det ikke til nogen!
A To će ostati tajna!
B Dobbelt nægtelse: nikome … nećemo.
E Nećemo er «vi vil ikke».
T Hvala! Ali nije sve lepo: kirije su porasle zbog turista. | Tak! Men ikke alt er godt: huslejerne er steget på grund af turisterne.
C Sig, at det er det samme i København.
R Isto je i u [Kopenhagenu]. | Det er det samme i København.
A I u Kopenhagenu je isto. ; Tako je i u Kopenhagenu. ; U Kopenhagenu je isto.
B «Det samme» er isto. «Også i» er i u + lokativ.
E Lokativ i hankøn: -u.
T #10 Moja ćerka plaća sobu kao nekad ceo stan! | Min datter betaler for et værelse, hvad man engang gav for en hel lejlighed!
C Spørg, hvor hun bor.
R A gde [stanuje]? | Og hvor bor hun?
A U kom kraju živi?
B Ét spørgeord og verbet om «hun».
E Stanovati er «at bo».
T #11 Na Dorćolu. Sve same iznajmljene sobe za turiste. | I Dorćol. Ikke andet end værelser til turister.
C Indrøm, at I også bor i sådan et.
R Uh … i mi smo u jednom takvom [stanu]. | Uh … vi bor også i sådan en lejlighed.
A I mi živimo u takvoj sobi …
B U med lokativ: -om og -u.
E Stan bliver til stanu.
T #12 Ne ljutim se na vas! Zakon treba da se menja. | Jeg er ikke vred på jer! Det er loven, der skal laves om.
C Spørg, hvad han ville gøre.
R Šta biste Vi [promenili]? | Hvad ville De lave om?
A A šta Vi predlažete?
B Høflig kondicional: biste + -li.
E Promeniti er «at ændre».
T Ne znam! Jer, s druge strane, ja živim od turista. | Det ved jeg ikke! For på den anden side lever jeg af turisterne.
C Sig, at det vigtigste er at finde en balance.
R Najvažnije je [naći] ravnotežu. | Det vigtigste er at finde en balance.
A Važno je naći ravnotežu. ; Najvažnije je da se nađe ravnoteža. ; Treba naći ravnotežu.
B «Det vigtigste er» + grundform, når man taler i almindelighed.
E Efter važno je og najvažnije je kan man bruge grundform: naći.
T #13 Ravnotežu, da. I dobar parking! | En balance, ja. Og en god parkeringsplads!
C Spørg, hvor længe han har kørt taxa.
R Koliko dugo [vozite] taksi? | Hvor længe har De kørt taxa?
A Da li dugo vozite?
B Nutid om noget, der stadig står på.
E Voziti er «at køre»: vozite.
T #14 Trideset dve godine. Vozio sam i jednu nevestu, kasnila je dva sata! | Toogtredive år. Jeg har også kørt en brud, hun kom to timer for sent!
C Spørg, om gommen ventede.
R Da li je mladoženja [čekao]? | Ventede gommen?
A I? Da li su se venčali?
B Mladoženja ender på -a, men er en mand: -o.
E Čekao er hankøn.
T #15 Čekao je! Sad imaju troje dece i svi se voze sa mnom. | Det gjorde han! Nu har de tre børn, og de kører alle med mig.
C Sig, at han burde skrive en bog.
R Treba da [napišete] knjigu! | De burde skrive en bog!
A Kakva lepa priča!
B «De bør» er treba da + afsluttet verbum.
E Napisati er «at skrive færdig».
T Knjigu? Možda! Evo, stigli smo. | En bog? Måske! Sådan, vi er fremme.
C Sig tak for samtalen, og at han kan beholde byttepengene.
R Hvala na razgovoru. [Zadržite] kusur! | Tak for snakken. Behold resten!
A Hvala na razgovoru, kusur je vaš. ; Hvala, bilo je lepo razgovarati. Zadržite kusur. ; Hvala vam na razgovoru! U redu je, zadržite kusur.
B «Tak for» er hvala na + lokativ. Høflig bydeform: -ite.
E Zadržati er «beholde»: zadržite.
Z Hvala Vama! Uživajte u gradu. | Selv tak! Nyd byen.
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
T #4 Oko gluposti … i oko nečega važnog. | Om noget dumt … og om noget vigtigt.
C Bed hende sætte sig og fortælle.
R Sedi i [ispričaj] mi sve. | Sæt dig, og fortæl mig det hele.
A Hajde, pričaj polako.
B To bydeformer med i imellem.
E Ispričati er «at fortælle til ende».
T Zaboravila je mamin rođendan. Opet! | Hun glemte mors fødselsdag. Igen!
C Sig, at hun måske har for meget at lave.
R Možda ima previše [posla]. | Måske har hun for meget at lave.
A Možda ima mnogo posla. ; Možda je imala previše posla. ; Možda ima previše obaveza.
B «Måske» er možda. «For meget» er previše + genitiv.
E Previše har genitiv: posla.
T #5 Opet! Prošle godine je poslala poruku u jedanaest uveče! | Igen! Sidste år sendte hun en besked klokken elleve om aftenen!
C Spørg, hvad jeres mor sagde.
R A šta je mama [rekla]? | Og hvad sagde mor?
A Da li se mama ljuti?
B Datid om en kvinde: je og -la.
E Reći er «at sige»: rekla.
T #6 Mama? «Nema veze, sine.» A onda je plakala u kuhinji. | Mor? «Det gør ikke noget, skat.» Og så græd hun i køkkenet.
C Sig, at det er trist.
R Uh, to je baš [tužno]. | Uh, det er virkelig trist.
A Jadna mama!
B «Det er virkelig» er to je baš + et ord på -o.
E Tužno er «trist».
T #7 Da! I zato sam je pozvala i vikala. | Ja! Og derfor ringede jeg til hende og råbte.
C Spørg, hvad søsteren svarede.
R I šta ti je [odgovorila]? | Og hvad svarede hun dig?
A A ona? Šta je ona rekla?
B «Dig» i dativ. Datid om en kvinde.
E Odgovoriti nekome: «svare nogen».
T #8 Da sam ja uvek bila mamina miljenica! | At jeg altid har været mors yndling!
C Spørg forsigtigt, om det er rigtigt.
R A da li je to [istina]? | Og er det sandt?
A Hm … možda malo?
B Spørgsmål med da li je. Ordet er et navneord.
E Istina er «sandhed».
T #9 Pa … možda malo. Dobijala sam veću palačinku. | Tja … måske lidt. Jeg fik den største pandekage.
C Sig, at søsteren så også har lidt ret.
R Onda i ona ima malo [pravo]. | Så har hun også lidt ret.
A Eto, i ona je malo u pravu!
B «Have ret» er imati pravo.
E Pravo er «ret».
T Ne volim kad si u pravu! Ima troje dece i novog šefa, a ja sam joj rekla ružne stvari. | Jeg kan ikke lide, når du har ret! Hun har tre børn og en ny chef, og jeg sagde grimme ting til hende.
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
T #10 I šta da napišem? Nisam dobra u tome. | Og hvad skal jeg skrive? Det er jeg ikke god til.
C Foreslå, at hun skriver om pandekagen!
R Napiši: «Sledeća [palačinka] je tvoja!» | Skriv: «Den næste pandekage er din!»
A Piši o palačinkama!
B Bydeform og så selve beskeden. Alt følger palačinka.
E Palačinka er hunkøn: sledeća, tvoja.
T #11 Ha! To je baš naše. … Poslala sam. | Ha! Det er lige os. … Jeg har sendt den.
C Spørg, om hun har svaret.
R Da li je već [pročitala]? | Har hun allerede læst den?
A I? Piše li nešto?
B Datid om en kvinde med «allerede» foran.
E Pročitati er «at læse færdigt».
T #12 Čekaj … piše … «S džemom ili bez?» | Vent … hun skriver … «Med eller uden marmelade?»
C Sig glad, at hun ikke er vred mere!
R Vidiš, više se ne [ljuti]! | Der kan du se, hun er ikke vred mere!
A To znači da ti prašta!
B «Ikke mere» er više ne. Verbet med se.
E Ljutiti se er «at være vred».
T #13 Plačem i smejem se! Šta sad? | Jeg græder og griner! Hvad nu?
C Foreslå, at de overrasker mor sammen.
R Sad zajedno [iznenadite] mamu! | Overrask nu mor sammen!
A Idite zajedno kod mame!
B Bydeform til to: -ite. Mor i akkusativ.
E Iznenaditi er «at overraske».
T #14 S cvećem i palačinkama! U nedelju. | Med blomster og pandekager! På søndag.
C Sig, at du gerne vil smage en.
R Ostavi jednu i za [mene]! | Gem også en til mig!
A I ja volim palačinke!
B Bydeform + «en» i akkusativ + za med akkusativ.
E Mene er den lange form efter præposition.
Z Hvala ti. Na tebe uvek mogu da računam. | Tak. Dig kan jeg altid regne med.
! Posvađati se er «blive uvenner», og pomiriti se er «blive gode venner igen».

# b1-zaljubljen | Zaljubljen sam | Jeg er forelsket | Filip | svece | Filip er forelsket i en kollega og vil have et godt råd.
T Moram nešto da ti kažem. Zaljubio sam se. | Jeg må fortælle dig noget. Jeg er blevet forelsket.
C Spørg i hvem.
R U [koga]? | I hvem?
A Stvarno? U koga? ; Ma daj! U koga? ; U koga si se zaljubio?
B «Forelsket i» er u + akkusativ. «Hvem» skal altså stå i akkusativ.
E Ko bliver i akkusativ til koga.
T U Anu s posla. Ali ona ne zna! | I Ana fra arbejdet. Men hun ved det ikke!
C Spørg, hvorfor han ikke inviterer hende på kaffe.
R Zašto je ne [pozoveš] na kafu? | Hvorfor inviterer du hende ikke på kaffe?
A Pa pozovi je na kafu! ; Zašto je ne zoveš na kafu? ; Pozovi je na kafu!
B «Hende» er je og står før nægtelsen. «Invitere på» er pozvati na + akkusativ.
E Pozvati: pozovem, pozoveš.
T #4 Kako da je pozovem? Svaki put kad je vidim, zaboravim da govorim. | Hvordan skal jeg invitere hende? Hver gang jeg ser hende, glemmer jeg at tale.
C Spørg, hvad han sagde til hende sidst.
R Šta si joj [poslednji] put rekao? | Hvad sagde du til hende sidst?
A A šta joj obično kažeš?
B «Til hende» er joj. «Sidste gang» er poslednji put.
E Poslednji er «sidste».
T #5 «Štampač je zaglavljen.» | «Printeren sidder fast.»
C Grin, og sig, at det er meget romantisk!
R Ha! Veoma [romantično]! | Ha! Meget romantisk!
A Kakva ljubavna pesma!
B «Meget» er veoma + et ord på -o.
E Romantično ligner det danske ord.
T #6 Smejala se! Popravila ga je za minut. | Hun grinede! Hun ordnede den på et minut.
C Sig, at det er et godt tegn, når hun griner.
R Ako se smeje, to je dobar [znak]. | Hvis hun griner, er det et godt tegn.
A Smejala se? Odlično!
B «Hvis» er ako + nutid. Hovedsætningen med to je.
E Znak er «tegn», hankøn.
T #7 Misliš? Ona se smeje svima. | Tror du? Hun griner til alle.
C Spørg, om han ved, hvad hun kan lide.
R Znaš li šta ona [voli]? | Ved du, hvad hun kan lide?
A A šta voli da radi?
B Spørgsmål med li + bisætning med šta.
E Voli er «kan lide» om én person.
T #8 Znam! Pije čaj od nane, voli planine i mrzi ponedeljak. | Ja! Hun drikker mynte-te, kan lide bjerge og hader mandage.
C Sig, at han så ved en masse!
R Ti već [mnogo] znaš o njoj! | Du ved allerede meget om hende!
A Vidim da pažljivo slušaš!
B O har lokativ: njoj.
E Mnogo er «meget».
T Dobro. Ali šta ako kaže ne? | Okay. Men hvad nu, hvis hun siger nej?
C Sig, at han så i det mindste ved det.
R Onda ćeš [bar] znati. | Så ved du det i det mindste.
A Bar ćeš znati. ; Onda bar znaš. ; U tom slučaju ćeš bar znati.
B Futur: det lille ord for «du» står på anden plads. «I det mindste» er et kort ord.
E Bar er «i det mindste». Man siger også barem.
T #9 Ali radimo zajedno! Gledaćemo se svaki dan kod štampača! | Men vi arbejder sammen! Vi kommer til at se på hinanden hver dag ved printeren!
C Sig, at den nok går i stykker igen alligevel.
R Štampač se ionako stalno [kvari]! | Printeren går alligevel hele tiden i stykker!
A Preživećeš! I štampač takođe!
B «Alligevel» er ionako, «hele tiden» er stalno.
E Kvariti se er «at gå i stykker».
T #10 Ti mene ne shvataš ozbiljno! | Du tager mig ikke alvorligt!
C Sig jo, og foreslå at begynde med en te.
R Shvatam! Počni s [čajem] od nane. | Jo! Begynd med en mynte-te.
A Naravno da te shvatam! Ponudi joj čaj.
B Bydeform + s med instrumentalis: -em.
E Čaj bliver til čajem.
T #11 Čaj … to nije loše. Kako da kažem? | Te … det er ikke dårligt. Hvordan skal jeg sige det?
C Foreslå en enkel sætning.
R Reci: «Idem po čaj. [Hoćeš] i ti?» | Sig: «Jeg henter te. Vil du også have?»
A Samo pitaj: «Jesi li za čaj?»
B Po har akkusativ: «hente». Så et kort spørgsmål.
E Hoćeš er «vil du».
T #12 «Idem po čaj. Hoćeš i ti?» Jednostavno! Da vežbamo? | «Jeg henter te. Vil du også have?» Enkelt! Skal vi øve?
C Sig ja, du er Ana.
R Važi, ja [glumim] Anu! | Ja, jeg spiller Ana!
A Hajde! Ja sam Ana.
B Verbet i jeg-form + rollen i akkusativ.
E Glumiti er «at spille skuespil».
T #13 «Ana, idem po … štampač!» Uh! | «Ana, jeg henter … printeren!» Uh!
C Opmuntr ham, og sig en gang til.
R Polako! [Hajde] još jednom. | Rolig! Kom, en gang til.
A Diši duboko! Ponovo!
B To korte opmuntringer. «En gang til» er još jednom.
E Hajde er «kom så».
T #14 «Ana, idem po čaj. Hoćeš i ti?» | «Ana, jeg henter te. Vil du også have?»
C Sig, at det var perfekt, og svar som Ana.
R Savršeno! «Hoću, [rado]!» | Perfekt! «Ja, meget gerne!»
A Bravo! Ana kaže da!
B Først rosen, så Anas svar i citat.
E Rado er «gerne».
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
T #4 Radovao sam se celu nedelju. Već sam kupio i košulju! | Jeg har glædet mig hele ugen. Jeg havde endda købt en skjorte!
C Sig, at skjorten nok får brug for senere.
R Košulja će ti [trebati] za sledeći razgovor. | Skjorten får du brug for til den næste samtale.
A Čuvaj je za sledeći put!
B «Du får brug for»: ting + će + ti + grundform.
E Trebati er «at være brug for».
T #5 Sledeći? Ovo je bio peti! | Den næste? Det her var den femte!
C Spørg, hvad de gav som begrundelse.
R A šta su ti [rekli]? | Og hvad sagde de til dig?
A Kako su to objasnili?
B «Til dig» i dativ. Datid om «de».
E Reći er «at sige»: rekli.
T Kažu da nemam dovoljno iskustva. | De siger, at jeg ikke har nok erfaring.
C Spørg, hvordan man skal få erfaring, hvis ingen giver en chance.
R Kako da stekneš iskustvo ako ti niko ne da [šansu]? | Hvordan skal du få erfaring, hvis ingen giver dig en chance?
A A kako da stekneš iskustvo bez posla? ; Pa kako da stekneš iskustvo ako ti niko ne pruži šansu? ; Kako da imaš iskustvo ako ti niko ne da šansu?
B «Hvordan skal …?» er kako da + nutid. «Ingen» kræver nægtelse ved verbet.
E Šansa er det, man giver: akkusativ -u.
T #6 Traže nekoga mladog, s deset godina iskustva! | De søger en ung med ti års erfaring!
C Sig, at sådan en person ikke findes!
R Takav čovek ne [postoji]! | Sådan et menneske findes ikke!
A To je nemoguće!
B «Sådan» i hankøn: takav.
E Postojati er «at findes»: postoji.
T Upravo to! Možda nisam dovoljno dobar. | Netop! Måske er jeg ikke god nok.
C Sig, at det ikke er sandt, og at han er den bedste, du kender.
R Nije istina. Ti si [najbolji] koga znam. | Det er ikke sandt. Du er den bedste, jeg kender.
A To nije istina. Najbolji si. ; Ma nije istina! Ti si najbolji. ; Nije tačno. Ti si najbolji koga poznajem.
B Den højeste grad begynder med naj-. Om et menneske er «som» her koga.
E Dobar, bolji, najbolji.
T #7 Ne znam. Gledam oglase i samo zatvorim kompjuter. | Jeg ved det ikke. Jeg ser på annoncer og lukker bare computeren.
C Sig, at du gerne læser hans ansøgning.
R Mogu da [pročitam] tvoju prijavu. | Jeg kan læse din ansøgning igennem.
A Hoćeš da je pogledamo zajedno?
B «Jeg kan» + da + afsluttet verbum + akkusativ.
E Pročitati er «at læse igennem».
T #8 Stvarno? Imaš vremena? | Virkelig? Har du tid?
C Sig, at til ham har du altid tid.
R Za [tebe] uvek imam vremena. | Til dig har jeg altid tid.
A Naravno da imam!
B Za har akkusativ: tebe. Vremena er genitiv efter imam.
E Tebe er den lange form efter præposition.
T #9 Evo je, na telefonu. Budi iskren prema meni. | Her er den på telefonen. Vær ærlig over for mig.
C Læs, og sig, at der mangler noget.
R Hm … nešto [nedostaje]. | Hm … der mangler noget.
A Dobra je, ali nešto fali.
B «Noget mangler» er nešto + verbet om én ting.
E Nedostajati er «at mangle».
T #10 Uf! Dobro, a šta ne valja? | Puh! Okay, og hvad er der galt?
C Sig, at han ikke nævner de tre sprog.
R Ne piše da govoriš tri [jezika]! | Der står ikke, at du taler tre sprog!
A Gde su tvoji jezici?
B «Der står ikke» er ne piše. Efter tri står -a.
E Jezik bliver til jezika.
T #11 Mislio sam da to nije važno. | Jeg troede ikke, det var vigtigt.
C Sig, at det er det vigtigste!
R To je [najvažnije]! | Det er det vigtigste!
A Kako nije?! Jeste!
B Højeste grad: naj-. «Det vigtigste» på -e.
E Najvažnije kommer af važno.
T #12 Dobro, dodaću. I da umem da popravim kafe-aparat? | Okay, jeg tilføjer det. Og at jeg kan reparere kaffemaskinen?
C Sig, at alle firmaer har brug for det!
R To treba svakoj [firmi]! | Det har alle firmaer brug for!
A Obavezno! To je zlato!
B Den, der har brug for noget, står i dativ: -oj og -i.
E Firma bliver til firmi.
T #13 Ha! Već mi je bolje. Kako ti to radiš? | Ha! Jeg har det allerede bedre. Hvordan gør du det?
C Sig, at han gjorde det samme for dig sidste år.
R Ti si [isto] uradio za mene! | Du gjorde det samme for mig!
A Prijatelji služe tome!
B Ti nævnes for at lægge tryk. Datid om en mand.
E Isto er «det samme».
T #14 Da, kad su ti ukrali bicikl! | Ja, da din cykel blev stjålet!
C Sig ja, og at han købte pandekager dengang.
R Da, i kupio si mi [palačinke]! | Ja, og du købte pandekager til mig!
A Tada smo jeli palačinke!
B Datid om en mand + «til mig» + akkusativ flertal.
E Palačinke er «pandekager».
T #15 Znači, danas ti kupuješ! | Så i dag er det dig, der køber!
C Sig selvfølgelig, med chokolade og nødder.
R Naravno, s čokoladom i [orasima]! | Selvfølgelig, med chokolade og nødder!
A Važi, dve s džemom!
B S har instrumentalis: -om og i flertal -ima.
E Orah bliver til orasima: h bliver til s.
T Dogovoreno! Hvala ti, već mi je lakše. | Aftale! Tak, jeg er allerede lettet.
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
T #4 Trinaest, zapravo! Ali izgledaš isto. | Tretten, faktisk! Men du ser ud som før.
C Sig, at han til gengæld har fået skæg!
R A ti sad imaš [bradu]! | Og nu har du skæg!
A Ti takođe, samo imaš bradu!
B A stiller jer op over for hinanden. Skægget i akkusativ.
E Brada bliver til bradu.
T Kakvo iznenađenje! Šta ima novo? | Sikke en overraskelse! Hvad er der af nyt?
C Sig, at I er flyttet, og at I venter et barn.
R Preselili smo se i čekamo [bebu]. | Vi er flyttet, og vi venter et barn.
A Preselili smo se i čekamo dete. ; Čekamo bebu! I preselili smo se. ; Preselili smo se, i čekamo bebu!
B Først noget, der er sket (datid), så noget, der er i gang (nutid).
E Čekati har akkusativ: bebu.
T #5 Bebu! A kad? | Et barn! Hvornår?
C Sig i april.
R U [aprilu], ako sve bude u redu. | I april, hvis alt går godt.
A Na proleće!
B Måneden med u har lokativ: -u.
E April bliver til aprilu.
T #6 Pa to je divno! Imate li ime? | Det er jo dejligt! Har I et navn?
C Sig, at bedstemødrene allerede skændes om det.
R Bake se već [svađaju] oko toga! | Bedstemødrene skændes allerede om det!
A Ne još, bake biraju!
B Oko har genitiv: toga. Verbet om «de» med se.
E Svađati se er «at skændes».
T #7 Stefan je odlično ime! | Stefan er et fremragende navn!
C Grin, og spørg, hvad hvis det er en pige.
R A ako bude [devojčica]? | Og hvis det bliver en pige?
A Ha! Šta ako je devojčica?
B «Hvis det bliver» er ako bude.
E Devojčica er «lille pige».
T #8 Stefanija! Nema problema! | Stefanija! Intet problem!
C Spørg, om han har børn.
R A ti, imaš li [dece]? | Og du, har du børn?
A Kod tebe, ima li dece?
B Imati li med genitiv om en ubestemt mængde.
E Deca bliver til dece.
T #9 Dvoje! Ana ima šest godina, a Luka četiri. | To! Ana er seks, og Luka er fire.
C Sig, at tiden flyver.
R Kako vreme [leti]! | Hvor tiden flyver!
A Ne mogu da verujem! Već šest!
B Kako indleder et udbrud: «hvor …!»
E Leteti er «at flyve»: leti.
T Leti, leti! Još jednom: čestitam! | Ja, den flyver! Endnu en gang: tillykke!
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
T #10 Jedva čekam! Nije bilo lako, prve godine sam spavao po tri sata. | Jeg glæder mig! Det var ikke let. Det første år sov jeg tre timer.
C Spørg, om det går bedre nu.
R A da li sad [ide] bolje? | Og går det bedre nu?
A Ali sada je lakše, zar ne?
B «Det går» er ide. «Nu» står før verbet.
E Ide er «går».
T #11 Ide! Imamo i kolač po receptu tvoje mame! | Ja! Vi har også en kage efter din mors opskrift!
C Bliv overrasket, og spørg hvilken.
R Mamin recept?! [Koji]? | Mors opskrift?! Hvilken?
A Ne verujem! Kako to?
B «Mors» er mamin. «Hvilken» i hankøn.
E Koji følger recept eller kolač.
T #12 S višnjama! Dala mi ga je kad smo završili školu. | Den med kirsebær! Hun gav mig den, da vi blev færdige med skolen.
C Sig, at mor bliver så glad.
R Mama će biti [srećna]! | Mor bliver glad!
A Moram to da joj kažem!
B Fremtid: će biti + et ord i hunkøn.
E Srećna følger mama.
T #13 Dovedi je! Njena kafa je besplatna do kraja života. | Tag hende med! Hendes kaffe er gratis resten af livet.
C Spørg, om han husker jeres gamle klasselærer.
R [Sećaš] li se razredne? | Kan du huske klasselæreren?
A Ha! A razredna, gde je ona?
B Sećati se har genitiv: razredne.
E Sećaš se er «du husker».
T #14 Kako da ne! Dolazi svakog četvrtka i ispravlja mi jelovnik! | Ja da! Hun kommer hver torsdag og retter mit menukort!
C Grin, og sig, at hun ikke har forandret sig.
R Ha! Uopšte se nije [promenila]! | Ha! Hun har slet ikke forandret sig!
A Još uvek ispravlja!
B «Slet ikke» er uopšte … nije. Datid om en kvinde.
E Promeniti se er «at forandre sig».
Z I ona te čeka! Držim te za reč, prva kafa je na moj račun. | Hun venter også på dig! Jeg holder dig op på det, den første kaffe er på min regning.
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
T Obično vino ili bombonjera. I ne cveće u parnom broju! | Som regel vin eller en æske chokolade. Og ikke blomster i lige antal!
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
T #4 Pet je savršeno! A tetka Ljilja će ti stalno sipati rakiju. To je njen način. | Fem er perfekt! Og tante Ljilja bliver ved med at hælde brændevin op til dig. Det er hendes måde.
C Spørg, hvordan man siger nej.
R A kako da [odbijem]? | Og hvordan siger jeg nej?
A Kako se kaže «dosta»?
B Kako da + nutid i jeg-form: «hvordan skal jeg».
E Odbiti er «at afslå»: odbijem.
T #5 Ne možeš! Možeš samo da jedeš polako. | Det kan du ikke! Du kan kun spise langsomt.
C Sig, at du så ikke spiser noget før.
R Onda ceo dan ništa neću [jesti]! | Så spiser jeg ikke noget hele dagen!
A Doći ću baš gladno!
B Dobbelt nægtelse: ništa … neću.
E Jesti er «at spise».
T #6 Tako je! Prvo ide supa, pa sarma, pa pečenje. | Præcis! Først kommer suppen, så sarma og så stegen.
C Spørg, om der også er noget uden kød.
R Ima li nešto i bez [mesa]? | Er der også noget uden kød?
A A za one koji ne jedu meso?
B Bez har genitiv: -a.
E Meso bliver til mesa.
T #7 Ako slava padne u post, sve je bez mesa! Ali ova ne pada. | Falder slavaen i fasten, er alt uden kød! Men det gør den her ikke.
C Spørg, hvilken helgen I fejrer.
R Kog [sveca] slavite? | Hvilken helgen fejrer I?
A A koja je vaša slava?
B Akkusativ om en person: kog og -a.
E Svetac bliver til sveca.
T #8 Svetog Jovana, dvadesetog januara. | Johannes Døberen, den tyvende januar.
C Spørg, hvor længe familien har haft den slava.
R Koliko dugo je [slavi] vaša porodica? | Hvor længe har jeres familie fejret den?
A Da li je to stara tradicija?
B Nutid om noget, der stadig står på. «Den» er je.
E Slaviti er «at fejre»: slavi.
T #9 Oduvek! Prelazi s oca na sina. | Altid! Den går fra far til søn.
C Sig, at det er smukt.
R Lepo je imati takvu [tradiciju]. | Det er dejligt at have sådan en tradition.
A Kod nas toga nema!
B «Det er dejligt at» er lepo je + grundform.
E Tradicija bliver til tradiciju.
T #10 Hvala! Ujutru domaćin seče kolač sa sveštenikom. | Tak! Om morgenen skærer værten brødet sammen med præsten.
C Spørg, om du må tage billeder.
R Da li mogu da [slikam]? | Må jeg tage billeder?
A Smem li da slikam?
B «Må jeg» er da li mogu da + nutid.
E Slikati er både «fotografere» og «male».
T #11 Pitaj prvo! Baka ne voli slike, ali voli komplimente. | Spørg først! Bedstemor kan ikke lide billeder, men hun kan lide komplimenter.
C Sig, at du så roser hendes sarma.
R Onda ću [pohvaliti] njenu sarmu! | Så roser jeg hendes sarma!
A Reći ću da je sarma odlična!
B Onda ću + grundform + akkusativ: -u.
E Pohvaliti er «at rose».
T #12 Onda ćeš dobiti još jedan tanjir! | Så får du en tallerken til!
C Spørg, hvem der laver al den mad.
R A ko [kuva] svu tu hranu? | Og hvem laver al den mad?
A Ko sve to sprema?
B «Hvem» tager ental. «Al den mad» i akkusativ: svu tu hranu.
E Kuvati er «at lave mad».
T #13 Mama, dve tetke i ja. Tri dana! | Mor, to tanter og jeg. I tre dage!
C Tilbyd at komme før og hjælpe.
R Mogu da dođem ranije da [pomognem]. | Jeg kan komme tidligere og hjælpe.
A Treba li vam pomoć?
B To gange da: «kan komme» og «for at hjælpe».
E Pomoći er «at hjælpe»: pomognem.
T #14 Dođi u deset! I znaj, niko ne dobija pozivnicu. Na slavu se dolazi. | Kom klokken ti! Og du skal vide, at ingen får en indbydelse. Til slava kommer man bare.
C Spørg overrasket, hvor mange der så kommer.
R Pa kako znate koliko će [gostiju] doći? | Hvordan ved I så, hvor mange gæster der kommer?
A Koliko ljudi očekujete?
B Koliko har genitiv flertal: gostiju.
E Gost har en særlig form: gostiju.
T #15 Ne znamo! Zato ima hrane za četrdeset. | Det ved vi ikke! Derfor er der mad til fyrre.
C Spørg, hvad du skal sige, når du kommer.
R Šta se [kaže] na vratima? | Hvad siger man ved døren?
A A šta kažem kad dođem?
B Se + verbet om én ting: «man siger».
E Kaže se er «man siger».
T #16 «Srećna slava, domaćine!» I poljubiš se tri puta. | «Glædelig slava, vært!» Og så kysser man tre gange på kinden.
C Øv dig på det.
R «Srećna [slava], domaćine!» Je li dobro? | «Glædelig slava, vært!» Er det godt?
A Ponoviću: srećna slava!
B Hilsenen er hunkøn: srećna slava. Værten i vokativ: -e.
E Slava er festen for familiens helgen.
T Odlično! A kad uđeš, prvo probaj žito. | Udmærket! Og når du kommer ind, så smag først på žito.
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
R Dve [karte] za večeras, molim Vas. | To billetter til i aften, tak.
A Dobar dan, dve karte za večeras, molim. ; Da li imate dve karte za večeras? ; Dobar dan. Dve karte za večeras.
B Efter to i hunkøn står formen på -e. «Til i aften» er za + ordet for «i aften».
E Dve karte: hunkøn efter to.
T Žao mi je, večeras je rasprodato. | Det er jeg ked af, der er udsolgt i aften.
C Spørg, om der er noget på fredag.
R Ima li nešto za [petak]? | Er der noget på fredag?
A A za petak? ; Da li ima nešto za petak? ; Imate li nešto za petak?
B «Er der» er ima li, og za har akkusativ.
E Petak er hankøn og en ting: akkusativ ser ud som grundformen.
T #4 U petak se igra druga predstava, komedija. | På fredag spiller de en anden forestilling, en komedie.
C Spørg, om den er svær at forstå.
R Da li je [teška] za razumevanje? | Er den svær at forstå?
A Komedija? Super! Da li se lako razume?
B Da li je + hunkøn. Za + navneord: «at forstå».
E Teška er «svær» i hunkøn.
T #5 Glumci govore brzo, ali svi padaju sa stolica. | Skuespillerne taler hurtigt, men de falder alle ned af stole.
C Sig, at man forstår det på alle sprog!
R To se razume na svim [jezicima]! | Det forstår man på alle sprog!
A Savršeno za nas!
B Na har lokativ flertal: -im og -ima.
E Jezik bliver til jezicima: k bliver til c.
T #6 Tako je! A otkud kod nas? | Præcis! Hvad bringer Dem til os?
C Sig, at det er jeres bryllupsdag.
R Slavimo godišnjicu [braka]. | Vi fejrer vores bryllupsdag.
A Danas nam je godišnjica!
B «Årsdag for ægteskabet»: akkusativ + genitiv.
E Brak er «ægteskab»: braka.
T #7 Čestitam! Koja? | Tillykke! Hvilken?
C Sig den tiende.
R [Deseta]! | Den tiende!
A Deset godina!
B Ordenstallet følger godišnjica, hunkøn: -a.
E Deseta er «tiende».
T #8 Onda da nađemo nešto posebno. | Så lad os finde noget særligt.
C Spørg, om der er pladser forrest.
R Ima li [mesta] napred? | Er der pladser forrest?
A Može i na balkonu!
B Ima li med genitiv flertal.
E Mesto bliver til mesta.
T #9 Napred je sve prodato, zbog glavnog glumca. Svi hoće da ga vide. | Forrest er alt solgt på grund af hovedrolleindehaveren. Alle vil se ham.
C Spørg, om han er så god.
R Da li je [stvarno] tako dobar? | Er han virkelig så god?
A Ko je on?
B «Virkelig så» er stvarno tako + hankøn.
E Stvarno er «virkelig».
T Nije loš, ali je moj sin, pa ne mogu da sudim! Evo, imam dva mesta u desetom redu, ali nisu jedno pored drugog. | Han er ikke dårlig, men han er min søn, så jeg kan ikke bedømme det! Se, jeg har to pladser på tiende række, men de er ikke ved siden af hinanden.
C Sig, at det ikke gør noget, og spørg, hvor længe forestillingen varer.
R Nema veze. Koliko traje [predstava]? | Det gør ikke noget. Hvor længe varer forestillingen?
A Nije važno. Koliko traje predstava? ; U redu je. Koliko traje predstava? ; Nema veze, uzimamo. Koliko traje predstava?
B «Det gør ikke noget» er nema veze. Forestillingen er subjekt.
E Predstava er hunkøn og subjekt: grundform.
T #10 Posle deset godina malo odmora i ne škodi! | Efter ti år skader lidt pause heller ikke!
C Grin, og sig, at I så kan vinke til hinanden.
R Ha! [Mahaćemo] jedno drugom! | Ha! Vi vinker til hinanden!
A Tako ćemo imati o čemu da pričamo!
B «Hinanden» er jedno drugom: dativ om et par.
E Mahati er «at vinke».
T Dva i po sata, s pauzom. I u pauzi možete da se nađete! | To en halv time, med pause. Og i pausen kan De finde hinanden!
C Sig, at I tager dem, og at du betaler med kort.
R Uzimamo ih. Plaćam [karticom]. | Vi tager dem. Jeg betaler med kort.
A Važi, uzimamo. Plaćam karticom. ; Može, uzećemo ih. Plaćam karticom. ; Uzimamo ih. Mogu li da platim karticom?
B «Dem» er ih efter verbet. Midlet står i instrumentalis uden præposition.
E Plaćati karticom: instrumentalis -om.
T #11 Pet hiljada, molim. Ukucajte pin. | Fem tusind, tak. Tast koden.
C Sig værsgo, og spørg, om sønnen giver autografer.
R Izvolite. Da li Vaš sin daje [autograme]? | Værsgo. Giver Deres søn autografer?
A Evo. Možemo li da ga upoznamo?
B Det, man giver, i akkusativ flertal: -e.
E Autogram ligner det danske ord.
T #12 Mojim mušterijama uvek! Sačekajte kod zadnjih vrata. | Altid til mine kunder! Vent ved bagdøren.
C Spørg, hvad I skal sige til ham.
R Šta da mu [kažemo]? | Hvad skal vi sige til ham?
A Od koga da ga pozdravimo?
B Šta da + «til ham» + nutid om «vi».
E Reći er «at sige»: kažemo.
T #13 Da mu mama poručuje da obuče džemper! | At mor siger, han skal tage en trøje på!
C Lov, at I siger det.
R [Prenećemo] mu, obećavamo! | Vi siger det videre, det lover vi!
A Ha! Hoćemo, sigurno!
B Fremtid i ét ord + «til ham».
E Preneti er «at give videre».
T #14 Hvala! Da li želite program? U njemu je i njegova slika. | Tak! Vil De have et program? Hans billede er også i det.
C Bed om to.
R Da, dva [programa], molim Vas! | Ja, to programmer, tak!
A Naravno! Dva, molim Vas.
B Efter dva står hankønsord på -a.
E Program bliver til programa.
T #15 Evo. Slika je stara, sad ima manje kose! | Værsgo. Billedet er gammelt, nu har han mindre hår!
C Lov, at I ikke siger det til ham.
R To mu nećemo [reći]! | Det siger vi ikke til ham!
A Ha! To ostaje među nama!
B «Det» + «ham» i dativ + nećemo + grundform.
E Reći er «at sige».
Z Izvolite. Početak je u osam, nemojte da kasnite! | Værsgo. Det begynder klokken otte, kom ikke for sent!
! Rasprodato er «udsolgt», og rasprodaja er «udsalg».

# b1-knjiga | Koju knjigu da čitam? | Hvilken bog skal jeg læse? | Knjižarka | knjizara | Du leder efter en bog på serbisk, der ikke er for svær. I siger De.
T Dobar dan. Tražite nešto određeno? | Goddag. Leder De efter noget bestemt?
C Sig, at du leder efter en bog, der ikke er for svær.
R Tražim knjigu [koja] nije preteška. | Jeg leder efter en bog, der ikke er for svær.
A Da, tražim knjigu koja nije teška. ; Tražim nešto što nije preteško. ; Tražim laku knjigu na srpskom.
B Bogen er hunkøn og subjekt i ledsætningen. «For svær» har et lille pre- foran.
E Koja peger på knjiga og er subjekt i ledsætningen.
T #6 Znači, učite srpski! Koliko dugo? | Så De lærer serbisk! Hvor længe?
C Sig næsten et år, hver morgen med kaffen.
R Skoro godinu dana, uz jutarnju [kafu]. | Næsten et år, til morgenkaffen.
A Od prošlog leta.
B Uz har akkusativ: «sammen med, til».
E Kafa bliver til kafu.
T #7 To je lepa navika! Ćirilica ili latinica? | Det er en god vane! Kyrillisk eller latinsk?
C Sig, at kyrillisk går langsomt, men det går.
R [Ćirilica] ide sporo, ali ide! | Kyrillisk går langsomt, men det går!
A Može i ćirilica!
B Skriften er hunkøn. «Langsomt» ender på -o.
E Ćirilica er det kyrilliske alfabet.
T Bravo! Možda onda knjigu priča. | Bravo! Så måske en novellesamling.
C Spørg, om historierne er korte.
R Da li su priče [kratke]? | Er historierne korte?
A Jesu li priče kratke? ; A da li su kratke? ; Jesu li kratke?
B Historierne er hunkøn flertal, og det er tillægsordet også.
E Hunkøn flertal: -e.
T #4 Kratke jesu. Šta inače volite da čitate? | Ja, korte er de. Hvad læser De ellers gerne?
C Sig krimier, men at ordene er svære.
R [Krimiće], ali su reči teške. | Krimier, men ordene er svære.
A Volim priče o običnim ljudima.
B Det, man læser, i akkusativ flertal: -e. Ordene er hunkøn.
E Krimić er «krimi».
T #5 Imam i jedan krimić za decu. Lopov je mačka! | Jeg har også en krimi for børn. Tyven er en kat!
C Sig, at hun nu har sagt, hvem tyven er!
R Sad ste mi [otkrili] lopova! | Nu har De afsløret tyven for mig!
A Joj! Sad već znam kraj!
B Høflig datid + «for mig» + akkusativ.
E Otkriti er «at afsløre».
T Joj, izvinite! Onda ipak ta knjiga priča. Smešna je, a priče su kratke! | Åh, undskyld! Så alligevel den novellesamling. Den er sjov, og historierne er korte!
C Spørg, om hun selv har læst den.
R Da li ste je Vi [čitali]? | Har De selv læst den?
A Jeste li je vi pročitali? ; A da li ste je čitali? ; Da li ste je pročitali?
B Høfligt i datid: formen på -li, også til én. «Den» om bogen er je.
E Med Vi står formen på -li, også til én kvinde.
T Tri puta! Poklonila sam je i sestri. | Tre gange! Jeg har også givet den til min søster.
C Sig, at du tager den, og at hun har overbevist dig.
R Uzimam je. [Ubedili] ste me! | Jeg tager den. De har overbevist mig!
A Ubedili ste me, uzimam je! ; Onda je uzimam. Ubedili ste me. ; Ubedili ste me! Uzimam.
B «Den» efter verbet. «Overbevise» er ubediti, og høflig datid ender på -li.
E Ubediti nekoga: «overbevise nogen». Me er akkusativ.
T #8 Sjajno! Najbolja je ona o dedi i kozi. | Dejligt! Den bedste er den om bedstefaren og geden.
C Spørg, hvad den handler om.
R O čemu se [radi]? | Hvad handler den om?
A Šta se desi s kozom?
B «Det drejer sig om» er radi se o. «Hvad» i lokativ: čemu.
E Radi se er fast.
T #9 Deda proda kozu, a ona se vrati vozom. | Bedstefar sælger geden, og den kommer tilbage med toget.
C Spørg, hvem der købte billet til den.
R A ko joj je [kupio] kartu? | Og hvem købte billet til den?
A Sama? Vozom?!
B «Hvem» tager hankøn: -o. «Til den» er joj.
E Kupiti er «at købe».
T #10 To ćete saznati na šestoj strani! | Det får De at vide på side seks!
C Sig, at du glæder dig, og spørg om prisen.
R Jedva čekam! Koliko [košta] knjiga? | Jeg glæder mig! Hvad koster bogen?
A Važi! Kolika je cena?
B Først et fast udtryk. Så «hvor meget» + verbet om én ting.
E Košta er «koster».
T #11 Osamsto dinara. I obeležavač je poklon. | Otte hundrede dinarer. Og bogmærket er en gave.
C Spørg, om hun kan skrive en hilsen i den.
R Možete li nešto da [napišete] unutra? | Kan De skrive noget indeni?
A Može li posveta?
B «Kan De» + li + det + da + afsluttet verbum.
E Napisati er «at skrive».
T #12 Ja? Ali nisam ja pisac! | Jeg? Men jeg er jo ikke forfatteren!
C Sig, at det var hende, der fandt den til dig.
R Ali Vi ste mi je [našli]! | Men det var Dem, der fandt den til mig!
A Nema veze, pišite!
B Vi nævnes for at lægge tryk. «Til mig» og «den»: mi je.
E Naći er «at finde»: našli.
T #13 Onda pišem: «Za hrabrog čitaoca.» | Så skriver jeg: «Til en modig læser.»
C Spørg, hvad ordet «hrabar» betyder.
R Šta [znači] «hrabar»? | Hvad betyder «hrabar»?
A Ne znam reč «hrabar».
B Spørgsmålet er kort: šta + verbet om én ting.
E Znači er «betyder».
T #14 Onaj ko čita padeže bez straha! | En, der læser kasus uden frygt!
C Grin, og sig, at du er lidt bange endnu.
R Ha! Mali [strah] još postoji! | Ha! En lille frygt er der stadig!
A Trudimo se!
B «En lille» i hankøn. «Findes» er postoji.
E Strah er «frygt», hankøn.
Z Javite mi kako Vam se dopala! | Sig til, hvad De synes om den!
! Dopasti se og svideti se betyder begge «falde i ens smag».

# b1-predrasude | Kakvi su Danci? | Hvordan er danskerne? | Ana | tri-sesira | Ana er nysgerrig efter danske vaner.
T Je l' istina da Danci stalno voze bicikl? | Er det rigtigt, at danskerne cykler hele tiden?
C Sig ja, mange cykler på arbejde, også om vinteren.
R Jeste, mnogi idu biciklom na posao, čak i [zimi]. | Ja, mange cykler på arbejde, selv om vinteren.
A Da, mnogi idu na posao biciklom, i zimi. ; Istina je. Mnogi voze bicikl i zimi. ; Jeste, mnogi i zimi idu biciklom na posao.
B «Mange (mennesker)» er mnogi. «Selv» er čak i. «Om vinteren» er ét ord.
E Zimi er «om vinteren» og leti «om sommeren».
T #4 Zimi?! Po snegu? | Om vinteren?! I sne?
C Sig ja, der er særlige dæk.
R Da, postoje [zimske] gume. | Ja, der findes vinterdæk.
A Da, i niko ne kasni!
B «Der findes» er postoje i flertal. To ord i hunkøn flertal.
E Zimske er «vinter-» i flertal.
T #5 Vi niste normalni! Ali to mi se sviđa. | I er ikke normale! Men det kan jeg lide.
C Spørg, om du nu må spørge om serberne.
R Mogu li sad ja da [pitam] nešto? | Må jeg nu spørge om noget?
A Sad je moj red!
B «Må jeg» + li + «nu jeg» + da + nutid.
E Pitati er «at spørge».
T #6 Samo izvoli! | Værsgo!
C Spørg, hvorfor de er så bange for træk.
R Zašto se svi plaše [promaje]? | Hvorfor er alle bange for træk?
A Šta je toliko strašno kod promaje?
B Plašiti se har genitiv: -e.
E Promaja er «træk» fra et åbent vindue.
T #7 Jer promaja ubija! To zna svaka baka. | Fordi træk slår ihjel! Det ved enhver bedstemor.
C Sig, at danske børn sover udenfor om vinteren!
R U Danskoj bebe zimi spavaju [napolju]! | I Danmark sover babyer udenfor om vinteren!
A Kod nas je vazduh zdrav!
B Sted, hvem, tid, verbum og til sidst «udenfor».
E Napolju er «udenfor».
T #8 Napolju?! Same?! Ne govori to mojoj baki! | Udenfor?! Alene?! Sig det ikke til min bedstemor!
C Sig, at de har tre dyner på.
R Ne brini, [pokrivene] su s tri ćebeta! | Bare rolig, de er dækket af tre tæpper!
A Toplo im je, veruj mi!
B Passiv i flertal: pokrivene su, for bebe er hunkøn.
E Pokrivene er «dækket til».
T A da li ste zaista hladni? | Og er I virkelig kølige?
C Sig, at I ser sådan ud, indtil man lærer jer at kende.
R Tako izgledamo, [dok] nas ne upoznaš. | Det ser sådan ud, indtil man lærer os at kende.
A Samo dok nas ne upoznaš. ; Izgledamo tako dok nas ne upoznaš. ; Ne, samo tako izgledamo.
B «Se ud» er izgledati. «Indtil» er to små ord omkring det, der følger: dok … ne.
E Dok … ne er «indtil». Det afsluttede upoznati følger efter.
T #9 A šta se onda desi? | Og hvad sker der så?
C Sig, at så taler vi i timevis.
R Onda pričamo [satima]! | Så taler vi i timevis!
A Onda nas ne možeš zaustaviti!
B «I timevis» er ét ord: instrumentalis flertal.
E Satima kommer af sat, «time».
T #10 Koliko to traje, upoznavanje? | Hvor længe tager det at lære jer at kende?
C Sig to år, eller to øl!
R Dve godine, ili dva [piva]! | To år eller to øl!
A Zavisi od piva!
B Dve ved hunkøn, dva ved intetkøn og hankøn.
E Pivo bliver til piva efter dva.
T #11 Ha! Onda brže nego vozom do Bara! | Ha! Så er det hurtigere end med toget til Bar!
C Spørg, om toget virkelig er så langsomt.
R Zar je voz tako [spor]? | Er toget så langsomt?
A Koliko traje taj put?
B Zar viser overraskelse. Et ord i hankøn uden endelse.
E Spor er «langsom».
T #12 Ceo dan ili celu noć! Ali pogled je čaroban. | Hele dagen eller hele natten! Men udsigten er fortryllende.
C Sig, at I skal prøve det.
R To moramo da [probamo]! | Det må vi prøve!
A Stavljam ga na spisak!
B «Det» + «vi må» + da + nutid om «vi».
E Probati er «at prøve».
T Obavezno! A šta ti je ovde bilo najčudnije? | Endelig! Og hvad synes du var det mærkeligste her?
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
T #13 Imam ideju: otvori srpsku kafanu u Danskoj! | Jeg har en idé: åbn en serbisk kafana i Danmark!
C Sig, at den skal have åbent vindue.
R Može, ali s [otvorenim] prozorom! | Okay, men med åbent vindue!
A Ha! Dolaziš na otvaranje?
B S har instrumentalis: -im og -om.
E Otvorenim er «åbent» i instrumentalis.
T #14 Nikako! Promaja! Umrećemo svi! | Aldrig i livet! Træk! Vi dør alle sammen!
C Sig, at du så giver hende et tæppe!
R [Doneću] ti tri ćebeta! | Jeg henter tre tæpper til dig!
A Dobićeš ćebe, obećavam!
B Fremtid i ét ord + «til dig» + tal med genitiv.
E Doneti er «at komme med, hente».
Z Onda radije ostani ovde! Konobar, još dve! | Så bliv hellere her! Tjener, to til!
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
T #4 Na moru? U kojoj zemlji? | Ved havet? I hvilket land?
C Sig i Montenegro, så I kan tage toget.
R U Crnoj Gori, da [idemo] vozom! | I Montenegro, så vi kan tage toget!
A Svejedno, samo da je toplo!
B Begge ord bøjes: Crnoj Gori. «Så» er da + nutid.
E Idemo er «vi tager af sted».
T #5 Koliko soba? | Hvor mange værelser?
C Sig otte, for alle vil komme på besøg.
R Osam, jer će svi [dolaziti]! | Otte, for alle vil komme!
A Mnogo! Za sve prijatelje!
B Uafsluttet verbum: de kommer igen og igen.
E Dolaziti er «at komme (tit)».
T #6 I tetke? | Også tanterne?
C Sig, at de får huset ved siden af!
R Za njih [kupujemo] susednu kuću! | Til dem køber vi nabohuset!
A Tetke će imati svoju kuću!
B Za har akkusativ: njih. Det, man køber, i akkusativ.
E Kupujemo er «vi køber».
T Pametno! A da li biste i dalje radili? | Klogt! Og ville I stadig arbejde?
C Sig ja, men kun tre dage om ugen.
R Bismo, ali samo tri dana [nedeljno]. | Ja, men kun tre dage om ugen.
A Da, ali samo tri dana nedeljno. ; Radili bismo, ali samo tri dana nedeljno. ; Verovatno, ali samo tri dana nedeljno.
B Kort svar i kondicional: gentag det lille ord. «Om ugen» er ét ord.
E Nedeljno er «om ugen», mesečno «om måneden».
T #7 Zašto tri? Kad si milioner! | Hvorfor tre? Når du er millionær!
C Sig, at I ellers ville kede jer.
R Inače bi nam bilo [dosadno]. | Ellers ville vi kede os.
A Zato što volimo svoj posao!
B «Det er kedeligt for os»: nam + bilo + et ord på -o.
E Dosadno er «kedeligt».
T #8 Meni ne bi! Ja bih spavao do podne. | Det ville jeg ikke! Jeg ville sove til middag.
C Sig, at han allerede sover til middag!
R Ti i sad spavaš do [podne]! | Du sover allerede til middag!
A A šta je onda novo?
B «Også nu» er i sad. «Til middag» er do podne.
E Podne bøjes ikke her.
T #9 Ali sad s grižom savesti! | Men nu er det med dårlig samvittighed!
C Spørg, om han ville give noget væk.
R Da li bi nešto [poklonio]? | Ville du give noget væk?
A A kome bi pomogao?
B Kondicional om en mand: bi + -o.
E Pokloniti er «at forære».
T #10 Naravno! Školi, za novi krov. I babi novi zub. | Selvfølgelig! Til skolen til et nyt tag. Og en ny tand til bedstemor.
C Sig, at han har et godt hjerte.
R Imaš dobro [srce]! | Du har et godt hjerte!
A Baba će se smejati!
B Hjerte er intetkøn: dobro.
E Srce er «hjerte».
T #11 I veliku žurku za celu ulicu! | Og en stor fest for hele gaden!
C Spørg, hvem der skulle spille.
R A ko bi [svirao]? | Og hvem skulle spille?
A S orkestrom?
B «Hvem» tager hankøn i kondicional: bi + -o.
E Svirati er «at spille musik».
T Tri orkestra! A posle bih putovao godinu dana. | Tre orkestre! Og bagefter ville jeg rejse i et år.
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
T #12 S milionom? Bez problema! Čekaj … izvlačenje! Brojevi: sedam, dvanaest … | Med en million? Intet problem! Vent … trækningen! Tallene: syv, tolv …
C Spørg spændt, om I har dem.
R Imamo li [sedam]? | Har vi syv?
A I? Šta piše na našem listiću?
B Spørgsmål med li efter verbet om «vi».
E Sedam er tallet syv.
T #13 Imamo sedam! I dvanaest! | Vi har syv! Og tolv!
C Sig, at du ikke tør se på det!
R Ne [smem] da gledam! | Jeg tør ikke se på det!
A Brzo, sledeći broj!
B «Jeg tør ikke» er ne smem da.
E Smeti er både «må» og «tør».
T #14 Trideset jedan … nemamo. Dobili smo dvesta dinara! | Enogtredive … har vi ikke. Vi har vundet to hundrede dinarer!
C Sig, at det er nok til to kaffer. Næsten!
R Dovoljno za jednu [kafu]! | Nok til én kaffe!
A Skoro milion!
B «Nok til» er dovoljno za med akkusativ.
E Kafa bliver til kafu.
Z Onda na kafu! A sutra kupujem novi listić. | Så skal vi have kaffe! Og i morgen køber jeg en ny kupon.
! Milion er på serbisk det samme som på dansk, men en milliard hedder milijarda.

# b1-putovanje-plan | Plan za leto | Sommerplaner | Jovana | vodopad | Jovana og du planlægger en tur i Serbien til sommer.
T Gde ćemo ovog leta? More ili planina? | Hvor skal vi hen til sommer? Hav eller bjerge?
C Sig, at du foretrækker bjergene på grund af varmen.
R Više volim planinu, zbog [vrućine]. | Jeg foretrækker bjergene på grund af varmen.
A Planina, zbog vrućine. ; Ja sam za planinu, zbog vrućine. ; Planina, leti je prevruće.
B «Foretrække» er više voleti. «På grund af» har genitiv.
E Zbog har genitiv: vrućine.
T #4 I ja! Prošle godine u Grčkoj bilo je četrdeset stepeni. | Det gør jeg også! Sidste år i Grækenland var der fyrre grader.
C Sig, at I bare lå i skyggen.
R Samo smo [ležali] u hladu! | Vi lå bare i skyggen!
A Sećam se! Bilo je užasno!
B Uafsluttet datid om «vi»: en tilstand.
E Ležati er «at ligge».
T #5 I plaćali ležaljke kao hotel! Znači, planina. | Og betalte for liggestole som for et hotel! Altså bjerge.
C Foreslå Tara.
R Hajde na [Taru]! Nikad nismo išli. | Lad os tage til Tara! Vi har aldrig været der.
A Može Tara?
B Na har akkusativ om retning: -u.
E Tara er et bjerg i det vestlige Serbien.
T Slažem se! Na Tari ima vidikovaca i medveda. | Enig! På Tara er der udsigtspunkter og bjørne.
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
T #6 Drvenu! S kaminom? | Af træ! Med pejs?
C Sig ja, og med terrasse.
R Da, i s [terasom]! | Ja, og med terrasse!
A Može, ako nije preskupo.
B S har instrumentalis: -om.
E Terasa bliver til terasom.
T #7 Koliko novca imamo? | Hvor mange penge har vi?
C Foreslå højst halvtreds euro per nat.
R Najviše [pedeset] evra za noć. | Højst halvtreds euro per nat.
A Ne mnogo, zbog Grčke!
B «Højst» er najviše. «Per nat» er za noć.
E Pedeset er tallet 50.
T #8 Može, ako idemo u junu. U avgustu je duplo. | Det går, hvis vi tager af sted i juni. I august er det dobbelt.
C Sig, at juni passer jer fint.
R Jun nam [odgovara]! | Juni passer os fint!
A Odlično, u junu ima manje ljudi!
B «Passer os» har dativ: nam.
E Odgovarati er «at passe» og «at svare».
T #9 Kako ćemo tamo? Autobusom? | Hvordan kommer vi derhen? Med bus?
C Sig i bil, så I kan standse undervejs.
R Autom, da možemo usput da [stanemo]. | I bil, så vi kan standse undervejs.
A Bolje kolima, zbog prtljaga.
B Transportmidlet i instrumentalis. «Så» er da.
E Stati er «at standse»: stanemo.
T #10 Ali ti biraš muziku samo do Valjeva! | Men du vælger kun musikken til Valjevo!
C Spørg, hvad der er galt med din musik!
R A šta [fali] mojoj muzici? | Og hvad er der galt med min musik?
A Zašto? Volim svoju muziku!
B «Mangle» har dativ: mojoj muzici.
E Šta fali …? er «hvad er der galt med …?».
T #11 Tri sata harmonike! To fali! | Tre timers harmonika! Det er det, der er galt!
C Foreslå, at I skiftes hver time.
R Dobro, menjaćemo se na [sat]. | Okay, vi skiftes hver time.
A Hajde onda svako po sat!
B «Hver time» er na sat. Fremtid om «vi».
E Sat er «time».
T #12 Pošteno. I hoću da vidimo kućicu na Drini! | Fair. Og jeg vil se det lille hus i Drina!
C Spørg, om man kan svømme derhen.
R Da li se može [plivati] do nje? | Kan man svømme hen til det?
A Onu na steni? I ja!
B «Man kan» er se može + grundform. Do har genitiv.
E Plivati er «at svømme».
T Odlično! Ja ću naći kućicu, a ti? | Super! Jeg finder hytten, og du?
C Sig, at du laver listen over det, I skal have med.
R Ja ću napraviti [spisak] stvari. | Jeg laver listen over ting.
A Ja pravim spisak stvari. ; Ja ću da napravim spisak. ; Ja ću napraviti spisak za put.
B Futur: det lille ord efter ja + grundformen. «Liste over» har genitiv.
E Spisak er «liste». Det, der står på den, kommer i genitiv: stvari.
T #13 Zapiši i kremu, čamac i … šta jede medved? | Skriv også creme, båd og … hvad spiser en bjørn?
C Sig honning, men at den bliver hjemme!
R Med! Ali med [ostaje] kod kuće! | Honning! Men honningen bliver hjemme!
A Ništa za medveda na spisku!
B Med er «honning», medved er «bjørn».
E Ostaje er «bliver tilbage».
T #14 A ako pada kiša ceo dan? | Og hvis det regner hele dagen?
C Sig, at I tager kort og en god bog med.
R Ponećemo [karte] i dobru knjigu. | Vi tager kort og en god bog med.
A Onda igramo karte!
B Fremtid i ét ord. Det, man tager med, i akkusativ.
E Karte er både «spillekort» og «billetter».
T #15 Opet karte? Uvek pobediš! | Kort igen? Du vinder altid!
C Sig, at hun måske vinder denne gang.
R Možda ćeš ovog puta ti [pobediti]! | Måske vinder du denne gang!
A Ne uvek! Samo često.
B Ćeš på plads to. «Denne gang» er ovog puta.
E Pobediti er «at vinde».
Z Prva stvar na spisku: sprej protiv komaraca! | Det første på listen: myggespray!
! Tara er en nationalpark i det vestlige Serbien.

# b1-jezik | Zašto učiš srpski? | Hvorfor lærer du serbisk? | Gospodin Petrović | kalemegdan-park | En ældre herre på en bænk hører din accent. I siger De.
T Lepo govorite srpski! Koliko dugo učite? | De taler flot serbisk! Hvor længe har De lært det?
C Sig, at du har lært det i næsten et år.
R Učim skoro [godinu] dana. | Jeg har lært det i næsten et år.
A Hvala! Učim skoro godinu dana. ; Hvala vam. Skoro godinu dana. ; Skoro godinu dana.
B Det er stadig i gang, så verbet står i nutid. «Et års tid» er godinu dana.
E Et tidsrum står i akkusativ: godinu dana.
T #4 Za godinu dana? Moj zet živi ovde deset godina i zna samo «živeli»! | På et år? Min svigersøn har boet her i ti år og kan kun «skål»!
C Sig, at det er et meget vigtigt ord!
R To je veoma [važna] reč! | Det er et meget vigtigt ord!
A Pa to je dovoljno za početak!
B Ord er hunkøn: reč. Derfor -a.
E Važna er «vigtig» i hunkøn.
T #5 Ha! Odakle je Vaš akcenat? Slovenija? | Ha! Hvor kommer Deres accent fra? Slovenien?
C Sig tak, men at du er fra Danmark.
R Hvala, ali [dolazim] iz Danske! | Tak, men jeg kommer fra Danmark!
A Malo severnije: iz Danske!
B Iz har genitiv: -e.
E Dolazim er «jeg kommer».
T #6 Danska! Andersen! Čitao sam ga deci. | Danmark! Andersen! Ham læste jeg for børnene.
C Spørg, hvilket eventyr de bedst kunne lide.
R Koju bajku su [najviše] voleli? | Hvilket eventyr kunne de bedst lide?
A Koja im je bila najdraža?
B «Hvilket» i akkusativ: koju bajku.
E Najviše er «mest».
T #7 Onu o caru bez odela. Smejali su se do suza. | Det om kejseren uden tøj. De grinede til de græd.
C Sig, at den handler om alle tider.
R Ta priča je uvek [aktuelna]! | Den historie er altid aktuel!
A Odlična je i za odrasle!
B Historie er hunkøn: ta, -a.
E Aktuelna ligner det danske ord.
T A zašto baš srpski? | Og hvorfor lige serbisk?
C Sig, at du vil kunne tale med folk på deres eget sprog.
R Želim da razgovaram s ljudima na njihovom [jeziku]. | Jeg vil gerne tale med folk på deres eget sprog.
A Da bih mogao da razgovaram s ljudima. ; Da bih mogla da razgovaram s ljudima. ; Zato što želim da razgovaram s ljudima na njihovom jeziku.
B «Tale med» er razgovarati s + instrumentalis. «På et sprog» er na + lokativ.
E Jezik: lokativ jeziku. Det er folks sprog, ikke dit, derfor ikke svoj.
T #8 S ljudima kao što sam ja? Ja samo sedim na klupi! | Med folk som mig? Jeg sidder bare på en bænk!
C Sig, at de bedste historier er på bænke.
R Najbolje priče su na [klupama]! | De bedste historier er på bænkene!
A Baš s takvima!
B Na har lokativ flertal: -ama.
E Klupa er «bænk».
T #9 E, onda slušajte: na ovoj klupi sam upoznao ženu. | Så hør her: På den her bænk mødte jeg min kone.
C Spørg hvornår.
R Stvarno? [Kada] je to bilo? | Virkelig? Hvornår var det?
A Ispričajte mi!
B «Hvornår» + je + to + datid i intetkøn.
E Kada er «hvornår».
T #10 Hiljadu devetsto šezdeset osme. Pitala me je koliko je sati, a ja nisam imao sat. | I 1968. Hun spurgte mig, hvad klokken var, og jeg havde ikke noget ur.
C Spørg, hvad han så sagde.
R I šta ste joj [rekli]? | Og hvad sagde De til hende?
A I kako ste odgovorili?
B Høflig datid: ste og -li. «Til hende» er joj.
E Reći er «at sige»: rekli.
T #11 «Vreme je za kafu!» | «Det er tid til kaffe!»
C Sig, at det er det bedste svar, du har hørt.
R To je najbolji [odgovor] na svetu! | Det er verdens bedste svar!
A Ha! To ću zapamtiti!
B «I verden» er na svetu. Hankøn: najbolji.
E Odgovor er «svar».
T Slobodno upotrebite! A šta Vam je najteže u srpskom? | Brug det endelig! Og hvad er det sværeste i serbisk?
C Sig kasus, men at du bliver bedre dag for dag.
R Padeži. Ali svakog dana je [lakše]. | Kasus. Men det bliver lettere for hver dag.
A Padeži, ali svakim danom je lakše. ; Najteži su padeži, ali svakog dana je lakše. ; Padeži! Ali polako, biće bolje.
B «Lettere» er den højere grad af lak i intetkøn. «Hver dag» står i genitiv.
E Lak, lakši, og som biord lakše.
T #12 Znam, moja žena je predavala srpski. Ispravljala je i poštara! | Det ved jeg, min kone underviste i serbisk. Hun rettede endda postbuddet!
C Spørg, om hun har et råd til dig.
R Da li bi imala [savet] za mene? | Ville hun have et råd til mig?
A Šta bi ona preporučila?
B Kondicional om en kvinde: bi + -la.
E Savet er «råd».
T #13 Uvek je govorila: pričaj prvo, padeži dolaze posle. | Hun sagde altid: tal først, kasus kommer bagefter.
C Sig, at hun lyder klog.
R Vaša žena je veoma [mudra]. | Deres kone er meget klog.
A To mi se sviđa!
B Kone er hunkøn: mudra.
E Mudar mister a i hunkøn: mudra.
T Jeste! I ne brinite, i mi grešimo! | Ja! Og vær ikke bekymret, vi laver også fejl!
C Sig, at det trøster dig, og spørg, om han spiller skak.
R To me teši! [Igrate] li šah? | Det trøster mig! Spiller De skak?
A To me teši. Da li igrate šah? ; Hvala, to me teši! Da li vi igrate šah? ; E, to me teši! Igrate li vi šah?
B Høfligt spørgsmål med verbet først og li. «Skak» står i akkusativ.
E Igrati: igram, igrate. Med li står verbet forrest.
T #14 Svaki dan, već četrdeset godina! A Vi? | Hver dag, i fyrre år allerede! Og De?
C Sig ja, men ikke så godt.
R Igram, ali ne baš [dobro]. | Jeg spiller, men ikke så godt.
A Malo, iz zabave.
B Gentag verbet som «ja». «Ikke så» er ne baš.
E Dobro er «godt».
T #15 Odlično! Onda ću konačno pobediti. Beli ili crni? | Udmærket! Så vinder jeg endelig. Hvid eller sort?
C Vælg hvid, og foreslå kun at tale serbisk.
R Beli! Ali pričamo samo [srpski]. | Hvid! Men vi taler kun serbisk.
A Crni! Vi počinjete.
B Brikkerne er hankøn flertal: beli. Så verbet om «vi».
E Srpski er «serbisk».
Z Dogovoreno! Sedite, Vi počinjete. | Aftalt! Sæt Dem, De begynder.
! I parken på Kalemegdan sidder der tit folk og spiller skak.

# b1-pet-godina | Za pet godina | Om fem år | Ida | krovovi | Ida og du sidder på taget og taler om fremtiden.
T Gde vidiš sebe za pet godina? | Hvor ser du dig selv om fem år?
C Sig, at du håber, at du har dit eget lille firma.
R Nadam se da ću imati [svoju] malu firmu. | Jeg håber, at jeg har mit eget lille firma.
A Nadam se da ću imati malu firmu. ; Imaću svoju malu firmu, nadam se. ; Voleo bih da imam svoju malu firmu. ; Volela bih da imam svoju malu firmu.
B «Håbe» er nadati se, og efter da kommer futur. «Egen» retter sig efter firmaet.
E Firma er hunkøn: akkusativ svoju malu firmu.
T #4 Ozbiljno? To je hrabro! | Seriøst? Det er modigt!
C Sig, at du er lidt bange, men også glæder dig.
R Malo je [strašno], ali me raduje. | Det er lidt skræmmende, men det glæder mig.
A Strah me je, ali to želim!
B To korte sætninger med ali. «Mig» i akkusativ.
E Strašno er «skræmmende».
T A čime bi se firma bavila? | Og hvad skulle firmaet lave?
C Sig, at I ville reparere gamle cykler.
R Popravljali [bismo] stare bicikle. | Vi ville reparere gamle cykler.
A Mi bismo popravljali stare bicikle. ; Popravkom starih bicikala. ; Popravljali bismo i prodavali stare bicikle.
B Kondicional for «vi», uafsluttet, for det er noget, man gør igen og igen.
E Det lille ord for «vi ville» er bismo.
T #5 Bicikle! Zašto baš stare? | Cykler! Hvorfor lige gamle?
C Sig, at de har sjæl.
R Zato što stari bicikli imaju [dušu]! | Fordi gamle cykler har sjæl!
A Jer su bolji od novih!
B Zato što + subjekt i flertal + akkusativ.
E Duša bliver til dušu.
T #6 I rđu! Gde bi bila radionica? | Og rust! Hvor skulle værkstedet ligge?
C Sig i Zemun, ved floden.
R U Zemunu, blizu [reke]. | I Zemun, nær floden.
A Negde u prizemlju, sa dvorištem.
B Blizu har genitiv: -e.
E Reka bliver til reke.
T #7 S pogledom na Dunav! A ko bi popravljao, a ko pričao s mušterijama? | Med udsigt til Donau! Og hvem skulle reparere, og hvem skulle tale med kunderne?
C Sig, at Marko skulle tale med kunderne!
R Marko bi [pričao] s ljudima! | Marko skulle tale med folk!
A Svi bi radili sve!
B Kondicional om en mand: bi + -o.
E Pričati er «at tale».
T #8 Marko?! Pa on bi zaboravio čiji je bicikl! | Marko?! Han ville jo glemme, hvis cykel det var!
C Sig, at I skriver navne på dem.
R Zato na njima [pišu] imena! | Derfor står der navne på dem!
A Imaćemo spisak!
B «Der står» i flertal er pišu. Na har lokativ: njima.
E Pišu er flertal, fordi imena er flertal.
T Mislili ste na sve! Ja bih volela da pišem priče. | I har tænkt på alt! Jeg ville elske at skrive historier.
C Sig, at hun skal begynde allerede i dag.
R Pa [počni] već danas! | Jamen begynd allerede i dag!
A Počni odmah! ; Onda počni već danas! ; Zašto ne počneš već danas?
B Bydeform af «begynde» til en ven. «Allerede» er već.
E Početi: počnem, og i bydeform počni.
T #9 Večeras? O čemu? | I aften? Om hvad?
C Foreslå, at hun skriver om bygningen.
R Piši o ljudima iz naše [zgrade]! | Skriv om folkene i vores bygning!
A O nama na krovu!
B O har lokativ, iz har genitiv: naše zgrade.
E Zgrada er «bygning».
T #10 O čika Vasi i njegovim vicevima? To bi bila tužna knjiga! | Om onkel Vasa og hans vittigheder? Det ville blive en sørgelig bog!
C Sig, at alle ville købe den.
R Ali svi bi je [kupili]! | Men alle ville købe den!
A Ne, bila bi smešna!
B Kondicional i flertal: bi + -li. «Den» er je.
E Kupiti er «at købe».
T #11 I kome bih je prvo dala da je pročita? | Og hvem skulle jeg først give den til at læse?
C Sig til dig, selvfølgelig.
R [Meni], naravno! | Mig, selvfølgelig!
A Prvo meni!
B «Til mig» i dativ og med tryk: den lange form.
E Meni er den lange form af mi.
T #12 A ako ti se ne svidi? | Og hvis du ikke kan lide den?
C Sig, at du så siger det ærligt, men med kage.
R Reći ću ti iskreno, ali uz [kolač]! | Jeg siger det ærligt, men med kage til!
A Svideće mi se, sigurno!
B Grundformen på -ći skrives for sig. Uz har akkusativ.
E Kolač er «kage».
T #13 Pošteno. A gde ćemo biti za pet godina, ti i ja? | Fair. Og hvor er vi to om fem år?
C Sig her på taget, med bedre stole.
R Ovde na krovu, s boljim [stolicama]! | Her på taget med bedre stole!
A Opet ovde, naravno!
B S har instrumentalis flertal: -im og -ama.
E Stolica er «stol».
T Da! I to je moja prva priča: dvoje na krovu. | Ja! Og det er min første historie: to på et tag.
C Sig, at du glæder dig til at læse den.
R Jedva [čekam] da je pročitam! | Jeg glæder mig til at læse den!
A Jedva čekam! ; Jedva čekam da pročitam! ; Jedva čekam da je čitam!
B «Glæde sig til» er jedva čekati, ordret «knap nok vente». Historien er hunkøn: je.
E Jedva čekam er fast: «jeg kan næsten ikke vente».
T #14 Ali kako se završava? | Men hvordan slutter den?
C Sig, at den ikke skal slutte.
R Ne mora da se [završi]! | Den behøver ikke slutte!
A To ćemo videti za pet godina!
B «Behøver ikke» er ne mora da.
E Završiti se er «at slutte».
Z Prvo moram da je napišem! | Først skal jeg skrive den!
! Za pet godina er «om fem år», og pre pet godina er «for fem år siden».
`),
]
