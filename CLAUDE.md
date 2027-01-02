# Rigatonny – træningsside til italiensk og serbisk

Webside til at træne grammatik, læsning og samtaler. Man vælger sprog (italiensk eller serbisk) og niveau. Den bruges på computer og telefon.
Brugeren er logget ind, siden husker status per område, og den spørger igen om det, brugeren har svært ved.
Al tekst i siden og i dette repo er på dansk.

## Drift

- **Udgivet:** https://talbiwise.github.io/italiensk-traeningshjemmeside/ (GitHub Pages, offentligt repo).
  `.github/workflows/deploy.yml` tester, bygger og udgiver ved hvert push til `main`.
  Netlify blev prøvet og fravalgt, da repoet blev gjort offentligt.
- **Supabase:** projektet `italiano` (ref `htrebopzczgeakcphtqz`, region eu-west-1).
  Adresse og *publishable key* står i `src/lib/supabase.ts`. De må gerne være offentlige,
  fordi Row Level Security sikrer, at hver bruger kun ser sine egne rækker.
  Den hemmelige nøgle (`secret`/`service_role`) må aldrig komme i repoet.
- **Database:** `supabase/schema.sql` er tabellerne `progress` (én række per bruger og øvelse:
  kasse, forfaldsdato, rigtige/forkerte, seneste fejltype) og `attempts` (log over alle svar).
  Skemaet er kørt på projektet som migrationen `create_progress_and_attempts`.
- **Auth:** e-mail og adgangskode. Site URL og Redirect URL i Supabase er sidens adresse.
- Uden Supabase-adgang kører siden i demo-tilstand med `localStorage` (`LocalStore`).

## Stack og struktur

React 19 + Vite + TypeScript, `@supabase/supabase-js`, Vitest, oxlint.

- `src/data/verbs.ts`: 32 verber. Presente, imperfetto, futuro og condizionale er skrevet fuldt ud
  (6 former hver). Passato prossimo dannes af hjælpeverbum + participium; essere-verber accepterer -o/-a og -i/-e.
- `src/data/reflexives.ts`: refleksive verber i hele sætninger (område `riflessivi`, id `rf:...`). Dele: presente,
  passato prossimo, andre tider, med modalverbum (begge pladser godtages) og «hinanden». Svar for presente,
  passato og modalverbum regnes ud fra verbets data; i passato godtages begge køn, når sætningen ikke viser det.
- `src/data/pronouns.ts`, `src/data/prepositions.ts`: hul-øvelser (`___`) med dansk oversættelse og en kort regel.
  Præpositioner: mindst 15 øvelser per præposition (294 lette og 31 tunge, også con og tra/fra; tra og fra godtages begge). Ved hvert svar vises hele sætningen, reglen,
  sammentrækningen (fx dal = da + il), hvad brugerens forkerte præposition ellers bruges til, og «Alt om …»
  (`src/lib/prepFeedback.ts`, bygger på `PREP_RULES`). Under svaret står også reglen bag netop den øvelse med 2–3 andre eksempler
  (`src/data/prepUses.ts`); en ny præpositionsøvelse skal have sit id med dér (testet).
  Tunge præpositioner (senza, sotto, davanti a …) har egne øvelser i `src/data/heavyPrepositions.ts` (del `tunge`, id `pp:h…`).
- Forklaringer (præpositioner, pronominer, refleksive verber) er skrevet til hver enkelt sætning: hvorfor netop dette svar,
  sammentrækning/bøjning, og hvor dansk leder på vildspor. Refleksive: `REFL_EXPLAIN` i `reflexives.ts`. Testet: hver
  forklaring nævner det rigtige svar.
- Pronominer forklares med **akkusativ** og **dativ** (brugerens egne ord), ikke «direkte/indirekte objekt». Det gælder også i samtalerne: sig kasus, spørgsmålet (hvem/hvad?) og ordets køn og tal.
- Hver pronominøvelse har en regel med 2–3 andre eksempler (`src/data/pronounUses.ts`, testet) og en forklaring af brugerens eget svar
  (`src/lib/pronounFeedback.ts`). Emner: akkusativ, dativ, ubundne, refleksive, to pronominer, ne, ci, plads, bydeform, høflig tiltale,
  possessive og faste udtryk. Huskeregel fra brugeren: akkusativ = direkte påvirket, dativ = indirekte påvirket.
  Piacere hører til under dativ, ikke i et særskilt afsnit (brugerens valg 24/12-2026): alle personer, piace/piacciono, grundform, mi piaci og passato prossimo.
  Ved possessive hører artiklen med til svaret (`il mio`), for den er en del af det, der øves. Questo og quello har deres egen lektion i Grammatik på A1 (brugeren sagde til 1/1-2027).
- Artiklen må aldrig stå synligt efter hullet i præpositioner (testet), for så kan man gætte per/con/tra. Den hører med til svaret: `con la`.
- Viser sætningen ikke kønnet, godtages begge: fx dal/dalla dentista (ord på -ista, collega, cliente, insegnante …). Forklaringen siger hvorfor.
- Nye øvelser i et område fordeles på skift mellem delene (`interleaveBy` på `sub`), så man ikke kun får de første i listen.
- `src/lib/items.ts`: bygger alle øvelser. **Id'er må ikke ændres**, for status i databasen er knyttet til dem.
- `src/lib/check.ts`: svartjek. Tjekket ignorerer store/små bogstaver og mellemrum. Accentfejl tæller som fejl.
  Det finder fejltyperne accent, hjælpeverbum, participiets endelse, præposition med/uden artikel og "andet".
- `src/lib/srs.ts`: Leitner-kasser med intervallerne 0, 1, 3, 7, 14, 30 og 60 dage. Ved forkert svar
  kommer øvelsen i kasse 0 og igen senere i samme runde. "Lært" betyder kasse 4 eller højere.
  Forfald regnes i hele dage (`isDue`), så antallet ligger fast fra morgenen.
- `src/lib/goal.ts`: dagligt mål for repetition (`DAILY_GOAL` = 40). Antal gentaget i dag gemmes som `goal:repetition`.
  Når målet er nået, siger forsiden det, og resten venter til de næste dage; man kan altid tage en runde mere.
- `src/lib/store.ts`: lagring i Supabase eller lokalt. `src/lib/outbox.ts` lægger hvert svar i en kø på enheden først og sender det bagefter;
  uden forbindelse bliver det liggende og sendes igen af sig selv, også efter at appen har været lukket. Svar må aldrig gå tabt på en dårlig forbindelse.
- `src/components/`: `Auth`, `Home` (områder og status), `Practice` (øvelse og feedback), `StatsView` (svære øvelser).

Kommandoer: `npm test`, `npm run build`, `npm run lint`, `npm run dev`.
Kør test og build før hvert push.

