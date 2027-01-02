import { groups } from './types'

const group = groups('C1')

export const LISTENING_C1 = [
  group('sfumature', 'Fine bindeord og congiuntivo', 'Benché, purché, affinché: accenten og verbet bagefter hører sammen. Hør også, om det er nutid eller fortid.', `
Benché fosse tardi, nessuno voleva andarsene.|Selv om det var sent, ville ingen gå.|Benché + congiuntivo. Andarsene er «at gå sin vej».
Te lo presto, purché tu me lo restituisca.|Jeg låner dig den, hvis bare du giver mig den tilbage.|Purché + congiuntivo: restituisca.
A meno che non piova, si farà all’aperto.|Medmindre det regner, bliver det udendørs.|A meno che non + congiuntivo. Dette non er ikke en nægtelse.
Per quanto ci provi, non riesce a smettere.|Hvor meget hun end prøver, kan hun ikke holde op.|Per quanto + congiuntivo er «hvor meget end».
L’ha detto senza che nessuno glielo chiedesse.|Han sagde det, uden at nogen bad ham om det.|Senza che + congiuntivo imperfetto: chiedesse.
Qualunque cosa succeda, resta calmo.|Hvad der end sker, så bevar roen.|Qualunque + congiuntivo. To c’er i succeda.
Ho parlato piano affinché capissero tutti.|Jeg talte langsomt, for at alle skulle forstå.|Affinché har to f’er og accent. Capissero er flertal.
È il libro più bello che abbia mai letto.|Det er den bedste bog, jeg nogensinde har læst.|Efter il più … che: congiuntivo.
Non è che non voglia, è che non posso.|Det er ikke, fordi jeg ikke vil, det er, fordi jeg ikke kan.|Non è che + congiuntivo, è che + almindelig form.
Casomai cambiassi idea, fammi sapere.|Hvis du skulle skifte mening, så sig til.|Casomai + congiuntivo imperfetto. Fa’ + mi = fammi.`),
  group('letterario', 'Fortællende sprog', 'Passato remoto har korte former med tryk til sidst eller dobbelte konsonanter: andò, disse, venne.', `
Entrò senza bussare e si sedette.|Han gik ind uden at banke på og satte sig.|Passato remoto: entrò og si sedette.
Nacque a Palermo nel Settecento.|Hun blev født i Palermo i 1700-tallet.|Nascere → nacque. Settecento er 1700-tallet.|nacque a palermo nel 700
Non disse nulla, ma capimmo tutto.|Hun sagde ingenting, men vi forstod alt.|Dire → disse, capire → capimmo.
Vissero a lungo in quella casa.|De boede længe i det hus.|Vivere → vissero.
Ci mise un anno a finire il quadro.|Det tog ham et år at gøre maleriet færdigt.|Metterci er «at bruge tid». Mettere → mise.
Quando seppe la notizia, scoppiò a piangere.|Da hun fik nyheden, brast hun i gråd.|Sapere → seppe. Scoppiare a.
Il vento si alzò e il mare divenne nero.|Vinden rejste sig, og havet blev sort.|Divenire → divenne, med to n’er.
Fu allora che decisi di restare.|Det var da, jeg besluttede at blive.|Fu … che fremhæver tidspunktet. Decidere → decisi.
Chiuse la porta e non tornò mai più.|Han lukkede døren og kom aldrig tilbage.|Chiudere → chiuse. Mai più er «aldrig mere».
Scrisse decine di lettere, mai spedite.|Hun skrev snesevis af breve, som aldrig blev sendt.|Scrivere → scrisse. Spedite følger lettere.`),
  group('opinioni', 'Argumenter og nuancer', 'Sætningerne har flere led. Skriv ét led ad gangen, og hør dem hver for sig.', `
Ciò non toglie che il problema esista.|Det ændrer ikke ved, at problemet findes.|Ciò er «det». Derefter congiuntivo: esista.
Tanto vale dirglielo subito.|Man kan lige så godt sige det til ham med det samme.|Tanto vale + grundform. Dir + glielo.
Per certi versi, non hanno tutti i torti.|På sin vis har de ikke helt uret.|Per certi versi er «på nogle måder».
Non si tratta tanto di soldi quanto di tempo.|Det handler ikke så meget om penge som om tid.|Tanto … quanto stiller to ting op.
Sarà pure vero, ma non mi convince.|Det kan godt være sandt, men det overbeviser mig ikke.|Sarà pure er en indrømmelse.
Va da sé che servono più risorse.|Det siger sig selv, at der er brug for flere midler.|Va da sé er et fast udtryk. Sé har accent.
Il che mi lascia piuttosto perplesso.|Hvilket gør mig noget tvivlende.|Il che er «hvilket» om hele sætningen.
È un dato di fatto, non un’opinione.|Det er en kendsgerning, ikke en mening.|Dato di fatto er «kendsgerning». Un’ foran hunkøn.
Semmai è vero il contrario.|Snarere er det modsatte sandt.|Semmai er «snarere». To m’er.
Alla lunga, i nodi vengono al pettine.|I længden kommer sandheden for en dag.|Ordret «knuderne når frem til kammen».`),
  group('parlato', 'Talesprog i fart', 'I hurtig tale glider småordene sammen. Hør, hvor apostrofferne må være.', `
Ma figurati, non c’è di che.|Det var så lidt, det er ikke noget at takke for.|Begge dele er svar på «tak».
Boh, chi lo sa.|Tja, hvem ved.|Boh er «aner det ikke».
Dai, non prendertela.|Kom nu, tag det ikke så tungt.|Prendersela er «at tage noget ilde op».
Me la sono cavata per un pelo.|Jeg klarede mig med nød og næppe.|Cavarsela: participiet følger la.
Mica te l’ho chiesto io!|Det har jeg da ikke bedt dig om!|Mica først i sætningen er en nægtelse uden non.
Che ne dici di andarcene?|Hvad siger du til, at vi går?|Ne er «om det». Andar + ce + ne.
Ormai è fatta.|Nu er det sket.|Ormai er «nu er det for sent at ændre». La er underforstået.
Non mi va di parlarne.|Jeg har ikke lyst til at tale om det.|Mi va di er «jeg har lyst til». Parlare di → parlarne.
Ci mancherebbe altro!|Det skulle da bare mangle!|Et fast udtryk i condizionale.
Insomma, si è rimangiato la parola.|Kort sagt, han brød sit ord.|Ordret «han spiste sit ord igen».`),
  group('cultura', 'Kultur og samfund', 'Det er skriftsprog læst højt. Hør navneordene, for de bærer meningen.', `
L’opera fu accolta con entusiasmo dalla critica.|Værket blev modtaget med begejstring af kritikerne.|Passiv med fu. Accogliere → accolta. Da + la = dalla.
Il centro storico è in via di recupero.|Den gamle bydel er ved at blive sat i stand.|In via di er «på vej til».
Si stima che metà dei giovani lasci la regione.|Man regner med, at halvdelen af de unge forlader regionen.|Si stima che + congiuntivo: lasci.
La mostra rimarrà aperta fino a giugno.|Udstillingen er åben til juni.|Rimanere → rimarrà, med to r’er.
Il romanzo è ambientato nel dopoguerra.|Romanen foregår i efterkrigstiden.|Ambientato er «foregår i». Dopoguerra er ét ord.
Le tradizioni si tramandano di generazione in generazione.|Traditionerne gives videre fra generation til generation.|Di … in er «fra … til».
Andrebbe tutelato anche il dialetto.|Dialekten burde også beskyttes.|Andare + participium er «burde gøres».
La ricerca smentisce questo luogo comune.|Forskningen modbeviser den kliché.|Luogo comune er «kliché». Sc foran e er «sj».
L’architettura araba ha lasciato tracce profonde.|Den arabiske arkitektur har sat dybe spor.|Arkitektur har to t’er på italiensk: architettura.
Non basta conservare, occorre valorizzare.|Det er ikke nok at bevare, man skal også give det værdi.|Occorre er «det er nødvendigt».`),
]
