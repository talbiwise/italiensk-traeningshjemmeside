// Refleksive verber: hele sætninger med hul, hvor brugeren skriver pronomen + verbum.
// Id'erne (rf:...) må aldrig ændres, for status i databasen er knyttet til dem.

export const REFLEXIVE_SUBS: Record<string, string> = {
  presente: 'Presente',
  passato: 'Passato prossimo',
  altri: 'Imperfetto, futuro, condizionale',
  infinito: 'Med modalverbum',
  reciproci: 'Hinanden (gensidige)',
}

export const REFL_PRONOUNS = ['mi', 'ti', 'si', 'ci', 'vi', 'si']
const ESSERE = ['sono', 'sei', 'è', 'siamo', 'siete', 'sono']

export interface ReflVerb {
  inf: string
  da: string
  /** Participiet uden slutvokal, fx 'alzat'. */
  part: string
  /** Presente uden pronomen: io, tu, lui/lei, noi, voi, loro. */
  pres: string
}

export const REFL_VERBS: ReflVerb[] = [
  { inf: 'alzarsi', da: 'at stå op', part: 'alzat', pres: 'alzo alzi alza alziamo alzate alzano' },
  { inf: 'svegliarsi', da: 'at vågne', part: 'svegliat', pres: 'sveglio svegli sveglia svegliamo svegliate svegliano' },
  { inf: 'chiamarsi', da: 'at hedde', part: 'chiamat', pres: 'chiamo chiami chiama chiamiamo chiamate chiamano' },
  { inf: 'lavarsi', da: 'at vaske sig', part: 'lavat', pres: 'lavo lavi lava laviamo lavate lavano' },
  { inf: 'vestirsi', da: 'at klæde sig på', part: 'vestit', pres: 'vesto vesti veste vestiamo vestite vestono' },
  { inf: 'sedersi', da: 'at sætte sig', part: 'sedut', pres: 'siedo siedi siede sediamo sedete siedono' },
  { inf: 'divertirsi', da: 'at more sig', part: 'divertit', pres: 'diverto diverti diverte divertiamo divertite divertono' },
  { inf: 'sentirsi', da: 'at føle sig / have det', part: 'sentit', pres: 'sento senti sente sentiamo sentite sentono' },
  { inf: 'preoccuparsi', da: 'at bekymre sig', part: 'preoccupat', pres: 'preoccupo preoccupi preoccupa preoccupiamo preoccupate preoccupano' },
  { inf: 'ricordarsi', da: 'at huske', part: 'ricordat', pres: 'ricordo ricordi ricorda ricordiamo ricordate ricordano' },
  { inf: 'dimenticarsi', da: 'at glemme', part: 'dimenticat', pres: 'dimentico dimentichi dimentica dimentichiamo dimenticate dimenticano' },
  { inf: 'annoiarsi', da: 'at kede sig', part: 'annoiat', pres: 'annoio annoi annoia annoiamo annoiate annoiano' },
  { inf: 'fermarsi', da: 'at standse / blive', part: 'fermat', pres: 'fermo fermi ferma fermiamo fermate fermano' },
  { inf: 'riposarsi', da: 'at hvile sig', part: 'riposat', pres: 'riposo riposi riposa riposiamo riposate riposano' },
  { inf: 'addormentarsi', da: 'at falde i søvn', part: 'addormentat', pres: 'addormento addormenti addormenta addormentiamo addormentate addormentano' },
  { inf: 'innamorarsi', da: 'at forelske sig', part: 'innamorat', pres: 'innamoro innamori innamora innamoriamo innamorate innamorano' },
  { inf: 'trasferirsi', da: 'at flytte (til en anden by)', part: 'trasferit', pres: 'trasferisco trasferisci trasferisce trasferiamo trasferite trasferiscono' },
  { inf: 'sposarsi', da: 'at blive gift', part: 'sposat', pres: 'sposo sposi sposa sposiamo sposate sposano' },
  { inf: 'arrabbiarsi', da: 'at blive vred', part: 'arrabbiat', pres: 'arrabbio arrabbi arrabbia arrabbiamo arrabbiate arrabbiano' },
  { inf: 'sbagliarsi', da: 'at tage fejl', part: 'sbagliat', pres: 'sbaglio sbagli sbaglia sbagliamo sbagliate sbagliano' },
  { inf: 'vedersi', da: 'at ses (hinanden)', part: 'vist', pres: 'vedo vedi vede vediamo vedete vedono' },
  { inf: 'conoscersi', da: 'at kende / møde hinanden', part: 'conosciut', pres: 'conosco conosci conosce conosciamo conoscete conoscono' },
  { inf: 'scriversi', da: 'at skrive til hinanden', part: 'scritt', pres: 'scrivo scrivi scrive scriviamo scrivete scrivono' },
  { inf: 'aiutarsi', da: 'at hjælpe hinanden', part: 'aiutat', pres: 'aiuto aiuti aiuta aiutiamo aiutate aiutano' },
  { inf: 'abbracciarsi', da: 'at kramme hinanden', part: 'abbracciat', pres: 'abbraccio abbracci abbraccia abbracciamo abbracciate abbracciano' },
  { inf: 'salutarsi', da: 'at hilse på hinanden', part: 'salutat', pres: 'saluto saluti saluta salutiamo salutate salutano' },
  { inf: 'sentirsi (gensidig)', da: 'at høres (hinanden)', part: 'sentit', pres: 'sento senti sente sentiamo sentite sentono' },
]

