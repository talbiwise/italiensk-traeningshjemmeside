import type { Item } from '../lib/items'
import { beforeInfinitive } from '../lib/prepFeedback'
import { memoryRule, RULES_BY_AREA, type MemoryRule } from '../data/memoryRules'
import { VerbRule } from './InfinitiveVerbs'

function Lines({ rule }: { rule: MemoryRule }) {
  return (
    <div className="verb-rule">
      <p><strong>{rule.title}</strong></p>
      <ul>{rule.lines.map(([word, when]) => <li key={word} className={rule.lines.some(([w]) => w.length > 6) ? 'wide' : ''}><strong>{word.replaceAll('-', '\u2011')}</strong><span>{when}</span></li>)}</ul>
      {rule.note && <p>{rule.note}</p>}
    </div>
  )
}

/** Huskereglen til øvelsen. `before`: vist før svaret, så undtagelser, der er svaret, ikke nævnes. */
export function RuleBox({ item, before }: { item: Item; before?: boolean }) {
  const rule = memoryRule(item)
  if (rule) return <Lines rule={rule} />
  return item.area === 'preposizioni' && beforeInfinitive(item) ? <VerbRule task={before && 'task' in item ? item.task : undefined} /> : null
}

/** Alle huskeregler i et område, foldet sammen på hjælpesiden. */
export function AreaRules({ area }: { area: keyof typeof RULES_BY_AREA }) {
  return (
    <section className="card ref-section">
      <details className="more"><summary>Alle huskeregler</summary>
        {RULES_BY_AREA[area].map((r) => <Lines key={r.id} rule={r} />)}
        {area === 'preposizioni' && <VerbRule />}
      </details>
    </section>
  )
}
