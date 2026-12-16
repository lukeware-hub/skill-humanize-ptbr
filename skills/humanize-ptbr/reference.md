# Humanize pt-BR: reference

Loaded by `SKILL.md` when the skill runs. Holds the tell catalog, the exceptions and the worked examples.

## Catalog 1: tells (pt-BR)

A tell is a phrase that shows up far more in generated text than in the way people talk. Examples:

- Filler openers: "vale ressaltar", "vale destacar", "é importante destacar", "no cenário atual", "no mundo de hoje",
  "em um mundo cada vez mais", "nos dias de hoje".
- Inflated words: "mergulhar" (in a topic), "jornada" (metaphor), "desbloquear", "alavancar", "impulsionar",
  "potencializar", "revolucionar", "tapeçaria", "panorama".
- Marketing frames: "mais do que X, é Y", "não é apenas X, é Y", "uma verdadeira", "descubra como", "prepare-se para", "o segredo para".
- Closing gerunds that add no fact: "garantindo", "promovendo", "proporcionando", "fortalecendo", "consolidando".
- Empty summaries: "em resumo", "em suma".
- Formal openers of a clause: "E com isso", "Com isso", "Dessa forma", "Dessa maneira", "Assim,", "Isso porque".
- Meta-filler about the text: "essa é a pergunta que abre a conversa", "vamos olhar isso de perto", "é isso que a gente
  vai ver agora", "neste vídeo, abordamos".
- Hype and teaser lines: "um segredo que poucos conhecem", "você não vai acreditar", "o resultado surpreendeu".
- Abstract noun chains: "muda a forma de organizar", "criar condições", "hábitos melhores", "transformar a rotina".

## Catalog 2: exceptions that are NOT tells

A word is a tell by use, not by spelling. Keep these as they are:

- "deixe o like": a normal call to action on video platforms.
- "salve para ver depois": a normal platform instruction.
- "jornada de trabalho": a literal working day, not a metaphor.
- "mergulhar" in water, "impulsionar" a post as a paid boost.
- Any word the user wrote in the request, quoted from a source, or that belongs to a name, a title of a work or a
  brand.

When in doubt, leave the text alone: a broken meaning costs the video.

## Facts and hype

Only verifiable facts are protected. Everything evaluative or promotional may be cut.

Facts, each must survive (invented examples):

- "A feira abre às 8h." (time)
- "O curso custa R$ 50 e tem 6 aulas." (value, quantity)
- "A Ana plantou tomate na varanda em março." (name, place, date, who did what)
- "A composteira não precisa de energia elétrica." (factual negation, what it does)
- "O guia tem 40 páginas e vem em PDF." (what it contains)

Hype, may be dropped (never strengthened, never swapped for a new claim):

- "uma horta sustentável e lucrativa"
- "faz toda a diferença", "transforma sua vida"
- "o grande dia chegou", "é o segredo"
- "fortalece corpo e mente", "mais fácil do que parece"

Never invent a narrator's experience or habit: "Eu faço isso todo dia" or "Eu uso há 2 anos" is a new claim unless
the source says it. Cutting hype usually leaves a shorter text that ends on the last concrete fact.

## Examples (invented, not from any channel)

Each "after" below passes the check (`text_humanize_check` or `scripts/check.mjs`).

Read mode, hype and gerund removed (the speech length rule would refuse this cut):

Before: "Vale ressaltar que, no cenário atual, nosso produto é uma verdadeira revolução, garantindo economia de 30%."

After: "Nosso produto traz economia de 30%."

Changes: removed the opener, "uma verdadeira revolução" and the closing gerund; kept "30%" and "economia". Nothing
specific was added: the original did not say what is saved.

Read mode, contrast and closing gerund (no question, no moral, ends on the fact):

Before: "Se você quer economizar de verdade, não é só cortar gastos, é mudar o hábito: planejar, comparar e guardar.
Com R$ 200 por mês, você pode transformar sua rotina financeira, proporcionando mais tranquilidade."

After: "Planeje, compare e guarde R$ 200 por mês."

Changes: the "não é só X, é Y" frame is hype and was cut, with the facts (the three actions, "R$ 200") kept;
"transformar sua rotina financeira" and "proporcionando mais tranquilidade" were commentary and were dropped. No hook
question, no closing line.

Gerund never becomes a finite claim:

Before: "A Ana cortou gastos, garantindo R$ 90 por mês."

Bad: "A Ana cortou gastos, e com isso ela garante R$ 90 por mês." (formal opener, the gerund became a verb)

After: "A Ana cortou gastos e guarda R$ 90 por mês."

Hype cut from a longer text (facts kept, nothing added):

Before: "O grande dia chegou! A feira abre às 8h, na praça central. Fortalece corpo e mente e faz toda a diferença."

After: "A feira abre às 8h, na praça central."

Hype sentence deleted, text ends on the last concrete fact:

Before: "O Chef Rui testou 8 facas. Descubra como escolher a sua. O resultado surpreendeu: nenhuma custou mais de R$ 25."