## Sprog og niveau (bygget januar 2027)

- **Opdeling:** `src/App.tsx` står for login, lagring og valg af sprog og niveau. `src/ItalianApp.tsx` og `src/sr/SerbianApp.tsx` er hvert sit sprog og hentes først, når det er valgt.
  Fælles: runden (`src/lib/useRound.ts`, `Round.tsx`), rammen (`Frame.tsx`), forsidens dele (`HomeParts.tsx`), `Reader`, `Conversation`, `StatsView`, `HeroGallery` og `Flag`.
- **Valget** (`src/lib/levels.ts`, `Choose.tsx`) gemmes i brugerens egen status som `lang:current` og `level:<sprog>`; tallet står i `correct`, så rækkefølgen i listerne må ikke ændres.
  Brugere fra før januar 2027 lærer italiensk og bliver spurgt om niveau én gang.
- **Niveauerne er A0, A1, A2, B1, B2 og C1.** Kun niveauer med indhold kan vælges (italiensk A0–C1, serbisk A0–C1); resten vises som «Kommer senere». Nyt indhold på et niveau: tilføj det i `LANGUAGES`.
- **Niveauet styrer kun det nye.** Dagens repetition tager alt, man er begyndt på i sproget. Forsiden viser det valgte niveau, og man kan kigge tilbage på de lavere.
  Appen foreslår næste niveau, når 70 % er lært (`READY`), men brugeren bestemmer.
- **Italienske øvelsers niveau** regnes ud i `src/data/itemLevels.ts` (tid, del, regel eller kapitel). Det er Claudes forslag. En ny samtale skal have et niveau i `TALK_LEVEL` (testet).
- **Italiensk skal dække det, en lærebog har på hvert niveau** (brugerens ønske 1/1-2027: alt på niveauet, mange samtaler per emne og rigtig hjælp til øvelserne). Emnerne er Claudes udvalg, ikke et officielt pensum:
  - **Grammatik** (`src/data/grammar/<niveau>.ts`, ca. 90 emner, id `gr:<emne>:<nr>`): kort fortalt, højst 4 trin, tabel, eksempler, detaljer og øvelser.
  - **Ordforråd** (`src/data/words/`, ca. 25 ord per tema og 7–13 temaer per niveau fra A2, mindst 12 ord (testet), id `ls:<tema>:<nr>`): hvert ord i en hel sætning.
  - **Lukkede rækker skal være fuldstændige, også i øvelserne** (brugerens ønske 2/1-2027; et udvalg på 12 tal er «slet ikke nok»): tal, ordenstal, ugedage, måneder, personer og alle celler i en bøjningstabel.
    Rækken står i naturlig rækkefølge, og så har hver linje sit eget id foran (`#numeri:3 otto|…`), så status følger ordet. Testet for tal, dage og måneder.
  - Et emne eller tema er en lektion. Den vises, første gang man åbner den (`Lesson.tsx`), og på kortet «Næste lektion» (`src/lib/lessons.ts`), og står altid på hjælpesiden. Den er begyndt, når én øvelse er besvaret; der gemmes ingen markør. Kortet bliver ved lektionen («Fortsæt lektionen»), til alle dens øvelser er prøvet, og nye øvelser tages i rækkefølge (`inOrder`), for en runde tager højst 12 nye.
  - Id'er og rækkefølgen af øvelser må ikke ændres. Nye øvelser tilføjes sidst i emnet.
  - **A0** har også køn, endelser, de fire former (en bog, bogen, bøger, bøgerne) og i, gli, le (brugerens ønske 2/1-2027). Rækkefølgen af lektionerne på A0 står i `A0_ORDER` i `grammar/index.ts` og `words/index.ts`: intet må kræves, før det er forklaret (tillægsordets endelser før farver, verbernes endelser før de første verber).
  - **Lytning** (`src/data/listening/<niveau>.ts`, 40 grupper med 10 sætninger fra A0 til C1, område `ascolto`, id `la:<gruppe>:<nr>`; brugerens ønske 2/1-2027: på alle niveauer): man hører en sætning og skriver den. Tegn og store bogstaver tæller ikke (`typed` i `check.ts`), tal må skrives med cifre.
    Teksten vises først efter svaret. Kan man ikke lytte, får man den danske sætning og oversætter den. Lyder to former ens, skal sætningen vise, hvilken det er.
    Andre svar godtages kun, når de lyder ens (tal med cifre, tv/tivù), ikke en anden endelse end den, der blev sagt.
  - Brugeren vil ikke spørges, før nye tekster og øvelser lægges ind i appen (2/1-2027). Nyt design spørges der stadig om.
  - Områder uden øvelser på det viste niveau vises ikke på forsiden.
- Hvert sprog har sit eget dagsmål: italiensk 40, serbisk 20 (`goal:repetition:sr`).
- **Den daglige Palermo-opgave** skal se bort fra rækker, der begynder med `sr:`, `lang:` og `level:`, og fra `goal:repetition:sr`.

### Serbisk (`src/sr/`)

- **Alle id'er begynder med `sr:`** og må ikke ændres. Ekavisk, som i Beograd. Øvelserne skrives med latinske bogstaver; den kyrilliske udgave regnes ud (`script.ts`) og vises under svaret.
  Begge alfabeter godtages, undtagen når opgaven er at læse kyrillisk. Manglende tegn (č, ć, đ, š, ž) er en fejl, som accenter på italiensk.
- A0: bogstaver og lyde, de første ord (hilsner, tal, køn, spørgeord), at være (alle dele har en lektion i `units/intro.ts`), og 21 lektioner mere (også «et hus, huset», flertal, de første fire endelser, klokken, måneder, vejr, krop og tøj; brugerens ønske 2/1-2027), 38 samtaler og 8 små historier om Ida og Marko.
- **Lytning** (`src/sr/listening.ts` og `src/sr/listening/<niveau>.ts`, område `slusanje`, id `sr:la:<gruppe>:<nr>`; brugerens ønske 2/1-2027): som på italiensk, 5 grupper med 10 sætninger på A1–C1. Et forkert svar vises ord for ord med grønt og rødt, og ordene står med dansk under svaret. Kan to sætninger lyde ens, skal sætningen vise, hvilken det er.
- Nye serbiske tekster og øvelser udgives uden at spørge (brugeren 2/1-2027). Nyt design spørges der stadig om.
- **Hele rækker, ikke et udvalg** (brugerens ønske 2/1-2027: «slet ikke nok til at lære at tælle»): tal, ugedage, måneder, personer og bøjninger skal stå fuldstændigt i lektionen og øves (testet for tal, dage, måneder og at være). Ekstra lister i en lektion skrives med linjen `L` i formatet.
  Emnerne er holdt op mod pensum fra universiteterne i Novi Sad og Banja Luka (A1–B2) og en niveauopdelt grammatik (A1–C1). Derfor begynder perfekt og instrumentalis på A1 og kondicional på A2 i korte lektioner (`…-prvi`).
