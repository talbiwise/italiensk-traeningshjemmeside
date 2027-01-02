import { themes } from './types'

export const WORDS_A2C = themes('A2', [
  {
    id: 'hjemmet', title: 'Husarbejde og ting i hjemmet', sub: 'Vaske, stryge og reparere',
    tip: 'Husarbejde hedder le faccende. Mange opgaver siges med fare: fare il bucato (vaske tøj), fare il letto (rede seng).',
    words: `fare il bucato|vaske tøj|I dag vasker jeg tøj.|Oggi faccio il ___.|bucato|Il bucato er vasketøjet.
stirare|stryge tøj|Jeg hader at stryge.|Odio ___.|stirare
spolverare|støve af|Kan du støve reolen af?|Puoi ___ lo scaffale?|spolverare
passare l’aspirapolvere|støvsuge|Jeg støvsuger om lørdagen.|Il sabato passo l’___.|aspirapolvere|Man «fører støvsugeren»: passare l’aspirapolvere.
la scopa|kosten|Kosten står bag døren.|La ___ è dietro la porta.|scopa|Scopa er også et kendt italiensk kortspil.
il secchio|spanden|Spanden er fuld af vand.|Il ___ è pieno d’acqua.|secchio
buttare|smide ud|Har du smidt brødet ud?|Hai ___ il pane?|buttato / buttato via
mettere in ordine|rydde op|Ryd op på værelset! (til en ven)|Metti in ___ la camera!|ordine|Ordret «sætte i orden».
sporco|beskidt|Glassene er beskidte.|I bicchieri sono ___.|sporchi|Hankøn flertal får h: sporchi.
pulito|ren|Skjorten er ren.|La camicia è ___.|pulita
rotto|i stykker|Vaskemaskinen er i stykker.|La lavatrice è ___.|rotta
la luce|lyset|Lyset i gangen virker ikke.|La ___ nel corridoio non funziona.|luce
il rubinetto|vandhanen|Vandhanen drypper.|Il ___ perde.|rubinetto|Perdere betyder her «være utæt».
lo spazzolino|tandbørsten|Jeg har glemt tandbørsten.|Ho dimenticato lo ___.|spazzolino
il dentifricio|tandpastaen|Der er ikke mere tandpasta.|Non c’è più ___.|dentifricio
il pettine|kammen|Har du en kam?|Hai un ___?|pettine`,
  },
  {
    id: 'shopping', title: 'I butikken', sub: 'Prøve, bytte og betale',
    tip: 'I en tøjbutik spørger ekspedienten serve aiuto? (har du brug for hjælp?). Vil du bare kigge, siger du do solo un’occhiata.',
    words: `il cliente|kunden|Kunden har altid ret.|Il ___ ha sempre ragione.|cliente
la vetrina|udstillingsvinduet|Jeg har set skoene i vinduet.|Ho visto le scarpe in ___.|vetrina
il regalo|gaven|Det er en gave til min far.|È un ___ per mio padre.|regalo
regalare|forære|Hvad forærer vi Anna?|Che cosa ___ ad Anna?|regaliamo
restituire|levere tilbage|Jeg vil gerne levere denne trøje tilbage.|Vorrei ___ questo maglione.|restituire
la misura|størrelsen, målet|Har De den i min størrelse?|Ce l’ha della mia ___?|misura / taglia|Tøj har en taglia, sko har et numero, og misura bruges om begge.
il colore|farven|Jeg kan ikke lide farven.|Non mi piace il ___.|colore
la lana|ulden|Den er af uld.|È di ___.|lana|Materiale tager di: di lana, di cotone.
il cotone|bomulden|En skjorte af bomuld.|Una camicia di ___.|cotone
la pelle|læderet, huden|En taske af læder.|Una borsa di ___.|pelle|Samme ord som huden.
l’oro|guldet|Ringen er af guld.|L’anello è d’___.|oro
l’argento|sølvet|Hun har øreringe af sølv.|Ha gli orecchini d’___.|argento
la collana|halskæden|Halskæden er smuk.|La ___ è bella.|collana
gli occhiali|brillerne|Hvor er mine briller?|Dove sono i miei ___?|occhiali|Altid flertal. Solbriller er occhiali da sole.
la commessa|ekspedienten (en kvinde)|Ekspedienten er venlig.|La ___ è gentile.|commessa
dare un’occhiata|se sig om|Jeg kigger bare.|Do solo un’___.|occhiata|Man siger dare un’occhiata, ordret «give et blik».`,
  },
  {
    id: 'begivenheder', title: 'Livets begivenheder', sub: 'Født, gift og på pension',
    tip: 'Mange af verberne om livets store skift tager essere i fortiden: è nato, si è sposata, sono cresciuti.',
    words: `nascere|blive født|Jeg er født i Odense.|Sono ___ a Odense.|nato / nata|Nascere tager essere.
crescere|vokse op|Vi er vokset op på landet.|Siamo ___ in campagna.|cresciuti / cresciute
sposarsi|blive gift|De bliver gift i juni.|Si ___ a giugno.|sposano / sposeranno
il matrimonio|brylluppet, ægteskabet|Brylluppet er i kirken.|Il ___ è in chiesa.|matrimonio
la nascita|fødslen|Tillykke med fødslen!|Auguri per la ___!|nascita
la morte|døden|Efter bedstefars død solgte vi huset.|Dopo la ___ del nonno abbiamo venduto la casa.|morte
morire|dø|Hans hund er død.|Il suo cane è ___.|morto|Morire tager essere.
la festa|festen|Festen er på lørdag.|La ___ è sabato.|festa
festeggiare|fejre|Hvordan fejrer I jul?|Come ___ il Natale?|festeggiate
il Natale|julen|Vi ses til jul.|Ci vediamo a ___.|Natale
la Pasqua|påsken|Til påske tager vi til Sicilien.|A ___ andiamo in Sicilia.|Pasqua
auguri|tillykke, de bedste ønsker|Tillykke med fødselsdagen!|___ di buon compleanno!|auguri / tanti auguri
invitare|invitere|Jeg har inviteret alle naboerne.|Ho ___ tutti i vicini.|invitato
l’infanzia|barndommen|Jeg havde en lykkelig barndom.|Ho avuto un’___ felice.|infanzia
il giovane|den unge|De unge rejser væk.|I ___ partono.|giovani
l’anziano|den ældre|De ældre spiller kort i parken.|Gli ___ giocano a carte nel parco.|anziani
andare in pensione|gå på pension|Min far er gået på pension.|Mio padre è andato in ___.|pensione`,
  },
])