After: "O Chef Rui testou 8 facas. Nenhuma custou mais de R$ 25."

A new cause is a new claim:

Before: "Planeje a semana. O mercado fica mais caro no fim do mês."

After: "Planeje a semana, porque o fim do mês pesa no bolso."

Changes: "porque" and "pesa no bolso" mapped to nothing in `before` (a new cause). The self-check deletes them:
"Planeje a semana. No fim do mês o mercado fica mais caro." The checker passes both; only the self-check catches this.

Screen mode, short label as title, no repeated word:

Before: title "Sua rotina muda", body "Economize R$ 20 por semana e transforme sua rotina."

After: title "Economia", body "Guarde R$ 20 por semana."

Screen mode, hype cut and the box respected (card title up to 30, body up to 40 characters):

Before: "Descubra o poder das hortas de varanda | Um vaso de 20 cm de profundidade já comporta alface e cebolinha. Receba 4 horas de sol por dia e regue de manhã, sem encharcar a terra."

After: "Horta de varanda | Vaso de 20 cm: alface e cebolinha. 4 horas de sol, rega de manhã."

Exceptions stay:

Before: "Deixe o like e salve para ver depois. A jornada de trabalho começa às 8h."

After: unchanged. The three phrases are exceptions.

## Tells added after panel 5

"não é só/apenas/somente X, é Y" and "não precisa de X, precisa de Y" (remove the whole contrast), "potencializar", "experiência única",
"a chave é/para", "Afinal,", "crescimento sustentável", "transforme a sua vida", "fundamental", "sem sacrifícios", "dá um up", "suba de nível",
and a triad of three abstract nouns ("disciplina, constância e foco"). Ordinary lists of concrete nouns are not a tell.

## Tells added after panel 6

Filler the checker now lists in `tellsLeft`: "aqui eu mostro como", "com tantas opções", "neste vídeo vamos", "vamos explorar",
"é por isso que", "é importante notar", "o segredo é/para", the adjectives "dinâmico", "inovador", "transformador" and the verbs
"eleve" and "transforme". A real transformer (the street one) is not a tell.

## Rewrite rules from the blind judges (read and speech)

Human means a reader cannot name a tell.

1. A gerund never becomes a finite claim. "garantindo X" must not turn into "e com isso garante X", "traz X",
   "proporciona X" or "o X é real". Fold it into a plain purpose phrase, split it into a short sentence, or drop it
   when it only comments.
2. Delete hype and teaser sentences; do not paraphrase them ("não é uma dica comum" is the same hype). End the text on
   the last concrete fact, never on a moral or a promise.