- **Kyrillisk** (`src/sr/cyrillic.ts`, id `sr:cy:<del>:<nr>`): små bogstaver på A0, skilte på A1, beskeder på A2 og overskrifter på B1.
- «Øv alle» tager kun nye øvelser fra lektioner, man har åbnet, og kortet «Næste lektion» bliver ved lektionen, til alle øvelser er prøvet.
- Forsiden hilser uden navn, for flere bruger den serbiske del. Den anden i en samtale må ikke tale til brugeren som mand eller kvinde.
- A1: 32 lektioner (nutid, modalverber, akkusativ, lokativ, genitiv, vokativ, flertal, pronominer, klokken, temaer med ord), 32 samtaler og «Ida i novi stan» i 6 kapitler. Mest nutid, med en kort lektion om perfekt; resten af perfekt og futur hører til A2.
- A2: 26 lektioner (perfekt, futur, bydeform, aspekt, dativ, instrumentalis, lokativ, genitiv flertal, tillægsord i kasus, sammenligning, rækkefølgen af de små ord), 32 samtaler og «Pismo iz lifta» i 6 kapitler. Datid i «jeg»-form røber kønnet, så svarene i samtalerne bruger «vi», nutid eller fremtid.
- B1: 25 lektioner (aspekt i fortællinger, kondicional, bevægelsesverber, se som «man», svoj/sebe, koji, ako/kad/da, tidssætninger, indirekte tale, rektion, samletal og ordforråd), 32 samtaler og «Knjižara na uglu» i 6 kapitler (ca. 300–370 ord).
- B2: 27 lektioner (passiv, futur II, formerne på -ći og -vši, «skulle have», prefikser, -ivati, årsag og formål, smatrati, tal i kasus, konnektorer, indirekte tale, små ord som baš og ma, aorist til læsning, orddannelse og ordforråd), 30 samtaler og «Vasina harmonika» i 6 kapitler. Serbisk B2 og op er skrevet uden kontrol fra en, der har sproget som modersmål; sig det til brugeren.
- C1: 22 lektioner (førdatid, imperfekt til læsning, modale nuancer, rektion, sammensatte præpositioner, kontorsprog, argumentation, ordstilling, register, kollokationer, ijekavisk, kroatiske ord, ordsprog og ordforråd), 30 samtaler og «Koverat bez marke» i 6 kapitler (ca. 420–600 ord). Brevet i historien er med vilje på ijekavisk.
- Skal man vælge mellem to verber (aspekt), skrives grundformen `<čitati eller pročitati=pročitati`, så opgaven viser valget og ikke svaret.
- **Kontrol af nye niveauer:** ordformerne i `src/sr/lex/<niveau>.ts` er lavet ud fra en bøjningsordbog, og kasus efter præposition er slået op samme sted. Værktøjet ligger i projektets filer, `noter/serbisk-vaerktoej/`, ikke i repoet.
- **Samtaler** (brugerens ønske 1/1-2027: mange, som i en lærebog, ikke 3 eller 12): de står som tekst i `src/sr/talks/<niveau>.ts`, samlet i emner, og formatet er forklaret i `src/sr/dsl.ts`.
  Alle skal kunne ses på forsiden under emnerne, og kortet «Næste samtale» har et link til dem. Brugerens svar skal passe uanset køn.
  Længden følger samme mål som på italiensk (A0 10, A1 12, A2 14, B1 16, B2 18 og C1 20 svar). Forlænget indtil nu: A0, A1 og første halvdel af A2. Den anden skal reagere på det, brugeren lige har sagt.
  Billedet vælges i lageret `src/sr/pool.ts` (filer `lager-<nøgle>.webp`), som også kan bruges i historierne.
- **Lektioner:** `src/sr/units/<niveau>.ts` er lærebogens lektioner (forklaring, trin, tabel, eksempler, detaljer og øvelser eller et tema med ord). De vises første gang, man åbner dem,
  på kortet «Næste lektion», i hjælpen før svaret (svaret erstattes af «?» i tabellen) og på hjælpesiden. Øvelser med et ord i grundform viser grundformen under opgaven.
  Verberne står i `src/sr/verbs.ts`; står et verbum dér, kommer bøjningen selv under svaret. Nye historier skrives i `src/sr/stories/<niveau>.ts`.
- I historierne skal hvert ord have en forklaring med grundform (`words`, testet), 4 nøgleord per kapitel, og hver replik står på sin egen linje (`\n`).
- **Sproget skal lyde naturligt** (brugerens ønske). Ingen med serbisk som modersmål læser det igennem, så: korte, almindelige sætninger, slå ordformerne op i en ordliste (UniMorph hbs, hyppighedsliste fra undertekster),
  sammenlign vendinger med tekster skrevet af serbere, og skriv om ved tvivl. Ti og Vi må ikke blandes i samme samtale.
- **Billederne skal være fra Serbien** (brugerens ønske), rigtige fotos (`photos.ts`, filer i `src/assets/photos/sr/`). Open Images' liste søgt på «Belgrade», «Beograd» og «Serbia» gav de fleste (CC BY 2.0);
  filerne kan hentes fra `open-images-dataset.s3.amazonaws.com/<train|validation|test>/<id>.jpg`, når Flickr afviser. Siderne bag galleriet er fundet via sproglinket på italiensk Wikipedia, ikke åbnet.
- **Hjælpen skal kunne bruges af en, der ikke kender ordene endnu** (brugerens ønske 1/1-2027). `src/sr/lexicon.ts` er ordlisten (form, dansk, grundform; filer i `src/sr/lex/`).
  Alle ord i øvelserne og svarene skal stå der (testet), for hjælpen viser dem med dansk. Hvert svar i en samtale har `build`: hvordan sætningen er bygget.
  I samtaler går hjælpen fra ordene til de første bogstaver og til sidst «Vis forslaget»; i øvelser kan man trykke «Jeg ved det ikke, vis svaret», og så tæller den som ikke kunnet og kommer igen.
- Der er ingen huskeregler til serbisk endnu. Spørg, før de laves.

## Læringsmetode (aftalt med brugeren)

Grundprincipper:

- Brugeren skriver selv svaret. Der er ingen multiple choice.
- Gentagelse med stigende mellemrum.
- Rettelse med det samme: det rigtige svar, en kort regel og fejltypen.
- Korte daglige runder.

Forskningen, der er læst, og hvad den betyder:

