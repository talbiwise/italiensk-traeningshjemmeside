import { ALL_LEVELS } from '../lib/levels'
import { LISTENING } from '../data/listening'
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { AREAS, FORM_ITEMS, PERSONS, TENSES, type Area, type Tense } from '../lib/items'
import { TENSE_INTROS } from '../data/tenses'
import { REFL_PRONOUNS, REFL_VERBS, REFLEXIVE_RULES } from '../data/reflexives'
import { READING_RULES } from '../data/stories'
import { RESCUE_PHRASES, TALK_RULES } from '../data/dialogues'
import { ARTICULATED_TABLE } from '../data/prepositions'
import {
  COMPOUND_RULES, DOUBLE_PREP, EXTRA_DI, HEAVY_PREPS, LIGHT_HEAVY, PREP_CHOICE, PREP_INTRO, PREP_PAIRS, PREP_PHRASES, PREP_ROLES, PREP_SHORT, REPEAT_RULES, type Phrase,
} from '../data/prepositionGuide'
import { ARTICLE_TABLE, COMBINED_TABLE, PIACERE, POSSESSIVE_TABLE, PRONOUN_HELP, PRONOUN_SECTIONS, PRONOUN_WORDS, THING_TABLE } from '../data/pronounGuide'
import { splitUses } from '../lib/prepFeedback'
import { AGENT_PAIR, DA_TRA_PAIRS, GIVE_PAIR, PATTERN_PAIR } from '../data/verbPairs'
import { Say } from './Say'
import { PairBox } from './PairBox'
import { AreaRules } from './RuleBox'
import { LessonGuide } from './Lesson'
import { InfinitiveVerbs } from './InfinitiveVerbs'
import { INFINITIVE_VERBS_TITLE } from '../data/infinitiveVerbs'
import { NUMBER_NOTES } from '../data/numberNotes'
import {
  ACCUSATIVE_TRAPS, DATIVE_GROUPS, ESSERE_GROUPS, ESSERE_RULES, IRREGULAR_VERBS,
  PENSARE_NOTE, PREP_EXAMPLES, PREP_RULES, PRONOUN_TABLE, type CaseGroup,
} from '../data/reference'

const AREA_TABS: { id: Area; label: string }[] = AREAS.map((a) => ({ id: a.id, label: a.label }))

const DA_BY_INF = new Map(IRREGULAR_VERBS.map((v) => [v.inf, v.da]))

