# Changelog

## 0.1.0 - 2026-12-16

First public version, extracted from the luke-film-studio plugin.

**New**
- `humanize-ptbr` skill: rewrites pt-BR text (speech, on-screen text, titles, descriptions, hashtags) so it sounds less like AI, keeping every fact.
- Bundled checker (`scripts/humanize.mjs`, `scripts/check.mjs`, no dependencies, Node 18+): catalog of AI tells, fact invariants between the original and the rewrite, rhythm information.
- Command line: `node check.mjs <input.json>` prints the verdict and exits 0 (ok), 1 (broken) or 2 (bad usage).

**Changed**
- The screen box fit check stays in luke-film-studio (`text_humanize_check`); the bundled checker ignores `type` and `frame`, and the skill asks to keep the box limits by hand.