- **Pan m.fl. 2024 (Learning and Instruction)** og **Pan m.fl. 2019 (J. Educ. Psych.)**: Blandede tider gav
  bedre bøjning en uge senere end én tid ad gangen (d ≈ 0,5). Opstillingen var en kort introduktion til
  reglerne efterfulgt af blandede sætningsøvelser med hul. At blande allerede under introduktionen var skadeligt.
  Deltagerne syntes selv, at blandet øvelse var sværere og gav mindre, selv om den gav mest.
- **Pan m.fl. 2019b (JARMAC)**: Når reglerne læres, skal tiderne vises side om side i fast rækkefølge.
  Når der øves, skal rækkefølgen være tilfældig. Ren tilfældighed alene eller fast vekslen alene virkede ikke.
- **Serrano 2022 (SSLLT)**: Flere sessioner er bedre end én. For produktion af grammatiske former er korte
  pauser (1–3½ dag) lige så gode eller bedre end 7 dage.
- **Nikouee & Oba 2025 (TESL Canada)**: Skriftlige sætninger med hul og mundtlige øvelser gav samme
  præcision, men mundtlig øvelse gav mere flydende tale.
- **Sato & McDonough 2019 (SSLA, kun sammendrag)**: Kendskab til reglen hjælper i starten.
  Rigtige svar under øvelsen hænger sammen med fremgang.
- Ikke læst (blokeret eller betalingsmur): Schenck 2020, Gao & Ma 2019, Kim & Webb 2022, metaanalysen
  i Educational Psychology Review om spaced retrieval.

Plan for verberne (bygget):

1. **Ny tid:** først en kort introduktion med regel, eksempler og bøjningsskema, vist side om side med de
   tider, brugeren allerede kender. Derefter én kort runde med bøjningsskemaet.
2. **Hovedtræning:** dansk sætning plus italiensk sætning med hul, hvor brugeren skriver verbet.
   Tiden står altid på opgaven. Sætningerne er neutrale og uden subjektpronomen (personen fremgår af den
   danske sætning). Planen er cirka 3–4 sætninger per verbum og tid.
3. **Bland med det samme:** efter introduktionen blandes den nye tid med de kendte tider i tilfældig
   rækkefølge, også i "Dagens repetition".
4. **Bøjningsskemaet** er kun opvarmning. Det indgår ikke i den daglige repetition. Status bygger på sætningerne.
5. **Siden skal sige det ligeud:** blandet øvelse føles sværere, men giver mere.
6. **Måske senere:** mundtlige svar med mikrofon.

Status: bygget. Flowet er:
- Forsiden viser tiderne. En tid, der ikke er startet, åbner `TenseView` med regler og skemaer side om side
  (`src/data/tenses.ts`), derefter "Opvarmning: bøjningsskema" (10 former af almindelige verber, tæller ikke
  i status) eller "Spring over – jeg kender tiden".
- Når opvarmningen er færdig, eller der springes over, gemmes rækken `intro:<tid>`. Så er tiden "introduceret".
- "Øv verber (blandet)" og "Dagens repetition" bruger kun sætninger (`vs:verbum:tid:nr`) fra introducerede
  tider, blandet på skift mellem tiderne (`roundRobin` i `srs.ts`).
- Forkerte svar kommer igen højst 2 gange per runde.
- Bøjningsskema-id'erne (`v:verbum:tid:person`) bruges kun til opvarmning.

## Principper fra brugerens rettelser

Gælder alle nye og gamle øvelser, samtaler og kapitler. Når brugeren retter noget: find princippet, ret alle sætninger af samme slags,
og skriv princippet her, hvis det er nyt.

1. **Er det «forkerte» svar også rigtigt?** Tjek det, før en øvelse udgives, og godtag det, folk faktisk siger:
   dal/dalla dentista, tra/fra, esco per/a comprare, nel/sul libro, sul/nel giornale, a/con le righe.
   Skriver brugeren en anden godtaget form end den første, vises den første også øverst i svaret (`alsoRight`): senza te er rigtigt, men senza di te er mest almindeligt.
2. **Sig, hvad der afgør præpositionen.** Er det verbet, så begynd med det: scrivere a qualcuno, aiutare qualcuno a fare, partire per.
   Modtageren står i dativ (do un regalo a mia sorella). Giveren står med da: ho ricevuto un regalo da mia sorella. Stil de to retninger op mod hinanden (`GIVE_PAIR`).
3. **Ved undtagelser får den almindelige regel først ret:** landsdele tager normalt in (andiamo in Sicilia), men partire tager per.
   In treno er reglen, men con il treno delle otto, fordi delle otto siger hvilket. Skriver brugeren reglens svar, så begynd med, at det er rigtigt tænkt (`wrong`), og peg på ordet, der ændrer det.
4. **Forklaringen af brugerens eget svar skal passe til netop den sætning.** Den må ikke udelade den brug, der ligner mest
   (a foran grundform, su om avis og internet), og må ikke være så bred, at den også passer på sætningen
   («noget, der skal gøres» om da passede også på traslocare).
   Den må heller ikke lave en regel, der er for snæver: su = «om» står ikke kun efter navneord (leggo qualcosa su Palermo). Brug feltet `wrong` til en særlig note, og vis gerne, hvad svaret ville betyde.
5. **Afslør ikke svaret:** ingen artikel synlig efter hullet, og nævn den kun i svaret.
6. **Sig, når der er to præpositioner:** conto su di te, men conto su Marco. Svaret linker til afsnittet «To præpositioner i træk» (`hasDoublePrep`).
7. **Pronominer:** forklar med akkusativ og dativ.
8. **Ordvalg:** ét fagord for samme ting i hele appen (testet): «præposition», ikke «forholdsord»; «verbum», ikke «udsagnsord»;
   «grundform», ikke «infinitiv»; «presente» om den italienske tid, ikke «nutid»; navneord, tillægsord, pronomen og bydeform. Brug genitiv (di), dativ (a) og agens (da), når de afgør præpositionen.
9. **To verber med samme betydning, der styrer forskelligt, stilles op mod hinanden** med hele sætninger, også med pronomen:
   telefono a Giulia / le telefono, men chiamo Giulia / la chiamo. En parentes er ikke nok. Parrene står i `src/data/verbPairs.ts` og vises under svaret.
   Det gælder også agens: i passiv altid da (scritto da Elena), men ved fare + grundform + en ting oftest a (faccio riparare la bici a Marco, dativ);
   da er også muligt dér, især når a kan misforstås (`AGENT_PAIR`). Skriv derfor «i passiv», når en regel siger, at agens står med da.
