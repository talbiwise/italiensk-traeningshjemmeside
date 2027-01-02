import { parseUnits } from '../dsl'

// Lektionerne på B2: passiv, futur II, tillægsform af verber, aspektets nuancer, argumentation og ordforråd om samfund og kultur.

export const UNITS_B2 = parseUnits('B2', `
@ pasiv | glagoli | Passiv: bogen er skrevet
K Passiv laves med biti + en form på -n, -na, -no eller -t, -ta, -to: Knjiga je napisana. Den bruges, når det er vigtigere, hvad der skete, end hvem der gjorde det.
S Find det, der bliver gjort noget ved. Det er subjekt.
S Lav formen: -ati bliver til -an (napisan), -iti til -en eller -jen (kupljen), -nuti og -eti tit til -t (prekinut, uzet).
S Ret endelsen efter subjektets køn og tal.
H verbum | passiv form
R potpisati | potpisan
R sagraditi | sagrađen
R prevesti | preveden
R zauzeti | zauzet
R objaviti | objavljen
L Kønnet følger det, der bliver gjort noget ved
R hankøn | pisan, zatvoren, zauzet
R hunkøn | pisana, zatvorena, zauzeta
R intetkøn | pisano, zatvoreno, zauzeto
R flertal | pisani, pisane, pisana
X Most je sagrađen pre sto godina. | Broen blev bygget for hundrede år siden.
X Ugovor još nije potpisan. | Kontrakten er ikke underskrevet endnu.
M Je i datid | Most je sagrađen betyder både «er bygget» og «blev bygget». Vil man understrege, at det var sådan dengang, siger man bio je sagrađen.
M Hvem gjorde det | Agens står efter od eller, mest i skrift, od strane + genitiv. I tale vælger man helst en aktiv sætning.
M Bogstaver, der skifter | t bliver ć (platiti, plaćen), d bliver đ (sagraditi, sagrađen), v bliver vlj (objaviti, objavljen), s bliver š (pokositi, pokošen).
P Hvad er subjekt, og hvilket køn har det? Formen er et tillægsord og retter sig efter det.
1 Brevet er skrevet på latin. | Pismo je [napisano<napisati] na latinskom. | Pismo er intetkøn: napisan får -o.
2 Museet blev åbnet i 1844. | Muzej je [otvoren<otvoriti] 1844. godine. | Muzej er hankøn: -en uden endelse.
3 Bogen er oversat til dansk. | Knjiga je [prevedena<prevesti] na danski. | Knjiga er hunkøn: preveden + -a.
4 Billetterne er allerede solgt. | Karte su već [prodate|prodane<prodati]. | Karte er hunkøn flertal: -e. Både prodate og prodane bruges.
5 Regningen er betalt. | Račun je [plaćen<platiti]. | T bliver til ć i platiti: plaćen.
6 Er pladsen optaget? | Da li je mesto [zauzeto<zauzeti]? | Mesto er intetkøn: zauzet + -o.
7 Alle blev inviteret. | Svi su [pozvani<pozvati]. | Svi er flertal: pozvan + -i.
8 Kirken er bygget af sten. | Crkva je [sagrađena|izgrađena<sagraditi] od kamena. | D bliver til đ, og crkva er hunkøn: -a.
9 Mødet blev afbrudt. | Sastanak je [prekinut<prekinuti]. | Verber på -nuti får -nut.
10 Resultaterne bliver offentliggjort i morgen. | Rezultati će biti [objavljeni<objaviti] sutra. | V bliver til vlj, og resultaterne er hankøn flertal: -i.

@ futur-dva | glagoli | Futur II: når jeg bliver, hvis jeg får
K Efter kad, ako, čim og dok om fremtiden bruger serbisk ofte budem + formen på -o, -la, -li: Kad budem imala vremena, zvaću te. I hovedsætningen står almindelig futur.
S Ledsætning om fremtiden: kad, ako, čim, dok.
S Uafsluttet verbum: budem + datidsformen.
S Afsluttet verbum: nutid er kortere og mere almindelig: kad dođem. Budem došao er også rigtigt.
H person | form
R ja | budem pevao, budem pevala
R ti | budeš pevao, budeš pevala
R on, ona | bude pevao, bude pevala
R mi | budemo pevali
R vi | budete pevali
R oni | budu pevali
X Ako bude padala kiša, ostajemo kod kuće. | Hvis det regner, bliver vi hjemme.
X Kad budemo stari, živećemo na selu. | Når vi bliver gamle, skal vi bo på landet. (blandet gruppe)
M Ikke i hovedsætningen | Budem kan ikke stå alene om fremtiden. Hovedsætningen har ću, ćeš, će: Zvaću te, kad budem mogla.
M Budem alene | Kad budem velika: «når jeg bliver stor». Her er budem selv verbet, og der kommer ikke noget efter på -la.
P Er det ledsætningen (når, hvis, så snart) eller hovedsætningen?
1 Når jeg har tid, ringer jeg til dig. (kvinde) | Kad [budem<biti] imala vremena, zvaću te. | «Jeg» efter kad om fremtiden: budem.
2 Hvis I får brug for hjælp, så ring. | Ako vam [bude<biti] trebala pomoć, zovite. | Hjælpen er subjekt: bude trebala.
3 Så snart vi ved noget, skriver vi. (blandet gruppe) | Čim budemo nešto [znali<znati], pisaćemo vam. | Budemo + formen på -li.
4 Når du bliver stor, forstår du det. (til en pige) | Kad [budeš<biti] velika, razumećeš. | «Du» efter kad om fremtiden: budeš.
5 Hvis det sner, kører bussen ikke. | Ako bude [padao<padati] sneg, autobus neće ići. | Sneen er hankøn: -o.
6 Når de kommer, spiser vi. (afsluttet verbum) | Kad [dođu<doći], ješćemo. | Et afsluttet verbum kan stå i nutid om fremtiden.
7 Jeg fortæller det til alle, der vil høre det. | Reći ću svima koji budu [hteli<hteti] da čuju. | Budu + formen på -li.
8 Så længe jeg lever, glemmer jeg det ikke. (mand) | Dok budem [živeo<živeti], neću zaboraviti. | En mand: -eo.
9 Hvis du kan, så kom tidligere. (til en mand) | Ako budeš [mogao<moći], dođi ranije. | En mand: mogao.
10 Når I skal rejse, så sig til. | Kad [budete<biti] putovali, javite se. | «I» efter kad om fremtiden: budete.

@ prilog-sadasnji | glagoli | Mens man gør noget: -ći
K Formen på -ći betyder «mens man …» eller «ved at …»: Učio je jezik gledajući filmove. Den laves af de-formen i nutid: gledaju + ći. Den ændrer sig aldrig.
S Tag de-formen i nutid: čitaju, rade, pišu.
S Sæt -ći på: čitajući, radeći, pišući.
S Subjektet skal være det samme i begge dele af sætningen.
H de-formen | -ći
R slušaju | slušajući
R govore | govoreći
R plaču | plačući
R idu | idući
X Ušla je u sobu pevajući. | Hun kom syngende ind på værelset.
X Zaspao je slušajući radio. | Han faldt i søvn, mens han hørte radio.
M Kun uafsluttede verber | Formen viser noget, der er i gang, så den kan kun laves af uafsluttede verber. Om noget, der er færdigt først, bruges -vši.
M Blevet til tillægsord | Idući betyder også «næste»: iduće nedelje. Sledeći, moguć og vruć er lavet på samme måde.
M I tale | I daglig tale siger man oftere dok: Zaspao je dok je slušao radio.
P Begynd med de-formen i nutid. Endelsen er altid den samme.
1 Han lærte serbisk ved at se film. | Naučio je srpski [gledajući<gledati] filmove. | Gledaju + ći.
2 Hun svarede leende. | Odgovorila je [smejući<smejati se] se. | Smeju se + ći: smejući se.
3 Da de gik hjem, mødte de Ana. | [Idući<ići] kući, sreli su Anu. | Idu + ći.
4 Han tjener til livet ved at skrive. | Zarađuje za život [pišući<pisati]. | Pišu + ći.
5 Man lærer ved at lave fejl. | Čovek uči [grešeći<grešiti]. | Greše + ći.
6 Hun sad og læste avis. (ordret «læsende avis») | Sedela je [čitajući<čitati] novine. | Čitaju + ći.
7 Ærligt talt ved jeg det ikke. | Iskreno [govoreći<govoriti], ne znam. | Govore + ći. En fast vending.
8 Da jeg ikke kendte nogen, gik jeg hjem. (kvinde) | Ne [poznavajući|poznajući|znajući<poznavati] nikoga, otišla sam kući. | Poznavati laver formen af stammen poznava-: poznavajući.
9 De ventede stående. | Čekali su [stojeći<stajati]. | Stoje + ći.
10 Mens han arbejdede om natten, lærte han om dagen. | [Radeći<raditi] noću, učio je danju. | Rade + ći.

@ prilog-prosli | glagoli | Efter at have gjort noget: -vši
K Formen på -vši betyder «efter at have …»: Pročitavši pismo, zaplakala je. Den laves af afsluttede verber og hører mest hjemme i skrift.
S Tag grundformen uden -ti: pročita-.
S Sæt -vši på: pročitavši.
S Verber på -ći: došavši, otišavši, rekavši, stigavši.
H grundform | -vši
R videti | videvši
R uzeti | uzevši
R ući | ušavši
R pasti | pavši
X Videvši policajca, usporio je. | Da han så betjenten, satte han farten ned.
X Ušavši u kuću, skinula je cipele. | Da hun var kommet ind i huset, tog hun skoene af.
M Samme subjekt | Det skal være den samme person, der gør begge ting. Ellers bruges pošto eller kad: Pošto je on otišao, ona je zaplakala.
M I tale | Man siger hellere kad je pročitala pismo. Formen på -vši er god at kende, når man læser.
M Bivši | Bivši er blevet til et tillægsord: «tidligere, eks-»: bivši predsednik, moj bivši.
P Hvad skete først? Det verbum er afsluttet og får -vši.
1 Da hun havde læst brevet, ringede hun til ham. | [Pročitavši<pročitati] pismo, pozvala ga je. | Pročita- + vši.
2 Da han var kommet hjem, lavede han kaffe. | [Došavši|Stigavši<doći] kući, skuvao je kafu. | Doći bruger stammen fra datid: došao, došavši.
3 Uden at have sagt et ord gik han. | Otišao je ne [rekavši<reći] ni reč. | Reći bruger stammen fra datid: rekao, rekavši.
4 Da hun havde slukket lyset, lagde hun sig. | [Ugasivši<ugasiti] svetlo, legla je. | Ugasi- + vši.
5 Da de havde spist, gik de tur. (mænd eller blandet) | [Ručavši<ručati], krenuli su u šetnju. | Ruča- + vši.
6 Da han hørte nyheden, satte han sig. | [Čuvši<čuti] vest, seo je. | Ču- + vši.
7 Hendes tidligere chef | Njen [bivši<biti] šef | Bi- + vši er blevet et tillægsord: «tidligere».
8 Da han havde glemt nøglen, ventede han på trappen. | [Zaboravivši<zaboraviti] ključ, čekao je na stepenicama. | Zaboravi- + vši.
9 Da hun havde taget sin taske, gik hun ud. | [Uzevši<uzeti] torbu, izašla je. | Uze- + vši.
10 Da de havde åbnet døren, så de en kat. (mænd eller blandet) | [Otvorivši<otvoriti] vrata, ugledali su mačku. | Otvori- + vši.

@ trebalo-je | glagoli | Skulle have, kunne have, var lige ved
K Når noget burde eller kunne være sket, står modalverbet i datid: Trebalo je da pozoveš («du skulle have ringet»), Mogla si da kažeš («du kunne have sagt det»).
S Burde have: trebalo je da + nutid. Trebalo ændrer sig ikke.
S Kunne have: mogao, mogla, mogli + da + nutid.
S Var lige ved: umalo + nægtet datid, eller zamalo.
H dansk | serbisk
R jeg burde | trebalo bi da
R jeg skulle have | trebalo je da
R det kunne være sket | moglo je da se desi
R det er muligt, at | moguće je da
R det må være | mora da
X Trebalo je da mi kažeš. | Du skulle have sagt det til mig.
X Mora da su zaspali. | De må være faldet i søvn. (blandet gruppe)
M Mora da | Mora da + datid eller nutid er en slutning: «det må være sådan». Mora ændrer sig ikke, heller ikke om flere.
M Umalo | Umalo nisam pala: «jeg var lige ved at falde». Nægtelsen oversættes ikke.
P Er det et råd, en bebrejdelse, en mulighed eller en slutning?
1 Du skulle have ringet til mig. | [Trebalo<trebati] je da me pozoveš. | «Skulle have» er trebalo je da, ens for alle personer.
2 I kunne have kommet tidligere. | [Mogli<moći] ste da dođete ranije. | «Kunne have» følger personen: mogli ste.
3 De må være kommet for sent. (mænd eller blandet) | [Mora<morati] da su zakasnili. | En slutning: mora da, også om flere.
4 Jeg var lige ved at glemme det! (mand) | [Umalo|Zamalo] nisam zaboravio! | Umalo + nægtet datid: «var lige ved».
5 Du burde hvile dig. | Trebalo [bi] da se odmoriš. | «Burde» er kondicional: trebalo bi da.
6 Vi skulle ikke have sagt det. | [Nije] trebalo da to kažemo. | Nægtet «skulle have»: nije trebalo da.
7 Det kunne være gået værre. | [Moglo<moći] je da bude i gore. | Uden subjekt: moglo je da.
8 Måske har de ikke hørt dig. (mænd eller blandet) | [Možda] te nisu čuli. | «Måske» er možda, uden da.
9 Du havde ikke behøvet at komme. (til en mand) | Nisi [morao<morati] da dođeš. | «Behøvede ikke» er nisi morao.
10 Hun må være træt. | Mora [da] je umorna. | En slutning er mora da + sætningen.

@ prefiksi | glagoli | Små ord foran verbet: po-, za-, na-, iz-
K Et lille ord foran verbet gør det afsluttet, men det lægger også betydning til: pevati (synge), zapevati (begynde at synge), otpevati (synge en sang til ende). Popričati er «snakke lidt».
S Za-: begynde: zaplakati, zaspati, zasmejati se.
S Po-: lidt, et stykke tid eller alle efter hinanden: posedeti, popričati.
S Na- + se: så man har fået nok: naspavati se, najesti se.
S Pre-: om igen, for meget eller over: prepisati, preterati.
H lille ord | verbum | betydning
R za- | zavoleti | komme til at holde af
R po- | porazgovarati | tale lidt sammen
R na- se | napiti se | drikke sig utørstig, fuld
R do- | dovršiti | gøre det sidste færdigt
R raz- | raspakovati | pakke ud
R od- | odspavati | tage en lur
X Zaplakala je od sreće. | Hun brast i gråd af glæde.
X Napričali smo se. | Vi fik snakket igennem. (blandet gruppe)
M Ikke altid til at gætte | Prefikset kan give et helt nyt verbum: dati (give), prodati (sælge), izdati (forråde, udgive), zadati (give for), predati (aflevere). Lær dem som selvstændige ord.
P Begynder det, varer det lidt, eller får man nok af det?
1 Hun begyndte at le. | [Zasmejala<smejati eller zasmejati=zasmejati] se. | Za- viser, at det begynder.
2 Lad os sidde lidt her. | Hajde da malo [posedimo<sedeti eller posedeti=posedeti] ovde. | Po- viser, at det kun varer lidt.
3 Endelig har jeg sovet nok! (kvinde) | Najzad sam se [naspavala<zaspati eller naspavati=naspavati]! | Na- + se: til man har fået nok.
4 De kom til at holde af byen. (mænd eller blandet) | [Zavoleli<voleti eller zavoleti=zavoleti] su grad. | Za- viser, at følelsen begyndte.
5 Skriv teksten af! (til en elev) | [Prepiši<prepisati eller opisati=prepisati] tekst! | Pre- er her «om igen»: skrive af.
6 Han overdriver altid. | Uvek [preteruje<preterivati eller terati=preterivati]. | Pre- er her «for meget»: preterivati, overdrive.
7 Har du pakket kufferten ud? (til en mand) | Jesi li [raspakovao<spakovati eller raspakovati=raspakovati] kofer? | Raz- skiller ad: pakke ud.
8 De solgte huset. (mænd eller blandet) | [Prodali<predati eller prodati=prodati] su kuću. | Prodati er «sælge», predati er «aflevere».
9 Aflever opgaven senest fredag. (høfligt) | [Predajte<predati eller prodati=predati] zadatak do petka. | Predati er «aflevere»: predaj, predajte.
10 Beskriv dit værelse! (til en elev) | [Opiši<prepisati eller opisati=opisati] svoju sobu! | Opisati er «beskrive»: o- er «omkring».
11 Spis, til du er mæt! (til en ven) | [Najedi<najesti se eller pojesti=najesti se] se! | Na- + se: til man har fået nok.

@ parovi-ivati | glagoli | Fra én gang til mange: -ivati, -avati
K Når et prefiks har givet et nyt, afsluttet verbum, laver serbisk et uafsluttet makkerpar med -ivati, -avati eller -ati: potpisati, potpisivati («skrive under, igen og igen»).
S Afsluttet: én gang, færdig.
S Uafsluttet makker: vane, proces eller «prøver at».
S Nutid af -ivati er -ujem: potpisujem. Nutid af -avati er -avam: upoznavam.
H én gang | mange gange | dansk
R prodati | prodavati | sælge
R zaraditi | zarađivati | tjene
R pokazati | pokazivati | vise
R odlučiti | odlučivati | beslutte
R upoznati | upoznavati | lære at kende
R pojaviti se | pojavljivati se | dukke op
X Stalno zaboravljam ključeve. | Jeg glemmer hele tiden nøglerne.
X Polako upoznajem grad. | Jeg er langsomt ved at lære byen at kende.
M Forsøget | Det uafsluttede kan betyde «prøve at»: Ubeđivao me je dva sata, ali me nije ubedio. «Han prøvede at overtale mig i to timer, men det lykkedes ikke.»
P Én gang eller igen og igen? Find det rigtige makkerpar.
1 Jeg betaler altid regningerne til tiden. | Uvek na vreme [plaćam<plaćati eller platiti=plaćati] račune. | Altid: det uafsluttede.
2 Hun har underskrevet kontrakten. | [Potpisala<potpisivati eller potpisati=potpisati] je ugovor. | Én gang og færdig: det afsluttede.
3 Han underskriver hundrede papirer hver dag. | Svaki dan [potpisuje<potpisivati eller potpisati=potpisivati] sto papira. | Hver dag: -ivati, i nutid -uje.
4 De dukker altid op uden at ringe. | Uvek se [pojavljuju<pojavljivati se eller pojaviti se=pojavljivati se] bez najave. | Altid: -ivati, i nutid -uju.
5 Pludselig dukkede en hund op. | Odjednom se [pojavio<pojavljivati se eller pojaviti se=pojaviti se] pas. | Pludselig: det afsluttede.
6 Hun prøvede længe at overtale ham. | Dugo ga je [ubeđivala<ubeđivati eller ubediti=ubeđivati]. | Et forsøg, der varede: det uafsluttede.
7 Endelig overtalte hun ham. | Najzad ga je [ubedila<ubeđivati eller ubediti=ubediti]. | Det lykkedes: det afsluttede.
8 Skal jeg vise dig det med det samme? | Hoćeš da ti [pokažem<pokazivati eller pokazati=pokazati] odmah? | Én gang: det afsluttede efter da.
9 Hvem bestemmer her? | Ko ovde [odlučuje<odlučivati eller odlučiti=odlučivati]? | Det gælder altid: -ivati, i nutid -uje.
10 Priserne stiger hver måned. | Cene svakog meseca [rastu<rasti eller porasti=rasti]. | Hver måned: det uafsluttede.

@ uzrok-cilj | recenice | Årsag og formål
K Årsag: zbog, usled og zahvaljujući. Formål: radi, da bi og kako bi. Zbog ser tilbage på grunden, radi ser frem mod målet.
S Grunden er noget, der allerede er der: zbog + genitiv.
S Målet er noget, man vil opnå: radi + genitiv.
S En hel sætning om målet: da bi eller kako bi + formen på -o, -la, -li.
H udtryk | kasus | bruges om
R zbog | genitiv | grund
R usled | genitiv | grund, skriftsprog
R od | genitiv | følelser: od straha
R radi | genitiv | formål
R zahvaljujući | dativ | god grund
X Drhtao je od hladnoće. | Han rystede af kulde.
X Ponavljam radi sigurnosti. | Jeg gentager det for en sikkerheds skyld.
M Od om kroppen | Når en følelse får kroppen til at reagere, bruges od: plakati od sreće, umirati od gladi, pocrveneti od stida.
M Zato što og jer | Zato što kan stå først i sætningen og svarer på «hvorfor», jer kan ikke stå først.
P Er det en grund, der allerede er der, eller et mål, man vil nå?
1 På grund af sneen er flyveturen aflyst. | Let je otkazan [zbog|usled] snega. | En grund: zbog + genitiv.
2 For sundhedens skyld er jeg holdt op med at ryge. (kvinde) | Prestala sam da pušim [radi|zbog] zdravlja. | Et mål: radi. Zbog er også almindeligt.
3 Han rødmede af skam. | Pocrveneo je [od] stida. | En følelse, der ses på kroppen: od + genitiv.
4 Vi skynder os for at nå toget. (blandet gruppe) | Žurimo [kako|da] bismo stigli na voz. | En sætning om målet: kako bismo eller da bismo.
5 Takket være hende fik jeg jobbet. (mand) | Zahvaljujući [njoj<ona], dobio sam posao. | Zahvaljujući har dativ: njoj.
6 Hun hvisker for ikke at vække barnet. | Šapuće da ne [bi] probudila dete. | Målet med nægtelse: da ne bi.
7 De græd af glæde. (mænd eller blandet) | Plakali su od [sreće<sreća]. | Od + genitiv: -e.
8 Fordi jeg var træt, glemte jeg det. (kvinde) | [Zato] što sam bila umorna, zaboravila sam. | Jer kan ikke stå først. Det kan zato što.
9 Af nysgerrighed åbnede han døren. | Otvorio je vrata [iz] radoznalosti. | Motivet bag en handling: iz + genitiv.
10 Hvad er det godt for? (ordret «hvad tjener det til») | Čemu to [služi<služiti]? | Služiti er «tjene til» og har dativ: čemu.

@ genitiv-nesto | padezi | Noget nyt, intet særligt, endnu mere
K Efter nešto (noget) og ništa (intet) retter tillægsordet sig i kasus: nešto novo, ništa posebno, men efter andre mængdeord står genitiv: mnogo toga, malo čega.
S Nešto og ništa + tillægsord i intetkøn: nešto lepo.
S Mængdeord + genitiv: dosta, gomila, većina, par, nekoliko.
S Verbet efter et mængdeord står i ental og intetkøn: došlo je mnogo ljudi.
H udtryk | dansk
R nešto slatko | noget sødt
R ništa strašno | ikke noget slemt
R većina ljudi | de fleste mennesker
R gomila posla | en bunke arbejde
R niko drugi | ingen anden
X Desilo se nešto čudno. | Der skete noget mærkeligt.
X Većina gostiju je otišla rano. | De fleste af gæsterne gik tidligt.
M Nekoliko | Nekoliko ljudi je došlo: efter nekoliko, mnogo, malo og pet ender verbet på -lo.
M Većina | Većina er hunkøn, så verbet er hunkøn ental: većina je rekla. Man hører også flertal.
M I andre kasus | O nečemu lepom, s nečim slatkim: både nešto og tillægsordet bøjes.
P Retter tillægsordet sig efter nešto, eller kræver mængdeordet genitiv?
1 Jeg vil gerne have noget varmt. | Želim nešto [toplo<topao]. | Nešto er intetkøn: toplo.
2 Der er ikke sket noget særligt. | Nije se desilo ništa [posebno<poseban]. | Ništa er intetkøn: posebno.
3 De fleste af mine venner bor her. | Većina mojih [prijatelja<prijatelj] živi ovde. | Većina har genitiv flertal.
4 Der kom mange mennesker. | [Došlo<doći] je mnogo ljudi. | Efter mnogo står verbet i intetkøn: došlo.
5 Har du noget imod det? | Imaš li nešto [protiv]? | «Have noget imod» er imati nešto protiv.
6 Vi talte om noget vigtigt. (blandet gruppe) | Razgovarali smo o nečemu [važnom<važan]. | Efter o bøjes begge ord i lokativ: nečemu važnom.
7 Flere billeder manglede. | Nekoliko slika je [nedostajalo<nedostajati]. | Efter nekoliko står verbet i intetkøn: -lo.
8 Ingen anden ved det. | Niko [drugi<drugi] ne zna. | Niko retter sig som hankøn: drugi.
9 Et par dage senere | Par [dana<dan] kasnije | Par har genitiv flertal.
10 Jeg har en bunke ting at lave. | Imam gomilu [stvari<stvar] da uradim. | Gomila har genitiv flertal: stvari.

@ smatrati | padezi | Regne for, blive til, arbejde som
K Nogle verber siger, hvad noget bliver regnet for eller bliver til. Smatrati har akkusativ + instrumentalis: Smatram ga prijateljem. Postati har nominativ: Postala je lekarka.
S Smatrati nekoga + instrumentalis: «regne nogen for».
S Postati + nominativ: «blive».
S Zvati og nazvati: navnet står mest i nominativ, i skrift også i instrumentalis.
S Kao + nominativ om rollen: radi kao vodič.
H verbum | dansk | kasus
R smatrati | regne for | instrumentalis
R nazvati | kalde | nominativ, instrumentalis
R proglasiti | udnævne, erklære | instrumentalis
R postati | blive | nominativ
R pokazati se kao | vise sig at være | nominativ
X Smatraju je najboljom u timu. | De regner hende for den bedste på holdet.
X Proglasili su ga pobednikom. | De erklærede ham for vinder.
M Smatram da | Om meninger: Smatram da … er «jeg mener, at …», lidt mere formelt end mislim da.
M Praviti se | Praviti se + tillægsord er «lade som om»: Pravi se lud. «Han spiller dum.»
P Regne for og erklære for: instrumentalis. Blive: nominativ.
1 Jeg regner ham for en ven. | Smatram ga [prijateljem<prijatelj]. | Smatrati har instrumentalis: -em efter lj.
2 Hun blev læge. | Postala je [lekarka|lekar<lekarka]. | Postati har nominativ. Mange siger også lekar om en kvinde.
3 Jeg mener, at det er forkert. | [Smatram|Mislim<smatrati] da je to pogrešno. | Smatram da er «jeg mener, at».
4 De kårede den til årets bedste film. (mænd eller blandet) | Proglasili su ga [najboljim<najbolji] filmom godine. | Proglasiti har instrumentalis: -im.
5 Han arbejder som guide. | Radi [kao] vodič. | Rollen: kao + nominativ.
6 Hun lod, som om hun sov. | Pravila se [da] spava. | Praviti se da er «lade, som om».
7 Det viste sig at være en fejl. | To se pokazalo [kao] greška. | Pokazati se kao + nominativ.
8 De kalder ham «professor». | Zovu ga [profesor|profesorom]. | Zvati kan have begge: nominativ er mest almindeligt i tale.
9 Han er blevet en anden mand. | Postao je drugi [čovek<čovek]. | Postati har nominativ: grundformen.
10 Vejen regnes for farlig. | Put se smatra [opasnim<opasan]. | Smatrati se har instrumentalis: -im.

@ brojevi-padezi | padezi | Tal i andre kasus
K I tale bøjes tallene sjældent: sa dva prijatelja, od pet ljudi. Kun jedan bøjes altid. Dva, tri og četiri har bøjede former, som du møder i skrift: dvema, trima, dveju.
S Jedan bøjes som et tillægsord: s jednim drugom.
S Tal + præposition i tale: tallet ændrer sig ikke: sa tri druga.
S Ordenstal bøjes altid: na trećem spratu.
H kasus | to (kvinder) | begge (kvinder)
R genitiv | dveju | obeju
R dativ, lok., instr. | dvema | obema
L Alle former
R 2, hankøn og intetkøn | dva, dvaju, dvama
R 2, hunkøn | dve, dveju, dvema
R 3 | tri, triju, trima
R 4 | četiri, četiriju, četirma
R begge, hankøn | oba, obaju, obama
R begge, hunkøn | obe, obeju, obema
X Živim s dve mačke. | Jeg bor sammen med to katte.
X Razgovarala je s obema ćerkama. | Hun talte med begge døtre.
M Verbet efter tal | Dva druga su došla (-a efter 2, 3, 4 i hankøn), dve žene su došle, pet drugova je došlo.
M Dvadeset i jedan | Kun det sidste ciffer tæller: dvadeset jedan dan, dvadeset dva dana, dvadeset pet dana.
P Er det jedan eller et ordenstal (bøjes), eller et andet tal (bøjes sjældent)?
1 Vi bor på tredje sal. | Živimo na [trećem<treći] spratu. | Ordenstal bøjes: lokativ -em.
2 Jeg talte med en nabo. (kvinde, naboen er en mand) | Razgovarala sam s [jednim<jedan] komšijom. | Jedan bøjes altid: instrumentalis -im.
3 To venner kom. (mænd) | Dva druga su [došla<doći]. | Efter dva i hankøn ender verbet på -la.
4 Fem venner kom. | Pet drugova je [došlo<doći]. | Efter fem og derover: ental og intetkøn.
5 Måneden har enogtredive dage. | Mesec ima trideset jedan [dan<dan]. | Det sidste ciffer er en: ental.
6 Hun har toogtyve elever. | Ima dvadeset dva [učenika<učenik]. | Det sidste ciffer er to: -a.
7 På begge sider af gaden | Sa [obe] strane ulice | I tale bøjes obe ikke: sa obe strane.
8 For to dage siden | Pre dva [dana<dan] | Efter dva: dana. Tallet ændrer sig ikke efter pre.
9 Filmen handler om tre søstre. | Film govori o [tri] sestre. | I tale bøjes tri ikke: o tri sestre.
10 I halvdelen af tilfældene | U polovini [slučajeva<slučaj] | Polovina har genitiv flertal: -eva.

@ glagolske-imenice | reci | Fra verbum til navneord: čitanje
K Af næsten alle uafsluttede verber kan man lave et navneord på -nje: čitati bliver til čitanje (læsning), putovati til putovanje (rejse). De er altid intetkøn.
S -ati bliver til -anje: pitanje.
S -iti og -eti bliver til -enje: učenje, pušenje.
S Det, handlingen gælder, står i genitiv: čitanje knjiga.
X Pušenje je zabranjeno. | Rygning er forbudt.
X Hvala na razumevanju. | Tak for forståelsen.
M Andre endelser | Fra afsluttede verber laves der tit andre navneord: odluka (beslutning), promena (forandring), dolazak (ankomst), odlazak (afgang).
= kašnjenje | forsinkelse | Undskyld forsinkelsen. | Izvinite zbog [kašnjenja]. | Zbog har genitiv: -a.
= putovanje | rejse | God rejse! (ordret «lykkelig rejse») | Srećno [putovanje]! | Intetkøn: srećno.
= obrazovanje | uddannelse | Uddannelse er vigtig. | [Obrazovanje] je važno. | Intetkøn: važno.
= vežbanje | øvelse, træning | Uden øvelse er der ingen succes. | Bez [vežbanja|vežbe] nema uspeha. | Bez har genitiv: -a.
= mišljenje | mening | Efter min mening er det for sent. | Po mom [mišljenju], prekasno je. | Po + lokativ: -u.
= rešenje | løsning | Vi fandt en løsning. (blandet gruppe) | Našli smo [rešenje].
= iskušenje | fristelse | Kagen er en stor fristelse. | Torta je veliko [iskušenje].
= osećanje | følelse | Han viser ikke sine følelser. | Ne pokazuje svoja [osećanja]. | Flertal i intetkøn: -a.
= odluka | beslutning | Det var en svær beslutning. | To je bila teška [odluka].
= promena | forandring | Jeg har brug for en forandring. | Treba mi [promena]. | Det, man har brug for, er subjekt: grundform.
= dolazak | ankomst | Vi glæder os til jeres ankomst. | Radujemo se vašem [dolasku]. | Radovati se har dativ. A'et falder ud: dolasku.
= dogovaranje | det at aftale | Alt det aftaleri tager tid. | Sve to [dogovaranje] traži vreme.

@ konektori | recenice | Bind dine tanker sammen
K Med konnektorer viser du, om du tilføjer, begrunder, modsiger eller konkluderer. De står som regel først i sætningen, og efter de fleste kommer der komma.
S Tilføje: osim toga, pored toga, štaviše.
S Forklare: naime, to jest, drugim rečima.
S Modsige: međutim, ipak, s druge strane, uprkos tome.
S Konkludere: dakle, stoga, zbog toga, na kraju krajeva.
H formål | konnektor | dansk
R tilføje | pritom | samtidig, desuden
R rette | odnosno | eller rettere
R sammenfatte | ukratko | kort sagt
R begrænse | barem | i det mindste
X Skup je. Osim toga, nema lift. | Den er dyr. Desuden er der ingen elevator.
X Dakle, slažemo se. | Vi er altså enige.
M Naime | Naime kommer, når man forklarer det, man lige har sagt: Kasnim. Naime, pokvario mi se auto.
M Stoga og zato | Stoga er mere formelt end zato. Begge betyder «derfor».
P Tilføjer, forklarer, modsiger eller konkluderer du?
1 Det er sent. Desuden er jeg træt. | Kasno je. [Osim|Pored] toga, umoran sam. | At tilføje: osim toga eller pored toga.
2 Vi er altså enige? | [Dakle|Znači], slažemo se? | At konkludere: dakle. I tale også znači.
3 På den ene side er det billigt, på den anden side langt væk. | S jedne strane je jeftino, a s [druge<drugi] daleko. | S druge strane: genitiv.
4 Hun kunne ikke komme. Hun var nemlig syg. | Nije mogla da dođe. [Naime], bila je bolesna. | At forklare: naime.
5 Kort sagt: nej. | [Ukratko]: ne. | At sammenfatte: ukratko.
6 Det er mit problem, eller rettere vores. | To je moj problem, [odnosno|tačnije] naš. | At rette sig selv: odnosno.
7 Med andre ord har vi ikke penge. | [Drugim<drugi] rečima, nemamo novca. | Instrumentalis flertal: drugim rečima.
8 Når alt kommer til alt, er det dit liv. | Na kraju [krajeva<kraj], to je tvoj život. | En fast vending: «i enden af enderne».
9 Trods det gav han ikke op. | [Uprkos] tome, nije odustao. | Uprkos har dativ: tome.
10 Først og fremmest tak. | [Pre] svega, hvala. | «Først og fremmest» er pre svega: «før alt».
11 Hotellet er dyrt. Det er imidlertid fuldt. | Hotel je skup. [Međutim], pun je. | At modsige det, man venter: međutim. Ipak er «alligevel» og kan også stå inde i sætningen. | Ordet begynder med m og har et đ.
12 Det regnede, men vi gik alligevel tur. | Padala je kiša, ali smo [ipak] išli u šetnju. | Ipak er «alligevel». | Et kort ord, der begynder med i.
13 Derfor er mødet udskudt. (formelt) | [Stoga|Zbog toga|Zato] je sastanak odložen. | Stoga er formelt. Zbog toga og zato passer også. | Der er flere muligheder. Den formelle begynder med s.

@ navodno | recenice | Hvad andre siger og påstår
K Når du gengiver andres ord, vælger du selv, hvor meget du stoler på dem: kaže (siger), tvrdi (påstår), priznaje (indrømmer), navodno (angiveligt).
S Neutralt: reći, kazati, dodati, objasniti.
S Med tvivl: tvrditi, navodno, tobože.
S Stærkt: naglasiti (understrege), priznati (indrømme), poricati (benægte).
H verbum | dansk
R objasniti | forklare
R dodati | tilføje
R upozoriti | advare
R pretpostaviti | antage
R žaliti se | klage
X Navodno je dobio na lutriji. | Han har angiveligt vundet i lotto.
X Priznao je da nije bio u pravu. | Han indrømmede, at han ikke havde ret.
M Da eller kako | Efter verber om at se og høre kan kako bruges: Čula sam kako peva, «jeg hørte hende synge».
M Tid | Som på B1: den tid, der blev sagt, bliver stående: Rekao je da dolazi.
P Stoler du på det, tvivler du, eller bliver noget understreget?
1 Han påstår, at han intet har set. | [Tvrdi<tvrditi] da ništa nije video. | «Påstå» er tvrditi: tvrdim, tvrdi.
2 Angiveligt er de flyttet til Italien. (mænd eller blandet) | [Navodno] su se preselili u Italiju. | Navodno viser, at du ikke er sikker.
3 Hun indrømmede, at hun havde løjet. | [Priznala<priznati] je da je lagala. | «Indrømme» én gang: priznati.
4 De advarede os om, at vejen er farlig. (mænd eller blandet) | [Upozorili<upozoriti] su nas da je put opasan. | «Advare» er upozoriti: -li.
5 Jeg hørte dem skændes. (kvinde) | Čula sam [kako|da] se svađaju. | Efter «høre» og «se» bruges tit kako.
6 Ministeren understregede, at priserne ikke stiger. | Ministar je [naglasio|istakao<naglasiti] da cene neće rasti. | «Understrege» er naglasiti: -o.
7 Ifølge avisen er det ikke sandt. | [Prema] novinama, to nije istina. | «Ifølge» er prema + lokativ.
8 Han klager over larmen. | [Žali<žaliti se] se na buku. | Žaliti se na + akkusativ.
9 Hun tilføjede, at hun ikke var vred. | [Dodala<dodati] je da nije ljuta. | «Tilføje» er dodati: -la.
10 Så vidt jeg ved, er de gift. | [Koliko] ja znam, venčani su. | En fast vending: koliko ja znam.

@ uprkos | recenice | Selv om, trods, uanset
K Der er flere måder at sige «selv om» på: iako + sætning, uprkos + dativ, bez obzira na + akkusativ, og ma koliko («lige meget hvor meget»).
S Hel sætning: iako, mada, premda.
S Navneord: uprkos + dativ.
S Uanset: bez obzira na + akkusativ.
S Lige meget hvem, hvad, hvor: ma ko, ma šta, ma gde eller ko god, šta god, gde god.
H udtryk | dansk
R ko god | hvem der end
R šta god | hvad der end
R gde god | hvor der end
R kad god | hver gang, når som helst
R kako god | hvordan end
X Kad god dođem, ona kuva. | Hver gang jeg kommer, laver hun mad.
X Uprkos kiši, svi su došli. | Trods regnen kom alle.
M Kako god hoćeš | «Som du vil»: et almindeligt svar. Šta god er også «hvad som helst».
M Čak i ako | «Selv hvis» er čak i ako: Čak i ako zakasniš, dođi.
P Kommer der en hel sætning, et navneord i dativ eller et i akkusativ?
1 Trods kulden gik de ud. (mænd eller blandet) | Uprkos [hladnoći<hladnoća], izašli su. | Uprkos har dativ: -i.
2 Uanset prisen køber jeg den. | Bez obzira na [cenu<cena], kupujem je. | Bez obzira na har akkusativ: -u.
3 Hvor du end går hen, følger jeg med. | Gde [god] ideš, idem s tobom. | «Hvor der end» er gde god.
4 Selv hvis han kommer, går jeg. | Čak i [ako] dođe, ja odlazim. | «Selv hvis» er čak i ako.
5 Hvad du end siger, tror jeg på dig. | [Šta] god da kažeš, verujem ti. | «Hvad der end» er šta god.
6 Lige meget hvor meget han spiser, tager han ikke på. | Ma [koliko] jeo, ne goji se. | Ma koliko er «lige meget hvor meget».
7 Som du vil! | Kako [god] hoćeš! | En fast vending: kako god hoćeš.
8 Selv om jeg elsker dem, er de trættende. | [Iako|Mada|Premda] ih volim, naporni su. | Hel sætning: iako.
9 Ring, når som helst du kan. | Zovi [kad|kada] god možeš. | «Når som helst» er kad god.
10 Trods alt er jeg glad. (kvinde) | Uprkos [svemu<sve], srećna sam. | Uprkos har dativ: svemu.

@ recce | recenice | Små ord med stor betydning: baš, ma, pa, valjda
K Baš, ma, pa, valjda, zar og bar betyder ikke meget hver for sig, men de viser, hvordan du har det med det, du siger. Uden dem lyder serbisk stift.
S Forstærke: baš (lige, virkelig), stvarno.
S Afvise eller berolige: ma.
S Tøve eller begynde: pa.
S Håbe og gætte: valjda. Undre sig: zar.
H ord | omtrent
R baš | netop, virkelig
R ma | åh, nej
R pa | jamen, tja
R valjda | vel, forhåbentlig
R zar | er det virkelig …?
R bre | altså! (uformelt)
X Baš mi je drago! | Det glæder mig virkelig!
X Ma, pusti to! | Åh, glem det!
M Valjda | Valjda će doći er «han kommer vel». Det er mere usikkert end sigurno, og der er et lille håb i det.
M Bre | Bre gør en sætning stærkere: Šta je, bre? Det er meget uformelt. Brug det kun blandt venner.
P Forstærker du, tvivler du, undrer du dig, eller beroliger du?
1 Er I virkelig ikke sultne? | [Zar] niste gladni? | At undre sig: zar.
2 Lige dig har jeg ledt efter! (kvinde) | [Baš|Upravo] tebe tražim! | At forstærke et ord: baš foran ordet.
3 Det bliver vel bedre i morgen. | [Valjda] će sutra biti bolje. | Et gæt med håb: valjda.
4 Jamen, hvorfor sagde du det ikke? (til en mand) | [Pa] zašto nisi rekao? | En indledning, der binder sammen: pa.
5 Åh, det betyder ikke noget. | [Ma], nije važno. | At berolige: ma.
6 Selv børnene ved det. | [Čak] i deca to znaju. | «Selv» om noget overraskende: čak i.
7 Sig det i det mindste til mig! (til en ven) | [Bar|Barem] meni reci! | «I det mindste» er bar.
8 Det er lige meget for mig. | [Svejedno] mi je. | «Lige meget» er svejedno + dativ.
9 Kom nu, skynd dig! | [Hajde|Ajde|Daj], požuri! | At opmuntre: hajde, i tale også ajde.
10 Han kommer altså også. | I on, [znači|dakle], dolazi. | I tale viser znači en slutning.

@ poredjenje-dva | recenice | Jo mere, jo bedre
K «Jo … jo …» hedder što … to … med højere grad begge steder: Što pre, to bolje. «Mere og mere» er sve + højere grad: sve bolje.
S Jo … jo: što + højere grad, to + højere grad.
S Mere og mere: sve + højere grad.
S Sammenligning med en hel sætning: nego što.
S Som om: kao da.
H udtryk | dansk
R sve gore | værre og værre
R što više, to bolje | jo flere, jo bedre
R nego što | end (+ sætning)
R kao da | som om
R poput | ligesom
X Dani su sve kraći. | Dagene bliver kortere og kortere.
X Lakše je nego što izgleda. | Det er lettere, end det ser ud.
M Kao da | Kao da + nutid eller datid: Ponaša se kao da zna sve, «han opfører sig, som om han ved alt».
M Poput | Poput (ligesom) har genitiv: poput mene. Det hører mest til i skrift.
P Er det «jo … jo», «mere og mere» eller en sammenligning med en sætning?
1 Jo før, jo bedre. | [Što] pre, to bolje. | «Jo … jo» er što … to.
2 Det bliver varmere og varmere. | Postaje [sve] toplije. | «Mere og mere» er sve + højere grad.
3 Det er dyrere, end jeg troede. (mand) | Skuplje je nego [što] sam mislio. | Før en hel sætning: nego što.
4 Han taler, som om han kender os. | Priča [kao] da nas poznaje. | «Som om» er kao da.
5 Jo mere jeg lærer, jo mindre ved jeg. | Što više učim, [to] manje znam. | Det andet led begynder med to.
6 Hun taler bedre og bedre. | Govori sve [bolje<dobro]. | Sve + højere grad: dobro, bolje.
7 Der er færre og færre bier. | Pčela ima sve [manje<malo]. | Sve + højere grad: malo, manje.
8 Mennesker ligesom dig er sjældne. | Ljudi [poput|kao] tebe su retki. | Poput har genitiv: tebe. Man kan også sige kao ti.
9 Det er langt bedre end i går. | [Mnogo|Daleko|Puno] je bolje nego juče. | «Langt bedre» er mnogo bolje.
10 Det var ikke så svært, som det så ud. | Nije bilo tako teško [kao] što je izgledalo. | «Så … som» før en sætning er tako … kao što.

@ aorist | glagoli | Aorist: hurtig datid i fortællinger
K Aoristen er en kort datid uden sam og je: rekoh (jeg sagde), dođe (han kom). Den bruges i fortællinger og i nogle få faste udtryk i daglig tale: Odoh! («Så går jeg!»).
S Jeg: -h: rekoh, videh, dođoh.
S Du, han, hun: uden endelse eller -e: vide, reče, dođe.
S Vi, I, de: -smo, -ste, -še: videsmo, videste, videše.
H person | videti | doći
R ja | videh | dođoh
R ti, on, ona | vide | dođe
R mi | videsmo | dođosmo
R vi | videste | dođoste
R oni | videše | dođoše
X Odoh ja! | Så går jeg!
X Otvori vrata i uđe. | Han åbnede døren og gik ind.
M I daglig tale | Zaboravih! (det glemte jeg), stigoh (jeg er her nu), odoh (jeg smutter). De handler om noget, der lige er sket eller sker nu.
M I eventyr | Bio jednom jedan car … «Der var engang en kejser …» Derefter kommer tit aorist: dođe, reče, uze.
M Du behøver kun at genkende dem | I din egen tale kan du altid bruge perfekt: rekao sam i stedet for rekoh.
P Find personen på endelsen, og skriv den almindelige datid.
1 «Rekoh ti.» Jeg sagde det til dig! (mand, almindelig datid) | [Rekao<reći] sam ti. | Rekoh er «jeg sagde»: rekao sam.
2 «Dođe zima.» Vinteren kom. (almindelig datid) | [Došla<doći] je zima. | Dođe er «kom»: vinteren er hunkøn.
3 «Stigosmo!» Vi er fremme! (blandet gruppe, almindelig datid) | [Stigli<stići] smo! | -smo er «vi»: stigli smo.
4 «Uze torbu i ode.» Hun tog tasken og gik. (almindelig datid) | Uzela je torbu i [otišla<otići]. | Ode er «gik»: otišla.
5 «Zaboravih ključ.» Jeg har glemt nøglen. (kvinde, almindelig datid) | [Zaboravila<zaboraviti] sam ključ. | -h er «jeg»: zaboravila sam.
6 «Videše nas.» De så os. (mænd eller blandet, almindelig datid) | [Videli<videti] su nas. | -še er «de»: videli su.
7 «Šta reče?» Hvad sagde du? (til en mand, almindelig datid) | Šta si [rekao<reći]? | Reče kan være «du» eller «han»: her du.
8 «Nestade struje.» Strømmen gik. (almindelig datid) | [Nestalo<nestati] je struje. | Nestade er «forsvandt». Det, der er væk, står i genitiv, struje, og verbet er intetkøn: nestalo.
9 «Prođe i leto.» Sommeren gik også. (almindelig datid) | [Prošlo<proći] je i leto. | Prođe er «gik»: sommeren er intetkøn.

@ tvorba | reci | Lav nye ord selv
K Kender du nogle få endelser, kan du gætte mange ord: -ost laver en egenskab (mlad, mladost), -ač en person eller ting (prodavati, prodavač), -ica en lille ting eller en kvinde (kuća, kućica), -ište et sted (igrati, igralište).
S Find roden: det korte ord i midten.
S Læs endelsen: person, sted, egenskab eller lille udgave?
S Læs begyndelsen: ne- er «u-», bez- er «uden», pra- er «olde-».
X Mladost ne traje večno. | Ungdommen varer ikke evigt.
X Deca su na igralištu. | Børnene er på legepladsen.
M Små og kærlige ord | Kućica (lille hus), mačkica (lille kat), kafica (en lille kop kaffe). De viser tit varme, ikke kun størrelse.
= mladost | ungdom | Hun fortæller om sin ungdom. | Priča o svojoj [mladosti]. | Hunkøn på konsonant: lokativ -i.
= prijateljstvo | venskab | Vores venskab er gammelt. | Naše [prijateljstvo] je staro.
= mogućnost | mulighed | Der er en anden mulighed. | Postoji druga [mogućnost]. | Ord på -ost er hunkøn: druga.
= radoznalost | nysgerrighed | Hendes nysgerrighed er stor. | Njena [radoznalost] je velika.
= slušalac | lytter | Kære lyttere! | Dragi [slušaoci]! | Flertal: slušaoci. L bliver til o.
= igralište | legeplads, bane | Vi ses ved legepladsen. | Vidimo se kod [igrališta]. | Kod har genitiv: -a.
= nepoznat | ukendt | Nummeret er ukendt. | Broj je [nepoznat].
= bezopasan | ufarlig | Hunden er ufarlig. | Pas je [bezopasan].
= beskrajan | uendelig | Mødet var uendeligt. | Sastanak je bio [beskrajan|beskonačan]. | Z bliver til s foran k: beskrajan.
= prababa | oldemor | Min oldemor var fra Bosnien. | Moja [prababa] je bila iz Bosne.
= sitnica | småting | Det er en småting! | To je [sitnica]!
= čitalac | læser | Læserne skrev til avisen. | [Čitaoci] su pisali novinama. | Flertal: čitaoci. L bliver til o.

@ strane-imenice | padezi | Fremmede ord: radio, taksi, biro
K Lånte ord på -o, -i og -u er som regel hankøn på serbisk og får endelser som andre navneord: radio, radija; taksi, taksija. Ord på -i og -io får et j foran endelsen.
S Er det en ting, der ender på -o, -i eller -u, så er det hankøn: novi radio.
S Efter -i og -io kommer der j foran endelsen: u taksiju, na radiju.
S Personer på -ista er mænd, men bøjes som hunkøn: turista, turistu.
H grundform | genitiv | lokativ | flertal
R radio | radija | na radiju | radiji
R taksi | taksija | u taksiju | taksiji
R biro | biroa | u birou | biroi
R tabu | tabua | o tabuu | tabui
R intervju | intervjua | u intervjuu | intervjui
R turista | turiste | o turisti | turisti
X Čula sam to na radiju. | Jeg hørte det i radioen. (kvinde)
X Vozimo se taksijem. | Vi kører i taxa.
M Navne på byer | Oslo, Osla, u Oslu og Čikago, u Čikagu: o’et falder ud, og endelsen sættes på. Odense bliver til u Odenseu.
M Skrives, som det lyder | Fremmede navne skrives på serbisk, som de udtales: Šekspir, Džordž, Kopenhagen, Njujork.
P Ord på -i og -io får et j, før endelsen kommer. Find derefter kasus som ved andre ord i hankøn.
1 Jeg hørte det i radioen. (mand) | Čuo sam to na [radiju<radio]. | O’et bliver til j + endelsen: radiju.
2 Vi sidder i taxaen. | Sedimo u [taksiju<taksi]. | Taksi + j + u.
3 Hun arbejder i et rejsebureau. (ordret «turistbureau») | Radi u turističkom [birou<biro]. | Biro + u, uden j.
4 I interviewet sagde han sandheden. | U [intervjuu<intervju] je rekao istinu. | Intervju + u.
5 Byen er fuld af turister. | Grad je pun [turista<turista]. | Pun har genitiv, her flertal: turista.
6 Vi var i Oslo i fjor. | Prošle godine smo bili u [Oslu<Oslo]. | O’et falder ud, og -u sættes på.
7 Jeg kender hendes interviews. | Znam njene [intervjue<intervju]. | Akkusativ flertal, hankøn: -e.
8 Vi tager en taxa. | Idemo [taksijem<taksi]. | Instrumentalis: j er blødt, derfor -em.
9 Det er et tabu. Man taler ikke om tabuer. | Ne govori se o [tabuima<tabu]. | Lokativ flertal: -ima.

@ drustvo | reci | Samfund og politik
K Samfund er društvo, lov er zakon, og valg er izbori, altid flertal. Ordene her møder du i nyheder og diskussioner.
S «Stemme på» er glasati za + akkusativ.
S «Være for» er biti za, «være imod» er biti protiv + genitiv.
X Glasali su za novu stranku. | De stemte på et nyt parti. (blandet gruppe)
X Zakon stupa na snagu u maju. | Loven træder i kraft i maj.
M Država og zemlja | Država er staten, zemlja er landet (og jorden). Domovina er hjemlandet.
= izbori | valg (altid flertal) | Valget er til foråret. | [Izbori] su na proleće. | Altid flertal: su.
= zakon | lov | Den nye lov er streng. | Novi [zakon] je strog.
= vlada | regering | Regeringen har lovet hjælp. | [Vlada] je obećala pomoć.
= građanin | borger | Borgerne har stillet spørgsmål. | [Građani] su postavili pitanja. | -in falder ud i flertal: građani.
= pravo | ret, rettighed | Alle har ret til en læge. | Svi imaju [pravo] na lekara.
= ravnopravnost | ligestilling | De kæmper for ligestilling. | Bore se za [ravnopravnost]. | Hunkøn på konsonant ændrer sig ikke i akkusativ.
= manjina | mindretal | Mindretallet har sine egne skoler. | [Manjina] ima svoje škole.
= javnost | offentlighed | Offentligheden ved det ikke. | [Javnost] to ne zna.
= glasati | stemme | Har du stemt? (til en mand) | Da li si [glasao]?
= strana | side | Jeg er på din side. | Ja sam na tvojoj [strani]. | Lokativ efter na: -i.
= sukob | konflikt | Konflikten varede længe. | [Sukob] je trajao dugo.
= mir | fred, ro | Alle ønsker fred. | Svi žele [mir].
= izbeglica | flygtning | Flygtningene søgte hjælp. | [Izbeglice] su tražile pomoć. | Flertal: -e, og verbet følger hunkøn.
= dobrovoljac | frivillig | Frivillige lavede suppe. | [Dobrovoljci|Volonteri] su kuvali supu. | A'et falder ud i flertal: dobrovoljci.

@ ekonomija | reci | Penge og økonomi
K Penge er novac eller i daglig tale pare. Man sparer (štedeti), låner (pozajmiti), skylder (dugovati) og tager et lån (uzeti kredit).
S «Have råd til» er moći da priušti: ne mogu da priuštim.
S Priser «stiger» (rasti) og «falder» (padati).
X Ne možemo to da priuštimo. | Det har vi ikke råd til.
X Cene su opet porasle. | Priserne er steget igen.
M Pozajmiti | Pozajmiti betyder både «låne ud» og «låne af». Kasus viser det: pozajmiti nekome er «låne nogen noget», pozajmiti od nekoga er «låne af nogen».
= kredit | lån | De har taget et lån til lejligheden. (mænd eller blandet) | Uzeli su [kredit] za stan.
= dug | gæld | Han har endelig betalt sin gæld. | Najzad je vratio [dug].
= štednja | opsparing | Det er vores opsparing. | To je naša [štednja|ušteđevina].
= troškovi | udgifter | Udgifterne vokser. | [Troškovi] rastu.
= prihod | indtægt | Deres indtægt er lille. | Njihov [prihod] je mali.
= porez | skat | Skatten er højere i Danmark. | [Porez] je veći u Danskoj.
= zarada | fortjeneste, løn | Fortjenesten er ikke stor. | [Zarada] nije velika.
= dugovati | skylde | Hvor meget skylder jeg dig? | Koliko ti [dugujem]? | -ovati bliver til -ujem.
= štedeti | spare | Vi sparer til en rejse. | [Štedimo] za putovanje. | (Mi) štedimo.
= ulagati | investere | Byen investerer i skoler. | Grad [ulaže] u škole. | G bliver til ž: ulažem.
= ponuda | tilbud, udbud | Udbuddet er større end i fjor. | [Ponuda] je veća nego lane.
= konkurencija | konkurrence | Konkurrencen er stor. | [Konkurencija] je velika.
= tržište | marked | Markedet har ændret sig. | [Tržište] se promenilo. | Intetkøn: -lo.
= na rate | på afbetaling | De købte vaskemaskinen på afbetaling. | Kupili su veš mašinu na [rate]. | Na + akkusativ flertal.

@ psiha | reci | Tanker, humør og karakter
K Raspoloženje er humør, karakter er karakter, og navika er vane. Mange udtryk siger, hvad man har på hjertet (srce), i hovedet (glava) og på nerverne (živci).
S «I godt humør» er dobro raspoložen eller dobre volje.
S «Blive nervøs» er nervirati se, «slappe af» er opustiti se.
X Danas nisam raspoložena. | Jeg er ikke i humør i dag. (kvinde)
X Opusti se, sve će biti u redu. | Slap af, det skal nok gå.
M Prijati | Prija mi er «det gør mig godt»: Prija mi tišina. Den, det gør godt, står i dativ.
= raspoloženje | humør | Hendes humør skifter hurtigt. | Njeno [raspoloženje] se brzo menja.
= samopouzdanje | selvtillid | Han mangler selvtillid. | Nedostaje mu [samopouzdanje|samopouzdanja].
= strpljenje | tålmodighed | Hav lidt tålmodighed! (til en ven) | Imaj malo [strpljenja]! | Malo har genitiv: -a.
= briga | bekymring | Det er ikke din bekymring. | To nije tvoja [briga].
= stid | skam | Han rødmede af skam. | Pocrveneo je od [stida]. | Od + genitiv: -a.
= savest | samvittighed | Jeg har ren samvittighed. | [Savest] mi je čista. | Hunkøn på konsonant: čista.
= svest | bevidsthed | Han mistede bevidstheden. | Izgubio je [svest].
= tvrdoglav | stædig | Min far er stædig. | Moj tata je [tvrdoglav].
= osetljiv | følsom | Hun er meget følsom. | Ona je veoma [osetljiva]. | Hunkøn: -a.
= opušten | afslappet | Efter ferien var alle afslappede. | Posle odmora su svi bili [opušteni]. | Flertal: -i.
= iskren | ærlig | Vær ærlig over for mig! (til en mand) | Budi [iskren] prema meni!
= pouzdan | pålidelig | Hun er en pålidelig veninde. | Ona je [pouzdana] drugarica. | Hunkøn: -a.
= nervirati | irritere | Den lyd irriterer mig. | [Nervira] me taj zvuk.
= oprostiti | tilgive | Kan du tilgive mig? | Možeš li da mi [oprostiš]? | Oprostiti nekome: dativ.

@ kultura | reci | Bøger, film, musik og kunst
K Om kultur har du brug for både værket og din mening: radnja (handling), lik (person i en bog), glavna uloga (hovedrolle), ostaviti utisak (gøre indtryk).
S «Handle om» er govoriti o eller raditi se o + lokativ.
S «Spille med i» er glumiti u + lokativ.
X Film je ostavio jak utisak na mene. | Filmen gjorde stærkt indtryk på mig.
X Knjiga govori o odrastanju. | Bogen handler om at vokse op.
M Ivo Andrić | Ivo Andrić fik Nobelprisen i litteratur i 1961, blandt andet for romanen Na Drini ćuprija, «Broen over Drina».
= radnja | handling (i bog); forretning | Handlingen foregår i Niš. | [Radnja] se dešava u Nišu.
= lik | person (i bog eller film) | Min yndlingsperson er den gamle dame. | Moj omiljeni [lik] je starica.
= uloga | rolle | Hun spiller hovedrollen. | Igra glavnu [ulogu]. | Akkusativ: -u.
= glumac | skuespiller | Skuespillerne var fremragende. | [Glumci] su bili odlični. | A'et falder ud i flertal: glumci.
= pisac | forfatter | Hvem er din yndlingsforfatter? | Ko je tvoj omiljeni [pisac]?
= reditelj | instruktør | Instruktøren er ung. | [Reditelj|Režiser] je mlad.
= izložba | udstilling | Udstillingen er åben til maj. | [Izložba] je otvorena do maja.
= umetnost | kunst | Hun studerer moderne kunst. | Studira modernu [umetnost]. | Hunkøn på konsonant ændrer sig ikke i akkusativ.
= pesnik | digter | Gaden har navn efter en digter. | Ulica nosi ime po [pesniku]. | Po + lokativ: -u.
= utisak | indtryk | Hvad er dit første indtryk? | Koji je tvoj prvi [utisak]?
= prevod | oversættelse, undertekster | Jeg ser filmen med undertekster. | Gledam film s [prevodom]. | S + instrumentalis: -om.
= dosadan | kedelig | Romanen var kedelig. | Roman je bio [dosadan].
= uzbudljiv | spændende | Slutningen er spændende. | Kraj je [uzbudljiv].
= nagrada | pris, præmie | Bogen har fået en pris. | Knjiga je dobila [nagradu]. | Akkusativ: -u.

@ obrazovanje | reci | Uddannelse og studier
K Skolen hedder osnovna škola (grundskole) i otte år og derefter srednja škola (gymnasium eller fagskole). På universitetet består man en eksamen med položiti og dumper med pasti.
S Bestå: položiti ispit. Dumpe: pasti na ispitu.
S Studere: studirati + akkusativ: studiram pravo.
S Blive færdig med uddannelsen: diplomirati.
X Položila je sve ispite. | Hun har bestået alle sine eksamener.
X Studirao je istoriju u Novom Sadu. | Han læste historie i Novi Sad.
M Karakterer | I skolen går karaktererne fra 1 til 5, og 5 er bedst. På universitetet går de fra 5 til 10, og 6 er bestået.
= položiti | bestå | Jeg bestod eksamen. (kvinde) | [Položila] sam ispit. | En kvinde: -la.
= pasti na ispitu | dumpe til eksamen | Han dumpede til eksamen. | [Pao je na ispitu]. | Pasti er også «at falde».
= upisati | indskrive, begynde på | Han er begyndt på medicinstudiet. | [Upisao] je medicinu. | En mand: -o.
= stipendija | stipendium | Hun fik et stipendium. | Dobila je [stipendiju]. | Akkusativ: -u.
= ocena | karakter, bedømmelse | Karakteren var god. | [Ocena] je bila dobra.
= predavanje | forelæsning | Forelæsningen begynder klokken ti. | [Predavanje] počinje u deset.
= istraživanje | forskning, undersøgelse | Undersøgelsen varede et år. | [Istraživanje] je trajalo godinu dana.
= fakultet | universitet | Hun er færdig på universitetet. | Završila je [fakultet].
= znanje | viden | Viden er vigtig. | [Znanje] je važno.
= veština | færdighed | At lytte er en vigtig færdighed. | Slušanje je važna [veština].
= diplomirati | tage sin kandidatgrad | Han blev færdig sidste år. | [Diplomirao] je prošle godine.

@ globalna-pitanja | reci | Verdens store spørgsmål
K Her er ordene til at tale om klima, krig, fattigdom og ulighed. Mange ligner de danske, men får serbiske endelser: globalizacija, migracija, inflacija.
S Borba protiv + genitiv: kampen mod noget.
S Uticati na + akkusativ: påvirke noget.
S Rešiti problem: løse et problem.
X Klimatske promene utiču na sve nas. | Klimaforandringerne påvirker os alle.
X Borba protiv siromaštva traje dugo. | Kampen mod fattigdom tager lang tid.
M Sige sin mening | Po mom mišljenju («efter min mening»), slažem se («jeg er enig») og ne slažem se («jeg er uenig»).
= klimatske promene | klimaforandringer | Klimaforandringerne er et stort problem. | [Klimatske promene] su veliki problem.
= rat | krig | Krigen er slut. | [Rat] je završen.
= siromaštvo | fattigdom | Fattigdommen vokser. | [Siromaštvo] raste.
= glad | sult | Mange børn lider af sult. | Mnoga deca pate od [gladi]. | Glad er hunkøn på en konsonant: od gladi.
= nejednakost | ulighed | Uligheden er større end før. | [Nejednakost] je veća nego pre. | Jednak (lige), nejednakost: ord lavet af et tillægsord med -ost er hunkøn.
= migracija | migration | Migration er ikke noget nyt. | [Migracija] nije ništa novo.
= rešenje | løsning | Vi leder efter en løsning. | Tražimo [rešenje].
= uticati | påvirke | Det påvirker os alle. | To [utiče] na sve nas.
= borba | kamp | Kampen for retfærdighed fortsætter. | [Borba] za pravdu se nastavlja.
= ljudska prava | menneskerettigheder | Menneskerettigheder gælder for alle. | [Ljudska prava] važe za sve.
= obnovljiva energija | vedvarende energi | Vedvarende energi bliver billigere. | [Obnovljiva energija] postaje jeftinija.

@ izrazi-b2 | reci | Billedlige udtryk
K Mange serbiske udtryk bygger på billeder: kæppe i hjulet, at falde fra Mars, at købe katten i sækken. De fleste kan ikke oversættes ord for ord, men nogle ligner de danske.
S Lær hele udtrykket og situationen.
S Verbet bøjes, resten ligger fast.
X Pao je s Marsa. | Han forstår ingenting. (ordret: er faldet ned fra Mars)
X To je druga priča. | Det er en anden historie.
M Inat | Inat er at gøre noget på trods, også når det koster en selv. Ordet er svært at oversætte, og mange serbere siger, at det beskriver dem godt.
= kupiti mačku u džaku | købe katten i sækken | Vi vil ikke købe katten i sækken. | Ne želimo da kupimo mačku u [džaku]. | Lokativ efter u: -u.
= praviti od muve slona | gøre en myg til en elefant | Gør ikke en myg til en elefant! (ordret «en flue») | Ne pravi od muve [slona]! | Slon er levende: akkusativ -a.
= ubiti dve muve jednim udarcem | slå to fluer med ét smæk | Sådan slår vi to fluer med ét smæk. | Tako ubijamo dve [muve] jednim udarcem.
= imati dve leve ruke | have ti tommelfingre | Jeg har ti tommelfingre. (ordret «to venstre hænder») | Imam dve leve [ruke].
= biti na istoj talasnoj dužini | være på bølgelængde | Vi er på bølgelængde. | Na istoj smo talasnoj [dužini]. | Lokativ efter na: -i.
= preći na stvar | komme til sagen | Lad os komme til sagen. | Hajde da pređemo na [stvar].
= izgubiti glavu | miste hovedet | Mist ikke hovedet! (til en ven) | Nemoj da izgubiš [glavu]! | Akkusativ: -u.
= držati reč | holde ord | Hun holder altid ord. | Ona uvek drži [reč].
= od srca | af hjertet | Tak af hjertet! | Hvala od [srca]! | Od + genitiv: -a.
= iz inata | på trods | Han gjorde det på trods. | Uradio je to iz [inata]. | Motivet: iz + genitiv.
= bez dlake na jeziku | uden at lægge fingrene imellem | Hun taler uden at lægge fingrene imellem. (ordret «uden hår på tungen») | Govori bez [dlake] na jeziku. | Bez har genitiv: -e.
= mrtav umoran | dødtræt | Jeg er dødtræt. (mand) | [Mrtav] sam umoran.
= sve u svemu | alt i alt | Alt i alt var det en god dag. | Sve u [svemu], bio je to dobar dan. | U + lokativ: svemu.
`)
