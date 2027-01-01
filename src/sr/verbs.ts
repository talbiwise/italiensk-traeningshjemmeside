import { PERSONS } from './verb'

// Verberne i den serbiske del. Bøjningen vises under svaret og på hjælpesiden.
// Format: grundform:dansk:jeg-form:han:hun. Resten regnes ud. «de»-formen skrives til sidst, når den ikke følger reglen.
// -am → aju, -im → e, -em → u.

const SOURCE = `
imati:have:imam:imao:imala|nemati:ikke have:nemam:nemao:nemala|znati:vide, kende:znam:znao:znala|čitati:læse:čitam:čitao:čitala|gledati:se, kigge:gledam:gledao:gledala|slušati:lytte til:slušam:slušao:slušala
|kuvati:lave mad, koge:kuvam:kuvao:kuvala|čekati:vente på:čekam:čekao:čekala|spavati:sove:spavam:spavao:spavala|igrati:spille, danse:igram:igrao:igrala|pevati:synge:pevam:pevao:pevala|pitati:spørge:pitam:pitao:pitala
|trebati:behøve:trebam:trebao:trebala|uzimati:tage:uzimam:uzimao:uzimala|otvarati:åbne:otvaram:otvarao:otvarala|zatvarati:lukke:zatvaram:zatvarao:zatvarala|šetati:gå tur:šetam:šetao:šetala|plivati:svømme:plivam:plivao:plivala
|morati:skulle, være nødt til:moram:morao:morala|odgovarati:svare:odgovaram:odgovarao:odgovarala|pomagati:hjælpe:pomažem:pomagao:pomagala|kupovati:købe:kupujem:kupovao:kupovala|putovati:rejse:putujem:putovao:putovala|stanovati:bo:stanujem:stanovao:stanovala
|raditi:arbejde, lave:radim:radio:radila|učiti:lære:učim:učio:učila|govoriti:tale:govorim:govorio:govorila|misliti:tro, tænke:mislim:mislio:mislila|voleti:elske, kunne lide:volim:voleo:volela|videti:se:vidim:video:videla|želeti:ønske, ville:želim:želeo:želela
|nositi:bære, gå med:nosim:nosio:nosila|dolaziti:komme:dolazim:dolazio:dolazila|plaćati:betale:plaćam:plaćao:plaćala|tražiti:lede efter, bede om:tražim:tražio:tražila|trčati:løbe:trčim:trčao:trčala|sedeti:sidde:sedim:sedeo:sedela|stajati:stå:stojim:stajao:stajala
|ići:gå, tage:idem:išao:išla|piti:drikke:pijem:pio:pila|jesti:spise:jedem:jeo:jela|pisati:skrive:pišem:pisao:pisala|razumeti:forstå:razumem:razumeo:razumela:razumeju|moći:kunne:mogu:mogao:mogla|hteti:ville:hoću:hteo:htela|smeti:måtte:smem:smeo:smela:smeju|umeti:kunne (have lært):umem:umeo:umela:umeju
|živeti:leve, bo:živim:živeo:živela|zvati:kalde, ringe til:zovem:zvao:zvala|davati:give:dajem:davao:davala|ostajati:blive:ostajem:ostajao:ostajala|ustajati:stå op:ustajem:ustajao:ustajala|prati:vaske:perem:prao:prala|početi:begynde:počnem:počeo:počela|doći:komme:dođem:došao:došla|kazati:sige:kažem:kazao:kazala
|doručkovati:spise morgenmad:doručkujem:doručkovao:doručkovala|ručati:spise frokost:ručam:ručao:ručala|večerati:spise aftensmad:večeram:večerao:večerala|vežbati:øve sig, træne:vežbam:vežbao:vežbala|mešati:røre, blande:mešam:mešao:mešala|padati:falde:padam:padao:padala|trajati:vare:trajem:trajao:trajala|donositi:komme med:donosim:donosio:donosila
|kasniti:komme for sent:kasnim:kasnio:kasnila|čistiti:gøre rent:čistim:čistio:čistila|praviti:lave:pravim:pravio:pravila|pušiti:ryge:pušim:pušio:pušila|vraćati:vende tilbage:vraćam:vraćao:vraćala|odmarati:hvile:odmaram:odmarao:odmarala|osećati:føle:osećam:osećao:osećala|dešavati:ske:dešavam:dešavao:dešavala
|tuširati:gå i bad:tuširam:tuširao:tuširala|oblačiti:tage på:oblačim:oblačio:oblačila|nalaziti:mødes, finde:nalazim:nalazio:nalazila|bojati:være bange:bojim:bojao:bojala|smejati:le:smejem:smejao:smejala|počinjati:begynde:počinjem:počinjao:počinjala|prezivati:hedde til efternavn:prezivam:prezivao:prezivala
|preporučivati:anbefale:preporučujem:preporučivao:preporučivala|seći:skære:sečem:sekao:sekla:seku|mirisati:dufte:mirišem:mirisao:mirisala|poznavati:kende:poznajem:poznavao:poznavala|prodavati:sælge:prodajem:prodavao:prodavala|stavljati:lægge, sætte:stavljam:stavljao:stavljala|čuti:høre:čujem:čuo:čula
|dati:give:dam:dao:dala:daju|napisati:skrive færdig:napišem:napisao:napisala|pročitati:læse færdig:pročitam:pročitao:pročitala|pojesti:spise op:pojedem:pojeo:pojela|popiti:drikke op:popijem:popio:popila|kupiti:købe:kupim:kupio:kupila|uzeti:tage:uzmem:uzeo:uzela|otvoriti:åbne:otvorim:otvorio:otvorila|zatvoriti:lukke:zatvorim:zatvorio:zatvorila
|reći:sige:kažem:rekao:rekla|naći:finde:nađem:našao:našla|otići:gå væk, tage af sted:odem:otišao:otišla|ući:gå ind:uđem:ušao:ušla|izaći:gå ud:izađem:izašao:izašla|preći:krydse, gå over:pređem:prešao:prešla|proći:gå forbi:prođem:prošao:prošla|stići:nå frem:stignem:stigao:stigla|pomoći:hjælpe:pomognem:pomogao:pomogla
|poslati:sende:pošaljem:poslao:poslala|sačekati:vente:sačekam:sačekao:sačekala|dobiti:få:dobijem:dobio:dobila|desiti:ske:desim:desio:desila|roditi:føde:rodim:rodio:rodila|vratiti:vende tilbage:vratim:vratio:vratila|ostati:blive:ostanem:ostao:ostala|postati:blive til:postanem:postao:postala|ustati:stå op:ustanem:ustao:ustala
|sviđati:kunne lide:sviđam:sviđao:sviđala|svideti:synes om:svidim:svideo:svidela|boleti:gøre ondt:bolim:boleo:bolela|voziti:køre:vozim:vozio:vozila|zakasniti:komme for sent:zakasnim:zakasnio:zakasnila|zaboraviti:glemme:zaboravim:zaboravio:zaboravila|platiti:betale:platim:platio:platila|pokazati:vise:pokažem:pokazao:pokazala|pozvati:ringe til, invitere:pozovem:pozvao:pozvala
|razgovarati:tale sammen:razgovaram:razgovarao:razgovarala|pričati:fortælle, snakke:pričam:pričao:pričala|slati:sende:šaljem:slao:slala|verovati:tro på:verujem:verovao:verovala|krenuti:tage af sted:krenem:krenuo:krenula|sesti:sætte sig:sednem:seo:sela|pasti:falde:padnem:pao:pala|izgubiti:miste, tabe:izgubim:izgubio:izgubila|naučiti:lære (færdig):naučim:naučio:naučila
|počistiti:gøre rent (færdig):počistim:počistio:počistila|odlučiti:beslutte:odlučim:odlučio:odlučila|probati:prøve, smage:probam:probao:probala|sresti:møde:sretnem:sreo:srela|upoznati:lære at kende:upoznam:upoznao:upoznala|izgledati:se ud:izgledam:izgledao:izgledala|plakati:græde:plačem:plakao:plakala|vikati:råbe:vičem:vikao:vikala|preseliti:flytte:preselim:preselio:preselila
|graditi:bygge:gradim:gradio:gradila|isključiti:slukke:isključim:isključio:isključila|izgovarati:udtale:izgovaram:izgovarao:izgovarala|izlaziti:gå ud:izlazim:izlazio:izlazila|ulaziti:gå ind:ulazim:ulazio:ulazila|iznajmiti:leje:iznajmim:iznajmio:iznajmila|izviniti:undskylde:izvinim:izvinio:izvinila|nastaviti:fortsætte:nastavim:nastavio:nastavila|objaviti:offentliggøre:objavim:objavio:objavila|odlaziti:gå væk:odlazim:odlazio:odlazila
|poneti:tage med:ponesem:poneo:ponela|popraviti:reparere:popravim:popravio:popravila|požuriti:skynde sig:požurim:požurio:požurila|prestati:holde op:prestanem:prestao:prestala|prolaziti:gå forbi:prolazim:prolazio:prolazila|raskinuti:slå op:raskinem:raskinuo:raskinula|reciklirati:genbruge:recikliram:reciklirao:reciklirala|seliti:flytte:selim:selio:selila|sećati:huske:sećam:sećao:sećala|shvatati:forstå:shvatam:shvatao:shvatala|shvatiti:forstå, indse:shvatim:shvatio:shvatila
|pogledati:kigge på:pogledam:pogledao:pogledala|zarađivati:tjene penge:zarađujem:zarađivao:zarađivala|završiti:blive færdig:završim:završio:završila|zaštititi:beskytte:zaštitim:zaštitio:zaštitila|ćutati:tie stille:ćutim:ćutao:ćutala|zaspati:falde i søvn:zaspim:zaspao:zaspala
|dodati:tilføje, række:dodam:dodao:dodala|dugovati:skylde:dugujem:dugovao:dugovala|glasati:stemme:glasam:glasao:glasala|grešiti:tage fejl:grešim:grešio:grešila|naglasiti:understrege:naglasim:naglasio:naglasila|najesti:spise sig mæt:najedem:najeo:najela|nedostajati:mangle, savnes:nedostajem:nedostajao:nedostajala|nervirati:irritere:nerviram:nervirao:nervirala|nestati:forsvinde:nestanem:nestao:nestala|odlučivati:beslutte:odlučujem:odlučivao:odlučivala|oprostiti:tilgive:oprostim:oprostio:oprostila|pojavljivati:dukke op:pojavljujem:pojavljivao:pojavljivala|pojaviti:dukke op:pojavim:pojavio:pojavila|pokazivati:vise:pokazujem:pokazivao:pokazivala|potpisivati:skrive under:potpisujem:potpisivao:potpisivala|predati:aflevere:predam:predao:predala:predaju|prekinuti:afbryde:prekinem:prekinuo:prekinula|prepisati:skrive af:prepišem:prepisao:prepisala|opisati:beskrive:opišem:opisao:opisala|preterivati:overdrive:preterujem:preterivao:preterivala|prevesti:oversætte:prevedem:preveo:prevela|priznati:indrømme:priznam:priznao:priznala|prodati:sælge:prodam:prodao:prodala:prodaju|rasti:vokse, stige:rastem:rastao:rasla|sagraditi:bygge:sagradim:sagradio:sagradila|služiti:tjene:služim:služio:služila|smatrati:regne for, mene:smatram:smatrao:smatrala|raspakovati:pakke ud:raspakujem:raspakovao:raspakovala|tvrditi:påstå:tvrdim:tvrdio:tvrdila|ubeđivati:prøve at overtale:ubeđujem:ubeđivao:ubeđivala|ubediti:overbevise:ubedim:ubedio:ubedila|ugasiti:slukke:ugasim:ugasio:ugasila|ulagati:investere:ulažem:ulagao:ulagala|upozoriti:advare:upozorim:upozorio:upozorila|zauzeti:optage:zauzmem:zauzeo:zauzela|štedeti:spare:štedim:štedeo:štedela|žaliti:klage, beklage:žalim:žalio:žalila|zasmejati:få til at le:zasmejem:zasmejao:zasmejala|posedeti:sidde lidt:posedim:posedeo:posedela|naspavati:sove nok:naspavam:naspavao:naspavala|zavoleti:komme til at holde af:zavolim:zavoleo:zavolela|potpisati:skrive under:potpišem:potpisao:potpisala
|demantovati:dementere:demantujem:demantovao:demantovala|doneti:bringe, træffe:donesem:doneo:donela|drhtati:ryste:drhtim:drhtao:drhtala|izvući:trække ud:izvučem:izvukao:izvukla:izvuku|kapirati:fatte:kapiram:kapirao:kapirala|lutati:strejfe om:lutam:lutao:lutala|mrmljati:mumle:mrmljam:mrmljao:mrmljala|naslutiti:ane:naslutim:naslutio:naslutila|odbiti:afslå:odbijem:odbio:odbila|oklevati:tøve:oklevam:oklevao:oklevala|osmehnuti:smile:osmehnem:osmehnuo:osmehnula|overiti:bekræfte officielt:overim:overio:overila|persirati:sige De til:persiram:persirao:persirala|pokucati:banke på:pokucam:pokucao:pokucala|posmatrati:iagttage:posmatram:posmatrao:posmatrala|postići:opnå:postignem:postigao:postigla|poći:gå af sted:pođem:pošao:pošla|preminuti:afgå ved døden:preminem:preminuo:preminula|prećutati:fortie:prećutim:prećutao:prećutala|pružati:yde, række:pružam:pružao:pružala|skrenuti:dreje, lede:skrenem:skrenuo:skrenula|snositi:bære (ansvar):snosim:snosio:snosila|spakovati:pakke:spakujem:spakovao:spakovala|svedočiti:vidne:svedočim:svedočio:svedočila|svirati:spille (musik):sviram:svirao:svirala|udostojiti:værdige:udostojim:udostojio:udostojila|uočiti:bemærke:uočim:uočio:uočila|uređivati:redigere:uređujem:uređivao:uređivala|uzviknuti:udbryde:uzviknem:uzviknuo:uzviknula|važiti:gælde:važim:važio:važila|voditi:føre, lede:vodim:vodio:vodila|zuriti:stirre:zurim:zurio:zurila|šaputati:hviske:šapućem:šaputao:šaputala|šunjati:liste:šunjam:šunjao:šunjala
`