10. **Forklar det, der skal vælges i hullet, ikke det, der er givet.** Prendi___! handler om, hvorfor il pane giver lo (il = hankøn ental),
   ikke om at pronomenet hæftes på. Det gælder forklaringen, reglen, eksemplerne og linket til hjælpesiden (`help` i `pronounUses.ts`). Pladsen
   forklares kun, når brugeren selv skriver hele formen (dillo, non comprarlo). Testet.
11. **Er svaret et bøjet verbum, så vis bøjningen og sig, hvem der er subjekt.** Ti ringrazio: verbet følger io (underforstået), ikke ti,
   som er den, der bliver takket. Skriv det udeladte subjekt i parentes: (io) ti ringrazio. Gælder også læseøvelserne: `explain` og `conj` på øvelsen (tid, person 0–5 og seks former). Testet, så nye kapitler skal have det med.
12. **Er noget af svaret rigtigt, skal det ses med det samme.** `src/lib/partial.ts` deler svaret op: grønt på det rigtige, rødt på resten,
   og øverst i svaret «✓ Rigtigt: præpositionen di» og «✗ Ret: artiklen la mangler». Det gælder alle områder. Øvelsen tæller stadig som forkert, så den kommer igen.
13. **«Mellem» om tid kan være to ting.** Hele perioden fra start til slut er da … a (dalle otto alle dodici), et tidspunkt et sted imellem er tra … e
   (tra le otto e le dodici). Den danske sætning skal vise, hvad der menes. Alle svar om perioder og tidsrum forklarer da over for tra, også når svaret er
   rigtigt: boksene «Da eller tra om tid?» og «Da, tra eller per om tid?» i `src/data/verbPairs.ts`. Nye øvelser om tid skal have deres id dér (testet).
   Nævnes kun starten, er sammenligningen en anden: da + tidspunkt (da domani, «fra») over for tra + et stykke tid (tra due giorni, «om»). Begge kan handle om fremtiden,
   så skriv aldrig, at kun tra gør det («Da eller tra om fremtiden?»). Sammenligningerne af da og tra vises også på hjælpesiden under både da og tra (`DA_TRA_PAIRS`).
   Det samme gælder steder: da … a er fra ét sted til et andet, tra … e er imellem to («Da eller tra om steder?»). Italiensk fra betyder tra, ikke dansk «fra».
   Skal der artikel efter tra, siger forklaringen, hvordan man ser det (tra la banca e **il** bar; bestemte personer og ting); er der ingen, siger den hvorfor.
14. **Hjælpen skal kunne findes, før man svarer, på alle spørgsmål.** «Vis hjælp» ved siden af området folder den relevante regel eller sammenligning ud under
   opgaven (`src/lib/hint.ts`, `HintBox.tsx`), og det skrevne bliver stående. Hjælpen må ikke afsløre svaret: præpositioner vises som et tema med flere
   muligheder (`src/data/prepThemes.ts`), pronominer med trin og tabel, verber med et andet verbum som mønster, ord og samtaler med de første bogstaver, når man
   beder om dem. **Hjælpen skal kunne bruges af en, der ikke kender ordene** (brugerens ønske 1/1-2027): alle ord i sætningen vises med dansk, undtagen svaret. De slås op i `src/lib/wordHelp.ts`,
   som samler ord fra hele appen; mangler et ord, tilføjes det i `src/data/wordList.ts` (testet). Med «Jeg ved det ikke, vis svaret» tæller øvelsen som ikke kunnet og kommer igen. Før svaret åbner hjælpesiden øverst i området, efter svaret ved det rigtige afsnit. En ny brug i `prepUses.ts` skal have et tema (testet).
15. **Er det forkerte svar et rigtigt ord, så forklar forskellen.** Skriver brugeren frutta for frutto, er «der skal stå o, ikke a» ikke nok: sig, hvad frutta betyder,
   og stil ordene op mod hinanden med hver sit eksempel. Boksene står i `src/data/wordPairs.ts`, knyttet til nøgleordets grundform (`lemmas`), så de følger med,
   når ordet kommer igen i et nyt kapitel. Vises også ved rigtigt svar. Ved hvert nyt nøgleord: findes der et ord, der ligner (sogno/sonno), eller som dansk ikke
   skelner fra (soffitta/soffitto, in ritardo/tardi)? Så tilføj et par. Er det andet ord også rigtigt i sætningen (coda for fila), så godtag det.
   Skal svaret stå i flertal, skal `explain` sige, hvad i sætningen der viser det.
16. **Er tallet forskelligt på dansk og italiensk, så sig hvorfor.** Trappen er ental, men le scale er flertal, og la gente er ental, selv om dansk siger «folk».
   Ordene står i `src/data/numberNotes.ts`; forklaringen kommer selv frem i alle øvelser, hvor ordet står i sætningen, og listen vises på hjælpesiden.
   Bruger en ny øvelse et nyt ord af den slags, så tilføj det dér.
17. **Reglen, eksemplerne og linket skal passe til det svar, brugeren skrev,** når flere præpositioner godtages. Esco a comprare får reglen om a efter bevægelse,
   ikke den om per («for at»). `ALT` i `prepUses.ts` peger på den rigtige regel; mangler den, står der «Regel for «per»».
   Hjælpesiden har én kompakt, alfabetisk tabel med 100 verber foran et andet verbum og deres præposition (a, di, per, da, in, con eller ingen; brugerens ønske 27/12-2026):
   `src/data/infinitiveVerbs.ts`. Øvelser med præposition + grundform linker til den. Tabellen er Claudes udvalg, ikke en frekvensliste.
   Hvert verbum har en kategori som huskehjælp (brugerens ønske), og tabellen kan vises alfabetisk eller efter kategori. Undtagelser fra kategoriens præposition markeres selv (`isException`).
   Huskereglen er brugerens egen korte version (`VERB_RULE`): a ved bevægelse, begynde, fortsætte, lære, prøve og hjælpe; intet ved kunne, skulle og ville; ellers di; per er «for at», og da står efter qualcosa og niente. Hav kun denne ene regel.
   Den kan åbnes med ét tryk på «Huskeregel» før svaret i alle øvelser med præposition + grundform (brugerens ønske), men når undtagelsen er svaret, advarer den kun om, at provare og cercare er forskellige (`revealsTip`).
