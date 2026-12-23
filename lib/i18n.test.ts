import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { ar } from './ar.ts'
import { FAQ_GROUPS } from './faq.ts'
import { fr } from './fr.ts'
import { it } from './it.ts'
import { localPath, translator } from './i18n.ts'
import { BUDGETS, PROJECTS, SERVICES, SITE } from './site.ts'
import { TECH } from './tech.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const STRING = `'((?:[^'\\\\]|\\\\.)*)'`

/** Every English text the site translates. */
export function sources() {
  const found = new Set<string>([SITE.description, 'AI document reading', ...BUDGETS])
  for (const g of FAQ_GROUPS) for (const x of [g.name, ...g.items.flatMap((i) => [i.q, i.a])]) found.add(x)
  for (const s of SERVICES) for (const x of [s.name, s.short, s.title, s.search, s.lead, s.need, s.demo.title, s.demo.text, s.detailTitle, ...s.details.flatMap((d) => [d.name, d.text])]) found.add(x)
  for (const p of PROJECTS) for (const x of [p.kind, p.text, p.status, ...(p.headline ? [p.headline] : []), ...p.points.flatMap((d) => [d.name, d.text]), ...(p.shots ?? []).map((x) => x.text), ...(p.results ? [p.results.title, ...(p.results.note ? [p.results.note] : []), ...p.results.rows.flatMap((r) => [r.name, ...r.bars.flatMap((b) => [b.name, b.value])])] : [])]) found.add(x)
  for (const g of TECH) found.add(g.name)
  const code = [...globSync('app/**/*.tsx', { cwd: root }), ...globSync('components/**/*.tsx', { cwd: root }), 'lib/enquiry.ts'].map((f) => readFileSync(root + f, 'utf8'))
  const add = (text: string, pattern: string) => { for (const m of text.matchAll(new RegExp(pattern, 'g'))) for (const x of m.slice(1)) if (x) found.add(x.replace(/\\'/g, "'")) }
  for (const text of code) {
    add(text, `\\b(?:t|tr)\\(${STRING}`)
    add(text, `\\bt\\([^()']+ \\? ${STRING} : ${STRING}`)
    add(text, `\\bt\\(s \\? s\\.short : ${STRING}`)
    add(text, `\\b(?:name|text|you|what|city|tab): ${STRING}`)
    add(text, `errors(?:\\.\\w+|\\[key\\]) = ${STRING}`)
    add(text, `\\bbar\\(\\d+, ${STRING}`)
    // Plain lists of words: const STAGES = ['New', …]
    for (const m of text.matchAll(/const (?:STAGES|LAYOUTS|FILTERS|REPLIES) = \[(.*?)\]/g)) add(m[1], STRING)
    for (const m of text.matchAll(/\{\[('Mon[^\]]*|'Home')/g)) add(m[1], STRING)
  }
  for (const own of ['Asyxa', 'Khasim.A', 'Sierra']) found.delete(own)
  for (const x of found) if (/\d/.test(x) && !/[a-z]/i.test(x)) found.delete(x) // plain figures
  return [...found]
}

test('Arabic, French and Italian cover every text, and nothing else', () => {
  const all = sources()
  assert.ok(all.length > 300)
  for (const [name, dictionary] of Object.entries({ ar, fr, it })) {
    assert.deepEqual(all.filter((x) => !dictionary[x]), [], `missing in ${name}`)
    assert.deepEqual(Object.keys(dictionary).filter((x) => !all.includes(x)), [], `unused in ${name}`)
    for (const [en, there] of Object.entries(dictionary)) assert.deepEqual((there.match(/\{\w+\}/g) ?? []).sort(), (en.match(/\{\w+\}/g) ?? []).sort(), `${name}: ${en}`)
  }
})

test('addresses keep the language', () => {
  assert.equal(localPath('en', '/work'), '/work')
  assert.equal(localPath('fr', '/'), '/fr')
  assert.equal(localPath('ar', '/#warranty'), '/ar#warranty')
  assert.equal(localPath('ar', '/contact?service=erp'), '/ar/contact?service=erp')
  assert.equal(translator({ '{n} in stock': '{n} en stock' })('{n} in stock', { n: 4 }), '4 en stock')
})
