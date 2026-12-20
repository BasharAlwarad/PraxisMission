// Inhalts- und Logiktests (ohne Browser) – ausführen mit: npm run test:content
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LEVELS, allTerms } from '../src/data/levels.js'
import { QUIZ, PASS_PERCENT } from '../src/data/quiz.js'
import { shuffleOptions } from '../src/lib/theme.js'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const optionsOf = (ex, q) => q.options || ex.optionsAll
const correctLabel = (opts, q) => (typeof q.answer === 'number' ? opts[q.answer] : q.answer)

test('8 Level mit fortlaufenden IDs und Pflichtfeldern', () => {
  assert.deepEqual(LEVELS.map((l) => l.id), [1, 2, 3, 4, 5, 6, 7, 8])
  for (const l of LEVELS) {
    for (const key of ['title', 'topic', 'color', 'icon', 'intro']) assert.ok(l[key], `Level ${l.id}: ${key} fehlt`)
    assert.ok(l.story?.speaker && l.story?.text, `Level ${l.id}: Geschichte fehlt`)
    assert.ok(['Begüm', 'Irem'].includes(l.story.speaker), `Level ${l.id}: unbekannte Sprecherin`)
    assert.ok(l.exercises.length > 0, `Level ${l.id}: keine Übung`)
  }
})

test('Jeder Fachbegriff hat Definition und Beispiel', () => {
  for (const l of LEVELS) {
    for (const t of l.terms) {
      assert.ok(t.term && t.def && t.example, `Level ${l.id}: unvollständiger Begriff ${t.term}`)
    }
  }
})

test('Level 7 enthält alle 9 besonderen Eigenschaften der Gesundheitsgüter', () => {
  const l7 = LEVELS.find((l) => l.id === 7)
  assert.equal(l7.terms.length, 9)
  assert.equal(l7.exercises[0].questions.length, 9)
  assert.deepEqual(new Set(l7.exercises[0].questions.map((q) => q.answer)), new Set(l7.exercises[0].optionsAll))
})

test('Zuordnungsübungen: Antwort ist eine der Kategorien, Texte eindeutig', () => {
  for (const l of LEVELS) {
    for (const ex of l.exercises.filter((e) => e.type === 'assign')) {
      const texts = ex.items.map((i) => i.text)
      assert.equal(new Set(texts).size, texts.length, `Level ${l.id}: doppelter Aufgabentext`)
      for (const it of ex.items) {
        const cats = it.categories || ex.categories
        assert.ok(cats?.length >= 2, `Level ${l.id}: zu wenige Kategorien bei "${it.text}"`)
        assert.equal(new Set(cats).size, cats.length, `Level ${l.id}: doppelte Kategorie bei "${it.text}"`)
        assert.ok(cats.includes(it.answer), `Level ${l.id}: "${it.answer}" nicht in Kategorien`)
        assert.ok(it.why, `Level ${l.id}: Erklärung fehlt bei "${it.text}"`)
      }
    }
  }
})

test('Multiple-Choice in Leveln: gültige Antwort, keine doppelten Optionen', () => {
  for (const l of LEVELS) {
    for (const ex of l.exercises.filter((e) => e.type === 'mc')) {
      for (const q of ex.questions) {
        const opts = optionsOf(ex, q)
        assert.equal(new Set(opts).size, opts.length, `Level ${l.id}: doppelte Option`)
        assert.ok(opts.includes(correctLabel(opts, q)), `Level ${l.id}: ungültige Antwort bei "${q.q.slice(0, 40)}"`)
        assert.ok(q.why, `Level ${l.id}: Erklärung fehlt`)
      }
    }
  }
})

test('Pyramide und Wirtschaftskreislauf sind vollständig', () => {
  const l3 = LEVELS.find((l) => l.id === 3)
  assert.equal(l3.pyramid.length, 5)
  assert.deepEqual(l3.exercises[0].items, l3.pyramid.map((s) => s.name))
  const l6 = LEVELS.find((l) => l.id === 6)
  const sectors = new Set(l6.flows.flatMap((f) => [f.from, f.to]))
  assert.deepEqual(sectors, new Set(['haushalte', 'unternehmen', 'staat', 'banken', 'ausland']))
  for (const f of l6.flows) assert.ok(['geld', 'gut'].includes(f.kind) && f.text)
})