18. **Få huskeregler** (brugerens valg 27/12-2026, da 51 var alt for mange): 15 korte regler plus `VERB_RULE`, i alt 16. Lav ikke en ny uden at spørge; ret hellere en af dem, der er.
   Præpositioner vælges efter, hvad der står efter hullet: person, verbum (`VERB_RULE`: a, intet, di, per, da), sted, tid og ting. Pronominer har fem (kasus med piacere, to sammen, ne/ci, io/me, il mio),
   refleksive verber én (bruges også blandt pronominerne) og verberne én per tid. Alt det sjældne (alder, «større end», farcela, tunge præpositioner …) står kun i svarets forklaring.
   Tid med brugerens egne ord: da = periode, der stadig er i gang; per = afsluttet eller afgrænset periode.
   Knappen «Huskeregel» står før og efter svaret, men kun hvor reglen holder (`memoryRule` i `src/data/memoryRules.ts`, `RuleBox.tsx`, testet); ellers vises den slet ikke: a casa, al cinema, in ufficio,
   faste udtryk, uregelmæssig presente, læsning og samtaler. Reglen stiller muligheder op og røber ikke svaret: eksemplerne må ikke selv være en øvelse (testet). Alle 16 skal stå under «Alle huskeregler» på hjælpesiderne.

## Hjælpesider (altid tilgængelige)

**Pædagogisk først (brugerens ønske 23/12-2026).** Hvert afsnit om pronominer og præpositioner
begynder med «kort fortalt» i almindeligt sprog, derefter højst 4 trin («Sådan gør du») og få eksempler med dansk. Undtagelser og detaljer
foldes ud. Fagord må gerne bruges, men skal forklares. Højst én ny ting per punkt, og altid et eksempel. Skriv altid med egne ord.
Vi siger **bundne** (mi, ti, lo) og **ubundne** (io, me, te) pronominer.

- Én hjælpeside per område: verber, refleksive verber, pronominer, præpositioner. Den åbnes med "Hjælp" i toppen, ved hvert område
  på forsiden og i hver øvelse. Ved forkert svar står der "Se hjælpesiden", som åbner det rigtige område
  (verber: ved den rigtige tid). Siden lægger sig oven på, så en igangværende runde ikke mistes.
- Verbesiden: tiderne, 50 uregelmæssige verber og verber med essere. Verbelister står i tabeller med
  grundform, participium og dansk betydning (de 50 også med hjælpeverbum).
- Pronominsiden (`src/data/pronounGuide.ts`): et afsnit per emne, akkusativ mod dativ og tabeller over verber med dativ (verbum, eksempel, dansk). Tabeller og tekster nævner altid «den» og «det» sammen med «ham» og «hende». Efter et svar åbner linket ved det rigtige afsnit.
- Præpositionssiden (`src/data/prepositionGuide.ts`): grundregler (genitiv = di, dativ = a, agens = da), sammentrækninger, ét afsnit per præposition
  (brug, eksempler, faste udtryk, tillægsord), par der ligner hinanden, og tunge og sammensatte præpositioner. Efter et svar åbner linket ved den rigtige præposition.
  Regler og eksempler skrives med egne ord.
- Data i `src/data/reference.ts`, visning i `src/components/Reference.tsx`.
- De 50 verber er Claudes udvalg af almindelige uregelmæssige verber, ikke en bestemt frekvensliste.

## Læsning: noveller (bygget)

- Nyt område efter verbeøvelserne: små noveller med historier, som Claude skriver til brugeren.
  Det skal ikke være korte læsetekster.
- Niveau til at starte med: A2–B1 på den europæiske skala (CEFR: A1–A2 begynder, B1–B2 selvstændig, C1–C2 avanceret).
  Der skal kunne vælges mellem flere sværhedsgrader.
- Bygget efter forslag, som brugeren sagde ja til (december 2026):
  - Serierne på A0, A1, B2 og C1 står i `src/data/novelle/` (6 kapitler på hvert af de fire niveauer) i et kort tekstformat (`types.ts`) med grundformen ved hvert ord. På A0 og A1 skal alle ord have en forklaring (testet).
  - `src/data/stories.ts`: én serie per niveau med samme personer. A2 «Una nuova vita a Bologna» (3 kapitler,
    ca. 300 ord), B1 «Il segreto di Villa Rosa» (3 kapitler, ca. 500 ord). Flere kapitler/serier tilføjes sidst.
  - 6 nøgleord per kapitel, mindst 3 gange i kapitlet; mindst halvdelen kommer igen i næste kapitel (testet).
  - Tryk på et ord giver dansk betydning (`Reader.tsx`). Nøgleord er fremhævet. Er ordet bøjet, vises grundformen også (brugerens ønske): vuota → vuoto,
    hanno portato via → portare via, arance → l’arancia. Grundformerne står i `src/data/lemmas.ts`. Hvert ord i `glosses` skal stå dér, enten i `LIST` med grundform
    eller i `BASE_FORMS`, hvis det allerede er i grundform (testet).
  - «Oversæt» efter hvert afsnit åbner hele kapitlet med italiensk og dansk afsnit for afsnit (som hjælpesiden).
    Hvert kapitel har `translations` med ét dansk afsnit per afsnit (testet).
  - Mindst ét billede skal vise det, historien handler om: handler den om mandelfrugter, skal man se mandelfrugterne, ikke kun kirken ved siden af (brugerens ønske).
    Findes der intet frit foto af det, så vælg et andet emne.
  - Billeder i teksten (brugerens ønske): mindst 2 per kapitel (testet), `photos: [{ key, after }]`, hvor `after` er antal afsnit før billedet.
    Lageret er `src/data/storyPhotos.ts` med filer i `src/assets/photos/storie/`. Fotografen står under billedet, eller «Lavet med AI».
    Billedet skal passe til det afsnit, det står ved, og må ikke røbe noget, der først sker senere.
    Bestemte retter og steder skal ligne det virkelige: brug helst et rigtigt foto (Open Images eller Wikimedia Commons; Commons svarer tit 429, så hent
    500px-udgaven med pauser). Er det AI, så se først på rigtige fotos af det, og sammenlign, før det udgives (orata er en høj, oval fisk med guldbånd mellem øjnene).
  - Spørgsmål til handlingen med «Vis svar» (tæller ikke i status).
  - Efter kapitlet: nøgleordene i nye sætninger med hul (område `letture`, id `lw:<kapitel>:<nr>`), derefter
    i den daglige repetition. Læst kapitel gemmes som markør-rækken `read:<kapitel>`.
  - Kapitlernes længde er Claudes bud, ikke et tal fra forskningen.

Forskning om historier og ordindlæring (læst december 2026):

- **Webb, Uchihara & Yanagisawa 2023 (Language Teaching, metaanalyse, 24 studier, læst i fuld tekst):** Ved at læse
  alene lærer man kun ca. 15–17 % af de nye ord (målt efter en tid). Fortællende tekster giver mere end faglige
  tekster, og tekster skrevet til sprogelever giver mere end tekster til modersmålstalere. Læsning fordelt over
  flere sessioner giver bedre hukommelse end én session. Læsning, lytning og læsning med lyd giver omtrent det samme.