/** Former, der ikke følger mønsteret: ti, on, mi, vi, oni efter jeg-formen. */
const IRREGULAR: Record<string, string> = {
  moći: 'mogu možeš može možemo možete mogu', hteti: 'hoću hoćeš hoće hoćemo hoćete hoće', biti: 'sam si je smo ste su', 'ne hteti': 'neću nećeš neće nećemo nećete neće',
}

export interface SrVerb { inf: string; da: string; present: string[]; m: string; f: string }

function present(inf: string, first: string, they?: string): string[] {
  if (IRREGULAR[inf]) return IRREGULAR[inf].split(' ')
  const stem = first.slice(0, -2)
  const v = first[first.length - 2]
  return [first, `${stem}${v}š`, `${stem}${v}`, `${stem}${v}mo`, `${stem}${v}te`, they ?? (v === 'a' ? `${stem}aju` : v === 'i' ? `${stem}e` : `${stem}u`)]
}

export const SR_VERBS = new Map<string, SrVerb>(SOURCE.split('|').map((e): [string, SrVerb] => {
  const [inf, da, first, m, f, they] = e.trim().split(':')
  return [inf, { inf, da, present: present(inf, first, they), m, f }]
}))
SR_VERBS.set('ne hteti', { inf: 'ne hteti', da: 'ikke ville', present: IRREGULAR['ne hteti'].split(' '), m: 'nije hteo', f: 'nije htela' })
SR_VERBS.set('biti', { inf: 'biti', da: 'være', present: IRREGULAR.biti.split(' '), m: 'bio', f: 'bila' })