export const REFL_VERB_BY_INF = new Map(REFL_VERBS.map((v) => [v.inf, v]))

type Gender = 'm' | 'f'

/** Én sætning. p = person 0–5. g = køn i passato prossimo; uden g godtages begge. */
export type ReflSentence =
  | { id: string; sub: 'presente'; verb: string; p: number; it: string; da: string }
  | { id: string; sub: 'passato'; verb: string; p: number; it: string; da: string; g?: Gender }
  | { id: string; sub: 'altri'; verb: string; tense: 'imperfetto' | 'futuro' | 'condizionale'; it: string; da: string; answers: string[] }
  | { id: string; sub: 'infinito'; verb: string; p: number; modal: string; it: string; da: string }
  | { id: string; sub: 'reciproci'; verb: string; p: number; passato?: boolean; it: string; da: string; g?: Gender }

export const REFL_SENTENCES: ReflSentence[] = [
  // Presente
  { id: 'p1', sub: 'presente', verb: 'alzarsi', p: 0, it: 'Ogni giorno ___ alle sette.', da: 'Jeg står op klokken syv hver dag.' },
  { id: 'p2', sub: 'presente', verb: 'svegliarsi', p: 1, it: 'A che ora ___ la mattina?', da: 'Hvornår vågner du om morgenen?' },
  { id: 'p3', sub: 'presente', verb: 'chiamarsi', p: 2, it: 'Come ___ tuo fratello?', da: 'Hvad hedder din bror?' },
  { id: 'p4', sub: 'presente', verb: 'lavarsi', p: 3, it: '___ le mani prima di cena.', da: 'Vi vasker hænder før aftensmaden.' },
  { id: 'p5', sub: 'presente', verb: 'vestirsi', p: 5, it: 'I bambini ___ da soli.', da: 'Børnene klæder sig selv på.' },
  { id: 'p6', sub: 'presente', verb: 'sedersi', p: 4, it: 'Perché non ___?', da: 'Hvorfor sætter I jer ikke?' },
  { id: 'p7', sub: 'presente', verb: 'divertirsi', p: 3, it: '___ sempre alle feste.', da: 'Vi morer os altid til fester.' },
  { id: 'p8', sub: 'presente', verb: 'sentirsi', p: 0, it: 'Oggi non ___ bene.', da: 'Jeg har det ikke godt i dag.' },
  { id: 'p9', sub: 'presente', verb: 'preoccuparsi', p: 2, it: 'Mia madre ___ troppo.', da: 'Min mor bekymrer sig for meget.' },
  { id: 'p10', sub: 'presente', verb: 'ricordarsi', p: 1, it: '___ di Luca?', da: 'Kan du huske Luca?' },
  { id: 'p11', sub: 'presente', verb: 'annoiarsi', p: 4, it: '___ a lezione?', da: 'Keder I jer i timen?' },
  { id: 'p12', sub: 'presente', verb: 'fermarsi', p: 2, it: 'Il treno ___ a Bologna.', da: 'Toget standser i Bologna.' },

  // Passato prossimo
  { id: 'pp1', sub: 'passato', verb: 'alzarsi', p: 0, it: 'Stamattina ___ tardi.', da: 'I morges stod jeg sent op.' },
  { id: 'pp2', sub: 'passato', verb: 'svegliarsi', p: 1, it: 'A che ora ___ oggi?', da: 'Hvornår vågnede du i dag?' },
  { id: 'pp3', sub: 'passato', verb: 'sedersi', p: 2, g: 'f', it: 'Maria ___ vicino alla finestra.', da: 'Maria satte sig ved vinduet.' },
  { id: 'pp4', sub: 'passato', verb: 'divertirsi', p: 3, it: 'Alla festa ___ molto.', da: 'Vi morede os meget til festen.' },
  { id: 'pp5', sub: 'passato', verb: 'trasferirsi', p: 5, g: 'm', it: 'I miei genitori ___ a Milano nel 2010.', da: 'Mine forældre flyttede til Milano i 2010.' },
  { id: 'pp6', sub: 'passato', verb: 'dimenticarsi', p: 0, it: '___ di chiamare la nonna.', da: 'Jeg glemte at ringe til min bedstemor.' },
  { id: 'pp7', sub: 'passato', verb: 'innamorarsi', p: 2, g: 'm', it: 'Paolo ___ di una ragazza francese.', da: 'Paolo forelskede sig i en fransk pige.' },
  { id: 'pp8', sub: 'passato', verb: 'sposarsi', p: 5, g: 'm', it: 'Marco e Giulia ___ a giugno.', da: 'Marco og Giulia blev gift i juni.' },
  { id: 'pp9', sub: 'passato', verb: 'addormentarsi', p: 4, it: '___ durante il film?', da: 'Faldt I i søvn under filmen?' },
  { id: 'pp10', sub: 'passato', verb: 'arrabbiarsi', p: 2, g: 'f', it: 'La professoressa ___ con noi.', da: 'Lærerinden blev vred på os.' },
  { id: 'pp11', sub: 'passato', verb: 'riposarsi', p: 1, it: '___ abbastanza nel fine settimana?', da: 'Fik du hvilet dig nok i weekenden?' },
  { id: 'pp12', sub: 'passato', verb: 'lavarsi', p: 0, it: '___ le mani.', da: 'Jeg har vasket hænder.' },
  { id: 'pp13', sub: 'passato', verb: 'sbagliarsi', p: 3, it: 'Scusa, ___.', da: 'Undskyld, vi tog fejl.' },

  // Imperfetto, futuro, condizionale
  { id: 'a1', sub: 'altri', verb: 'alzarsi', tense: 'imperfetto', it: 'Da bambino ___ sempre alle sei.', da: 'Som barn stod jeg altid op klokken seks.', answers: ['mi alzavo'] },
  { id: 'a2', sub: 'altri', verb: 'annoiarsi', tense: 'imperfetto', it: 'A scuola gli studenti ___ spesso.', da: 'I skolen kedede eleverne sig tit.', answers: ['si annoiavano'] },
  { id: 'a3', sub: 'altri', verb: 'sentirsi', tense: 'imperfetto', it: 'Ieri Anna non ___ bene.', da: 'I går havde Anna det ikke godt.', answers: ['si sentiva'] },
  { id: 'a4', sub: 'altri', verb: 'vedersi', tense: 'imperfetto', it: 'Da giovani ___ ogni estate.', da: 'Da vi var unge, sås vi hver sommer.', answers: ['ci vedevamo'] },
  { id: 'a5', sub: 'altri', verb: 'trasferirsi', tense: 'futuro', it: 'L’anno prossimo ___ a Torino.', da: 'Næste år skal vi flytte til Torino.', answers: ['ci trasferiremo'] },
  { id: 'a6', sub: 'altri', verb: 'riposarsi', tense: 'futuro', it: 'Domani ___ tutto il giorno.', da: 'I morgen vil jeg hvile mig hele dagen.', answers: ['mi riposerò'] },
  { id: 'a7', sub: 'altri', verb: 'sposarsi', tense: 'futuro', it: 'Luca e Sara ___ in primavera.', da: 'Luca og Sara skal giftes til foråret.', answers: ['si sposeranno'] },
  { id: 'a8', sub: 'altri', verb: 'ricordarsi', tense: 'futuro', it: '___ di comprare il latte?', da: 'Vil du huske at købe mælk?', answers: ['ti ricorderai'] },
  { id: 'a9', sub: 'altri', verb: 'fermarsi', tense: 'condizionale', it: '___ volentieri un altro giorno.', da: 'Vi ville gerne blive en dag mere.', answers: ['ci fermeremmo'] },
  { id: 'a10', sub: 'altri', verb: 'divertirsi', tense: 'condizionale', it: 'Con te ___ di più.', da: 'Med dig ville jeg more mig mere.', answers: ['mi divertirei'] },
  { id: 'a11', sub: 'altri', verb: 'preoccuparsi', tense: 'condizionale', it: 'Al tuo posto, mia madre ___.', da: 'I dit sted ville min mor bekymre sig.', answers: ['si preoccuperebbe'] },

  // Med modalverbum (presente)
  { id: 'i1', sub: 'infinito', verb: 'alzarsi', p: 0, modal: 'devo', it: 'Domani ___ presto.', da: 'I morgen skal jeg tidligt op.' },
  { id: 'i2', sub: 'infinito', verb: 'riposarsi', p: 1, modal: 'vuoi', it: '___ un po’?', da: 'Vil du hvile dig lidt?' },
  { id: 'i3', sub: 'infinito', verb: 'sedersi', p: 4, modal: 'potete', it: '___ qui.', da: 'I kan sætte jer her.' },
  { id: 'i4', sub: 'infinito', verb: 'preoccuparsi', p: 1, modal: 'devi', it: 'Non ___.', da: 'Du skal ikke bekymre dig.' },
  { id: 'i5', sub: 'infinito', verb: 'vestirsi', p: 3, modal: 'dobbiamo', it: '___ in fretta.', da: 'Vi skal skynde os at klæde os på.' },
  { id: 'i6', sub: 'infinito', verb: 'trasferirsi', p: 5, modal: 'vogliono', it: 'I miei amici ___ a Londra.', da: 'Mine venner vil flytte til London.' },
  { id: 'i7', sub: 'infinito', verb: 'ricordarsi', p: 0, modal: 'devo', it: '___ di pagare l’affitto.', da: 'Jeg skal huske at betale husleje.' },
  { id: 'i8', sub: 'infinito', verb: 'fermarsi', p: 2, modal: 'può', it: 'Marco non ___ a cena.', da: 'Marco kan ikke blive til aftensmad.' },
  { id: 'i9', sub: 'infinito', verb: 'divertirsi', p: 4, modal: 'volete', it: 'Stasera ___.', da: 'I aften vil I more jer.' },

  // Hinanden
  { id: 'r1', sub: 'reciproci', verb: 'vedersi', p: 3, it: '___ domani al bar?', da: 'Ses vi i morgen på baren?' },
  { id: 'r2', sub: 'reciproci', verb: 'conoscersi', p: 4, it: 'Da quanto tempo ___?', da: 'Hvor længe har I kendt hinanden?' },
  { id: 'r3', sub: 'reciproci', verb: 'scriversi', p: 5, it: 'Marco e Lucia ___ ogni giorno.', da: 'Marco og Lucia skriver til hinanden hver dag.' },
  { id: 'r4', sub: 'reciproci', verb: 'aiutarsi', p: 3, it: 'In famiglia ___ sempre.', da: 'I familien hjælper vi altid hinanden.' },
  { id: 'r5', sub: 'reciproci', verb: 'conoscersi', p: 3, passato: true, it: '___ all’università.', da: 'Vi mødte hinanden på universitetet.' },
  { id: 'r6', sub: 'reciproci', verb: 'abbracciarsi', p: 5, passato: true, g: 'm', it: 'I due amici ___ alla stazione.', da: 'De to venner krammede hinanden på stationen.' },
  { id: 'r7', sub: 'reciproci', verb: 'salutarsi', p: 4, passato: true, g: 'f', it: 'Anna e Sofia, ___?', da: 'Anna og Sofia, har I hilst på hinanden?' },
  { id: 'r8', sub: 'reciproci', verb: 'sentirsi (gensidig)', p: 3, it: '___ stasera!', da: 'Vi høres i aften!' },
]

