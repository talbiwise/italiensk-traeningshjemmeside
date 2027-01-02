import { useEffect, useState } from 'react'
import { Say } from '../components/Say'
import { LETTERS, toCyrillic, type LetterKind } from './script'
import { LONG, NEG, PERSONS, SHORT } from './verb'
import { SR_AREAS } from './items'
import { SR_TALK_RULES } from './talks'
import { SR_READING_RULES } from './stories'
import { lowerLevels, type CefrLevel } from '../lib/levels'
import { UnitBody } from './UnitBody'
import { SR_UNITS } from './units'
import type { SrArea } from './data'
import { SR_LISTENING_RULES } from './listening'

const GROUPS: { kind: LetterKind; title: string; text: string }[] = [
  { kind: 'same', title: 'Dem, du kender', text: 'De ser ud og lyder næsten som på dansk.' },
  { kind: 'trap', title: 'Dem, der snyder', text: 'De ligner latinske bogstaver, men er nogle andre. Øv dem først.' },
  { kind: 'new', title: 'De nye', text: 'De ligner ikke noget, du kender. Til gengæld tager man ikke fejl af dem.' },
]

function Pairs({ rows }: { rows: [string, string][] }) {
  return (
    <div className="table-wrap">
      <table className="ref-table sr-table">
        <tbody>{rows.map(([s, da]) => <tr key={s}><td lang="sr"><Say text={s} lang="sr"><strong>{s}</strong></Say><span className="cyr-line" lang="sr-Cyrl">{toCyrillic(s)}</span></td><td>{da}</td></tr>)}</tbody>
      </table>
    </div>
  )
}

