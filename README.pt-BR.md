# skill-humanize-ptbr

[English](README.md) | Português

Um plugin do Claude Code com uma skill, `humanize-ptbr`: ela reescreve textos em português do Brasil para soar como
uma pessoa escreveu, mantendo todos os fatos. Vem com um verificador pequeno que pega fatos perdidos, frases de IA que
sobraram e ritmo duro. Sem dependências.

## O que faz

- Acha o que parece IA em um texto pt-BR: frases feitas ("vale ressaltar", "no cenário atual"), o molde "não é só X,
  é Y", exagero vazio, frases sem fato, ritmo truncado ou duro.
- Propõe uma reescrita mais simples e mostra em itens numerados `ANTES` / `DEPOIS`. Nada é aplicado sem a sua
  aprovação ("aprova 1, 3; recusa 2").
- Confere cada reescrita: números, valores em `R$`, datas, horas, nomes, lugares, URLs, hashtags e negações de fato
  precisam sobreviver byte a byte; emojis são removidos; a fala fica entre 50 e 115 % das palavras originais.
- Deixa o texto limpo em paz.

Ela não traduz, não resume, não alonga e não julga se uma afirmação é verdadeira.

## Modos

| Modo | Texto | Regras |
| --- | --- | --- |
| `read` | título, descrição e hashtags de uma publicação | fatos byte a byte |
| `screen` | texto em cartão, contador, gráfico de barras, lista ou cartão final | fatos byte a byte; limites da caixa: título 30, corpo 40, item de lista 20 caracteres |
| `speech` | narração falada | fatos mantidos (número pode virar palavra); tamanho de 50 a 115 % |

## Requisitos

- [Claude Code](https://docs.claude.com/en/docs/claude-code) ou Claude Cowork (o app desktop do Claude)
- Node.js 18 ou mais novo, só para o verificador incluído (a skill funciona sem ele, mas aí não consegue conferir a
  reescrita)

## Instalação

**Dentro do Claude Code** (digite no chat):

```
/plugin marketplace add lukeware-hub/skill-humanize-ptbr
/plugin install skill-humanize-ptbr@skill-humanize-ptbr
```

**Pelo terminal:**

```
claude plugin marketplace add lukeware-hub/skill-humanize-ptbr
claude plugin install skill-humanize-ptbr@skill-humanize-ptbr
```

Depois abra uma sessão nova para a skill carregar. Confira com `claude plugin list`.

**App desktop do Claude (Cowork), importando um zip.** Compacte o conteúdo da pasta do repositório (a pasta que tem
`.claude-plugin` e `skills`, não uma pasta acima) e importe o zip nas configurações de plugins do app. O caminho do
menu pode mudar entre versões do app.

## Uso

Peça com as suas palavras; a skill é escolhida pela descrição:

- "humaniza este texto: ..."
- "deixa esse texto menos com cara de IA"

Outras skills também podem chamá-la: a skill `make-video` do
[luke-film-studio](https://github.com/lukeware-hub/luke-film-studio) humaniza o roteiro, os textos de tela, o título
e a descrição de um vídeo. O luke-film-studio 0.43.0 ou mais novo depende deste plugin nessa etapa.

Como a reescrita é conferida:

- Com o luke-film-studio instalado, a skill usa a ferramenta `text_humanize_check` dele, que também confere se o
  texto de tela cabe na caixa.
- Sem ele, roda o script incluído. O script não confere o encaixe na caixa, então a skill mantém os limites da caixa
  na mão.
- Sem nenhum dos dois, a skill avisa e devolve os textos originais.

## O verificador (linha de comando)

```
node skills/humanize-ptbr/scripts/check.mjs input.json
```

`input.json` (UTF-8):

```json
{ "mode": "speech", "before": "Vale ressaltar que o pão custa R$ 1,20.", "after": "O pão custa R$ 1,20." }
```

Chaves opcionais: `runMode` (`suggest` ou `auto`, devolvida no resultado) e `type` (`list` dispensa o aviso de "corpo
sem sujeito" nos textos de tela). Outras chaves são ignoradas. Use `-` no lugar do arquivo para ler da entrada
padrão. Prefira o arquivo no Windows, onde alguns terminais estragam os acentos em texto enviado por pipe.

Ele imprime o resultado em JSON: `ok`, `broken` (fatos perdidos, negações invertidas, tamanho), `tellsLeft` (frases de
IA e problemas de ritmo que ainda estão na reescrita) e `rhythm`. Não escreve nada em disco.

| Código de saída | Significado |
| --- | --- |
| 0 | `ok` é verdadeiro |
| 1 | `ok` é falso (algo quebrou) |
| 2 | uso errado: arquivo ausente, JSON inválido, argumentos inválidos (uma linha no stderr) |

## Testes

```
node --test tests/*.test.mjs
```

Com cobertura: `node --test --experimental-test-coverage tests/*.test.mjs`. Não há etapa de instalação.

## Licença

MIT, veja [LICENSE](LICENSE). Inspirado em [blader/humanizer](https://github.com/blader/humanizer) (MIT), adaptado ao
pt-BR com catálogo próprio de marcas de IA e conferência de fatos.
