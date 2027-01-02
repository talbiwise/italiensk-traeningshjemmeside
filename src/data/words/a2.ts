import { themes } from './types'

export const WORDS_A2 = themes('A2', [
  {
    id: 'salute', title: 'Kroppen og helbredet', sub: 'Når noget gør ondt',
    tip: 'Ondt i noget hedder avere mal di: ho mal di testa. Gør en bestemt del ondt, kan man sige mi fa male il ginocchio. Nødnummeret i Italien er 112.',
    words: `la testa|hovedet|Jeg har ondt i hovedet.|Ho mal di ___.|testa|Efter mal di står kropsdelen uden artikel.
lo stomaco|maven|Jeg har ondt i maven.|Ho mal di ___.|stomaco / pancia|Pancia er maven udenpå, og stomaco er mavesækken. Begge bruges om ondt i maven.
la gola|halsen|Jeg har ondt i halsen.|Ho mal di ___.|gola|La gola er halsen indeni. Udenpå hedder den il collo.
la schiena|ryggen|Min ryg gør ondt.|Mi fa male la ___.|schiena|Italiensk siger «ryggen gør mig ondt», uden «min».
il ginocchio|knæet|Knæene gør ondt.|Mi fanno male le ___.|ginocchia / ginocchi|Uregelmæssigt flertal: le ginocchia, hunkøn. I ginocchi findes også, men her står der le.
la mano|hånden|Giv mig hånden.|Dammi la ___.|mano|Hunkøn, selv om det ender på -o: la mano, le mani.
la febbre|feberen|Barnet har feber.|Il bambino ha la ___.|febbre|På italiensk har feber artikel: avere la febbre.
il raffreddore|forkølelsen|Jeg er forkølet.|Ho il ___.|raffreddore|Man «har» en forkølelse. Man kan også sige sono raffreddato.
la ricetta|recepten|Skal man have recept?|Ci vuole la ___?|ricetta|La ricetta er også en opskrift.
guarire|blive rask|Min far er blevet rask.|Mio padre è ___.|guarito|Guarire tager essere: è guarito.
stare male|have det dårligt|I går havde jeg det dårligt.|Ieri ___ male.|stavo / sono stato / sono stata|En tilstand i fortiden: stavo male.
il dolore|smerten|Smerten er væk.|Il ___ è passato.|dolore|Passare betyder her «gå over».`,
  },
  {
    id: 'viaggio', title: 'På rejse', sub: 'Tog, fly og hotel',
    tip: 'Papirbilletter til regionaltog skal stemples i maskinen på perronen før afgang (convalidare). Spørg, hvis du er i tvivl, for der er bøde for at glemme det.',
    words: `il binario|sporet, perronen|Toget kører fra spor fem.|Il treno parte dal ___ cinque.|binario
il ritardo|forsinkelsen|Flyet er forsinket.|L’aereo è in ___.|ritardo|Essere in ritardo er at være forsinket. Tardi er «sent» om klokken.
la coincidenza|forbindelsen|Jeg har misset min forbindelse.|Ho perso la ___.|coincidenza|Coincidenza er også et tilfælde: che coincidenza!
la valigia|kufferten|Jeg skal pakke kufferten.|Devo fare la ___.|valigia|Pakke er fare la valigia, og pakke ud er disfare.
prenotare|bestille, reservere|Jeg har bestilt et værelse.|Ho ___ una camera.|prenotato|Om en plads eller et værelse bruger man prenotare. Ordinare er at bestille mad.
la camera doppia|dobbeltværelset|Et dobbeltværelse til tre nætter.|Una camera ___ per tre notti.|doppia / matrimoniale|Una doppia har som regel to senge, og una matrimoniale har én stor.
andata e ritorno|tur-retur|En returbillet til Cefalù.|Un biglietto di andata e ___ per Cefalù.|ritorno|Kun ud er solo andata.
scendere|stå af, gå ned|Hvor skal jeg stå af?|Dove devo ___?|scendere|Stå på er salire.
l’aereo|flyet|Flyet lander klokken otte.|L’___ atterra alle otto.|aereo
il passaporto|passet|Glem ikke passet!|Non dimenticare il ___!|passaporto
il soggiorno|opholdet|Jeg ønsker Dem et godt ophold.|Le auguro un buon ___.|soggiorno|Soggiorno er også stuen i et hus.
noleggiare|leje (bil, cykel)|Vi vil gerne leje en bil.|Vorremmo ___ una macchina.|noleggiare|Man lejer en bil med noleggiare, men en bolig med affittare.`,
  },
  {
    id: 'cucina', title: 'Mad og restaurant', sub: 'Menuen og køkkenet',
    tip: 'En italiensk menu går fra antipasto (forret) til primo (pasta eller ris), secondo (kød eller fisk) og contorno (tilbehør). Man behøver ikke bestille det hele. Il coperto er en fast pris per person for brød og borddækning.',
    words: `l’antipasto|forretten|Vi tager en forret til to.|Prendiamo un ___ per due.|antipasto
il contorno|tilbehøret|Som tilbehør vil jeg have en salat.|Come ___ vorrei un’insalata.|contorno|Tilbehør bestilles for sig og følger ikke med kødet.
il piatto|tallerkenen, retten|Hvad er den lokale specialitet? (typiske ret)|Qual è il ___ tipico?|piatto|Piatto er både tallerkenen og retten på den.
la forchetta|gaflen|Jeg mangler en gaffel.|Mi manca una ___.|forchetta
il coltello|kniven|Kniven skærer ikke.|Il ___ non taglia.|coltello
il cucchiaio|skeen|Kan jeg få en ske?|Posso avere un ___?|cucchiaio|En teske er un cucchiaino.
assaggiare|smage på|Vil du smage caponataen?|Vuoi ___ la caponata?|assaggiare / provare|Assaggiare er at smage på noget for at prøve det.
piccante|stærk, krydret|Er saucen stærk?|Il sugo è ___?|piccante|Forte er stærk om smag i almindelighed og kaffe, mens piccante er chilistærk.
salato|salt|Suppen er for salt.|La zuppa è troppo ___.|salata|Zuppa er hunkøn: salata.
cuocere|koge, stege, bage|Pastaen skal koge i ti minutter.|La pasta deve ___ dieci minuti.|cuocere|Cucinare er at lave mad. Cuocere er selve kogningen eller stegningen.
la mancia|drikkepengene|Vi har lagt drikkepenge.|Abbiamo lasciato la ___.|mancia|Drikkepenge er frivillige i Italien.
apparecchiare|dække bord|Kan du dække bord?|Puoi ___ la tavola?|apparecchiare|Det modsatte, at tage af bordet, er sparecchiare.`,
  },
  {
    id: 'tempo', title: 'Vejret og årstiderne', sub: 'Det regner, det blæser',
    tip: 'Vejret «gør» man på italiensk: fa caldo, fa freddo, fa bel tempo. Solen og vinden «er der»: c’è il sole, c’è vento. Scirocco er den varme vind fra syd, som kan gøre luften i Palermo tung og støvet.',
    words: `piovere|regne|I morgen regner det.|Domani ___.|piove / pioverà|Verbet står altid i ental, for der er ikke nogen, der gør det.
la neve|sneen|Der er sne på Etna.|C’è la ___ sull’Etna.|neve
il vento|vinden|Det blæser meget i dag.|Oggi c’è molto ___.|vento|«Det blæser» hedder c’è vento.
il sole|solen|Solen skinner.|C’è il ___.|sole
la nuvola|skyen|Der er ikke en sky.|Non c’è una ___.|nuvola
il temporale|tordenvejret|I nat kom der et tordenvejr.|Stanotte c’è stato un ___.|temporale
caldo|varm, varmen|Det er for varmt i august.|Ad agosto fa troppo ___.|caldo|Om vejret er det fa caldo. Om en ting er det è caldo.
la primavera|foråret|Om foråret blomstrer mandeltræerne.|In ___ fioriscono i mandorli.|primavera|Årstider tager in: in primavera, in autunno.
l’estate|sommeren|Om sommeren er stranden fuld.|D’___ la spiaggia è piena.|estate|Man siger d’estate eller in estate. Estate er hunkøn.
l’inverno|vinteren|Vinteren er mild her.|Qui l’___ è mite.|inverno
l’umidità|fugtigheden|Problemet er fugtigheden.|Il problema è l’___.|umidità|Ord på -ità er hunkøn og har accent.
bagnato|våd|Mine sko er våde.|Ho le scarpe ___.|bagnate|Scarpe er hunkøn flertal: bagnate.`,
  },
  {
    id: 'carattere', title: 'Mennesker og følelser', sub: 'Glad, vred, genert',
    tip: 'Simpatico betyder «rar» eller «behagelig», ikke «medfølende». Bravo er «dygtig» eller «et godt menneske», mens buono er «god» om hjertet eller om mad.',
    words: `contento|glad, tilfreds|Jeg er glad for at være her. (en kvinde taler)|Sono ___ di essere qui.|contenta / felice|En kvinde taler, så det er contenta. Felice er lidt stærkere.
triste|trist|Hvorfor er du trist?|Perché sei ___?|triste|Ens for mænd og kvinder.
arrabbiato|vred|Min mor er vred på mig.|Mia madre è ___ con me.|arrabbiata|Vred på nogen: arrabbiato con.
simpatico|rar, sympatisk|Naboerne er rare.|I vicini sono ___.|simpatici|Hankøn flertal på -ci uden h: simpatici.
timido|genert|Hun er lidt genert.|È un po’ ___.|timida|Hunkøn ental: timida.
geloso|jaloux|Luca er jaloux.|Luca è ___.|geloso
preoccupato|bekymret|Mine forældre er bekymrede.|I miei genitori sono ___.|preoccupati|Hankøn flertal: preoccupati.
la paura|frygten|Jeg er bange for hunde.|Ho ___ dei cani.|paura|Være bange er avere paura di: di + i = dei.
ridere|le, grine|Du får mig altid til at grine.|Mi fai sempre ___.|ridere|Fare + grundform: «få nogen til at».
piangere|græde|Babyen græder hele natten.|Il neonato ___ tutta la notte.|piange
la fiducia|tilliden|Jeg har tillid til dig.|Ho ___ in te.|fiducia|Tillid til nogen: fiducia in.
andare d’accordo|komme godt ud af det|Vi kommer godt ud af det med hinanden.|Andiamo d’___.|accordo|Essere d’accordo er «at være enig».`,
  },
  {
    id: 'telefono', title: 'Telefon og internet', sub: 'Wifi, beskeder og problemer',
    tip: 'Man tager telefonen med pronto? Wifi udtales «uai-fai». At ringe til nogen er chiamare med akkusativ eller telefonare a med dativ.',
    words: `il cellulare|mobiltelefonen|Min mobil er løbet tør for strøm.|Il mio ___ è scarico.|cellulare / telefono / telefonino|Scarico er «afladet».
la rete|nettet, netværket|Der er ikke noget net her.|Qui non c’è ___.|rete / campo|Rete er netværket. Manglende dækning hedder også non c’è campo.
la password|adgangskoden|Hvad er adgangskoden til wifi?|Qual è la ___ del wifi?|password|Engelsk ord, hunkøn på italiensk.
il messaggio|beskeden|Jeg sender dig en besked.|Ti mando un ___.|messaggio
spedire|sende|Jeg har sendt pakken i går.|Ho ___ il pacco ieri.|spedito / mandato / inviato|Spedire er med post. Mandare er mere almindeligt om beskeder.
scaricare|hente, downloade|Du skal hente appen.|Devi ___ l’app.|scaricare
il caricatore|opladeren|Har du en oplader?|Hai un ___?|caricatore / caricabatterie|Caricabatterie er lige så almindeligt.
la presa|stikkontakten|Er der en stikkontakt?|C’è una ___?|presa
funzionare|virke|Internettet virker ikke.|Internet non ___.|funziona / va|Internet står uden artikel på italiensk.
cancellare|slette, aflyse|Jeg har slettet billederne ved en fejl.|Ho ___ le foto per sbaglio.|cancellato|Cancellare er også at aflyse. En fest aflyser man også med annullare.
il sito|hjemmesiden|Åbningstiderne står på hjemmesiden.|Gli orari sono sul ___.|sito
accendere|tænde|Kan du tænde lyset?|Puoi ___ la luce?|accendere|Det modsatte er spegnere, at slukke.`,
  },
])
