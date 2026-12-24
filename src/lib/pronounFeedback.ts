import type { Item } from './items'
import type { PrepFeedback } from './prepFeedback'
import { PRONOUN_USE_BY_ID } from '../data/pronounUses'
import { normalize } from './check'

const MEANING: Record<string, string> = {
  io: '«jeg» som subjekt',
  tu: '«du» som subjekt',
  me: 'den ubundne form af «mig» (fx efter en præposition), eller mi foran lo, la, li, le og ne',
  te: 'den ubundne form af «dig» (fx efter en præposition), eller ti foran lo, la, li, le og ne',
  lui: '«han» som subjekt eller «ham» med tryk (fx efter en præposition)',
  lei: '«hun» eller «De» som subjekt, eller «hende» med tryk (fx efter en præposition)',
  noi: '«vi» som subjekt eller «os» med tryk (fx efter en præposition)',
  voi: '«I» som subjekt eller «jer» med tryk (fx efter en præposition)',
  loro: '«de» som subjekt eller «dem» med tryk (fx efter en præposition)',
  mi: '«mig» sammen med et verbum (akkusativ, dativ eller refleksivt)',
  ti: '«dig» sammen med et verbum (akkusativ, dativ eller refleksivt)',
  ci: '«os» sammen med et verbum, eller «der» og «derhen»',
  vi: '«jer» sammen med et verbum (akkusativ, dativ eller refleksivt)',
  lo: 'akkusativ, hankøn ental: «ham», «den» eller «det»',
  la: 'akkusativ, hunkøn ental: «hende», «den», «det» eller høfligt «Dem»',
  li: 'akkusativ, hankøn flertal: «dem»',
  le: 'enten dativ, hunkøn ental («hende» eller høfligt «Dem») eller akkusativ, hunkøn flertal («dem»)',
  gli: 'dativ: «ham» eller «dem»',
  si: 'refleksivt: «sig», «hinanden» eller «man»',
  se: 'si foran lo, la, li, le og ne',
  sé: '«sig» med tryk (fx efter en præposition)',
  ne: '«af det» eller «om det», altså di + noget, eller en ting, man angiver mængden af',
}

const SHIFT: Record<string, string> = { mi: 'me', ti: 'te', ci: 'ce', vi: 've', si: 'se', gli: 'glie', le: 'glie' }
const BACK: Record<string, string> = { me: 'mi', te: 'ti', ce: 'ci', ve: 'vi', se: 'si' }

/** Hvad brugerens eget pronomen betyder, eller hvad der er galt med to pronominer sammen. */
function explainInput(g: string, display: string): string | undefined {
  if (MEANING[g]) return `«${g}» er ${MEANING[g]}. Her skal det være «${display}».`
  const two = /^(\w+) ?(lo|la|li|le|ne)$/.exec(g)
  if (two) {
    const [, first, second] = two
    if (g.includes(' ') && SHIFT[first]) {
      const right = SHIFT[first] === 'glie' ? `glie${second}` : `${SHIFT[first]} ${second}`
      const rule = SHIFT[first] === 'glie' ? `${first} + ${second} skrives i ét ord: ${right}.` : `${first} bliver til ${SHIFT[first]} foran ${second}: ${right}.`
      return rule[0].toUpperCase() + rule.slice(1) + (normalize(display) === right ? '' : ` Her skal det være «${display}».`)
    }
    if (first === 'glie') {
      if (g.includes(' ') && normalize(display) === `glie${second}`) return `Det skrives i ét ord: ${display}.`
      return `«${g}» er gli eller le (dativ) + ${second}. Her skal det være «${display}».`
    }
    if (g.includes(' ') && BACK[first]) return `«${g}» er ${BACK[first]} + ${second}. Her skal det være «${display}».`
  }
  const reversed = /^(lo|la|li|le) (mi|ti|ci|vi|gli|me|te|ce|ve)$/.exec(g)
  if (reversed) return `Rækkefølgen er omvendt: ${reversed[2]} skal stå før ${reversed[1]}. Her skal det være «${display}».`
  return undefined
}