/** Forklaring til hver sætning: hvem subjektet er, hvorfor pronomenet og formen er som de er, og hvad der adskiller sig fra dansk. */
export const REFL_EXPLAIN: Record<string, string> = {
  p1: 'Subjektet er «jeg», så pronomenet er mi, og verbet står i jeg-form: mi alzo. Pronomenet står foran verbet. Alzarsi (stå op) er refleksivt på italiensk – ordret «hæve sig» – selv om dansk «stå op» ikke er det.',
  p2: 'Subjektet er «du», så pronomenet er ti: ti svegli. Svegliarsi (vågne) er refleksivt på italiensk – ordret «vække sig» – men ikke på dansk. Svegliare uden si betyder «vække en anden».',
  p3: 'Subjektet er «din bror» (han), så pronomenet er si: si chiama. Chiamarsi betyder ordret «kalde sig» – det er sådan, italiensk siger «hedde».',
  p4: 'Subjektet er «vi», så pronomenet er ci: ci laviamo. Le mani: ved kropsdele bruger italiensk den bestemte artikel, ikke «vores», fordi ci allerede viser, at det er ens egne hænder.',
  p5: 'Subjektet er «børnene» (de), så pronomenet er si: si vestono. Vestirsi = klæde sig på; vestire uden si = klæde en anden på. Da soli = selv, uden hjælp.',
  p6: 'Subjektet er «I», så pronomenet er vi: vi sedete. Sedersi er uregelmæssigt: mi siedo, ti siedi, si siede, si siedono – men ci sediamo og vi sedete uden -ie-.',
  p7: 'Subjektet er «vi», så pronomenet er ci: ci divertiamo. Divertirsi = more sig (ordret «underholde sig»).',
  p8: 'Subjektet er «jeg», så pronomenet er mi: mi sento. Sentirsi bene / male = have det godt / dårligt (ordret «føle sig»). Non står foran pronomenet: non mi sento.',
  p9: 'Subjektet er «min mor» (hun), så pronomenet er si: si preoccupa. Preoccuparsi = bekymre sig – refleksivt på begge sprog.',
  p10: 'Subjektet er «du», så pronomenet er ti: ti ricordi. Ricordarsi (huske) er refleksivt på italiensk, men ikke på dansk, og det, man husker, står med di: ti ricordi di Luca. (Man kan også sige ricordi Luca, uden si og di.)',
  p11: 'Subjektet er «I», så pronomenet er vi: vi annoiate. Annoiarsi = kede sig – refleksivt på begge sprog.',
  p12: 'Subjektet er «toget» (det), så pronomenet er si: si ferma. Fermarsi = standse / gøre ophold. Fermare uden si = standse noget andet.',
  pp1: 'Subjektet er «jeg». Refleksive verber danner passato prossimo med essere, aldrig avere: mi + sono + participium. Participiet bøjes efter den, der står op: alzato (mand) eller alzata (kvinde). Sætningen viser ikke køn, så begge godtages.',
  pp2: 'Subjektet er «du»: ti + sei + participium. Refleksive verber tager altid essere. Participiet bøjes efter dit køn: svegliato eller svegliata – begge godtages.',
  pp3: 'Subjektet er Maria (hunkøn ental): si + è + participium, og participiet får -a: seduta. Refleksive verber tager altid essere. Participiet af sedersi er uregelmæssigt: seduto.',
  pp4: 'Subjektet er «vi»: ci + siamo + participium. Refleksive verber tager altid essere. I flertal ender participiet på -i (mænd eller blandet) eller -e (kun kvinder): divertiti / divertite – begge godtages.',
  pp5: 'Subjektet er «mine forældre» (mand og kvinde): si + sono + participium. En blandet gruppe får hankøn flertal: trasferiti. Refleksive verber tager altid essere. Trasferirsi = flytte til en anden by.',
  pp6: 'Subjektet er «jeg»: mi + sono + participium: dimenticato / dimenticata. Refleksive verber tager altid essere. Dimenticarsi di + udsagnsord = glemme at. (Man kan også sige ho dimenticato di chiamare – uden si og med avere.)',
  pp7: 'Subjektet er Paolo (hankøn ental): si + è + participium med -o: innamorato. Refleksive verber tager altid essere. «Forelske sig i» hedder innamorarsi di – ikke in.',
  pp8: 'Subjektet er Marco og Giulia (mand og kvinde): si + sono + participium. En blandet gruppe får hankøn flertal: sposati. Sposarsi = blive gift (ordret «gifte sig»).',
  pp9: 'Subjektet er «I»: vi + siete + participium. Refleksive verber tager altid essere. Participiet ender på -i eller -e alt efter gruppens køn: addormentati / addormentate – begge godtages.',
  pp10: 'Subjektet er lærerinden (hunkøn ental): si + è + participium med -a: arrabbiata. Refleksive verber tager altid essere. «Vred på nogen» hedder arrabbiarsi con – ikke su.',
  pp11: 'Subjektet er «du»: ti + sei + participium: riposato / riposata – begge godtages. Refleksive verber tager altid essere. Riposarsi = hvile sig.',
  pp12: 'Subjektet er «jeg»: mi + sono + participium: lavato / lavata – begge godtages. Refleksive verber tager altid essere. Le mani: ved kropsdele bruges den bestemte artikel, ikke «mine».',
  pp13: 'Subjektet er «vi»: ci + siamo + participium: sbagliati / sbagliate – begge godtages. Refleksive verber tager altid essere. Sbagliarsi = tage fejl – refleksivt på italiensk, men ikke på dansk.',
  a1: 'Imperfetto, fordi det skete fast, da du var barn (en vane). Subjektet er «jeg», så pronomenet er mi, og det står foran verbet: mi alzavo.',
  a2: 'Imperfetto, fordi det skete tit i en periode. Subjektet er «eleverne» (de), så pronomenet er si: si annoiavano. Pronomenet står foran verbet i alle tider.',
  a3: 'Imperfetto, fordi det beskriver en tilstand (hvordan hun havde det). Subjektet er Anna (hun), så pronomenet er si: non si sentiva. Non står foran pronomenet.',
  a4: 'Imperfetto, fordi det skete hver sommer (en vane). Subjektet er «vi», og ci betyder her «hinanden»: ci vedevamo = vi så hinanden.',
  a5: 'Futuro, fordi det sker næste år. Subjektet er «vi», så pronomenet er ci: ci trasferiremo.',
  a6: 'Futuro, fordi det sker i morgen. Subjektet er «jeg», så pronomenet er mi: mi riposerò. I futuro bliver -are til -er-: riposare → riposerò.',
  a7: 'Futuro, fordi det sker til foråret. Subjektet er Luca og Sara (de), så pronomenet er si: si sposeranno. I futuro bliver -are til -er-: sposare → sposeranno.',
  a8: 'Futuro, fordi det handler om senere. Subjektet er «du», så pronomenet er ti: ti ricorderai. Ricordarsi di + udsagnsord = huske at. I futuro bliver -are til -er-: ricordare → ricorderai.',
  a9: 'Condizionale, fordi det er «ville gerne». Subjektet er «vi», så pronomenet er ci: ci fermeremmo. Condizionale for noi ender på -emmo med dobbelt m. Fermarsi = blive (et sted).',
  a10: 'Condizionale, fordi det er «ville». Subjektet er «jeg», så pronomenet er mi: mi divertirei. Condizionale for io ender på -ei.',
  a11: 'Condizionale, fordi det er «ville» (hvis hun var i dit sted). Subjektet er «min mor» (hun), så pronomenet er si: si preoccuperebbe. -are bliver til -er-: preoccupare → preoccuperebbe.',
  i1: 'Subjektet er «jeg», så pronomenet er mi. Med dovere, potere og volere er der to rigtige pladser: hæftet bag på infinitiven, hvor -e falder (devo alzarmi), eller foran det bøjede modalverbum (mi devo alzare). Pronomenet skal passe til subjektet: alzarmi, ikke alzarsi.',
  i2: 'Subjektet er «du», så pronomenet er ti: vuoi riposarti eller ti vuoi riposare. Pronomenet hæftes på infinitiven (-e falder) eller står foran vuoi. Infinitiven skal have ti – ikke si.',
  i3: 'Subjektet er «I», så pronomenet er vi: potete sedervi eller vi potete sedere. Pronomenet hæftes på infinitiven (sedere → seder + vi) eller står foran potete.',
  i4: 'Subjektet er «du», så pronomenet er ti: non devi preoccuparti eller non ti devi preoccupare. Non står først, og pronomenet kommer lige efter non, hvis det står foran devi.',
  i5: 'Subjektet er «vi», så pronomenet er ci: dobbiamo vestirci eller ci dobbiamo vestire. Pronomenet hæftes på infinitiven (vestire → vestir + ci) eller står foran dobbiamo.',
  i6: 'Subjektet er «mine venner» (de), så pronomenet er si: vogliono trasferirsi eller si vogliono trasferire.',
  i7: 'Subjektet er «jeg», så pronomenet er mi: devo ricordarmi eller mi devo ricordare. Ricordarsi di + udsagnsord = huske at.',
  i8: 'Subjektet er Marco (han), så pronomenet er si: non può fermarsi eller non si può fermare. Fermarsi a cena = blive til aftensmad.',
  i9: 'Subjektet er «I», så pronomenet er vi: volete divertirvi eller vi volete divertire.',
  r1: 'Ci betyder her «hinanden»: ci vediamo = vi ser hinanden / vi ses. Subjektet er «vi», så pronomenet er ci, og verbet står i vi-form.',
  r2: 'Vi betyder her «hinanden»: vi conoscete = I kender hinanden. Italiensk bruger nutid + da om noget, der stadig foregår: da quanto tempo vi conoscete? = hvor længe har I kendt hinanden?',
  r3: 'Si betyder her «hinanden»: si scrivono = de skriver til hinanden. Subjektet er Marco og Lucia (de), så pronomenet er si.',
  r4: 'Ci betyder her «hinanden»: ci aiutiamo = vi hjælper hinanden. Subjektet er «vi».',
  r5: 'Ci betyder «hinanden»: ci siamo conosciuti = vi mødte hinanden. Conoscersi i passato prossimo betyder at møde nogen første gang. Med essere, og participiet bøjes: conosciuti (mænd eller blandet) eller conosciute (kun kvinder) – begge godtages.',
  r6: 'Si betyder «hinanden»: si sono abbracciati = de krammede hinanden. Med essere, og participiet bøjes efter subjektet: to venner (hankøn flertal) → abbracciati.',
  r7: 'Vi betyder «hinanden»: vi siete salutate = I har hilst på hinanden. Med essere, og participiet bøjes efter subjektet: Anna og Sofia er to kvinder → salutate (hunkøn flertal).',
  r8: 'Ci sentiamo = vi høres (vi hører fra hinanden), et fast udtryk, når man siger farvel. Ci betyder her «hinanden».',
}

