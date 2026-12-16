// Pure checks for the pt-BR humanizer: the AI-tell catalog, the fact invariants between a text and its rewrite, and the
// length rule (the screen box fit is not checked here). Nothing here rewrites a text or calls a model; the skill proposes,
// this code only returns a verdict.
import { VERBS, plain } from './verbforms.mjs'

const ALL = ['read', 'screen', 'speech']
const W = '(?<![\\p{L}])' // a whole word starts here
const E = '(?![\\p{L}])' // a whole word ends here

// A tell is matched by use, not by spelling: `except` is tried at the same index and a hit is skipped when it matches
// ("deixe o like" and "salve para ver depois" never match a pattern; "jornada de trabalho" is skipped through except).
const tell = (id, source, modes = ALL, except) => Object.freeze({ id, pattern: new RegExp(source, 'iu'), ...(except ? { except: new RegExp(except, 'iu') } : {}), modes })
// Three abstract nouns in a list ("disciplina, constância e foco"): -ção/-dade/-ância/-ência/-ismo words or a short closed list.
const ABS = '(?:\\p{L}*(?:ção|cao|dade|ância|ência|ismo)|disciplina|foco|constância|planejamento|estratégia|qualidade|inovação|atendimento|carinho|atenção|rotina)'
export const TELLS = Object.freeze([
  tell('vale-ressaltar', `${W}vale\\s+ressaltar${E}`),
  tell('cenario-atual', `${W}no\\s+cen[aá]rio\\s+atual${E}`),
  tell('mundo-cada-vez-mais', `${W}em\\s+um\\s+mundo\\s+cada\\s+vez\\s+mais${E}`),
  tell('mergulhar', `${W}mergulh(?:ar|e|ando|emos)${E}`),
  tell('jornada', `${W}jornada${E}`, ALL, `jornada\\s+de\\s+trabalho`),
  tell('desbloquear', `${W}desbloque\\p{L}*`),
  tell('alavancar', `${W}(?:alavanc(?:ar|ando|ado|ada|ados|adas|ou|amos)|alavanqu\\p{L}*)${E}`),
  tell('impulsionar', `${W}impulsion\\p{L}*`),
  tell('mais-do-que', `${W}mais\\s+do\\s+que\\s+[^,.!?]{1,40},\\s*(?:[eé]|s[ãa]o)${E}`),
  tell('uma-verdadeira', `${W}(?:uma\\s+verdadeira|um\\s+verdadeiro)${E}`),
  tell('descubra-como', `${W}descubra\\s+como${E}`),
  tell('contraste-nao-e-so', `${W}n[ãa]o\\s+é\\s+(?:s[óo]|apenas|somente|simplesmente)${E}`),
  tell('contraste-nao-e', `${W}n[ãa]o\\s+é\\s+[^,.;:!?]{1,40}[,;:.]\\s*(?:é|e\\s+sim)${E}`),
  tell('contraste-nem-mas', `${W}n[ãa]o\\s+(?:(?:é|são|foi|era|eram|foram)\\s+(?:(?:com|por|pra|para|de|em|pelo|pela|a|no|na)\\s+)?|(?:com|por|pra|para|de|em|pelo|pela|a|no|na)\\s+)[^,.;:!?]{1,40}[,\\s]\\s*nem\\s+[^,.;:!?]{1,40}[,;:]\\s*(?:é|são|foi|mas|e\\s+sim)${E}`),
  tell('contraste-nao-precisa', `${W}n[ãa]o\\s+precisa\\s+d\\p{L}*\\s+[^,.;:!?]{1,40}[,;.]\\s*precisa${E}`),
  tell('contraste-nao-basta', `${W}n[ãa]o\\s+basta\\s+[^.;:!?]{1,80}?[,:;]\\s*(?:o\\s+\\p{L}+\\s+é|é|mas|e\\s+sim)${E}`),
  tell('contraste-nao-se', `${W}n[ãa]o\\s+se\\s+[^,.;:!?\\n]{1,25}?[,\\s]\\s*nem\\s+se\\s+[^,.;:!?\\n]{1,25}?(?:[,:;]\\s*(?:o\\s+\\p{L}+\\s+é|é|mas|e\\s+sim)${E}|(?=\\s*(?:\\n|$)))`),
  tell('audiencia-quem-quer', `(?<=(?:^|[.!?\\n])\\s*)quem\\s+(?:quer|busca|procura|deseja)${E}`),
  tell('potencializar', `${W}potencializ\\p{L}*`),
  tell('experiencia-unica', `${W}experi[êe]ncia\\s+[úu]nica${E}`),
  tell('a-chave', `${W}a\\s+chave\\s+(?:é|para)${E}`),
  tell('afinal', `${W}afinal,`),
  tell('crescimento-sustentavel', `${W}crescimento\\s+sustent[áa]vel${E}`),
  tell('transformar-vida', `${W}transform(?:ar|e|a|ou|ando)\\s+(?:a|sua|minha|nossa)\\s+vida${E}`),
  tell('fundamental', `${W}fundamental${E}`),
  tell('sem-sacrificios', `${W}sem\\s+sacrif[íi]cios${E}`),
  tell('da-um-up', `${W}d[áa]\\s+um\\s+up${E}`),
  tell('nivel', `${W}(?:(?:suba|subir|subindo|sobe|leve|levar|eleve|elevar)\\s+(?:\\p{L}+\\s+)?(?:de|ao|para\\s+o|pro)\\s+n[ií]vel|(?:pr[óo]ximo|novo|outro)\\s+n[ií]vel)${E}`),
  tell('triade-abstrata', `${W}${ABS}\\s*,\\s*${ABS}\\s+e\\s+${ABS}${E}`),
  tell('gerundio-garantindo', `(?:,|\\s+e)\\s+garantindo${E}`, ['read', 'speech']),
  tell('gerundio-promovendo', `(?:,|\\s+e)\\s+promovendo${E}`, ['read', 'speech']),
  tell('aqui-eu-mostro-como', `${W}aqui\\s+eu\\s+mostro\\s+como${E}`),
  tell('com-tantas-opcoes', `${W}com\\s+tantas\\s+op[çc][õo]es${E}`),
  tell('neste-video-vamos', `${W}neste\\s+v[íi]deo\\s+vamos${E}`),
  tell('neste-video-abertura', `(?<=(?:^|[.!?\\n])\\s*)n(?:este|esse)\\s+v[íi]deo,`),
  tell('vamos-explorar', `${W}vamos\\s+explorar${E}`),
  tell('e-por-isso-que', `${W}é\\s+por\\s+isso\\s+que${E}`),
  tell('e-importante-notar', `${W}é\\s+importante\\s+notar${E}`),
  tell('dinamico', `${W}din[âa]mic[oa]s?${E}`),
  tell('inovador', `${W}inovador(?:a|es|as)?${E}`),
  tell('transformador', `${W}transformador(?:a|es|as)?${E}`, ALL, 'transformador(?:es)?\\s+(?:d[aeo]s?|el[ée]trico)'),
  tell('eleve', `${W}eleve${E}`),
  tell('transforme', `${W}transforme${E}`),
  tell('faz-toda-diferenca', `${W}faz\\s+toda\\s+a\\s+diferen[çc]a${E}`),
  tell('o-grande-dia', `${W}o\\s+grande\\s+dia${E}`),
  tell('sustentavel-lucrativa', `${W}sustent[áa]vel\\s+e\\s+lucrativ[ao]s?${E}`),
  tell('domine', `${W}domine${E}`),
  tell('transforma', `${W}transforma\\s+(?:a|o|sua|seu|suas|seus|tudo|vidas?)${E}`),
  tell('memoria-que-fica', `${W}mem[óo]ria\\s+que\\s+fica${E}`),
  tell('do-comeco-ao-fim', `${W}do\\s+come[çc]o\\s+ao\\s+fim${E}`, ALL, 'do\\s+come[çc]o\\s+ao\\s+fim\\s+d[aeo]'),
  tell('ajuda-o-planeta', `${W}ajuda\\s+o\\s+planeta${E}`),
  tell('descubra-o-poder', `${W}descubra\\s+o\\s+poder${E}`),
  tell('verdadeira-arte', `${W}verdadeira\\s+arte${E}`),
  tell('arte-ancestral', `${W}arte\\s+ancestral${E}`),
  tell('essencial-nao-opcional', `${W}essencial\\s*,?\\s*n[ãa]o\\s+(?:é\\s+)?opcional${E}`),
  tell('brilhar-no-palco', `${W}brilh(?:ar|e|ando)\\s+no\\s+palco${E}`),
  tell('la-apos-ponto', `(?<=(?:^|[.!?\\n])\\s*)l[áa],`, ['read', 'speech']),
  tell('guia-completo', `${W}guia\\s+completo${E}`),
  tell('tudo-que-precisa-saber', `${W}tudo\\s+(?:o\\s+)?que\\s+(?:voc[êe]|a\\s+gente)\\s+precisa\\s+saber${E}`),
  tell('descubra-artigo', `${W}descubra\\s+(?:a|o|as|os|um|uma)${E}`),
  tell('slogan-que-verbo', `${W}(?:a|o|as|os)\\s+\\p{L}+\\s+que\\s+(?:contagia|encanta|conquista|inspira|emociona|envolve|une|transforma)${E}`),
  tell('o-segredo', `${W}o\\s+segredo\\s+(?:é|para)${E}`),
])

