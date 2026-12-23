// Verber i hele sætninger: [person, italiensk sætning med ___, dansk sætning, køn?]
// person: 0 io, 1 tu, 2 lui/lei, 3 noi, 4 voi, 5 loro.
// Svaret hentes fra bøjningsskemaet i verbs.ts, så det altid passer.
// køn ('m'/'f') bruges kun ved essere i passato prossimo, når subjektets køn står i sætningen.
// Sætningerne er neutrale og uden subjektpronomen; personen fremgår af den danske sætning.
// Nye sætninger tilføjes SIDST i en liste: id'et er sætningens nummer i listen.

export type SentenceTense = 'presente' | 'passato' | 'imperfetto' | 'futuro' | 'condizionale'
export type Sentence = [number, string, string, ('m' | 'f')?]

export const SENTENCES: Record<string, Record<SentenceTense, Sentence[]>> = {
  essere: {
    presente: [
      [0, '___ stanco oggi.', 'Jeg er træt i dag.'],
      [3, '___ di Copenaghen.', 'Vi er fra København.'],
      [5, 'I miei genitori ___ in vacanza.', 'Mine forældre er på ferie.'],
    ],
    passato: [
      [0, 'Ieri ___ a casa tutto il giorno.', 'I går var jeg hjemme hele dagen.'],
      [2, "Maria ___ in Italia l'anno scorso.", 'Maria var i Italien sidste år.', 'f'],
      [4, '___ a Roma?', 'Har I været i Rom?'],
    ],
    imperfetto: [
      [0, 'Da piccolo ___ molto timido.', 'Som lille var jeg meget genert.'],
      [2, 'La casa ___ piccola ma bella.', 'Huset var lille, men smukt.'],
      [5, 'I negozi ___ chiusi.', 'Butikkerne var lukkede.'],
    ],
    futuro: [
      [0, 'Domani ___ a Milano.', 'I morgen er jeg i Milano.'],
      [1, '___ stanco dopo il viaggio.', 'Du bliver træt efter rejsen.'],
      [3, '___ pronti alle otto.', 'Vi er klar klokken otte.'],
    ],
    condizionale: [
      [2, '___ bello vivere al mare.', 'Det ville være dejligt at bo ved havet.'],
      [0, 'Senza di te ___ perso.', 'Uden dig ville jeg være fortabt.'],
      [4, '___ liberi sabato?', 'Ville I have tid på lørdag?'],
    ],
  },
  avere: {
    presente: [
      [0, '___ due fratelli.', 'Jeg har to brødre.'],
      [1, 'Quanti anni ___?', 'Hvor gammel er du?'],
      [5, '___ una casa in campagna.', 'De har et hus på landet.'],
    ],
    passato: [
      [3, '___ molta fortuna.', 'Vi har haft meget held.'],
      [2, 'Marco ___ un incidente.', 'Marco har haft et uheld.'],
      [1, '___ paura?', 'Blev du bange?'],
    ],
    imperfetto: [
      [0, 'Da piccolo ___ un cane.', 'Da jeg var lille, havde jeg en hund.'],
      [3, 'Non ___ soldi.', 'Vi havde ingen penge.'],
      [5, '___ sempre fame.', 'De var altid sultne.'],
    ],
    futuro: [
      [0, 'Domani ___ più tempo.', 'I morgen har jeg mere tid.'],
      [2, "___ trent'anni a maggio.", 'Hun fylder tredive i maj.'],
      [4, '___ bisogno di una macchina.', 'I får brug for en bil.'],
    ],
    condizionale: [
      [0, '___ bisogno di aiuto.', 'Jeg ville have brug for hjælp.'],
      [1, '___ un minuto?', 'Har du mon et øjeblik?'],
      [5, 'Con più tempo ___ meno stress.', 'Med mere tid ville de have mindre stress.'],
    ],
  },
  fare: {
    presente: [
      [0, 'Ogni mattina ___ colazione alle sette.', 'Hver morgen spiser jeg morgenmad klokken syv.'],
      [1, 'Che lavoro ___?', 'Hvad arbejder du med?'],
      [3, '___ una passeggiata nel parco.', 'Vi går en tur i parken.'],
    ],
    passato: [
      [0, 'Ieri ___ la spesa.', 'I går handlede jeg ind.'],
      [5, '___ un viaggio in Sicilia.', 'De har været på en rejse til Sicilien.'],
      [4, 'Cosa ___ ieri sera?', 'Hvad lavede I i går aftes?'],
    ],
    imperfetto: [
      [3, 'Ogni estate ___ il bagno nel lago.', 'Hver sommer badede vi i søen.'],
      [2, '___ freddo.', 'Det var koldt.'],
      [0, 'Da giovane ___ molto sport.', 'Da jeg var ung, dyrkede jeg meget sport.'],
    ],
    futuro: [
      [0, 'Domani ___ una torta.', 'I morgen bager jeg en kage.'],
      [2, 'Domani ___ bel tempo.', 'I morgen bliver det godt vejr.'],
      [5, '___ una festa sabato.', 'De holder fest på lørdag.'],
    ],
    condizionale: [
      [0, 'Al tuo posto non lo ___.', 'I dit sted ville jeg ikke gøre det.'],
      [1, 'Mi ___ un favore?', 'Ville du gøre mig en tjeneste?'],
      [3, '___ volentieri un viaggio in Italia.', 'Vi ville gerne tage på en rejse til Italien.'],
    ],
  },
  andare: {
    presente: [
      [0, 'Ogni giorno ___ al lavoro in bicicletta.', 'Hver dag cykler jeg på arbejde.'],
      [1, 'Dove ___ in vacanza?', 'Hvor tager du hen på ferie?'],
      [5, 'I bambini ___ a scuola a piedi.', 'Børnene går til fods i skole.'],
    ],
    passato: [
      [0, 'Ieri ___ al cinema.', 'I går gik jeg i biografen.'],
      [2, 'Marco ___ a Roma in treno.', 'Marco tog til Rom med toget.', 'm'],
      [3, 'Sabato ___ al mare.', 'Lørdag tog vi til havet.'],
    ],
    imperfetto: [
      [0, 'Da piccolo ___ spesso dai nonni.', 'Som lille tog jeg ofte hen til mine bedsteforældre.'],
      [5, 'Ogni domenica ___ in chiesa.', 'Hver søndag gik de i kirke.'],
      [3, 'Mentre ___ a casa, ha cominciato a piovere.', 'Mens vi gik hjem, begyndte det at regne.'],
    ],
    futuro: [
      [0, "L'anno prossimo ___ in Giappone.", 'Næste år tager jeg til Japan.'],
      [4, 'Quando ___ in Italia?', 'Hvornår tager I til Italien?'],
      [2, 'Domani Luca ___ dal medico.', 'I morgen går Luca til lægen.'],
    ],
    condizionale: [
      [0, '___ volentieri al concerto.', 'Jeg ville gerne tage til koncerten.'],
      [1, "___ a vivere all'estero?", 'Ville du flytte til udlandet?'],
      [5, 'Senza la pioggia ___ in spiaggia.', 'Uden regnen ville de tage på stranden.'],
    ],
  },
  venire: {
    presente: [
      [1, '___ con noi stasera?', 'Kommer du med os i aften?'],
      [0, '___ dalla Danimarca.', 'Jeg kommer fra Danmark.'],
      [5, 'Gli amici ___ a cena.', 'Vennerne kommer til middag.'],
    ],
    passato: [
      [2, 'Mia sorella ___ a trovarmi.', 'Min søster kom og besøgte mig.', 'f'],
      [5, 'Perché non ___ alla festa?', 'Hvorfor kom de ikke til festen?'],
      [0, '___ in Italia per studiare.', 'Jeg er kommet til Italien for at studere.'],
    ],
    imperfetto: [
      [2, 'Il nonno ___ sempre a Natale.', 'Bedstefar kom altid til jul.'],
      [5, 'Ogni estate ___ molti turisti.', 'Hver sommer kom der mange turister.'],
      [1, 'Da dove ___?', 'Hvor kom du fra?'],
    ],
    futuro: [
      [0, '___ alle otto.', 'Jeg kommer klokken otte.'],
      [3, '___ a trovarvi a Pasqua.', 'Vi kommer og besøger jer til påske.'],
      [2, 'Chi ___ alla riunione?', 'Hvem kommer til mødet?'],
    ],
    condizionale: [
      [0, '___ volentieri, ma devo lavorare.', 'Jeg ville gerne komme, men jeg skal arbejde.'],
      [4, '___ con noi in montagna?', 'Ville I tage med os til bjergene?'],
      [2, 'Marco ___, ma è malato.', 'Marco ville komme, men han er syg.'],
    ],
  },
  stare: {
    presente: [
      [1, 'Come ___?', 'Hvordan har du det?'],
      [0, '___ bene, grazie.', 'Jeg har det godt, tak.'],
      [3, '___ a casa stasera.', 'Vi bliver hjemme i aften.'],
    ],
    passato: [
      [0, '___ male tutta la notte.', 'Jeg har haft det dårligt hele natten.'],
      [5, '___ a Firenze una settimana.', 'De var i Firenze en uge.'],
      [2, 'Anna ___ a letto due giorni.', 'Anna lå i sengen i to dage.', 'f'],
    ],
    imperfetto: [
      [0, '___ per uscire quando hai telefonato.', 'Jeg var lige ved at gå, da du ringede.'],
      [2, 'Il bambino ___ zitto.', 'Drengen var stille.'],
      [5, '___ in giardino tutto il pomeriggio.', 'De var i haven hele eftermiddagen.'],
    ],
    futuro: [
      [1, '___ meglio domani.', 'Du får det bedre i morgen.'],
      [3, '___ in albergo tre notti.', 'Vi bliver på hotellet i tre nætter.'],
      [0, '___ attento.', 'Jeg skal nok passe på.'],
    ],
    condizionale: [
      [0, "___ meglio con un po' di riposo.", 'Jeg ville have det bedre med lidt hvile.'],
      [5, '___ volentieri qui.', 'De ville gerne blive her.'],
      [1, '___ più comodo sul divano.', 'Du ville sidde bedre i sofaen.'],
    ],
  },
  dire: {
    presente: [
      [0, '___ sempre la verità.', 'Jeg siger altid sandheden.'],
      [1, 'Cosa ___?', 'Hvad siger du?'],
      [5, '___ che domani pioverà.', 'De siger, at det regner i morgen.'],
    ],
    passato: [
      [2, 'Marco mi ___ che è stanco.', 'Marco har sagt til mig, at han er træt.'],
      [4, 'Cosa ___?', 'Hvad sagde I?'],
      [0, 'Non ___ niente.', 'Jeg sagde ingenting.'],
    ],
    imperfetto: [
      [2, 'La nonna ___ sempre: "Mangia!"', 'Bedstemor sagde altid: "Spis!"'],
      [5, '___ che era impossibile.', 'De sagde, at det var umuligt.'],
      [1, 'Cosa ___ prima?', 'Hvad var det, du sagde før?'],
    ],
    futuro: [
      [0, 'Glielo ___ domani.', 'Jeg siger det til ham i morgen.'],
      [5, 'Cosa ___ i tuoi genitori?', 'Hvad vil dine forældre sige?'],
      [3, 'Non ___ niente a nessuno.', 'Vi siger ikke noget til nogen.'],
    ],
    condizionale: [
      [1, 'Cosa ___ al mio posto?', 'Hvad ville du sige i mit sted?'],
      [0, '___ di sì.', 'Jeg ville sige ja.'],
      [2, 'Non ___ mai una bugia.', 'Han ville aldrig lyve.'],
    ],
  },
  dare: {
    presente: [
      [0, '___ il libro a Marco.', 'Jeg giver Marco bogen.'],
      [1, 'Mi ___ una mano?', 'Giver du mig en hånd?'],
      [5, 'Al cinema ___ un bel film.', 'I biografen viser de en god film.'],
    ],
    passato: [
      [3, '___ un regalo alla mamma.', 'Vi har givet mor en gave.'],
      [2, 'Il professore ci ___ molti compiti.', 'Læreren har givet os mange lektier.'],
      [0, 'Le ___ il mio numero.', 'Jeg gav hende mit nummer.'],
    ],
    imperfetto: [
      [2, 'La finestra ___ sul mare.', 'Vinduet vendte ud mod havet.'],
      [5, 'I nonni ci ___ sempre dei dolci.', 'Bedsteforældrene gav os altid slik.'],
      [0, 'Da studente ___ lezioni private.', 'Som studerende gav jeg privattimer.'],
    ],
    futuro: [
      [0, 'Ti ___ una risposta domani.', 'Jeg giver dig et svar i morgen.'],
      [3, '___ una festa per il suo compleanno.', 'Vi holder en fest til hans fødselsdag.'],
      [4, 'Mi ___ il vostro indirizzo?', 'Vil I give mig jeres adresse?'],
    ],
    condizionale: [
      [1, 'Mi ___ il sale, per favore?', 'Ville du række mig saltet?'],
      [0, 'Ti ___ ragione.', 'Jeg ville give dig ret.'],
      [5, 'Cosa ___ per una casa così?', 'Hvad ville de give for sådan et hus?'],
    ],
  },
  potere: {
    presente: [
      [0, 'Non ___ venire stasera.', 'Jeg kan ikke komme i aften.'],
      [1, '___ aiutarmi?', 'Kan du hjælpe mig?'],
      [3, '___ parlare italiano?', 'Kan vi tale italiensk?'],
    ],
    passato: [
      [0, 'Non ___ dormire.', 'Jeg kunne ikke sove.'],
      [5, 'Non ___ comprare i biglietti.', 'De kunne ikke købe billetterne.'],
      [3, 'Per fortuna ___ vedere il concerto.', 'Heldigvis kunne vi se koncerten.'],
    ],
    imperfetto: [
      [0, 'Da piccolo non ___ mangiare il pesce.', 'Som lille kunne jeg ikke spise fisk.'],
      [5, 'Non ___ uscire perché pioveva.', 'De kunne ikke gå ud, fordi det regnede.'],
      [1, 'Non ___ chiamarmi?', 'Kunne du ikke ringe til mig?'],
    ],
    futuro: [
      [1, 'Domani ___ riposarti.', 'I morgen kan du hvile dig.'],
      [0, 'Non ___ venire alla festa.', 'Jeg kan ikke komme til festen.'],
      [4, '___ usare la nostra macchina.', 'I kan bruge vores bil.'],
    ],
    condizionale: [
      [0, '___ avere un caffè?', 'Kunne jeg få en kop kaffe?'],
      [1, '___ chiudere la finestra?', 'Kunne du lukke vinduet?'],
      [3, '___ andare al mare domani.', 'Vi kunne tage til havet i morgen.'],
    ],
  },
  volere: {
    presente: [
      [0, '___ un gelato.', 'Jeg vil have en is.'],
      [1, 'Cosa ___ fare stasera?', 'Hvad vil du lave i aften?'],
      [5, '___ comprare una casa.', 'De vil købe et hus.'],
    ],
    passato: [
      [2, 'Marco non ___ mangiare la verdura.', 'Marco ville ikke spise grøntsagerne.'],
      [3, '___ provare la cucina locale.', 'Vi ville prøve det lokale køkken.'],
      [5, 'Non ___ pagare il conto.', 'De ville ikke betale regningen.'],
    ],
    imperfetto: [
      [0, 'Da piccolo ___ fare il pilota.', 'Som lille ville jeg være pilot.'],
      [2, '___ andare via.', 'Hun ville gerne gå.'],
      [3, '___ solo dormire.', 'Vi ville bare sove.'],
    ],
    futuro: [
      [1, '___ vedere le foto, immagino.', 'Du vil nok gerne se billederne.'],
      [5, 'Cosa ___ mangiare i bambini?', 'Hvad vil børnene mon spise?'],
      [4, 'Sicuramente ___ riposarvi.', 'I vil helt sikkert gerne hvile jer.'],
    ],
    condizionale: [
      [0, '___ un tavolo per due.', 'Jeg vil gerne have et bord til to.'],
      [3, '___ prenotare una camera.', 'Vi vil gerne bestille et værelse.'],
      [1, '___ venire con me?', 'Kunne du tænke dig at komme med mig?'],
    ],
  },
  dovere: {
    presente: [
      [0, '___ lavorare domani.', 'Jeg skal arbejde i morgen.'],
      [1, '___ studiare di più.', 'Du skal læse mere.'],
      [3, '___ partire presto.', 'Vi skal tage tidligt af sted.'],
    ],
    passato: [
      [0, '___ lavorare tutto il weekend.', 'Jeg måtte arbejde hele weekenden.'],
      [5, '___ pagare una multa.', 'De måtte betale en bøde.'],
      [2, 'Anna ___ chiamare il medico.', 'Anna måtte ringe til lægen.'],
    ],
    imperfetto: [
      [0, 'Da piccolo ___ aiutare in casa.', 'Som lille skulle jeg hjælpe til derhjemme.'],
      [3, '___ alzarci presto ogni giorno.', 'Vi skulle stå tidligt op hver dag.'],
      [2, 'Il treno ___ arrivare alle tre.', 'Toget skulle ankomme klokken tre.'],
    ],
    futuro: [
      [1, '___ prendere il treno delle sei.', 'Du bliver nødt til at tage toget klokken seks.'],
      [3, '___ cambiare casa.', 'Vi bliver nødt til at flytte.'],
      [5, "___ aspettare un po'.", 'De bliver nødt til at vente lidt.'],
    ],
    condizionale: [
      [1, '___ riposarti di più.', 'Du burde hvile dig mere.'],
      [0, '___ fare più sport.', 'Jeg burde dyrke mere sport.'],
      [4, '___ provare questo ristorante.', 'I burde prøve denne restaurant.'],
    ],
  },
  sapere: {
    presente: [
      [0, "Non ___ dov'è la stazione.", 'Jeg ved ikke, hvor stationen er.'],
      [1, '___ nuotare?', 'Kan du svømme?'],
      [5, 'Non ___ niente.', 'De ved ingenting.'],
    ],
    passato: [
      [0, '___ la notizia ieri.', 'Jeg hørte nyheden i går.'],
      [4, "Come ___ dell'incidente?", 'Hvordan fik I at vide, at der var sket en ulykke?'],
      [2, 'Marco ___ tutto da sua sorella.', 'Marco fik det hele at vide af sin søster.'],
    ],
    imperfetto: [
      [0, 'Non ___ che eri qui.', 'Jeg vidste ikke, at du var her.'],
      [2, '___ parlare tre lingue.', 'Hun kunne tale tre sprog.'],
      [5, '___ già la risposta.', 'De kendte allerede svaret.'],
    ],
    futuro: [
      [1, 'Domani ___ il risultato.', 'I morgen får du resultatet at vide.'],
      [3, 'Lo ___ presto.', 'Vi får det snart at vide.'],
      [5, 'Non lo ___ mai.', 'De får det aldrig at vide.'],
    ],
    condizionale: [
      [1, '___ dirmi che ore sono?', 'Kan du sige mig, hvad klokken er?'],
      [0, 'Non ___ cosa fare.', 'Jeg ville ikke vide, hvad jeg skulle gøre.'],
      [4, '___ consigliarmi un buon ristorante?', 'Kunne I anbefale mig en god restaurant?'],
    ],
  },
  uscire: {
    presente: [
      [0, '___ di casa alle otto.', 'Jeg går hjemmefra klokken otte.'],
      [1, '___ stasera?', 'Går du ud i aften?'],
      [5, 'I ragazzi ___ ogni sabato.', 'Drengene går ud hver lørdag.'],
    ],
    passato: [
      [0, 'Ieri sera non ___.', 'I går aftes gik jeg ikke ud.'],
      [2, 'Giulia ___ con le amiche.', 'Giulia gik ud med veninderne.', 'f'],
      [3, '___ dal cinema a mezzanotte.', 'Vi kom ud fra biografen ved midnat.'],
    ],
    imperfetto: [
      [3, 'Da giovani ___ tutte le sere.', 'Da vi var unge, gik vi ud hver aften.'],
      [2, 'Mentre ___, ha squillato il telefono.', 'Mens hun var på vej ud, ringede telefonen.'],
      [0, 'Non ___ mai quando pioveva.', 'Jeg gik aldrig ud, når det regnede.'],
    ],
    futuro: [
      [0, 'Domani ___ presto.', 'I morgen går jeg tidligt hjemmefra.'],
      [4, 'A che ora ___?', 'Hvornår går I hjemmefra?'],
      [2, 'Il nuovo libro ___ a marzo.', 'Den nye bog udkommer i marts.'],
    ],
    condizionale: [
      [0, '___ volentieri, ma sono stanco.', 'Jeg ville gerne gå ud, men jeg er træt.'],
      [1, '___ con me sabato?', 'Ville du gå ud med mig på lørdag?'],
      [5, 'Con il sole ___ di più.', 'Med sol ville de gå mere ud.'],
    ],
  },
  parlare: {
    presente: [
      [0, "___ un po' di italiano.", 'Jeg taler lidt italiensk.'],
      [1, '___ inglese?', 'Taler du engelsk?'],
      [3, '___ spesso di politica.', 'Vi taler tit om politik.'],
    ],
    passato: [
      [0, '___ con il direttore.', 'Jeg har talt med direktøren.'],
      [5, '___ per ore al telefono.', 'De talte i telefon i timevis.'],
      [4, '___ con Marco?', 'Har I talt med Marco?'],
    ],
    imperfetto: [
      [2, 'La nonna ___ solo il dialetto.', 'Bedstemor talte kun dialekt.'],
      [3, 'Mentre ___, è arrivato il treno.', 'Mens vi talte, kom toget.'],
      [0, 'Da piccolo ___ poco.', 'Som lille talte jeg ikke meget.'],
    ],
    futuro: [
      [0, 'Domani ___ con il capo.', 'I morgen taler jeg med chefen.'],
      [2, 'Chi ___ alla conferenza?', 'Hvem skal tale ved konferencen?'],
      [3, 'Ne ___ più tardi.', 'Vi taler om det senere.'],
    ],
    condizionale: [
      [0, 'Al tuo posto ___ con lui.', 'I dit sted ville jeg tale med ham.'],
      [1, 'Con più pratica ___ meglio.', 'Med mere øvelse ville du tale bedre.'],
      [5, 'Se fossero qui, ne ___ subito.', 'Hvis de var her, ville de straks tale om det.'],
    ],
  },
  mangiare: {
    presente: [
      [0, 'Non ___ la carne.', 'Jeg spiser ikke kød.'],
      [1, 'Cosa ___ a colazione?', 'Hvad spiser du til morgenmad?'],
      [3, 'La domenica ___ dai nonni.', 'Om søndagen spiser vi hos bedsteforældrene.'],
    ],
    passato: [
      [0, '___ troppo.', 'Jeg har spist for meget.'],
      [2, 'Paolo ___ una pizza enorme.', 'Paolo har spist en kæmpe pizza.'],
      [4, '___ bene in quel ristorante?', 'Fik I god mad på den restaurant?'],
    ],
    imperfetto: [
      [3, 'Da bambini ___ sempre la pasta.', 'Som børn spiste vi altid pasta.'],
      [2, 'Mentre ___, guardava la TV.', 'Mens han spiste, så han tv.'],
      [5, '___ insieme ogni sera.', 'De spiste sammen hver aften.'],
    ],
    futuro: [
      [3, 'Stasera ___ fuori.', 'I aften spiser vi ude.'],
      [1, 'Cosa ___ domani?', 'Hvad skal du spise i morgen?'],
      [5, '___ in albergo.', 'De spiser på hotellet.'],
    ],
    condizionale: [
      [0, '___ volentieri un gelato.', 'Jeg ville gerne spise en is.'],
      [1, 'Non ___ mai le lumache?', 'Ville du aldrig spise snegle?'],
      [3, '___ qualcosa, ma non abbiamo tempo.', 'Vi ville gerne spise noget, men vi har ikke tid.'],
    ],
  },
  cominciare: {
    presente: [
      [0, '___ a lavorare alle nove.', 'Jeg begynder at arbejde klokken ni.'],
      [2, 'Il corso ___ lunedì.', 'Kurset begynder mandag.'],
      [5, 'Quando ___ le vacanze?', 'Hvornår begynder ferien?'],
    ],
    passato: [
      [0, '___ un nuovo lavoro.', 'Jeg er begyndt på et nyt arbejde.'],
      [3, "___ a studiare l'italiano un anno fa.", 'Vi begyndte at lære italiensk for et år siden.'],
      [5, '___ la riunione senza di me.', 'De begyndte mødet uden mig.'],
    ],
    imperfetto: [
      [2, 'Il film ___ alle nove.', 'Filmen begyndte klokken ni.'],
      [0, 'Ogni giorno ___ con un caffè.', 'Hver dag begyndte jeg med en kop kaffe.'],
      [5, '___ a capire.', 'De begyndte at forstå.'],
    ],
    futuro: [
      [0, 'Lunedì ___ la dieta.', 'På mandag går jeg på kur.'],
      [2, 'La lezione ___ alle dieci.', 'Timen begynder klokken ti.'],
      [3, '___ i lavori a maggio.', 'Vi begynder arbejdet i maj.'],
    ],
    condizionale: [
      [0, '___ subito, ma manca il materiale.', 'Jeg ville begynde med det samme, men materialet mangler.'],
      [1, 'Da dove ___?', 'Hvor ville du begynde?'],
      [5, '___ domani, se fosse possibile.', 'De ville begynde i morgen, hvis det var muligt.'],
    ],
  },
  cercare: {
    presente: [
      [0, '___ le chiavi.', 'Jeg leder efter nøglerne.'],
      [1, 'Cosa ___?', 'Hvad leder du efter?'],
      [3, '___ un appartamento in centro.', 'Vi leder efter en lejlighed i centrum.'],
    ],
    passato: [
      [0, '___ dappertutto.', 'Jeg har ledt alle vegne.'],
      [5, '___ di aiutarmi.', 'De prøvede at hjælpe mig.'],
      [2, 'Ti ___ Marco.', 'Marco har ledt efter dig.'],
    ],
    imperfetto: [
      [0, '___ un regalo per mia madre.', 'Jeg ledte efter en gave til min mor.'],
      [2, '___ sempre di aiutare tutti.', 'Hun prøvede altid at hjælpe alle.'],
      [4, 'Cosa ___?', 'Hvad ledte I efter?'],
    ],
    futuro: [
      [0, '___ un lavoro in Italia.', 'Jeg vil søge arbejde i Italien.'],
      [3, '___ di arrivare presto.', 'Vi vil prøve at komme tidligt.'],
      [5, "Ti ___ all'aeroporto.", 'De vil lede efter dig i lufthavnen.'],
    ],
    condizionale: [
      [0, '___ una casa più grande.', 'Jeg ville lede efter et større hus.'],
      [1, 'Al mio posto ___ aiuto?', 'Ville du søge hjælp i mit sted?'],
      [3, '___ di capire.', 'Vi ville prøve at forstå.'],
    ],
  },
  prendere: {
    presente: [
      [0, '___ un caffè, grazie.', 'Jeg tager en kaffe, tak.'],
      [1, "___ l'autobus o la metro?", 'Tager du bussen eller metroen?'],
      [5, '___ le ferie in agosto.', 'De holder ferie i august.'],
    ],
    passato: [
      [0, '___ il treno delle sette.', 'Jeg tog toget klokken syv.'],
      [2, 'Chi ___ la mia penna?', 'Hvem har taget min kuglepen?'],
      [3, '___ un taxi.', 'Vi tog en taxa.'],
    ],
    imperfetto: [
      [0, 'Ogni mattina ___ il tram.', 'Hver morgen tog jeg sporvognen.'],
      [2, '___ sempre il caffè amaro.', 'Han drak altid kaffen uden sukker.'],
      [5, '___ il sole in terrazza.', 'De solede sig på terrassen.'],
    ],
    futuro: [
      [0, "___ l'aereo per Roma.", 'Jeg tager flyet til Rom.'],
      [4, 'Cosa ___ da bere?', 'Hvad vil I have at drikke?'],
      [2, 'Anna ___ una decisione domani.', 'Anna træffer en beslutning i morgen.'],
    ],
    condizionale: [
      [0, '___ volentieri un altro bicchiere.', 'Jeg ville gerne tage et glas til.'],
      [1, 'Al mio posto ___ quel lavoro?', 'Ville du tage det job i mit sted?'],
      [3, '___ il treno, ma c’è lo sciopero.', 'Vi ville tage toget, men der er strejke.'],
    ],
  },
  vedere: {
    presente: [
      [0, 'Non ___ niente senza occhiali.', 'Jeg kan ikke se noget uden briller.'],
      [1, '___ quella casa?', 'Kan du se det hus?'],
      [3, 'Ci ___ domani!', 'Vi ses i morgen!'],
    ],
    passato: [
      [0, '___ un bel film ieri.', 'Jeg så en god film i går.'],
      [4, '___ Marco?', 'Har I set Marco?'],
      [5, '___ il mare per la prima volta.', 'De så havet for første gang.'],
    ],
    imperfetto: [
      [2, 'Dalla finestra si ___ il mare.', 'Fra vinduet kunne man se havet.'],
      [0, 'Da piccolo ___ i nonni ogni domenica.', 'Som lille så jeg mine bedsteforældre hver søndag.'],
      [3, "Non ___ l'ora di partire.", 'Vi kunne ikke vente med at tage af sted.'],
    ],
    futuro: [
      [1, '___ che andrà tutto bene.', 'Du skal se, at det hele går godt.'],
      [0, 'Ti ___ domani.', 'Jeg ser dig i morgen.'],
      [3, '___ cosa fare.', 'Vi må se, hvad vi gør.'],
    ],
    condizionale: [
      [0, '___ volentieri quel film.', 'Jeg ville gerne se den film.'],
      [1, 'Da qui ___ tutta la città.', 'Herfra ville du kunne se hele byen.'],
      [5, '___ meglio con gli occhiali.', 'De ville se bedre med briller.'],
    ],
  },
  mettere: {
    presente: [
      [0, '___ il latte nel frigo.', 'Jeg sætter mælken i køleskabet.'],
      [1, 'Dove ___ le chiavi?', 'Hvor lægger du nøglerne?'],
      [5, '___ la musica troppo alta.', 'De skruer for højt op for musikken.'],
    ],
    passato: [
      [0, 'Dove ___ il passaporto?', 'Hvor har jeg lagt passet?'],
      [2, 'Maria ___ il vestito rosso.', 'Maria tog den røde kjole på.'],
      [3, '___ tutto in valigia.', 'Vi har lagt det hele i kufferten.'],
    ],
    imperfetto: [
      [2, '___ sempre lo zucchero nel caffè.', 'Han kom altid sukker i kaffen.'],
      [0, 'Da piccolo ___ i giocattoli sotto il letto.', 'Som lille lagde jeg legetøjet under sengen.'],
      [5, '___ i soldi in banca.', 'De satte pengene i banken.'],
    ],
    futuro: [
      [0, '___ le foto su internet.', 'Jeg lægger billederne på nettet.'],
      [1, 'Cosa ___ per la festa?', 'Hvad tager du på til festen?'],
      [3, '___ i fiori sul tavolo.', 'Vi sætter blomsterne på bordet.'],
    ],
    condizionale: [
      [0, 'Al tuo posto ___ un maglione.', 'I dit sted ville jeg tage en sweater på.'],
      [1, "Mi ___ un po' di zucchero?", 'Ville du komme lidt sukker i til mig?'],
      [3, '___ un quadro su quella parete.', 'Vi ville hænge et maleri på den væg.'],
    ],
  },
  leggere: {
    presente: [
      [0, '___ il giornale ogni mattina.', 'Jeg læser avisen hver morgen.'],
      [1, 'Cosa ___?', 'Hvad læser du?'],
      [5, 'I bambini ___ molto.', 'Børnene læser meget.'],
    ],
    passato: [
      [0, '___ un libro bellissimo.', 'Jeg har læst en vidunderlig bog.'],
      [4, '___ la mia email?', 'Har I læst min e-mail?'],
      [2, '___ tutto in un giorno.', 'Hun læste det hele på én dag.'],
    ],
    imperfetto: [
      [0, 'Da piccolo ___ i fumetti.', 'Som lille læste jeg tegneserier.'],
      [2, 'Mentre lui ___, lei dormiva.', 'Mens han læste, sov hun.'],
      [3, 'Ogni sera ___ una favola.', 'Hver aften læste vi et eventyr.'],
    ],
    futuro: [
      [0, 'In vacanza ___ molti libri.', 'På ferien læser jeg mange bøger.'],
      [1, '___ il contratto prima di firmare?', 'Læser du kontrakten, før du skriver under?'],
      [5, '___ la notizia domani.', 'De læser nyheden i morgen.'],
    ],
    condizionale: [
      [0, '___ di più, se avessi tempo.', 'Jeg ville læse mere, hvis jeg havde tid.'],
      [1, 'Mi ___ questa lettera?', 'Ville du læse dette brev op for mig?'],
      [3, '___ volentieri il tuo libro.', 'Vi ville gerne læse din bog.'],
    ],
  },
  scrivere: {
    presente: [
      [0, '___ una email al mio capo.', 'Jeg skriver en e-mail til min chef.'],
      [2, 'Mia figlia ___ poesie.', 'Min datter skriver digte.'],
      [4, '___ a mano o al computer?', 'Skriver I i hånden eller på computer?'],
    ],
    passato: [
      [0, 'Ti ___ ieri.', 'Jeg skrev til dig i går.'],
      [5, '___ un libro insieme.', 'De har skrevet en bog sammen.'],
      [1, '___ la lista della spesa?', 'Har du skrevet indkøbssedlen?'],
    ],
    imperfetto: [
      [0, 'Da giovane ___ un diario.', 'Da jeg var ung, skrev jeg dagbog.'],
      [3, 'Ci ___ lettere ogni settimana.', 'Vi skrev breve til hinanden hver uge.'],
      [2, 'Mentre ___, pensava a lei.', 'Mens han skrev, tænkte han på hende.'],
    ],
    futuro: [
      [0, 'Ti ___ appena arrivo.', 'Jeg skriver til dig, så snart jeg er fremme.'],
      [3, '___ al Comune.', 'Vi skriver til kommunen.'],
      [2, 'Chi ___ il rapporto?', 'Hvem skal skrive rapporten?'],
    ],
    condizionale: [
      [0, 'Al tuo posto gli ___ subito.', 'I dit sted ville jeg skrive til ham med det samme.'],
      [1, "Mi ___ l'indirizzo?", 'Ville du skrive adressen til mig?'],
      [5, '___ di più, ma non hanno tempo.', 'De ville skrive mere, men de har ikke tid.'],
    ],
  },
  bere: {
    presente: [
      [0, 'Non ___ alcolici.', 'Jeg drikker ikke alkohol.'],
      [1, 'Cosa ___?', 'Hvad drikker du?'],
      [3, '___ un caffè insieme?', 'Skal vi drikke en kop kaffe sammen?'],
    ],
    passato: [
      [0, '___ troppo vino.', 'Jeg har drukket for meget vin.'],
      [2, 'Marco ___ tutta la birra.', 'Marco har drukket alt øllet.'],
      [4, '___ qualcosa?', 'Har I fået noget at drikke?'],
    ],
    imperfetto: [
      [3, 'Da ragazzi ___ solo acqua.', 'Da vi var unge, drak vi kun vand.'],
      [2, 'Il nonno ___ sempre un bicchiere di vino a pranzo.', 'Bedstefar drak altid et glas vin til frokost.'],
      [0, 'A quei tempi ___ troppo caffè.', 'Dengang drak jeg for meget kaffe.'],
    ],
    futuro: [
      [3, 'Stasera ___ alla tua salute.', 'I aften drikker vi din skål.'],
      [0, 'Domani ___ solo acqua.', 'I morgen drikker jeg kun vand.'],
      [5, 'Cosa ___ gli ospiti?', 'Hvad skal gæsterne drikke?'],
    ],
    condizionale: [
      [0, '___ volentieri una birra.', 'Jeg ville gerne have en øl.'],
      [1, '___ un tè?', 'Kunne du tænke dig en kop te?'],
      [4, "Non ___ quell'acqua, vero?", 'I ville vel ikke drikke det vand?'],
    ],
  },
  rimanere: {
    presente: [
      [0, 'Stasera ___ a casa.', 'I aften bliver jeg hjemme.'],
      [1, 'Quanto tempo ___ a Roma?', 'Hvor længe bliver du i Rom?'],
      [5, '___ solo due giorni.', 'De bliver kun to dage.'],
    ],
    passato: [
      [0, '___ a casa tutto il giorno.', 'Jeg blev hjemme hele dagen.'],
      [5, '___ senza parole.', 'De blev målløse.'],
      [2, 'Sara ___ a Parigi un mese.', 'Sara blev i Paris en måned.', 'f'],
    ],
    imperfetto: [
      [2, 'Il nonno ___ sempre in giardino.', 'Bedstefar blev altid i haven.'],
      [3, "D'estate ___ in città.", 'Om sommeren blev vi i byen.'],
      [0, '___ spesso sveglio fino a tardi.', 'Jeg blev tit oppe til sent.'],
    ],
    futuro: [
      [0, '___ qui fino a domenica.', 'Jeg bliver her til søndag.'],
      [4, '___ a cena?', 'Bliver I til middag?'],
      [2, 'Il negozio ___ chiuso ad agosto.', 'Butikken holder lukket i august.'],
    ],
    condizionale: [
      [0, '___ volentieri un altro giorno.', 'Jeg ville gerne blive en dag til.'],
      [1, "___ ancora un po'?", 'Ville du blive lidt endnu?'],
      [3, '___, ma dobbiamo partire.', 'Vi ville blive, men vi skal af sted.'],
    ],
  },
  dormire: {
    presente: [
      [0, '___ otto ore ogni notte.', 'Jeg sover otte timer hver nat.'],
      [1, '___ bene?', 'Sover du godt?'],
      [2, 'Il bambino ___ già.', 'Barnet sover allerede.'],
    ],
    passato: [
      [0, 'Non ___ bene stanotte.', 'Jeg har ikke sovet godt i nat.'],
      [3, '___ in un albergo vicino alla stazione.', 'Vi sov på et hotel nær stationen.'],
      [1, '___ abbastanza?', 'Har du fået sovet nok?'],
    ],
    imperfetto: [
      [2, 'Quando sono arrivato, lei ___.', 'Da jeg kom, sov hun.'],
      [0, 'Da piccolo ___ con la luce accesa.', 'Som lille sov jeg med lyset tændt.'],
      [5, 'I gatti ___ sul divano.', 'Kattene sov på sofaen.'],
    ],
    futuro: [
      [0, 'Stanotte ___ da un amico.', 'I nat sover jeg hos en ven.'],
      [3, '___ in tenda.', 'Vi sover i telt.'],
      [4, 'Dove ___?', 'Hvor skal I sove?'],
    ],
    condizionale: [
      [0, '___ tutto il giorno.', 'Jeg kunne sove hele dagen.'],
      [1, '___ meglio con meno caffè.', 'Du ville sove bedre med mindre kaffe.'],
      [5, '___ di più, ma cominciano a lavorare presto.', 'De ville sove mere, men de begynder tidligt på arbejde.'],
    ],
  },
  partire: {
    presente: [
      [0, '___ domani mattina.', 'Jeg rejser i morgen tidlig.'],
      [2, 'Il treno ___ alle otto.', 'Toget kører klokken otte.'],
      [3, '___ per le vacanze.', 'Vi tager på ferie.'],
    ],
    passato: [
      [5, '___ ieri sera.', 'De rejste i går aftes.'],
      [2, 'Laura ___ per Londra.', 'Laura er rejst til London.', 'f'],
      [0, '___ in ritardo.', 'Jeg kom for sent af sted.'],
    ],
    imperfetto: [
      [3, 'Ogni estate ___ per la Sardegna.', 'Hver sommer tog vi til Sardinien.'],
      [2, 'Il treno ___ quando sono arrivato.', 'Toget var ved at køre, da jeg kom.'],
      [5, "___ sempre all'alba.", 'De tog altid af sted ved daggry.'],
    ],
    futuro: [
      [0, '___ fra una settimana.', 'Jeg rejser om en uge.'],
      [4, 'Quando ___?', 'Hvornår rejser I?'],
      [2, "L'aereo ___ in ritardo.", 'Flyet afgår forsinket.'],
    ],
    condizionale: [
      [0, '___ subito, se potessi.', 'Jeg ville rejse med det samme, hvis jeg kunne.'],
      [1, '___ senza di me?', 'Ville du rejse uden mig?'],
      [3, '___ volentieri con voi.', 'Vi ville gerne rejse med jer.'],
    ],
  },
  finire: {
    presente: [
      [0, '___ di lavorare alle cinque.', 'Jeg får fri klokken fem.'],
      [1, 'Quando ___ gli studi?', 'Hvornår bliver du færdig med studiet?'],
      [5, '___ sempre tardi.', 'De bliver altid færdige sent.'],
    ],
    passato: [
      [0, '___ il libro.', 'Jeg er færdig med bogen.'],
      [3, '___ i compiti.', 'Vi er færdige med lektierne.'],
      [2, 'Paolo ___ tutto il pane.', 'Paolo har spist alt brødet.'],
    ],
    imperfetto: [
      [0, '___ sempre di lavorare tardi.', 'Jeg fik altid sent fri.'],
      [2, 'La lezione ___ alle sei.', 'Timen sluttede klokken seks.'],
      [5, 'Non ___ mai in tempo.', 'De blev aldrig færdige til tiden.'],
    ],
    futuro: [
      [0, '___ il progetto entro venerdì.', 'Jeg bliver færdig med projektet inden fredag.'],
      [4, 'A che ora ___?', 'Hvornår bliver I færdige?'],
      [2, 'Lo spettacolo ___ tardi.', 'Forestillingen slutter sent.'],
    ],
    condizionale: [
      [0, '___ prima con il tuo aiuto.', 'Jeg ville blive hurtigere færdig med din hjælp.'],
      [1, 'Se ti aiuto, lo ___ entro stasera?', 'Hvis jeg hjælper dig, ville du så blive færdig med det i aften?'],
      [3, '___ in tempo, ma manca un pezzo.', 'Vi ville blive færdige til tiden, men der mangler en del.'],
    ],
  },
  capire: {
    presente: [
      [0, 'Non ___ la domanda.', 'Jeg forstår ikke spørgsmålet.'],
      [1, "___ l'italiano?", 'Forstår du italiensk?'],
      [5, '___ tutto.', 'De forstår alt.'],
    ],
    passato: [
      [0, 'Non ___.', 'Jeg forstod det ikke.'],
      [4, '___ la spiegazione?', 'Har I forstået forklaringen?'],
      [2, 'Finalmente Marco ___ il problema.', 'Endelig har Marco forstået problemet.'],
    ],
    imperfetto: [
      [0, 'Da piccolo non ___ i grandi.', 'Som lille forstod jeg ikke de voksne.'],
      [2, 'Non ___ cosa succedeva.', 'Hun forstod ikke, hvad der skete.'],
      [3, 'Non ___ niente.', 'Vi forstod ingenting.'],
    ],
    futuro: [
      [1, 'Un giorno ___.', 'En dag forstår du det.'],
      [3, 'Con il tempo ___.', 'Med tiden forstår vi det.'],
      [5, 'Non ___ mai.', 'De forstår det aldrig.'],
    ],
    condizionale: [
      [2, 'Mia madre non ___.', 'Min mor ville ikke forstå det.'],
      [0, '___, se me lo spiegassi.', 'Jeg ville forstå det, hvis du forklarede mig det.'],
      [5, '___ meglio con un esempio.', 'De ville forstå det bedre med et eksempel.'],
    ],
  },
  arrivare: {
    presente: [
      [0, '___ subito!', 'Jeg kommer lige!'],
      [2, 'Il treno ___ alle tre.', 'Toget ankommer klokken tre.'],
      [5, 'Gli ospiti ___ stasera.', 'Gæsterne kommer i aften.'],
    ],
    passato: [
      [0, '___ in ritardo.', 'Jeg kom for sent.'],
      [3, '___ a Roma ieri.', 'Vi ankom til Rom i går.'],
      [2, 'La lettera ___ stamattina.', 'Brevet kom i morges.', 'f'],
    ],
    imperfetto: [
      [2, "L'autobus ___ sempre in ritardo.", 'Bussen kom altid for sent.'],
      [0, 'Quando ___ a casa, lui usciva.', 'Når jeg kom hjem, gik han.'],
      [5, 'Ogni estate ___ i turisti.', 'Hver sommer kom turisterne.'],
    ],
    futuro: [
      [0, '___ verso le sei.', 'Jeg kommer omkring klokken seks.'],
      [4, 'Quando ___?', 'Hvornår ankommer I?'],
      [2, 'Il pacco ___ domani.', 'Pakken kommer i morgen.'],
    ],
    condizionale: [
      [0, '___ prima in macchina.', 'Jeg ville komme hurtigere frem i bil.'],
      [5, '___ in tempo con il treno.', 'De ville nå det til tiden med toget.'],
      [1, 'A che ora ___?', 'Hvornår ville du komme?'],
    ],
  },
  tornare: {
    presente: [
      [0, '___ a casa alle sei.', 'Jeg kommer hjem klokken seks.'],
      [1, 'Quando ___?', 'Hvornår kommer du tilbage?'],
      [5, '___ in Italia ogni estate.', 'De tager tilbage til Italien hver sommer.'],
    ],
    passato: [
      [0, '___ ieri dalle vacanze.', 'Jeg kom hjem fra ferie i går.'],
      [2, 'Marco ___ a casa tardi.', 'Marco kom sent hjem.', 'm'],
      [3, '___ in treno.', 'Vi tog toget hjem.'],
    ],
    imperfetto: [
      [3, 'Da piccoli ___ a casa a piedi.', 'Som små gik vi hjem til fods.'],
      [2, 'Papà ___ sempre tardi dal lavoro.', 'Far kom altid sent hjem fra arbejde.'],
      [5, '___ ogni anno nello stesso albergo.', 'De tog hvert år tilbage til det samme hotel.'],
    ],
    futuro: [
      [0, '___ presto.', 'Jeg kommer snart tilbage.'],
      [2, 'La primavera ___.', 'Foråret kommer igen.'],
      [3, "___ l'anno prossimo.", 'Vi kommer tilbage næste år.'],
    ],
    condizionale: [
      [0, '___ subito a Napoli.', 'Jeg ville tage tilbage til Napoli med det samme.'],
      [1, '___ a vivere qui?', 'Ville du flytte tilbage hertil?'],
      [5, '___ volentieri.', 'De ville gerne komme tilbage.'],
    ],
  },
  alzarsi: {
    presente: [
      [0, 'Di solito ___ alle sette.', 'Jeg står som regel op klokken syv.'],
      [1, 'A che ora ___?', 'Hvornår står du op?'],
      [5, 'I bambini ___ presto.', 'Børnene står tidligt op.'],
    ],
    passato: [
      [0, 'Stamattina ___ tardi.', 'I morges stod jeg sent op.'],
      [2, 'Giulia ___ alle sei.', 'Giulia stod op klokken seks.', 'f'],
      [3, '___ prima del sole.', 'Vi stod op før solen.'],
    ],
    imperfetto: [
      [0, 'Da studente ___ a mezzogiorno.', 'Som studerende stod jeg op ved middagstid.'],
      [2, "Il nonno ___ sempre all'alba.", 'Bedstefar stod altid op ved daggry.'],
      [4, 'A che ora ___ allora?', 'Hvornår stod I op dengang?'],
    ],
    futuro: [
      [0, 'Domani ___ presto.', 'I morgen står jeg tidligt op.'],
      [3, '___ alle cinque per partire.', 'Vi står op klokken fem for at tage af sted.'],
      [1, '___ tardi domenica?', 'Står du sent op på søndag?'],
    ],
    condizionale: [
      [0, 'Non ___ mai così presto.', 'Jeg ville aldrig stå så tidligt op.'],
      [1, "___ con me per vedere l'alba?", 'Ville du stå op sammen med mig og se solopgangen?'],
      [5, '___ più tardi, se potessero.', 'De ville stå senere op, hvis de kunne.'],
    ],
  },
  chiamarsi: {
    presente: [
      [0, '___ Luca.', 'Jeg hedder Luca.'],
      [1, 'Come ___?', 'Hvad hedder du?'],
      [2, 'Come ___ tua sorella?', 'Hvad hedder din søster?'],
    ],
    passato: [
      [2, 'Il paese ___ così fino al 1900.', 'Landsbyen hed sådan indtil år 1900.', 'm'],
      [2, 'La via ___ Via Roma fino al 1946.', 'Gaden hed Via Roma indtil 1946.', 'f'],
    ],
    imperfetto: [
      [2, 'Come ___ il tuo primo cane?', 'Hvad hed din første hund?'],
      [5, 'I nonni ___ Pietro e Rosa.', 'Bedsteforældrene hed Pietro og Rosa.'],
      [1, 'Come ___ da piccolo?', 'Hvad blev du kaldt som lille?'],
    ],
    futuro: [
      [2, 'Il bambino ___ Leonardo.', 'Drengen kommer til at hedde Leonardo.'],
      [2, 'Come ___ il nuovo negozio?', 'Hvad skal den nye butik hedde?'],
      [5, 'Le gemelle ___ Anna e Sofia.', 'Tvillingerne kommer til at hedde Anna og Sofia.'],
    ],
    condizionale: [
      [0, 'In Italia ___ Giorgio.', 'I Italien ville jeg hedde Giorgio.'],
      [1, 'Come ___ in italiano?', 'Hvad ville du hedde på italiensk?'],
      [5, 'In Italia ___ Giovanni e Maria.', 'I Italien ville de hedde Giovanni og Maria.'],
    ],
  },
}