const TENSE_LABEL = { presente: 'Presente', passato: 'Passato prossimo', imperfetto: 'Imperfetto', futuro: 'Futuro', condizionale: 'Condizionale' }

function presForm(v: ReflVerb, p: number) {
  return `${REFL_PRONOUNS[p]} ${v.pres.split(' ')[p]}`
}

function passatoForms(v: ReflVerb, p: number, g?: Gender) {
  const plural = p >= 3
  const endings = g ? [plural ? (g === 'm' ? 'i' : 'e') : g === 'm' ? 'o' : 'a'] : plural ? ['i', 'e'] : ['o', 'a']
  return endings.map((e) => `${REFL_PRONOUNS[p]} ${ESSERE[p]} ${v.part}${e}`)
}

export interface BuiltReflItem {
  id: string
  sub: string
  badge: string
  source: string
  da: string
  task: string
  answers: string[]
  explain: string
}

/** Bygger svar og forklaring for hver sætning. */
export function buildReflexiveItems(): BuiltReflItem[] {
  return REFL_SENTENCES.map((s) => withExplain(s.id, build(s)))
}

function withExplain(id: string, item: BuiltReflItem): BuiltReflItem {
  const ex = REFL_EXPLAIN[id]
  if (!ex) return item
  // Sørg for, at hele svaret står i forklaringen (fx «mi sono alzato / mi sono alzata»).
  const full = ex.includes(item.answers[0]) ? '' : ` Hele formen: ${item.answers.join(' / ')}.`
  return { ...item, explain: ex + full }
}

