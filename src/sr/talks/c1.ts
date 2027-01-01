import { parseTalks } from '../dsl'

// Samtalerne på C1, emne for emne. Formatet er forklaret i dsl.ts. Id'er og replikkernes rækkefølge må ikke ændres.
// Svarene er skrevet, så de passer uanset køn: «vi», nutid, fremtid, upersonlige sætninger eller datid uden «jeg».

export const TOPICS_C1 = ['Debat og argumenter', 'Breve, kontorer og formel tale', 'Arbejde og ansvar', 'Sprog, litteratur og kunst', 'Historie og erindring', 'Humor og ironi', 'De svære samtaler', 'Byen og livet']

export const TALKS_C1 = [
  ...parseTalks('C1', 'Debat og argumenter', `
# c1-turizam | Čiji je grad? | Hvis by er det? | Novinarka | knez | En journalist spørger dig om turismen i Beograd. I siger Vi.
T Smatrate li da turizam gradu više donosi ili odnosi? | Mener De, at turismen giver byen mere, end den tager?
C Sig, at det afhænger af, hvem man spørger.
R To [zavisi] od toga koga pitate. | Det afhænger af, hvem De spørger.
A Zavisi koga pitate. ; Zavisi od toga koga pitate. ; To prvenstveno zavisi od toga koga pitate.
B «Afhænge af» er zavisiti od. Skal der en hel sætning efter, så sæt toga imellem. Den, man spørger, står i akkusativ.
E Zavisiti od + genitiv: od toga.
T Recimo da pitam stanare u centru. | Lad os sige, at jeg spørger beboerne i centrum.
C Sig, at de sandsynligvis ville klage over huslejen og støjen.
R Oni bi se verovatno [žalili] na kirije i buku. | De ville sandsynligvis klage over huslejer og støj.
A Verovatno bi se žalili na kirije i buku. ; Oni bi se sigurno žalili na kiriju i buku. ; Verovatno bi se žalili na visoke kirije i na buku.
B «Ville klage»: bi + datidsformen. Det, man klager over, får na + akkusativ.
E Kondicional: bi se žalili. Žaliti se na + akkusativ.
T A ugostitelji bi rekli suprotno. Kome da verujemo? | Og restauratørerne ville sige det modsatte. Hvem skal vi tro på?
C Sig, at begge har ret, hver på sin måde.
R I jedni i drugi su u pravu, svako na svoj [način]. | Både de ene og de andre har ret, hver på sin måde.
A Svi su u pravu, svako na svoj način. ; I jedni i drugi imaju pravo, svako na svoj način. ; Obe strane su u pravu, svaka na svoj način.
B «Både … og» er i … i. «Have ret» er biti u pravu. «På sin måde»: na + akkusativ.
E Na + akkusativ: svoj način ændrer sig ikke, fordi det er hankøn om en ting.
T Lepo rečeno, ali šta biste vi konkretno uradili? | Smukt sagt, men hvad ville De helt konkret gøre?
C Sig, at man burde begrænse antallet af lejligheder til udlejning per dag.
R Trebalo bi [ograničiti] broj stanova koji se izdaju na dan. | Man burde begrænse antallet af lejligheder, der udlejes per dag.
A Trebalo bi ograničiti broj stanova na dan. ; Valjalo bi ograničiti broj stanova koji se izdaju na dan. ; Ograničiti broj stanova koji se izdaju na dan.
B «Man burde» er trebalo bi + grundform. «Som udlejes» er koji se izdaju.
E Trebalo bi + grundform er et råd uden person.
Z Hvala. To ide u naslov! | Tak. Det kommer i overskriften!
! Stan na dan er den faste betegnelse for en lejlighed, man lejer for en nat eller to.

# c1-kafana-debata | Može li se bez automobila? | Kan man undvære bilen? | Nikola | autoput | Nikola elsker sin bil. Du mener noget andet.
T Čovek bez auta je pola čoveka. To je činjenica. | Et menneske uden bil er et halvt menneske. Det er en kendsgerning.
C Sig, at det er en mening og ikke en kendsgerning.
R To je mišljenje, a ne [činjenica]. | Det er en mening og ikke en kendsgerning.
A To nije činjenica, nego mišljenje. ; To je tvoje mišljenje, a ne činjenica. ; Izvini, ali to je mišljenje, a ne činjenica.
B «… og ikke …» er a ne. Omvendt: nije …, nego …
E A ne stiller to ting op mod hinanden.
T Dobro, a kako ćeš na more? Peške? | Okay, og hvordan kommer du til havet? Til fods?
C Indrøm, at det til en vis grad er rigtigt, men at man ikke tager til havet hver dag.
R [Donekle] si u pravu, ali na more se ne ide svaki dan. | Du har til en vis grad ret, men man tager ikke til havet hver dag.
A Donekle se slažem, ali na more se ne ide svaki dan. ; U pravu si donekle, ali na more ne idemo svaki dan. ; To je donekle tačno, ali na more se ne ide svaki dan.
B At indrømme først: donekle. «Man tager» er se ide.
E Donekle er «til en vis grad».
T Ne ide se, ali auto je sloboda! Sedneš i odeš. | Det gør man ikke, men bilen er frihed! Man sætter sig ind og kører.
C Spørg, hvor megen frihed der er i at lede efter parkering i en time.
R Koliko slobode ima u tome da sat vremena tražiš [parking]? | Hvor megen frihed er der i at lede efter parkering i en time?
A A koliko slobode ima u tome da sat vremena tražiš parking? ; Kakva je to sloboda kad sat vremena tražiš parking? ; Koliko slobode ima kad sat vremena tražiš parking?
B «I at …» er u tome da. Koliko har genitiv. Nutid i du-form gælder folk i almindelighed.
E Parking er hankøn, og akkusativ er som grundformen.
T E, to je bolna tačka! Nego, hoćeš da te odvezem kući? | Åh, det er et ømt punkt! Nå, skal jeg køre dig hjem?
C Sig, at du egentlig gerne vil, men kun fordi det regner.
R Hoću, ali samo zato [što] pada kiša! | Ja tak, men kun fordi det regner!
A Može, ali samo zato što pada kiša. ; Rado, ali samo zato što pada kiša! ; Pa hajde, ali samo zato što pada kiša.
B «Kun fordi» er samo zato što.
E Zato što er «fordi».
Z Naravno. Principi su principi, a kiša je kiša. | Selvfølgelig. Principper er principper, og regn er regn.
! A koliko … først i en replik betyder «og hvor meget …?» og giver modspil.

# c1-vestacka-inteligencija | Ko je napisao seminarski? | Hvem skrev opgaven? | Profesorka | studentski | En underviser vil høre din mening om kunstig intelligens i undervisningen. I siger Vi.
T Polovina radova koje sam ove godine dobila zvuči isto. Šta da radim? | Halvdelen af de opgaver, jeg har fået i år, lyder ens. Hvad skal jeg gøre?
C Spørg, om hun har overvejet mundtlige eksamener.
R Jeste li [razmišljali] o usmenim ispitima? | Har De overvejet mundtlige eksamener?
A Da li ste razmišljali o usmenim ispitima? ; A usmeni ispiti? ; Jeste li razmišljali o tome da uvedete usmene ispite?
B Høfligt «har De»: jeste li + -li. «Overveje» er razmišljati o + lokativ flertal.
E Razmišljati o + lokativ: o usmenim ispitima.
T Jesam, ali imam dvesta studenata. To je prosto neizvodljivo. | Det har jeg, men jeg har to hundrede studerende. Det er simpelthen ugennemførligt.
C Foreslå, at de skriver en del af opgaven på stedet.
R Mogli bi bar deo rada da pišu na [licu] mesta. | De kunne i det mindste skrive en del af opgaven på stedet.
A Mogli bi deo rada da pišu na licu mesta. ; Neka deo rada pišu na licu mesta. ; Možda bi mogli deo rada da pišu na licu mesta.
B «De kunne» er mogli bi da. «På stedet» er en fast vending: na licu mesta.
E Na licu mesta, ordret «på stedets ansigt».
T To nije loša ideja. A da li ja uopšte treba da im branim te alate? | Det er ikke nogen dårlig idé. Og bør jeg overhovedet forbyde dem de værktøjer?
C Sig, at det er vigtigere, at de lærer at stille spørgsmål ved svaret.
R Važnije je da nauče da [sumnjaju] u odgovor. | Det er vigtigere, at de lærer at tvivle på svaret.
A Mislim da je važnije da nauče da sumnjaju u odgovor. ; Važnije je da nauče da provere odgovor. ; Bitnije je da nauče da sumnjaju u odgovor.
B Højere grad i intetkøn: važnije je da. «Tvivle på» er sumnjati u + akkusativ.
E Sumnjati u + akkusativ: u odgovor.
T Znači, da predajem sumnju umesto odgovora. | Altså skal jeg undervise i tvivl i stedet for i svar.
C Sig, at det måske er den bedste ting, et universitet kan tilbyde.
R Možda je to najbolje što [fakultet] može da ponudi. | Måske er det det bedste, et fakultet kan tilbyde.
A To je možda najbolje što fakultet može da ponudi. ; Možda je to i najbolje što univerzitet može da ponudi. ; To je možda najvažnije što fakultet može da ponudi.
B «Det bedste, som» er najbolje što, i intetkøn.
E Fakultet er subjekt i den sidste del.
Z Zapisaću to. Na papiru, naravno, olovkom. | Det skriver jeg ned. På papir, naturligvis, med blyant.
! Alat betyder både «værktøj» til en vandhane og et digitalt værktøj.

# c1-istorija-ulice | Novo ime ulice | Gadens nye navn | Komšinica | trafika | Jeres gade skal have nyt navn igen. Naboen er vred. I siger Vi.
T Ja sam se rodila u ovoj ulici, a ona je od tada tri puta promenila ime! | Jeg er født i denne gade, og den har siden skiftet navn tre gange!
C Spørg, hvilket navn hun selv bruger.
R A koje ime vi [koristite]? | Og hvilket navn bruger De?
A Koje ime vi koristite? ; A kako je vi zovete? ; A koje ime vi najčešće koristite?
B A binder spørgsmålet til det, hun sagde. Ime er intetkøn: koje ime.
E Koristiti har akkusativ. Høflig form: koristite.
T Ono prvo, naravno. Taksisti me gledaju kao da sam pala s Marsa. | Det første, naturligvis. Taxachaufførerne kigger på mig, som om jeg var faldet ned fra Mars.
C Sig, at et navn lever, så længe nogen bruger det.
R Ime živi [dokle] god ga neko koristi. | Et navn lever, så længe nogen bruger det.
A Ime živi dok god ga neko koristi. ; Ime živi dok ga neko koristi. ; Dokle god ga neko koristi, ime živi.
B «Så længe» er dok god eller dokle god + nutid. Det lille ord ga kommer lige efter.
E Dok god og dokle god betyder det samme: «så længe».
T Lepo rečeno. A novine pišu da je promena nužna zbog pravde. | Smukt sagt. Men aviserne skriver, at ændringen er nødvendig for retfærdighedens skyld.
C Sig, at du forstår grundene, men at nogen burde have spurgt beboerne.
R Razumem razloge, ali trebalo je [pitati] stanare. | Jeg forstår grundene, men man burde have spurgt beboerne.
A Razumem razloge, ali neko je trebalo da pita stanare. ; Razloge razumem, ali trebalo je da pitaju stanare. ; Shvatam razloge, ali trebalo je pitati stanare.
B «Burde have» er trebalo je + grundform. Dem, man spørger, står i akkusativ flertal.
E Pitati har akkusativ: stanare.
T Pa dođite u utorak na sastanak i recite to! | Så kom til mødet på tirsdag og sig det!
C Sig, at du kommer, såfremt mødet ikke er midt på dagen.
R Doći ću, [ukoliko] sastanak ne bude usred dana. | Jeg kommer, såfremt mødet ikke er midt på dagen.
A Doći ću ako sastanak ne bude usred dana. ; Dolazim, ukoliko sastanak nije usred dana. ; Hoću, ako sastanak nije usred dana.
B «Såfremt» er ukoliko, og om fremtiden står ne bude. Usred har genitiv.
E Ukoliko er det formelle ako.
Z U šest je. U ulici … ma znate već kojoj. | Klokken seks. I gaden … ja, De ved jo hvilken.
! Kao da sam pala s Marsa («som om jeg var faldet ned fra Mars») siges af en kvinde; en mand siger pao.
`),
  ...parseTalks('C1', 'Breve, kontorer og formel tale', `
# c1-salter | Fali jedan papir | Der mangler et papir | Službenik | zgrada | Du søger om opholdstilladelse og står ved skranken. I siger Vi.
T Izvolite. Predajete zahtev za boravak? | Værsgo. Indgiver De en ansøgning om ophold?
C Bekræft, og sig, at al dokumentationen er vedlagt.
R Da. Sva dokumentacija je u [prilogu]. | Ja. Al dokumentationen er vedlagt.
A Tako je. Sva dokumentacija je u prilogu. ; Da, sva dokumenta su u prilogu. ; Da. U prilogu je sva dokumentacija.
B Dokumentacija er hunkøn ental: sva. «Vedlagt» er u prilogu, lokativ.
E U prilogu er «i bilaget, vedlagt».
T Hm. Nedostaje overena kopija ugovora o zakupu. | Hm. Der mangler en bekræftet kopi af lejekontrakten.
C Spørg, hvor man kan få kopien bekræftet.
R Gde mogu da [overim] kopiju? | Hvor kan jeg få kopien bekræftet?
A A gde mogu da overim kopiju? ; Gde se overava kopija? ; Gde može da se overi kopija?
B «Få bekræftet» er på serbisk bare overiti: man siger selv, at man gør det.
E Overiti: overim. Kopija i akkusativ: -u.
T Kod javnog beležnika, preko puta. Ali radi do tri. | Hos notaren, overfor. Men der er åbent til klokken tre.
C Spørg, om du skal stå i kø igen bagefter.
R Moram li posle ponovo da [čekam] red? | Skal jeg stå i kø igen bagefter?
A Da li posle moram ponovo da čekam red? ; Da li moram ponovo da čekam u redu? ; Hoću li morati ponovo da čekam red?
B «Stå i kø» er čekati red, ordret «vente på tur».
E Moram da + nutid: čekam.
T Ne morate. Dođite pravo na moj šalter. | Det behøver De ikke. Kom direkte til min skranke.
C Tak ham for forståelsen, og spørg, hvor lang fristen for svar er.
R Hvala na [razumevanju]. Koliki je rok za odgovor? | Tak for forståelsen. Hvor lang er fristen for svar?
A Hvala vam na razumevanju. A koliki je rok za odgovor? ; Hvala na razumevanju. Koji je rok za odgovor? ; Hvala vam. U kom roku stiže odgovor?
B Hvala na + lokativ. Koliki spørger til størrelsen, her fristens længde.
E Hvala na + lokativ: na razumevanju.
Z Trideset dana. Ponekad i kraće, ali to nisam rekao. | Tredive dage. Nogle gange kortere, men det har jeg ikke sagt.
! Šalter er skranken eller lugen på et kontor, ikke en knap til lyset.

# c1-zalba | Pišemo žalbu | Vi skriver en klage | Jovana | biblioteka | Jovana hjælper dig med at skrive en klage til kommunen.
T Dobro, kako počinjemo? Nikako sa «Ćao»! | Okay, hvordan begynder vi? I hvert fald ikke med «Ćao»!
C Foreslå «Poštovani», og at I skriver i forbindelse med afgørelsen.
R «Poštovani, pišemo vam u [vezi] sa rešenjem.» | «Kære alle, vi skriver til Dem i forbindelse med afgørelsen.»
A Poštovani, pišem vam u vezi sa rešenjem. ; Poštovani, obraćamo vam se u vezi sa rešenjem. ; «Poštovani, obraćam vam se povodom rešenja.»
B «I forbindelse med» er u vezi sa + instrumentalis. I et brev kan vam også skrives med stort V.
E U vezi sa + instrumentalis: sa rešenjem.
T Odlično. Sad im lepo objasni šta te muči, ali bez psovki. | Glimrende. Forklar dem nu pænt, hvad der plager dig, men uden bandeord.
C Skriv, at afgørelsen er i modstrid med jeres aftale.
R «Rešenje je u [suprotnosti] sa našim dogovorom.» | «Afgørelsen er i modstrid med vores aftale.»
A Rešenje je u suprotnosti sa našim dogovorom. ; Rešenje nije u skladu sa našim dogovorom. ; Smatramo da je rešenje u suprotnosti sa našim dogovorom.
B «I modstrid med» er u suprotnosti sa + instrumentalis. Det modsatte er u skladu sa.
E U suprotnosti: lokativ -i, fordi suprotnost er hunkøn uden -a.
T Uh, to zvuči opasno. A šta tražimo? | Uh, det lyder farligt. Og hvad kræver vi?
C Skriv, at I beder dem om at svare inden for lovens frist.
R «Molimo vas da odgovorite u zakonskom [roku].» | «Vi beder Dem svare inden for den lovmæssige frist.»
A Molimo vas da odgovorite u zakonskom roku. ; Molim vas da odgovorite u zakonskom roku. ; Očekujemo odgovor u zakonskom roku.
B «Vi beder Dem» er molimo vas da + nutid. Fristen står i lokativ.
E U + lokativ: u roku.
T Savršeno. Još samo kraj, i možemo na kafu. | Perfekt. Nu bare slutningen, så kan vi gå til kaffen.
C Slut af med venlig hilsen og «på forhånd tak».
R «Unapred [zahvaljujemo]. S poštovanjem.» | «På forhånd tak. Med venlig hilsen.»
A Unapred hvala. S poštovanjem. ; Unapred se zahvaljujemo. S poštovanjem. ; Unapred zahvaljujem. S poštovanjem.
B «På forhånd» er unapred. Zahvaljivati bliver til zahvaljujemo.
E -ivati bliver til -ujemo: zahvaljujemo.
Z Ako ovo ne upali, sledeće pišem ja. Sa psovkama. | Hvis det her ikke virker, skriver jeg det næste. Med bandeord.
! Upaliti er «tænde», men også «virke»: Nije upalilo, «det virkede ikke».

# c1-otvaranje | Nekoliko reči | Et par ord | Direktorka galerije | muzej | Du skal sige et par ord ved åbningen af en udstilling. I siger Vi.
T Spremni? Gosti su tu. Samo kratko i od srca. | Klar? Gæsterne er her. Bare kort og fra hjertet.
C Byd gæsterne velkommen: «Kære gæster, velkommen.»
R Dragi gosti, [dobro] došli. | Kære gæster, velkommen.
A Dragi gosti, dobro došli! ; Poštovani gosti, dobro došli. ; Dame i gospodo, dobro došli.
B Vokativ flertal er som nominativ: dragi gosti.
E Dobro došli, ordret «godt kommet», i flertal -li.
T Lepo. Sad recite zašto smo se okupili. | Fint. Sig nu, hvorfor vi er samlet.
C Sig, at det er en stor ære for dig at åbne udstillingen.
R Velika mi je [čast] da otvorim ovu izložbu. | Det er en stor ære for mig at åbne denne udstilling.
A Velika mi je čast što otvaram ovu izložbu. ; Čast mi je da otvorim ovu izložbu. ; Za mene je velika čast da otvorim ovu izložbu.
B Čast er hunkøn uden -a: velika čast. Mi er «for mig», og det står på anden plads.
E Čast er hunkøn: velika čast.
T A o umetnici? Ona je vrlo skromna, sakrila se iza stuba. | Og om kunstneren? Hun er meget beskeden, hun har gemt sig bag søjlen.
C Sig, at hendes billeder taler tydeligere end dine ord.
R Njene slike govore [jasnije] od mojih reči. | Hendes billeder taler tydeligere end mine ord.
A Njene slike govore više od mojih reči. ; Njene slike govore jasnije nego moje reči. ; Njene slike govore glasnije od mojih reči.
B Højere grad af biordet: jasnije. «End» er od + genitiv eller nego + samme kasus.
E Od + genitiv flertal: od mojih reči.
T Divno! I sad kraj, pa vino. | Vidunderligt! Og nu slutningen, og så vin.
C Erklær udstillingen for åbnet.
R Proglašavam izložbu [otvorenom]! | Jeg erklærer udstillingen for åbnet!
A Izložba je otvorena! ; Ovim proglašavam izložbu otvorenom. ; Proglašavam ovu izložbu otvorenom!
B «Erklære noget for åbnet»: det, man erklærer, står i akkusativ, og det, det bliver, i instrumentalis.
E Proglasiti nešto nečim: otvorenom, instrumentalis i hunkøn.
Z Bravo! Kraće od ministra, a bolje. | Bravo! Kortere end ministeren og bedre.
! Od srca er «fra hjertet» og bruges også i breve: Hvala od srca.

# c1-telefon-firma | Spajam vas | Jeg stiller Dem om | Sekretarica | centar | Du ringer til et firma for at tale med direktøren. I siger Vi.
T «Dunav promet», dobar dan. | «Dunav promet», goddag.
C Hils, og spørg, om du kan få direktøren at tale med.
R Dobar dan. Da li bih [mogla|mogao] da dobijem direktora? | Goddag. Kunne jeg få direktøren at tale med?
A Dobar dan. Mogu li da dobijem direktora? ; Dobar dan, mogu li da razgovaram sa direktorom? ; Dobar dan, direktora, molim vas.
B «Få nogen i røret» er dobiti + akkusativ. Kondicional er høfligst: en mand siger mogao, en kvinde mogla.
E Kondicional viser køn: mogao (mand), mogla (kvinde). Mogu li går altid an.
T Direktor je trenutno na sastanku. O čemu je reč? | Direktøren er til møde i øjeblikket. Hvad drejer det sig om?
C Sig, at det drejer sig om et tilbud, I har modtaget.
R Reč je o [ponudi] koju smo dobili. | Det drejer sig om et tilbud, vi har modtaget.
A Radi se o ponudi koju smo dobili. ; O ponudi koju smo dobili. ; Reč je o vašoj ponudi.
B «Det drejer sig om» er reč je o eller radi se o + lokativ. «Som» er objekt: koju.
E Reč je o + lokativ: o ponudi.
T Razumem. Želite li da ostavite poruku? | Jeg forstår. Vil De lægge en besked?
C Bed hende overbringe ham, at tilbuddet kun gælder til fredag.
R Molim vas, prenesite mu da ponuda [važi] samo do petka. | Vær venlig at give ham besked om, at tilbuddet kun gælder til fredag.
A Prenesite mu, molim vas, da ponuda važi samo do petka. ; Recite mu, molim vas, da ponuda važi do petka. ; Molim vas da mu prenesete da ponuda važi samo do petka.
B «Give videre» er preneti, bydeform prenesite + dativ mu. «Til fredag» er do petka.
E Važiti: ponuda važi.
T Zapisala sam. Čekajte … evo ga, upravo je izašao. Spajam vas! | Det er noteret. Vent … der er han, han er lige kommet ud. Jeg stiller Dem om!
C Tak for hendes venlighed.
R Hvala vam na [ljubaznosti]. | Tak for Deres venlighed.
A Hvala na ljubaznosti. ; Mnogo vam hvala na ljubaznosti. ; Hvala vam, vrlo ste ljubazni.
B Hvala na + lokativ. Ljubaznost er hunkøn uden -a og får -i.
E Ljubaznost, na ljubaznosti: lokativ -i.
Z Nema na čemu. Samo brzo, dok nije pobegao! | Selv tak. Men skynd Dem, før han stikker af!
! Promet er «trafik» eller «omsætning» og indgår i mange gamle firmanavne.
`),
  ...parseTalks('C1', 'Arbejde og ansvar', `
# c1-povratna-informacija | Kritika uz kafu | Kritik med kaffe til | Koleginica Sanja | novi-beograd | Du skal fortælle en kollega, at hendes rapport ikke er god nok. I er dus.
T Evo izveštaja. Samo iskreno, šta misliš? | Her er rapporten. Men ærligt, hvad synes du?
C Begynd med noget pænt: sig, at analysen er meget grundig.
R Analiza je veoma [temeljna]. | Analysen er meget grundig.
A Analiza je vrlo temeljna. ; Prvo, analiza je veoma temeljna. ; Analiza ti je vrlo temeljna.
B Begynd med det gode. Analiza er hunkøn, så tillægsordet får -a.
E Temeljan, og i hunkøn temeljna: a’et falder ud.
T Čujem ja da dolazi «ali» … | Jeg kan høre, at der kommer et «men» …
C Sig, at konklusionen ikke følger af tallene.
R Zaključak ne [proizlazi] iz brojeva. | Konklusionen følger ikke af tallene.
A Ali zaključak ne proizlazi iz brojeva. ; Zaključak ne sledi iz brojeva. ; Da, zaključak ne proizlazi iz brojeva.
B «Følge af» er proizlaziti iz eller slediti iz + genitiv flertal.
E Proizlaziti iz + genitiv: iz brojeva.
T Uh. Pisala sam ga u dva noću. Je l’ baš toliko loše? | Uh. Jeg skrev den klokken to om natten. Er det virkelig så slemt?
C Sig, at det slet ikke er slemt, det skal bare kortes ned.
R Uopšte nije loše, samo treba da se [skrati]. | Det er slet ikke slemt, det skal bare kortes ned.
A Nije uopšte loše, samo ga treba skratiti. ; Ma nije, samo treba da se skrati. ; Uopšte nije loše, treba ga samo skratiti.
B «Slet ikke» er uopšte ne. «Skal kortes ned» er treba da se skrati.
E Treba da se skrati: upersonligt med se.
T Dobro. Hoćeš da ga pregledamo zajedno? | Okay. Skal vi gennemgå den sammen?
C Foreslå, at I gør det i morgen tidlig med friske hoveder.
R Hajde sutra ujutru, sa [svežom] glavom. | Lad os gøre det i morgen tidlig med friskt hoved.
A Može sutra ujutru, sa svežom glavom. ; Hajde da to uradimo sutra ujutru, sa svežom glavom. ; Bolje sutra ujutru, sa svežom glavom.
B Med friskt hoved: sa + instrumentalis. På serbisk står glava i ental.
E Sa + instrumentalis i hunkøn: svežom glavom.
Z Važi. I hvala što mi to kažeš ti, a ne šef. | Aftale. Og tak, fordi det er dig, der siger det, og ikke chefen.
! Čujem ja da … med ja efter verbet giver et drillende tonefald.

# c1-intervju-vodja | Vaša najveća mana | Deres største svaghed | Direktor | novi-beograd | En jobsamtale til en lederstilling. I siger Vi.
T Recite mi nešto što ne piše u vašoj biografiji. | Fortæl mig noget, der ikke står i Deres CV.
C Sig, at du lærer mest af dine egne fejl.
R Najviše učim na sopstvenim [greškama]. | Jeg lærer mest af mine egne fejl.
A Najviše učim na svojim greškama. ; Najviše učim iz sopstvenih grešaka. ; To da najviše učim na sopstvenim greškama.
B «Lære af fejl» er učiti na greškama (lokativ). Sopstveni er «egen».
E Učiti na + lokativ flertal: na greškama.
T Zanimljivo. Dajte mi jedan primer. | Interessant. Giv mig et eksempel.
C Sig, at I engang lancerede et produkt, uden at nogen havde spurgt kunderne.
R Jednom smo izbacili proizvod, a da niko nije [pitao] kupce. | Engang lancerede vi et produkt, uden at nogen havde spurgt kunderne.
A Jednom smo lansirali proizvod, a niko nije pitao kupce. ; Jednom smo izbacili proizvod a da nismo pitali kupce. ; Jednom smo izbacili proizvod, a niko nije pitao kupce.
B «Uden at» med en hel sætning er a da + nægtelse. Niko bøjes i hankøn.
E A da niko nije er «uden at nogen».
T Auh. I kako ste se izvukli? | Av. Og hvordan slap De ud af det?
C Sig, at I indrømmede fejlen og begyndte forfra.
R Priznali smo grešku i počeli [ispočetka]. | Vi indrømmede fejlen og begyndte forfra.
A Priznali smo grešku i krenuli ispočetka. ; Priznali smo grešku i počeli iz početka. ; Jednostavno: priznali smo grešku i počeli ispočetka.
B To afsluttede handlinger efter hinanden. «Forfra» er ispočetka eller od početka.
E Ispočetka er «forfra».
T Dobar odgovor. A šta vi želite da pitate mene? | Godt svar. Og hvad vil De spørge mig om?
C Spørg, hvorfor den forrige leder gik.
R Zašto je [prethodni] direktor otišao? | Hvorfor gik den forrige direktør?
A A zašto je otišao prethodni direktor? ; Zbog čega je otišao prethodni direktor? ; Zanima me zašto je prethodni direktor otišao.
B «Forrige» er prethodni. Det lille ord je kommer lige efter spørgeordet.
E Prethodni er «forrige».
Z Ha! Niko to dosad nije pitao. Javljam vam se sutra. | Ha! Det har ingen spurgt om før. Jeg ringer til Dem i morgen.
! Biografija er både en bog om et liv og det, man sender, når man søger job.

# c1-etika | Sitna slova | Det med småt | Luka | prodavac | Lukas firma skjuler gebyrer i det med småt. Luka spørger dig til råds.
T Šef kaže da je sve po zakonu. Ali mene je, iskreno, sramota. | Chefen siger, at alt er efter loven. Men jeg skammer mig, ærlig talt.
C Sig, at det, der er lovligt, ikke altid er rigtigt.
R Nije sve što je zakonito i [pošteno]. | Ikke alt, hvad der er lovligt, er også redeligt.
A Nije sve što je po zakonu i pošteno. ; Ono što je zakonito nije uvek pošteno. ; Nije pošteno sve što je zakonito.
B «Ikke alt, der er …, er også …»: nije sve što je … i … Det er samme mønster som ordsproget om guldet.
E Sve er intetkøn: zakonito, pošteno.
T Tako i ja mislim. Ali ako progovorim, mogu da ostanem bez posla. | Det synes jeg også. Men hvis jeg siger noget, kan jeg miste mit arbejde.
C Spørg, om kollegerne mener det samme.
R Da li kolege [misle] isto? | Mener kollegerne det samme?
A Šta misle kolege? ; A šta kažu kolege? ; Misle li kolege isto?
B Kolege er flertal, og verbet følger med. «Det samme» er isto.
E De-formen af misliti: misle.
T Misle, ali ćute. Svako gleda svoja posla. | Det gør de, men de tier. Enhver passer sit.
C Sig, at I er stærkere, hvis I taler sammen.
R Jači ste ako [nastupite] zajedno. | I er stærkere, hvis I står frem sammen.
A Bićete jači ako nastupite zajedno. ; Ako nastupite zajedno, bićete jači. ; Zajedno ste jači.
B Højere grad af jak er jači. «Stå frem» er nastupiti.
E Jači er højere grad af jak.
T Možda. Predložiću da bar povećamo slova. | Måske. Jeg vil foreslå, at vi i det mindste gør bogstaverne større.
C Sig, at det er en god begyndelse, og at du bakker ham op.
R To je dobar početak. Imaš moju [podršku]. | Det er en god begyndelse. Du har min støtte.
A Dobar početak! Imaš moju podršku. ; To je dobar početak, podržavam te. ; Za početak je dobro. Imaš moju podršku.
B «Have nogens støtte» er imati podršku i akkusativ.
E Akkusativ i hunkøn: moju podršku.
Z Hvala. Ako ostanem bez posla, ručamo kod tebe. | Tak. Hvis jeg mister jobbet, spiser vi frokost hos dig.
! Sitna slova («små bogstaver») er «det med småt» i en kontrakt.

# c1-ostavka | Predaja dužnosti | Overdragelsen | Gospođa Radmila | cas | Radmila går på pension, og du overtager hendes opgaver. I siger Vi.
T Evo, ovo su ključevi, a ovo je fascikla sa svime što ne sme da se zaboravi. | Se her, det er nøglerne, og det er mappen med alt det, der ikke må glemmes.
C Spørg, hvad der er det vigtigste i den.
R Šta je u njoj [najvažnije]? | Hvad er det vigtigste i den?
A A šta je u njoj najvažnije? ; Šta je najvažnije u njoj? ; Šta je tu najvažnije?
B Fascikla er hunkøn: u njoj. «Det vigtigste» står i intetkøn.
E Højeste grad i intetkøn: najvažnije.
T Rođendani. Računari pamte rokove, a ljude moramo da pamtimo mi. | Fødselsdagene. Computere husker frister, men menneskene må vi selv huske.
C Sig, at du vil gøre dig umage for ikke at skuffe hende.
R Potrudiću se da vas ne [razočaram]. | Jeg vil gøre mig umage for ikke at skuffe Dem.
A Trudiću se da vas ne razočaram. ; Daću sve od sebe da vas ne razočaram. ; Obećavam da vas neću razočarati.
B «Gøre sig umage» er potruditi se da. Futur skrives sammen: potrudiću se.
E Razočarati: razočaram i jeg-form.
T Nećete. Uostalom, grešite slobodno. Ja sam grešila trideset osam godina. | Det gør De ikke. Og De skal bare begå fejl. Det har jeg gjort i otteogtredive år.
C Spørg, hvad hun kommer til at savne mest.
R Šta će vam najviše [nedostajati]? | Hvad kommer De til at savne mest?
A A šta će vam najviše nedostajati? ; Šta će vam najviše faliti? ; Šta mislite, šta će vam najviše nedostajati?
B Det, man savner, er subjekt, og den, der savner, står i dativ: vam.
E Nedostajati: det savnede er subjekt, og personen står i dativ.
T Jutarnja kafa pre nego što svi stignu. Tih petnaest minuta tišine. | Morgenkaffen, før alle kommer. De femten minutters stilhed.
C Sig, at døren altid vil være åben for hende.
R [Vrata] su vam uvek otvorena. | Døren er altid åben for Dem.
A Vrata će vam uvek biti otvorena. ; Za vas su vrata uvek otvorena. ; Znajte da su vam vrata uvek otvorena.
B Vrata er altid flertal i intetkøn: su otvorena. «For Dem» er dativ.
E Vrata er flertal: vrata su otvorena.
Z Samo nemojte da mi uzmete šolju. Ona ide sa mnom. | Tag bare ikke min kop. Den går med mig.
! Fascikla er en mappe til papirer; en mappe på computeren hedder også fascikla.
`),
  ...parseTalks('C1', 'Sprog, litteratur og kunst', `
# c1-prevodilac | Neprevodiva reč | Ordet, der ikke kan oversættes | Prevodilac | knjizara | En oversætter sidder fast i ordet «inat». I siger Vi.
T Tri dana se mučim s jednom rečju. «Inat». Kako biste to rekli na danskom? | Jeg har kæmpet med ét ord i tre dage. «Inat». Hvordan ville De sige det på dansk?
C Sig, at der ikke findes et præcist ord, men at det ligner trods.
R Nema tačne reči, ali liči na [prkos]. | Der er ikke noget præcist ord, men det ligner trods.
A Ne postoji tačna reč, ali liči na prkos. ; Tačna reč ne postoji, ali je slična prkosu. ; Nemamo tačnu reč, ali to liči na prkos.
B Nema har genitiv. «Ligne» er ličiti na + akkusativ.
E Ličiti na + akkusativ: na prkos.
T Da, ali prkos ima razlog, a inat baš i ne mora. | Ja, men trods har en grund, og det behøver inat ikke at have.
C Foreslå, at man i stedet for ordet oversætter situationen.
R A da umesto reči prevedete [situaciju]? | Hvad om De i stedet for ordet oversatte situationen?
A Šta ako umesto reči prevedete situaciju? ; Možda bi trebalo prevesti situaciju, a ne reč. ; Možda umesto reči možete da prevedete situaciju.
B Et forsigtigt forslag: a da + nutid. Umesto har genitiv: reči.
E Prevesti har akkusativ: situaciju.
T Hm! Junak kupuje kuću samo da komšija ne bi imao pogled na reku. | Hm! Helten køber et hus, bare for at naboen ikke skal have udsigt til floden.
C Sig, at det forstår enhver, der har haft en nabo.
R To razume [svako] ko je ikad imao komšiju. | Det forstår enhver, der nogensinde har haft en nabo.
A To razume svako ko ima komšiju. ; To će razumeti svako ko je ikad imao komšiju. ; Svako ko je ikad imao komšiju to razume.
B «Enhver, der» er svako ko, i hankøn ental. «Nogensinde» er ikad.
E Svako ko + ental: ko je imao.
T Zapisujem! Ali urednica hoće jednu reč, i to do petka. | Det skriver jeg ned! Men redaktøren vil have ét ord, og det inden fredag.
C Sig, at han kan lade ordet stå, bare af inat.
R Onda [ostavite] «inat». Iz inata! | Så lad «inat» stå. Af inat!
A Pa ostavite reč «inat», iz inata! ; Ostavite «inat», i to iz inata. ; Onda nemojte da ga prevodite, iz inata!
B Iz inata er «af ren trods». Høflig bydeform: ostavite.
E Høflig bydeform: ostavite.
Z Ha! Eto, to je definicija koju tražim već tri dana. | Ha! Dér er den definition, jeg har ledt efter i tre dage.
! Inat er glæden ved at gøre noget, netop fordi nogen siger, at man ikke kan.

# c1-pesnikinja | Poezija u autobusu | Digte i bussen | Pesnikinja | svece | Efter en oplæsning taler du med digteren. I siger Vi.
T Hvala što ste došli. Petoro ljudi u publici, od toga dvoje rodbina. | Tak, fordi De kom. Fem mennesker i publikum, heraf to fra familien.
C Sig, at det sidste digt rørte dig dybt.
R Poslednja pesma me je duboko [dirnula]. | Det sidste digt rørte mig dybt.
A Duboko me je dirnula poslednja pesma. ; Poslednja pesma me je baš dirnula. ; Mene je poslednja pesma duboko dirnula.
B Pesma er både «sang» og «digt» og er subjekt i hunkøn. Den, der bliver rørt, står i akkusativ: me.
E Dirnuti + akkusativ. Pesma er hunkøn: dirnula.
T Ona o autobusu? Napisala sam je na poleđini karte. | Det om bussen? Jeg skrev det på bagsiden af billetten.
C Spørg, hvorfra titlen kommer.
R Otkud [naslov]? | Hvor kommer titlen fra?
A A otkud naslov? ; Odakle naslov? ; Odakle potiče naslov?
B Otkud er «hvorfra, hvordan kan det være». Verbet kan udelades.
E Otkud + nominativ: «hvor kommer … fra?»
T Vozač je vikao: «Ima još mesta pozadi!» Meni je to zvučalo kao nada. | Chaufføren råbte: «Der er plads bagi endnu!» For mig lød det som håb.
C Sig, at folk kører med bussen hver dag og ikke lægger mærke til poesien.
R Ljudi se voze svaki dan, a ne [primećuju] poeziju. | Folk kører hver dag og lægger ikke mærke til poesien.
A Svi se vozimo svaki dan, a ne primećujemo poeziju. ; Ljudi se svaki dan voze autobusom, a poeziju ne primećuju. ; Ljudi svaki dan idu autobusom i ne primećuju poeziju.
B En vane: det uafsluttede primećivati, der bliver til -ćuju.
E Primećivati: primećujem, primećuju.
T Zato postoje pesnici. I kontrolori. | Derfor findes der digtere. Og billetkontrollører.
C Spørg, om hun vil skrive en hilsen i bogen til dig.
R Da li biste mi [potpisali] knjigu? | Ville De signere bogen for mig?
A Biste li mi potpisali knjigu? ; Možete li da mi potpišete knjigu? ; Hoćete li da mi potpišete knjigu, molim vas?
B Høfligst med kondicional: da li biste + -li. «For mig» er mi.
E Da li biste + datidsform i flertal: potpisali.
Z Rado. «Za nekoga ko je primetio.» | Gerne. «Til en, der lagde mærke til det.»
! Otkud ti? («hvad laver du her?») siger man, når man møder nogen uventet.

# c1-dijalekat | Kako pričaju u Nišu? | Hvordan taler de i Niš? | Goran iz Niša | burek | En mand fra Niš driller dig med dit belgradske sprog. I er dus.
T Ti pričaš kao sa televizije! Ko te je to učio? | Du taler som fra fjernsynet! Hvem har lært dig det?
C Sig, at du har lært standardsproget, og spørg, hvordan de siger i Niš.
R Učim [književni] jezik. A kako se kaže kod vas? | Jeg lærer standardsproget. Og hvordan siger man hos jer?
A Učim standardni jezik. A kako se kaže u Nišu? ; Učim književni jezik. Kako se priča kod vas? ; To je književni jezik. A kako vi kažete?
B Standardsproget hedder književni jezik. «Hos jer» er kod vas, også når man er dus.
E Književni jezik, ordret «litterært sprog», er standardsproget.
T Mi smo ukinuli padeže. Što da se mučiš sa sedam kad može sa dva? | Vi har afskaffet kasus. Hvorfor slås med syv, når man kan nøjes med to?
C Sig, at du i så fald straks flytter til Niš.
R U tom [slučaju], selim se u Niš! | I så fald flytter jeg til Niš!
A U tom slučaju se odmah selim u Niš. ; Onda se odmah selim u Niš! ; U tom slučaju odmah se selim u Niš!
B «I så fald» er u tom slučaju (lokativ). Flytte til: u + akkusativ.
E U tom slučaju: lokativ.
T Dođi! Samo nemoj nikom da kažeš da znaš sve padeže, smejaće ti se. | Kom! Du må bare ikke sige til nogen, at du kan alle kasus, så griner de ad dig.
C Spørg, om folk i Beograd griner ad hans dialekt.
R A da li se [Beograđani] smeju tvom govoru? | Og griner folk i Beograd ad din måde at tale på?
A Smeju li se Beograđani tvom govoru? ; A smeju li se ljudi u Beogradu tvom govoru? ; A da li se u Beogradu smeju tvom dijalektu?
B «Grine ad» er smejati se + dativ. Beograđani er flertal.
E Smejati se + dativ: tvom govoru.
T Smeju se, naravno. A onda mi traže recept za burek. | Det gør de, naturligvis. Og så beder de mig om opskriften på burek.
C Sig, at den, der ler sidst, ler bedst.
R Ko se [poslednji] smeje, najslađe se smeje. | Den, der ler sidst, ler sødest.
A Ko se zadnji smeje, najslađe se smeje. ; Najslađe se smeje ko se poslednji smeje. ; Znaš kako se kaže: ko se poslednji smeje, najslađe se smeje.
B Ordsproget begynder med ko («den, der»). Den, der ler sidst, ler her «sødest».
E Ko … bruges i ordsprog om «den, der».
Z Eto, sad pričaš kao čovek! Još jedan burek? | Se, nu taler du som et menneske! En burek til?
! Det er en vittighed, at man i syd har to kasus, men dialekten bruger virkelig færre end standardsproget.

# c1-film-kraj | Otvoren kraj | Den åbne slutning | Jelena | karlovci | Du og Jelena diskuterer en film med en mærkelig slutning. I er dus.
T Dva sata gledam, i na kraju ne znam da li je živ ili mrtav! | Jeg ser på i to timer, og til sidst ved jeg ikke, om han er levende eller død!
C Sig, at det netop er meningen.
R Upravo to i jeste [poenta]. | Det er netop pointen.
A Pa to i jeste poenta. ; Baš to je poenta! ; U tome i jeste poenta.
B At forstærke: upravo og i jeste.
E I jeste forstærker: «det er netop».
T Meni to liči na lenjost. Nisu znali kako da završe. | For mig ligner det dovenskab. De vidste ikke, hvordan de skulle slutte.
C Spørg, om hun har lagt mærke til koppen i sidste scene.
R A šolja u [poslednjoj] sceni? | Og koppen i den sidste scene?
A Šta je sa šoljom u poslednjoj sceni? ; A šta kažeš na šolju u poslednjoj sceni? ; Seti se šolje u poslednjoj sceni!
B I scenen: u + lokativ i hunkøn.
E Lokativ i hunkøn: u poslednjoj sceni.
T Kakva šolja? … Čekaj. Dve šolje! Na stolu su bile dve šolje! | Hvilken kop? … Vent. To kopper! Der stod to kopper på bordet!
C Sig, at det betyder, at nogen var kommet.
R Što znači da je neko [došao]. | Hvilket betyder, at nogen var kommet.
A To znači da je neko došao. ; Znači da je neko došao. ; Tako je, što znači da je neko bio došao.
B «Hvilket» om hele sætningen er što. Neko er hankøn.
E Što kan pege på hele den forrige sætning: «hvilket».
T Ili da čovek pije mnogo kafe. Ali dobro, moram ponovo da ga gledam. | Eller at manden drikker meget kaffe. Men okay, jeg må se den igen.
C Sig, at en god film ser man mindst to gange.
R Dobar film se gleda [bar|najmanje|barem] dvaput. | En god film ser man mindst to gange.
A Dobar film treba gledati bar dvaput. ; Dobar film se gleda najmanje dva puta. ; Dobri filmovi se gledaju bar dvaput.
B «Man ser» er se gleda. «Mindst» er bar eller najmanje.
E Bar og najmanje er «mindst».
Z Dobro, ali ti kuvaš kafu. U dve šolje. | Okay, men du laver kaffen. I to kopper.
! Poenta er «pointen»; «point» i et spil hedder poen.
`),
  ...parseTalks('C1', 'Historie og erindring', `
# c1-svedok | Bakin sanduk | Bedstemors kiste | Komšinica Ljubica | soba | Ljubica viser dig en gammel kiste. I siger Vi.
T Ovaj sanduk je moja baka donela na kolima, kad su bežali. | Denne kiste kom min bedstemor med på vogn, da de flygtede.
C Spørg forsigtigt, hvad de flygtede fra.
R Od [čega] su bežali? | Hvad flygtede de fra?
A A od čega su bežali? ; Ako smem da pitam, od čega su bežali? ; Od koga su bežali?
B «Flygte fra» er bežati od + genitiv, og «hvad» bliver til čega.
E Šta i genitiv: čega.
T Od rata. Uvek od nekog rata. Ponela je decu, ikonu i ovaj sanduk. | Fra krigen. Altid fra en eller anden krig. Hun tog børnene, ikonet og denne kiste med.
C Spørg, hvad der var i kisten.
R Šta je bilo u [sanduku]? | Hvad var der i kisten?
A A šta je bilo u sanduku? ; Šta se nalazilo u sanduku? ; A u sanduku?
B Šta har intetkøn: je bilo. I kisten: u + lokativ.
E U + lokativ i hankøn: -u.
T Seme. Paradajz, paprika, pasulj. Govorila je: «Gde se poseje, tu je kuća.» | Frø. Tomat, peber, bønner. Hun plejede at sige: «Hvor man sår, dér er hjemmet.»
C Sig, at man ikke kunne sige det smukkere.
R To se ne može [lepše] reći. | Det kan ikke siges smukkere.
A Ne može se lepše reći. ; Lepše se to ne može reći. ; To ne može lepše da se kaže.
B «Kan ikke siges» er ne može se + grundform. Højere grad af lepo er lepše.
E Lepo, lepše, najlepše.
T Od tog paradajza i danas sejem. Evo, probajte. | De tomater sår jeg stadig i dag. Se, smag.
C Sig, at sådan noget kan man ikke købe i butikken.
R Ovako [nešto] se ne kupuje u prodavnici! | Sådan noget køber man ikke i butikken!
A Ovako nečeg nema u prodavnici! ; Ovakvog paradajza nema u prodavnici! ; Ovo je nešto sasvim drugo!
B «Sådan noget» er ovako nešto. Uden «jeg» og datid behøver du ikke vise dit køn.
E Ovako nešto er «sådan noget».
Z Daću vam seme. Ali morate da ga čuvate. | Jeg giver Dem frø. Men De skal passe på dem.
! Seme er intetkøn ental, også når der er mange frø.

# c1-muzej-rat | Kako se priča o ratu? | Hvordan fortæller man om krig? | Kustos | bedem | På museet taler du med en museumsinspektør om, hvordan man viser krige. I siger Vi.
T Najteže nije šta da izložimo, već šta da prećutimo. | Det sværeste er ikke, hvad vi skal udstille, men hvad vi skal fortie.
C Spørg, hvorfor noget overhovedet skal forties.
R Zašto bi se išta [prećutalo]? | Hvorfor skulle noget overhovedet forties?
A A zašto bi se bilo šta prećutalo? ; Zašto uopšte nešto prećutati? ; Zašto bi bilo šta trebalo prećutati?
B Et undrende spørgsmål: zašto bi se + datidsform. Išta er «noget som helst».
E Bi se prećutalo: kondicional i passiv.
T Zato što svaki predmet vređa nekoga. Ova uniforma je za jedne ponos, za druge strah. | Fordi hver genstand sårer nogen. Denne uniform er for nogle stolthed, for andre frygt.
C Sig, at man måske netop derfor bør vise begge historier.
R Možda baš zato treba [pokazati] obe priče. | Måske bør man netop derfor vise begge historier.
A Baš zato možda treba pokazati obe priče. ; Onda treba pokazati obe priče. ; Možda upravo zbog toga treba prikazati obe priče.
B «Netop derfor» er baš zato. «Begge» om hunkøn er obe.
E Treba + grundform: pokazati.
T To i pokušavamo. Jedna vitrina, dva glasa. Posetioci se ponekad svađaju pred njom. | Det er det, vi prøver. Én montre, to stemmer. De besøgende skændes sommetider foran den.
C Sig, at det er bedre, end at de tier.
R Bolje i to [nego] da ćute. | Hellere det, end at de tier.
A Bolje da se svađaju nego da ćute. ; Bolje i svađa nego ćutanje. ; I to je bolje nego da ćute.
B «Hellere … end at» er bolje … nego da + nutid.
E Nego da er «end at».
T Upravo tako. Muzej u kome je tiho nije uradio svoj posao. | Præcis. Et museum, hvor der er stille, har ikke gjort sit arbejde.
C Spørg, hvad han ville vise, hvis han kun måtte vælge én ting.
R Šta biste izložili kad biste smeli da [birate] samo jednu stvar? | Hvad ville De udstille, hvis De kun måtte vælge én ting?
A Šta biste izabrali kad biste mogli da izložite samo jednu stvar? ; Koji predmet biste izabrali kad bi mogao samo jedan? ; A kad biste mogli da izaberete samo jednu stvar?
B Tænkt situation: kad biste + -li, og i hovedsætningen biste + -li.
E Kad biste smeli da + nutid: birate.
Z Pismo koje nikad nije poslato. Vidite, tamo, u uglu. | Et brev, der aldrig blev sendt. Se, derovre i hjørnet.
! Kustos er en museumsinspektør, ikke en vagt.

# c1-pismo-predaka | Ko je bio Ante? | Hvem var Ante? | Genealog | biblioteka | En slægtsforsker hjælper dig med et gammelt brev skrevet på ijekavisk. I siger Vi.
T Pogledajte: «Dijete je zdravo, a snijeg je do krova.» Odakle je, po vama? | Se: «Barnet er rask, og sneen når til taget.» Hvor er det fra, mener De?
C Sig, at det sandsynligvis ikke er fra Beograd, for dér siger man «dete».
R Verovatno nije iz Beograda, jer se tamo kaže «[dete]». | Sandsynligvis ikke fra Beograd, for der siger man «dete».
A Sigurno nije iz Beograda, tamo se kaže «dete». ; Nije iz Beograda, jer se tamo kaže «dete». ; Verovatno nije iz Beograda. Tamo se kaže «dete».
B «Man siger» er se kaže. Efter jer kommer se med det samme.
E Ijekavisk dijete er ekavisk dete.
T Tačno, to je ijekavica. A vidite i potpis: Ante. | Rigtigt, det er ijekavisk. Og se underskriften: Ante.
C Spørg, om man kan afgøre, hvornår brevet er skrevet.
R Može li se utvrditi kad je pismo [napisano]? | Kan man fastslå, hvornår brevet er skrevet?
A Da li se može utvrditi kad je pismo napisano? ; Može li da se utvrdi kad je napisano? ; Zna li se kad je pismo napisano?
B «Kan man» er može li se + grundform. Pismo er intetkøn i passiv.
E Passiv i intetkøn: napisano.
T Po papiru i mastilu, pre stotinak godina. Pogledajte šta piše na kraju. | Efter papiret og blækket at dømme for cirka hundrede år siden. Se, hvad der står til sidst.
C Læs højt: «Jeg kommer, så snart vejen åbner.» Spørg, om han mon kom.
R «Dolazim čim se put otvori.» Da li je [stigao]? | «Jeg kommer, så snart vejen åbner.» Nåede han frem?
A Čim se put otvori … Da li je stigao? ; «Dolazim čim se put otvori.» I, da li je došao? ; Da li je uspeo da dođe?
B Čim er «så snart» + nutid af et afsluttet verbum. Ante er en mand: -o.
E Ante er en mand, selv om navnet ender på -e: stigao.
T Sudeći po crkvenoj knjizi, oženio se godinu dana kasnije. U istom selu. | At dømme efter kirkebogen blev han gift et år senere. I den samme landsby.
C Sig, at vejen altså til sidst blev åbnet.
R Znači, put se na kraju ipak [otvorio]. | Så vejen åbnede altså til sidst alligevel.
A Znači da se put ipak otvorio. ; Put se, znači, ipak otvorio. ; Dakle, put se na kraju otvorio.
B «Altså» er znači eller dakle, «alligevel» er ipak.
E Put er hankøn: otvorio se.
Z Kao što vidite. Da nije, ne bismo čitali ovo pismo. | Som De ser. Ellers ville vi ikke læse dette brev.
! Sudeći po er «at dømme efter» og får lokativ.
`),
  ...parseTalks('C1', 'Humor og ironi', `
# c1-ironija | Baš ti hvala | Mange tak skal du have | Cimer Stefan | vesernica | Din bofælle har vasket din hvide skjorte sammen med røde sokker. I er dus.
T Imam dobru i lošu vest. Dobra je da ti je košulja čista. | Jeg har en god og en dårlig nyhed. Den gode er, at din skjorte er ren.
C Gæt den dårlige: spørg, om den måske ikke er hvid mere.
R Nemoj mi reći da više nije [bela]! | Sig ikke, at den ikke er hvid mere!
A Nemoj da mi kažeš da više nije bela! ; Samo nemoj reći da više nije bela. ; A loša je da više nije bela?
B «Sig ikke, at» er nemoj mi reći da. Košulja er hunkøn.
E Køn og tal følger košulja: bela.
T Roze je. Ali veoma lepo roze! Ističe ti oči. | Den er lyserød. Men meget smukt lyserød! Den fremhæver dine øjne.
C Tak ham ironisk: «Mange tak, det var lige, hvad jeg manglede.»
R Baš ti hvala, samo mi je to [falilo]! | Mange tak, det var lige, hvad jeg manglede!
A Hvala lepo, samo mi je to falilo! ; E baš ti hvala! ; Samo mi je još to falilo!
B Ironisk: samo mi je to falilo. Det, der manglede, er subjekt i intetkøn.
E To er intetkøn: falilo.
T Čekaj, platiću ti novu. Kad dobijem platu. U martu. | Vent, jeg betaler dig en ny. Når jeg får løn. I marts.
C Sig, at du i mellemtiden låner hans blå jakke.
R U međuvremenu [pozajmljujem] tvoju plavu jaknu. | I mellemtiden låner jeg din blå jakke.
A Onda u međuvremenu nosim tvoju plavu jaknu. ; Dotle pozajmljujem tvoju plavu jaknu. ; Važi, a u međuvremenu uzimam tvoju plavu jaknu.
B U međuvremenu er «i mellemtiden». Det, man låner, står i akkusativ.
E Pozajmljivati: pozajmljujem.
T Hm, kad smo kod jakne … i ona je bila u toj mašini. | Hm, når vi er ved jakken … den var også i den maskine.
C Sig, at han fra nu af vasker i hånden.
R Od danas pereš na [ruke]! | Fra i dag vasker du i hånden!
A Od sada pereš na ruke! ; Odsad ćeš da pereš na ruke. ; Ti od danas pereš na ruke!
B «I hånden» er na ruke, akkusativ flertal. En ordre kan stå i nutid.
E Prati na ruke er «vaske i hånden».
Z Ljubičasta ti isto lepo stoji. Ozbiljno! | Lilla klæder dig også. Seriøst!
! Baš ti hvala kan være ægte eller ironisk. Det er kun tonen, der afgør det.

# c1-vic | Objasni mi vic | Forklar mig vittigheden | Deda Mile | kafic | Deda Mile fortæller en vittighed, du ikke forstår. I siger Vi.
T … a Mujo kaže: «Nije to moj kišobran, ja sam ga samo našao pre nego što je izgubljen!» | … og så siger Mujo: «Det er ikke min paraply, jeg fandt den bare, før den blev tabt!»
C Sig, at alle griner, men at du ikke har fattet pointen.
R Svi se smeju, samo ja ne [kapiram|razumem|shvatam]. | Alle griner, det er kun mig, der ikke fatter det.
A Svi se smeju, a ja ne razumem. ; Izvinite, ne razumem vic. ; Svi se smeju, samo ja ne kontam.
B Kapirati er uformelt «fatte». I nutid viser verbet ikke dit køn.
E Kapirati: kapiram.
T Pa ukrao ga je! Samo neće da prizna. | Han har jo stjålet den! Han vil bare ikke indrømme det.
C Sig, at en forklaret vittighed er en død vittighed.
R Objašnjen vic je mrtav [vic]. | En forklaret vittighed er en død vittighed.
A Vic koji se objašnjava više nije smešan. ; Kad se vic objasni, više nije smešan. ; Kad objasniš vic, on umre.
B Objašnjen er passiv i hankøn og står foran navneordet.
E Vic er hankøn: objašnjen, mrtav.
T Istina! Hajde sad vi, neki danski vic. | Det er sandt! Nu er det Deres tur, en dansk vittighed.
C Sig, at danske vittigheder handler om svenskere.
R Naši vicevi su [uglavnom] o Šveđanima. | Vores vittigheder handler mest om svenskere.
A Danski vicevi su uglavnom o Šveđanima. ; Kod nas su vicevi uglavnom o Šveđanima. ; Mi uglavnom pričamo viceve o Šveđanima.
B «Handle om» er biti o + lokativ flertal. Vic får -ev- i flertal: vicevi.
E Uglavnom er «mest, hovedsagelig».
T Ma nije valjda! A Šveđani pričaju o Dancima? | Nej, det mener De ikke! Og svenskerne fortæller om danskerne?
C Sig, at det gør de, og at det er de samme vittigheder.
R Naravno, i to [iste] viceve! | Selvfølgelig, og det er endda de samme vittigheder!
A Naravno. Iste viceve! ; Da, i to potpuno iste viceve. ; Pričaju, i to iste viceve!
B «Og det endda» er i to. Vittighederne er objekt i akkusativ flertal: -e.
E Akkusativ flertal: iste viceve.
Z E pa živeli! Komšije su svuda iste. | Nå, skål! Naboer er ens overalt.
! Mujo er en fast figur i vittigheder i hele området, ligesom århusianeren på dansk.

# c1-horoskop | Zvezde kažu ne | Stjernerne siger nej | Sanja | svetla | Sanja vil ikke rejse, fordi horoskopet advarer hende. I er dus.
T Ne mogu u petak. Merkur je, navodno, opet krenuo unazad. | Jeg kan ikke på fredag. Merkur er angiveligt begyndt at gå baglæns igen.
C Spørg, om hun virkelig tror på det.
R Zar ti stvarno [veruješ] u to? | Tror du virkelig på det?
A Ti stvarno veruješ u to? ; Veruješ li stvarno u to? ; Nemoj mi reći da veruješ u to!
B Forbavselse: zar. «Tro på» noget er verovati u + akkusativ, men «tro på nogen» er dativ.
E Verovati u + akkusativ: u to. Verujem, veruješ.
T Ne verujem. Ali zašto da rizikujem? | Nej. Men hvorfor tage chancen?
C Sig ironisk, at togene naturligvis retter sig efter Merkur.
R Naravno, vozovi se [ravnaju] po Merkuru. | Selvfølgelig, togene retter sig jo efter Merkur.
A Jasno, vozovi se ravnaju prema Merkuru. ; Da, vozovi se, kao što znamo, ravnaju po Merkuru. ; Naravno, svi vozovi se ravnaju po Merkuru!
B «Rette sig efter» er ravnati se po + lokativ. Naravno giver ironien.
E Ravnati se po + lokativ: po Merkuru.
T Smej se ti! Prošli put mi je ukraden kofer. | Grin du bare! Sidste gang blev min kuffert stjålet.
C Sig, at det var, fordi hun lod den stå på perronen.
R Pa kofer je ostao sam na [peronu]! | Jamen kufferten stod jo alene på perronen!
A Zato što je kofer ostao na peronu! ; Kofer je bio sam na peronu, kakav Merkur! ; Jer je ostao bez nadzora na peronu!
B «Stå tilbage» er ostati. På perronen: na + lokativ.
E Na + lokativ i hankøn: -u.
T Dobro, hajde. Ali sedim u sredini, tako piše. | Okay, lad gå. Men jeg sidder i midten, det står der.
C Sig, at hun bare skal sidde, hvor som helst stjernerne vil.
R Sedi gde [god] zvezde hoće! | Sæt dig, hvor som helst stjernerne vil!
A Sedi gde god hoćeš! ; Sedi tamo gde zvezde hoće. ; Može, sedi gde god zvezde kažu.
B «Hvor som helst» foran en sætning er gde god.
E Gde god + verbum: «hvor … end».
Z Hvala. A tebi piše da ti plaćaš sendviče. | Tak. Og i dit står der, at du betaler for sandwichene.
! Navodno lægger afstand: det er ikke mig, der påstår det.

# c1-komplimenti | Nauči da primiš kompliment | Lær at tage imod en kompliment | Gospođa Nada | pekara-bw | Fru Nada roser din kage. I siger Vi.
T Ovaj kolač je bolji od mog. A to ne govorim lako. | Denne kage er bedre end min. Og det siger jeg ikke let.
C Afvis det beskedent: sig, at den er blevet lidt tør.
R Ma kakvi, malo je [suv]. | Nej da, den er lidt tør.
A Ma ne, malo je suv. ; Preterujete, malo je suv. ; Ma kakvi! Ispao je malo suv.
B Ma kakvi afviser. Kolač er hankøn: suv.
E Kolač er hankøn: suv.
T Vidite, to je naša bolest. Kažem «bolji je», a vi branite suvo brašno! | Ser De, det er vores sygdom. Jeg siger «den er bedre», og De forsvarer det tørre mel!
C Spørg, hvad man så skal svare.
R A šta [treba] da se odgovori? | Hvad skal man så svare?
A Šta onda treba da se odgovori? ; A šta se onda odgovara? ; Kako onda treba odgovoriti?
B «Man skal» er treba da se eller treba + grundform.
E Treba da se odgovori: uden person.
T «Hvala, trudila sam se», i gledate čoveka u oči. Probajte. | «Tak, jeg har gjort mig umage», og så ser man folk i øjnene. Prøv.
C Sig tak, og at det er hendes opskrift.
R Hvala! Po vašem je [receptu]. | Tak! Den er efter Deres opskrift.
A Hvala! To je vaš recept. ; Hvala vam. Recept je vaš. ; Hvala! Pravljen je po vašem receptu.
B «Efter en opskrift» er po + lokativ. Det lille ord je deler leddet.
E Po + lokativ: po vašem receptu.
T Ha! Znala sam! Zato je i dobar. | Ha! Jeg vidste det! Derfor er den også god.
C Sig, at hun så også skal tage imod komplimenten.
R Onda i vi morate da [primite] kompliment. | Så må De også tage imod komplimenten.
A Onda primite i vi kompliment! ; Znači, i vi morate da primite kompliment. ; E, sad vi primite kompliment!
B «Tage imod» er primiti, og efter da står den høflige form.
E Primiti: primite. Kompliment ændrer sig ikke i akkusativ.
Z Ma kakvi, malo je suv. | Nej da, den er lidt tør.
! Ma kakvi! er den hurtigste måde at afvise både ros og beskyldninger på.
`),
  ...parseTalks('C1', 'De svære samtaler', `
# c1-granica-drugarstva | Opet kasniš | Du kommer for sent igen | Milica | kisobran | Milica kommer altid for sent. Denne gang siger du det. I er dus.
T Izvini, izvini! Znam, četrdeset minuta. Nećeš verovati šta mi se desilo. | Undskyld, undskyld! Jeg ved det, fyrre minutter. Du tror ikke på, hvad der skete for mig.
C Sig roligt, at det ikke er første gang.
R Nije ovo [prvi] put. | Det er ikke første gang.
A Ovo nije prvi put. ; Nije prvi put, Milice. ; Ne dešava se ovo prvi put.
B «Første gang» er prvi put.
E Put er hankøn: prvi put.
T Znam. Ljutiš li se? | Det ved jeg. Er du vred?
C Sig, at du ikke er vred, men at det sårer dig.
R Ne ljutim se, ali me to [vređa|boli]. | Jeg er ikke vred, men det sårer mig.
A Ne ljutim se, ali mi je žao. ; Nije stvar u ljutnji, to me vređa. ; Ne ljutim se, ali me to pogađa.
B Det, der sårer, er subjekt: to me vređa. Verberne i nutid viser ikke dit køn.
E Vređati + akkusativ: me.
T Nisam to tako videla. Mislila sam da ti čitaš dok me čekaš. | Sådan havde jeg ikke set det. Jeg troede, du læste, mens du ventede på mig.
C Sig, at du har følelsen af, at din tid ikke er lige så meget værd som hendes.
R Imam osećaj da moje vreme ne [vredi] koliko tvoje. | Jeg har følelsen af, at min tid ikke er lige så meget værd som din.
A Imam utisak da moje vreme ne vredi koliko tvoje. ; Kao da moje vreme ne vredi koliko tvoje. ; Osećam se kao da moje vreme ne vredi.
B «Lige så meget som» er koliko. «Være værd» er vredeti.
E Vredeti: vredi.
T U pravu si. Stvarno mi je žao. Šta mogu da uradim? | Du har ret. Jeg er virkelig ked af det. Hvad kan jeg gøre?
C Bed hende skrive til dig i det mindste, når hun ved, at hun er forsinket.
R Bar mi [javi] kad vidiš da kasniš. | Giv mig i det mindste besked, når du ser, at du er forsinket.
A Samo mi javi kad vidiš da kasniš. ; Bar mi piši kad vidiš da kasniš. ; Dovoljno je da mi javiš kad kasniš.
B «Give besked» er javiti + dativ. Bydeform til en ven: javi.
E Javiti nekome: mi, dativ.
Z Obećavam. A sutra ja čekam tebe, sa kolačima. | Det lover jeg. Og i morgen er det mig, der venter på dig, med kager.
! Milice er vokativ af Milica: navne på -ica får -ice.

# c1-saucesce | Moje saučešće | Min medfølelse | Komšija Petar | kisna-ulica | Din nabo har mistet sin far. Du møder naboen på trappen. I siger Vi.
T Dobar dan. Čuli ste, verovatno. | Goddag. De har sikkert hørt det.
C Udtryk din medfølelse, og sig, at du er meget ked af det.
R Primite moje [saučešće]. Mnogo mi je žao. | Modtag min medfølelse. Jeg er meget ked af det.
A Moje saučešće. Mnogo mi je žao. ; Primite moje iskreno saučešće. ; Čuli smo. Primite naše saučešće.
B Den faste vending er primite moje saučešće. Den kan også nøjes med moje saučešće.
E Saučešće er intetkøn: moje saučešće.
T Hvala. Devedeset jednu godinu je imao, ali čovek nikad nije spreman. | Tak. Han var enoghalvfems år, men man er aldrig klar.
C Sig, at du husker ham godt, og at han altid hilste med hatten.
R Dobro ga pamtim. Uvek je [pozdravljao] šeširom. | Jeg husker ham godt. Han hilste altid med hatten.
A Dobro ga se sećam. Uvek je pozdravljao šeširom. ; Pamtim ga. Uvek je skidao šešir kad pozdravlja. ; Sećam ga se, uvek je pozdravljao šeširom.
B En vane i datid: det uafsluttede pozdravljati. Med hatten: instrumentalis uden sa.
E Redskab uden sa: šeširom.
T Da … I kad je padala kiša. Hvala vam što ste to zapamtili. | Ja … Også når det regnede. Tak, fordi De huskede det.
C Spørg, om der er noget, du kan hjælpe med.
R Ima li nešto u čemu mogu da [pomognem]? | Er der noget, jeg kan hjælpe med?
A Mogu li nekako da pomognem? ; Mogu li nešto da učinim? ; Ako nešto treba, tu smo.
B «Noget, man kan hjælpe med» er nešto u čemu. I nutid viser verbet ikke dit køn.
E Pomoći: pomognem efter da.
T Sahrana je u sredu u dva. Biće nam drago ako dođete. | Begravelsen er på onsdag klokken to. Vi vil være glade, hvis De kommer.
C Sig, at I naturligvis kommer.
R Naravno, [doći] ćemo. | Selvfølgelig, vi kommer.
A Doći ćemo, naravno. ; Naravno da ćemo doći. ; Bićemo tamo.
B Grundformer på -ći skrives ikke sammen med ću: doći ćemo.
E Doći ćemo skrives i to ord.
Z Hvala. Doneću njegov šešir. | Tak. Jeg tager hans hat med.
! Til begravelse siger man også Bog da mu dušu prosti («Gud tilgive hans sjæl»), en gammel og almindelig vending.

# c1-lekar-istina | Recite mi otvoreno | Sig det ligeud | Doktorka | studentski | Lægen har svar på dine prøver. I siger Vi.
T Sedite, molim vas. Stigli su nalazi. | Sid ned. Prøvesvarene er kommet.
C Bed hende sige det ligeud.
R Recite mi [otvoreno], molim vas. | Sig det ligeud, tak.
A Molim vas, recite mi otvoreno. ; Recite mi iskreno. ; Slobodno mi recite otvoreno.
B Høflig bydeform: recite. «Ligeud» er otvoreno.
E Et biord er som intetkøn: otvoreno.
T Nije strašno, ali ne smemo ni da zanemarimo. Pritisak vam je previsok. | Det er ikke slemt, men vi må heller ikke forsømme det. Deres blodtryk er for højt.
C Spørg, hvad der sker, hvis man ikke gør noget.
R Šta se dešava ako se ništa ne [preduzme]? | Hvad sker der, hvis der ikke bliver gjort noget?
A A šta ako se ništa ne preduzme? ; Šta će se desiti ako se ništa ne preduzme? ; Šta ako ništa ne uradimo?
B «Hvis der ikke bliver gjort noget»: ako se ništa ne + nutid af et afsluttet verbum.
E Preduzeti («foretage sig»): preduzmem, preduzme.
T S vremenom može da ošteti srce. Ali uz šetnju i manje soli, možda ni lek neće biti potreban. | Med tiden kan det skade hjertet. Men med gåture og mindre salt bliver medicin måske ikke nødvendig.
C Spørg, om du skal opgive kaffen.
R Moram li da se [odreknem] kafe? | Skal jeg give afkald på kaffen?
A Da li moram da se odreknem kafe? ; A kafa? Moram li da je se odreknem? ; Znači li to da moram da se odreknem kafe?
B «Give afkald på» er odreći se + genitiv.
E Odreći se: odreknem se. Genitiv: kafe.
T Jednu ujutru vam niko neće uzeti. | En om morgenen er der ingen, der tager fra Dem.
C Sig, at det kan du leve med.
R S tim se može [živeti]. | Det kan man leve med.
A S tim može da se živi. ; S tim mogu da živim. ; To je već nešto. S tim se može živeti.
B «Man kan» er se može + grundform. S tim er instrumentalis.
E Se može + grundform: živeti.
Z I te kako. Vidimo se za tri meseca. | I høj grad. Vi ses om tre måneder.
! Nalaz er et fund eller et prøvesvar. I te kako er «og om».

# c1-oprostaj | Rastanak na stanici | Afsked på stationen | Marko | pruga | Marko rejser. I er dus og har været venner længe.
T Ne volim stanice. Uvek neko ostane na peronu. | Jeg kan ikke lide stationer. Der er altid nogen, der bliver tilbage på perronen.
C Sig, at stationer også er til for at modtage folk.
R Ali stanice služe i za [dočeke]. | Men stationer er også til for velkomster.
A Stanice su i za dočeke. ; Ali na stanici se ljudi i dočekuju. ; Na stanicama se ljudi i sreću.
B «Være til for» er služiti za + akkusativ flertal: -e.
E Za + akkusativ flertal: dočeke.
T Lepo od tebe. Obećaj da nećemo postati ljudi koji se čuju samo za rođendan. | Det er pænt af dig. Lov mig, at vi ikke bliver folk, der kun ringer sammen til fødselsdage.
C Lov det, og sig, at du skriver en gang om ugen.
R Obećavam. [Pisaću] ti jednom nedeljno. | Det lover jeg. Jeg skriver til dig en gang om ugen.
A Obećavam! Pisaću ti svake nedelje. ; Važi. Pisaću jednom nedeljno. ; Obećavam, čućemo se jednom nedeljno.
B Futur skrives sammen, og s bliver stående: pisaću. «Om ugen» er nedeljno.
E Pisati bliver i futur til pisaću.
T A ako nemaš o čemu da pišeš? | Og hvis du ikke har noget at skrive om?
C Sig, at du så skriver, at der ikke er noget nyt.
R Onda ću pisati da nema ništa [novo]. | Så skriver jeg, at der ikke er noget nyt.
A Pisaću ti da nema ničeg novog. ; Onda ću ti napisati da nema ništa novo. ; Pisaću da nema ništa novo.
B «Intet nyt» er ništa novo i daglig tale eller ničeg novog i genitiv.
E Ništa novo: intetkøn.
T E, to su najbolja pisma. Ulazim, inače će voz otići bez mene. | Det er de bedste breve. Jeg stiger ind, ellers kører toget uden mig.
C Ønsk ham god rejse, og sig, at han ikke skal se sig tilbage.
R Srećan [put]! I ne osvrći se. | God rejse! Og se dig ikke tilbage.
A Srećan put, i nemoj da se osvrćeš! ; Srećan ti put! Ne osvrći se. ; Lepo putuj, i ne osvrći se!
B «God rejse» er srećan put. Forbud: ne + bydeform af det uafsluttede verbum.
E Srećan put, ordret «lykkelig vej».
Z Osvrnuću se. Jednom. To je dozvoljeno. | Jeg ser mig tilbage. Én gang. Det er tilladt.
! Čujemo se («vi høres ved») er den almindeligste måde at slutte en samtale på.
`),
  ...parseTalks('C1', 'Byen og livet', `
# c1-suprotnosti | Grad protiv sebe | En by imod sig selv | Arhitekta | savamala | En arkitekt viser dig Savamala. I siger Vi.
T Pogledajte: desno palata iz devetnaestog veka, levo stakleni soliter. Šta vidite? | Se: til højre et palæ fra det nittende århundrede, til venstre et højhus af glas. Hvad ser De?
C Sig, at det ser ud, som om to byer skændes.
R Kao da se dva grada [svađaju]. | Som om to byer skændes.
A Izgleda kao da se dva grada svađaju. ; Vidim dva grada koji se svađaju. ; Kao da su ovo dva grada.
B Kao da er «som om». Efter dva står navneordet i en særlig form: grada.
E Kao da + nutid: se svađaju.
T Dobro kažete. A koji pobeđuje? | Det siger De rigtigt. Og hvem vinder?
C Sig, at det afhænger af, hvem der har penge.
R Zavisi od toga [ko] ima novca. | Det afhænger af, hvem der har penge.
A Zavisi ko ima novca. ; To zavisi od toga ko ima para. ; Onaj ko ima novca.
B Zavisi od toga + spørgeord. Den, der har penge, er subjekt: ko.
E Ko er subjekt i den sidste del.
T Nažalost. Mada, ova stara kuća je preživela i bombe i planove. | Desværre. Skønt dette gamle hus har overlevet både bomber og planer.
C Spørg, om det er fredet.
R Da li je [zaštićena]? | Er det fredet?
A Je li zaštićena? ; A da li je kuća zaštićena? ; Da li je pod zaštitom?
B Kuća er hunkøn. «Fredet» er zaštićen, ordret «beskyttet».
E Passiv i hunkøn: zaštićena.
T Na papiru jeste. U praksi je štiti jedna baka koja odbija da se iseli. | På papiret, ja. I praksis beskytter en bedstemor det, der nægter at flytte ud.
C Sig, at den bedstemor fortjener et monument.
R Ta baka zaslužuje [spomenik]! | Den bedstemor fortjener et monument!
A Ta baka je zaslužila spomenik! ; Baka zaslužuje spomenik. ; Toj baki treba podići spomenik!
B «Fortjene» er zaslužiti eller zasluživati + akkusativ.
E Hankøn om ting: akkusativ er som nominativ, spomenik.
Z Ima ga. To je ova kuća. | Det har hun. Det er dette hus.
! Soliter er et højhus, der står for sig selv.

# c1-povratnik | Vratio se posle trideset godina | Hjemme efter tredive år | Gospodin Dragan | knez | En mand er vendt hjem efter tredive år i Canada. I siger Vi.
T Trideset godina sam sanjao ovu ulicu. I sad stojim, a ništa ne prepoznajem. | I tredive år har jeg drømt om denne gade. Og nu står jeg her og genkender intet.
C Spørg, hvad der har ændret sig mest.
R Šta se najviše [promenilo]? | Hvad har ændret sig mest?
A A šta se najviše promenilo? ; Šta je, po vama, najviše drugačije? ; Šta se, po vašem mišljenju, najviše promenilo?
B Šta har intetkøn: promenilo se. Je falder væk efter se.
E Šta er intetkøn: promenilo.
T Ja. Ulica je ista, samo su izlozi drugi. | Mig. Gaden er den samme, det er kun butiksruderne, der er anderledes.
C Spørg, om han fortryder, at han rejste.
R [Kajete] li se što ste otišli? | Fortryder De, at De rejste?
A Da li se kajete što ste otišli? ; Da li vam je žao što ste otišli? ; Da li ste se nekad pokajali što ste otišli?
B «Fortryde» er kajati se. Grunden følger med što.
E Kajati se: kajem se, kajete se.
T Kajem se što se nisam ranije vratio. To nije isto. | Jeg fortryder, at jeg ikke kom hjem før. Det er ikke det samme.
C Spørg, hvad han savner fra Canada.
R A šta vam nedostaje iz [Kanade]? | Og hvad savner De fra Canada?
A A da li vam Kanada nedostaje? ; Šta vam nedostaje iz Kanade? ; A šta vam fali iz Kanade?
B Det, han savner, er subjekt, og han står i dativ: vam. Iz har genitiv.
E Iz + genitiv: iz Kanade.
T Red u redu za hleb. I unuci. Zamislite, tamo sam sanjao ovde, a ovde sanjam tamo. | Orden i brødkøen. Og børnebørnene. Tænk Dem, dér drømte jeg om her, og her drømmer jeg om dér.
C Sig, at man så har to hjem og altid en grund til at rejse.
R Onda imate dve kuće i uvek [razlog] za put. | Så har De to hjem og altid en grund til at rejse.
A Znači, imate dve kuće i uvek razlog za put. ; Imate dva doma i uvek razlog za put. ; Onda uvek imate razlog za put.
B Efter dve står hunkøn som dve kuće. «Grund til» er razlog za + akkusativ.
E Hankøn om ting: razlog ændrer sig ikke i akkusativ.
Z Tako ću reći ženi. Hvala vam, lepo ste to sročili. | Det vil jeg sige til min kone. Tak, det formulerede De smukt.
! Red er både «orden» og «kø»: red u redu er et ordspil.

# c1-sretan-kraj | Kako se uči jezik? | Sådan lærer man et sprog | Ida | kalemegdan-park | Ida vil have dit råd om at lære et sprog. I er dus.
T Priznaj, u čemu je tajna? Ja još brkam padeže. | Indrøm det, hvad er hemmeligheden? Jeg blander stadig kasus sammen.
C Sig, at man lærer et sprog lidt efter lidt, som man drikker varm kaffe.
R Jezik se uči [malo] po malo, kao što se pije vrela kafa. | Et sprog lærer man lidt efter lidt, som man drikker rygende varm kaffe.
A Malo po malo, kao što se pije vrela kafa. ; Jezik se uči polako, kao što se pije vrela kafa. ; Polako, malo po malo.
B «Man lærer» er se uči. «Ligesom» foran en hel sætning er kao što.
E Malo po malo er «lidt efter lidt».
T A kad te neko ispravi? Zar te nije sramota? | Og når nogen retter dig? Skammer du dig ikke?
C Sig, at den, der ikke begår fejl, heller ikke taler.
R Ko ne [greši], taj i ne govori. | Den, der ikke begår fejl, taler heller ikke.
A Ko ne greši, taj ne govori. ; Ne, jer ko ne greši, taj i ne govori. ; Samo ko ćuti ne greši.
B Ordsprogets mønster: ko …, taj …
E Ko …, taj … er «den, der …, han …».
T To ću da zalepim na frižider. Imaš li neku omiljenu reč? | Det hænger jeg på køleskabet. Har du et yndlingsord?
C Sig «polako», og at det er en hel livsfilosofi.
R «Polako». To je cela životna [filozofija]. | «Polako». Det er en hel livsfilosofi.
A Polako! To je čitava životna filozofija. ; Moja omiljena reč je «polako». ; «Polako», jer je to cela filozofija.
B Životni er «livs-» som tillægsord, i hunkøn životna.
E Filozofija er hunkøn: cela životna filozofija.
T Onda, polako, još jedna kafa, i objasni mi genitiv. | Så, stille og roligt, én kaffe til, og forklar mig genitiv.
C Sig, at genitiv er enkel: uden kaffe ingen forklaring.
R Prosto je: bez [kafe] nema objašnjenja. | Det er enkelt: uden kaffe ingen forklaring.
A Jednostavno: bez kafe nema objašnjenja! ; Evo primera: bez kafe nema objašnjenja. ; Genitiv je prost: bez kafe nema objašnjenja.
B To gange genitiv: bez + genitiv og nema + genitiv.
E Bez + genitiv: bez kafe.
Z Dva genitiva u jednoj rečenici! Kelner, još jednu! | To genitiver i én sætning! Tjener, en til!
! Skal noget gå langsomt, rolig eller forsigtigt, er polako altid det rigtige ord.
`),
]