- **Yanagisawa & Webb 2021 (SSLA, "ILH Plus", 42 studier, læst i fuld tekst):** Det, der giver mest, er at have
  brug for ordet, at vurdere hvordan det bruges, og især selv at bruge ordene i egne sætninger eller en sammenhængende
  tekst. Hvert ekstra møde med ordet hjælper. At slå ord op selv (ordbog) gav dårligere hukommelse end at få
  forklaringen givet.
- **Yanagisawa, Webb & Uchihara 2020 (SSLA, metaanalyse om ordforklaringer, kun sammendrag):** Tekst med
  ordforklaringer gav mere end uden (45 % mod 27 % straks, 33 % mod 20 % senere). Forklaring på modersmålet
  virkede bedre end på målsproget.
- **Kontekstvariation (SSLA, kun sammendrag):** Ord mødt i forskellige slags tekster huskedes bedre, men kun for
  elever med større ordforråd; for svagere elever kunne det skade.
- **Waring & Takaki 2003, Brown m.fl. 2008, Hu & Nation 2000 (kun sammendrag og omtale, fuld tekst blokeret):**
  Én bog alene giver få nye ord; der skal læses meget. Teksten skal være næsten helt kendt (Hu & Nation: de fleste
  skulle kende ca. 98 % af ordene; en replikation fra 2023 kunne ikke genfinde tallet præcist).
- **Serier med samme personer (små studier, kun omtale):** Ord gentages mere på tværs af kapitler, men
  gentagelsen kan mest være navne, så nøgleordene skal gentages med vilje.

## Samtaler (hverdagen i Palermo)

- Område `dialoghi`, 111 samtaler fra A0 til C1, visning i `src/components/Conversation.tsx`. De første 8 står i `src/data/talks/first.ts`, resten i `src/data/talks/<niveau>.ts` i et kort tekstformat, forklaret i `talks/types.ts`.
- **Samtalerne skal være lange** (brugerens ønske 2/1-2027: 4-6 replikker er «alt for korte»). Claudes mål for begge sprog: A0 10, A1 12, A2 14, B1 16, B2 18 og C1 20 svar fra brugeren.
  De skal have et rigtigt forløb: åbning, et emne, der udvikler sig, et lille problem eller en overraskelse, og en afslutning. Den anden reagerer på svaret og fortæller også selv, og brugeren stiller selv spørgsmål.
  En replik, der sættes ind senere, skal have sit eget nummer (`#7 ` forrest, på serbisk `T #7 …`), så øvelsernes id'er og status ikke flytter sig (`turnNumbers`). Numre må ikke genbruges.
  Går man fra en samtale, huskes svarene på enheden, til den er færdig (`src/lib/talkDraft.ts`).
  Nye samtaler skal stå under et emne i `TALK_TOPICS` (testet) og vælge et billede i `TALK_PHOTOS` (`photos.ts`, filer `tema-<nøgle>.webp`).
- Hvert svar har `help`: ordene med dansk og gerne `build`, hvordan sætningen er bygget. På A0 og A1 skal alle ord i svaret være med (testet).
- Først spilles samtalen: den anden taler, og brugeren skriver selv hele svaret ud fra en dansk besked. `src/lib/reply.ts`
  sammenligner med kendte svar. Et ukendt svar kaldes ikke forkert, men vises ved siden af forslaget. Tæller ikke i status.
- Derefter øves ét hul fra hvert svar (id `dl:<samtale>:<nr>`), også i den daglige repetition. Gennemført samtale gemmes som `talk:<samtale>`.
- Runden lige efter samtalen har højst 10 svar; resten kommer som nye bagefter (`src/lib/talkItems.ts`, begge sprog). Er en samtale blevet længere, siden den blev gennemført, øves de nye replikker først, når den er gennemført igen.
- Svarene er skrevet, så de passer uanset brugerens køn. Ruter, priser og tider må ikke stå som fakta uden at være tjekket.

## Palermo-serien (daglig planlagt opgave)

Brugeren skal snart bo 4 uger i Palermo. En planlagt opgave skriver hver morgen kl. 6:45 (dansk tid) et nyt kapitel
til «Storie di Palermo» i `src/data/palermo.ts` (id `palermo-<ÅÅÅÅ-MM-DD>`, flere samme dag med `-2`, `-3` …; nyeste sidst).

- **Historier på B1, skrevet på bestilling,** ligger i `src/data/palermoB1.ts` (id `b1-palermo-<nr>`), så den daglige serie er uberørt: de tæller ikke som «nyeste kapitel»,
  og nøgleordene følger ikke derfra. Men emner og fotos dér må heller ikke gentages: Monreale, figentræet i Orto Botanico og kapucinernes katakomber er brugt.
  Mumierne er mennesker: vis dem nænsomt, og brug ikke billeder af børnene (Claudes valg).
- **Kun brugerens egne svar:** Supabase læses kun (ingen skrivning), og altid med `where user_id = '<brugerens id>'`.
  Id'et står i opgavens prompt, ikke her. Andre brugeres data må aldrig bruges.
- **Emner:** en blanding af byens historie, seværdigheder og dagligdag (brugerens ønske 24/12-2026).
- **Springes over,** hvis det nyeste Palermo-kapitel ikke er læst endnu (ingen `read:`-række), så kapitlerne ikke hober sig op.
- **Niveau:** start på A2. Gå mod B1, når svarene viser det (fx mindst ca. 80 % rigtige de seneste dage og de forrige
  Palermo-nøgleord mest i kasse 2+). Niveauet står på kapitlet (`level`), og forsiden viser kun kapitler på det viste niveau.
- **Grammatik:** kun tider, der er introduceret (`intro:<tid>`-rækker); presente er altid tilladt.
  Skriv aldrig en sætning i en forkert tid af den grund: kræver den imperfetto (era, aveva, c’era), så brug imperfetto med ordforklaring, eller skriv sætningen om.
  Opgavens egen prompt siger kun «tider, der er introduceret»; undtagelsen her går forud.
  Ord og strukturer, brugeren svarede forkert på dagen før, flettes ind i teksten.
- **Sandt indhold:** virkelige begivenheder, personer og steder i Palermo, tjekket med websøgning. Personerne, der
  oplever det, må gerne være digtede. `facts` siger på dansk, hvad der er sandt og hvad der er digtet; `sources` har links.
  Gentag ikke et emne, der allerede er brugt.
- **Format** som de andre kapitler: 6 nøgleord, hvert mindst 3 gange; mindst halvdelen af forrige Palermo-kapitels
  nøgleord kommer igen; 3 spørgsmål på dansk; én øvelse per nøgleord i samme rækkefølge (verber med `explain` og `conj`, tillægsord med `explain`); dansk oversættelse af hvert afsnit (`translations`); ca. 300 ord (A2) / 500 ord (B1).