function build(s: ReflSentence): BuiltReflItem {
    const v = REFL_VERB_BY_INF.get(s.verb)
    if (!v) throw new Error(`Ukendt refleksivt verbum: ${s.verb}`)
    const base = { id: s.id, sub: s.sub, source: `${v.inf.replace(' (gensidig)', '')} (${v.da})`, da: s.da, task: s.it }
    const allPres = v.pres.split(' ').map((f, i) => `${REFL_PRONOUNS[i]} ${f}`).join(', ')
    switch (s.sub) {
      case 'presente':
        return { ...base, badge: TENSE_LABEL.presente, answers: [presForm(v, s.p)], explain: `Pronomenet står foran verbet: ${allPres}.` }
      case 'passato': {
        const answers = passatoForms(v, s.p, s.g)
        return {
          ...base, badge: TENSE_LABEL.passato, answers,
          explain: `Refleksive verber tager altid essere, og participiet bøjes efter subjektet${s.g ? '' : ' (begge køn godtages her)'}: ${answers.join(' / ')}.`,
        }
      }
      case 'altri':
        return { ...base, badge: TENSE_LABEL[s.tense], answers: s.answers, explain: `Pronomenet står foran det bøjede verbum: ${s.answers[0]}.` }
      case 'infinito': {
        const stem = v.inf.replace(/si$/, '')
        const answers = [`${s.modal} ${stem}${REFL_PRONOUNS[s.p]}`, `${REFL_PRONOUNS[s.p]} ${s.modal} ${stem}e`]
        return {
          ...base, badge: `${TENSE_LABEL.presente} + infinitiv`, answers,
          explain: `Pronomenet kan hæftes på infinitiven (-e falder) eller stå foran modalverbet: ${answers[0]} = ${answers[1]}.`,
        }
      }
      case 'reciproci': {
        const answers = s.passato ? passatoForms(v, s.p, s.g) : [presForm(v, s.p)]
        return {
          ...base, badge: s.passato ? TENSE_LABEL.passato : TENSE_LABEL.presente, answers,
          explain: `ci, vi og si i flertal kan betyde «hinanden»: ${answers.join(' / ')}.${s.passato ? ' Med essere, og participiet bøjes efter subjektet.' : ''}`,
        }
      }
    }
}

export const REFLEXIVE_RULES = [
  'Pronomenet passer til subjektet: mi, ti, si, ci, vi, si. Det står foran det bøjede verbum: mi alzo, ti alzi, si alza.',
  'Mange verber er refleksive på italiensk, men ikke på dansk: alzarsi (stå op), svegliarsi (vågne), ricordarsi (huske), sbagliarsi (tage fejl).',
  'Passato prossimo: altid essere, og participiet bøjes efter subjektet: mi sono alzato / alzata, ci siamo alzati / alzate.',
  'Med dovere, potere og volere er der to pladser: devo alzarmi = mi devo alzare. Pronomenet hæftes på infinitiven, og -e falder.',
  'I passato prossimo med modalverbum: mi sono dovuto alzare (essere, når pronomenet står foran) eller ho dovuto alzarmi (avere, når det er hæftet på).',
  'Kropsdele og tøj: bestemt artikel, ikke possessiv: mi lavo le mani (jeg vasker mine hænder).',
  'ci, vi og si i flertal kan betyde «hinanden»: ci vediamo (vi ses), si conoscono (de kender hinanden).',
]