const FUTURE = ['ću', 'ćeš', 'će', 'ćemo', 'ćete', 'će']
const SELF = (v: string) => v.replace(/ se$/, '')

/** «raditi» → radiću, «ići» → ići ću. */
export const futureOf = (inf: string) => FUTURE.map((e) => (inf.endsWith('ći') ? `${inf} ${e}` : inf.replace(/ti$/, '') .replace(/s$/, 'š') + e))

const IMPERATIVE: Record<string, string> = { reći: 'reci', biti: 'budi', pomoći: 'pomozi', seći: 'seci', peći: 'peci', stići: 'stigni', leći: 'lezi', pobeći: 'pobegni' }

/** «čekaju» → čekaj, «dođu» → dođi; med -mo og -te. */
export const imperativeOf = (v: SrVerb) => {
  const stem = v.present[5].slice(0, -1)
  const one = IMPERATIVE[v.inf] ?? (/[^ln]j$/.test(stem) ? stem : stem + 'i')
  return [one, `${one}mo`, `${one}te`]
}

export interface Forms { title: string; rows: { who: string; form: string; now: boolean }[] }

/** Skemaet til det verbum, der er svaret, med den rigtige form fremhævet. */
export function formsOf(base: string, answer: string): Forms | undefined {
  const verb = SR_VERBS.get(SELF(base))
  if (!verb) return undefined
  const se = base.endsWith(' se') ? ' se' : ''
  const words = answer.toLowerCase().split(' ')
  const people = PERSONS.map(([p, da]) => `${p} (${da})`)
  if (words.some((w) => verb.present.includes(w))) {
    const rows = verb.present.map((form, i) => ({ who: people[i], form: form + se, now: words.includes(form) }))
    return { title: `${base}, prezent`, rows }
  }
  const stem = verb.f.slice(0, -1)
  const past: [string, string][] = [['on (mand)', verb.m], ['ona (kvinde)', verb.f], ['ono', `${stem}o`], ['oni', `${stem}i`], ['one (kvinder)', `${stem}e`]]
  if (past.some(([, f]) => words.includes(f))) return { title: `${base}, perfekt`, rows: past.map(([who, form]) => ({ who, form, now: words.includes(form) })) }
  const ask = imperativeOf(verb)
  if (ask.some((f) => words.includes(f))) return { title: `${base}, bydeform`, rows: ask.map((form, i) => ({ who: ['til én ven', 'lad os', 'høfligt eller til flere'][i], form: form + se, now: words.includes(form) })) }
  if (verb.inf === 'biti') {
    const rows = ['budem', 'budeš', 'bude', 'budemo', 'budete', 'budu'].map((form, i) => ({ who: people[i], form, now: words.includes(form) }))
    if (rows.some((r) => r.now)) return { title: 'biti, budem (om fremtiden)', rows }
  }
  const word = words[0]
  if (/(ući|eći|vši)$/.test(word) && word !== verb.inf) {
    const now = word.endsWith('vši')
    return { title: `${base}, formen på ${now ? '-vši' : '-ći'}`, rows: [{ who: now ? 'on (mand) i datid' : 'oni (de) i nutid', form: now ? verb.m : verb.present[5], now: false }, { who: now ? 'efter at have …' : 'mens man …', form: word + se, now: true }] }
  }
  const passive = /^(.+[nt])([aoei]?)$/.exec(word)
  if (passive && word !== verb.inf) {
    const rows = ([['hankøn', ''], ['hunkøn', 'a'], ['intetkøn', 'o'], ['hankøn flertal', 'i'], ['hunkøn flertal', 'e']] as const).map(([who, end]) => ({ who, form: passive[1] + end, now: end === passive[2] }))
    return { title: `${base}, passiv`, rows }
  }
  const future = futureOf(verb.inf)
  if (future.some((f) => answer.toLowerCase().startsWith(f))) return { title: `${base}, futur`, rows: future.map((form, i) => ({ who: people[i], form: form + se, now: answer.toLowerCase().startsWith(form) })) }
  return undefined
}