export function detectTells(text, mode) {
  const hits = []
  for (const t of TELLS) {
    if (!t.modes.includes(mode)) continue
    for (const m of text.matchAll(new RegExp(t.pattern.source, 'giu'))) {
      if (t.except) {
        const at = new RegExp(t.except.source, 'iuy')
        at.lastIndex = m.index
        if (at.test(text)) continue
      }
      hits.push({ id: t.id, index: m.index, match: m[0] })
    }
  }
  return hits.sort((a, b) => a.index - b.index)
}

// Number words that speech may use instead of digits. "um" and "uma" are left out on purpose: they are mostly articles.
const WORDS = Object.freeze({
  zero: 0, dois: 2, duas: 2, três: 3, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13,
  catorze: 14, quatorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19, vinte: 20, trinta: 30, quarenta: 40,
  cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90, cem: 100, mil: 1000,
})
const WORD_RE = new RegExp(`${W}(${Object.keys(WORDS).join('|')})${E}`, 'giu')

const MONEY = /R\$\s?\d+(?:[.,]\d+)*/g
const URL_RE = /https?:\/\/[^\s]+/g
const WIN_PATH = /[A-Za-z]:\\[^\s]*/g
const UNIX_PATH = /(?<![\p{L}\p{N}:/])\/[\w.-]+(?:\/[\w.-]+)+/gu
const HASHTAG = /#[\p{L}\p{N}_]+/gu
const NUMBER = /\d+(?:[.,]\d+)*/g
const EMOJI = /\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*|\p{Regional_Indicator}{2}|[#*0-9]️?⃣/gu
const NEGATION = /(?<![\p{L}])(?:n[ãa]o|nunca|nem|jamais|nenhum|nenhuma)(?![\p{L}])/giu
const NAO = /(?<![\p{L}])n[ãa]o(?![\p{L}])/giu
const NAME = /(?<![\p{L}\p{N}])\p{Lu}[\p{L}'-]*/gu

// A "não" that only opens a rhetorical contrast ("não é só X, é Y", "não precisa de X, precisa de Y", "não é X, é Y") is not a
// factual negation: a rewrite may remove the whole construct. Factual negations ("não aceitou", "não precisa de ajuda") stay counted.
const CONTRAST = /(?<![\p{L}])n[ãa]o(?=\s+(?:é\s+(?:s[óo]|apenas|somente|simplesmente)|é\s+[^,.;:!?]{1,40}[,;:.]\s*(?:é|e\s+sim)|(?:é\s+)?(?:com|por|pra|para|de|em|pelo|pela|a|no|na)\s+[^,.;:!?]{1,40},\s*nem\s+[^,.;:!?]{1,40}[,;:]\s*(?:é|mas|e\s+sim)|precisa\s+d\p{L}*\s+[^,.;:!?]{1,40}[,;.]\s*precisa)(?![\p{L}]))/giu
// The "nem" of "não X, nem Y: é Z" / "não X, nem Y, mas Z" belongs to the same rhetorical contrast.
const CONTRAST_NEM = /(?<![\p{L}])n[ãa]o(\s+(?:(?:é\s+)?(?:com|por|pra|para|de|em|pelo|pela|a|no|na)\s+|é\s+)[^,.;:!?]{1,40},\s*)nem(?=\s+[^,.;:!?]{1,40}[,;:]\s*(?:é|mas|e\s+sim)(?![\p{L}]))/giu
// "não basta X (nem Y), o ponto é Z" and "não se X nem se Y, é Z" are the same contrast: the "não" (and the "nem") may be cut.
const TURN = '(?:o\\s+\\p{L}+\\s+é|é|mas|e\\s+sim)(?![\\p{L}])'
const CONTRAST_BASTA = new RegExp(`(?<![\\p{L}])n[ãa]o(\\s+basta\\s+[^,.;:!?]{1,40}?)(?:[,\\s]\\s*nem(\\s+[^,.;:!?]{1,40}))?(?=[,:;]\\s*${TURN})`, 'giu')
const CONTRAST_REFL = new RegExp(`(?<![\\p{L}])n[ãa]o(\\s+se\\s+[^,.;:!?]{1,25}?)[,\\s]\\s*nem(\\s+se\\s+[^,.;:!?]{1,25}?)(?=[,:;]\\s*${TURN})`, 'giu')
const trimEnd = (s) => s.replace(/[.,;:!?)\]]+$/, '')
const grab = (text, re) => (text.match(re) ?? []).map(trimEnd)
const without = (text, ...res) => res.reduce((t, re) => t.replace(re, ' '), text)

