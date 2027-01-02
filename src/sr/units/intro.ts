import { GRAMMAR_ITEMS } from '../data'
import { parseUnits } from '../dsl'
import { LETTERS, toCyrillic, type LetterKind } from '../script'

// Lektionerne til de første dele: bogstaver, hilsner, tal, køn, spørgeord og at være. Øvelserne står mest i ../data.ts
// med deres egne id'er; dem her er tilføjet, så hele rækker bliver øvet. Formatet er forklaret i ../dsl.ts.

const SOURCE = `
@ kendte | slova | Dem, du kender
K Serbisk skrives med to alfabeter: latinsk og kyrillisk. Begge har de samme 30 bogstaver, og man læser dem, som de skrives: ét bogstav, én lyd. Seks kyrilliske bogstaver ser ud og lyder næsten som på dansk.
S Læs bogstaverne i tabellen højt.
S Læs ordet ét bogstav ad gangen.
S Skriv det med latinske bogstaver.
X Kako? | Hvordan?
M Hvorfor lære kyrillisk? | Gadeskilte, bøger og nogle aviser er på kyrillisk, og latinsk bruges mest på nettet og i butikker. Resten af øvelserne her i appen er med latinske bogstaver, og den kyrilliske udgave står under svaret.
M Lange og korte lyde | Serbisk har kun fem vokaler: a, e, i, o og u. De lyder altid ens, uanset hvor de står i ordet.

@ snyder | slova | Dem, der snyder
K De her kyrilliske bogstaver ligner latinske, men er nogle andre. H er n, og P er r. Dem skal du øve mest.
S Sig til dig selv, hvad bogstavet er, ikke hvad det ligner.
S Find først de bogstaver, der snyder, i ordet. Læs så resten.
S Skriv ordet med latinske bogstaver.
X Vrata. | Dør.
M Et godt eksempel | På mange døre og skilte står PECTOPAH. Det ligner «pectopah», men læses «restoran».

@ nye | slova | De nye
K De her bogstaver ligner ikke noget, du kender. Til gengæld tager man ikke fejl af dem. Lj, nj og dž skrives med to tegn på latinsk, men er ét bogstav på kyrillisk.
S Lær fire eller fem ad gangen, og læs eksempelordet ved hvert.
S Skriv ét latinsk bogstav for hvert kyrillisk, men to for Љ, Њ og Џ.
S Husk tegnene: č, ć, đ, š og ž.
X Dobar dan! | Goddag!
M Skilte, du møder | УЛАЗ er ulaz (indgang), ИЗЛАЗ er izlaz (udgang), АПОТЕКА er apoteka (apotek), og ПЕКАРА er pekara (bageri).

@ lyde | slova | Lydene č, ć, š, ž …
K Nogle lyde findes ikke på dansk. Mange serbere udtaler č og ć næsten ens, men de staves altid forskelligt. Lær derfor stavemåden sammen med ordet.
S Hårde lyde, č og dž: tungespidsen peger opad.
S Bløde lyde, ć og đ: tungen ligger fladt mod ganen.
S Š er sj. Ž er den samme lyd med stemme.
S C er altid ts, aldrig k.
H bogstav | lyd | eksempel | dansk
R č | hårdt tj | čovek | menneske
R ć | blødt tj | voće | frugt
R š | sj | škola | skole
R ž | sj med stemme | život | liv
R đ | blødt dj | mlađi | yngre
R dž | hårdt dj | džem | syltetøj
R lj | l og j i ét | ljudi | mennesker
R nj | n og j i ét | njegov | hans
R c | ts | cipela | sko
X Noćas je hladno. | I nat er det koldt.
M Trykket | Trykket ligger aldrig på den sidste stavelse i almindelige serbiske ord. I ord på to stavelser er det altid på den første: voda, kafa, grad.
M Skriv ikke uden tegn | I sms’er udelader mange tegnene, men de skiller ord ad: sok er «juice», og šok er «chok».

@ pozdravi | reci | Hilsner og høflighed
K Her er de faste udtryk, du bruger hver dag. Lær dem hele, som de står. Til dem, du er dus med, siger du ti, og til andre voksne siger du Vi.
S Vælg efter, hvem du taler med: ti (du) eller Vi (De).
S De høflige former ender tit på -te: izvinite, izvolite.
S Dobar retter sig efter ordet: dobar dan, men dobro jutro og dobro veče.
H situation | til en ven | høfligt
R hej | zdravo, ćao | dobar dan
R farvel | ćao, vidimo se | do viđenja
R hvordan går det? | kako si? | kako ste?
R undskyld | izvini | izvinite
R værsgo | izvoli | izvolite
R vær så venlig | molim te | molim Vas
R og du, og De? | a ti? | a Vi?
L Hele dagen igennem
R til omkring klokken 10 | dobro jutro
R om dagen | dobar dan
R om aftenen | dobro veče
R når man går i seng eller hjem | laku noć
L Små svar
R ja | da
R nej | ne
R ja tak | da, hvala
R nej tak | ne, hvala
R selv tak | nema na čemu, molim
R i orden | u redu
R måske | možda
R det ved jeg ikke | ne znam
L Gode ønsker
R velbekomme | prijatno
R god tur | srećan put
R tillykke med fødselsdagen | srećan rođendan
R held og lykke | srećno
R tillykke | čestitam
X Ćao, kako si? | Hej, hvordan har du det?
X Dobro sam, a Vi? | Jeg har det godt, og De?
M Ti eller Vi? | Ti er «du», til venner, børn og jævnaldrende. Vi er «De», til voksne, du ikke kender. Serbere bruger Vi meget mere, end danskere bruger De.
M Molim betyder meget | Molim er «vær så venlig», «selv tak» og «hvadbehager?». Tonen viser, hvad der menes.
1 Kaffe, tak. (når man bestiller) | Kafu, [molim]. | «Tak», når man beder om noget, er molim. Hvala siger man først, når man har fået det. | Ikke hvala, for du har ikke fået noget endnu.
2 Velbekomme! | [Prijatno]! | Prijatno er ordret «behageligt». Det siges før maden og tit også, når man går fra en butik. | Ordet begynder med pri-.
3 God tur! | Srećan [put]! | Put er «vej, rejse». | Ordet betyder «vej».
4 Jeg har det godt. Og du? | Dobro sam. A [ti]? | A er «og, men», når man vender spørgsmålet om. | Ordet for «du».
5 Jeg har det godt. Og De? | Dobro sam. A [Vi|vi]? | Det høflige «De» er Vi. | Ordet for det høflige «De».
6 Det er i orden. | U [redu]. | U redu er ordret «i række». Det bruges som «okay». | To ord: u og et ord på fire bogstaver, der begynder med r.
7 Undskyld, Marko! | [Izvini|Oprosti|Izvini me], Marko! | Marko er du dus med, derfor izvini uden -te. | Den høflige form ender på -te. Her skal -te væk.
8 Det ved jeg ikke. | Ne [znam]. | Znam er «jeg ved». Endelsen -m er «jeg». | Verbet er znati, «at vide», og «jeg» ender på -m.
9 Måske. | [Možda]. | Možda er «måske». | Ordet begynder med mo- og har et ž.
10 Ja tak. | [Da], hvala. | Da er «ja». | Et ord på to bogstaver.

@ brojevi | reci | Tal fra 0 til 20
K Lær 0 til 10 udenad. Resten bygger på dem: 11 til 19 er tallet + -naest, og 20 er dva + deset.
S Tæl højt fra 0 til 10, til du kan det uden at kigge.
S 11 til 19: sæt -naest efter tallet. Nogle bliver lidt kortere: četrnaest, šesnaest.
S 1 og 2 retter sig efter kønnet: jedan, jedna, jedno og dva, dve.
H tal | serbisk
R 0 | nula
R 1 | jedan
R 2 | dva
R 3 | tri
R 4 | četiri
R 5 | pet
R 6 | šest
R 7 | sedam
R 8 | osam
R 9 | devet
R 10 | deset
R 11 | jedanaest
R 12 | dvanaest
R 13 | trinaest
R 14 | četrnaest
R 15 | petnaest
R 16 | šesnaest
R 17 | sedamnaest
R 18 | osamnaest
R 19 | devetnaest
R 20 | dvadeset
L En og to i de tre køn
R hankøn | jedan čaj, dva čaja
R hunkøn | jedna kafa, dve kafe
R intetkøn | jedno pivo, dva piva
X Moj broj je nula šest dva. | Mit nummer er nul seks to.
M Hvad sker der med navneordet? | Efter 2, 3 og 4 får navneordet en særlig form, og fra 5 og op en anden: jedan sat, dva sata, pet sati. Det får sin egen lektion.
M Videre | De store tal, 21 til en million, står i lektionen «Større tal».
1 0 | 0 = [nula] | Nula er «nul». Det ligner det danske ord. | Det ligner det danske ord, men ender på -a.
2 Jeg har to søstre. | Imam [dve] sestre. | Sestra er hunkøn: dve. | To har én form til hunkøn og en anden til hankøn og intetkøn.
3 To te, tak. | [Dva] čaja, molim. | Čaj er hankøn: dva. | To har én form til hunkøn og en anden til hankøn og intetkøn.
4 En kaffe, tak. | [Jednu] kafu, molim. | Kafa er hunkøn. Når man beder om den, bliver -a til -u i begge ord: jednu kafu. | Begge ord får endelsen -u.
5 Tre, fire, … | Tri, četiri, [pet] … | Efter 4 kommer pet. | Tæl videre.
6 Syv, otte, … | Sedam, osam, [devet] … | Efter 8 kommer devet. | Tæl videre.
7 Ni, otte, … (baglæns) | Devet, osam, [sedam] … | Før osam kommer sedam. | Tæl baglæns.
8 Seks, fem, … (baglæns) | Šest, pet, [četiri] … | Før pet kommer četiri. | Tæl baglæns. Husk tegnet på det første bogstav.
9 To og tre er fem. | Dva i [tri] je pet. | 2 + 3 = 5. | 2 + ? = 5.
10 Ti og ti er tyve. | Deset i deset je [dvadeset]. | To tiere: dva + deset. | To tiere.

@ rod | reci | Hankøn, hunkøn og intetkøn
K Navneord har tre køn på serbisk, og ordene omkring dem retter sig efter kønnet. Du kan næsten altid se kønnet på det sidste bogstav.
S Se på navneordets sidste bogstav.
S En konsonant er hankøn, -a er hunkøn, og -o eller -e er intetkøn.
S Giv «en», «min» og tillægsordet samme køn.
H | hankøn | hunkøn | intetkøn
R en, et | jedan | jedna | jedno
R min, mit | moj | moja | moje
R din, dit | tvoj | tvoja | tvoje
R god | dobar | dobra | dobro
R ny | nov, novi | nova | novo
R stor | velik, veliki | velika | veliko
R lille | mali | mala | malo
R smuk | lep, lepi | lepa | lepo
X moja nova kuća | mit nye hus
X naše malo selo | vores lille landsby
M Undtagelser | Noć (nat) og reč (ord) ender på en konsonant, men er hunkøn. Tata (far) og kolega (kollega) ender på -a, men er hankøn, når det er en mand.
M To former i hankøn | Foran navneordet siger man tit den lange form, veliki grad, og efter «er» den korte, grad je velik.

@ pitanja | reci | Spørgeord
K Kan man svare ja eller nej, begynder spørgsmålet med da li. Ellers begynder det med et spørgeord.
S Ja eller nej? Begynd med da li: Da li je daleko?
S Ellers vælg spørgeordet: person, ting, sted, tid, måde, mængde eller grund.
S Verbet kommer lige efter spørgeordet.
H spørgsmål om | serbisk | dansk
R ting | šta | hvad
R person | ko | hvem
R sted | gde | hvor
R retning | kuda | hvorhen
R oprindelse | odakle | hvorfra
R tid | kada | hvornår
R måde | kako | hvordan
R mængde | koliko | hvor meget, hvor mange
R grund | zašto | hvorfor
R valg | koji, koja, koje | hvilken, hvilket
R slags | kakav, kakva, kakvo | hvad for en slags
R ejer | čiji, čija, čije | hvis
X Gde je banka? | Hvor er banken?
X Zašto učiš srpski? | Hvorfor lærer du serbisk?
M Gde eller kuda? | Gde er «hvor», når noget er et sted. Kuda er «hvorhen», når nogen er på vej. I daglig tale siger mange gde om begge dele: Gde ideš?
M Tre køn | Koji, kakav og čiji retter sig efter navneordet, ligesom moj: čija knjiga, čije dete.
1 Hvorhen går du? | [Kuda|Gde] ideš? | Kuda er «hvorhen». I daglig tale siger mange også gde. | Ordet spørger om retning.
2 Hvis bog er det? | [Čija] je to knjiga? | Čiji er «hvis». Knjiga er hunkøn: čija. | Spørg om ejeren. Knjiga er hunkøn, så ordet ender på -a.
3 Hvilken bus kører til centrum? | [Koji] autobus ide u centar? | Koji er «hvilken». Autobus er hankøn: koji. | Spørg om et valg. Autobus er hankøn.
4 Hvad er klokken? (ordret «hvor mange timer er det») | [Koliko] je sati? | Man spørger «hvor mange»: koliko. | Der spørges om en mængde.
5 Hvordan er vejret? (ordret «hvad for en slags vejr er det») | [Kakvo] je vreme? | Vreme er intetkøn: kakvo. | Spørg om slagsen. Vreme er intetkøn, så ordet ender på -o.
6 Hvem er hun? | [Ko] je ona? | Ko er «hvem». | Spørg om en person.
7 Hvad laver du? | [Šta] radiš? | Šta er «hvad». | Spørg om en ting. Ordet begynder med š.

@ sam | biti | Jeg er, du er …
K «At være» hedder biti. Det har en form til hver person, og det er det verbum, du får mest brug for.
S Find personen: jeg, du, han/hun/det, vi, I/De eller de.
S Brug den korte form: Ja sam iz Danske.
S Den korte form kan ikke stå først. Udelader du «jeg», så skal et andet ord først: Dobro sam.
H person | er | eksempel
R ja, jeg | sam | Ja sam kod kuće.
R ti, du | si | Ti si mlad.
R on, ona, ono | je | Ona je ovde.
R mi, vi | smo | Mi smo iz Danske.
R vi, I; Vi, De | ste | Vi ste dobri.
R oni, one, ona; de | su | Oni su studenti.
X Ja sam Ida. | Jeg er Ida.
X Oni su iz Srbije. | De er fra Serbien.
M De med stort | Vi (De) tager altid formen for flere, også når man taler til én: Vi ste veoma ljubazni.
M Tre ord for «de» | Oni er mænd eller en blandet gruppe, one er kun kvinder, og ona er ting i intetkøn.
1 Du er fra Danmark. | Ti [si] iz Danske. | Ti er «du»: si. | Se på det første ord.
2 I er her. | Vi [ste] ovde. | Vi er «I»: ste. | Vi er ikke «vi» på dansk, men «I».
3 Vi er fra Danmark. | Mi [smo] iz Danske. | Mi er «vi»: smo. | Mi er «vi» på dansk.

@ nisam | biti | Jeg er ikke …
K «Er ikke» er ét ord på serbisk: ni- + den korte form. Ja nisam, ti nisi, on nije.
S Find personen.
S Sæt ni- foran den korte form. Kun je ændrer sig: nije.
S De nægtende former kan godt stå først: Nisam gladan.
H person | er | er ikke
R ja | sam | nisam
R ti | si | nisi
R on, ona, ono | je | nije
R mi | smo | nismo
R vi, Vi | ste | niste
R oni, one, ona | su | nisu
X Nisam student. | Jeg er ikke studerende.
X Oni nisu iz Danske. | De er ikke fra Danmark.
M Ne og ni | Ved andre verber er «ikke» et ord for sig: ne razumem. Kun ved biti, imati (nemam) og hteti (neću) smelter det sammen.

@ pitanja | biti | Spørgsmål og korte svar
K Sæt da li foran, når man kan svare ja eller nej: Da li si gladan? Svarer du kort med «ja, det er jeg», bruger du den lange form: Da, jesam.
S Spørgsmål: da li + kort form: Da li ste spremni?
S Kort ja: den lange form: Da, jesam.
S Kort nej: den nægtende form: Ne, nisam.
H person | spørgsmål | ja | nej
R ja | da li sam | jesam | nisam
R ti | da li si | jesi | nisi
R on, ona, ono | da li je | jeste | nije
R mi | da li smo | jesmo | nismo
R vi, Vi | da li ste | jeste | niste
R oni, one, ona | da li su | jesu | nisu
X Da li je on student? | Er han studerende?
X Da li smo na putu? | Er vi på vej?
M Andre måder at spørge på | Jesi li gladan? betyder det samme som Da li si gladan? Det er den lange form + li.
101 Ja, det er vi. | – Da li ste iz Danske? – Da, [jesmo]. | I et kort svar bruges den lange form. Der svares med «vi»: jesmo. | Den lange form til «vi».
102 Ja, det er de. | – Da li su oni kod kuće? – Da, [jesu]. | Den lange form til «de»: jesu. | Den lange form til «de».
103 Ja, det er du. | – Da li sam lepa? – Da, [jesi]. | Der svares med «du»: jesi. | Den lange form til «du».
104 Ja, det er I. | – Da li smo dobri? – Da, [jeste]. | Der svares med «I»: jeste. Den er ens til «han» og «I». | Den lange form til «I».
105 Nej, det er vi ikke. | – Da li ste turisti? – Ne, [nismo]. | Den nægtende form til «vi»: nismo. | Der svares med «vi».
106 Nej, det er de ikke. | – Da li su oni iz Srbije? – Ne, [nisu]. | Den nægtende form til «de»: nisu. | Der svares med «de».
107 Er de studerende? | Da li [su] oni studenti? | Oni er «de»: su. | Personen er «de».
108 Er vi hjemme? | Da li [smo] kod kuće? | «Vi»: smo. | Personen er «vi».
`

const KINDS: Record<string, LetterKind> = { kendte: 'same', snyder: 'trap', nye: 'new' }

export const UNITS_INTRO = parseUnits('A0', SOURCE).map((u) => ({
  ...u,
  table: KINDS[u.id]
    ? { head: ['kyrillisk', 'latinsk', 'lyd', 'eksempel'], rows: LETTERS.filter((l) => l.kind === KINDS[u.id]).map((l) => [`${l.cyr} ${l.cyr.toLowerCase()}`, l.lat, l.sound, `${toCyrillic(l.word[0])}, ${l.word[0]}: ${l.word[1]}`]) }
    : u.table,
  items: [...GRAMMAR_ITEMS.filter((i) => i.area === u.area && i.sub === u.id), ...u.items],
}))
