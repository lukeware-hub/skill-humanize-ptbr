#!/usr/bin/env node
// CLI for the humanizer check. Usage: node check.mjs <input.json>   (or "-" to read the JSON from stdin)
// The input is { "mode": "read|screen|speech", "before": "...", "after": "...", "runMode"?: "suggest|auto", "type"?: "..." }.
// Prints the verdict as one line of JSON to stdout (compact, to save tokens). Exit 0 when ok, 1 when broken, 2 for bad usage (one plain line on stderr).
// Writes nothing. Prefer a file over stdin: some Windows shells mangle accents in piped text.
import { readFileSync } from 'node:fs'
import { humanizeCheck } from './humanize.mjs'

const fail = (message) => {
  process.stderr.write(`${message}\n`)
  process.exit(2)
}

const arg = process.argv[2]
if (process.argv.length !== 3 || arg === undefined || arg === '') fail('usage: node check.mjs <input.json> (or - to read stdin)')

let raw
try {
  raw = readFileSync(arg === '-' ? 0 : arg)
} catch (e) {
  fail(arg === '-' ? `cannot read stdin: ${e.message}` : `cannot read ${arg}: ${e.code === 'ENOENT' ? 'file not found' : e.message}`)
}

const text = new TextDecoder('utf-8').decode(raw).replace(/^﻿/, '')
let input
try {
  input = JSON.parse(text)
} catch {
  fail('input is not valid JSON')
}
if (input === null || typeof input !== 'object' || Array.isArray(input)) fail('input must be a JSON object')

let verdict
try {
  verdict = humanizeCheck(input)
} catch (e) {
  fail(e.message)
}
process.stdout.write(`${JSON.stringify(verdict)}\n`)
process.exitCode = verdict.ok ? 0 : 1