- **Billeder:** 2–4 per kapitel fra lageret i `storyPhotos.ts`, mindst ét, der ikke er brugt i serien før. Vælg emne, så der er et rigtigt foto af stedet.
  Lageret dækker bl.a. Cappella Palatina, Monreale, Teatro Massimo, Politeama, la Zisa, San Cataldo, la Martorana, Quattro Canti, Piazza Pretoria,
  Orto Botanico, Mondello, La Cala, Villa Giulia, San Giovanni degli Eremiti, San Domenico, katedralen, posthuset, pupi, cannoli og cassata.
  Et nyt foto kræver licensen CC BY 2.0, CC BY-SA 4.0 (eller friere), fotograf og link. Kald aldrig et billede noget, det ikke viser.
- Kør `npm ci`, `npm test`, `npm run lint`, `npm run build`, commit på dansk til `main`, push og tjek udgivelsen.

## Arbejdsform med brugeren

- Én ting ad gangen og trin for trin, når brugeren selv skal gøre noget (konti, indstillinger).
- Øvelserne og forklaringerne er skrevet af Claude. Brugeren tjekker dem, og fejl rettes, når de findes.

## Udseende

- Altid sort bund (ingen lys tilstand), grønne knapper og links, lys rød til det, der er i gang. Aldrig blå. Enkelt og uden rammer.
- Status og runder vises som rigatoni-rør (`src/components/Tubes.tsx`): grøn = lært/klaret, lys rød = i gang, mørk = ny.
- Skrifter: Bricolage Grotesque (overskrifter og opgaver) og Figtree (tekst), pakket med appen via `@fontsource-variable`.
- Hver øvelse viser øverst, hvilket område den hører til (`AreaTag`), også i dagens repetition. For præpositioner og pronominer vises delen ikke, da den kan afsløre svaret.
- Forsiden: hilsen, dagens repetition, næste samtale og ét område per række, som foldes ud.
- Rejsedatoen sættes af brugeren på forsiden og gemmes i brugerens egen status som `trip:palermo` (`src/lib/trip.ts`), ikke i repoet.
- **Billederne øverst på forsiden** (brugerens ønske): 104 rigtige fotos af bygninger, steder og scener fra Palermo og omegn, også krypter og mumier (ønsket 27/12-2026) (`src/data/heroPhotos.ts`, `HeroGallery.tsx`).
  De skifter selv hvert 8. sekund i tilfældig rækkefølge, kan bladres med fingeren eller pilene, og et tryk åbner en italiensk side om netop det motiv.
  Kun det viste billede og naboerne hentes. Et nyt foto skal have fotograf, licens, kilde og en italiensk side, der er åbnet og læst (`it.wikipedia.org` er tilladt i miljøet,
  men API'et svarer 429, så hent selve siden). Flickr-fotos i fuld størrelse ligger på `live.staticflickr.com`. Fotos af malerier, hvor maleren ikke har været død i 70 år, må ikke bruges.
- Under galleriet bølger det italienske flag (`Flag.tsx`). Områderne har hver sit lille foto. Øvelser og læsning har kun en tynd stribe i flagets farver, så der er ro.
- Alle billeder tager udgangspunkt i Palermo og passer til det, de står ved: hver samtale har sit eget (`TALK_PHOTO`, eller et fra lageret `TALK_PHOTOS`; testet), og hvert område har sit (`AREA_PHOTO`). Slutskærmen følger runden (`endPhoto`): samtalens billede, områdets eller rigatoni ved blandede runder.
- Billeder ligger i `src/assets/photos/`, og `src/data/photos.ts` har kilder. Kun billeder med en licens, der tillader brug i et offentligt repo. Hvor stedet betyder noget, bruges rigtige fotos (Quattro Canti, katedralen, Mondello, Ballarò og en gade); fotograf og ændringer nævnes i `PHOTO_CREDITS` og under «Om billederne». Recraft må gerne forbedre lys og farver ud fra et rigtigt foto, men stedet skal kunne kendes, og ændringen skal nævnes. Resten er lavet med Recraft på brugerens betalte plan; billeder fra gratisplanen må ikke bruges her. AI-billeder må ikke kaldes fotos af bestemte steder.
- Ikonet (`public/ikon-flag-*.png`) er et fotorealistisk pastarør på det italienske flag, lavet med Recraft og valgt af brugeren. Skiftes det, så giv filerne nye navne,
  så browseren ikke viser det gamle. En iPhone beholder det gamle ikon, til siden lægges på hjemmeskærmen igen.
- Udkastet i Claude Design blev godkendt af brugeren, før det blev bygget.

- Alle felter skal have skrift på mindst 16 px, ellers zoomer iPhone ind ved tryk og bliver der, så siden bliver skåret af i venstre side.
- iPhones bjælke over tastaturet dækker de nederste ca. 60 px. «Tjek» og «Svar» skal være fri af den: hold øvelsen tæt, og `src/lib/keyboard.ts` ruller resten, når sætningen er lang.
- Safaris adresselinje svæver over de nederste ca. 75 px. «Næste» skal være fri af den: hold svaret kort (sætningen med svaret vises kun én gang, korte eksempler
  står på én linje med det danske), og `useAboveAddressBar` ruller resten, men aldrig forbi opgaven. Er svaret længere end skærmen, er der luft nok under knappen.

## Oplæsning (brugerens ønske 1/1-2027)

- `src/lib/speech.ts` bruger enhedens egne stemmer (Web Speech API), så nye historier og øvelser kan læses op uden lydfiler. `src/components/Say.tsx` er knappen; brug den til al ny italiensk og serbisk tekst.
- Der læses kun op, når man trykker. **Oplæsning må ikke afsløre svaret:** i øvelser kommer knappen først efter svaret, og i samtaler kan kun den andens replik høres før.
- Historier: hele kapitlet, et afsnit, et ord eller sætningen omkring ordet. «Langsomt» gemmes på enheden (`speech:slow`).
- iPhone har ingen serbisk stemme. Så læser den kroatiske (Lana) op, og hjælpesiden siger det. En serbisk stemme foretrækkes altid, når den findes (Android, Edge).
- Apples robotstemmer (Eddy, Flo, Grandma …) fravælges. En stemme, brugeren selv henter i bedre kvalitet, kan Safari ikke bruge.
- Undgå lookbehind i regulære udtryk: ældre Safari kan ikke læse filen.

## Automatisk opdatering

Hver build skriver `version.json` med et id (commit-sha). `src/lib/update.ts` tjekker den ved sideskift og når appen åbnes igen,
og genindlæser med `?v=<id>` (omgår GitHub Pages' 10-minutters cache af index.html). Aldrig midt i en øvelse; hvert id forsøges kun én gang.
