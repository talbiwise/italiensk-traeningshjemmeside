import { themes } from './types'

export const WORDS_B1 = themes('B1', [
  {
    id: 'opinioni', title: 'Sig din mening', sub: 'Enig, uenig og i tvivl',
    tip: 'Italienere diskuterer gerne med liv, også uden at være uvenner. Vil du dæmpe det, så begynd med secondo me eller può darsi.',
    words: `secondo me|efter min mening|Efter min mening er det en god idé.|___ me è una buona idea.|secondo|Efter secondo me følger den almindelige form, ikke congiuntivo.
essere d’accordo|være enig|Jeg er ikke enig med dig.|Non sono d’___ con te.|accordo|Enig med en person: d’accordo con. Enig om noget: d’accordo su.
avere torto|tage fejl|Du tager fejl.|Hai ___.|torto|Det modsatte er avere ragione.
il motivo|grunden|Hvad er grunden?|Qual è il ___?|motivo
convincere|overbevise|Du har overbevist mig.|Mi hai ___.|convinto / convinta|Uregelmæssigt participium: convinto.
dipendere|komme an på|Det kommer an på vejret.|___ dal tempo.|dipende|Dipendere da: det er tempo, der afgør det.
il vantaggio|fordelen|Det har mange fordele.|Ha molti ___.|vantaggi|Det modsatte er lo svantaggio.
chiarire|gøre klart|Jeg vil gerne gøre én ting klar.|Vorrei ___ una cosa.|chiarire
può darsi|det kan godt være|– Kommer han? – Det kan godt være.|– Viene? – Può ___.|darsi|Può darsi che tager congiuntivo: può darsi che venga.
l’esperienza|erfaringen|Jeg siger det af erfaring.|Lo dico per ___.|esperienza
proporre|foreslå|Jeg foreslår en pause.|___ una pausa.|propongo|Proporre bøjes som porre: propongo, proponi, propone.
rendersi conto|blive klar over|Jeg blev klar over det for sent.|Me ne sono reso ___ troppo tardi.|conto|Rendersi conto di: derfor står der ne i sætningen.`,
  },
  {
    id: 'casa-affitto', title: 'Leje en bolig', sub: 'Kontrakt, husleje og naboer',
    tip: 'Affitto er huslejen, og affittare kan både betyde at leje og at leje ud. Le spese condominiali er fællesudgifterne i ejendommen. Spørg, om de er med i prisen.',
    words: `l’affitto|huslejen|Huslejen er på 600 euro.|L’___ è di 600 euro.|affitto
il contratto|kontrakten|Vi skriver under på kontrakten i morgen.|Firmiamo il ___ domani.|contratto|Contatto uden r betyder «kontakt».
la caparra|depositummet|Jeg har betalt depositum.|Ho pagato la ___.|caparra|Ved husleje siger man også il deposito cauzionale.
arredato|møbleret|En møbleret lejlighed.|Un appartamento ___.|arredato / ammobiliato
il padrone di casa|udlejeren|Udlejeren bor nedenunder.|Il ___ di casa abita al piano di sotto.|padrone / proprietario|En kvinde er la padrona di casa.
le bollette|regningerne (el, vand)|Regningerne er ikke inkluderet.|Le ___ non sono incluse.|bollette|Bolletta er for el, gas og vand. Il conto er på restaurant.
il riscaldamento|varmen, opvarmningen|Varmen virker ikke.|Il ___ non funziona.|riscaldamento
riparare|reparere|Hvem reparerer vandhanen?|Chi ___ il rubinetto?|ripara / aggiusta
il rumore|larmen|Der er meget larm om natten.|Di notte c’è molto ___.|rumore
trasferirsi|flytte|Vi flyttede i juni.|Ci siamo ___ a giugno.|trasferiti / trasferite|Trasferirsi er at flytte til et nyt sted. Traslocare er selve flytningen med kasser.
il quartiere|kvarteret|Det er et roligt kvarter.|È un ___ tranquillo.|quartiere
la spazzatura|skraldet|Hvem går ned med skraldet?|Chi porta giù la ___?|spazzatura / immondizia`,
  },
  {
    id: 'ufficio-pubblico', title: 'Papirer og kontorer', sub: 'Blanketter, kø og bank',
    tip: 'På mange kontorer trækker man et nummer. Er der ikke noget, spørger man: Chi è l’ultimo? (hvem er den sidste?) og stiller sig bag vedkommende.',
    words: `il modulo|blanketten|De skal udfylde blanketten.|Deve compilare il ___.|modulo
la firma|underskriften|Der mangler en underskrift.|Manca una ___.|firma|Firma betyder aldrig «firma». Det hedder azienda eller ditta.
il documento|legitimationen, dokumentet|Har De legitimation?|Ha un ___?|documento|Man bliver bedt om un documento, når man skal vise pas eller id.
la coda|køen|Jeg har stået i kø i en time.|Ho fatto la ___ per un’ora.|coda / fila|Stå i kø er fare la coda eller fare la fila.
lo sportello|skranken|Gå til skranke tre.|Vada allo ___ tre.|sportello
la scadenza|fristen, udløbsdatoen|Fristen er på fredag.|La ___ è venerdì.|scadenza
il permesso|tilladelsen|Man skal have en tilladelse.|Ci vuole un ___.|permesso|Permesso! siger man også, når man vil forbi eller træder ind i et hjem.
rinnovare|forny|Jeg skal forny passet.|Devo ___ il passaporto.|rinnovare
prelevare|hæve (penge)|Hvor kan jeg hæve penge?|Dove posso ___ dei soldi?|prelevare|Hæveautomaten hedder il bancomat.
la ricevuta|kvitteringen|Kan jeg få en kvittering?|Posso avere una ___?|ricevuta|På en bar hedder bonen lo scontrino.
gratuito|gratis|Er adgangen gratis?|L’ingresso è ___?|gratuito / gratis|Gratis ændrer sig aldrig, men gratuito bøjes.
lamentarsi|klage|Jeg vil gerne klage.|Vorrei ___.|lamentarmi|Pronomenet passer til mig og hænges bagpå: lamentarmi.`,
  },
  {
    id: 'ambiente', title: 'Natur og miljø', sub: 'Hav, affald og klima',
    tip: 'Affald sorteres i la raccolta differenziata. Farverne på beholderne er ikke ens i alle byer, så læs, hvad der står på dem.',
    words: `l’ambiente|miljøet|Vi skal beskytte miljøet.|Dobbiamo proteggere l’___.|ambiente
i rifiuti|affaldet|Affaldet ligger på gaden.|I ___ sono per strada.|rifiuti|Flertal på italiensk. Rifiutare er at sige nej til noget.
l’inquinamento|forureningen|Forureningen bliver værre.|L’___ peggiora.|inquinamento
riciclare|genbruge|Vi genbruger glas og papir.|___ il vetro e la carta.|ricicliamo|Vi-formen af riciclare: ricicliamo.
sprecare|spilde|Spild ikke vandet!|Non ___ l’acqua!|sprecare|Non + grundform, når man taler til én ven.
la siccità|tørken|Tørken er et problem på Sicilien.|La ___ è un problema in Sicilia.|siccità
il bosco|skoven|En tur i skoven.|Una passeggiata nel ___.|bosco
la costa|kysten|Kysten er klippefyldt.|La ___ è rocciosa.|costa
il paesaggio|landskabet|Landskabet er fantastisk.|Il ___ è stupendo.|paesaggio|Il paese er landet eller landsbyen.
l’incendio|branden|Om sommeren er der mange brande.|D’estate ci sono molti ___.|incendi|Flertal: l’incendio → gli incendi, med ét i.
la pianta|planten|Planterne trænger til vand.|Le ___ hanno bisogno d’acqua.|piante
proteggere|beskytte|Loven beskytter dyrene.|La legge ___ gli animali.|protegge`,
  },
  {
    id: 'media', title: 'Nyheder og medier', sub: 'Avis, tv og rygter',
    tip: 'Il telegiornale (eller il tg) er tv-nyhederne. Il giornale er avisen, og la rivista er et blad. La cronaca er stoffet om ulykker, kriminalitet og lokale hændelser.',
    words: `la notizia|nyheden|Har du hørt nyheden?|Hai sentito la ___?|notizia|Flere nyheder er le notizie.
il giornale|avisen|Jeg læste det i avisen.|L’ho letto sul ___.|giornale|«I avisen» er sul giornale.
il telegiornale|tv-avisen|Vi ser tv-avisen klokken otte.|Guardiamo il ___ alle otto.|telegiornale / tg
succedere|ske|Hvad er der sket?|Che cosa è ___?|successo|Uregelmæssigt participium: successo. Il successo er også «succesen».
la trasmissione|udsendelsen|En udsendelse om historie.|Una ___ sulla storia.|trasmissione
il rapporto|forholdet|Har du et godt forhold til din bror?|Hai un buon ___ con tuo fratello?|rapporto
l’abitudine|vanen|Det er en gammel vane.|È una vecchia ___.|abitudine
pubblicare|offentliggøre, udgive|Avisen har bragt billedet.|Il giornale ha ___ la foto.|pubblicato
la pubblicità|reklamen|Der er for mange reklamer.|C’è troppa ___.|pubblicità|Ental på italiensk: troppa pubblicità.
la bugia|løgnen|Det er en løgn.|È una ___.|bugia
vero|sand|Er historien sand?|La storia è ___?|vera|Storia er hunkøn: vera.
condividere|dele|Hun har delt opslaget.|Ha ___ il post.|condiviso|Uregelmæssigt participium: condiviso. Dividere er at dele op.`,
  },
])
