import { parseStories } from '../dsl'

// «Knjižara na uglu»: en lille boghandel skal lukke, og Ida vil redde den. Aspekt, kondicional, ledsætninger og indirekte tale.

export const STORIES_B1 = parseStories('B1', `
# ida-b1-1 | Natpis na vratima | knjizara:0, kisna-ulica:4
p Od februara je Ida svake subote radila u maloj knjižari na uglu. Posao nije bio težak: otvarala je kutije, ređala knjige i kuvala kafu. Gospodin Petrović, koji je knjižaru vodio već trideset godina, plaćao ju je pola novcem, a pola knjigama.
> Siden februar havde Ida hver lørdag arbejdet i den lille boghandel på hjørnet. Arbejdet var ikke hårdt: Hun åbnede kasser, stillede bøger på plads og lavede kaffe. Hr. Petrović, som havde drevet boghandlen i tredive år, betalte hende halvt i penge og halvt i bøger.
p Jednog jutra je, međutim, na vratima visio natpis. Pisalo je: «Zatvaramo prvog juna. Hvala vam na svemu.» Ida ga je pročitala dvaput, jer je mislila da nije dobro razumela.
> En morgen hang der imidlertid et skilt på døren. Der stod: «Vi lukker den første juni. Tak for alt.» Ida læste det to gange, fordi hun troede, at hun ikke havde forstået det rigtigt.
p Unutra je gospodin Petrović sedeo za stolom i brojao račune. Nije podigao glavu. / – Šta znači onaj natpis? – pitala je Ida. / – Ono što piše – rekao je. – Vlasnik zgrade je podigao kiriju. Od juna bi bila dvostruko veća. A ja ni ovu sadašnju ne plaćam uvek na vreme. / – Zar ne možete da razgovarate s njim? / – S kim? Vlasnika nikad nisam video. Šalje mi samo pisma.
> Indenfor sad hr. Petrović ved bordet og talte regninger. Han så ikke op. / – Hvad betyder det skilt? spurgte Ida. / – Det, der står, sagde han. – Husets ejer har sat huslejen op. Fra juni ville den blive dobbelt så høj. Og jeg betaler ikke engang altid den nuværende til tiden. / – Kan De ikke tale med ham? / – Med hvem? Ejeren har jeg aldrig set. Han sender mig bare breve.
p Pokazao joj je poslednje pismo. Bilo je kratko i hladno. Nova kirija, novi rok: ako ne potpiše ugovor do kraja maja, mora da isprazni prostor.
> Han viste hende det seneste brev. Det var kort og køligt. Ny husleje, ny frist: Hvis han ikke skrev kontrakten under inden udgangen af maj, skulle han rømme lokalet.
p – Da li bar znate kako se zove? – pitala je Ida. / – Pisma potpisuje neka agencija. Za vlasnika sam ja samo red u tabeli: prostor, kirija, rok. – Skinuo je naočare. – Nisam želeo da zatvorim, Ida. Ali nekad čovek prvo napiše natpis, pa tek onda poveruje u njega.
> – Ved De i det mindste, hvad han hedder? spurgte Ida. / – Brevene bliver underskrevet af et bureau. For ejeren er jeg bare en linje i en tabel: lokale, husleje, frist. Han tog brillerne af. – Jeg ønskede ikke at lukke, Ida. Men nogle gange skriver man først skiltet og tror først på det bagefter.
p Celog dana je padala kiša i niko nije ušao. Dok je brisala prašinu sa polica, Ida je razmišljala. Ovde je kupila svoju prvu knjigu na srpskom. Ovde je naučila reč «prašina». Kad bi se knjižara zatvorila, na uglu bi se sigurno otvorila još jedna pekara.
> Det regnede hele dagen, og der kom ingen ind. Mens hun tørrede støv af hylderne, tænkte Ida. Her havde hun købt sin første bog på serbisk. Her havde hun lært ordet «støv». Hvis boghandlen lukkede, ville der helt sikkert åbne endnu en bager på hjørnet.
p Uveče je zatvorila prozor i pomogla gospodinu Petroviću da spusti roletnu. / – Koliko imamo vremena? – pitala je. / – Rok je kraj maja. Šest nedelja – odgovorio je. – Zašto pitate? / – Zato što je šest nedelja mnogo – rekla je Ida. / Nije znala da li je to istina. Ali je zvučalo dobro.
> Om aftenen lukkede hun vinduet og hjalp hr. Petrović med at trække jalousiet ned. / – Hvor meget tid har vi? spurgte hun. / – Fristen er slutningen af maj. Seks uger, svarede han. – Hvorfor spørger De? / – Fordi seks uger er meget, sagde Ida. / Hun vidste ikke, om det var sandt. Men det lød godt.
N knjižara | boghandel (hunkøn) | knjižara, knjižari, knjižaru | Hun arbejder i boghandlen om lørdagen. | Subotom radi u [knjižari]. | Lokativ efter u: -i.
N vlasnik | ejer (hankøn) | vlasnik, vlasnika, vlasniku | Jeg har aldrig set ejeren. (mand) | Nikad nisam video [vlasnika]. | Et menneske i hankøn får -a i akkusativ.
N kirija | husleje (hunkøn) | kirija, kiriju | Han har sat huslejen op. | Podigao je [kiriju]. | Det, han satte op, står i akkusativ: -u.
N natpis | skilt, påskrift (hankøn) | natpis, natpisa | Der hænger et skilt på døren. | Na vratima visi [natpis]. | Skiltet er subjekt: grundform.
N rok | frist (hankøn) | rok, roka | Fristen er fredag. | [Rok] je petak. | Subjekt: grundform.
N zatvoriti | lukke (én gang) | zatvoriti, zatvorila, zatvorim | Hun lukkede vinduet på grund af regnen. | [Zatvorila] je prozor zbog kiše. | Det afsluttede verbum: vinduet er lukket nu. En kvinde: -la.
? Hvorfor vil boghandlen lukke? | Husets ejer vil sætte huslejen op til det dobbelte.
? Hvad ved hr. Petrović om ejeren? | Ikke andet end det, der står i brevene. Han har aldrig set ham.
? Hvor lang tid er der til fristen? | Seks uger, til slutningen af maj.
F Boghandlen og personerne er digtet.
U Belgrado (italiensk Wikipedia) | Belgrado

# ida-b1-2 | Predlog | biblioteka:1, studentski:4
p Te večeri su svi sedeli u Idinoj kuhinji: Marko, Jovana, komšija Vasa i gospođa Nada, koja je donela pitu «za svaki slučaj». Ida im je ispričala šta se desilo i pitala ih šta bi oni uradili.
> Den aften sad de alle i Idas køkken: Marko, Jovana, naboen Vasa og fru Nada, som havde taget en tærte med «for en sikkerheds skyld». Ida fortalte dem, hvad der var sket, og spurgte dem, hvad de ville gøre.
p – Ja bih napisao pismo vlasniku – rekao je Marko. / – Na pismo može i da ne odgovori – rekla je Jovana. – Treba nam nešto što ne može da ne primeti. / – Da zaključamo vrata i progutamo ključ? – predložio je Vasa. / Gospođa Nada ga je pogledala i stavila mu parče pite na tanjir.
> – Jeg ville skrive et brev til ejeren, sagde Marko. / – Et brev kan han jo lade være med at svare på, sagde Jovana. – Vi har brug for noget, han ikke kan undgå at lægge mærke til. / – Skal vi låse døren og sluge nøglen? foreslog Vasa. / Fru Nada så på ham og lagde et stykke tærte på hans tallerken.
p Onda je Ida dobila ideju. / – A kad bismo organizovali veče čitanja? – rekla je. – Svako bi pročitao jednu stranu iz svoje omiljene knjige. Pozvali bismo celu ulicu. Pozvali bismo i novine. / Nastala je tišina. Predlog je bio jednostavan, ali niko nije mogao da nađe grešku u njemu.
> Så fik Ida en idé. / – Hvad nu hvis vi arrangerede en læseaften? sagde hun. – Alle ville læse en side af deres yndlingsbog. Vi ville invitere hele gaden. Vi ville også invitere avisen. / Der blev stille. Forslaget var enkelt, men ingen kunne finde en fejl i det.
p Počeli su da prave spisak. Koliko stolica može da stane u knjižaru? Ko donosi sok? Šta ako vlasnik zabrani takvo veče? Jovana je zapisivala, Vasa je dizao ruku kao u školi, a svaki predlog je bio glasniji od prethodnog. Oko ponoći su imali dve strane planova i nijedno parče pite.
> De begyndte at lave en liste. Hvor mange stole kan der være i boghandlen? Hvem tager saft med? Hvad hvis ejeren forbyder sådan en aften? Jovana skrev ned, Vasa rakte hånden op som i skolen, og hvert forslag var højere end det forrige. Ved midnat havde de to sider med planer og ikke et eneste stykke tærte.
p Sutradan je Ida otišla u knjižaru i iznela svoj predlog gospodinu Petroviću. On ju je slušao, skinuo naočare i dugo ih brisao. / – Dete moje – rekao je – ljudi danas ne čitaju. / – Onda će slušati – odgovorila je Ida. / Dugo je gledao u pod. – Dobro – rekao je. – Ako već zatvaramo, neka knjižara bar jednom bude puna.
> Næste dag gik Ida hen i boghandlen og lagde sit forslag frem for hr. Petrović. Han lyttede til hende, tog brillerne af og pudsede dem længe. / – Mit barn, sagde han, folk læser ikke i dag. / – Så må de lytte, svarede Ida. / Han så længe ned i gulvet. – Godt, sagde han. – Når vi nu alligevel lukker, så lad boghandlen være fuld i det mindste én gang.
p Cele nedelje su delili pozive. Jovana je pozvala svoje studente, Vasa je pozvao društvo sa splava, a gospođa Nada je pozvala sve koje je srela na pijaci. Ida je napisala i jedno pismo vlasniku. Nije tražila da smanji kiriju. Samo ga je pozvala da dođe na veče čitanja.
> Hele ugen delte de invitationer ud. Jovana inviterede sine studerende, Vasa inviterede vennerne fra husbåden, og fru Nada inviterede alle, hun mødte på markedet. Ida skrev også et brev til ejeren. Hun bad ikke om, at han skulle sætte huslejen ned. Hun inviterede ham bare til at komme til læseaftenen.
p – Neće doći – rekao je gospodin Petrović. / – Možda neće – rekla je Ida. – Ali sad bar zna da smo ovde. / U petak, dan pre nego što je trebalo da počnu pripreme, stigla je poruka od Marka: «Moramo da razgovaramo. Nije ništa strašno. Mislim.»
> – Han kommer ikke, sagde hr. Petrović. / – Måske ikke, sagde Ida. – Men nu ved han i det mindste, at vi er her. / Om fredagen, dagen før forberedelserne skulle begynde, kom der en besked fra Marko: «Vi er nødt til at tale sammen. Det er ikke noget slemt. Tror jeg.»
N predlog | forslag (hankøn) | predlog, predloga | Hendes forslag var enkelt. | Njen [predlog] je bio jednostavan. | Subjekt i hankøn: grundform.
N pozvati | invitere, ringe til (én gang) | pozvati, pozvali, pozvala, pozvao | Vi inviterede hele gaden. (blandet gruppe) | [Pozvali] smo celu ulicu. | Det afsluttede verbum: én invitation. Flere: -li.
N veče | aften (intetkøn) | veče, večeri | Den aften regnede det. | Te [večeri] je padala kiša. | Tid i genitiv: veče bliver til večeri.
N knjižara | boghandel (hunkøn) | knjižara, knjižari, knjižaru | Hun gik hen i boghandlen. | Otišla je u [knjižaru]. | Retning: u + akkusativ.
N vlasnik | ejer (hankøn) | vlasnik, vlasnika, vlasniku | Hun skrev et brev til ejeren. | Napisala je pismo [vlasniku]. | Modtageren står i dativ: -u.
N pismo | brev (intetkøn) | pismo, pisma, pismu | I går kom der et brev. | Juče je stiglo [pismo]. | Subjekt i intetkøn. Derfor også stiglo.
? Hvad er Idas forslag? | En læseaften, hvor alle læser en side af deres yndlingsbog.
? Hvad skriver hun til ejeren? | At han er inviteret. Hun beder ikke om lavere husleje.
? Hvad sker der om fredagen? | Marko skriver, at de er nødt til at tale sammen.
F Boghandlen og personerne er digtet. Splavovi, husbåde med caféer, ligger virkelig på Beograds floder.
U Belgrado (italiensk Wikipedia) | Belgrado

# ida-b1-3 | Ponuda iz Beča | most:0, drvored:3
p Našli su se na mostu, na pola puta između njihovih stanova. Marko je stajao naslonjen na ogradu i gledao u vodu. / – Dobio sam ponudu za posao – rekao je. – U Beču. Na godinu dana. / Ida je ćutala. Ispod njih je prolazio brod, toliko polako da je izgledalo kao da stoji.
> De mødtes på broen, halvvejs mellem deres lejligheder. Marko stod lænet op ad rækværket og så ned i vandet. / – Jeg har fået et jobtilbud, sagde han. – I Wien. For et år. / Ida tav. Under dem sejlede et skib forbi, så langsomt at det så ud, som om det stod stille.
p – Kad si je dobio? – pitala je na kraju. / – Pre tri nedelje. / – Pre tri nedelje? I ćutao si sve vreme? / – Hteo sam da ti kažem. Ali ti si stalno pričala o knjižari, pa sam čekao pravi trenutak. / – I ovo je pravi trenutak? Osam dana pre večeri čitanja?
> – Hvornår fik du det? spurgte hun til sidst. / – For tre uger siden. / – For tre uger siden? Og du har tiet stille hele tiden? / – Jeg ville sige det til dig. Men du talte hele tiden om boghandlen, så jeg ventede på det rette øjeblik. / – Og det her er det rette øjeblik? Otte dage før læseaftenen?
p Svađali su se tiho, kao ljudi koji ne žele da ih neko čuje. Ona je rekla da nije ljuta zbog ponude, nego zato što je ćutao. On je rekao da bi se ljutila u svakom slučaju. Ona je rekla da to nije tačno. Oboje su znali da je malo tačno.
> De skændtes lavmælt, som mennesker, der ikke vil have, at nogen hører dem. Hun sagde, at hun ikke var vred over tilbuddet, men fordi han havde tiet stille. Han sagde, at hun ville være blevet vred under alle omstændigheder. Hun sagde, at det ikke passede. De vidste begge, at det passede lidt.
p – Šta bi ti uradila na mom mestu? – pitao je. / – Ne znam. Imam samo jedan predlog: da večeras ne pričamo više o tome. Prvo veče u knjižari, pa onda Beč. / Pogledao ju je kao da hoće još nešto da kaže. Ali trenutak je prošao. / – Laku noć, Ida. / – Laku noć.
> – Hvad ville du gøre i mit sted? spurgte han. / – Det ved jeg ikke. Jeg har kun ét forslag: at vi ikke taler mere om det i aften. Først aftenen i boghandlen og så Wien. / Han så på hende, som om han ville sige noget mere. Men øjeblikket var forbi. / – Godnat, Ida. / – Godnat.
p Ida je otišla kući pešice, kroz ulicu sa velikim drvećem koja joj je uvek bila omiljena. Te večeri joj nije bila lepa. Mislila je na to kako je i sama jednom otišla iz Danske, i kako je njena mama tada ćutala na aerodromu.
> Ida gik hjem til fods gennem gaden med de store træer, som altid havde været hendes yndlingsgade. Den aften syntes hun ikke, den var smuk. Hun tænkte på, hvordan hun også selv engang var rejst fra Danmark, og hvordan hendes mor dengang havde tiet stille i lufthavnen.
p Sutradan je gospodin Petrović u knjižari odmah primetio da nešto nije u redu. Nije pitao ništa. Skuvao je čaj i stavio pred nju staru knjigu pesama. / – Kad sam imao dvadeset pet godina – rekao je – i ja sam dobio ponudu. Iz Trsta. / – I? / – Odlučio sam da ostanem zbog jedne devojke. Ona je otišla u Ameriku. / Ida nije znala da li sme da se smeje. Onda se on nasmejao prvi.
> Næste dag i boghandlen lagde hr. Petrović straks mærke til, at der var noget galt. Han spurgte ikke om noget. Han lavede te og lagde en gammel digtsamling foran hende. / – Da jeg var femogtyve, sagde han, fik jeg også et tilbud. Fra Trieste. / – Og? / – Jeg besluttede mig for at blive på grund af en pige. Hun rejste til Amerika. / Ida vidste ikke, om hun måtte le. Så lo han først.
p – Hoću da kažem – nastavio je – da niko ne može da odluči umesto njega. Ni vi. Ali možete da mu kažete da li biste ga čekali. / Uveče je Ida poslala Marku samo jednu rečenicu: «Nisam još odlučila šta mislim, ali dođi u subotu i donesi knjigu.»
> – Det, jeg vil sige, fortsatte han, er, at ingen kan beslutte det for ham. Heller ikke De. Men De kan sige til ham, om De ville vente på ham. / Om aftenen sendte Ida kun én sætning til Marko: «Jeg har endnu ikke besluttet, hvad jeg mener, men kom på lørdag, og tag en bog med.»
N ponuda | tilbud (hunkøn) | ponuda, ponudu, ponude | Han har fået et tilbud fra Wien. | Dobio je [ponudu] iz Beča. | Det, han fik, står i akkusativ: -u.
N ćutati | tie stille | ćutati, ćutao, ćutala | Hvorfor tav du? (til en mand) | Zašto si [ćutao]? | Det uafsluttede verbum: det varede. En mand: -o.
N odlučiti | beslutte (én gang) | odlučiti, odluči, odlučio, odlučila | Hun har besluttet at blive. | [Odlučila] je da ostane. | En kvinde: -la. Derefter da + nutid.
N veče | aften (intetkøn) | veče, večeri | Det var en smuk aften. | To je bilo lepo [veče]. | Veče er intetkøn i ental: lepo veče.
N knjižara | boghandel (hunkøn) | knjižara, knjižari, knjižaru | Hun taler hele tiden om boghandlen. | Stalno priča o [knjižari]. | Lokativ efter o: -i.
N trenutak | øjeblik (hankøn) | trenutak, trenutka | Vent et øjeblik. (høfligt) | Sačekajte [trenutak]. | En ting i hankøn ændrer sig ikke i akkusativ.
? Hvor længe har Marko kendt til tilbuddet? | I tre uger.
? Hvad er Ida vred over? | At han tav, ikke selve tilbuddet.
? Hvilket råd får hun? | At ingen kan beslutte for Marko, men at hun kan sige, om hun ville vente.
F Personerne er digtet. Broerne over Sava forbinder den gamle bydel med Novi Beograd.
U Sava (italiensk Wikipedia) | Sava

# ida-b1-4 | Veče bez struje | knjizara:0, svece:3
p U subotu u sedam knjižara je bila puna. Ljudi su sedeli na stolicama, na stepenicama i na kutijama. Gospodin Petrović je nosio kravatu koju niko nikad nije video. Marko je došao, ali je stajao pozadi, sa knjigom pod rukom. Ida mu je mahnula. On je mahnuo nazad.
> Lørdag klokken syv var boghandlen fuld. Folk sad på stole, på trappen og på kasser. Hr. Petrović havde et slips på, som ingen nogensinde havde set. Marko kom, men stod bagerst med en bog under armen. Ida vinkede til ham. Han vinkede tilbage.
p Prva je čitala Jovana, a zatim Vasa, koji je izabrao kuvar i pročitao recept za sarmu kao da je ljubavna pesma. Gosti su se smejali i tražili još. A onda se, usred rečenice, ugasilo svetlo.
> Først læste Jovana og derefter Vasa, som havde valgt en kogebog og læste opskriften på kålruller op, som om det var et kærlighedsdigt. Gæsterne lo og ville have mere. Og så, midt i en sætning, gik lyset ud.
p – Nestala je struja – rekao je neko. / – U celoj ulici – rekao je neko drugi, s vrata. / Nastala je gužva. Nekoliko gostiju je ustalo i tražilo jakne. Gospodin Petrović je šapnuo: – Eto. To je kraj.
> – Strømmen er gået, sagde en. / – I hele gaden, sagde en anden henne fra døren. / Der opstod uro. Nogle af gæsterne rejste sig og ledte efter deres jakker. Hr. Petrović hviskede: – Så. Det er slut.
p Ali gospođa Nada je već vadila nešto iz torbe. / – Sveće – rekla je mirno. – Živela sam devedesetih u ovom gradu. Bez sveća ne idem nikud. / Podelila je sveće po redovima. Jedna po jedna su se palile, i knjižara je odjednom izgledala kao mala crkva puna knjiga.
> Men fru Nada var allerede i gang med at tage noget op af tasken. / – Stearinlys, sagde hun roligt. – Jeg boede i den her by i halvfemserne. Jeg går ingen steder uden stearinlys. / Hun delte lysene ud på rækkerne. Et for et blev de tændt, og boghandlen så pludselig ud som en lille kirke fuld af bøger.
p Vasa je izašao da pita kad će doći struja. Vratio se i javio da niko ne zna: možda za sat, možda ujutru. / – Onda nastavljamo bez struje – rekla je Ida, glasnije nego što je planirala. Jedan trenutak se niko nije pomerio. U knjižari je mirisalo na vosak i stari papir. A onda je neko iz poslednjeg reda rekao: – Pa, čitajte!
> Vasa gik ud for at spørge, hvornår strømmen ville komme. Han kom tilbage og meldte, at ingen vidste det: måske om en time, måske i morgen tidlig. / – Så fortsætter vi uden strøm, sagde Ida højere, end hun havde planlagt. Et øjeblik rørte ingen sig. I boghandlen duftede der af voks og gammelt papir. Og så sagde en på bageste række: – Jamen, så læs!
p Niko više nije tražio jaknu. Sledeći je ustao Marko. Ruke su mu malo drhtale, pa je sveću držala Ida. Pročitao je odlomak o čoveku koji odlazi na put da bi naučio gde mu je kuća. Kad je završio, nije pogledao u knjigu, nego u nju.
> Nu ledte ingen mere efter deres jakke. Den næste, der rejste sig, var Marko. Hans hænder rystede lidt, så Ida holdt lyset. Han læste et stykke om en mand, der tager ud at rejse for at lære, hvor hans hjem er. Da han var færdig, så han ikke på bogen, men på hende.
p Zatim je ustao gost kog niko nije poznavao: stariji čovek u sivom kaputu, koji je celo veče sedeo pored vrata. Nije imao knjigu. Uzeo je sveću u ruku, prišao polici, bez traženja izvukao jednu tanku, plavu knjigu i počeo da čita. Čitao je tako da su i sveće, činilo se, slušale. / – Ko je to? – šapnula je Ida. / Gospodin Petrović je slegnuo ramenima. Ali je gledao čoveka kao da pokušava da se seti nekog davno izgubljenog imena.
> Så rejste der sig en gæst, som ingen kendte: en ældre mand i en grå frakke, som havde siddet ved døren hele aftenen. Han havde ingen bog. Han tog et stearinlys i hånden, gik hen til reolen, trak uden at lede en tynd, blå bog ud og begyndte at læse. Han læste sådan, at selv stearinlysene syntes at lytte. / – Hvem er det? hviskede Ida. / Hr. Petrović trak på skuldrene. Men han så på manden, som om han prøvede at huske et navn, han havde glemt for længe siden.
N sveća | stearinlys (hunkøn) | sveća, sveće, sveću | Har du et stearinlys? | Imaš li [sveću]? | Det, man har, står i akkusativ: -u.
N struja | strøm (hunkøn) | struja, struje, struju | Vi spiste uden strøm. (blandet gruppe) | Večerali smo bez [struje]. | Bez har genitiv: -e.
N gost | gæst (hankøn) | gost, gosti, gostiju | Gæsterne kom klokken syv. | [Gosti] su došli u sedam. | Subjekt i flertal: -i.
N knjižara | boghandel (hunkøn) | knjižara, knjižari, knjižaru | Boghandlen var fuld af mennesker. | [Knjižara] je bila puna ljudi. | Subjekt i hunkøn: grundform.
N tražiti | lede efter, bede om | tražiti, tražio, tražila, tražili, tražilo | Gæsterne ledte efter deres jakker. | Gosti su [tražili] jakne. | Det uafsluttede verbum: de var i gang. Flere: -li.
N ruka | hånd, arm (hunkøn) | ruka, ruke, ruku, ruci, rukom | Hun holdt lyset i hånden. | Držala je sveću u [ruci]. | Lokativ efter u: k bliver til c foran -i.
? Hvad læser Vasa op? | En opskrift på kålruller.
? Hvorfor har fru Nada stearinlys med? | Hun boede i byen i halvfemserne og går ingen steder uden.
? Hvad er mærkeligt ved den fremmede gæst? | Han finder en bog på reolen uden at lede, og ingen kender ham.
F Personerne og aftenen er digtet. I 1990’erne var der tit strømafbrydelser i Serbien.
U Belgrado (italiensk Wikipedia) | Belgrado

# ida-b1-5 | Plava knjiga | kiosk:0, studentski:4
p U ponedeljak je Jovana utrčala u knjižaru sa novinama u ruci. Na petoj strani bio je članak: «Veče uz sveće: cela ulica čitala za svoju knjižaru.» Ispod naslova se videla Ida, sa svećom i otvorenim ustima. / – Na svakoj slici izgledam kao riba – rekla je Ida. / – Kao riba koja je u novinama – rekla je Jovana.
> Om mandagen kom Jovana løbende ind i boghandlen med avisen i hånden. På side fem var der en artikel: «Aften med stearinlys: en hel gade læste for sin boghandel.» Under overskriften så man Ida med et stearinlys og åben mund. / – Jeg ligner en fisk på alle billeder, sagde Ida. / – En fisk, der er i avisen, sagde Jovana.
p Od jutra su ulazili ljudi koji ranije nisu dolazili. Neki su kupovali knjige, a svi su hteli da potpišu peticiju koju je Vasa ostavio pored kase. Do podneva su imali dvesta potpisa. Vasa je tvrdio da nijedan nije lažan, «osim možda ona dva moja».
> Fra morgenstunden kom der folk ind, som ikke plejede at komme. Nogle købte bøger, og alle ville skrive under på den underskriftsindsamling, som Vasa havde lagt ved siden af kassen. Ved middagstid havde de to hundrede underskrifter. Vasa påstod, at ingen af dem var falske, «måske lige bortset fra mine to».
p Novine je Vasa zalepio na izlog, odmah ispod natpisa. Jedna devojčica je dugo čitala i jedno i drugo. / – Zašto piše da ćete zatvoriti ako ima toliko ljudi? – pitala je. / – To i mi pitamo vlasnika – rekao je Vasa. – Potpiši ovde. / Imala je sedam godina, ali je njen potpis bio najlepši na celoj strani.
> Avisen klistrede Vasa op på udstillingsvinduet lige under skiltet. En lille pige læste længe både det ene og det andet. / – Hvorfor står der, at I vil lukke, når der er så mange mennesker? spurgte hun. / – Det spørger vi også ejeren om, sagde Vasa. – Skriv under her. / Hun var syv år, men hendes underskrift var den flotteste på hele siden.
p Oko tri su se vrata otvorila i ušao je čovek u sivom kaputu. Plavu knjigu je nosio pod rukom. / – Izvinite, odneo sam je u subotu – rekao je. – U mraku sam zaboravio da platim. Koliko košta? / – Ništa – rekao je gospodin Petrović. – Lepo ste čitali. / Čovek je spustio plavu knjigu na sto, ali je nije pustio iz ruke.
> Ved tretiden gik døren op, og manden i den grå frakke kom ind. Den blå bog havde han under armen. / – Undskyld, jeg tog den med i lørdags, sagde han. – I mørket glemte jeg at betale. Hvad koster den? / – Ingenting, sagde hr. Petrović. – De læste smukt. / Manden lagde den blå bog på bordet, men slap den ikke.
p Čovek je dugo gledao police. / – Kad sam imao deset godina – rekao je – dolazio sam ovde svakog dana posle škole. Nismo imali novca za knjige. Vaš otac mi je dozvoljavao da čitam na stepenicama, dok ne zatvori. Uvek istu, plavu. Nikad mi nije rekao da je kupim ili da idem kući.
> Manden så længe på reolerne. / – Da jeg var ti år, sagde han, kom jeg her hver dag efter skole. Vi havde ikke penge til bøger. Deres far lod mig læse på trappen, indtil han lukkede. Altid den samme, den blå. Han sagde aldrig, at jeg skulle købe den eller gå hjem.
p Gospodin Petrović je polako ustao. / – Ristić – rekao je. – Mali Ristić sa trećeg sprata! / – Dugo me niko nije tako zvao – nasmešio se čovek. – Danas me uglavnom zovu «vlasnik zgrade». / U knjižari je postalo tako tiho da se čulo kako sat otkucava.
> Hr. Petrović rejste sig langsomt. / – Ristić, sagde han. – Lille Ristić fra tredje sal! / – Det er længe siden, nogen har kaldt mig det, smilede manden. – I dag kalder de mig mest «husets ejer». / Der blev så stille i boghandlen, at man kunne høre uret tikke.
p – Dobio sam vaše pismo, gospođice – rekao je Idi. – Moja agencija se bavi kirijama. Ja, priznajem, nisam ni znao da knjižara još postoji. Mislio sam da je odavno zatvorena. / – Skoro da jeste – rekla je Ida i pružila mu peticiju. / Vlasnik je stavio naočare i pročitao potpise, jedan po jedan. A onda je uzeo olovku i dodao svoj.
> – Jeg fik Deres brev, frøken, sagde han til Ida. – Mit bureau tager sig af huslejerne. Jeg må indrømme, at jeg ikke engang vidste, at boghandlen stadig fandtes. Jeg troede, den var lukket for længst. / – Det er den næsten, sagde Ida og rakte ham underskrifterne. / Ejeren tog briller på og læste underskrifterne, én for én. Og så tog han en blyant og tilføjede sin egen.
N vlasnik | ejer (hankøn) | vlasnik, vlasnika, vlasniku | Ejeren underskrev også. | I [vlasnik] je potpisao. | Subjekt: grundform.
N knjižara | boghandel (hunkøn) | knjižara, knjižari, knjižaru | Han købte en bog i boghandlen. | Kupio je knjigu u [knjižari]. | Et sted: u + lokativ.
N potpis | underskrift (hankøn) | potpis, potpisa, potpise | Vi har to hundrede underskrifter. | Imamo dvesta [potpisa]. | Genitiv flertal efter et stort tal.
N novine | avis (hunkøn, altid flertal) | novine, novinama, novina | Hun så sit billede i avisen. | Videla je svoju sliku u [novinama]. | Lokativ flertal: -ama. Novine er altid flertal.
N plav | blå | plav, plavu, plavoj, plava | Han tog den blå bog. | Uzeo je [plavu] knjigu. | Bogen er hunkøn, og her er det akkusativ: -u.
N zatvoriti | lukke (én gang) | zatvoriti, zatvori, zatvorena | Er butikken lukket? | Da li je prodavnica [zatvorena]? | Butikken er hunkøn: -a.
? Hvorfor kommer manden tilbage? | Han glemte at betale for den blå bog.
? Hvordan kender han boghandlen? | Som dreng læste han på trappen hver dag efter skole.
? Hvad gør han med underskrifterne? | Han læser dem og skriver selv under.
F Personerne, artiklen og boghandlen er digtet.
U Belgrado (italiensk Wikipedia) | Belgrado

# ida-b1-6 | Novi natpis | knez:0, pruga:4
p Dogovor je bio kratak. Kirija ostaje ista još pet godina, a knjižara jednom mesečno organizuje veče čitanja. Vlasnik je imao samo jedan uslov: da na tim večerima i on ima svoje mesto, na stepenicama. Gospodin Petrović je stavio potpis ispod njegovog potpisa, a Vasa je otvorio flašu, iako je bilo deset ujutru. / – Ovog puta to nije potpis agencije, nego moj – rekao je Ristić. – A sad skinite onaj tužni natpis. / Svi su klimnuli glavom, i svi su odmah zaboravili.
> Aftalen var kort. Huslejen forbliver den samme i fem år til, og boghandlen holder en læseaften en gang om måneden. Ejeren havde kun én betingelse: at han også har sin egen plads på de aftener, på trappen. Hr. Petrović satte sin underskrift under hans underskrift, og Vasa åbnede en flaske, selv om klokken var ti om morgenen. / – Denne gang er det ikke bureauets underskrift, men min, sagde Ristić. – Og tag så det triste skilt ned. / Alle nikkede, og alle glemte det med det samme.
p Ostalo je još jedno pitanje. Marko je morao da odgovori do petka. U četvrtak uveče sedeli su na krovu i gledali kako se pale svetla. / – Ako odem – rekao je – bojim se da ću ovo izgubiti. / – Šta «ovo»? / – Krov. Grad. Tebe. / Ida je razmislila pre nego što je odgovorila. Ovog puta nije želela da kaže ono što se od nje očekuje.
> Der var endnu et spørgsmål tilbage. Marko skulle svare inden fredag. Torsdag aften sad de på taget og så, hvordan lysene blev tændt. / – Hvis jeg tager af sted, sagde han, er jeg bange for at miste det her. / – Hvad for noget «det her»? / – Taget. Byen. Dig. / Ida tænkte sig om, før hun svarede. Denne gang ville hun ikke sige det, man forventede af hende.
p – Ja sam otišla iz Danske – rekla je – i ništa nisam izgubila. Samo sam dobila još jednu kuću. Idi. Beč nije na Mesecu. Čekaću te, ali ne na aerodromu i ne u suzama. Imaću posla. / – Kakvog posla?
> – Jeg rejste fra Danmark, sagde hun, og jeg mistede ingenting. Jeg fik bare et hjem mere. Tag af sted. Wien ligger ikke på månen. Jeg venter på dig, men ikke i lufthavnen og ikke i tårer. Jeg får nok at lave. / – Hvad for noget?
p Ida je iz džepa izvadila mali ključ. / – Gospodin Petrović hoće da radi manje. Od jula ja vodim knjižaru četiri dana nedeljno. Dao mi je ključ i rekao: «Samo nemojte da menjate kafu.» / Marko je uzeo ključ, pogledao ga i vratio ga u njen dlan. Ništa nije rekao, ali je ovog puta ćutanje bilo lepo.
> Ida tog en lille nøgle op af lommen. / – Hr. Petrović vil gerne arbejde mindre. Fra juli driver jeg boghandlen fire dage om ugen. Han gav mig nøglen og sagde: «De må bare ikke lave om på kaffen.» / Marko tog nøglen, så på den og lagde den tilbage i hendes hånd. Han sagde ikke noget, men denne gang var tavsheden smuk.
p Voz za sever krenuo je prve nedelje u julu. Gospođa Nada je spakovala dovoljno hrane za tri Beča. Ida je stajala na peronu dok voz nije nestao iza krivine, a onda je pogledala na sat. Bilo je petnaest do devet. Za petnaest minuta treba otvoriti. Nije čekala autobus.
> Toget mod nord kørte den første søndag i juli. Fru Nada havde pakket mad nok til tre gange Wien. Ida stod på perronen, indtil toget var forsvundet bag svinget, og så kiggede hun på uret. Klokken var kvart i ni. Om et kvarter skulle der åbnes. Hun ventede ikke på bussen.
p Na stepeništu stanice sedela je gospođa Nada i pravila se da nije plakala. / – Ništa nisi izgubila, dete – rekla je. – Samo je malo dalje. / Idi je u džepu zazvonio telefon. Marko je poslao sliku iz voza: prazna kesa i mrvice od pite. Ispod je pisalo: «Nije stigla ni do Novog Sada.»
> På stationens trappe sad fru Nada og lod, som om hun ikke havde grædt. / – Du har ikke mistet noget, barn, sagde hun. – Han er bare lidt længere væk. / Idas telefon ringede i lommen. Marko havde sendt et billede fra toget: en tom pose og krummer af tærte. Nedenunder stod der: «Den nåede ikke engang til Novi Sad.»
p Na vratima knjižare je i dalje visio stari natpis. Ida ga je skinula, okrenula ga i na drugoj strani napisala novi natpis: «Otvoreno. Uđite i kad ne kupujete.» / Zatim je okrenula ključ u bravi. Prvi kupac je već čekao na stepenicama. Imao je otprilike deset godina.
> På boghandlens dør hang stadig det gamle skilt. Ida tog det ned, vendte det og skrev et nyt skilt på den anden side: «Åbent. Kom ind, også når I ikke køber noget.» / Så drejede hun nøglen i låsen. Den første kunde ventede allerede på trappen. Han var cirka ti år gammel.
N knjižara | boghandel (hunkøn) | knjižara, knjižari, knjižaru, knjižare | Skiltet hænger på boghandlens dør. | Natpis visi na vratima [knjižare]. | Genitiv viser, hvis dør det er: -e.
N ključ | nøgle (hankøn) | ključ, ključa | Hun drejede nøglen i låsen. | Okrenula je [ključ] u bravi. | En ting i hankøn ændrer sig ikke i akkusativ.
N natpis | skilt, påskrift (hankøn) | natpis, natpisa | Hun skrev et nyt skilt. | Napisala je novi [natpis]. | En ting i hankøn ændrer sig ikke i akkusativ.
N čekati | vente på | čekati, čekaću, čekao, čekala | Jeg venter på dig! (i fremtiden) | [Čekaću] te! | Futur: čeka- + -ću, når verbet står først.
N potpis | underskrift (hankøn) | potpis, potpisa | Her mangler Deres underskrift. | Ovde nedostaje vaš [potpis]. | Underskriften er subjekt: det, der mangler.
N izgubiti | miste, tabe (én gang) | izgubiti, izgubila, izgubio | Hun mistede ingenting. | Ništa nije [izgubila]. | En kvinde: -la. Ništa kræver også nægtelsen nije.
? Hvad er ejerens betingelse? | At han har sin plads på trappen, når der er læseaften.
? Hvad svarer Ida Marko? | At han skal tage af sted, og at hun venter på ham.
? Hvad står der på det nye skilt? | «Åbent. Kom ind, også når I ikke køber noget.»
F Personerne og boghandlen er digtet.
U Serbia (italiensk Wikipedia) | Serbia
`)