const OWNER: Record<string, string> = { mi: 'min', tu: 'din', su: 'sin, hans, hendes eller høfligt Deres', nostr: 'vores', vostr: 'jeres', loro: 'deres (flere ejere)' }

function possessive(s: string) {
  const m = /^(?:(il|la|i|le|lo|gli) )?(?:(mi|tu|su)(?:o|a|ei|oi|e)|(nostr|vostr)[oaie]|(loro))$/.exec(s)
  return m && { article: m[1], owner: m[2] ?? m[3] ?? m[4], word: s.replace(/^(il|la|i|le|lo|gli) /, '') }
}

function explainPossessive(g: string, display: string): string | undefined {
  const yours = possessive(g)
  const right = possessive(display)
  if (!yours || !right) return undefined
  if (yours.owner !== right.owner) return `«${yours.word}» betyder ${OWNER[yours.owner]}. Her skal det være «${display}».`
  if (yours.word === right.word) {
    if (!yours.article) return `Ordet er rigtigt, men artiklen mangler: ${display}.`
    if (!right.article) return `Ordet er rigtigt, men her skal der ingen artikel stå: ${display}.`
    return `Ordet er rigtigt, men artiklen passer ikke: ${display}.`
  }
  return `Ejeren er rigtig, men formen skal passe til det, der ejes: ${display}.`
}

/** Piacere: er det personen (dativ), verbets tal eller hjælpeverbet, der er galt? */
function explainPiacere(g: string, display: string): string | undefined {
  const parts = (s: string) => /^(?:(?!(?:è|sono|ha|ho|hanno) )(\p{L}+) )?((?:è |sono |ha |ho |hanno )?piac\p{L}+)$/u.exec(s)
  const yours = parts(g)
  const right = parts(normalize(display))
  if (!yours || !right) return undefined
  const [, who, verb] = yours
  const [, rightWho, rightVerb] = right
  const said: string[] = []
  if (rightWho && who !== rightWho) {
    if (!who) said.push(`Pronomenet mangler: den, der kan lide noget, står i dativ → ${rightWho}.`)
    else if (['lo', 'la', 'li'].includes(who)) said.push(`«${who}» er akkusativ, men med piacere står personen i dativ → ${rightWho}.`)
    else if (MEANING[who]) said.push(`«${who}» er ${MEANING[who]}. Her skal personen stå i dativ → ${rightWho}.`)
  }
  if (verb !== rightVerb) {
    if (/^(?:ha|ho|hanno) /.test(verb)) said.push(`Piacere tager essere, ikke avere: ${rightVerb}.`)
    else if (/^(?:è|sono) /.test(rightVerb)) said.push(`Verbet og participiet følger det, man kan lide: ${rightVerb}.`)
    else if (rightVerb === 'piacciono') said.push('Det, man kan lide, er flertal, så verbet hedder piacciono.')
    else if (rightVerb === 'piace') said.push('Verbet følger det, man kan lide, ikke personen. Om én ting eller et verbum i grundform hedder det piace.')
    else if (rightVerb === 'piaci') said.push('Det er «du», der er subjekt, så verbet hedder piaci.')
  }
  return said.length ? said.join(' ') : undefined
}

export function pronounFeedback(item: Item, input: string, correct: boolean): PrepFeedback {
  const use = PRONOUN_USE_BY_ID.get(item.id.replace(/^pr:/, ''))
  const g = normalize(input)
  const said = correct || !g ? undefined : (item.sub === 'possessivi' ? explainPossessive : normalize(item.display).includes('piac') ? explainPiacere : explainInput)(g, item.display)
  return {
    yours: said && `Du skrev «${g}». ${said}`,
    use: use && { rule: use.rule, examples: use.examples },
  }
}