3. No hook question and no "Quer X?" opener or closer unless the source has that question.
4. No meta-filler that talks about the text or video ("essa é a pergunta que abre a conversa", "vamos olhar isso de
   perto"). Say it or stop.
5. No formal openers on a clause: "E com isso", "Com isso", "Dessa forma", "Assim", "Isso porque". Use "e", "aí", or
   start a new sentence.
6. Concrete verb plus object beats an abstract noun phrase: "muda a forma de organizar", "mudou a rotina dela",
   "hábitos melhores" are out; the plainest accurate description is in. Drop redundant possessives when the subject
   is clear. Do not invent the detail: if the source does not say how, say less.
7. Plain viewer address: "a gente vê", not "neste vídeo, abordamos". Link and CTA lines stay untouched.
8. One fact per sentence, subject-verb-object, lengths varied. Avoid chains like "um X que Y a forma de Z", lists of
   three for rhythm, and the same shape three times in a row.
9. Pick the verb that does the thing ("gastar", "pagar", "cortar", not "otimizar"). Prefer "usar" over "utilizar".
   Use spoken connectors ("pra", "aí") when the tone allows. No hype adjectives.
10. When a sentence opens with a verb, keep that verb or inflect it ("Planeje" for "Planejar"): the checker accepts
    inflections.
11. Aim for the traits of a person telling something: plain third person or the source's own person, small concrete
    facts, and an ending on a fact. Never invent a first-person experience, habit or opinion ("eu faço", "eu uso",
    "achei caro") that the source does not state.

## Rhythm: staccato against spoken

Staccato (choppy, `rhythm.choppy` true): "A água fica a 93 graus. A extração leva 3 minutos. Use 15 g. Moa fino."

Spoken, same facts: "Moa fino e use 15 g de café; a água fica a 93 graus e a extração leva 3 minutos."

## Telegraphic against complete (`rhythm.telegraphic`)

Cut hype, never content or the concrete subject. Titles name the subject; sentences keep their verbs and connectors.

Source card: "Marcenaria básica: o guia definitivo | A cola leva 24 horas para secar. Na Oficina Pau Fino, em Mariana, o curso custa R$ 300."

Telegraphic (bad: vague one-word title, verbs and connectors cut): "Marcenaria | Cola: 24h. Oficina Pau Fino, Mariana: R$ 300."

Complete (good): "Curso de marcenaria na Oficina Pau Fino | A cola leva 24 horas para secar. Em Mariana, o curso custa R$ 300."

Speech: 70 to 100 % of the original words after hype removal is normal; below 60 % recheck for lost content.

## Target voice: two invented spoken samples

Not to be copied. They show the register: contractions, plain order, an ending on a fact. They assume the source
already says who did what.

- "O fone custou R$ 40 e tá com 8 meses de uso. A bateria ainda dá o dia todo."
- "Foram 3 formas de guardar pão. No saco de papel durou 2 dias, na geladeira 5, no freezer 30."

## Self-check: what never counts as a match

These never count as a match:

- a hook or question mapped to a hype verb;
- an audience line ("vale pra quem quer...", "ideal para...");
- a mechanism or cause ("mudando o hábito", "porque...");
- a comparative or superlative ("o que mais pesa") for an absolute ("é tudo");
- a result or benefit ("fica mais tranquila") for a gerund that only commented.

## When a screen rewrite does not fit

`ok` ignores `tellsLeft`, so a kept original can be `ok` and still carry hype. On a fit failure (or, without the tool, when a text clearly overflows the box limits):

1. Never fall back to an original that still has tells (for example "potencialize seu paladar").
2. Keep the best candidate with no tells that keeps every verifiable fact (numbers, "por mês", "turma iniciante", "tamanho").
3. Never cut a fact to fit: shorten by dropping filler words, adjectives and repeated words only.
4. In the numbered proposal mark that candidate "não cabe na tela" and show the fit reason, so the user decides: approve it, shorten it by hand, or move the extra fact to the next screen.

## Rhythm flags

`rhythm` is information: `choppy` is three or more sentences of six words or fewer in a row; `uniform` is four or more of nearly the same length; `telegraphic` is sentences averaging under 5 words, or a screen title cut to two words or fewer.

## Judge checklist (the judge pass of the loop)

Score each candidate 0 to 10 for "sounds written by a person", as a skeptical pt-BR reader. The costliest defect is the first one that applies; fix only it, add no claim:

1. A contrast survives in any shape ("não basta X, nem Y: o ponto é Z", "não se vende nem se compra", "não é X nem Y, é Z"). Write one positive statement of the fact ("a lavanderia lava e entrega, e o cuidado é preservar a roupa" only if the source says so).
2. An invented audience, purpose or framing ("Quem quer começar a ioga... encontra"). Delete it; start from the source's own subject.
3. A telegraphic screen: colons and comma fragments that read as notes ("Aberto: seg a sáb"). A card body is one or two complete short sentences with a verb; a list item may be a noun phrase.
4. A grammar slip from compression: a missing preposition or article ("Jogo chaves" for "Jogo de chaves de fenda") or a word dropped from a title ("básico", "crocante", "sem pressa").
5. A filler sentence ("vende livros de papel") that carries no fact of the source. Delete it.
6. A stiff or abrupt sentence ("O valor não é seguro nem garantia"). Restate the fact in plain spoken order.

## Round 3: fact-less sentences and salvaged words

- Sentence test: keep a sentence only if it has a verifiable fact. "Cuidar das roupas é preservar." and "A ioga virou aliada da rotina corrida." have none: drop them whole, never keep the leftover thesis of a hype sentence or a contrast. The checker flags a rewrite sentence with no fact token as `frase-sem-fato` (weak, in `tellsLeft`).
- No salvage: words of a dropped sentence never move into a kept one ("Para escalar na Academia...", "em livros de papel").
- Warning example (y06): the source says the value "não é seguro"; a rewrite that adds "pelo seguro do celular" turns a negated term into a positive, new claim. The checker breaks it as `negacao-invertida`.
- Titles lead with the concrete subject and do not join two ideas with " e " when the source used ":". "Pão francês crocante na padaria de bairro" beats "Padaria de bairro e o pão francês crocante".

- Round 4: a price, number or duration stays attached to the thing it measures; the no-salvage rule covers only dropped hype sentences. Never repeat the business noun within two sentences; never split "fica em X. Lá, ...".

## Common slips (round 5)

- Passive where an active verb exists: "a entrega é feita" becomes "entrega".
- A time without "às": "19h30" becomes "às 19h30".
- Facts split into "fica em X. Lá, ...": one flowing sentence, "Na/No <negócio>, em <cidade>, <fato> e <fato>."
- The business noun repeated within two sentences: use the pronoun or drop it.
- A price detached from what it pays for.
- A moved word from a dropped hype sentence into a kept one.
- A negated term returning positive.
- An elliptical noun: "um de 20 litros" must read "um aquário de 20 litros" (`substantivo-eliptico`).
- Padding such as "dessas aulas" or "dos livros de papel" next to a fact: delete it; a word that only sat in a dropped hype sentence is `palavra-de-frase-cortada` and is deleted.
- A rule applied so hard it sounds stiff ("acervo da loja", "quem prefere ... paga"): when in doubt, say it as a friend would.

Round 6 weak tells in `tellsLeft`: `titulo-perdeu-palavra` (a content word of the source title is missing from the new title) and `corpo-sem-sujeito` (a screen card body opens with "custa", "abre", "fica", "tem", "sai" or "o de").