test('Budget-Challenge: Pflichtgeräte passen ins Budget, nicht alles ist kaufbar', () => {
  const ex = LEVELS.find((l) => l.id === 5).exercises.find((e) => e.type === 'budget')
  const required = ex.items.filter((i) => i.required).reduce((s, i) => s + i.price, 0)
  const all = ex.items.reduce((s, i) => s + i.price, 0)
  assert.ok(required <= ex.budget, 'Pflichtgeräte sprengen das Budget')
  assert.ok(all > ex.budget, 'Ohne Knappheit gibt es nichts zu entscheiden')
  assert.equal(new Set(ex.items.map((i) => i.id)).size, ex.items.length)
})

test('Abschlussquiz: 30 Fragen, gültige Antworten, alle Level abgedeckt', () => {
  assert.equal(QUIZ.length, 30)
  assert.equal(PASS_PERCENT, 80)
  for (const [i, q] of QUIZ.entries()) {
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `Frage ${i + 1}: ungültige Antwort`)
    assert.equal(new Set(q.options).size, q.options.length, `Frage ${i + 1}: doppelte Option`)
    assert.ok(['mc', 'tf', 'gap', 'match', 'case'].includes(q.type), `Frage ${i + 1}: unbekannter Typ`)
    assert.ok(q.why, `Frage ${i + 1}: Erklärung fehlt`)
    if (q.type === 'case') assert.ok(q.case, `Frage ${i + 1}: Fallbeispiel fehlt`)
    if (q.type === 'tf') assert.deepEqual(q.options, ['Richtig', 'Falsch'])
  }
  for (const l of LEVELS) assert.ok(QUIZ.some((q) => q.level === l.id), `Level ${l.id} fehlt im Quiz`)
})

test('Glossar: Begriffe eindeutig und alphabetisch', () => {
  const terms = allTerms()
  assert.ok(terms.length >= 80)
  assert.equal(new Set(terms.map((t) => t.term)).size, terms.length)
  const sorted = [...terms].sort((a, b) => a.term.localeCompare(b.term, 'de'))
  assert.deepEqual(terms.map((t) => t.term), sorted.map((t) => t.term))
})

test('shuffleOptions: richtige Antwort bleibt richtig, Richtig/Falsch bleibt fest', () => {
  for (const q of QUIZ) {
    for (let k = 0; k < 20; k++) {
      const s = shuffleOptions(q)
      assert.equal(s.options[s.answer], q.options[q.answer])
      assert.deepEqual([...s.options].sort(), [...q.options].sort())
      if (q.type === 'tf') assert.deepEqual(s.options, q.options)
    }
  }
  // Fragen mit Text-Antwort (Level 7) werden nicht verändert
  const l7q = LEVELS.find((l) => l.id === 7).exercises[0].questions[0]
  assert.equal(shuffleOptions(l7q), l7q)
})

test('shuffleOptions verteilt die richtige Antwort auf alle Positionen', () => {
  const q = QUIZ.find((x) => x.options.length === 4)
  const seen = new Set()
  for (let k = 0; k < 400; k++) seen.add(shuffleOptions(q).answer)
  assert.deepEqual(seen, new Set([0, 1, 2, 3]))
})

test('Quellcode: keine unbenutzten Imports', () => {
  const files = []
  const walk = (d) =>
    readdirSync(d).forEach((f) => {
      const p = join(d, f)
      if (statSync(p).isDirectory()) walk(p)
      else if (/\.(jsx?|mjs)$/.test(f)) files.push(p)
    })
  walk(join(ROOT, 'src'))
  const unused = []
  for (const f of files) {
    const src = readFileSync(f, 'utf8')
    const body = src.replace(/^import[\s\S]*?from\s+['"][^'"]+['"]\s*$/gm, '')
    for (const m of src.matchAll(/^import\s+(?:(\w+)\s*,?\s*)?(?:\{([^}]*)\})?\s*from/gm)) {
      const names = [m[1], ...(m[2] || '').split(',').map((s) => s.trim().split(/\s+as\s+/).pop())].filter(Boolean)
      for (const n of names) if (!new RegExp(`\\b${n}\\b`).test(body)) unused.push(`${n} in ${relative(ROOT, f)}`)
    }
  }
  assert.deepEqual(unused, [])
})