function diff(a, b) {
  const left = [...b]
  const missing = []
  for (const x of a) {
    const i = left.indexOf(x)
    if (i < 0) missing.push(x)
    else left.splice(i, 1)
  }
  return { missing, added: left }
}
const detailOf = ({ missing, added }) => `missing: ${missing.join(' ') || '-'}; added: ${added.join(' ') || '-'}`

// Speech keeps the same values in another spelling: "R$ 10" or "dez reais" is 10 reais, "três" is 3.
function speechForm(text) {
  return text.replace(/R\$\s?(\d+(?:[.,]\d+)*)/g, '$1 reais').replace(WORD_RE, (w) => String(WORDS[w.toLowerCase()]))
}

// Words that open a sentence without being a proper noun. Any other capitalized word is treated as a name, so a rewrite may
// not drop it or bring a new one; failing safe keeps the original text.
const COMMON = new Set(('a o as os um uma uns umas e ou mas se que de do da dos das em no na nos nas por para com sem sobre ao aos à às ' +
  'eu tu ele ela nós vós eles elas você vocês me te lhe isso isto aquilo este esta esse essa aquele aquela meu minha seu sua nosso nossa ' +
  'neste nesta nestes nestas nesse nessa nesses nessas naquele naquela naqueles naquelas deste desta destes destas desse dessa desses dessas daquele daquela daqueles daquelas ' +
  'quem qual quais quando onde como porque quanto quanta já ainda também só até então aqui ali lá ' +
  'hoje agora ontem amanhã sempre nunca jamais nem não sim talvez tudo todo toda todos todas cada outro outra muito muita mais menos ' +
  'foi é era são ser tem teve há houve vai vão fica ficou faz fez pode dá dê ' +
  'vale veja confira use saiba olhe imagine aprenda conheça pare evite faça entre venda ignore escreva custa sai ' +
  'atenção dica dicas passo quero preciso posso vou tenho ' +
  'primeiro segundo terceiro quarto quinto sexto sétimo oitavo nono décimo enfim fim finalmente ' +
  'depois porém além assim pois enquanto embora logo antes durante quantos quer olha compare separe monte pegue coloque descubra comece tente ' +
  'lembre pense escolha compre teste abra clique siga assista ouça leia mostre salve deixe comente compartilhe inscreva ative troque prepare misture sirva ' +
  'tire junte corte lave adicione envie baixe instale acesse peça ligue anote guarde ' +
  'ontem amanhã ' +
  'zero dois duas três quatro cinco seis sete oito nove dez onze doze treze catorze quatorze quinze dezesseis dezessete dezoito dezenove vinte trinta quarenta cinquenta sessenta setenta oitenta noventa cem mil').split(' '))
