import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const CLI = join(dirname(fileURLToPath(import.meta.url)), '..', 'skills', 'humanize-ptbr', 'scripts', 'check.mjs')
const dir = mkdtempSync(join(tmpdir(), 'humanize-cli-'))
const run = (args, input) => spawnSync(process.execPath, [CLI, ...args], { input, encoding: 'utf8' })
const file = (name, content) => { const p = join(dir, name); writeFileSync(p, content); return p }
const OK = { mode: 'speech', before: 'Vale ressaltar que a Ana Lima cobra R$ 10 por aula.', after: 'A Ana Lima cobra R$ 10 por aula.' }
const BAD = { mode: 'read', before: 'Custa R$ 49,90 em Maringá', after: 'Custa R$ 49 em Maringá' }

test('ok input prints the verdict and exits 0', () => {
  const r = run([file('ok.json', JSON.stringify(OK))])
  assert.equal(r.status, 0, r.stderr)
  const v = JSON.parse(r.stdout)
  assert.equal(v.ok, true)
  assert.deepEqual(Object.keys(v).sort(), ['broken', 'ok', 'rhythm', 'runMode', 'tellsLeft'])
  assert.equal(r.stderr, '')
})

test('broken input prints the verdict and exits 1', () => {
  const r = run([file('bad.json', JSON.stringify(BAD))])
  assert.equal(r.status, 1)
  const v = JSON.parse(r.stdout)
  assert.equal(v.ok, false)
  assert.ok(v.broken.some((b) => b.rule === 'money'))
})

test('a UTF-8 BOM is tolerated and accents survive', () => {
  const r = run([file('bom.json', `\uFEFF${JSON.stringify({ mode: 'read', before: 'Descubra como a Pão Quente abre às 6h', after: 'A Pão Quente abre às 6h' })}`)])
  assert.equal(r.status, 0, r.stderr)
  assert.equal(JSON.parse(r.stdout).ok, true)
})

test('stdin with accents works with "-"', () => {
  const r = run(['-'], JSON.stringify({ mode: 'speech', before: 'Mergulhe na jornada: a padaria abre às 6h.', after: 'A padaria abre às 6h.' }))
  assert.equal(r.status, 0, r.stderr)
  assert.equal(JSON.parse(r.stdout).ok, true)
  const bom = run(['-'], Buffer.from(`\uFEFF${JSON.stringify(OK)}`, 'utf8'))
  assert.equal(bom.status, 0, bom.stderr)
})

test('screen mode needs no type or frame, and extra arguments are ignored', () => {
  const r = run([file('s.json', JSON.stringify({ mode: 'screen', before: 'Revisão', after: 'Revisão', fields: { title: 'x' }, frame: 7, other: true }))])
  assert.equal(r.status, 0, r.stderr)
})

test('bad usage exits 2 with one plain line on stderr and nothing on stdout', () => {
  const cases = [
    [[], undefined, /usage/],
    [['a', 'b'], undefined, /usage/],
    [[join(dir, 'nope.json')], undefined, /file not found/],
    [[dir], undefined, /cannot read/],
    [[file('junk.json', '{not json')], undefined, /not valid JSON/],
    [[file('arr.json', '[]')], undefined, /JSON object/],
    [[file('nul.json', 'null')], undefined, /JSON object/],
    [[file('mode.json', JSON.stringify({ ...OK, mode: 'x' }))], undefined, /mode must be one of/],
    [[file('before.json', JSON.stringify({ ...OK, before: 1 }))], undefined, /before must be a string/],
    [[file('after.json', JSON.stringify({ mode: 'read', before: 'a' }))], undefined, /after must be a string/],
    [[file('run.json', JSON.stringify({ ...OK, runMode: 'x' }))], undefined, /runMode must be one of/],
    [['-'], '{nope', /not valid JSON/],
  ]
  for (const [args, input, re] of cases) {
    const r = run(args, input)
    assert.equal(r.status, 2, `${args.join(' ')}: ${r.stderr}`)
    assert.match(r.stderr, re)
    assert.equal(r.stderr.trim().split('\n').length, 1)
    assert.equal(r.stdout, '')
  }
})

test('the CLI writes nothing', () => {
  const before = readdirSync(dir).sort()
  run([join(dir, 'ok.json')])
  assert.deepEqual(readdirSync(dir).sort(), before)
  rmSync(dir, { recursive: true, force: true })
})
