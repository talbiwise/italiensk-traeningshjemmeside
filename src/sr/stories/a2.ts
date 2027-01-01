import { parseStories } from '../dsl'

// «Pismo iz lifta»: et gammelt brev dukker op i bygningen, og Ida vil finde ud af, hvem det var til. Datid, fremtid og alle kasus.

export const STORIES_A2 = parseStories('A2', `
# ida-a2-1 | Pismo iz lifta | stepenice:0, jutro:5
p Posle deset godina desilo se čudo. Jednog jutra u januaru Ida je videla čoveka u plavom kombinezonu ispred lifta. Na podu su bili alat, kablovi i jedan sendvič. / – Dobro jutro – rekao je čovek. – Ja sam majstor Zoran. Došao sam da popravim lift. / Ida nije mogla da veruje. Odmah je pozvala komšiju Vasu.
> Efter ti år skete der et mirakel. En morgen i januar så Ida en mand i blåt arbejdstøj foran elevatoren. På gulvet lå der værktøj, ledninger og en sandwich. / – Godmorgen, sagde manden. – Jeg er reparatøren Zoran. Jeg er kommet for at reparere elevatoren. / Ida kunne ikke tro det. Hun ringede straks til naboen Vasa.
p Za pet minuta cela zgrada je stajala na stepenicama. Gospođa Nada je donela kafu. Vasa je doneo stolicu, seo i gledao kao u pozorištu. / – Da li ćete ga stvarno popraviti? – pitao je. / – Ako mi ne budete smetali – rekao je majstor.
> På fem minutter stod hele bygningen på trappen. Fru Nada kom med kaffe. Vasa kom med en stol, satte sig og så på, som var han i teatret. / – Vil De virkelig reparere den? spurgte han. / – Hvis De ikke forstyrrer mig, sagde reparatøren.
p Oko podneva majstor je izašao iz lifta. Ruke su mu bile crne, a u ruci je držao nešto belo. / – Ovo je bilo iza table sa dugmićima – rekao je. – Zato dugme za peti sprat nikad nije dobro radilo. / To je bila koverta. Stara, žuta, zatvorena koverta.
> Ved middagstid kom reparatøren ud af elevatoren. Hans hænder var sorte, og i hånden holdt han noget hvidt. / – Det her lå bag pladen med knapperne, sagde han. – Derfor har knappen til femte sal aldrig virket ordentligt. / Det var en konvolut. En gammel, gul, lukket konvolut.
p Na koverti nije bilo marke. Nije bilo ni prave adrese. Pisalo je samo: «Miri, peti sprat». / – Peti sprat? To je moj stan! – rekla je Ida. / – Ali ti nisi Mira – rekao je Vasa. / – Ko je Mira? – pitala je Ida. Niko nije znao.
> Der var ikke noget frimærke på konvolutten. Der var heller ikke en rigtig adresse. Der stod bare: «Til Mira, femte sal». / – Femte sal? Det er min lejlighed! sagde Ida. / – Men du er ikke Mira, sagde Vasa. / – Hvem er Mira? spurgte Ida. Det var der ingen, der vidste.
p Majstor je pritisnuo dugme. Lift se pomerio, polako i glasno, kao star čovek koji ustaje iz fotelje. Svi su pljeskali. Vasa je obrisao oči. / Te večeri Ida nije išla peške. Vozila se liftom gore i dole, tri puta, a pismo je držala u džepu. Da li sme da ga otvori?
> Reparatøren trykkede på knappen. Elevatoren satte sig i bevægelse, langsomt og højlydt, som en gammel mand, der rejser sig fra lænestolen. Alle klappede. Vasa tørrede øjnene. / Den aften gik Ida ikke på trappen. Hun kørte med elevatoren op og ned tre gange, og brevet havde hun i lommen. Må hun åbne det?
p Sela je za sto i stavila kovertu pored lampe. «To nije moje pismo», mislila je. «Ali ako ga ne otvorim, nikad neću naći Miru.» / Uzela je nož i pažljivo otvorila kovertu. U pismu su bile samo tri rečenice.
> Hun satte sig ved bordet og lagde konvolutten ved siden af lampen. «Det er ikke mit brev,» tænkte hun. «Men hvis jeg ikke åbner det, finder jeg aldrig Mira.» / Hun tog en kniv og åbnede forsigtigt konvolutten. I brevet var der kun tre sætninger.
N pismo | brev (intetkøn) | pismo, pismu, pisma | Jeg har skrevet et brev til Mira. (kvinde) | Napisala sam [pismo] Miri. | Pismo er intetkøn og ændrer sig ikke i akkusativ. Mira får det: dativ.
N majstor | håndværker, reparatør (hankøn) | majstor, majstora, majstoru | Vi ventede på håndværkeren hele dagen. (blandet gruppe) | Ceo dan smo čekali [majstora]. | Et menneske i hankøn får -a i akkusativ.
N koverta | konvolut (hunkøn) | koverta, kovertu, koverti | Hun åbnede konvolutten. | Otvorila je [kovertu]. | Konvolutten er det, hun åbnede: akkusativ, -u.
N lift | elevator (hankøn) | lift, lifta, liftom | Vi tog elevatoren. (blandet gruppe) | Išli smo [liftom]. | Transportmidlet står i instrumentalis uden præposition: -om.
N otvoriti | åbne (én gang) | otvoriti, otvorim, otvori, otvorila | Hun har åbnet brevet. | [Otvorila] je pismo. | Det afsluttede verbum: brevet er åbent nu. En kvinde: -la.
N sprat | etage, sal (hankøn) | sprat, spratu, sprata | Vi bor på femte sal. | Živimo na petom [spratu]. | Lokativ efter na: -u.
? Hvor lå brevet? | Bag pladen med knapperne i elevatoren.
? Hvad stod der på konvolutten? | «Til Mira, femte sal».
? Hvorfor åbner Ida brevet? | Ellers finder hun aldrig Mira.
F Personerne, bygningen og brevet er digtet.
U Belgrado (italiensk Wikipedia) | Belgrado

# ida-a2-2 | Tri rečenice | kafic:0, biblioteka:4
p «Draga Miro! Čekaću te u subotu u pet, kod stare kapije na Kalemegdanu. Ako ne dođeš, razumeću. Tvoj S.» / Nije bilo ni datuma ni prezimena. Ida je pročitala pismo tri puta, a onda je pozvala Marka.
> «Kære Mira! Jeg venter på dig på lørdag klokken fem ved den gamle port på Kalemegdan. Hvis du ikke kommer, forstår jeg det. Din S.» / Der var hverken dato eller efternavn. Ida læste brevet tre gange, og så ringede hun til Marko.
p Našli su se u kafiću. Marko je dugo gledao papir. / – Ona nikad nije dobila ovo pismo – rekao je tiho. – On je čekao i čekao, a ona nije znala. / – Strašno! – rekla je Ida. – Moramo da je nađemo. / – Ida, u Beogradu ima hiljadu žena koje se zovu Mira. I moja baba se zove Mira!
> De mødtes på en café. Marko så længe på papiret. / – Hun fik aldrig det her brev, sagde han stille. – Han ventede og ventede, og hun vidste det ikke. / – Frygteligt! sagde Ida. – Vi må finde hende. / – Ida, i Beograd er der tusind kvinder, der hedder Mira. Min bedstemor hedder også Mira!
p Prvo su pitali komšije. Gospođa Nada se sećala skoro svih. Svaki stanar je kod nje pio kafu. / – Pre mene je u tvom stanu živela jedna porodica iz Niša – rekla je. – Pre njih jedan student, a pre njega … ne sećam se. To je bilo davno. Ja sam ovde tek trideset godina.
> Først spurgte de naboerne. Fru Nada huskede næsten alle. Hver eneste beboer havde drukket kaffe hos hende. / – Før mig boede der en familie fra Niš i din lejlighed, sagde hun. – Før dem en studerende, og før ham … det husker jeg ikke. Det er længe siden. Jeg har kun været her i tredive år.
p Komšija Vasa je imao ideju. U podrumu je bila stara knjiga sa imenima. Tu je morao da bude svaki stanar. Da li je neko pre njih čitao tu knjigu? Stanari se ne sećaju. Sišli su liftom (jer sada može!). U podrumu je bilo hladno i mračno, a Vasin pas se bojao. Podrum je bio pun starih stvari. Čega se ljudi sve ne sete da sačuvaju! Posle pola sata Ida je našla knjigu ispod starog bicikla.
> Naboen Vasa fik en idé. I kælderen lå der en gammel bog med navne. Dér skulle hver beboer stå. Havde nogen læst i den bog før dem? Det husker beboerne ikke. De tog elevatoren ned (for nu kan man jo!). I kælderen var der koldt og mørkt, og Vasas hund var bange. Kælderen var fuld af gamle ting. Tænk, hvad folk finder på at gemme! Efter en halv time fandt Ida bogen under en gammel cykel.
p Čitali su imena, stranu po stranu. Peti sprat, 1971: «Petrović, Jovan, profesor. Petrović, Ana, domaćica. Petrović, Mira, studentkinja.» / – Mira Petrović! – viknula je Ida. – Studentkinja! Sada ima oko sedamdeset pet godina. / Marko nije rekao ništa. Gledao je ime i bio je potpuno beo. / – Šta ti je? – pitala je Ida. / – Ništa – rekao je Marko. – Samo … moja baba se pre udaje zvala Petrović.
> De læste navnene, side for side. Femte sal, 1971: «Petrović, Jovan, professor. Petrović, Ana, husmor. Petrović, Mira, studerende.» / – Mira Petrović! råbte Ida. – Studerende! Nu er hun omkring femoghalvfjerds år. / Marko sagde ikke noget. Han så på navnet og var helt hvid. / – Hvad er der med dig? spurgte Ida. / – Ikke noget, sagde Marko. – Det er bare … min bedstemor hed Petrović, før hun blev gift.
N stanar | beboer, lejer (hankøn) | stanar, stanara, stanari | Beboerne kender hinanden. | [Stanari] se poznaju. | Flertal i hankøn: -i. Ordet er lavet af stan, «lejlighed».
N sećati se | huske | sećati, seća, sećam, sećaju, sećala | Jeg kan ikke huske det. | Ne [sećam] se. | Sećati se har altid se, og det, man husker, står i genitiv.
N podrum | kælder (hankøn) | podrum, podruma, podrumu | Bogen er i kælderen. | Knjiga je u [podrumu]. | Lokativ efter u: -u.
N ime | navn (intetkøn) | ime, imena, imenima | Jeg kan ikke huske hans navn. | Ne sećam se njegovog [imena]. | Sećati se har genitiv. Ime får -en-, før endelsen kommer på: imena.
N naći | finde | naći, našla, nađemo, našli | Har du fundet bogen? (til en kvinde) | Jesi li [našla] knjigu? | Naći er uregelmæssigt: našao, našla, našli.
N čekati | vente (på) | čekati, čekao, čekaću, čeka | Han ventede på hende hele aftenen. | [Čekao] ju je celo veče. | En mand: -o. Det varede længe, så det er det uafsluttede verbum.
? Hvor ville S. mødes med Mira? | Ved den gamle port på Kalemegdan, lørdag klokken fem.
? Hvor lå bogen med navnene? | I kælderen under en gammel cykel.
? Hvorfor bliver Marko hvid i ansigtet? | Hans bedstemor hed Petrović, før hun blev gift.
F Personerne er digtet. I mange ældre boligblokke i Jugoslavien blev der ført en liste over beboerne. Kalemegdan er den store park ved Beograds fæstning.
U Fæstningen i Beograd (italiensk Wikipedia) | Fortezza_di_Belgrado

# ida-a2-3 | Kod stare kapije | zindan:1, bedem:4
p – Ne smemo odmah da joj kažemo – rekao je Marko. – Možda to nije ona. A ako jeste … Ida, moj deda se zove Stevan. / – S! – rekla je Ida. / – Da, ali S. može da bude i Saša, Slobodan ili Srđan. Šta ako je baba volela nekog drugog?
> – Vi må ikke sige det til hende med det samme, sagde Marko. – Måske er det ikke hende. Og hvis det er … Ida, min bedstefar hedder Stevan. / – S! sagde Ida. / – Ja, men S. kan også være Saša, Slobodan eller Srđan. Hvad nu, hvis bedstemor elskede en anden?
p U subotu su otišli na Kalemegdan. Bilo je hladno, ali sunčano. Stara kapija je imala dve okrugle kule i most. Ida je stala ispod kapije i pogledala na sat. Bilo je tačno pet. / – Ovde je stajao – rekla je. – Baš ovde je stajao! Kako je izgledao? Zamisli ga. Mlad čovek u kaputu. Gleda na sat i čeka.
> Om lørdagen tog de op på Kalemegdan. Det var koldt, men solrigt. Den gamle port havde to runde tårne og en bro. Ida stillede sig under porten og så på uret. Klokken var præcis fem. / – Her stod han, sagde hun. – Lige her stod han! Hvordan mon han så ud? Forestil dig ham. En ung mand i frakke. Han ser på uret og venter.
p Pored kapije je stara žena prodavala kokice i razglednice. Nosila je dve kape, jednu preko druge. / – Izvinite, koliko dugo radite ovde? – pitao je Marko. / – Od 1969 – rekla je ponosno. – Ovo mesto je nekad izgledalo drugačije. Videla sam ovde sve: svadbe, svađe, čak i jednog kamilu!
> Ved siden af porten solgte en gammel kvinde popcorn og postkort. Hun havde to huer på, den ene uden på den anden. / – Undskyld, hvor længe har De arbejdet her? spurgte Marko. / – Siden 1969, sagde hun stolt. – Stedet her så anderledes ud engang. Jeg har set alting her: bryllupper, skænderier, ja, endda en kamel!
p Ida joj je pokazala pismo. Žena je stavila naočare i čitala polako. Onda se nasmejala. / – Naravno da ga se sećam! Mladić sa cvećem. Ljubičice! Čekao je do osam uveče. Padala je kiša, a on je stajao tu, bez kišobrana. Dala sam mu kokice. Džabe! / Ime mu ne znam. / – A kako je izgledao? – pitao je Marko. Glas mu je bio tih.
> Ida viste hende brevet. Kvinden tog briller på og læste langsomt. Så lo hun. / – Selvfølgelig husker jeg ham! Den unge mand med blomsterne. Violer! Han ventede til klokken otte om aftenen. Det regnede, og han stod her uden paraply. Jeg gav ham popcorn. Gratis! / Hans navn kender jeg ikke. / – Og hvordan så han ud? spurgte Marko. Hans stemme var lav.
p – Visok. Velike uši – rekla je žena. Pogledala je Marka i zaćutala. – Sine, pa on je izgledao kao ti! / Marko je stavio ruke na uši. Uši su mu bile crvene. Ida je počela da se smeje, a onda je pogledala njegove oči. Sijale su. / – Jednu kesu kokica, molim Vas – rekao je Marko. – Ne, dve. Ovog puta ja plaćam.
> – Høj. Store ører, sagde kvinden. Hun så på Marko og tav. – Min dreng, han så jo ud som dig! / Marko lagde hænderne på ørerne. Ørerne var røde. Ida begyndte at le, og så så hun på hans øjne. De skinnede. / – En pose popcorn, tak, sagde Marko. – Nej, to. Denne gang betaler jeg.
N kapija | port (hunkøn) | kapija, kapije, kapiju, kapiji | De mødtes ved den gamle port. | Našli su se kod stare [kapije]. | Kod kræver genitiv: -e.
N izgledati | se ud | izgledati, izgleda, izgledao, izgledalo, izgledala | Han så træt ud. | [Izgledao] je umorno. | En mand: -o. Efter izgledati står et biord: umorno.
N stajati | stå | stajati, stoji, stajao | Han stod under træet. | [Stajao] je ispod drveta. | Stajati, stojim, men datid stajao.
N kokice | popcorn (altid flertal) | kokice, kokica | En pose popcorn, tak. | Kesu [kokica], molim. | Indholdet står i genitiv flertal: kokica.
N uši | ører (flertal af uvo) | uši | Han har store ører. | Ima velike [uši]. | Uši er hunkøn flertal, derfor velike.
N pogledati | se på (én gang) | pogledati, pogledala, pogledao | Hun så på uret. | [Pogledala] je na sat. | Et kort blik er det afsluttede verbum. En kvinde: -la.
? Hvorfor siger de det ikke straks til bedstemor? | Måske er det ikke hende, eller måske elskede hun en anden.
? Hvor længe ventede den unge mand? | Til klokken otte om aftenen, i regnvejr.
? Hvordan ved Marko, at det var hans bedstefar? | Han var høj og havde store ører, ligesom Marko.
F Zindan er en virkelig port med to runde tårne ved fæstningen i Beograd. Kvinden og hendes historie er digtet.
U Fæstningen i Beograd (italiensk Wikipedia) | Fortezza_di_Belgrado

# ida-a2-4 | Baba ćuti | kuca:0, hleb:2
p U nedelju je Ida opet bila na ručku kod Markove porodice. Nosila je kolač u rukama i pismo u torbi. Torba joj je bila teža nego ikad. / Deda Stevan nije bio tu. Nedeljom je uvek išao na pecanje. / – Nikad ništa ne ulovi – rekla je baba. – Ali se vrati srećan.
> Om søndagen var Ida igen til frokost hos Markos familie. Hun havde en kage i hænderne og et brev i tasken. Tasken føltes tungere end nogensinde. / Bedstefar Stevan var ikke hjemme. Om søndagen tog han altid på fisketur. / – Han fanger aldrig noget, sagde bedstemor. – Men han kommer glad hjem.
p Za stolom su svi pričali glasno. Samo su Ida i Marko ćutali. Baba je to odmah videla. / – Vas dvoje nešto krijete – rekla je. – Ida, jedi. Marko, pričaj.
> Ved bordet talte alle højt. Kun Ida og Marko tav. Det så bedstemor med det samme. / – I to skjuler noget, sagde hun. – Ida, spis. Marko, fortæl.
p – Baba – počeo je Marko – gde si živela kad si bila studentkinja? / – U centru, sa roditeljima. Na petom spratu. Lift nikad nije radio kako treba. Zašto pitaš? / Ida je izvadila kovertu i stavila je na sto, pored hleba. U sobi je postalo tiho.
> – Bedstemor, begyndte Marko, – hvor boede du, da du var studerende? / – I centrum hos mine forældre. På femte sal. Elevatoren virkede aldrig, som den skulle. Hvorfor spørger du? / Ida tog konvolutten frem og lagde den på bordet ved siden af brødet. Der blev stille i stuen.
p Baba je obrisala ruke i uzela pismo. Čitala je tri rečenice kao da čita celu knjigu. Njene ruke su malo drhtale. Dugo je ćutala. Svi su čekali, čak je i sat na zidu kucao tiše. / – To je njegov rukopis – rekla je na kraju. – Uvek je pisao slovo «t» kao mali krst.
> Bedstemor tørrede hænderne og tog brevet. Hun læste de tre sætninger, som om hun læste en hel bog. Hendes hænder rystede lidt. Hun tav længe. Alle ventede, selv uret på væggen tikkede mere stille. / – Det er hans håndskrift, sagde hun til sidst. – Han skrev altid bogstavet «t» som et lille kors.
p – Znaš li šta sam ja mislila? – rekla je. – Mi smo se te zime posvađali. Zbog gluposti! Čekala sam da on prvi kaže nešto. Nije rekao ništa. Bila sam ljuta cele zime. Ljuta na njega, ljuta na sebe! On je uvek bio stidljiv, a ja uvek tvrdoglava. Mislila sam: nije mu stalo do mene. / Suza joj je pala na papir. Ali onda je počela da se smeje. / – A on je stajao na kiši sa ljubičicama, budala moja!
> – Ved I, hvad jeg troede? sagde hun. – Den vinter blev vi uvenner. Over noget fjolleri! Jeg ventede på, at han skulle sige noget først. Han sagde ikke noget. Jeg var vred hele vinteren. Vred på ham, vred på mig selv! Han har altid været genert, og jeg har altid været stædig. Jeg tænkte: han er ligeglad med mig. / En tåre faldt på papiret. Men så begyndte hun at le. / – Og han stod i regnen med violer, det fjols!
p – A kako ste se onda pomirili? – pitala je Ida. / – E, to pitaj njega – rekla je baba. – Ali pismo mu još ne pokazuj. Imam plan. / – Kakav plan? – pitao je Marko, ali baba je opet ćutala. / Ustala je, uzela najveće parče kolača i stavila ga Idi na tanjir. Ida je pogledala babu. Izgledala je kao devojka od dvadeset godina. Kad baba ima plan, mora dobro da se jede.
> – Og hvordan blev I så gode venner igen? spurgte Ida. / – Ja, det må du spørge ham om, sagde bedstemor. – Men vis ham ikke brevet endnu. Jeg har en plan. / – Hvad for en plan? spurgte Marko, men bedstemor tav igen. / Hun rejste sig, tog det største stykke kage og lagde det på Idas tallerken. Ida så på bedstemor. Hun så ud som en pige på tyve år. Når bedstemor har en plan, skal der spises ordentligt.
N ćutati | tie, være stille | ćutati, ćutala, ćutali, ćuti, ćutiš | Hvorfor tier du? | Zašto [ćutiš]? | Ćutati, ćutim: «du» er ćutiš.
N ljut | vred | ljut, ljuta, ljuti | Hun var vred hele dagen. | Bila je [ljuta] ceo dan. | En kvinde: ljuta. Om mad betyder ordet «stærk».
N ruka | hånd, arm (hunkøn) | ruka, ruke, rukama, ruci, ruku | Hun har kolde hænder. | Ona ima hladne [ruke]. | Hænderne er det, hun har: akkusativ flertal, -e.
N plan | plan (hankøn) | plan, plana | Jeg har en plan. | Imam [plan]. | En ting i hankøn ændrer sig ikke i akkusativ.
N pitati | spørge | pitati, pitaš, pitala, pitaj, pitao, pitali | Hvorfor spørger du? | Zašto [pitaš]? | Du: -š. Verbet hører til -am-gruppen.
N uvek | altid | uvek | Han kom altid glad hjem. | [Uvek] se vraćao srećan. | Uvek bøjes ikke. Et verbum med «altid» er uafsluttet.
? Hvad laver bedstefar om søndagen? | Han er på fisketur og fanger aldrig noget.
? Hvorfor var Mira vred dengang? | De var blevet uvenner, og hun troede, at han var ligeglad.
? Hvordan kender hun håndskriften? | Han skrev «t» som et lille kors.
F Personerne er digtet.
U Serbisk mad (italiensk Wikipedia) | Cucina_serba

# ida-a2-5 | Deda na reci | ada:0, savamala:4
p Deda Stevan je sedeo na maloj stolici pored Save. Imao je termos, sendviče i dva štapa za pecanje. U kofi nije bilo nijedne ribe. / – Dobar dan, deda! – rekao je Marko. – Koliko si ulovio? / – Tiho! – rekao je deda. – Danas su ribe pametnije nego inače. Videla me je jedna velika riba i otišla.
> Bedstefar Stevan sad på en lille stol ved Sava. Han havde en termokande, sandwicher og to fiskestænger. Der var ikke en eneste fisk i spanden. / – Goddag, bedstefar! sagde Marko. – Hvor mange har du fanget? / – Stille! sagde bedstefar. – I dag er fiskene klogere end ellers. En stor fisk så mig og svømmede væk.
p Ida je sela pored njega. Reka je bila siva i mirna. Jedno vreme su samo ćutali i gledali vodu. / – Deda Stevane – rekla je Ida – kako ste upoznali baba Miru? / Deda je pogledao nju, pa Marka, pa reku.
> Ida satte sig ved siden af ham. Floden var grå og rolig. Et stykke tid sad de bare i stilhed og så på vandet. / – Bedstefar Stevan, sagde Ida, – hvordan lærte De bedstemor Mira at kende? / Bedstefar så på hende, så på Marko og så på floden.
p – Na fakultetu. Bila je najbolja studentkinja, a ja najgori student. Pomagala mi je iz matematike. Zaljubio sam se posle treće jednačine. / – A onda? – pitao je Marko. / – Onda sam bio glup. Posvađali smo se, i ja sam joj napisao pismo. Nisam imao hrabrosti da zvonim na vrata, pa sam ga stavio u lift, pored dugmeta za njen sprat. Mislio sam: svako jutro ide liftom, videće ga.
> – På universitetet. Hun var den bedste studerende, og jeg var den dårligste. Hun hjalp mig med matematik. Jeg blev forelsket efter den tredje ligning. / – Og så? spurgte Marko. / – Så var jeg dum. Vi blev uvenner, og jeg skrev et brev til hende. Jeg havde ikke mod til at ringe på døren, så jeg satte det i elevatoren ved siden af knappen til hendes etage. Jeg tænkte: hun tager elevatoren hver morgen, hun får øje på det.
p – I nije došla – rekao je deda. – Čekao sam tri sata. Mislio sam da je to kraj. Mislio sam da voli drugog. Nikad je nisam pitao zašto. Bilo me je sramota. / – Pedeset godina! – rekla je Ida. – I nikad je niste pitali? / – Dete, ljudi se plaše pitanja više nego odgovora.
> – Og hun kom ikke, sagde bedstefar. – Jeg ventede i tre timer. Jeg troede, at det var slut. Jeg troede, at hun elskede en anden. Jeg har aldrig spurgt hende hvorfor. Jeg skammede mig. / – Halvtreds år! sagde Ida. – Og De har aldrig spurgt hende? / – Barn, folk er mere bange for spørgsmålene end for svarene.
p – Pa kako ste se pomirili? – pitao je Marko. / – U proleće smo se slučajno sreli u autobusu. Bila je gužva, a ona mi je stala na nogu. Jako! Rekla je «izvini», ja sam rekao «ništa», i oboje smo počeli da se smejemo. Izašli smo zajedno. I eto, još idemo zajedno. Pedeset godina zajedno, u istom autobusu!
> – Og hvordan blev I så gode venner igen? spurgte Marko. / – Om foråret mødtes vi tilfældigt i bussen. Der var trængsel, og hun trådte mig over foden. Hårdt! Hun sagde «undskyld», jeg sagde «det gør ikke noget», og så begyndte vi begge to at le. Vi steg af sammen. Og ja, vi følges stadig ad. Halvtreds år sammen i den samme bus!
p Jedan štap se pomerio. – Štap! – viknula je Ida. Deda je skočio, povukao – i izvukao staru cipelu. / – Vidiš? – rekao je ozbiljno. – Reka uvek nešto vrati. Samo moraš da imaš strpljenja. / Ida je pomislila na lift, na pismo i na babin plan. – U subotu u pet, da li ste slobodni? – pitala je. – Baba hoće da ide na Kalemegdan.
> Den ene fiskestang bevægede sig. – Stangen! råbte Ida. Bedstefar sprang op, trak – og halede en gammel sko op. / – Kan du se? sagde han alvorligt. – Floden giver altid noget tilbage. Man skal bare have tålmodighed. / Ida kom til at tænke på elevatoren, på brevet og på bedstemors plan. – På lørdag klokken fem, har De tid der? spurgte hun. – Bedstemor vil gerne op på Kalemegdan.
N reka | flod (hunkøn) | reka, reku, reci, reke | Han sad ved floden hele dagen. | Ceo dan je sedeo pored [reke]. | Pored kræver genitiv: -e.
N riba | fisk (hunkøn) | riba, ribe, ribu | Vi har ikke fanget en eneste fisk. (blandet gruppe) | Nismo ulovili nijednu [ribu]. | Fisken er det, man ikke har fanget: akkusativ, -u.
N štap | stok, stang (hankøn) | štap, štapa | Fiskestangen er ny. | [Štap] za pecanje je nov. | Štap er hankøn, derfor nov.
N misliti | tænke, tro | misliti, mislio, misli, mislila | Jeg troede, at det var slut. (mand) | [Mislio] sam da je to kraj. | En mand: -o.
N deda | bedstefar (hankøn) | deda, dede, dedi, dedu | Jeg var på besøg hos min bedstefar. (kvinde) | Bila sam kod [dede]. | Deda er en mand, men ender på -a og bøjes som hunkøn: genitiv -e efter kod.
N zajedno | sammen | zajedno | De steg af bussen sammen. (mænd eller blandet) | [Zajedno] su izašli iz autobusa. | Zajedno bøjes ikke.
? Hvorfor ringede Stevan ikke på døren? | Han havde ikke mod til det.
? Hvordan blev de gode venner igen? | De mødtes i bussen, og Mira trådte ham over foden.
? Hvad fanger bedstefar? | En gammel sko.
F Sava løber ud i Donau i Beograd, og mange fisker ved bredden. Personerne er digtet.
U Sava (italiensk Wikipedia) | Sava

# ida-a2-6 | U subotu u pet | kalemegdan-park:0, zalazak:5
p Deda Stevan nije voleo iznenađenja. Ipak je u subotu obukao svoj najbolji kaput. / – Zašto idemo na Kalemegdan po ovoj zimi? – pitao je Marka u autobusu. / – Zbog zdravlja, deda. / – Zdravije je kod kuće, pored peći.
> Bedstefar Stevan brød sig ikke om overraskelser. Alligevel tog han sin bedste frakke på om lørdagen. / – Hvorfor skal vi op på Kalemegdan i den her kulde? spurgte han Marko i bussen. / – For sundhedens skyld, bedstefar. / – Det er sundere derhjemme ved ovnen.
p Park je bio skoro prazan. Kod stare kapije Marko je stao. / – Deda, sačekaj ovde malo. Zaboravio sam nešto. / – Šta si zaboravio? Marko! / Ali Marko je već nestao iza zida. Zid je bio visok i širok. Tamo su ga čekali Ida, Vasa, gospođa Nada i pas. Svi su ćutali. I pas.
> Parken var næsten tom. Ved den gamle port standsede Marko. / – Bedstefar, vent lige her. Jeg har glemt noget. / – Hvad har du glemt? Marko! / Men Marko var allerede forsvundet bag muren. Muren var høj og bred. Der ventede Ida, Vasa, fru Nada og hunden på ham. Alle var stille. Også hunden.
p Deda je stajao sam ispod kapije. Pogledao je na sat: pet manje pet. Onda je podigao glavu i prepoznao mesto. Stavio je ruku na hladan kamen. Lice mu se promenilo. Polako je popravio kaput, kao mladić pre sastanka.
> Bedstefar stod alene under porten. Han så på uret: fem minutter i fem. Så løftede han hovedet og genkendte stedet. Han lagde hånden på den kolde sten. Hans ansigt forandrede sig. Langsomt rettede han på frakken som en ung mand før et stævnemøde.
p Tačno u pet čuo je korake. Preko mosta je dolazila baba Mira. U jednoj ruci je držala štap, a u drugoj staro žuto pismo. Njegovo pismo. / – Kasniš – rekao je deda. Glas mu je drhtao. / – Samo pedeset godina – rekla je baba. – Nisam zaboravila. Ja ništa ne zaboravljam. – Lift nije radio.
> Præcis klokken fem hørte han skridt. Over broen kom bedstemor Mira. I den ene hånd holdt hun en stok og i den anden et gammelt, gult brev. Hans brev. / – Du kommer for sent, sagde bedstefar. Hans stemme rystede. / – Kun halvtreds år, sagde bedstemor. – Jeg har ikke glemt det. Jeg glemmer ingenting. – Elevatoren virkede ikke.
p Iz džepa kaputa deda je izvadio nešto malo i plavo. Ljubičice! Male, plave ljubičice. / – Kako si znao? – pitala je baba. / – Nisam znao. Ali svake godine, istog dana, kupim ljubičice. Ti uvek pitaš zašto, a ja uvek kažem: bile su na sniženju.
> Op af frakkelommen tog bedstefar noget lille og blåt. Violer! Små, blå violer. / – Hvordan vidste du det? spurgte bedstemor. / – Det vidste jeg ikke. Men hvert år på den samme dag køber jeg violer. Du spørger altid hvorfor, og jeg siger altid: de var på tilbud.
p Iza zida je Ida brisala oči rukavicom. Vasa je rekao da mu je nešto upalo u oko. Sunce je polako zalazilo nad dve reke. / – Znaš – rekla je Ida Marku – ako ti nekad napišem pismo, neću ga staviti u lift. / – Nego? / Pogledala ga je i nasmejala se. – Zvoniću na vrata.
> Bag muren tørrede Ida øjnene med handsken. Vasa sagde, at han havde fået noget i øjet. Solen gik langsomt ned over de to floder. / – Ved du hvad, sagde Ida til Marko, – hvis jeg en dag skriver et brev til dig, lægger jeg det ikke i elevatoren. / – Men? / Hun så på ham og smilede. – Så ringer jeg på døren.
N ljubičica | viol (hunkøn) | ljubičica, ljubičice | Han købte violer. | Kupio je [ljubičice]. | Blomsterne er det, han købte: akkusativ flertal, -e.
N kaput | frakke (hankøn) | kaput, kaputa, kaputu | Brevet var i frakkens lomme. | Pismo je bilo u džepu [kaputa]. | Lommen hører til frakken: genitiv, -a.
N zid | mur, væg (hankøn) | zid, zida, zidu | De stod bag muren. (mænd eller blandet) | Stajali su iza [zida]. | Iza kræver genitiv: -a.
N pismo | brev (intetkøn) | pismo, pisma, pismu, pisama | Der er mange breve i kassen. | U kutiji ima mnogo [pisama]. | Efter mnogo står genitiv flertal, og her kommer et a ind: pisama.
N zaboraviti | glemme | zaboraviti, zaboravio, zaboravila | Hvad har du glemt? (til en mand) | Šta si [zaboravio]? | En mand: -o. Det er det afsluttede verbum.
N znati | vide | znati, znam, znao, znaš, znala | Hvordan vidste du det? (til en mand) | Kako si [znao]? | En mand: -o.
? Hvad gør Marko ved porten? | Han siger, at han har glemt noget, og gemmer sig bag muren.
? Hvad siger Mira om, hvorfor hun kommer for sent? | At elevatoren ikke virkede.
? Hvorfor havde bedstefar violer med? | Det køber han hvert år på den samme dag.
F Personerne og historien er digtet. Fra Kalemegdan kan man se Sava løbe ud i Donau, og mange kommer for at se solnedgangen.
U Fæstningen i Beograd (italiensk Wikipedia) | Fortezza_di_Belgrado
`)