// Evaluative words and hype verbs that can open a sentence. They carry no verifiable fact (design decision: hype may be cut),
// so a capitalized one is never a protected name. Facts stay protected through numbers, names, negations and the rest.
const HYPE_OPENERS = new Set(('sustentável sustentáveis lucrativa lucrativo incrível incríveis fantástico fantástica perfeito perfeita maravilhoso maravilhosa ' +
  'essencial ideal imperdível único única poderoso poderosa transformador transformadora transforma fortalece domine dominando melhor simples fácil').split(' '))
const TELL_STEM = /^(?:mergulh|desbloque|alavan|impulsion|descubra|garant|promov)/
// Root cause of the "Prepare-se" false alarm: the COMMON list is closed, so any other sentence-opening verb form was read as a name.
// A capitalized word that only opens a sentence is a name candidate unless it is a verb+clitic form (word-se, word-lo) or a form in
// VERBS (generated from verb lemmas in verbforms.mjs: Vamos, Planeje, Economize); mid-sentence capitals stay names. There is no ending guess: it let dropped names ending in
// -e, -ou, -eu or -mos (Simone, Jorge, Felipe) through, so an unknown opener fails safe and counts as a name.
const CLITIC = /-(?:se|me|te|lhe|lhes|nos|vos|o|a|os|as|lo|la|los|las)$/i
const OPENER = /(?:^|[.!?:;\n•*"“(|]|\s[-–—])\s*$/
// A sentence-initial word of the original is exempt when its lowercase form appears in the original (a plain word, not a name).
// Added side: a sentence-initial word sharing a stem with a word of the original (origin) is an inflected verb, not a new name.
// Known limit: a sentence-initial added name with such a stem (Marcos after "marcou") is not caught; mid-sentence ones are.
const nameTokens = (text, strict = false, origin = '') => [...text.matchAll(NAME)].filter((m) => {
  const w = m[0].toLowerCase()
  if (COMMON.has(w) || HYPE_OPENERS.has(w) || TELL_STEM.test(w) || CLITIC.test(w)) return false
  if (!OPENER.test(text.slice(0, m.index))) return true
  if (VERBS.has(plain(w))) return false
  return strict ? !sharesStem(origin, w) : !text.includes(w)
}).map((m) => m[0].toLowerCase())
// An inflected form of a word the original had (planejar -> Planeje, começar -> Começamos) is not a new name: same 5-letter stem.
const stem = (w) => w.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().slice(0, 5)
const sharesStem = (text, w) => (text.match(/\p{L}+/gu) ?? []).some((t) => stem(t) === stem(w))
const hasWord = (text, word) => new RegExp(`(?<![\\p{L}\\p{N}])${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'iu').test(text)

export function checkInvariants(before, after, mode) {
  const broken = []
  // Emojis are removed from every humanized text: none may be left in after, and those of before are not compared
  // (so a keycap digit or an emoji-only token cannot trip numbers or the speech length).
  const emojis = after.match(EMOJI) ?? []
  before = before.replace(EMOJI, ' ')
  after = after.replace(EMOJI, ' ')
  const fail = (rule, d) => d.missing.length + d.added.length > 0 && broken.push({ rule, detail: detailOf(d) })
  const speech = mode === 'speech'
  const prep = (t) => (speech ? speechForm(t) : t)
  const b = prep(before)
  const a = prep(after)

  const strip = (t) => without(t, URL_RE, WIN_PATH, UNIX_PATH, HASHTAG)
  fail('numbers', diff(grab(strip(b), NUMBER), grab(strip(a), NUMBER)))
  const money = speech ? /\d+(?:[.,]\d+)*(?=\s+reais)/g : MONEY
  fail('money', diff(grab(b, money), grab(a, money)))
  fail('urls', diff(grab(b, URL_RE), grab(a, URL_RE)))
  fail('paths', diff(grab(without(b, URL_RE), WIN_PATH).concat(grab(without(b, URL_RE), UNIX_PATH)), grab(without(a, URL_RE), WIN_PATH).concat(grab(without(a, URL_RE), UNIX_PATH))))
  fail('hashtags', diff(grab(b, HASHTAG), grab(a, HASHTAG)))

  // Proper nouns: a capitalized word may move or change case, but never vanish, and the rewrite may not bring a name the
  // original did not have (never add a fact).
  const clean = (t) => without(t, URL_RE, WIN_PATH, UNIX_PATH, HASHTAG, MONEY)
  fail('names', { missing: nameTokens(clean(before)).filter((n) => !hasWord(clean(after), n)), added: nameTokens(clean(after), true, clean(before)).filter((n) => !hasWord(clean(before), n)) })

  fail('emoji', { missing: [], added: emojis })
  const count = (t, re) => (t.replace(CONTRAST_NEM, ' $1 ').replace(CONTRAST_BASTA, ' $1 $2 ').replace(CONTRAST_REFL, ' $1 $2 ').replace(CONTRAST, ' ').match(re) ?? []).length
  const dropped = count(before, NEGATION) - count(after, NEGATION)
  if (dropped > 0 || count(before, NAO) !== count(after, NAO)) broken.push({ rule: 'negation', detail: `negation words ${count(before, NEGATION)} before, ${count(after, NEGATION)} after; "não" ${count(before, NAO)} before, ${count(after, NAO)} after` })

  if (speech) {
    const count = (t) => t.split(/\s+/).filter(Boolean).length
    const n = count(before)
    const m = count(after)
    if (n > 0 && (m < Math.round(n * 0.5) || m > Math.round(n * 1.15))) broken.push({ rule: 'length', detail: `${m} words against ${n}; allowed ${Math.round(n * 0.5)} to ${Math.round(n * 1.15)}` })
  }
  return { ok: broken.length === 0, broken }
}

const titleWords = (t) => (t.includes(' | ') ? t.split(' | ')[0] : '').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length

// Speech rhythm, information only: a sentence of six words or fewer is "short"; three short in a row, or more than half of four or
// more, reads staccato. Sentences end at . ! ? followed by a space or the end, so "7,5" and "3.5" stay whole.
// `telegraphic` (also information only): speech or read text of two or more sentences averaging under 5 words, or a screen card whose
// title (the part before " | ") shrank to two words or fewer from three or more in the source.
export function rhythmOf(text, mode, before = '') {
  const lens = text.split(/[.!?]+(?:\s+|$)|\n+/u).map((s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w))).filter((w) => w.length > 0)
  const sentences = lens.length
  if (sentences === 0) return { sentences: 0, meanWords: 0, sdWords: 0, shortShare: 0, shortRun: 0, repeatedOpeners: [], choppy: false, uniform: false, telegraphic: false }
  const n = lens.map((w) => w.length)
  const mean = n.reduce((x, y) => x + y, 0) / sentences
  const sd = Math.sqrt(n.reduce((x, y) => x + (y - mean) ** 2, 0) / sentences)
  let shortRun = 0
  let run = 0
  for (const k of n) {
    run = k <= 6 ? run + 1 : 0
    shortRun = Math.max(shortRun, run)
  }
  const shortShare = n.filter((k) => k <= 6).length / sentences
  const opens = new Map()
  for (const w of lens) {
    const o = w[0].toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
    opens.set(o, (opens.get(o) ?? 0) + 1)
  }
  const round = (x) => Math.round(x * 100) / 100
  return {
    sentences, meanWords: round(mean), sdWords: round(sd), shortShare: round(shortShare), shortRun,
    repeatedOpeners: [...opens].filter(([, c]) => c >= 2).map(([o]) => o), choppy: shortRun >= 3 || (sentences >= 4 && shortShare > 0.5), uniform: sentences >= 4 && sd < 2,
    telegraphic: mode === 'screen' ? titleWords(text) <= 2 && titleWords(before) >= 3 : sentences >= 2 && mean < 5,
  }
}

// A sentence with no verifiable fact is hype (thesis, aphorism, trend claim): the rewrite should drop it whole. A fact token is a
// digit, number word, name, URL, hashtag, path, factual negation, or a weekday, month or time-unit word. Concrete actions cannot be
// found by pattern, so this tell is weak (tellsLeft, never `broken`) and a sentence the original already had is the author's own.
const FACT_WORDS = new RegExp(`${W}(?:segunda|ter[çc]a|quarta|quinta|sexta|s[áa]bado|domingo|janeiro|fevereiro|mar[çc]o|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro|horas?|minutos?|dias?|semanas?|m[êe]s|meses|anos?|reais|real|gr[áa]tis|gratuit[oa])${E}`, 'iu')
const sentencesOf = (text) => [...text.matchAll(/[^.!?\n]*[^\s.!?\n][^.!?\n]*[.!?]*/gu)].map((m) => { const t = m[0].trim(); return { text: t, index: m.index + m[0].indexOf(t) } })
const hasFact = (s) => [/\d/, WORD_RE, FACT_WORDS, NEGATION, URL_RE, HASHTAG].some((re) => s.match(re) !== null) || nameTokens(s).length > 0
const factless = (before, after) => {
  const own = new Set(sentencesOf(before).map((s) => s.text))
  return sentencesOf(after).filter((s) => !own.has(s.text) && !hasFact(s.text)).map((s) => ({ id: 'frase-sem-fato', index: s.index, match: s.text }))
}

// A noun (4+ letters, after an article or a contracted preposition, not a name, number or common word) that ends one sentence of the
// rewrite and shows up again in the next one reads as a repeated noun: the second mention should be a pronoun or dropped. Weak tell;
// a repeat the source already had is the author's own. Capitalized words are names and never count.
const NOUN = new RegExp(`${W}(?:o|a|os|as|um|uma|do|da|dos|das|no|na|nos|nas|pelo|pela|ao|seu|sua)\\s+(\\p{Ll}{4,})${E}`, 'gu')
const nounsOf = (s) => new Set([...s.replace(/^\p{Lu}/u, (c) => c.toLowerCase()).matchAll(NOUN)].map((m) => m[1]).filter((w) => !COMMON.has(w) && !HYPE_OPENERS.has(w) && !FACT_WORDS.test(w)))
const repeatedNouns = (text) => {
  const sents = sentencesOf(text)
  const out = []
  for (let i = 1; i < sents.length; i++) {
    const prev = nounsOf(sents[i - 1].text)
    for (const w of nounsOf(sents[i].text)) if (prev.has(w)) out.push({ id: 'substantivo-repetido', index: sents[i].index + sents[i].text.indexOf(w), match: w })
  }
  return out
}
// Three or more sentences in a row of eight words or fewer read choppy: join them into one flowing sentence. Weak tell for speech and
// read; a series the source already had is the author's own. (`rhythm.choppy` stays information at six words.)
const shortSeries = (text) => {
  const lens = sentencesOf(text).map((s) => s.text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length)
  let run = 0
  for (const k of lens) { run = k <= 8 ? run + 1 : 0; if (run >= 3) return [{ id: 'frases-curtas-em-serie', index: 0, match: text.slice(0, 30) }] }
  return []
}
const nounRepeats = (before, after) => {
  const own = new Set(repeatedNouns(before).map((h) => h.match))
  return repeatedNouns(after).filter((h) => !own.has(h.match))
}

// A term the source negated ("não é seguro", "nem garantido") must never come back positive in the rewrite (a new, opposite claim).
const NEGATED = /(?<![\p{L}])(?:n[ãa]o\s+é|nem)\s+(?!(?:s[óo]|apenas|somente|simplesmente)(?![\p{L}]))(?:(?:um|uma|o|a|os|as)\s+)*(\p{L}{4,})/giu
const invertedNegations = (before, after) => {
  const terms = [...new Set([...before.matchAll(NEGATED)].map((m) => m[1].toLowerCase()))]
  const out = []
  for (const t of terms) {
    const hit = sentencesOf(after).find((s) => hasWord(s.text, t) && s.text.match(NEGATION) === null)
    if (hit) out.push(t)
  }
  return out
}

// Round 6, weak tells for a "title | body" text (read or screen). A content word (4+ letters, not hype, not a stopword, not part of a
// tell) of the source title that is gone from the rewritten title is a lost quality or subject word. A screen card body that opens
// with a bare 3rd-person verb or "article de" leans on the title for its subject.
const titlePart = (t) => (t.includes(' | ') ? t.split(' | ')[0] : null)
const lostTitleWords = (before, after) => {
  const b = titlePart(before)
  const a = titlePart(after)
  if (b === null || a === null) return []
  const tellSpans = detectTells(b, 'read').map((h) => [h.index, h.index + h.match.length])
  return [...b.matchAll(/\p{L}{4,}/gu)]
    .filter((m) => { const w = m[0].toLowerCase(); return !COMMON.has(w) && !/^pel[oa]s?$/.test(w) && !HYPE_OPENERS.has(w) && !TELL_STEM.test(w) && !tellSpans.some(([i, j]) => m.index < j && m.index + m[0].length > i) && !sharesStem(a, w) })
    .map((m) => ({ id: 'titulo-perdeu-palavra', index: 0, match: m[0].toLowerCase() }))
}
const BARE_BODY = /^(?:(?:custa|abre|fica|tem|sai|faz|dura|vale|serve|cabe|inclui|traz|vem)|(?:o|a|os|as)\s+de)(?![\p{L}])/iu
const bodyWithoutSubject = (text) => {
  const body = text.split(' | ')[1]
  return body !== undefined && BARE_BODY.test(body.trim()) ? [{ id: 'corpo-sem-sujeito', index: text.indexOf(' | ') + 3, match: body.trim().split(/\s+/).slice(0, 3).join(' ') }] : []
}

// Round 8. A content word that, in the source, occurs ONLY inside sentences with no fact (the hype the rewrite drops) must not come
// back inside the kept sentences: that is a salvaged word, a new claim ("livro de papel é um presente" -> "8 mil títulos de livros de
// papel"). Words are 4+ letters, lowercased, compared without a final -s; stopwords, hype words and URL/hashtag text never count, and
// a word that also sits in a fact sentence of the source is the author's own. Round 10: weak (tellsLeft), and the topic of the text is
// exempt: a word in a title, a word that occurs 2+ times in the source, and a subject word ("o celular não", "a ioga virou", "Escalar é").
const STOP = new Set(('isso isto essa esse esta este aquela aquele mesmo mesma nosso nossa vocês você para pelo pela pelos pelas ' +
  'ainda também então assim sobre entre desde quase todo toda todos todas cada outro outra outros outras muito muita muitos muitas ' +
  'pouco pouca tanto tanta quando onde como porque quem qual quais seja sejam fazer feito feita está estão estar foram será serão ' +
  'tudo nada algo sempre nunca depois antes agora hoje aqui ali coisa coisas vez vezes parte forma maneira jeito').split(' '))
const wordKey = (w) => w.toLowerCase().replace(/s$/, '')
const contentWords = (text) => [...text.matchAll(/\p{L}{4,}/gu)].map((m) => m[0].toLowerCase())
  .filter((w) => !COMMON.has(w) && !STOP.has(w) && !HYPE_OPENERS.has(w) && !TELL_STEM.test(w))
const salvagedWords = (before, after) => {
  const strip = (t) => without(t, URL_RE, WIN_PATH, UNIX_PATH, HASHTAG)
  const sents = sentencesOf(strip(before))
  const kept = new Set(sentencesOf(strip(after)).map((s) => s.text))
  const keyed = (list) => new Set(list.flatMap((s) => contentWords(s.text)).map(wordKey))
  const factual = (t) => hasFact(t.replace(/^\p{Lu}/u, (c) => c.toLowerCase()).replace(CONTRAST_NEM, ' $1 ').replace(CONTRAST_BASTA, ' $1 $2 ').replace(CONTRAST_REFL, ' $1 $2 ').replace(CONTRAST, ' '))
  // Titles (a line before a line break with no end mark, the part before " | ") and mid-sentence names are the author's own words.
  const lines = before.split('\n')
  const titles = lines.map((l) => (l.includes(' | ') ? l.split(' | ')[0] : lines.length > 1 && !/[.!?]\s*$/.test(l) ? l : '')).filter(Boolean)
  const names = [...strip(before).matchAll(NAME)].filter((m) => !OPENER.test(strip(before).slice(0, m.index))).map((m) => m[0])
  const withFact = keyed([...sents.filter((s) => factual(s.text)), ...titles.map((text) => ({ text })), ...names.map((text) => ({ text }))])
  const cut = keyed(sents.filter((s) => !factual(s.text) && !kept.has(s.text)))
  const stripped = strip(before)
  const count = new Map()
  for (const w of contentWords(stripped)) count.set(wordKey(w), (count.get(wordKey(w)) ?? 0) + 1)
  const subject = (w) => new RegExp(`(?:^|[.!?:]\\s+|\\b(?:o|a|os|as)\\s+)${w}s?\\s+(?:não|é|são|virou|vira|ficou|fica|foi|era)(?![\\p{L}])`, 'iu').test(stripped)
  const out = new Set()
  // With no fact sentence in the source nothing was kept from a fact sentence: there is nothing to salvage into.
  if (!sents.some((s) => factual(s.text))) return []
  for (const w of contentWords(strip(after))) if (cut.has(wordKey(w)) && !withFact.has(wordKey(w)) && count.get(wordKey(w)) < 2 && !subject(w.replace(/s$/, ''))) out.add(w)
  return [...out]
}
const salvagedTells = (before, after) => salvagedWords(before, after).map((w) => ({ id: 'palavra-de-frase-cortada', index: after.toLowerCase().indexOf(w), match: w }))
// "um de 20 litros": an article and "de <number>" with no noun between them. Weak tell for speech and read.
const ELLIPTIC = new RegExp(`${W}(?:um|uma|o|a)\\s+de\\s+(?:\\d|(?:${Object.keys(WORDS).join('|')})${E})`, 'giu')
const ellipticNouns = (before, after) => {
  const own = new Set([...before.matchAll(ELLIPTIC)].map((m) => m[0].toLowerCase()))
  return [...after.matchAll(ELLIPTIC)].filter((m) => !own.has(m[0].toLowerCase())).map((m) => ({ id: 'substantivo-eliptico', index: m.index, match: m[0] }))
}

// "plano mensal ... por R$ 220 ao mês": the period said twice in one sentence. Weak tell; a sentence the source already had is the author's own.
const PERIOD_TWICE = /(?=[^.!?]*\bmensa(?:l|is)(?![\p{L}]))(?=[^.!?]*\b(?:por|ao|a cada)\s+mês(?![\p{L}]))[^.!?]*/giu
const redundantPeriod = (before, after) => {
  const own = new Set([...before.matchAll(PERIOD_TWICE)].map((m) => m[0].trim()))
  return [...after.matchAll(PERIOD_TWICE)].filter((m) => !own.has(m[0].trim())).map((m) => ({ id: 'redundancia-periodo', index: m.index, match: m[0].trim() }))
}

// Round 11. A qualifier ("tamanho RN", "versão P") that the source puts between a noun and its size or model and the rewrite no longer
// says is a lost fact word. Weak tell (tellsLeft).
const QUALIFIER = /(?<![\p{L}])(?:tamanho|versão|modelo|número|tipo)\s+(?:[\p{Lu}\d][\p{L}\d]*)(?![\p{L}])/gu
const lostQualifiers = (before, after) => [...before.matchAll(QUALIFIER)]
  .filter((m) => !hasWord(after, m[0].split(/\s+/)[0]))
  .map((m) => ({ id: 'qualificador-perdido', index: 0, match: m[0] }))

// Round 12. Three weak tells the blind panel found in rewrites: clauses chained with "e", the stiff relative "que fica em <Place>"
// (say "Na X, em <Place>, ..."), and a clause said twice. A sentence the source already had is the author's own.
const wordCount = (t) => t.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length
const chainedE = (before, after) => {
  const own = new Set(sentencesOf(before).map((s) => s.text))
  return sentencesOf(after).filter((s) => !own.has(s.text) && (/,\s+e\s[^.!?]*\se\s/u.test(s.text) || s.text.split(/\s+e\s+/u).slice(1).filter((p) => wordCount(p.split(/\s+e\s+|[.!?]/u)[0]) >= 3).length >= 2))
    .map((s) => ({ id: 'e-em-serie', index: s.index, match: s.text }))
}
const STIFF_RELATIVE = /(?<![\p{L}])que fica (?:em|n[ao]s?)\s+\p{Lu}/gu
const stiffRelatives = (before, after) => {
  const own = new Set([...before.matchAll(STIFF_RELATIVE)].map((m) => m[0]))
  return [...after.matchAll(STIFF_RELATIVE)].filter((m) => !own.has(m[0])).map((m) => ({ id: 'que-fica-em', index: m.index, match: m[0] }))
}
const grams = (text) => { const w = contentWords(text); return new Set(w.slice(0, -3).map((_, i) => w.slice(i, i + 4).join(' '))) }
const repeatedSentences = (after) => {
  const sents = sentencesOf(after).map((s) => ({ ...s, g: grams(s.text) }))
  return sents.filter((s, i) => sents.slice(0, i).some((o) => [...s.g].some((g) => o.g.has(g)))).map((s) => ({ id: 'frase-repetida', index: s.index, match: s.text }))
}

const RUN_MODES = ['suggest', 'auto']

// The check entry point (the CLI and the luke-film-studio tool run it). Reads only: it validates the arguments (plain reasons, thrown), runs the checks and returns the
// verdict. `ok` depends on the invariants and the length rule; tellsLeft and rhythm are information. `runMode` is echoed for
// the caller and never stored.
export function humanizeCheck(args) {
  const a = args ?? {}
  if (!ALL.includes(a.mode)) throw new Error(`mode must be one of ${ALL.join(', ')}`)
  if (typeof a.before !== 'string') throw new Error('before must be a string')
  if (typeof a.after !== 'string') throw new Error('after must be a string')
  const runMode = a.runMode ?? 'suggest'
  if (!RUN_MODES.includes(runMode)) throw new Error(`runMode must be one of ${RUN_MODES.join(', ')}`)
  const { broken } = checkInvariants(a.before, a.after, a.mode)
  const inverted = invertedNegations(a.before, a.after)
  if (inverted.length > 0) broken.push({ rule: 'negacao-invertida', detail: `negated in the source, positive in the rewrite: ${inverted.join(' ')}` })
  // An opener "Quem quer..." the source already has is the author's own wording, not an invented audience.
  const own = new Set(detectTells(a.before, a.mode).map((h) => h.id))
  const tellsLeft = detectTells(a.after, a.mode).filter((h) => h.id !== 'audiencia-quem-quer' || !own.has(h.id))
  if (a.mode !== 'screen') tellsLeft.push(...factless(a.before, a.after), ...nounRepeats(a.before, a.after), ...ellipticNouns(a.before, a.after), ...redundantPeriod(a.before, a.after), ...chainedE(a.before, a.after), ...stiffRelatives(a.before, a.after), ...repeatedSentences(a.after), ...(shortSeries(a.before).length ? [] : shortSeries(a.after)))
  tellsLeft.push(...salvagedTells(a.before, a.after), ...lostQualifiers(a.before, a.after))
  if (a.mode !== 'speech') tellsLeft.push(...lostTitleWords(a.before, a.after))
  if (a.mode === 'screen' && a.type !== 'list') tellsLeft.push(...bodyWithoutSubject(a.after))
  return { ok: broken.length === 0, broken, tellsLeft, rhythm: rhythmOf(a.after, a.mode, a.before), runMode }
}
