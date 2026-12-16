import { test } from 'node:test'
import assert from 'node:assert/strict'
import { VERBS, plain, verbForms } from '../skills/humanize-ptbr/scripts/verbforms.mjs'
import { checkInvariants } from '../skills/humanize-ptbr/scripts/humanize.mjs'

const rules = (r) => r.broken.map((b) => b.rule)

const UNSEEN = 'Descanse Respire Caminhe Corra Durma Beba Coma Mande Alugue Viaje Volte Saia Suba Desça Chegamos Saímos Testamos Comparamos Escolhemos Vendemos Subiu Caiu Dobrou Cresceu Acabou Funcionou Durou Custou Rendeu Sobrou Cozinhe Tempere Aqueça Congele Regue Pinte Receba Divulgue Publique Convide Reúna Combine Ofereça Invista Registre Simplifique Bora Cadê Sabe Pensa Vem'.split(' ')
const NAMES = 'Simone Jorge Felipe Andre André Aline Michele Jose José Alexandre Henrique Enrique Josue Dirceu Duarte Ramos Recife Joinville Liberdade Rafaela Daniele Gisele Elaine Thiago Vinicius Gabriel Sorocaba Maringa Niteroi Rosa Vera Ana Rose Neide Marcos Paula Paulo Rita Clara Gloria Graca Luz Cruz Lima Costa Leme Serra Mara Lia Ivone Cleide Caio Marco Pinto'.split(' ')

test('generated verb forms cover regular and irregular lemmas', () => {
  assert.ok(VERBS.size > 1000)
  assert.deepEqual(verbForms('marcar').slice(0, 1), ['marque'])
  assert.equal(verbForms('pagar')[0], 'pague')
  assert.equal(verbForms('começar')[0], 'comece')
  assert.equal(verbForms('vencer')[0], 'vença')
  assert.equal(verbForms('proteger')[0], 'proteja')
  assert.equal(verbForms('passear')[0], 'passeie')
  assert.equal(verbForms('dormir')[0], 'durma')
  assert.equal(plain('Desça'), 'desca')
})

test('unseen verbs are accepted at sentence start when dropped or added', () => {
  for (const v of UNSEEN) {
    assert.ok(VERBS.has(plain(v)), v)
    for (const mode of ['read', 'speech']) {
      assert.ok(!rules(checkInvariants(`${v} agora e economize.`, 'Agora economize.', mode)).includes('names'), `drop ${v}`)
      assert.ok(!rules(checkInvariants('A loja abriu hoje.', `${v} a loja hoje.`, mode)).includes('names'), `add ${v}`)
    }
  }
})

test('no name or place is a verb form, and each still fails when dropped or added', () => {
  for (const n of NAMES) {
    assert.ok(!VERBS.has(plain(n)), n)
    assert.ok(rules(checkInvariants(`${n} abriu a loja hoje.`, 'A loja abriu hoje.', 'read')).includes('names'), `drop ${n}`)
    assert.ok(rules(checkInvariants('A loja abriu hoje.', `${n} abriu a loja hoje.`, 'read')).includes('names'), `add ${n}`)
  }
})
