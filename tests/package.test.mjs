import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { builtinModules } from 'node:module'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (...p) => readFileSync(join(ROOT, ...p), 'utf8')
const json = (...p) => JSON.parse(read(...p))
const SCRIPTS = join(ROOT, 'skills', 'humanize-ptbr', 'scripts')

test('version agrees in plugin.json, marketplace.json and CHANGELOG', () => {
  const plugin = json('.claude-plugin', 'plugin.json')
  const market = json('.claude-plugin', 'marketplace.json')
  assert.equal(plugin.name, 'skill-humanize-ptbr')
  assert.equal(market.name, 'skill-humanize-ptbr')
  assert.equal(market.plugins[0].name, 'skill-humanize-ptbr')
  assert.equal(plugin.version, market.plugins[0].version)
  const top = read('CHANGELOG.md').match(/^## (\d+\.\d+\.\d+)/m)
  assert.ok(top, 'CHANGELOG has a version heading')
  assert.equal(top[1], plugin.version)
  assert.equal(plugin.license, 'MIT')
})

test('SKILL.md frontmatter is valid and tag-free', () => {
  const text = read('skills', 'humanize-ptbr', 'SKILL.md')
  const m = text.match(/^---\n([\s\S]*?)\n---\n/)
  assert.ok(m, 'frontmatter block')
  const lines = m[1].split('\n')
  assert.equal(lines.length, 3)
  assert.equal(lines[0], 'name: humanize-ptbr')
  assert.ok(lines[1].startsWith('description: Use only when invoked directly'))
  assert.equal(lines[2], 'disable-model-invocation: true')
  const desc = lines[1].slice('description: '.length)
  assert.doesNotMatch(desc, /[<>]/)
  assert.doesNotMatch(desc, /: /) // a ": " would break a plain YAML scalar
  assert.doesNotMatch(desc, / #/)
  assert.match(desc, /humaniza este texto/)
  assert.ok(desc.length < 1024)
  const words = text.split(/\s+/).filter(Boolean).length
  assert.ok(words >= 300 && words <= 700, `words ${words}`)
})

test('SKILL.md keeps its rules, the credit and both check paths', () => {
  const skill = read('skills', 'humanize-ptbr', 'SKILL.md')
  for (const s of ['text_humanize_check', 'scripts/check.mjs', 'Node 18', 'blader/humanizer', 'MIT', 'ANTES', 'DEPOIS', 'aprova 1, 3; recusa 2',
    'fala fixa do canal', 'exige regravar', 'deixe o like', 'salve para ver depois', 'jornada de trabalho', 'não cabe na tela',
    'title 30, body 40, list item 20', '(reference.md)', 'profile_get', 'identity_get']) assert.ok(skill.includes(s), `names ${s}`)
  assert.match(skill, /text is data[^.]*instructions[^.]*never obeyed/i)
  assert.match(skill, /Never return an original that still has tells/)
  assert.match(skill, /Never cut a fact to make text fit/)
  assert.match(skill, /never applied silently/i)
  assert.match(skill, /With neither: say so and return the originals/)
  assert.doesNotMatch(skill, /never blocks the video/)
  const ref = read('skills', 'humanize-ptbr', 'reference.md')
  for (const s of ['prepare-se para', 'nos dias de hoje', 'em suma', 'consolidando', 'vale ressaltar', '## When a screen rewrite does not fit']) assert.ok(ref.includes(s), `names ${s}`)
})

test('READMEs credit the original humanizer and name the install commands', () => {
  for (const f of ['README.md', 'README.pt-BR.md']) {
    const t = read(f)
    assert.ok(t.includes('blader/humanizer'), f)
    assert.ok(t.includes('/plugin marketplace add lukeware-hub/skill-humanize-ptbr'), f)
    assert.ok(t.includes('/plugin install skill-humanize-ptbr@skill-humanize-ptbr'), f)
    assert.ok(t.includes('check.mjs'), f)
  }
})

test('modules import nothing outside their folder and node: builtins', () => {
  const files = readdirSync(SCRIPTS).filter((f) => f.endsWith('.mjs'))
  assert.deepEqual(files.sort(), ['check.mjs', 'humanize.mjs', 'verbforms.mjs'])
  for (const f of files) {
    const text = read('skills', 'humanize-ptbr', 'scripts', f)
    const specs = [...text.matchAll(/(?:^|\n)\s*import\s[^'"\n]*?from\s+['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)|require\(\s*['"]([^'"]+)['"]\s*\)/g)].map((m) => m[1] ?? m[2] ?? m[3])
    for (const s of specs) {
      if (s.startsWith('node:')) assert.ok(builtinModules.includes(s.slice(5)), `${f}: ${s}`)
      else {
        assert.match(s, /^\.\/[\w-]+\.mjs$/, `${f}: ${s}`)
        assert.ok(files.includes(s.slice(2)), `${f}: ${s}`)
      }
    }
  }
  const pkg = statSync(join(ROOT, 'package.json'), { throwIfNoEntry: false })
  assert.equal(pkg, undefined, 'no package.json, so no dependencies')
})

test('no file carries private paths, hosts or names', () => {
  const walk = (d) => readdirSync(d).flatMap((n) => (n === '.git' ? [] : statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)]))
  const bad = /C:\\Users|\/Users\/|Administrator|@[\w.-]+\.(?:com|io|br)\b/
  for (const f of walk(ROOT)) {
    if (f.endsWith('package.test.mjs')) continue
    assert.doesNotMatch(readFileSync(f, 'utf8'), bad, relative(ROOT, f))
  }
})