function Letters() {
  return (
    <>
      <p className="lesson-short">Serbisk skrives med to alfabeter: latinsk og kyrillisk. Begge har de samme 30 bogstaver, og man læser dem, som de skrives: ét bogstav, én lyd.</p>
      <ol className="plain">
        <li>Skriv med latinske bogstaver i øvelserne. Den kyrilliske udgave står under svaret.</li>
        <li>Gadeskilte og aviser er tit på kyrillisk, så det er godt at kunne læse det.</li>
        <li>Lj, nj og dž skrives med to tegn på latinsk, men tæller som ét bogstav.</li>
      </ol>
      {GROUPS.map((g) => (
        <section className="card" key={g.kind}>
          <h2>{g.title}</h2>
          <p>{g.text}</p>
          <div className="table-wrap">
            <table className="ref-table sr-table">
              <thead><tr><th>Kyrillisk</th><th>Latinsk</th><th>Lyd og eksempel</th></tr></thead>
              <tbody>
                {LETTERS.filter((l) => l.kind === g.kind).map((l) => (
                  <tr key={l.cyr}>
                    <td className="cyr" lang="sr-Cyrl">{l.cyr} {l.cyr.toLowerCase()}</td>
                    <td><strong>{l.lat}</strong></td>
                    <td>{l.sound}<span className="muted small block"><Say text={l.word[0]} lang="sr">{l.word[0]}</Say> · <span lang="sr-Cyrl">{toCyrillic(l.word[0])}</span> · {l.word[1]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      <section className="card">
        <h2>Č eller ć? Dž eller đ?</h2>
        <p>Č og dž er hårde: tungespidsen peger opad. Ć og đ er bløde: tungen ligger fladt mod ganen. Mange serbere udtaler dem næsten ens, men de staves altid forskelligt, så lær stavemåden sammen med ordet.</p>
        <Pairs rows={[['čaj', 'te, hårdt'], ['kuća', 'hus, blødt'], ['džep', 'lomme, hårdt'], ['đak', 'elev, blødt']]} />
      </section>
    </>
  )
}

function Words() {
  return (
    <>
      <p className="lesson-short">Navneord har tre køn på serbisk, og ordene omkring dem retter sig efter kønnet. Du kan næsten altid se kønnet på det sidste bogstav.</p>
      <section className="card">
        <h2>Hankøn, hunkøn og intetkøn</h2>
        <ol className="plain">
          <li>Se på navneordets sidste bogstav.</li>
          <li>En konsonant er hankøn, -a er hunkøn, og -o eller -e er intetkøn.</li>
          <li>Giv «en», «min» og tillægsordet samme køn.</li>
        </ol>
        <div className="table-wrap">
          <table className="forms">
            <thead><tr><th></th><th>Hankøn</th><th>Hunkøn</th><th>Intetkøn</th></tr></thead>
            <tbody lang="sr">
              {[['en', 'jedan', 'jedna', 'jedno'], ['min', 'moj', 'moja', 'moje'], ['din', 'tvoj', 'tvoja', 'tvoje'], ['god', 'dobar', 'dobra', 'dobro'], ['stor', 'velik(i)', 'velika', 'veliko'], ['lille', 'mali', 'mala', 'malo']].map((r) => (
                <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i === 0 ? 'muted' : ''}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <details className="more"><summary>Undtagelser</summary><p>Noć (nat) og reč (ord) ender på en konsonant, men er hunkøn. Tata (far) og kolega (kollega) ender på -a, men er hankøn, når det er en mand.</p></details>
      </section>
      <section className="card">
        <h2>Ti eller Vi?</h2>
        <p>Ti er «du», til venner, børn og jævnaldrende. Vi er «De», til voksne, du ikke kender. Serbere bruger Vi meget mere, end danskere bruger De.</p>
        <Pairs rows={[['Kako si?', 'Hvordan har du det?'], ['Kako ste?', 'Hvordan har De det?'], ['Izvini!', 'Undskyld! (du)'], ['Izvinite!', 'Undskyld! (De)']]} />
      </section>
      <section className="card">
        <h2>Ingen «en» og ingen «-en»</h2>
        <p>Der er ingen bestemt form på serbisk. Hotel kan betyde både «et hotel» og «hotellet», og sammenhængen viser hvilket. Jedan er tallet 1 og bruges kun, når man vil sige «én» eller «en vis».</p>
      </section>
      <section className="card">
        <h2>Tal</h2>
        <Pairs rows={[['jedan, dva, tri', '1, 2, 3'], ['četiri, pet, šest', '4, 5, 6'], ['sedam, osam, devet', '7, 8, 9'], ['deset', '10'], ['jedanaest, dvanaest', '11, 12: det lille tal + -naest'], ['dvadeset, trideset', '20, 30: det lille tal + -deset'], ['sto', '100']]} />
        <p>To hedder dva ved hankøn og intetkøn, men dve ved hunkøn: dva grada, dve kafe.</p>
      </section>
      <section className="card">
        <h2>Spørgsmål</h2>
        <p>Sæt da li foran, når man kan svare ja eller nej: Da li je daleko? Ellers begynder sætningen med et spørgeord.</p>
        <Pairs rows={[['šta', 'hvad'], ['ko', 'hvem'], ['gde', 'hvor'], ['odakle', 'hvorfra'], ['kada', 'hvornår'], ['kako', 'hvordan'], ['koliko', 'hvor meget'], ['zašto', 'hvorfor']]} />
      </section>
    </>
  )
}

function Be() {
  return (
    <>
      <p className="lesson-short">«At være» hedder biti. Det har en form til hver person, og det er det verbum, du får mest brug for.</p>
      <section className="card">
        <h2>De tre rækker</h2>
        <div className="table-wrap">
          <table className="forms">
            <thead><tr><th></th><th>er</th><th>er ikke</th><th>ja, det er …</th></tr></thead>
            <tbody>{PERSONS.map(([p, da], i) => <tr key={p}><td className="muted">{p}<br />{da}</td><td lang="sr">{SHORT[i]}</td><td lang="sr">{NEG[i]}</td><td lang="sr">{LONG[i]}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <section className="card">
        <h2>Sådan gør du</h2>
        <ol className="plain">
          <li>Find personen: jeg, du, han/hun/det, vi, I/De eller de.</li>
          <li>Brug den korte form: Ja sam iz Danske.</li>
          <li>Er det «ikke», så sæt ni- foran: Ja nisam iz Srbije.</li>
          <li>Svarer du bare ja, så brug den lange form: Da, jesam.</li>
        </ol>
        <details className="more"><summary>Den korte form kan ikke stå først</summary><p>Verbet viser personen, så ja, ti og mi kan udelades. Men så skal et andet ord først: Dobro sam, Umorna sam, Gde si? Man kan ikke begynde en sætning med sam, si eller je.</p></details>
        <details className="more"><summary>De med stort</summary><p>Vi (De) tager altid formen for flere, også når man taler til én: Vi ste veoma ljubazni.</p></details>
      </section>
    </>
  )
}

const Rules = ({ rules }: { rules: string[] }) => <section className="card"><ul className="plain">{rules.map((r) => <li key={r}>{r}</li>)}</ul></section>

/** Hjælpesiderne til serbisk. Lægger sig oven på, så en runde ikke går tabt. */
export function SrHelp({ area, unit, level, onClose }: { area: SrArea; unit?: string; level: CefrLevel; onClose: () => void }) {
  const [tab, setTab] = useState(area)
  const seen = [...lowerLevels('sr', level), level]
  const units = SR_UNITS.filter((u) => u.area === tab && (seen.includes(u.level) || u.id === unit))
  useEffect(() => { if (unit) document.getElementById(`lektion-${unit}`)?.scrollIntoView({ block: 'start' }) }, [unit])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Hjælp til serbisk">
      <div className="app">
        <div className="ref-head">
          <h1>Hjælp til serbisk</h1>
          <button className="primary small" onClick={onClose}>Luk</button>
        </div>
        <div className="tabs" role="tablist">
          {SR_AREAS.filter((a) => a.id === area || !['glagoli', 'padezi', 'recenice'].includes(a.id) || SR_UNITS.some((u) => u.area === a.id && seen.includes(u.level))).map((a) => <button key={a.id} role="tab" aria-selected={tab === a.id} className={tab === a.id ? 'tab active' : 'tab'} onClick={() => setTab(a.id)}>{a.label}</button>)}
        </div>
        {tab === 'slova' && <Letters />}
        {tab === 'reci' && <Words />}
        {tab === 'biti' && <Be />}
        {[...new Set(units.map((u) => u.level))].map((l) => (
          <section key={l}>
            <h2>{l}</h2>
            {units.filter((u) => u.level === l).map((u) => (
              <details className="card unit" key={u.id} id={`lektion-${u.id}`} open={u.id === unit || undefined}>
                <summary>{u.title}</summary>
                <UnitBody unit={u} />
              </details>
            ))}
          </section>
        ))}
        {tab === 'slusanje' && <Rules rules={SR_LISTENING_RULES} />}
        {tab === 'razgovori' && <Rules rules={SR_TALK_RULES} />}
        {tab === 'citanje' && <Rules rules={SR_READING_RULES} />}
      </div>
    </div>
  )
}
