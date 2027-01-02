import { themes } from './types'

export const WORDS_B2 = themes('B2', [
  {
    id: 'samfund', title: 'Samfund og politik', sub: 'Ord til avisen',
    tip: 'Il sindaco er borgmesteren, og il comune er både kommunen og rådhuset. La regione har meget at sige på Sicilien, som har særligt selvstyre.',
    words: `il governo|regeringen|Regeringen har foreslået en ny lov.|Il ___ ha proposto una nuova legge.|governo
la legge|loven|Loven trådte i kraft i går.|La ___ è entrata in vigore ieri.|legge
il cittadino|borgeren|Borgerne har stemt.|I ___ hanno votato.|cittadini
il sindaco|borgmesteren|Borgmesteren åbnede festen.|Il ___ ha inaugurato la festa.|sindaco
votare|stemme|Hvem har du stemt på?|Per chi hai ___?|votato|Votare per, hvor dansk siger «på».
la disoccupazione|arbejdsløsheden|Arbejdsløsheden er faldet.|La ___ è diminuita.|disoccupazione
la tassa|afgiften, skatten|De har hævet afgiften på affald.|Hanno aumentato la ___ sui rifiuti.|tassa / imposta
il diritto|retten|Alle har ret til uddannelse.|Tutti hanno ___ allo studio.|diritto|Avere diritto a + ting.
la manifestazione|demonstrationen|Demonstrationen begynder på pladsen.|La ___ parte dalla piazza.|manifestazione
affrontare|tackle, tage op|Vi må tage problemet op.|Dobbiamo ___ il problema.|affrontare
la mafia|mafiaen|Dommeren kæmpede mod mafiaen.|Il giudice lottava contro la ___.|mafia
lo sviluppo|udviklingen|Det er godt for byens udvikling.|Fa bene allo ___ della città.|sviluppo
il parlamento|parlamentet|Parlamentet har vedtaget loven.|Il ___ ha approvato la legge.|parlamento
approvare|vedtage, godkende|Projektet er blevet godkendt.|Il progetto è stato ___.|approvato
la maggioranza|flertallet|Flertallet er imod.|La ___ è contraria.|maggioranza
la minoranza|mindretallet|De er i mindretal.|Sono in ___.|minoranza
la cittadinanza|statsborgerskabet|Hun har søgt om statsborgerskab.|Ha chiesto la ___.|cittadinanza
l’immigrazione|indvandringen|Der bliver talt meget om indvandring.|Si parla molto di ___.|immigrazione
l’uguaglianza|ligheden|Loven sikrer lighed.|La legge garantisce l’___.|uguaglianza
la povertà|fattigdommen|Fattigdommen er steget.|La ___ è aumentata.|povertà
il volontario|den frivillige|De frivillige deler mad ud.|I ___ distribuiscono il cibo.|volontari
la beneficenza|velgørenheden|Det er en koncert til velgørenhed.|È un concerto di ___.|beneficenza
il dibattito|debatten|Debatten varede tre timer.|Il ___ è durato tre ore.|dibattito
la crisi|krisen|Krisen ramte især de unge.|La ___ ha colpito soprattutto i giovani.|crisi|Ens i ental og flertal: le crisi.`,
  },
  {
    id: 'oekonomi', title: 'Arbejde og økonomi', sub: 'Kontrakter, firmaer og tal',
    tip: 'Un posto fisso er en fast stilling og har længe været drømmen for mange. Precario er den, der går fra den ene korte kontrakt til den næste.',
    words: `l’azienda|virksomheden|Virksomheden har halvtreds ansatte.|L’___ ha cinquanta dipendenti.|azienda / impresa
il dipendente|den ansatte|De ansatte er i strejke.|I ___ sono in sciopero.|dipendenti
lo stipendio|lønnen|Lønnen kommer den 27.|Lo ___ arriva il ventisette.|stipendio
assumere|ansætte|De har ansat to unge.|Hanno ___ due giovani.|assunto|Uregelmæssigt participium: assunto.
licenziare|fyre|De har fyret ti personer.|Hanno ___ dieci persone.|licenziato
la concorrenza|konkurrencen|Konkurrencen er hård.|La ___ è forte.|concorrenza
il fatturato|omsætningen|Omsætningen er fordoblet.|Il ___ è raddoppiato.|fatturato
aumentare|stige|Priserne stiger.|I prezzi ___.|aumentano / salgono
diminuire|falde|Salget falder.|Le vendite ___.|diminuiscono / calano|Diminuire får -isc-.
la trattativa|forhandlingen|Forhandlingen er i gang.|La ___ è in corso.|trattativa
precario|usikker, midlertidig|Et midlertidigt arbejde.|Un lavoro ___.|precario / temporaneo
investire|investere|Vi investerer i kvalitet.|___ nella qualità.|investiamo|Investire betyder også «køre ned».
il bilancio|budgettet, regnskabet|Budgettet er i balance.|Il ___ è in pareggio.|bilancio
il guadagno|indtjeningen|Indtjeningen var lille.|Il ___ era piccolo.|guadagno / profitto
la perdita|tabet|Virksomheden havde store tab.|L’azienda ha avuto grosse ___.|perdite
il prestito|lånet|Vi har optaget et lån.|Abbiamo chiesto un ___.|prestito
il mutuo|boliglånet|Vi betaler boliglån i tyve år.|Paghiamo il ___ per vent’anni.|mutuo
fallire|gå konkurs, mislykkes|Firmaet er gået konkurs.|La ditta è ___.|fallita
il sindacato|fagforeningen|Fagforeningen har kaldt til strejke.|Il ___ ha proclamato uno sciopero.|sindacato
il cliente|kunden|Vi må ikke miste kunder.|Non dobbiamo perdere ___.|clienti
il mercato|markedet|Markedet har ændret sig.|Il ___ è cambiato.|mercato
i consumi|forbruget|Forbruget falder.|I ___ diminuiscono.|consumi
l’impresa|virksomheden, bedriften|De små virksomheder har det svært.|Le piccole ___ sono in difficoltà.|imprese
redditizio|rentabel|Det er en rentabel aktivitet.|È un’attività ___.|redditizia`,
  },
  {
    id: 'kunst', title: 'Kunst, film og bøger', sub: 'Sig mere end «den var god»',
    tip: 'Avvincente, scorrevole og commovente er tre ord, der siger mere end bello: fængende, letlæst og rørende.',
    words: `la trama|handlingen|Handlingen er enkel.|La ___ è semplice.|trama
il regista|instruktøren|Instruktøren er siciliansk.|Il ___ è siciliano.|regista|En kvinde er la regista.
recitare|spille skuespil|Hun spiller virkelig godt.|___ davvero bene.|recita
commovente|rørende|En rørende slutning.|Un finale ___.|commovente / toccante
avvincente|fængslende|En fængslende roman.|Un romanzo ___.|avvincente / coinvolgente
il capolavoro|mesterværket|Det er et mesterværk.|È un ___.|capolavoro
lo sfondo|baggrunden|I baggrunden ser man havet.|Sullo ___ si vede il mare.|sfondo
la critica|kritikken, anmelderne|Anmelderne roste filmen.|La ___ ha lodato il film.|critica
ispirarsi|lade sig inspirere|Den er inspireret af en sand historie.|Si ___ a una storia vera.|ispira|Ispirarsi a, hvor dansk siger «af».
deludente|skuffende|Slutningen er skuffende.|Il finale è ___.|deludente
il palcoscenico|scenen|Skuespillerne går på scenen.|Gli attori salgono sul ___.|palcoscenico / palco
pubblicare|udgive|Bogen udkom i 1958.|Il libro fu ___ nel 1958.|pubblicato
il romanzo|romanen|Romanen foregår på Sicilien.|Il ___ è ambientato in Sicilia.|romanzo
il protagonista|hovedpersonen|Hovedpersonen er en gammel fisker.|Il ___ è un vecchio pescatore.|protagonista
il personaggio|figuren, personen i en historie|Figurerne er troværdige.|I ___ sono credibili.|personaggi
il racconto|fortællingen, novellen|Det er en samling noveller.|È una raccolta di ___.|racconti
la poesia|digtet, poesien|Jeg kan digtet udenad.|So la ___ a memoria.|poesia
la scena|scenen|Den sidste scene er stærk.|L’ultima ___ è molto forte.|scena
il pubblico|publikum|Publikum klappede længe.|Il ___ ha applaudito a lungo.|pubblico
i sottotitoli|underteksterne|Jeg ser den med undertekster.|Lo guardo con i ___.|sottotitoli
la mostra|udstillingen|Udstillingen er åben til maj.|La ___ è aperta fino a maggio.|mostra
l’allestimento|opsætningen|Opsætningen er meget moderne.|L’___ è molto moderno.|allestimento
dal vivo|live|De spiller live.|Suonano dal ___.|vivo
il ritratto|portrættet|Det er et portræt af hans datter.|È un ___ di sua figlia.|ritratto`,
  },
  {
    id: 'sind', title: 'Sindet og relationer', sub: 'Vaner, valg og forhold',
    tip: 'Sensibile betyder «følsom», og sensato betyder «fornuftig». De to ord blandes let sammen, fordi de ligner «sensible» på engelsk.',
    words: `sensibile|følsom|Hun er en følsom person.|È una persona ___.|sensibile
testardo|stædig|Du er stædig som et æsel.|Sei ___ come un mulo.|testardo / testarda / cocciuto / cocciuta
affidabile|pålidelig|Luca er pålidelig.|Luca è ___.|affidabile
l’autostima|selvtilliden|Det styrker selvtilliden.|Rafforza l’___.|autostima
vergognarsi|skamme sig|Der er intet at skamme sig over.|Non c’è niente di cui ___.|vergognarsi
sopportare|holde ud|Jeg kan ikke holde larmen ud.|Non ___ il rumore.|sopporto / tollero|Supportare betyder «støtte». Pas på forskellen.
abituarsi|vænne sig|Jeg er ved at vænne mig til varmen.|Mi sto ___ al caldo.|abituando|Abituarsi a + ting.
rinunciare|give afkald|Jeg giver ikke afkald på min kaffe.|Non ___ al mio caffè.|rinuncio|Rinunciare a + ting.
pentirsi|fortryde|Jeg har ikke fortrudt det.|Non me ne sono ___.|pentito / pentita|Pentirsi di: derfor står der ne.
il rimpianto|fortrydelsen|Uden fortrydelser.|Senza ___.|rimpianti
la consapevolezza|bevidstheden|Det kræver større bevidsthed.|Ci vuole maggiore ___.|consapevolezza
mettersi nei panni di|sætte sig i nogens sted|Sæt dig i mit sted.|Mettiti nei miei ___.|panni
ansioso|ængstelig|Hun er en ængstelig person.|È una persona ___.|ansiosa
impulsivo|impulsiv|Min bror er meget impulsiv.|Mio fratello è molto ___.|impulsivo
egoista|egoistisk|De har været egoistiske.|Sono stati ___.|egoisti|Ental -ista, hankøn flertal -isti.
umile|ydmyg|En stor kunstner, men ydmyg.|Un grande artista, ma ___.|umile
ambizioso|ambitiøs|Planen er ambitiøs.|Il piano è ___.|ambizioso
la nostalgia|længslen, hjemveen|Jeg har hjemve.|Ho ___ di casa.|nostalgia
il sollievo|lettelsen|Sikke en lettelse!|Che ___!|sollievo
la delusione|skuffelsen|Det var en stor skuffelse.|È stata una grande ___.|delusione
scoraggiarsi|miste modet|Mist ikke modet! (til en ven)|Non ___!|scoraggiarti / ti scoraggiare|Non til én får grundformen: non scoraggiarti.
essere fiero|være stolt|Hun er stolt af sit arbejde.|È ___ del suo lavoro.|fiera / orgogliosa
trattenersi|beherske sig|Jeg kunne ikke beherske mig.|Non sono riuscito a ___.|trattenermi
la pazienza|tålmodigheden|Jeg har mistet tålmodigheden.|Ho perso la ___.|pazienza`,
  },
  {
    id: 'idiomer', title: 'Faste udtryk', sub: 'Det, folk siger i stedet',
    tip: 'Faste udtryk kan sjældent oversættes ord for ord. Lær dem som en hel bid, og brug dem først, når du har hørt dem nogle gange.',
    words: `in bocca al lupo|held og lykke|Held og lykke til eksamen!|In ___ al lupo per l’esame!|bocca|Svaret er crepi! eller viva il lupo!
non vedere l’ora|glæde sig|Jeg glæder mig til at rejse.|Non vedo l’___ di partire.|ora
costare un occhio|koste kassen|Den kostede det hvide ud af øjnene.|È costato un ___ della testa.|occhio
avere le mani in pasta|have fingrene med i spillet|Han har fingrene med i alt.|Ha le mani in ___ dappertutto.|pasta
prendere in giro|drille, tage gas på|Tager du gas på mig?|Mi prendi in ___?|giro
essere al verde|være på spanden (uden penge)|Jeg er helt blank.|Sono al ___.|verde
cavarsela|klare sig|Jeg klarer mig på italiensk.|Me la ___ in italiano.|cavo
fare bella figura|gøre et godt indtryk|Du gjorde et godt indtryk.|Hai fatto bella ___.|figura
acqua in bocca|sig det ikke til nogen|Ikke et ord til nogen!|___ in bocca!|acqua
perdere la testa|miste hovedet|Han har mistet hovedet for hende.|Ha perso la ___ per lei.|testa
a occhio e croce|på øjemål, sådan cirka|Det er cirka ti kilometer.|A occhio e ___ sono dieci chilometri.|croce
essere in gamba|være dygtig|Din søster er dygtig.|Tua sorella è in ___.|gamba
avere la testa fra le nuvole|gå i sin egen verden|Han går altid i sin egen verden.|Ha sempre la testa fra le ___.|nuvole|Ordret: «have hovedet mellem skyerne».
non avere peli sulla lingua|sige tingene lige ud|Min mormor siger tingene lige ud.|Mia nonna non ha ___ sulla lingua.|peli|Ordret: «ikke have hår på tungen».
essere un pezzo di pane|være et hjertensgodt menneske|Mario er et hjertensgodt menneske.|Mario è un pezzo di ___.|pane
toccare ferro|banke under bordet|Bank under bordet! (til en ven)|Tocca ___!|ferro|Italienere rører ved jern, hvor danskere banker under bordet.
fare due passi|gå en lille tur|Skal vi gå en lille tur?|Facciamo due ___?|passi
prendere due piccioni|slå to fluer|Så slår vi to fluer med ét smæk.|Così prendiamo due ___ con una fava.|piccioni|Ordret: «fange to duer med én bønne».
non mi va|det har jeg ikke lyst til|Jeg har ikke lyst til at gå ud.|Non mi ___ di uscire.|va
alla mano|ligetil, nede på jorden|Chefen er meget ligetil.|Il capo è molto alla ___.|mano
in un batter d’occhio|på et øjeblik|Han var færdig på et øjeblik.|Ha finito in un batter d’___.|occhio
fare finta|lade som om|Lad som ingenting! (til en ven)|Fai ___ di niente!|finta
avere le mani bucate|ikke kunne holde på penge|Hun kan ikke holde på penge.|Ha le mani ___.|bucate|Ordret: «have huller i hænderne».
mettersi nei guai|komme i vanskeligheder|Du kommer i vanskeligheder!|Ti metti nei ___!|guai`,
  },
  {
    id: 'formelle-mails', title: 'Formelle mails', sub: 'Fra Gentile til Cordiali saluti',
    tip: 'Begynd med Gentile + titel + efternavn. Slut med Cordiali saluti. Distinti saluti er endnu mere formelt.',
    words: `gentile|kære (formelt)|Kære fru Russo|___ signora Russo,|gentile|Cara bruges til venner.
in merito a|angående|Jeg skriver angående annoncen.|Scrivo in ___ all’annuncio.|merito
allegare|vedhæfte|Jeg vedhæfter mit CV.|___ il mio curriculum.|allego
l’allegato|den vedhæftede fil|Se venligst den vedhæftede fil.|Veda l’___.|allegato
in attesa di|afventende|I afventning af Deres svar.|In ___ di una Sua risposta.|attesa
cordiali saluti|med venlig hilsen|Med venlig hilsen|Cordiali ___|saluti
la richiesta|anmodningen|Jeg har modtaget Deres anmodning.|Ho ricevuto la Sua ___.|richiesta
entro|senest|Svar venligst senest fredag.|La prego di rispondere ___ venerdì.|entro
gradire|sætte pris på|Jeg ville sætte pris på et svar.|___ una risposta.|gradirei|Condizionale gør det høfligt.
comunicare|meddele|Jeg skal meddele, at mødet er aflyst.|Le ___ che la riunione è annullata.|comunico
rivolgersi|henvende sig|Hvem skal jeg henvende mig til?|A chi devo ___?|rivolgermi
il disguido|misforståelsen, fejlen|Jeg undskylder fejlen.|Mi scuso per il ___.|disguido
egregio|højtærede (til en mand)|Højtærede direktør|___ Direttore,|egregio|Meget formelt. Gentile er det almindelige.
distinti saluti|med venlig hilsen (meget formelt)|Med venlig hilsen|Distinti ___|saluti
con la presente|hermed|Hermed anmoder jeg om et svar.|Con la ___ chiedo una risposta.|presente
sollecitare|rykke for|Vi rykker for betalingen.|___ il pagamento.|sollecitiamo
fissare|aftale, fastsætte|Kan vi aftale et møde?|Possiamo ___ un appuntamento?|fissare
confermare|bekræfte|Jeg bekræfter min deltagelse.|___ la mia partecipazione.|confermo
disdire|afbestille|Jeg må desværre afbestille reservationen.|Purtroppo devo ___ la prenotazione.|disdire / annullare
inoltrare|videresende|Jeg videresender Dem beskeden.|Le ___ il messaggio.|inoltro
il destinatario|modtageren|Modtageren er flyttet.|Il ___ ha cambiato indirizzo.|destinatario
l’oggetto|emnet|Skriv navnet i emnefeltet.|Scriva il nome nell’___.|oggetto
ringraziare anticipatamente|takke på forhånd|Jeg takker Dem på forhånd.|La ringrazio in ___.|anticipo
a disposizione|til rådighed|Jeg står til rådighed, hvis De har spørgsmål.|Resto a ___ per eventuali domande.|disposizione`,
  },
])
