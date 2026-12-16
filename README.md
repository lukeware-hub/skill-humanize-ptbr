# skill-humanize-ptbr

English | [Português](README.pt-BR.md)

A Claude Code plugin with one skill, `humanize-ptbr`: it rewrites Brazilian Portuguese text so it sounds like a
person wrote it, keeping every fact. It comes with a small checker that catches lost facts, leftover AI phrases and
stiff rhythm. No dependencies.

## What it does

- Finds what reads like AI in a pt-BR text: stock phrases ("vale ressaltar", "no cenário atual"), the "não é só X, é Y"
  frame, empty hype, sentences with no fact, choppy or stiff rhythm.
- Proposes a plainer rewrite and shows it as numbered `ANTES` / `DEPOIS` items. Nothing is applied until you approve
  ("aprova 1, 3; recusa 2").
- Checks every rewrite: numbers, `R$` values, dates, times, names, places, URLs, hashtags and factual negations must
  survive byte for byte; emojis are removed; speech stays within 50 to 115 % of the original words.
- Leaves clean text alone.

It does not translate, summarize, lengthen or judge whether a claim is true.

## Modes

| Mode | Text | Rules |
| --- | --- | --- |
| `read` | title, description, hashtags of a post | facts kept byte for byte |
| `screen` | text on a card, counter, bar chart, list or end card | facts kept byte for byte; box limits: title 30, body 40, list item 20 characters |
| `speech` | spoken narration | facts kept (numbers may be spoken in words); length 50 to 115 % |

## Requirements

- [Claude Code](https://docs.claude.com/en/docs/claude-code) or Claude Cowork (the Claude desktop app)
- Node.js 18 or later, only for the bundled checker (the skill works without it, but then it cannot verify a rewrite)

## Install

**Inside Claude Code** (type these in the chat box):

```
/plugin marketplace add lukeware-hub/skill-humanize-ptbr
/plugin install skill-humanize-ptbr@skill-humanize-ptbr
```

**From a terminal:**

```
claude plugin marketplace add lukeware-hub/skill-humanize-ptbr
claude plugin install skill-humanize-ptbr@skill-humanize-ptbr
```

Then start a new session so the skill is loaded. Check with `claude plugin list`.

**Claude desktop app (Cowork), zip import.** Zip the repository folder contents (the folder that holds
`.claude-plugin` and `skills`, not a parent folder) and import the zip in the app's plugin settings. The menu path may
change between app versions.

## Use

Ask in your own words; the skill is picked from its description:

- "humaniza este texto: ..."
- "deixa esse texto menos com cara de IA"

Other skills can call it too: the `make-video` skill of [luke-film-studio](https://github.com/lukeware-hub/luke-film-studio)
humanizes the script, on-screen text, title and description of a video. luke-film-studio 0.43.0 and later depends on
this plugin for that step.

How the rewrite is checked:

- With luke-film-studio installed, the skill uses its `text_humanize_check` tool, which also checks that a screen text
  fits its box.
- Otherwise it runs the bundled script. It does not check the box fit, so the skill keeps the box limits by hand.
- With neither, the skill says so and returns the original texts.

## The checker (command line)

```
node skills/humanize-ptbr/scripts/check.mjs input.json
```

`input.json` (UTF-8):

```json
{ "mode": "speech", "before": "Vale ressaltar que o pão custa R$ 1,20.", "after": "O pão custa R$ 1,20." }
```

Optional keys: `runMode` (`suggest` or `auto`, echoed back) and `type` (`list` skips the "body without subject" tell
on screen texts). Other keys are ignored. Use `-` instead of a file name to read stdin. A file is safer on Windows,
where some shells mangle accents in piped text.

It prints the verdict as JSON: `ok`, `broken` (lost facts, inverted negations, length), `tellsLeft` (AI phrases and
rhythm problems still in the rewrite) and `rhythm`. It writes nothing.

| Exit code | Meaning |
| --- | --- |
| 0 | `ok` is true |
| 1 | `ok` is false (something is broken) |
| 2 | bad usage: missing file, invalid JSON, invalid arguments (one line on stderr) |

## Tests

```
node --test tests/*.test.mjs
```

With coverage: `node --test --experimental-test-coverage tests/*.test.mjs`. No installation step.

## License

MIT, see [LICENSE](LICENSE). Inspired by [blader/humanizer](https://github.com/blader/humanizer) (MIT), adapted to
pt-BR with its own tell catalog and fact checks.