/** De vigtigste uregelmæssige verber i én tid: grundform, form og dansk. */
export function IrregularTable({ tense }: { tense: Tense }) {
  const intro = TENSE_INTROS[tense]
  return (
    <>
      <div className="table-wrap">
        <table className="ref-table">
          <thead><tr><th>Grundform</th><th>{intro.irregularHead}</th><th>Dansk</th></tr></thead>
          <tbody>
            {intro.irregular.map(([inf, form]) => (
              <tr key={inf}>
                <td><Say text={inf}><strong>{inf}</strong></Say></td>
                <td>{form}</td>
                <td>{DA_BY_INF.get(inf)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {intro.irregularNote && <p className="muted small">{intro.irregularNote}</p>}
    </>
  )
}

const FORM_BY_ID = new Map(FORM_ITEMS.map((i) => [i.id, i.display]))
const tenseLabel = (t: Tense) => AREAS[0].subs[t]

function TenseTables() {
  return (
    <>
      {['parlare', 'andare', 'essere'].map((v) => (
        <div className="table-wrap" key={v}>
          <table className="forms">
            <thead>
              <tr>
                <th>{v}</th>
                {TENSES.map((t) => <th key={t}>{tenseLabel(t)}</th>)}
              </tr>
            </thead>
            <tbody>
              {PERSONS.map((p, i) => (
                <tr key={p}>
                  <td className="muted">{p}</td>
                  {TENSES.map((t) => <td key={t}>{FORM_BY_ID.get(`v:${v}:${t}:${i}`)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </>
  )
}

function Tider({ focus }: { focus?: Tense }) {
  const refs = useRef<Partial<Record<Tense, HTMLElement | null>>>({})
  useEffect(() => {
    if (focus) refs.current[focus]?.scrollIntoView({ block: 'start' })
  }, [focus])
  return (
    <>
      {TENSES.map((t) => {
        const intro = TENSE_INTROS[t]
        return (
          <section key={t} ref={(el) => { refs.current[t] = el }} className={`card ref-section ${t === focus ? 'focus' : ''}`}>
            <h2>{tenseLabel(t)}</h2>
            <h3>Hvornår</h3>
            <ul className="plain">{intro.use.map((u) => <li key={u}>{u}</li>)}</ul>
            <h3>Sådan dannes den</h3>
            <ul className="plain">{intro.form.map((u) => <li key={u}>{u}</li>)}</ul>
            <h3>Vigtige uregelmæssige</h3>
            <IrregularTable tense={t} />
          </section>
        )
      })}
      <section className="card ref-section">
        <h2>Alle tider side om side</h2>
        <TenseTables />
      </section>
    </>
  )
}

const AUX_LABEL = { avere: 'avere', essere: 'essere', begge: 'begge' } as const

function Uregelmaessige() {
  const [q, setQ] = useState('')
  const query = q.trim().toLowerCase()
  const list = IRREGULAR_VERBS.filter(
    (v) => !query || v.inf.includes(query) || v.da.toLowerCase().includes(query) || v.participio.includes(query),
  )
  const forms = list.filter((v) => v.presente || v.futuro || v.imperfetto)
  const notes = list.filter((v) => v.note)
  return (
    <section id="uregelmaessige" className="card ref-section">
      <h2>50 almindelige uregelmæssige verber</h2>
      <p className="muted small">«Med» er hjælpeverbet i passato prossimo. «begge» betyder avere eller essere, se under «Bemærk».</p>
      <input className="search" placeholder="Søg, fx «fare» eller «at tage»" value={q} onChange={(e) => setQ(e.target.value)} lang="it" />
      <div className="table-wrap">
        <table className="ref-table">
          <thead><tr><th>Grundform</th><th>Participium</th><th>Dansk</th><th>Med</th></tr></thead>
          <tbody>
            {list.map((v) => (
              <tr key={v.inf}>
                <td><Say text={v.inf}><strong>{v.inf}</strong></Say></td>
                <td>{v.participioAlt ? `${v.participio} / ${v.participioAlt}` : v.participio}</td>
                <td>{v.da}</td>
                <td><span className={`aux aux-${v.aux}`}>{AUX_LABEL[v.aux]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {list.length === 0 && <p className="muted">Ingen verber matcher.</p>}
      {notes.length > 0 && (
        <>
          <h3>Bemærk</h3>
          <ul className="plain">{notes.map((v) => <li key={v.inf}><strong>{v.inf}:</strong> {v.note}</li>)}</ul>
        </>
      )}
      {forms.length > 0 && (
        <>
          <h3>Uregelmæssige former i andre tider</h3>
          <p className="muted small">Kun de former, der er uregelmæssige. Condizionale har samme stamme som futuro (sarò → sarei).</p>
          <div className="table-wrap">
            <table className="ref-table">
              <thead><tr><th>Grundform</th><th>Presente</th><th>Futuro (io)</th><th>Imperfetto (io)</th></tr></thead>
              <tbody>
                {forms.map((v) => (
                  <tr key={v.inf}>
                    <td><Say text={v.inf}><strong>{v.inf}</strong></Say></td>
                    <td>{v.presente ? (v.presente.includes(',') ? v.presente : v.presente.split(' ').join(', ')) : ''}</td>
                    <td>{v.futuro ?? ''}</td>
                    <td>{v.imperfetto ?? ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}

function Essere() {
  return (
    <section id="essere" className="card ref-section">
      <h2>Verber med essere i passato prossimo</h2>
      <ul className="plain">{ESSERE_RULES.map((r) => <li key={r}>{r}</li>)}</ul>
      {ESSERE_GROUPS.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          <div className="table-wrap">
            <table className="ref-table">
              <thead><tr><th>Grundform</th><th>Participium</th><th>Dansk</th></tr></thead>
              <tbody>
                {g.verbs.map((v) => (
                  <tr key={v.inf}>
                    <td><Say text={v.inf}><strong>{v.inf}</strong></Say>{v.avereWithObject && ' *'}</td>
                    <td>{v.participio}</td>
                    <td>{v.da}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      <p className="muted small">* tager avere, når der er et objekt i akkusativ.</p>
    </section>
  )
}

function Verber({ focus }: { focus?: Tense }) {
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ block: 'start' })
  return (
    <>
      <div className="jump">
        <button className="link" onClick={() => jump('tider')}>Tiderne</button>
        <button className="link" onClick={() => jump('uregelmaessige')}>50 uregelmæssige</button>
        <button className="link" onClick={() => jump('essere')}>Verber med essere</button>
      </div>
      <div id="tider" />
      <AreaRules area="verbi" />
      <Tider focus={focus} />
      <Uregelmaessige />
      <Essere />
    </>
  )
}

const pronId = (section: string) => `pron-${section}`

function FormTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="table-wrap">
      <table className="forms">
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join('|')}>{r.map((c, i) => <td key={i} className={i === 0 ? 'muted' : ''}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Det vigtigste først i almindeligt sprog. Resten foldes ud. */
function Lesson({ short, steps, examples }: { short: string; steps?: string[]; examples?: Phrase[] }) {
  return (
    <>
      <p className="lesson-short">{short}</p>
      {steps && <><h3>Sådan gør du</h3><ol className="plain">{steps.map((s) => <li key={s}>{s}</li>)}</ol></>}
      {examples && <PhraseTable rows={examples} head="Eksempel" />}
    </>
  )
}

function More({ title = 'Flere detaljer', children }: { title?: string; children: ReactNode }) {
  return <details className="more"><summary>{title}</summary>{children}</details>
}

function Pronominer({ focus }: { focus?: string }) {
  const section = focus && PRONOUN_HELP[focus]?.section
  const jump = (id: string) => document.getElementById(pronId(id))?.scrollIntoView({ block: 'start' })
  useEffect(() => {
    if (section) document.getElementById(pronId(section))?.scrollIntoView({ block: 'start' })
  }, [section])
  return (
    <>
      <div className="jump">
        {PRONOUN_SECTIONS.map((s) => <button key={s.id} className="link" onClick={() => jump(s.id)}>{s.title}</button>)}
      </div>
      <AreaRules area="pronomi" />
      <section className="card ref-section">
        <h2>Pronominer</h2>
        <Lesson short="Pronominer er små ord som «ham», «det» og «min». De står i stedet for noget, man allerede har nævnt. Kun ved «ham», «hende», «den», «det» og «dem» er der forskel på akkusativ og dativ." />
        <FormTable {...PRONOUN_TABLE} />
        <h3>Den, det og dem om ting</h3>
        <p>Det italienske ords køn og tal afgør formen, ikke det danske ord. «Brødet» og «kødet» er begge «det», men il pane giver lo, og la carne giver la.</p>
        <FormTable {...THING_TABLE} />
        <p>«Dem» om både mænd og kvinder, eller om ting af begge køn, hedder li. <button className="link" onClick={() => jump('diretti')}>Se, hvordan du vælger</button></p>
        <More title="Hvad betyder fagordene?">
          <dl className="words">{PRONOUN_WORDS.map(([w, d]) => <Fragment key={w}><dt>{w}</dt><dd>{d}</dd></Fragment>)}</dl>
        </More>
      </section>
      {PRONOUN_SECTIONS.map((s) => (
        <section key={s.id} id={pronId(s.id)} className={`card ref-section ${s.id === section ? 'focus' : ''}`}>
          <h2>{s.title}</h2>
          <Lesson short={s.short} steps={s.steps} examples={s.examples} />
          {s.id === 'diretti' && <FormTable {...ARTICLE_TABLE} />}
          {s.id === 'indiretti' && (
            <>
              <h3>{PIACERE.title}</h3>
              <p>{PIACERE.short}</p>
              <FormTable {...PIACERE.table} />
              <PhraseTable rows={PIACERE.examples} head="Eksempel" />
              <More title="Mere om piacere"><ul className="plain">{PIACERE.more.map((x) => <li key={x}>{x}</li>)}</ul></More>
            </>
          )}
          {s.id === 'combinati' && <FormTable {...COMBINED_TABLE} />}
          {s.id === 'possessivi' && <FormTable {...POSSESSIVE_TABLE} />}
          {s.more && <More><ul className="plain">{s.more.map((x) => <li key={x}>{x}</li>)}</ul></More>}
          {s.tables?.map((t) => <More key={t.title} title={t.title}><PhraseTable rows={t.rows} head={t.head ?? 'Eksempel'} /></More>)}
          {s.id === 'indiretti' && (
            <More title="Verber, der tager dativ eller akkusativ">
              {DATIVE_GROUPS.map((g) => <CaseTable key={g.title} group={g} />)}
              <CaseTable group={ACCUSATIVE_TRAPS} />
              <p className="muted small">{PENSARE_NOTE}</p>
            </More>
          )}
        </section>
      ))}
    </>
  )
}

function CaseTable({ group }: { group: CaseGroup }) {
  return (
    <div>
      <h3>{group.title}</h3>
      <p className="muted small">{group.note}</p>
      <div className="table-wrap">
        <table className="ref-table">
          <thead><tr><th>Verbum</th><th>Eksempel</th><th>Dansk</th></tr></thead>
          <tbody>
            {group.verbs.map((v) => (
              <tr key={v.inf}>
                <td><Say text={v.inf}><strong>{v.inf}</strong></Say></td>
                <td><Say text={v.example}>{v.example}</Say></td>
                <td>{v.da}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const ESSERE_PRES = ['sono', 'sei', 'è', 'siamo', 'siete', 'sono']

function Riflessivi() {
  const alzo = REFL_VERBS[0].pres.split(' ')
  return (
    <>
      <AreaRules area="riflessivi" />
      <section className="card ref-section">
        <h2>Refleksive verber</h2>
        <ul className="plain">{REFLEXIVE_RULES.map((r) => <li key={r}>{r}</li>)}</ul>
        <h3>alzarsi</h3>
        <div className="table-wrap">
          <table className="ref-table">
            <thead><tr><th>Person</th><th>Presente</th><th>Passato prossimo</th></tr></thead>
            <tbody>
              {PERSONS.map((p, i) => (
                <tr key={p}>
                  <td className="muted">{p}</td>
                  <td lang="it">{REFL_PRONOUNS[i]} {alzo[i]}</td>
                  <td lang="it">{REFL_PRONOUNS[i]} {ESSERE_PRES[i]} {i < 3 ? 'alzato/a' : 'alzati/e'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="card ref-section">
        <h2>Almindelige refleksive verber</h2>
        <div className="table-wrap">
          <table className="ref-table">
            <thead><tr><th>Grundform</th><th>Participium</th><th>Dansk</th></tr></thead>
            <tbody>
              {REFL_VERBS.filter((v) => !v.inf.includes(' ')).map((v) => (
                <tr key={v.inf}>
                  <td><Say text={v.inf}><strong>{v.inf}</strong></Say></td>
                  <td>{v.part}o</td>
                  <td>{v.da}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}

function Laesning() {
  return (
    <section className="card ref-section">
      <h2>Sådan bruger du novellerne</h2>
      <ul className="plain">{READING_RULES.map((r) => <li key={r}>{r}</li>)}</ul>
    </section>
  )
}

function Samtaler() {
  return (
    <>
      <section className="card ref-section">
        <h2>Sådan bruger du samtalerne</h2>
        <ul className="plain">{TALK_RULES.map((r) => <li key={r}>{r}</li>)}</ul>
      </section>
      <section className="card ref-section">
        <h2>Når du går i stå</h2>
        <div className="table-wrap">
          <table className="ref-table prep-table">
            <thead><tr><th>Italiensk</th><th>Dansk</th></tr></thead>
            <tbody>
              {RESCUE_PHRASES.map(([it, da]) => <tr key={it}><td><Say text={it}><strong>{it}</strong></Say></td><td>{da}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}

function PhraseTable({ rows, head }: { rows: Phrase[]; head: string }) {
  return (
    <div className="table-wrap">
      <table className="ref-table phrase-table">
        <thead><tr><th>{head}</th><th>Dansk</th></tr></thead>
        <tbody>{rows.map(([it, da]) => <tr key={it}><td><Say text={it}>{it}</Say></td><td>{da}</td></tr>)}</tbody>
      </table>
    </div>
  )
}

const prepId = (prep: string) => `prep-${prep.split('/')[0]}`

function PrepRows({ rows }: { rows: [string, string, string][] }) {
  return (
    <div className="table-wrap">
      <table className="ref-table prep-table">
        <thead><tr><th>Brug</th><th>Eksempel</th><th>Dansk</th></tr></thead>
        <tbody>
          {rows.map(([use, it, da]) => <tr key={it}><td className="muted">{use}</td><td><Say text={it}>{it}</Say></td><td>{da}</td></tr>)}
        </tbody>
      </table>
    </div>
  )
}

/** Alt om én præposition: brug, eksempler, faste udtryk og tillægsord. */
function PrepSection({ prep, rows, focus }: { prep: string; rows: [string, string, string][]; focus: boolean }) {
  const key = prep.split('/')[0]
  const rule = PREP_RULES.find((r) => r.startsWith(`${key}:`))
  const phrases = PREP_PHRASES[key]
  return (
    <section id={prepId(prep)} className={`card ref-section ${focus ? 'focus' : ''}`}>
      <h2 lang="it">{prep}</h2>
      <Lesson short={PREP_SHORT[key].short} />
      <p><strong>Husk:</strong> {PREP_SHORT[key].tip}</p>
      {(key === 'da' || key === 'tra') && (
        <>
          <PairBox pair={DA_TRA_PAIRS[0]} />
          <More title="Da eller tra om perioder og steder">{DA_TRA_PAIRS.slice(1).map((p) => <PairBox key={p.title} pair={p} />)}</More>
        </>
      )}
      {['a', 'di', 'per'].includes(key) && <p><button className="link" onClick={() => document.getElementById('prep-verber')?.scrollIntoView({ block: 'start' })}>{INFINITIVE_VERBS_TITLE}</button></p>}
      {(key === 'da' || key === 'a') && <More title={AGENT_PAIR.title}><PairBox pair={AGENT_PAIR} /></More>}
      {(key === 'da' || key === 'a') && <More title={GIVE_PAIR.title}><PairBox pair={GIVE_PAIR} /></More>}
      {(key === 'a' || key === 'con') && <More title={PATTERN_PAIR.title}><PairBox pair={PATTERN_PAIR} /></More>}
      <h3>Eksempler</h3>
      <PrepRows rows={rows.slice(0, 5)} />
      {rows.length > 5 && <More title="Flere eksempler"><PrepRows rows={rows.slice(5)} /></More>}
      {rule && <More title="Alle måder at bruge den på"><ul className="plain">{splitUses(rule.slice(key.length + 1).trim()).map((u) => <li key={u}>{u}</li>)}</ul></More>}
      {phrases?.fixed && <More title="Faste udtryk"><PhraseTable rows={phrases.fixed} head="Udtryk" /></More>}
      {phrases?.adjectives && <More title={`Tillægsord med ${key}`}><PhraseTable rows={phrases.adjectives} head="Tillægsord" /></More>}
    </section>
  )
}

function Praepositioner({ focus }: { focus?: string }) {
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ block: 'start' })
  useEffect(() => {
    if (focus) document.getElementById(prepId(focus))?.scrollIntoView({ block: 'start' })
  }, [focus])
  return (
    <>
      <div className="jump">
        {PREP_EXAMPLES.map((e) => <button key={e.prep} className="link" onClick={() => jump(prepId(e.prep))}>{e.prep}</button>)}
        <button className="link" onClick={() => jump('prep-doppie')}>To i træk</button>
        <button className="link" onClick={() => jump('prep-verber')}>Huskeregel og 100 verber</button>
        <button className="link" onClick={() => jump('prep-par')}>Ligner hinanden</button>
        <button className="link" onClick={() => jump('prep-tunge')}>Tunge præpositioner</button>
      </div>
      <AreaRules area="preposizioni" />
      <section className="card ref-section">
        <h2>Præpositioner</h2>
        <Lesson short="En præposition er et lille ord som «i», «på» og «til». Den kan sjældent oversættes ord for ord. Spørg derfor ikke «hvad hedder på?», men «hvad vil jeg sige?»." />
        <h3>Hvad vil du sige?</h3>
        <div className="table-wrap">
          <table className="ref-table prep-table">
            <thead><tr><th>Brug</th><th>Eksempel</th><th>Dansk</th></tr></thead>
            <tbody>
              {PREP_CHOICE.map(([situation, prep, it, da]) => (
                <tr key={it}>
                  <td><strong lang="it">{prep}</strong><br /><span className="muted">{situation}</span></td>
                  <td><Say text={it}>{it}</Say></td>
                  <td>{da}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3>Præposition + artikel</h3>
        <p>A, da, di, in og su smelter sammen med «den» og «det»: a + il → al.</p>
        <pre className="articulated">{ARTICULATED_TABLE}</pre>
        <p className="muted small">Con og per skrives normalt for sig selv: con il, per la. Tra og fra trækkes aldrig sammen.</p>
        <More title="Ental på dansk, flertal på italiensk (og omvendt)">
          <p>Artiklen følger det italienske ord, ikke det danske. Vi sidder på trappen: siamo seduti <strong>sulle</strong> scale (su + le).</p>
          <ul className="plain">{NUMBER_NOTES.map((n) => <li key={n.word}><strong lang="it">{n.word}</strong> ({n.da}): {n.number}. {n.why}</li>)}</ul>
        </More>
        <More title="Genitiv, dativ og agens">
          {PREP_ROLES.map((r) => (
            <div key={r.role}>
              <p><strong>{r.role}: {r.prep}.</strong> {r.rule}</p>
              <PhraseTable rows={r.examples} head="Eksempel" />
            </div>
          ))}
        </More>
        <More>
          <ul className="plain">{[...PREP_INTRO, ...LIGHT_HEAVY, ...REPEAT_RULES].map((r) => <li key={r}>{r}</li>)}</ul>
        </More>
      </section>
      {PREP_EXAMPLES.map((e) => <PrepSection key={e.prep} prep={e.prep} rows={e.rows} focus={!!focus && prepId(focus) === prepId(e.prep)} />)}
      <section id="prep-verber" className={`card ref-section ${focus === 'verber' ? 'focus' : ''}`}>
        <h2>{INFINITIVE_VERBS_TITLE}</h2>
        <InfinitiveVerbs />
        <p>Skal det betyde «for at», kan per stå efter næsten alle verber: studio per imparare. Efter bevægelse (andare, venire) er a det normale.</p>
      </section>
      <section id="prep-doppie" className={`card ref-section ${focus === 'doppie' ? 'focus' : ''}`}>
        <h2>To præpositioner i træk</h2>
        <Lesson short={DOUBLE_PREP.short} steps={DOUBLE_PREP.steps} />
        <div className="table-wrap">
          <table className="ref-table phrase-table">
            <thead><tr><th>Med di: me, te, lui …</th><th>Uden di: navn eller ting</th></tr></thead>
            <tbody>
              {EXTRA_DI.map(([a, b]) => (
                <tr key={a[0]}>
                  <td><Say text={a[0]}>{a[0]}</Say><br /><span className="muted small">{a[1]}</span></td>
                  <td><Say text={b[0]}>{b[0]}</Say><br /><span className="muted small">{b[1]}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {DOUBLE_PREP.notes.map((n) => <p key={n}>{n}</p>)}
      </section>
      <section id="prep-par" className="card ref-section">
        <h2>Ligner hinanden</h2>
        {PREP_PAIRS.map((p) => (
          <div key={p.note}>
            <p>{p.note}</p>
            <PhraseTable rows={p.rows} head="Italiensk" />
          </div>
        ))}
      </section>
      <section id="prep-tunge" className="card ref-section">
        <h2>Tunge præpositioner</h2>
        <Lesson short="De tunge er nemme: de svarer næsten altid til ét dansk ord. Sotto er «under», og senza er «uden»." steps={[
          'Find ordet i listen: under → sotto.',
          'Hører der et a, di eller da med, smelter det sammen med artiklen: davanti a + il → davanti al.',
          'Kommer der me, te, lui eller noi bagefter? Så får mange et ekstra di: senza di te.',
        ]} />
        {HEAVY_PREPS.map((g) => (
          <div key={g.title}>
            <h3>{g.title}</h3>
            <div className="table-wrap">
              <table className="ref-table prep-table">
                <thead><tr><th>Præposition</th><th>Eksempel</th><th>Dansk</th></tr></thead>
                <tbody>
                  {g.rows.map(([prep, da, it, ex]) => (
                    <tr key={prep}>
                      <td><strong lang="it">{prep}</strong><br /><span className="muted">{da}</span></td>
                      <td><Say text={it}>{it}</Say></td>
                      <td>{ex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
        {COMPOUND_RULES.map((r) => <p key={r}>{r}</p>)}
        <p><button className="link" onClick={() => jump('prep-doppie')}>Se «To præpositioner i træk»</button></p>
      </section>
    </>
  )
}

interface Props {
  area: Area
  tense?: Tense
  /** Lektionen, præpositionen eller pronomendelen, siden skal åbne ved. */
  prep?: string
  onClose: () => void
}

/** Én hjælpeside per område, vist oven på den aktuelle side. */
/** Lytning: sådan gør man, og hvad man skal høre efter i hver gruppe. */
function Lytning() {
  return (
    <>
      <p>Du hører en sætning og skriver den. Det træner øret og stavningen på samme tid.</p>
      <h3>Sådan gør du</h3>
      <ol className="plain">
        <li>Tryk på «Hør sætningen». Du kan høre den lige så mange gange, du vil.</li>
        <li>Er det for hurtigt, så tryk på «Langsomt».</li>
        <li>Skriv det, du hører. Store bogstaver, komma og punktum tæller ikke. Accenter og apostroffer tæller.</li>
        <li>Er du et sted, hvor du ikke kan lytte, så tryk på «Jeg kan ikke lytte nu». Så får du den danske sætning og oversætter den.</li>
      </ol>
      <h3>Hør efter det her</h3>
      {ALL_LEVELS.map((l) => (
        <details key={l} className="more">
          <summary>{l}</summary>
          <ul className="plain">{LISTENING.filter((g) => g.level === l).map((g) => <li key={g.id}><strong>{g.title}:</strong> {g.tip}</li>)}</ul>
        </details>
      ))}
      <p className="muted small">Stemmen er telefonens egen, ikke en italiener, der er optaget.</p>
    </>
  )
}

export function Reference({ area: initialArea, tense, prep, onClose }: Props) {
  const [area, setArea] = useState<Area>(initialArea)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Hjælp">
      <div className="app">
        <div className="ref-head">
          <h1>Hjælp</h1>
          <button ref={closeRef} className="primary small" onClick={onClose}>Luk</button>
        </div>
        <div className="tabs" role="tablist">
          {AREA_TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={area === t.id} className={area === t.id ? 'tab active' : 'tab'} onClick={() => setArea(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        {area === 'verbi' && <Verber focus={tense} />}
        {area === 'riflessivi' && <Riflessivi />}
        {area === 'ascolto' && <Lytning />}
        {area === 'dialoghi' && <Samtaler />}
        {area === 'letture' && <Laesning />}
        {(area === 'grammatica' || area === 'lessico') && <LessonGuide key={area} area={area} focus={area === initialArea ? prep : undefined} />}
        {area === 'pronomi' && <Pronominer focus={prep} />}
        {area === 'preposizioni' && <Praepositioner focus={prep} />}
      </div>
    </div>
  )
}
