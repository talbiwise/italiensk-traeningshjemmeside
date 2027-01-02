import { parseUnits } from '../dsl'

// Lektionerne på A2: datid (perfekt), fremtid (futur), bydeform, de to verbalaspekter, resten af kasus og flere hverdagsord.

export const UNITS_A2 = parseUnits('A2', `
@ perfekt | glagoli | Perfekt: jeg har arbejdet
K Serbisk har én almindelig datid, perfekt. Den består af den lille form af «være» og en form på -o, -la eller -li: radio sam (en mand), radila sam (en kvinde).
S Fjern -ti fra grundformen: gleda-.
S Sæt endelsen på efter kønnet: mand -o, kvinde -la, flere -li.
S Sæt sam, si, je, smo, ste eller su på anden plads.
H person | mand | kvinde
R jeg | pevao sam | pevala sam
R du | pevao si | pevala si
R han, hun | pevao je | pevala je
R vi | pevali smo | pevale smo
R I, De | pevali ste | pevale ste
R de | pevali su | pevale su
X Juče sam pevala u kupatilu. | I går sang jeg på badeværelset. (kvinde)
X Deca su pevala. | Børnene sang.
M Ét ord for to på dansk | Radio sam er både «jeg arbejdede» og «jeg har arbejdet».
M Høfligt De | Med Vi er formen altid flertal i hankøn, også til en kvinde: Da li ste spavali?
M Blandet gruppe | Er der bare én mand med, bruger man -li.
M Intetkøn | Dete je pevalo (barnet sang) har -lo. Deca (børn) får -la: Deca su pevala. Ting i intetkøn flertal har også -la: Sela su bila mala.
P Er det en mand, en kvinde eller flere? Endelsen er -o, -la eller -li, lige efter stammen.
1 Jeg arbejdede i går. (mand) | Juče sam [radio<raditi]. | En mand: radi- + -o.
2 Jeg arbejdede i går. (kvinde) | Juče sam [radila<raditi]. | En kvinde: radi- + -la.
3 Hun sov hele dagen. | [Spavala<spavati] je ceo dan. | Ona er «hun»: -la. Je står på anden plads.
4 Vi så en film. (blandet gruppe) | [Gledali<gledati] smo film. | Flere personer: -li.
5 De ventede på bussen. (mænd eller blandet) | [Čekali<čekati] su autobus. | De er flere: -li.
6 Hvad lavede du? (til en mand) | Šta si [radio<raditi]? | Til en mand: -o.
7 Marko købte brød. | Marko [je] kupio hleb. | Han: je. Det lille ord står efter det første led.
8 Vi talte om dig. (blandet gruppe) | [Govorili<govoriti] smo o tebi. | Flere: -li.
9 Har De sovet godt? | Da li ste dobro [spavali<spavati]? | Høfligt De har altid -li, også til én kvinde.
10 Jeg læste bogen. (kvinde) | [Čitala<čitati] sam knjigu. | En kvinde: -la. Når sætningen begynder med verbet, kommer sam bagefter.
11 Det var dejligt. | [Bilo<biti] je lepo. | «Det» er intetkøn: -lo.
12 Hvor boede de? (mænd eller blandet) | Gde su [živeli<živeti]? | De er flere: -li.
13 Min mor har lavet suppe. | Moja majka je [kuvala<kuvati] supu. | Mor er hunkøn: -la.

@ perfekt-nepravilni | glagoli | Perfekt: de uregelmæssige
K Nogle få meget brugte verber har deres egen datid. Dem skal du lære udenad: ići, išao (gå), doći, došao (komme), moći, mogao (kunne) og jesti, jeo (spise).
S Verber på -ći: lær formen for en mand og en kvinde.
S Hunkøn og flertal taber a’et: išao, išla, išli.
S Verber på -sti mister s og t: sesti, seo, sela.
H verbum | mand | kvinde | flere
R otići, gå væk | otišao | otišla | otišli
R naći, finde | našao | našla | našli
R pomoći, hjælpe | pomogao | pomogla | pomogli
R reći, sige | rekao | rekla | rekli
R sresti, møde | sreo | srela | sreli
L Flere, du får brug for
R doći, komme | došao, došla, došli
R ići, gå | išao, išla, išli
R ući, gå ind | ušao, ušla, ušli
R izaći, gå ud | izašao, izašla, izašli
R moći, kunne | mogao, mogla, mogli
R jesti, spise | jeo, jela, jeli
R sesti, sætte sig | seo, sela, seli
R pasti, falde | pao, pala, pali
R hteti, ville | hteo, htela, hteli
R voleti, elske | voleo, volela, voleli
R uzeti, tage | uzeo, uzela, uzeli
R početi, begynde | počeo, počela, počeli
R umreti, dø | umro, umrla, umrli
X Našao sam tvoje ključeve. | Jeg har fundet dine nøgler. (mand)
X Srela sam Anu na pijaci. | Jeg mødte Ana på markedet. (kvinde)
M -eti bliver til -eo | Verber på -eti får -eo ved en mand og -ela ved en kvinde: voleo, volela og video, videla (med i).
P Lær formen for en mand og en for en kvinde. Mange har et a, som falder ud, når der kommer -la eller -li på.
1 Jeg gik hjem. (mand) | [Išao<ići] sam kući. | Ići har sin egen stamme i datid: iš-.
2 Hun gik hjem. | [Išla<ići] je kući. | A’et falder ud foran -la.
3 Hvornår kom du? (til en kvinde) | Kad si [došla<doći]? | Doći: en kvinde er došla.
4 Gæsterne kom sent. | Gosti su kasno [došli<doći]. | Gæsterne er flere: -li.
5 Jeg kunne ikke sove. (kvinde) | Nisam [mogla<moći] da spavam. | Moći: en kvinde er mogla.
6 Hvad spiste du? (til en mand) | Šta si [jeo<jesti]? | Jesti mister st: en mand er jeo.
7 Vi spiste på restaurant. (blandet gruppe) | [Jeli<jesti] smo u restoranu. | Flere: jeli.
8 Har du set Marko? (til en kvinde) | Da li si [videla<videti] Marka? | En kvinde er videla.
9 Jeg ville gerne komme. (mand) | [Hteo<hteti] sam da dođem. | Hteti: en mand er hteo.
10 Hun fandt en lejlighed. | [Našla<naći] je stan. | Naći: hunkøn uden a.
11 De sagde sandheden. (mænd eller blandet) | [Rekli<reći] su istinu. | Reći: flertal uden a.
12 Jeg drak for meget kaffe. (mand) | [Popio<popiti] sam previše kafe. | Popiti er «drikke (op)» og er regelmæssigt: -o.
13 Hvor var du? (til en mand) | Gde si [bio<biti]? | Biti: en mand er bio.
14 Jeg var hjemme. (kvinde) | [Bila<biti] sam kod kuće. | Biti: en kvinde er bila.

@ perfekt-pitanja | glagoli | Perfekt: nej og spørgsmål
K I nægtelser bliver sam til nisam, si til nisi og je til nije. De kan godt stå først: Nisam radila. I spørgsmål begynder man med da li eller med verbet.
S Nej: nisam, nisi, nije, nismo, niste, nisu + formen på -o, -la eller -li.
S Spørgsmål: Da li si …? eller verbet først med li: Jesi li …?
S Verber med se: se kommer efter sam, men je falder oftest væk: On se vratio.
X Nije zvala. | Hun har ikke ringet.
X Jeste li čuli muziku? | Hørte I musikken?
M Jesi li? | I daglig tale hører man tit jesi li, je li og jeste li i stedet for da li si: Jesi li jeo?
M Se uden je | Ana se vratila er «Ana er kommet tilbage». Je siges næsten aldrig, når der er et se.
P Er det et nej eller et spørgsmål? Det lille verbum følger personen.
1 Jeg har ikke spist. (kvinde) | [Nisam] jela. | «Har ikke» om «jeg» er ét ord.
2 Han kom ikke. | [Nije] došao. | «Har ikke» om «han» er ét ord.
3 Vi vidste det ikke. (blandet gruppe) | [Nismo] znali. | «Har ikke» om «vi» er ét ord.
4 Har du set min telefon? (til en mand) | Da li [si] video moj telefon? | Efter da li kommer det lille verbum for «du».
5 De har ikke betalt. (mænd eller blandet) | [Nisu] platili. | «Har ikke» om «de» er ét ord.
6 Har I ventet længe? (blandet gruppe) | Da li [ste] dugo čekali? | Det lille verbum for «I» er ste.
7 Ida er kommet tilbage. | Ida se [vratila<vratiti se]. | Vratiti se: en kvinde er vratila. Je falder væk efter se.
8 Jeg morede mig godt. (mand) | Dobro [sam] se proveo. | Rækkefølgen er sam og derefter se.
9 Hvorfor ringede du ikke? (til en mand) | Zašto [nisi] zvao? | «Har ikke» om «du» er ét ord.
10 Hun har aldrig været i Serbien. | Nikad [nije] bila u Srbiji. | Nikad kræver nægtelse, også i datid.
11 Hvad er der sket? | Šta se [desilo<desiti se]? | Šta er intetkøn: -lo. Je falder væk efter se.
12 Jeg blev født i Danmark. (kvinde) | [Rodila<roditi se] sam se u Danskoj. | Roditi se er «blive født»: en kvinde er rodila.

@ futur | glagoli | Futur: jeg vil gøre det
K Fremtiden dannes af ću, ćeš, će, ćemo, ćete, će. Står verbet først, hænger de på: radiću. Kommer der et ord før, står de alene på anden plads: ja ću raditi.
S Er verbet første led? Fjern -ti, og sæt ću på: čitaću.
S Er der et ord før? Så ću efter det ord + hele grundformen.
S Verber på -ći beholder hele grundformen: doći ću.
S Nej: neću, nećeš, neće … + grundform.
H person | verbet først | et ord før
R jeg | pevaću | ja ću pevati
R du | pevaćeš | ti ćeš pevati
R han, hun | pevaće | on će pevati
R vi | pevaćemo | mi ćemo pevati
R I, De | pevaćete | vi ćete pevati
R de | pevaće | oni će pevati
X Sutra ću kuvati ručak. | I morgen laver jeg frokost.
X Pomoći ću ti. | Jeg hjælper dig.
M Med da | I Serbien siger man meget tit da + nutid i stedet for grundformen: ja ću da pevam. Begge dele er rigtige.
M Fast aftale | Om planer og aftaler kan man også bruge nutid, som på dansk: Sutra putujem.
P Står verbet først i sætningen? Så hænger endelsen på. Ellers står det lille ord alene på anden plads.
1 Jeg ringer til dig i morgen. | [Zvaću<zvati] te sutra. | Verbet står først: zva- + ću.
2 I morgen skal jeg arbejde. | Sutra [ću] raditi. | Sutra er første led, så ću står alene på anden plads.
3 Det bliver koldt. | [Biće<biti] hladno. | Biti først i sætningen: bi- + će.
4 Hvad vil du lave? | Šta [ćeš] raditi? | Šta er første led, og det lille ord for «du» er ćeš.
5 Vi ses! (vi vil ses) | [Videćemo<videti] se! | Verbet står først: vide- + ćemo.
6 Jeg kommer klokken fem. | Doći [ću] u pet. | Verber på -ći beholder grundformen, og ću står for sig selv.
7 De kommer ikke. | Oni [neće] doći. | Nægtelsen er ét ord for «vil ikke».
8 Hun skal rejse om sommeren. | Ona [će] putovati na leto. | Ona er første led, og det lille ord for «hun» er će.
9 Vi spiser sammen. | [Ješćemo<jesti] zajedno. | Jesti: s bliver til š foran ć.
10 Jeg vil ikke glemme det. | [Neću] zaboraviti. | «Vil ikke» om «jeg» er ét ord.
11 Vil I hjælpe mig? | Da li [ćete] mi pomoći? | Det lille ord for «I» er ćete og kommer før mi.
12 Alt bliver godt. | Sve [će] biti dobro. | Sve er ental: će.
13 I får et svar i morgen. | [Dobićete<dobiti] odgovor sutra. | Verbet står først: dobi- + ćete.

@ kondicional-prvi | glagoli | Jeg vil gerne: bih, bi, bismo
K Når du beder pænt om noget, siger du želeo bih (mand) eller želela bih (kvinde): «jeg vil gerne». Det er en lille form, bih, + verbets form på -o eller -la.
S Jeg: bih. Du, han og hun: bi. Vi: bismo. I og De: biste. De: bi.
S Sæt den på anden plads: Ja bih kafu. Želela bih kafu.
S Spørg høfligt: Da li biste mogli da …?
H person | form
R jeg | želeo bih, želela bih
R du | želeo bi, želela bi
R han, hun | želeo bi, želela bi
R vi | želeli bismo
R I, De | želeli biste
R de | želeli bi
X Želeo bih jednu kafu. | Jeg vil gerne have en kaffe. (mand)
X Da li biste mi pomogli? | Ville De hjælpe mig?
M Kort og godt | På café siger mange bare Ja bih kafu. Verbet er underforstået.
M Mere på B1 | På B1 bruger du formen til «jeg ville, hvis …».
P Find personen, og vælg formen i tabellen. Verbet har samme form som i datid.
1 Jeg vil gerne have te. (kvinde) | Želela [bih] čaj. | Jeg: bih. | Formen til «jeg» ender på -h.
2 Vi vil gerne betale. | Želeli [bismo] da platimo. | Vi: bismo. | Formen til «vi» ender på -smo.
3 Kunne De gentage det? | Da li [biste] mogli da ponovite? | De: biste. | Den høflige form ender på -ste.
4 Hvad kunne du tænke dig? (til en mand) | Šta [bi] želeo? | Personen er «du»: bi. | Formen til «du» er kun på to bogstaver.
5 Jeg vil gerne have en billet til Niš. (mand) | [Želeo|Hteo<želeti] bih kartu za Niš. | En mand: -o.
6 Ana vil gerne rejse. | Ana bi [želela|htela|volela<želeti] da putuje. | Ana er en kvinde: -la.
7 Kunne du hjælpe mig? (til en kvinde) | Da li bi [mogla<moći] da mi pomogneš? | En kvinde: mogla.
8 De vil gerne blive. | Oni [bi] želeli da ostanu. | Personen er «de»: bi. | Den samme form som ved «du» og «han».
9 Det ville være godt. | To bi [bilo<biti] dobro. | To er «det», og så er formen bilo.

@ imperativ | glagoli | Bydeform: kom, vent, tag
K Bydeform laves af «de»-formen i nutid. Ender stammen på en vokal, får man -j: čekaju, čekaj! Ellers -i: dođu, dođi! Til flere eller høfligt lægger man -te til.
S Tag «de»-formen, og fjern den sidste vokal: čekaj-, dođ-.
S Ender stammen på j, er du færdig. Ellers sæt -i på.
S Til flere eller høfligt: + te.
S Nej: nemoj da + nutid, eller ne + bydeform.
H verbum | til en ven | høfligt eller til flere
R slušati, høre efter | slušaj | slušajte
R pisati, skrive | piši | pišite
R otvoriti, åbne | otvori | otvorite
R piti, drikke | pij | pijte
X Slušaj me! | Hør på mig!
X Otvorite knjige. | Åbn bøgerne.
M Nemoj | «Lad være» er nemoj til én og nemojte til flere eller høfligt: Nemoj da plačeš! «Lad være med at græde.»
M Skal vi? | «Lad os» er hajde da + nutid: Hajde da idemo! Man kan også sige idemo!
P Taler du til en ven eller høfligt? Tag «de»-formen, og byg videre fra den.
1 Vent! (til en ven) | [Čekaj<čekati]! | Čekaju uden -u: čekaj.
2 Vent her, vær venlig. (høfligt) | [Sačekajte<sačekati] ovde, molim Vas. | Høfligt: + te. Sačekati er «vente et øjeblik».
3 Kom her! (til en ven) | [Dođi<doći] ovamo! | Dođu uden -u og med -i.
4 Kom ind! (høfligt) | [Uđite<ući]! | Uđu uden -u, med -i og -te.
5 Sig mig … (til en ven) | [Reci<reći] mi … | Reći har den særlige form reci.
6 Luk døren! (til en ven) | [Zatvori<zatvoriti] vrata! | Zatvore uden -e og med -i.
7 Spis! (til en ven) | [Jedi<jesti]! | Jedu uden -u og med -i.
8 Lad være med at råbe! (til en ven) | [Nemoj] da vičeš! | «Lad være» til én person, man er dus med.
9 Kør lige ud. (høfligt) | [Vozite<voziti] pravo. | Voze uden -e, med -i og -te.
10 Ring til mig! (til en ven) | [Zovi<zvati] me! | Zovu uden -u og med -i.
11 Lad være med at røre, tak. (høfligt) | [Nemojte] da dirate, molim Vas. | Høfligt: «lad være» + -te.
12 Giv mig en chance! (til en ven) | [Daj<dati] mi šansu! | Dati har den korte form daj.
13 Køb mælk! (til en ven) | [Kupi<kupiti] mleko! | Kupe uden -e og med -i.

@ vid | glagoli | Aspekt: er det i gang, eller er det færdigt?
K De fleste serbiske verber kommer i par. Det ene viser en handling i gang eller noget, man plejer (čitati), og det andet en handling, der bliver færdig (pročitati). På dansk bruger vi samme verbum.
S Spørg: handler det om, hvad nogen var i gang med, eller om et færdigt resultat?
S I gang, hver dag, længe: det uafsluttede verbum (čitati, pisati, kupovati).
S Færdigt, én gang, resultat: det afsluttede verbum (pročitati, napisati, kupiti).
S Nutid lige nu er altid uafsluttet.
H betydning | i gang eller vane | færdigt
R ringe | zvati | pozvati
R åbne | otvarati | otvoriti
R tage | uzimati | uzeti
R give | davati | dati
R sige | govoriti | reći
X Dugo sam čitala. Pročitala sam celu knjigu. | Jeg læste længe. Jeg har læst hele bogen. (kvinde)
X Svaki dan otvara prozor. Danas ga nije otvorio. | Hver dag åbner han vinduet. I dag har han ikke åbnet det.
M Hvordan parret ser ud | Tit sætter man noget foran: pisati, napisati og jesti, pojesti. Andre gange skifter endelsen: kupovati, kupiti. Og nogle få er helt forskellige: govoriti, reći.
M Afsluttede verber og nu | De afsluttede kan ikke stå alene i nutid om noget, der sker nu. De står efter da: Hoću da kupim hleb.
P Er det en proces eller en vane, eller bliver det færdigt?
1 Jeg har læst hele bogen. (kvinde) | [Pročitala<čitati eller pročitati=pročitati] sam celu knjigu. | Hele bogen er læst til ende: det afsluttede verbum.
2 Jeg læste hele aftenen. (kvinde) | [Čitala<čitati eller pročitati=čitati] sam celo veče. | «Hele aftenen» er tid, ikke resultat: det uafsluttede verbum.
3 Hun skrev et brev i to timer. | [Pisala<pisati eller napisati=pisati] je pismo dva sata. | To timer viser, at hun var i gang: det uafsluttede verbum.
4 Hun har skrevet brevet og sendt det. | [Napisala<pisati eller napisati=napisati] je pismo i poslala ga. | Brevet er færdigt: det afsluttede verbum.
5 Jeg plejer at købe brød her. | Obično [kupujem<kupovati eller kupiti=kupovati] hleb ovde. | Obično (som regel) er en vane: det uafsluttede verbum.
6 Jeg vil købe et brød. | Hoću da [kupim<kupovati eller kupiti=kupiti] hleb. | Ét køb, der bliver gjort færdigt: det afsluttede verbum efter da.
7 Har du spist det hele? (til en mand) | Jesi li sve [pojeo<jesti eller pojesti=pojesti]? | «Det hele» er et resultat: det afsluttede verbum.
8 Vi spiste, da du ringede. (blandet gruppe) | [Jeli|Ručali|Večerali<jesti eller pojesti=jesti] smo kad si zvao. | Vi var i gang med at spise: det uafsluttede verbum.
9 Hvad siger du? | Šta [govoriš|kažeš<govoriti eller reći=govoriti]? | Nutid lige nu er uafsluttet. Kažeš er også almindeligt.
10 Hun sagde bare ét ord. | [Rekla|Kazala<govoriti eller reći=reći] je samo jednu reč. | Ét ord, og så færdig: reći er det afsluttede verbum.
11 Han drak en kop kaffe og gik. | [Popio<piti eller popiti=popiti] je kafu i otišao. | Kaffen er drukket ud, før han gik: det afsluttede verbum.
12 Han drikker ikke kaffe. | On ne [pije<piti eller popiti=piti] kafu. | Det gælder altid: det uafsluttede verbum.

@ dativ | padezi | Dativ: til hvem?
K Den, der får noget eller bliver hjulpet, står i dativ. Hankøn og intetkøn får -u, hunkøn på -a får -i. Det er de samme endelser som i lokativ: Marku, Ani.
S Spørg: til hvem eller for hvem?
S Hankøn og intetkøn: -u. Hunkøn på -a: -i.
S Tillægsord: -om i hankøn og intetkøn, -oj i hunkøn: mom bratu, mojoj sestri.
S Et pronomen: mi, ti, mu, joj, nam, vam, im på anden plads.
H person | kort form | med tryk
R til mig | mi | meni
R til dig | ti | tebi
R til ham, den, det | mu | njemu
R til hende | joj | njoj
R til os | nam | nama
R til jer, Dem | vam, Vam | vama, Vama
R til dem | im | njima
L Navneordene
R brat | bratu
R dete | detetu
R sestra | sestri
R prijatelji | prijateljima
R sestre | sestrama
X Šaljem poruku Jovani. | Jeg sender en besked til Jovana.
X Dao sam joj cveće. | Jeg gav hende blomster. (mand)
M Verber med dativ | Pomoći (hjælpe), verovati (tro på), smetati (genere), javiti se (give lyd fra sig) og zahvaliti (takke) har dativ: Pomažem bratu.
M Prema og ka | De to præpositioner for «hen imod» har også dativ: prema centru.
P Hvem får noget, eller hvem bliver hjulpet? Hankøn -u, hunkøn -i, og de små ord står på anden plads.
1 Jeg giver bogen til Ana. | Dajem knjigu [Ani<Ana]. | Ana får bogen: dativ, -i.
2 Jeg hjælper min bror. | Pomažem svom [bratu<brat]. | Pomagati har dativ: -u.
3 Hun skriver til sin veninde. | Ona piše svojoj [drugarici|prijateljici<drugarica]. | Veninden får beskeden: dativ, -i.
4 Sig det til Marko! | Reci to [Marku<Marko]! | Marko får det at vide: dativ, -u.
5 Giv mig vandet, vær sød. | Daj [mi] vodu, molim te. | «Til mig» er det korte ord på anden plads.
6 Jeg skriver til dig i morgen. | Pisaću [ti] sutra. | «Til dig» er det korte ord.
7 Jeg sagde det til hende. (mand) | Rekao sam [joj]. | «Til hende» er joj og kommer efter sam.
8 Kan De hjælpe os? | Možete li da [nam] pomognete? | Pomoći har dativ: «os» er nam.
9 Jeg tror på dig. | Verujem [ti]. | Verovati har dativ: du tror «til nogen».
10 Vi købte ham en gave. (blandet gruppe) | Kupili smo [mu] poklon. | «Til ham» er mu.
11 Musikken generer naboen. | Muzika smeta [komšiji<komšija]. | Smetati har dativ. Komšija ender på -a: -i.
12 Bussen kører mod centrum. | Autobus ide prema [centru<centar]. | Prema har dativ: -u. A’et i midten falder ud.
13 Jeg har sendt dem billederne. (kvinde) | Poslala sam [im] slike. | «Til dem» er im.

@ dativ-osecaj | recenice | Det gør ondt, jeg kan lide det: sviđa mi se
K På serbisk er det tit tingen, der er subjekt, når man føler noget. Sviđa mi se grad er ordret «byen behager mig». Personen står i dativ: mi, ti, mu, joj, nam, vam, im.
S Kan lide: sviđa (ental) eller sviđaju (flertal) + mi/ti/mu + se + tingen.
S Jeg fryser, keder mig: hladno mi je, dosadno mi je.
S Det gør ondt: boli eller bole + me (akkusativ!) + kropsdelen.
S Har brug for: treba mi + tingen i grundform.
H udtryk | betydning
R Sviđa mi se film. | Jeg kan lide filmen.
R Sviđaju mi se cipele. | Jeg kan lide skoene.
R Vruće mi je. | Jeg har det varmt.
R Boli me ruka. | Jeg har ondt i armen.
X Da li ti se sviđa moja nova jakna? | Kan du lide min nye jakke?
X Dosadno mi je. | Jeg keder mig.
M Voleti eller sviđati se? | Sviđa mi se bruger man om et indtryk: «det ser godt ud, den er god». Volim er stærkere eller gælder altid: volim kafu, volim te.
M I datid og fremtid | Svideo mi se film: «jeg kunne lide filmen». Svideće ti se: «du vil kunne lide det».
P Tingen er subjekt, og personen er et lille ord på anden plads. Er tingen ental eller flertal?
1 Jeg kan lide byen. | [Sviđa<sviđati se] mi se grad. | Byen er subjekt i ental: sviđa.
2 Jeg kan lide de her sko. | [Sviđaju<sviđati se] mi se ove cipele. | Skoene er subjekt i flertal: -ju.
3 Jeg fryser. | Hladno [mi] je. | Personen står i dativ: «koldt for mig er».
4 Keder du dig? | Da li [ti] je dosadno? | Personen står i dativ: «for dig».
5 Jeg har ondt i hovedet. | Boli [me] glava. | Ved boleti står personen i akkusativ, ikke dativ.
6 Mine ben gør ondt. | [Bole<boleti] me noge. | Benene er flertal: bole.
7 Hun har det varmt. | Vruće [joj] je. | Personen står i dativ: «for hende».
8 Jeg har brug for hjælp. | [Treba<trebati] mi pomoć. | Hjælpen er subjekt i ental: treba.
9 Kan I lide musikken? | Da li [vam] se sviđa muzika? | Personerne står i dativ: «for jer».
10 Jeg kunne lide filmen. | [Svideo<svideti se] mi se film. | Film er hankøn, og det er filmen, der er subjekt: -o.
11 Det er jeg ked af. | Žao [mi] je. | «Ked af for mig er»: dativ.
12 Det er lige meget for ham. | Svejedno [mu] je. | Personen står i dativ: «for ham».

@ instrumental | padezi | Instrumentalis: med
K «Med» har to slags på serbisk. Sammen med nogen eller noget er s eller sa + instrumentalis: sa Markom. Et redskab eller transportmiddel står uden præposition: vozom, olovkom.
S Er det et redskab eller transport? Så ingen præposition.
S Er det sammen med nogen, eller indeholder det noget? Så s eller sa.
S Hankøn og intetkøn -om, efter bløde lyde -em. Hunkøn på -a: -om.
S Tillægsord: -im i hankøn og intetkøn, -om i hunkøn.
H køn | grundform | instrumentalis
R hankøn | prijatelj | sa prijateljem
R hankøn | brat | s bratom
R intetkøn | mleko | s mlekom
R hunkøn | sestra | sa sestrom
X Čaj s limunom, molim. | Te med citron, tak.
X Putujem autobusom. | Jeg rejser med bus.
M S eller sa? | Begge er rigtige. Sa bruges altid foran s, z, š og ž og foran ord, der ellers er svære at sige, og i Serbien høres sa meget tit overalt.
M Pronominer | Sa mnom, s tobom, s njim, s njom, s nama, s vama og s njima.
M Steder | Instrumentalis står også efter pod (under), nad (over), pred (foran) og među (mellem), når noget er der: pod stolom, «under bordet». Iza kræver genitiv.
P Er det et redskab, eller er det «sammen med»? Endelsen er -om, og efter en blød lyd -em i hankøn.
1 Jeg kommer med Ana. | Dolazim sa [Anom<Ana]. | Sammen med en person: sa + -om.
2 Kaffe med mælk, tak. | Kafa s [mlekom<mleko], molim. | Mælken er i kaffen: s + -om.
3 Vi rejser med tog. | Putujemo [vozom<voz]. | Transportmiddel: ingen præposition, kun -om.
4 Hun skriver med en blyant. | Ona piše [olovkom<olovka]. | Redskab: ingen præposition, kun -om.
5 Jeg taler med en ven. | Razgovaram sa [prijateljem|drugom<prijatelj]. | Prijatelj ender på en blød lyd: -em. Drug får -om.
6 Vil du med mig? | Hoćeš li sa [mnom]? | «Med mig» er en særlig form af «jeg».
7 Katten er under bordet. | Mačka je pod [stolom<sto]. | Pod om et sted har instrumentalis. Stammen er stol-.
8 Jeg betaler med kort. | Plaćam [karticom<kartica]. | Kortet er redskabet: ingen præposition.
9 Han bor sammen med sin bror. | On živi sa [bratom<brat]. | Sammen med en person: sa + -om.
10 Brød med ost. | Hleb sa [sirom<sir]. | Noget hører med til: sa + -om.
11 Hun er gift med en dansker. (gift om en kvinde: udata za) | Udata je [za] Danca. | Om en kvinde siger man udata za + akkusativ, så her er «med» ikke instrumentalis.
12 Jeg kører bil til arbejde. (ordret «med bil») | Idem na posao [autom|kolima<auto]. | Transportmiddel uden præposition. Kola er et andet ord for bil og hedder kolima.
13 Vi skal tale med dig. | Moramo da razgovaramo s [tobom]. | «Med dig» er en særlig form af «du».

@ genitiv-mnozine | padezi | Genitiv flertal: mange mennesker, fem byer
K Efter mnogo, malo, nekoliko, koliko og tal fra 5 og op står genitiv flertal. Den ender næsten altid på et langt -a: pet gradova, mnogo žena. Nogle hunkønsord får -i.
S Hankøn: flertalsformen med -a i stedet for -i: gradovi, gradova.
S Hunkøn og intetkøn: stammen + -a. Mange får et ekstra a mellem to konsonanter: sestra, sestara.
S Tillægsord: altid -ih i alle køn: dobrih ljudi.
H køn | ental | efter «mange»
R hankøn | student | mnogo studenata
R hunkøn | devojka | mnogo devojaka
R intetkøn | pismo | mnogo pisama
R særlig | noć | mnogo noći
X Imam nekoliko dobrih ideja. | Jeg har nogle få gode idéer.
X U gradu ima mnogo mostova. | Der er mange broer i byen.
M Med -i | Stvar (ting), noć, reč, ljudi, sat (time) og mesec (måned) får -i: mnogo stvari, mnogo reči, pet sati, pet meseci. Penge er novac i ental.
M Verbet | Efter mnogo og pet står verbet i ental og datid på -lo: Došlo je pet ljudi, «der kom fem mennesker».
P Efter mængder og tal fra 5 og op. Endelsen er næsten altid -a, og nogle gange kommer der et a ind mellem to konsonanter.
1 Der er mange turister. | Ima mnogo [turista<turista]. | Turista ender allerede på -a og har samme form i genitiv flertal.
2 Jeg har fem søstre. | Imam pet [sestara<sestra]. | Der kommer et a ind mellem t og r: sestara.
3 Hvor mange byer kender du? | Koliko [gradova<grad] znaš? | Gradovi bliver til gradova.
4 Der er få gode restauranter her. | Ovde ima malo dobrih [restorana<restoran]. | Restorani bliver til restorana.
5 Vi blev i fem måneder. (blandet gruppe) | Ostali smo pet [meseci<mesec]. | Mesec får -i efter 5 og op.
6 Jeg kender mange ord. | Znam mnogo [reči<reč]. | Reč er hunkøn på en konsonant: -i.
7 Han har mange venner. | Ima mnogo [prijatelja<prijatelj]. | Prijatelji bliver til prijatelja.
8 En gruppe børn. | Grupa [dece<deca]. | Deca bøjes som et ord i ental: dece.
9 Seks gamle huse. | Šest [starih<star] kuća. | Tillægsord har altid -ih i genitiv flertal.
10 Der var ikke nogen ledige pladser. | Nije bilo slobodnih [mesta<mesto]. | Efter «der var ikke» står genitiv: mesta.
11 Nogle få dage senere | Nekoliko [dana<dan] kasnije | Dan bliver til dana efter nekoliko.
12 Der kom mange mennesker. | [Došlo<doći] je mnogo ljudi. | Efter mnogo står verbet i intetkøn ental: -lo.

@ lokativ-o-po | padezi | Lokativ: om, efter, rundt i
K Lokativ står også efter o (om, angående) og po (rundt i, efter). Endelserne er de samme som ved u og na: -u og -i. I flertal er endelsen -ima eller -ama.
S O er «om» noget, man taler eller tænker på: o tebi.
S Po er «rundt i» eller «ud fra»: po gradu, po mom mišljenju.
S Flertal: hankøn og intetkøn -ima, hunkøn -ama.
H køn | ental | flertal
R hankøn | o filmu | o filmovima
R intetkøn | o selu | o selima
R hunkøn | o sestri | o sestrama
X Pričamo o politici. | Vi taler om politik.
X Šetali smo po parku. | Vi gik rundt i parken.
M Pronominer | O meni, o tebi, o njemu, o njoj, o nama, o vama, o njima.
M Tillægsord | -om eller -em i hankøn og intetkøn, -oj i hunkøn, -im i flertal: o novom filmu, o mojoj sestri, o dobrim ljudima.
P Efter præpositionerne o og po. Ental er -u eller -i, flertal -ima eller -ama.
1 Vi taler om filmen. | Razgovaramo o [filmu<film]. | O + lokativ: -u.
2 Hun taler om sin mor. | Ona priča o svojoj [majci<majka]. | Hunkøn -i, og k bliver til c foran i.
3 Jeg taler om dig. | Pričam o [tebi]. | «Dig» efter o er den lange form, tebi. «Jeg tænker på dig» er tit mislim na tebe med akkusativ.
4 Vi gik rundt i byen. (blandet gruppe) | Šetali smo po [gradu<grad]. | Po er «rundt i» og har lokativ: -u.
5 Bogen handler om kærlighed. | Knjiga je o [ljubavi<ljubav]. | Ljubav er hunkøn på en konsonant: -i.
6 Hvad ved du om Serbien? | Šta znaš o [Srbiji<Srbija]? | Srbija er hunkøn: -i.
7 De bor i store byer. | Žive u velikim [gradovima<grad]. | Lokativ flertal i hankøn: gradovi bliver til gradovima.
8 I bøgerne står der meget. | U [knjigama<knjiga] piše mnogo toga. | Lokativ flertal i hunkøn: -ama.
9 Efter min mening er det godt. | Po mom [mišljenju<mišljenje], to je dobro. | Po er her «ud fra»: -u.
10 Han fortæller om sit arbejde. | Priča o svom [poslu<posao]. | Posao har stammen posl-: -u.
11 Vi taler om jer! | Pričamo o [vama]! | «Om jer» er den lange form, og den ligner dativ.
12 På gaderne var der ingen. | Na [ulicama<ulica] nije bilo nikoga. | Lokativ flertal i hunkøn: -ama.

@ pridevi-padezi | padezi | Tillægsord i kasus
K Tillægsordet følger navneordet i køn, tal og kasus. Endelserne er mere regelmæssige end navneordets, så lær dem som en lille tabel: novog, novom, novim og nove, novoj, novu, novom.
S Find navneordets køn og kasus.
S Hankøn og intetkøn: genitiv -og, dativ og lokativ -om, instrumentalis -im.
S Hunkøn: genitiv -e, dativ og lokativ -oj, akkusativ -u, instrumentalis -om.
S Flertal: -ih i genitiv, -im i dativ, lokativ og instrumentalis.
H kasus | hankøn, intetkøn | hunkøn | flertal
R nominativ | nov, novo | nova | novi, nove, nova
R genitiv | novog | nove | novih
R dativ, lokativ | novom | novoj | novim
R akkusativ | nov, novog, novo | novu | nove, nova
R instrumentalis | novim | novom | novim
X Živim blizu lepog parka. | Jeg bor tæt på en smuk park.
X Pričamo o lepoj Ani. | Vi taler om den smukke Ana.
M Efter bløde lyde | Efter č, ć, š, ž, đ, lj, nj og j bliver o til e: vrućeg, tuđeg, mojeg (oftest mog), našem.
M Pronominer bøjes på samme måde | Ovog, tog, mog, ovom, tom, mom, ove, te, moje, ovoj, toj, mojoj.
P Find navneordets køn og kasus, og slå så endelsen op i tabellen.
M Akkusativ i hankøn | Ting: nov auto, som i nominativ. Mennesker og dyr: novog prijatelja, som i genitiv.
1 Jeg bor i en lille by. | Živim u [malom<mali] gradu. | By er hankøn og lokativ efter u: -om.
2 Hun arbejder på en gammel skole. | Radi u [staroj<star] školi. | Skole er hunkøn og lokativ: -oj.
3 Vi kommer fra en stor familie. | Mi smo iz [velike<velik] porodice. | Familie er hunkøn og genitiv efter iz: -e.
4 Jeg rejser med en god ven. | Putujem sa [dobrim<dobar] prijateljem. | Ven er hankøn og instrumentalis efter sa: -im.
5 Caféen er ved siden af det nye hotel. | Kafić je pored [novog<nov] hotela. | Hotel er hankøn og genitiv efter pored: -og.
6 Han gav bogen til den unge kvinde. | Dao je knjigu [mladoj<mlad] ženi. | Kvinden er hunkøn og dativ: -oj.
7 Uden varmt vand | Bez [tople<topao] vode | Vand er hunkøn og genitiv efter bez: -e.
8 Jeg kan godt lide stærk kaffe. | Volim [jaku<jak] kafu. | Kaffe er hunkøn og akkusativ: -u.
9 I det her hus boede min bedstemor. | U [ovoj<ovaj] kući je živela moja baba. | Kuća er hunkøn og lokativ: -oj.
10 Te med frisk mynte | Čaj sa [svežom<svež] nanom | Nana er hunkøn og instrumentalis: -om.
11 De taler om gamle dage. | Pričaju o [starim<star] vremenima. | Flertal i lokativ: -im.
12 På den anden side af gaden | Na [drugoj<drugi] strani ulice | Strana er hunkøn og lokativ: -oj.

@ svi-padezi | padezi | Alle kasus samlet
K Serbisk har syv kasus. Du har mødt dem én ad gangen. Her står de side om side, så du kan slå op. Spørgsmålet viser, hvilken du skal bruge.
S Spørg til ordets rolle: Hvem gør det? Hvem eller hvad gør man noget ved? Til hvem? Hvor? Med hvad?
S Er der en præposition, bestemmer den tit selv: iz, do, bez og kod har genitiv, o har lokativ, sa har instrumentalis.
S Find kønnet, og læs endelsen i tabellen.
H kasus | hankøn | hunkøn | intetkøn
R nominativ: hvem, hvad | student | žena | selo
R genitiv: fra, uden, af | studenta | žene | sela
R dativ: til hvem | studentu | ženi | selu
R akkusativ: hvem, hvad gør man noget ved | studenta | ženu | selo
R vokativ: når man kalder | studente | ženo | selo
R instrumentalis: med | studentom | ženom | selom
R lokativ: hvor, om hvad | studentu | ženi | selu
L Flertal: hankøn, hunkøn, intetkøn
R nominativ | studenti, žene, sela
R genitiv | studenata, žena, sela
R dativ | studentima, ženama, selima
R akkusativ | studente, žene, sela
R vokativ | studenti, žene, sela
R instrumentalis | studentima, ženama, selima
R lokativ | studentima, ženama, selima
L Jeg, du, han, hun
R nominativ | ja, ti, on, ona
R genitiv, akkusativ | mene, tebe, njega, nje (akkusativ nju)
R dativ, lokativ | meni, tebi, njemu, njoj
R instrumentalis | mnom, tobom, njim, njom
L Vi, I, de
R nominativ | mi, vi, oni
R genitiv, akkusativ | nas, vas, njih
R dativ, lokativ, instrumentalis | nama, vama, njima
X Dajem studentu knjigu. | Jeg giver studenten en bog.
X Pričam o ženi sa ženom. | Jeg taler om en kvinde med en kvinde.
M Genveje | Dativ og lokativ er altid ens. I flertal er dativ, lokativ og instrumentalis ens. Ting i hankøn har samme form i nominativ og akkusativ.
M Hunkøn på en konsonant | Noć, stvar og ljubav har -i i næsten alle former: noći, stvari, ljubavi. I akkusativ ental er de uændrede.
P Spørg, hvad ordet laver i sætningen, eller se på præpositionen foran. Find så rækken i tabellen.
1 Broren er derhjemme. (nominativ) | [Brat<brat] je kod kuće. | Broren er den, sætningen handler om: nominativ, grundformen. | Den, sætningen handler om, står i grundform.
2 Jeg kommer fra min bror. | Dolazim od [brata<brat]. | Od har genitiv: -a.
3 Jeg giver bogen til min bror. | Dajem knjigu [bratu<brat]. | Til hvem? Dativ: -u.
4 Jeg ser min bror. | Vidim [brata<brat]. | Hvem ser jeg? Akkusativ, og en person i hankøn får -a.
5 Jeg taler med min bror. | Pričam sa [bratom<brat]. | Med hvem? Instrumentalis: -om.
6 Jeg taler om min bror. | Pričam o [bratu<brat]. | O har lokativ: -u.
7 Bogen er fra min søster. | Knjiga je od [sestre<sestra]. | Od har genitiv: -e i hunkøn.
8 Jeg skriver til min søster. | Pišem [sestri<sestra]. | Til hvem? Dativ: -i i hunkøn.
9 Jeg venter på min søster. | Čekam [sestru<sestra]. | Čekati har akkusativ: -u i hunkøn.
10 Jeg bor med min søster. | Živim sa [sestrom<sestra]. | Med hvem? Instrumentalis: -om.
11 Vi taler om søstrene. | Pričamo o [sestrama<sestra]. | Lokativ flertal, hunkøn: -ama.
12 Jeg er med venner. | Ja sam sa [prijateljima<prijatelj]. | Instrumentalis flertal, hankøn: -ima.
13 Alle taler om hende. | Svi pričaju o [njoj]. | O + lokativ af ona: njoj. | Se i tabellen ud for lokativ og «hun».
14 Kom med os! | Dođi sa [nama]! | Sa + instrumentalis af mi: nama. | Se i tabellen ud for instrumentalis og «vi».

@ zenski-i-lac | padezi | Ord, der bøjes på deres egen måde
K To grupper navneord følger ikke de almindelige mønstre: hunkøn på en konsonant (noć, stvar, ljubav) og mænd på -lac (slušalac, «lytter»). De er hyppige, så lær dem for sig.
S Hunkøn på konsonant: -i i næsten alle kasus: bez soli, u noći.
S Akkusativ ental er som grundformen: jednu stvar.
S -lac: a’et falder ud, og l bliver til o: čitalac, čitaoca.
H kasus | noć | stvar | čitalac
R nominativ | noć | stvar | čitalac
R genitiv | noći | stvari | čitaoca
R dativ, lokativ | noći | stvari | čitaocu
R akkusativ | noć | stvar | čitaoca
R instrumentalis | noći, noću | stvari, stvarju | čitaocem
R flertal | noći | stvari | čitaoci
L Almindelige ord i hunkøn på en konsonant
R nat | noć
R ting | stvar
R kærlighed | ljubav
R ord | reč
R hjælp | pomoć
R salt | so, soli
R efterår | jesen
R smerte | bol
R ungdom | mladost
X Hvala na pomoći. | Tak for hjælpen.
X To su moje stvari. | Det er mine ting.
M Ord på -ost | Ord, der er lavet af et tillægsord med -ost, er hunkøn og bøjes som stvar: mlad, mladost (ungdom). Det samme gælder prošlost (fortid) og budućnost (fremtid). Korte ord som most (bro) og gost (gæst) er hankøn.
M Genitiv flertal på -lac | Her kommer a’et og l’et igen: pet čitalaca, mnogo slušalaca.
P Er det et hunkønsord på en konsonant, er endelsen næsten altid -i. Er det et ord på -lac, forsvinder a’et.
1 Uden kærlighed er livet tomt. | Bez [ljubavi<ljubav] život je prazan. | Bez har genitiv: -i.
2 Jeg har brug for hjælp. (ordret «jeg beder om») | Tražim [pomoć<pomoć]. | Akkusativ er som grundformen. | Akkusativ ental ændrer sig ikke ved disse ord.
3 Suppe uden salt, tak. | Supu bez [soli<so], molim. | So bliver til soli i genitiv.
4 Hvor er mine ting? | Gde su moje [stvari<stvar]? | Flertal: -i.
5 Vi taler om fortiden. | Pričamo o [prošlosti<prošlost]. | O har lokativ: -i.
6 Jeg kender ikke de ord. | Ne znam te [reči<reč]. | Flertal: -i.
7 Lytterne stiller spørgsmål. | [Slušaoci<slušalac] postavljaju pitanja. | Flertal af slušalac: a’et falder ud, og l bliver til o.
8 Forfatteren skriver til læseren. | Pisac piše [čitaocu<čitalac]. | Dativ: -u. Čitalac bliver til čitaocu.
9 Midt om natten hørte jeg musik. (kvinde) | Usred [noći<noć] čula sam muziku. | Usred har genitiv: -i.

@ poredjenje | recenice | Større, bedre, smukkest
K «Mere» laves med endelsen -iji, -ji eller -ši, og «mest» med naj- foran: star, stariji, najstariji. «End» er od + genitiv: stariji od mene.
S De fleste: -iji: nov, noviji.
S Korte ord: -ji, og den sidste konsonant bliver blød: mlad, mlađi og jak, jači.
S Uregelmæssige: dobar bolji, loš gori, velik veći, mali manji.
S Mest: naj- foran: najbolji.
H grundform | mere | mest
R pametan | pametniji | najpametniji
R lep | lepši | najlepši
R visok | viši | najviši
R skup | skuplji | najskuplji
R loš | gori | najgori
X Moj brat je viši od mene. | Min bror er højere end mig.
X Ovo je najlepša plaža. | Det er den smukkeste strand.
M Nego | Sammenligner man ikke to navneord, men to andre led, bruges nego: Bolje ikad nego nikad. «Bedre sent end aldrig.»
M Hvor meget | Bolje er «bedre» som biord: Danas mi je bolje. «Jeg har det bedre i dag.» Više er «mere», og manje er «mindre».
P Endelsen gør tillægsordet til «mere», og naj- foran gør det til «mest». Den retter sig stadig efter kønnet.
1 Beograd er større end Niš. | Beograd je [veći<velik] od Niša. | Velik har den uregelmæssige form veći.
2 Hun er yngre end mig. | Ona je [mlađa<mlad] od mene. | Mlad: d bliver til đ. Hunkøn: -a.
3 Den her kaffe er bedre. | Ova kafa je [bolja<dobar]. | Dobar er uregelmæssigt: bolji, og hunkøn bolja.
4 Det er den bedste restaurant i byen. | To je [najbolji<dobar] restoran u gradu. | Naj- + bolji, for restoran er hankøn.
5 Bussen er billigere end taxaen. | Autobus je [jeftiniji<jeftin] od taksija. | Jeftin får -iji.
6 Min søster er ældre end mig. | Moja sestra je starija od [mene]. | Od har genitiv, og her er det den lange form. | Efter «end» er det genitiv af «jeg».
7 I dag er det koldere end i går. | Danas je [hladnije<hladan] nego juče. | Om vejret bruger man intetkøn: -ije. A’et falder ud.
8 Tal langsommere! | Govorite [sporije|polakše<sporo]! | Sporo får -ije: «langsommere».
9 Det er den længste flod. | To je [najduža<dug] reka. | Dug bliver til duži: g bliver til ž. Hunkøn og «mest»: najduža.
10 Jeg vil have en mindre taske. | Hoću [manju<mali] torbu. | Mali er uregelmæssigt: manji. Akkusativ hunkøn: -u.
11 Det er dyrere, end jeg troede. | Skuplje je [nego] što sam mislio. | Foran en hel sætning er «end» nego, ikke od. | Her kommer en hel sætning efter «end».
12 Jeg har det bedre nu. | Sada mi je [bolje<dobro]. | Biordet af dobro er bolje.

@ klitike | recenice | Flere små ord i træk: dao mi ga je
K Når flere små ord står sammen på anden plads, har de altid samme rækkefølge: li, så sam/si/smo/ću, så dativ (mi, ti, mu), så akkusativ (ga, je, ih), så se, og je (er) helt til sidst.
S Find det første led i sætningen.
S Sæt verbets lille ord: sam, si, smo, ste, su eller ću.
S Sæt «til hvem», og derefter «hvad».
S Je (er, har) kommer altid til sidst.
H plads | ord
R 1 | li
R 2 | sam, si, smo, ste, su, ću, ćeš, će
R 3 | mi, ti, mu, joj, nam, vam, im
R 4 | me, te, ga, je, nas, vas, ih
R 5 | se
R 6 | je (er, har)
X Kupila mi ih je mama. | Mor har købt dem til mig.
X Hoćeš li mi ga pokazati? | Vil du vise mig den?
M Hele led eller første ord | Moja sestra mi je rekla og Moja mi je sestra rekla er begge rigtige. Den første er mest almindelig i dag.
P Hvem eller hvad kommer først? Verbets lille ord, så «til hvem», så «hvad», og je til sidst.
1 Han gav mig den (bogen). | Dao mi [ju] je. | Bogen er hunkøn. Foran je bliver «den» til ju, så der ikke står je je. | Bogen er hunkøn, og der står allerede et je bagefter.
2 Jeg sagde det til ham. (mand) | Rekao [sam] mu. | Verbets lille ord kommer før «til ham». | Hvilket lille ord hører til «jeg» i datid?
3 Ana har givet os nøglerne. | Ana [nam] je dala ključeve. | «Til os» kommer før je. | Det er «til os».
4 Jeg skal vise dig det (billedet: fotografija). | Pokazaću ti [je]. | «Til dig» før «den». Fotografija er hunkøn. | Fotografija er hunkøn.
5 Har du købt dem til hende? (til en mand) | Da li si joj [ih] kupio? | Rækkefølgen er si, joj, ih. | «Dem» om ting i akkusativ.
6 Han har vist os den (lejligheden: stan). | Pokazao nam [ga] je. | Stan er hankøn: ga. Je kommer til sidst. | Stan er hankøn.
7 Jeg kan godt lide hende. (hun behager mig) | Sviđa [mi] se. | Dativ før se. | Det er «mig» i dativ.
8 De har ringet til mig. (mænd eller blandet) | Zvali [su] me. | Verbets lille ord kommer før «mig». | Hvilket lille ord hører til «de» i datid?
9 Han vil give dig det. | On će [ti] ga dati. | Će, så «til dig», så «det». | «Til dig» i dativ.
10 Jeg har glemt det. (kvinde, om ordet: reč) | Zaboravila sam [je]. | Reč er hunkøn: je. Sam kommer før. | Reč er hunkøn.

@ veznici-a2 | recenice | At, når, fordi: længere sætninger
K Da er «at», når man ønsker, kan eller siger noget. Što er «at» efter følelser: drago mi je što si tu. Kad er «når» og «da», og ako er «hvis».
S Siger, tror, ved: da.
S Glad for, ked af: što.
S Tid: kad, dok (mens), čim (så snart).
S Betingelse: ako.
H ord | betydning
R dok | mens
R čim | så snart
R iako | selv om
R ako | hvis
R zato što | fordi
R da bi | for at
X Ako pada kiša, ostajemo kod kuće. | Hvis det regner, bliver vi hjemme.
X Iako je skupo, kupiću ga. | Selv om den er dyr, køber jeg den.
M Kad om fremtiden | Efter kad og ako om fremtiden bruger man et afsluttet verbum i nutid: Kad dođeš, zovi me. «Ring, når du kommer.»
M Da eller što | Znam da si tu: «jeg ved, at du er her.» Drago mi je što si tu: «jeg er glad for, at du er her.» Efter drago, žao og hvala kommer što.
P Er det noget, man ved, en følelse, en tid eller en betingelse?
1 Jeg ved, at du har ret. | Znam [da] si u pravu. | «At» efter vide er da.
2 Jeg er glad for, at du er her. | Drago mi je [što|da] si ovde. | «At» efter en følelse er što. Da høres også.
3 Mens jeg lavede mad, læste han. (kvinde) | [Dok] sam kuvala, on je čitao. | To ting på samme tid: dok.
4 Hvis du har tid, så kom. | [Ako] imaš vremena, dođi. | En betingelse: ako.
5 Ring til mig, når du kommer. | Zovi me [kad|kada|čim] dođeš. | Tid: kad. Čim er «så snart».
6 Jeg gik hjem, fordi jeg var træt. (mand) | Otišao sam kući [jer|zato što] sam bio umoran. | En grund: jer eller zato što.
7 Da jeg var lille, boede vi i Niš. (kvinde) | [Kad|Kada] sam bila mala, živeli smo u Nišu. | «Da» om tid er kad på serbisk, ikke da.
8 Selv om det er sent, sover de ikke. | [Iako|Mada] je kasno, oni ne spavaju. | «Selv om» er iako. Mada betyder det samme.
9 Jeg er ked af, at du ikke kan komme. | Žao mi je [što] ne možeš da dođeš. | «At» efter en følelse er što.
10 Hun sagde, at hun kommer. | Rekla je [da] dolazi. | «At» efter sige er da.
11 Han spørger, om du har tid. | Pita [da li] imaš vremena. | «Om» i et indirekte spørgsmål er da li. | Det er de samme to ord, som begynder et spørgsmål.
12 Tak, fordi du kom! | Hvala [što] si došao! | Efter hvala er «fordi» što.

@ niko-nista | recenice | Ingen, intet, nogen, alle
K Serbisk har dobbelt nægtelse: niko ne zna er ordret «ingen ved ikke». Alle ord på ni- kræver ne eller nisam, nije ved verbet.
S Ni-: ingen af slagsen: niko, ništa, nikad, nigde.
S Ne-: nogen eller noget: neko, nešto, nekad, negde.
S Sva- eller sve: alle, alt, altid, overalt.
S Brug altid ne, nije eller nisam sammen med ni-.
H spørgsmål | nogen | ingen | alle
R ko, hvem | neko | niko | svako, svi
R šta, hvad | nešto | ništa | sve
R gde, hvor | negde | nigde | svuda
R kad, hvornår | nekad | nikad | uvek
X Nigde nema mesta. | Der er ikke plads nogen steder.
X Neko kuca na vrata. | Der er nogen, der banker på døren.
M Bøjning | Niko og neko bøjes som ko: nikoga (akkusativ, genitiv), nikome (dativ). Ništa bliver til ničega: ne bojim se ničega.
M Med præposition | Præpositionen går ind midt i ordet: ni sa kim (med ingen), ni o čemu (om intet).
P Er det «ingen», «nogen» eller «alle»? Husk, at ordene på ni- har ne ved verbet.
1 Ingen ved det. | [Niko] ne zna. | Ni- + ko: «ingen». Verbet har stadig ne.
2 Jeg hører ikke noget. | Ne čujem [ništa]. | Ni- + šta: «intet», sammen med ne.
3 Der er nogen ved døren. | [Neko] je na vratima. | Ne- + ko: «nogen».
4 Har du brug for noget? | Da li ti treba [nešto]? | Ne- + šta: «noget».
5 Alle er her. | [Svi] su ovde. | «Alle» om mennesker er svi med verbet i flertal.
6 Det hele er klar. | [Sve] je spremno. | «Alt» er sve med verbet i ental.
7 Jeg kan ikke finde mine briller nogen steder. | [Nigde] ne mogu da nađem naočare. | Ni- + gde: «ingen steder», sammen med ne.
8 Jeg har ikke set nogen. (kvinde) | Nisam videla [nikoga|nikog]. | Akkusativ af niko er nikoga.
9 De bor et sted i Novi Sad. | Žive [negde] u Novom Sadu. | Ne- + gde: «et eller andet sted».
10 Hver dag lærer jeg noget nyt. | [Svaki<svaki] dan učim nešto novo. | «Hver» retter sig efter ordet: dan er hankøn.
11 Der er mennesker overalt. | [Svuda|Svugde] su ljudi. | «Overalt» er svuda.
12 Jeg har ikke fortalt det til nogen. (mand) | Nisam rekao [nikome|nikom]. | Dativ af niko er nikome.

@ telo-i-zdravlje | reci | Krop og sundhed
K «Jeg har ondt i» er boli me + kropsdelen i grundform, og bole me, når det er flere. Hos lægen siger man også imam temperaturu, «jeg har feber».
S Ental: boli me glava. Flertal: bole me oči.
S Navnene på øjne, ører og hænder har særlige flertalsformer: oko, oči, uho (uvo), uši og ruka, ruke.
L Nødnumre i Serbien
R politi | 192
R brandvæsen | 193
R ambulance | 194
X Bole me uši. | Jeg har ondt i ørerne.
X Prehlađen sam. | Jeg er forkølet. (mand)
M Hos lægen | Recept er en recept, apoteka et apotek, og hitna pomoć er akut hjælp. Ambulancen har nummer 194.
= glava | hoved | Jeg har ondt i hovedet. | Boli me [glava]. | Hovedet er subjekt: grundform.
= oči | øjne | Hun har blå øjne. | Ona ima plave [oči]. | Ét øje er oko, flere er oči i hunkøn, derfor plave.
= uvo | øre | Mit øre gør ondt. | Boli me [uvo|uho]. | Flertal er uši. Uho bruges også.
= zub | tand | Jeg har ondt i en tand. | Boli me [zub]. | Zub er subjekt. Flertal er zubi.
= stomak | mave | Han har ondt i maven. | Boli ga [stomak]. | Personen står i akkusativ: ga.
= leđa | ryg | Min ryg gør ondt. | Bole me [leđa]. | Leđa er altid flertal, derfor bole.
= noga | ben, fod | Jeg har brækket benet. (kvinde) | Slomila sam [nogu]. | Det, man har brækket, står i akkusativ: -u.
= srce | hjerte | Hjertet slår hurtigt. | [Srce] brzo kuca. | R’et udtales som en vokal.
= kašalj | hoste | Jeg har hoste og feber. | Imam [kašalj] i temperaturu.
= grip | influenza | Halvdelen af klassen har influenza. | Pola razreda ima [grip].
= lek | medicin | Medicinen hjælper. | [Lek] pomaže.
= recept | recept | Har De en recept? | Imate li [recept]? | Recept er også en madopskrift.
= apoteka | apotek | Er der et apotek i nærheden? | Da li je u blizini neka [apoteka]?
= prehlada | forkølelse | Det er bare en forkølelse. | To je samo [prehlada].
= bolnica | hospital | De kørte ham på hospitalet. (mænd eller blandet) | Odvezli su ga u [bolnicu]. | Bevægelse derhen: akkusativ, -u.
= ruka | hånd, arm | Jeg har brækket hånden. (kvinde) | Slomila sam [ruku]. | Akkusativ: -u.
= koleno | knæ | Jeg har ondt i knæet. | Boli me [koleno].
= grlo | hals | Jeg har ondt i halsen. | Boli me [grlo].
= temperatura | feber, temperatur | Hun har høj feber. | Ima visoku [temperaturu]. | Akkusativ: -u.
= rana | sår | Såret er lille. | [Rana] je mala.
= alergija | allergi | Jeg har allergi over for nødder. | Imam [alergiju] na orahe. | Akkusativ: -u. Alergija na + akkusativ.

@ vreme-i-priroda | reci | Vejr, årstider og natur
K Vreme er både «vejr» og «tid». Om vejret siger man kakvo je vreme? og svarer uden subjekt: hladno je, sunčano je. Regn og sne «falder»: pada kiša, pada sneg.
S Om årstiden: leti (om sommeren), zimi (om vinteren), u proleće (om foråret), u jesen (om efteråret).
S Måneder: u + lokativ: u martu, u julu.
L Årstider og måneder
R forår | mart, april, maj
R sommer | jun, jul, avgust
R efterår | septembar, oktobar, novembar
R vinter | decembar, januar, februar
L Verdenshjørner
R nord | sever
R syd | jug
R øst | istok
R vest | zapad
X Zimi pada sneg. | Om vinteren sner det.
X U julu je vruće. | I juli er det varmt.
M Datoer | Datoen står i genitiv: petog maja, «den femte maj». Året: hiljadu devetsto devedesete.
= sunce | sol | Solen skinner. | [Sunce] sija.
= vetar | vind | Det blæser kraftigt. | Duva jak [vetar]. | Ordret «der blæser en stærk vind». Košava er navnet på den kolde vind i Beograd.
= oblak | sky | Der er ikke en sky på himlen. | Na nebu nema nijednog [oblaka]. | Efter nema står genitiv: -a.
= magla | tåge | Om morgenen er der tåge. | Ujutru je [magla].
= oluja | uvejr | Et uvejr er på vej. | Dolazi [oluja].
= proleće | forår | Foråret er kommet. | Došlo je [proleće]. | Proleće er intetkøn, derfor došlo.
= leto | sommer | Sommeren i Beograd er varm. | [Leto] u Beogradu je vruće.
= jesen | efterår | Jeg elsker efteråret. | Volim [jesen]. | Jesen er hunkøn på en konsonant og ændrer sig ikke i akkusativ.
= zima | vinter | Vinteren er lang. | [Zima] je duga. | Zima er hunkøn, derfor duga.
= stepen | grad (temperatur) | I dag er det tredive grader. | Danas je trideset [stepeni|stepena]. | Efter 5 og op siger man oftest stepeni.
= šuma | skov | Vi gik tur i skoven. (blandet gruppe) | Šetali smo po [šumi]. | Po + lokativ: -i.
= drvo | træ | Et stort træ står foran huset. | Veliko [drvo] stoji ispred kuće.
= jezero | sø | Søen er dyb. | [Jezero] je duboko.
= ptica | fugl | Jeg kan høre fuglene. | Čujem [ptice]. | Akkusativ flertal i hunkøn: -e.
= nebo | himmel | Himlen er blå. | [Nebo] je plavo.

@ u-restoranu | reci | Mad og restaurant
K På menuen (jelovnik) finder du predjelo (forret), glavno jelo (hovedret) og dezert. «Jeg vil gerne have» er for en mand želeo bih og for en kvinde želela bih.
S Bestil med akkusativ: Jednu čorbu, molim.
S «Med» er sa + instrumentalis, «uden» er bez + genitiv.
X Da li imate nešto bez mesa? | Har I noget uden kød?
X Sve je bilo odlično. | Alt var fremragende.
M Prijatno! | Velbekomme er prijatno!, og man siger også živeli!, når man skåler.
= jelovnik | menukort | Menukortet, tak. | [Jelovnik], molim Vas. | Meni siges også.
= predjelo | forret | Til forret tager vi ost. | Za [predjelo] uzimamo sir.
= čorba | tyk suppe | Fiskesuppen er stærk. | Riblja [čorba] je ljuta. | Čorba er tyk, supa er klar.
= povrće | grøntsager | Jeg spiser mange grøntsager. | Jedem mnogo [povrća]. | Povrće er ental. Efter mnogo står genitiv: -a.
= voće | frugt | Frugten er frisk. | [Voće] je sveže. | Voće er ental, selv om det er mange stykker.
= meso | kød | Hun spiser ikke kød. | Ona ne jede [meso].
= riba | fisk | Fisk med kartofler, tak. | [Riba] s krompirom, molim.
= pirinač | ris | Ris eller kartofler? | [Pirinač] ili krompir?
= luk | løg | Uden løg, tak. | Bez [luka], molim. | Bez + genitiv: -a.
= so | salt | Kan De række mig saltet? | Možete li da mi dodate [so]? | So er hunkøn på -o og ændrer sig ikke i akkusativ.
= kolač | kage | Kagerne er hjemmelavede. | [Kolači] su domaći. | Flertal: -i.
= sladoled | is | Børnene vil have is. | Deca hoće [sladoled].
= ukusan | lækker | Maden var lækker. | Hrana je bila veoma [ukusna]. | Hrana er hunkøn: a’et falder ud, og -a kommer på.
= ljut | stærk, krydret | Er den stærk? (om suppen) | Da li je [ljuta]? | Om suppen: hunkøn -a. Ljut betyder også «vred».
= napojnica | drikkepenge | Vi giver drikkepenge. | Ostavljamo [napojnicu|bakšiš]. | Akkusativ: -u. I daglig tale siger man bakšiš.
= viljuška | gaffel | Jeg mangler en gaffel. | Nedostaje mi [viljuška].
= račun | regning | Kan vi få regningen? | Možemo li da dobijemo [račun]?
= rezervisati | reservere | Jeg har reserveret et bord. (mand) | [Rezervisao] sam sto. | En mand: -o.
= pečen | stegt, bagt | Kyllingen er godt stegt. | Piletina je dobro [pečena]. | Piletina er hunkøn: pečena.
= piletina | kyllingekød | Jeg vil gerne have kylling med salat. | Želim [piletinu] sa salatom. | Akkusativ: -u.

@ putovanje | reci | På rejse
K At rejse er putovati, at tage af sted er krenuti, og at ankomme er stići. Man rejser u + akkusativ til byer og lande og na + akkusativ til havet, bjergene og øer.
S Hen til: u Grčku, na more, na ostrvo.
S Hjem fra: iz Grčke, sa mora.
X Krećemo u šest ujutru. | Vi tager af sted klokken seks om morgenen.
X Stigli smo kasno. | Vi kom sent frem. (blandet gruppe)
M Afgang og ankomst | Polazak er afgang og dolazak ankomst. I lufthavnen: odlazak og dolazak.
= putovanje | rejse | Rejsen var lang. | [Putovanje] je bilo dugo. | Putovanje er intetkøn, derfor bilo og dugo.
= kofer | kuffert | Pak din kuffert! | Spakuj [kofer]!
= granica | grænse | Vi ventede ved grænsen i to timer. (blandet gruppe) | Čekali smo na [granici] dva sata. | Lokativ efter na: -i.
= carina | told | Har De noget at fortolde? | Imate li nešto za [carinu]? | Za + akkusativ: -u.
= rezervacija | reservation | Jeg har en reservation. | Imam [rezervaciju]. | Akkusativ: -u.
= ostrvo | ø | Øen er lille. | [Ostrvo] je malo.
= more | hav | Om sommeren tager vi til havet. | Leti idemo na [more]. | På vej: akkusativ. Intetkøn ændrer sig ikke.
= planina | bjerg | Om vinteren er vi i bjergene. | Zimi smo na [planini]. | Der allerede: lokativ, -i.
= turista | turist | Byen er fuld af turister. | Grad je pun [turista]. | Pun har genitiv flertal.
= razglednica | postkort | Jeg sender dig et postkort. | Šaljem ti [razglednicu]. | Akkusativ: -u.
= prtljag | bagage | Hvor er min bagage? | Gde je moj [prtljag]?
= smeštaj | indkvartering | Vi har fundet et sted at bo. (blandet gruppe) | Našli smo [smeštaj].
= izlet | udflugt | I morgen tager vi på udflugt. | Sutra idemo na [izlet].
= vozna karta | togbillet | Togbilletten er billig. | [Vozna karta] je jeftina.
= zakasniti | komme for sent til | Vi kom for sent til flyet. (blandet gruppe) | [Zakasnili] smo na avion. | Det afsluttede verbum, for det er sket én gang.

@ osobine | reci | Mennesker og egenskaber
K Når du beskriver nogen, skal tillægsordet passe til personen: on je vredan, ona je vredna, oni su vredni. Kakav je? spørger til karakteren.
S Fjern a’et i midten, når der kommer en endelse på: pametan, pametna.
S Ser ud: izgleda + biord: izgleda umorno.
X Kakva je nova koleginica? | Hvordan er den nye kollega?
X Liči na svog oca. | Han ligner sin far.
M Falske venner | Simpatičan er «sød, sympatisk», men patetičan er «højtravende». Pun er «fuld», men en, der har drukket for meget, er pijan.
= pametan | klog | Hun er meget klog. | Ona je veoma [pametna]. | Hunkøn: a’et i midten falder ud.
= vredan | flittig | Min søn er flittig. | Moj sin je [vredan].
= lenj | doven | Katten er doven. | Mačka je [lenja]. | Mačka er hunkøn: -a.
= ljubazan | venlig | Folk her er venlige. | Ljudi su ovde [ljubazni]. | Flertal: -i, og a’et falder ud.
= strpljiv | tålmodig | Læreren er tålmodig. (en kvinde) | Nastavnica je [strpljiva]. | Hunkøn: -a.
= veseo | glad, munter | Børnene er glade. | Deca su [vesela]. | Deca har endelsen -a. O’et bliver til l.
= tužan | trist | Hvorfor er du trist? (til en kvinde) | Zašto si [tužna]? | Hunkøn: a’et falder ud.
= zabrinut | bekymret | Mor er bekymret. | Mama je [zabrinuta]. | Hunkøn: -a.
= pošten | ærlig | Han er en ærlig mand. | On je [pošten] čovek.
= tvrdoglav | stædig | Min far er stædig. | Moj tata je [tvrdoglav]. | Tata er en mand, derfor uden endelse. Ordret «hårdhovedet».
= stidljiv | genert | Hun er lidt genert. | Ona je malo [stidljiva]. | Hunkøn: -a.
= duhovit | vittig, sjov | Din bror er sjov. | Tvoj brat je [duhovit].
= zgodan | flot, lækker | Skuespilleren er flot. (en mand) | Glumac je [zgodan].
= mršav | tynd | Hunden er tynd. | Pas je [mršav].

@ kupovina-i-novac | reci | Penge, post og ærinder
K Penge er novac (ental) eller i daglig tale pare (flertal). «Det koster» er košta, og «Det er udsolgt» er nema više.
S Menjačnica er vekselkontor, og bankomat er en hæveautomat.
S Veksle er promeniti, sende er poslati, og hæve er podići.
X Nemam sitno. | Jeg har ikke småpenge.
X Da li je na sniženju? | Er den på tilbud?
M På posthuset | Paket er en pakke, pismo et brev og markica et frimærke. Man sender avionom (med fly).
= novac | penge | Pengene er på bordet. | [Novac] je na stolu. | Novac er ental: je.
= bankomat | hæveautomat | Hvor er der en hæveautomat? | Gde ima [bankomat]?
= menjačnica | vekselkontor | Vekselkontoret har åbent til otte. | [Menjačnica] radi do osam.
= kusur | byttepenge | De har glemt byttepengene! (høfligt) | Zaboravili ste [kusur]!
= kasa | kasse | Betal ved kassen. (høfligt) | Platite na [kasi]. | Lokativ efter na: -i.
= popust | rabat | Har studerende rabat? | Da li studenti imaju [popust]?
= sniženje | udsalg | Jeg købte den på udsalg. (mand, om jakken) | Kupio sam je na [sniženju|rasprodaji]. | Lokativ efter na: -u.
= paket | pakke | Jeg vil sende en pakke til Danmark. | Želim da pošaljem [paket] u Dansku.
= marka | frimærke | To frimærker, tak. | Dve [marke|markice], molim. | Efter dve: -e. Markica er også almindeligt.
= red | kø | Køen er lang. | [Red] je dugačak. | Red er også «orden»: u redu er «i orden».
= prodavnica | butik | Butikken lukker klokken ni. | [Prodavnica|Radnja] se zatvara u devet.
= kvalitet | kvalitet | Kvaliteten er god. | [Kvalitet] je dobar. | Kvalitet er hankøn, derfor dobar.
= cena | pris | Priserne er høje. | [Cene] su visoke. | Flertal i hunkøn: -e.
= poslati | sende | Jeg sendte brevet i går. (kvinde) | Juče sam [poslala] pismo. | En kvinde: -la. Afsluttet, for brevet er sendt.

@ datum-i-rok | reci | Datoer og aftaler
K Hvilken dato noget sker, siger man med genitiv og uden præposition: petog maja. Både dagen og måneden får endelse: -og eller -eg på rækketallet og -a på måneden.
S Dagen: peti bliver til petog, treći til trećeg.
S Måneden: maj, maja; septembar, septembra.
S «Fra … til» er od … do: od prvog do petog maja.
H dato | serbisk
R den 1. januar | prvog januara
R den 2. februar | drugog februara
R den 3. marts | trećeg marta
R den 4. april | četvrtog aprila
R den 7. juli | sedmog jula
R den 15. august | petnaestog avgusta
R den 20. oktober | dvadesetog oktobra
R den 31. december | trideset prvog decembra
X Dolazimo petog maja. | Vi kommer den femte maj.
X Koji je danas datum? | Hvilken dato er det i dag?
M I dag er det … | Her står datoen i grundform: Danas je peti maj.
P Hvornår? Genitiv: -og på dagen (efter bløde lyde -eg) og -a på måneden.
1 Jeg kommer den første juni. | Dolazim [prvog<prvi] juna. | Genitiv: prvog.
2 Hun har fødselsdag den tredje maj. | Rođendan joj je [trećeg<treći] maja. | Efter ć bliver -og til -eg.
3 Vi rejser den tiende august. | Putujemo desetog [avgusta<avgust]. | Måneden i genitiv: -a.
4 Festen er den femte september. | Žurka je petog [septembra<septembar]. | Septembar mister a’et: septembra.
5 Vi har åbent fra mandag til fredag. | Radimo od ponedeljka [do] petka. | Od … do er «fra … til». | Et ord på to bogstaver.
6 I dag er det den femte. | Danas je [peti]. | «I dag er det» har grundform. | Her er datoen i grundform.
7 Jeg er født den tolvte april. (kvinde) | Rođena sam [dvanaestog<dvanaesti] aprila. | Genitiv: -og.
8 Hvornår er det? Den syvende juli. | Kada je to? [Sedmog<sedmi] jula. | Genitiv: -og.
9 Mødet er udskudt til onsdag. | Sastanak je pomeren za [sredu<sreda]. | Za + akkusativ: -u.
`)
