// Browser-Test (End-to-End) für PraxisMission
// Startet den gebauten Stand (dist/) mit `vite preview` und spielt die App im Browser durch:
// alle 8 Level, Quiz, Zertifikat, Glossar, Speicherung, Fehlerfälle und 5 Bildschirmbreiten.
//
// Ausführen:  npm run test:e2e   (baut vorher automatisch)
// Browser:    standardmäßig Microsoft Edge. Andere installierte Browser über
//             BROWSER_CHANNEL=chrome npm run test:e2e
// Sichtbar:   HEADED=1 npm run test:e2e
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import { LEVELS, allTerms } from '../src/data/levels.js'
import { QUIZ, PASS_PERCENT } from '../src/data/quiz.js'

// Unerwartete Abbrüche (z. B. Browser nicht gefunden) auch in GitHub Actions sichtbar machen
for (const ev of ['uncaughtException', 'unhandledRejection']) {
  process.on(ev, (err) => {
    console.error(err)
    if (process.env.GITHUB_ACTIONS) console.log(`::error title=E2E abgebrochen::${String(err?.message || err).split('\n')[0]}`)
    process.exit(1)
  })
}

const server = await preview({ preview: { port: 4173, strictPort: false, open: false }, logLevel: 'silent' })
const BASE = server.resolvedUrls.local[0]
const KEY = 'praxismission:v1'

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'msedge', headless: !process.env.HEADED })
const results = []
const browserErrors = []
let section = ''
const check = (name, cond, extra = '') => results.push({ ok: !!cond, name: `${section} › ${name}`, extra })
async function step(name, fn) {
  section = name
  try {
    await fn()
  } catch (e) {
    results.push({ ok: false, name: `${name} › Abbruch`, extra: e.message.split('\n')[0] })
  }
}

// Vorlesen abfangen (headless hat keine Stimmen)
const speechStub = () => {
  window.__spoken = []
  const stub = {
    speak: (u) => { window.__spoken.push({ text: u.text, lang: u.lang }); setTimeout(() => u.onend && u.onend(), 30) },
    cancel: () => {},
    getVoices: () => [],
  }
  Object.defineProperty(window, 'speechSynthesis', { value: stub, configurable: true })
  if (!window.SpeechSynthesisUtterance) window.SpeechSynthesisUtterance = function (t) { this.text = t }
}

async function newPage(viewport, init) {
  const ctx = await browser.newContext({ viewport })
  await ctx.addInitScript(speechStub)
  if (init) await ctx.addInitScript(init)
  const page = await ctx.newPage()
  page.on('pageerror', (e) => browserErrors.push(`[${viewport.width}px] pageerror: ${e.message}`))
  page.on('console', (m) => m.type() === 'error' && browserErrors.push(`[${viewport.width}px] console: ${m.text()}`))
  return page
}
const go = async (page, hash) => { if (page.url() === BASE + hash) await page.reload(); else await page.goto(BASE + hash); await page.waitForTimeout(150) }
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
const state = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), KEY)
const setState = async (page, s) => { await page.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [KEY, s]); await page.reload(); await page.waitForTimeout(150) }
const clearState = async (page) => { await page.evaluate((k) => localStorage.removeItem(k), KEY); await page.reload(); await page.waitForTimeout(150) }

// Optimale Budget-Auswahl unabhängig von der App berechnen
function optimalBudget(ex) {
  const opt = ex.items.filter((i) => !i.required)
  const base = ex.items.filter((i) => i.required).reduce((s, i) => s + i.price, 0)
  let best = { v: -1, ids: [] }
  for (let m = 0; m < 1 << opt.length; m++) {
    const sel = opt.filter((_, k) => m & (1 << k))
    const cost = base + sel.reduce((s, i) => s + i.price, 0)
    const v = sel.reduce((s, i) => s + i.value, 0)
    if (cost <= ex.budget && v > best.v) best = { v, ids: sel.map((i) => i.name) }
  }
  return best
}

// Eine Übung lösen. correct=false → absichtlich falsch antworten
async function solveExercise(page, level, ex, correct = true) {
  if (ex.type === 'assign') {
    for (const it of ex.items) {
      const cats = it.categories || ex.categories
      const answer = correct ? it.answer : cats.find((c) => c !== it.answer)
      const card = page.locator('.paper', { hasText: it.text })
      if (cats.length > 5) await card.locator('select').selectOption(answer)
      else await card.getByRole('button', { name: answer, exact: true }).click()
    }
    await page.getByRole('button', { name: 'Weiter', exact: true }).click()
  } else if (ex.type === 'order') {
    const target = ex.items
    if (correct) {
      for (let pos = 0; pos < target.length; pos++) {
        for (let g = 0; g < 10; g++) {
          const labels = await page.locator('ol li span.flex-1').allTextContents()
          if (labels[pos] === target[pos]) break
          await page.getByRole('button', { name: `${target[pos]} eine Stufe nach unten` }).click()
        }
      }
    }
    await page.getByRole('button', { name: 'Überprüfen' }).click()
    await page.getByRole('button', { name: 'Weiter', exact: true }).click()
  } else if (ex.type === 'budget') {
    if (correct) for (const n of optimalBudget(ex).ids) await page.getByRole('button', { name: new RegExp(n) }).click()
    await page.getByRole('button', { name: 'Auswahl prüfen' }).click()
    await page.getByRole('button', { name: 'Weiter', exact: true }).click()
  } else if (ex.type === 'circuit') {
    const chips = page.locator('div.mt-3.flex.flex-wrap.gap-2 > button')
    const n = await chips.count()
    check(`L${level.id} Kreislauf zeigt alle ${level.flows.length} Ströme`, n === level.flows.length, `${n}`)
    check(`L${level.id} Weiter gesperrt vor dem Erkunden`, await page.getByRole('button', { name: 'Weiter', exact: true }).isDisabled())
    for (let i = 0; i < n; i++) {
      await chips.nth(i).click()
      if (i === 0) check(`L${level.id} Pfeil im Diagramm sichtbar`, (await page.locator('svg line[marker-end]').count()) === 1)
    }
    await page.getByRole('button', { name: 'Weiter', exact: true }).click()
  } else if (ex.type === 'mc') {
    for (const q of ex.questions) {
      const opts = q.options || ex.optionsAll
      const right = typeof q.answer === 'number' ? opts[q.answer] : q.answer
      const pick = correct ? right : opts.find((o) => o !== right)
      await page.getByRole('button', { name: pick, exact: true }).click()
      await page.getByRole('button', { name: /Nächste Frage|Übung abschließen/ }).click()
    }
  }
}

async function playLevel(page, level, correct = true) {
  await go(page, `#/level/${level.id}`)
  await page.getByRole('tab', { name: 'Übung' }).click()
  for (const ex of level.exercises) await solveExercise(page, level, ex, correct)
  return page.getByText(`Level ${level.id} geschafft!`).isVisible()
}

async function answerQuiz(page, mode) {
  await go(page, '#/quiz')
  await page.getByRole('button', { name: 'Quiz starten' }).click()
  const orders = []
  for (let i = 0; i < QUIZ.length; i++) {
    const q = QUIZ[i]
    const right = q.options[q.answer]
    const pick = mode === 'right' ? right : mode === 'wrong' ? q.options.find((o) => o !== right) : i < Math.ceil((QUIZ.length * PASS_PERCENT) / 100) ? right : q.options.find((o) => o !== right)
    const labels = await page.locator('.card .grid button').allTextContents()
    orders.push(labels.join('|'))
    await page.getByRole('button', { name: pick, exact: true }).click()
    await page.getByRole('button', { name: /Nächste Frage|Auswertung anzeigen/ }).click()
  }
  return orders
}

// ═════════════════════════════════════════ Tests
const m = await newPage({ width: 390, height: 844 })

await step('Startzustand', async () => {
  await go(m, '#/')
  await clearState(m)
  check('Button „Mission starten“', await m.getByRole('link', { name: /Mission starten/ }).isVisible())
  check('Fortschritt 0/8', await m.getByText('Level 0 / 8').isVisible())
  await go(m, '#/level')
  check('Level 1 offen', (await m.locator('a[href="#/level/1"]').count()) === 1)
  check('Level 2–8 gesperrt', (await m.locator('a[href^="#/level/"]').count()) === 1)
  await go(m, '#/level/2')
  check('Direktaufruf gesperrtes Level zeigt Sperrseite', await m.getByText('Level 2 ist noch gesperrt').isVisible())
  await go(m, '#/level/99')
  check('Unbekanntes Level → Hinweis', await m.getByText('Dieses Level gibt es nicht.').isVisible())
  await go(m, '#/gibtsnicht')
  check('Unbekannte Seite → Startseite', await m.getByText('Deine Mission').isVisible())
  await go(m, '#/zertifikat')
  check('Zertifikat gesperrt (VORSCHAU)', await m.getByText('VORSCHAU').isVisible())
  check('Drucken gesperrt', await m.getByRole('button', { name: /drucken/ }).isDisabled())
})

await step('Lernen-Tab', async () => {
  await go(m, '#/level/1')
  check('Geschichte von Begüm', await m.getByText(LEVELS[0].story.text).isVisible())
  check('Alle Fachbegriffe sichtbar', (await m.locator('.paper', { hasText: 'Beispiel:' }).count()) === LEVELS[0].terms.length)
  await m.getByRole('button', { name: 'Bedarf vorlesen' }).click()
  const spoken = await m.evaluate(() => window.__spoken)
  check('Vorlesen auf Deutsch', spoken.length === 1 && spoken[0].lang === 'de-DE' && spoken[0].text.startsWith('Bedarf.'))
  await m.getByRole('button', { name: 'Lernkarten-Modus' }).click()
  check('Lernkarten verdecken Erklärung', !(await m.getByText(LEVELS[0].terms[0].def).isVisible()))
  await m.getByRole('button', { name: LEVELS[0].terms[0].term, exact: true }).click()
  check('Karte umdrehen zeigt Erklärung', await m.getByText(LEVELS[0].terms[0].def).isVisible())
  await m.getByRole('button', { name: /Weiter zu den Beispielen/ }).click()
  check('Beispiele-Tab mit Merksatz', await m.getByText('Merksatz').isVisible())
  await m.getByRole('button', { name: /Weiter zur Übung/ }).click()
  check('Übung-Tab geöffnet', await m.getByText(LEVELS[0].exercises[0].title).isVisible())
})

await step('Falsche Antworten', async () => {
  await go(m, '#/level/1')
  await m.getByRole('tab', { name: 'Übung' }).click()
  const it = LEVELS[0].exercises[0].items[0]
  const card = m.locator('.paper', { hasText: it.text })
  await card.getByRole('button', { name: 'Nachfrage', exact: true }).click()
  check('Falsche Zuordnung zeigt richtige Lösung', await card.getByText(`Nachfrage → richtig: ${it.answer}`).isVisible())
  check('Weiter gesperrt bis alle zugeordnet', await m.getByRole('button', { name: 'Weiter', exact: true }).isDisabled())
})

await step('Alle 8 Level durchspielen', async () => {
  for (const level of LEVELS) {
    const done = await playLevel(m, level)
    check(`Level ${level.id} abgeschlossen`, done)
    const s = await state(m)
    check(`Level ${level.id} mit 3 Sternen gespeichert`, s?.levels?.[level.id]?.stars === 3, JSON.stringify(s?.levels?.[level.id]))
    const nextBtn = level.id < 8 ? m.getByRole('button', { name: `Weiter zu Level ${level.id + 1}` }) : m.getByRole('button', { name: 'Zum Abschlussquiz' })
    check(`Level ${level.id} → nächster Schritt`, await nextBtn.isVisible())
  }
  await m.getByRole('button', { name: 'Zum Abschlussquiz' }).click()
  check('Nach Level 8 → Quiz', m.url().endsWith('#/quiz'))
})

await step('Bestes Ergebnis bleibt erhalten', async () => {
  await playLevel(m, LEVELS[0], false)
  check('Wiederholung mit Fehlern', await m.getByText('Level 1 geschafft!').isVisible())
  check('3 Sterne bleiben gespeichert', (await state(m)).levels['1'].stars === 3)
})

await step('Budget-Challenge', async () => {
  const ex = LEVELS[4].exercises[0]
  await go(m, '#/level/5')
  await m.getByRole('tab', { name: 'Übung' }).click()
  await m.getByRole('button', { name: /Therapieliege/ }).click()
  check('Pflicht-Gerät nicht abwählbar', (await m.getByRole('button', { name: /Therapieliege/ }).getAttribute('aria-pressed')) === 'true')
  for (const n of ['Trainingsgeräte', 'Möbel fürs Wartezimmer']) await m.getByRole('button', { name: new RegExp(n) }).click()
  check('Über Budget → Prüfen gesperrt', await m.getByRole('button', { name: 'Auswahl prüfen' }).isDisabled())
  check('Warnung über Budget', await m.getByText('Du liegst über dem Budget!').isVisible())
  await m.getByRole('button', { name: /Neu starten/ }).click()
  check('Neu starten → 3.000 € Pflicht', await m.getByText('3.000 €').first().isVisible())
  await m.getByRole('button', { name: /Massagepistole/ }).click()
  await m.getByRole('button', { name: 'Auswahl prüfen' }).click()
  const best = optimalBudget(ex)
  check('Nicht optimal → zeigt beste Kombination', await m.getByText(`von maximal ${best.v} ★`).isVisible())
})

await step('Quiz nicht bestanden', async () => {
  await answerQuiz(m, 'wrong')
  check('0 % angezeigt', await m.getByText('0 %', { exact: true }).isVisible())
  check('„Noch nicht bestanden“', await m.getByText(/Noch nicht bestanden/).isVisible())
  const repeat = await m.locator('a.chip').count()
  check('Alle Level zum Wiederholen verlinkt', repeat === LEVELS.length, `${repeat}`)
  const s = await state(m)
  check('Nicht bestanden gespeichert', s.quiz.passed === false && s.quiz.attempts === 1)
  await go(m, '#/zertifikat')
  check('Zertifikat bleibt gesperrt', await m.getByText('VORSCHAU').isVisible())
})

await step('Quiz genau an der Grenze', async () => {
  await answerQuiz(m, 'pass')
  const need = Math.ceil((QUIZ.length * PASS_PERCENT) / 100)
  const pct = Math.round((need / QUIZ.length) * 100)
  check(`${need}/${QUIZ.length} richtig = ${pct} % bestanden`, await m.getByText(/Bestanden! Die Praxis kann eröffnen/).isVisible())
})

await step('Antworten werden gemischt', async () => {
  const a = await answerQuiz(m, 'right')
  check('100 %', await m.getByText('100 %', { exact: true }).isVisible())
  const b = await answerQuiz(m, 'right')
  const differ = a.filter((x, i) => x !== b[i]).length
  check('Reihenfolge ändert sich zwischen Versuchen', differ > 5, `${differ} von ${QUIZ.length} Fragen anders`)
  const tfFixed = QUIZ.every((q, i) => q.type !== 'tf' || a[i] === 'Richtig|Falsch')
  check('Richtig/Falsch bleibt in fester Reihenfolge', tfFixed)
  const s = await state(m)
  check('Bestes Ergebnis 100 % gespeichert', s.quiz.best === 100 && s.quiz.passed && s.quiz.attempts === 4)
})

await step('Zertifikat', async () => {
  await go(m, '#/zertifikat')
  check('Freigeschaltet (keine VORSCHAU)', !(await m.getByText('VORSCHAU').isVisible()))
  check('Drucken ohne Namen gesperrt', await m.getByRole('button', { name: /drucken/ }).isDisabled())
  await m.getByLabel('Name für das Zertifikat').fill('Irem Test')
  check('Drucken mit Namen möglich', await m.getByRole('button', { name: /drucken/ }).isEnabled())
  check('Name im Zertifikat', await m.locator('article').getByText('Irem Test').isVisible())
  await m.reload()
  check('Name nach Neuladen gespeichert', (await m.getByLabel('Name für das Zertifikat').inputValue()) === 'Irem Test')
  check('Datum eingetragen', await m.locator('article').getByText(/Datum: \d{2}\. \w+ \d{4}/).isVisible())
  await go(m, '#/')
  check('Begrüßung mit Vorname', await m.getByText('Hallo Irem!').isVisible())
  check('Praxis zeigt GEÖFFNET', (await m.locator('svg text', { hasText: 'GEÖFFNET' }).count()) === 1)
  await go(m, '#/zertifikat')
  await m.emulateMedia({ media: 'print' })
  const hidden = await m.evaluate(() => [...document.querySelectorAll('.no-print')].every((e) => getComputedStyle(e).display === 'none'))
  check('Druckansicht blendet Navigation aus', hidden)
  check('Druckansicht zeigt Zertifikat', await m.locator('article').isVisible())
  await m.emulateMedia({ media: 'screen' })
})

await step('Erfolge', async () => {
  await go(m, '#/erfolge')
  check('8/8 Level', await m.getByText('8/8').isVisible())
  check('24/24 Sterne', await m.getByText('24/24').isVisible())
  const got = await m.locator('li.paper:not(.grayscale)').count()
  check('Alle 8 Abzeichen erreicht', got === 8, `${got}`)
})

await step('Glossar', async () => {
  await go(m, '#/glossar')
  const total = allTerms().length
  check(`Alle ${total} Begriffe`, (await m.locator('article').count()) === total)
  await m.getByPlaceholder('Fachbegriff suchen …').fill('bedurfnis')
  const n = await m.locator('article').count()
  check('Suche ohne Umlaut findet „Bedürfnis“', n > 0 && (await m.locator('article h3', { hasText: /^Bedürfnis$/ }).count()) === 1, `${n} Treffer`)
  await m.getByRole('button', { name: 'Suche löschen' }).click()
  await m.getByRole('button', { name: /^L7 · / }).click()
  check('Filter Level 7 → 9 Eigenschaften', (await m.locator('article').count()) === 9)
  await m.getByRole('button', { name: 'Alle', exact: true }).click()
  await m.getByPlaceholder('Fachbegriff suchen …').fill('xyzxyz')
  check('Keine Treffer → Hinweis', await m.getByText('Kein Begriff gefunden').isVisible())
  await m.getByPlaceholder('Fachbegriff suchen …').fill('Nichtlager')
  await m.locator('article a').first().click()
  check('Link führt zum Level', m.url().endsWith('#/level/7'))
})

await step('Präsentationsmodus & Zurücksetzen', async () => {
  await go(m, '#/erfolge')
  await m.getByRole('button', { name: 'Zurücksetzen' }).click()
  await m.getByRole('button', { name: 'Abbrechen' }).click()
  check('Abbrechen löscht nichts', (await state(m)).levels['8']?.completed === true)
  await m.getByRole('button', { name: 'Zurücksetzen' }).click()
  await m.getByRole('button', { name: 'Ja, löschen' }).click()
  const s = await state(m)
  check('Zurücksetzen löscht Fortschritt', Object.keys(s.levels).length === 0 && !s.quiz.passed && s.name === '')
  await m.getByLabel('Alle Level freischalten').check({ force: true })
  await go(m, '#/level/8')
  check('Präsentationsmodus öffnet Level 8', await m.getByRole('tab', { name: 'Übung' }).isVisible())
  await go(m, '#/erfolge')
  await m.getByLabel('Alle Level freischalten').uncheck({ force: true })
  await go(m, '#/level/8')
  check('Ausschalten sperrt wieder', await m.getByText('Level 8 ist noch gesperrt').isVisible())
})

await step('Speicher-Robustheit', async () => {
  await m.evaluate((k) => localStorage.setItem(k, '{kaputt'), KEY)
  await m.reload()
  await go(m, '#/')
  check('Kaputte Daten → App startet trotzdem', await m.getByText('Deine Mission').isVisible())
  await setState(m, { levels: { 1: { completed: true, score: 6, max: 6, stars: 3 } } })
  check('Alter/teilweiser Spielstand wird ergänzt', await m.getByText('Level 1 / 8').isVisible())
  const blocked = await newPage({ width: 390, height: 844 }, () => {
    Storage.prototype.getItem = () => { throw new Error('blocked') }
    Storage.prototype.setItem = () => { throw new Error('blocked') }
  })
  await go(blocked, '#/level/1')
  await blocked.getByRole('tab', { name: 'Übung' }).click()
  await solveExercise(blocked, LEVELS[0], LEVELS[0].exercises[0])
  check('Ohne localStorage spielbar', await blocked.getByText('Level 1 geschafft!').isVisible())
  await blocked.context().close()
})

await step('Navigation & Hash-Routing', async () => {
  await go(m, '#/')
  check('Untere Navigation auf dem Smartphone', await m.locator('nav[aria-label="Hauptnavigation"]').last().isVisible())
  check('Obere Navigation auf dem Smartphone versteckt', !(await m.locator('header nav').isVisible()))
  await m.locator('nav').last().getByRole('link', { name: 'Glossar' }).click()
  check('Untere Navigation → Glossar', m.url().endsWith('#/glossar'))
  check('Aktiver Menüpunkt markiert', (await m.locator('nav').last().locator('[aria-current="page"]').textContent()).includes('Glossar'))
  await m.goBack()
  check('Zurück-Taste des Browsers funktioniert', m.url().endsWith('#/'))
})

// Responsive: alle Seiten bei 5 Breiten ohne horizontales Scrollen
const PAGES = ['#/', '#/level', '#/level/1', '#/level/3', '#/level/4', '#/level/5', '#/level/6', '#/level/7', '#/level/8', '#/glossar', '#/quiz', '#/erfolge', '#/zertifikat']
for (const width of [320, 390, 768, 1024, 1440]) {
  await step(`Responsive ${width}px`, async () => {
    const p = await newPage({ width, height: 900 })
    await go(p, '#/')
    await setState(p, { teacherMode: true, name: 'Begüm Mustermann-Langername' })
    const bad = []
    for (const hash of PAGES) {
      await go(p, hash)
      for (const tab of hash.startsWith('#/level/') ? ['Lernen', 'Übung'] : [null]) {
        if (tab) await p.getByRole('tab', { name: tab }).click()
        await p.waitForTimeout(80)
        const o = await overflow(p)
        if (o > 0) bad.push(`${hash}${tab ? ' ' + tab : ''} (+${o}px)`)
      }
    }
    // Quiz-Frage & Fallbeispiel
    await go(p, '#/quiz')
    await p.getByRole('button', { name: 'Quiz starten' }).click()
    if ((await overflow(p)) > 0) bad.push('Quizfrage')
    check('Kein horizontales Scrollen', bad.length === 0, bad.join(', '))
    // Sticky-Tabs dürfen nicht unter dem Header verschwinden
    await go(p, '#/level/4')
    await p.mouse.wheel(0, 1500)
    await p.waitForTimeout(150)
    const gap = await p.evaluate(() => document.querySelector('[role=tablist]').getBoundingClientRect().top - document.querySelector('header').getBoundingClientRect().bottom)
    check('Sticky-Tabs direkt unter dem Header', gap >= -2 && gap <= 4, `Abstand ${gap.toFixed(1)}px`)
    const nav = width < 768 ? 'unten' : 'oben'
    const topVisible = await p.locator('header nav').isVisible()
    check(`Navigation ${nav}`, width < 768 ? !topVisible : topVisible)
    // Mindestgröße der Tipp-Flächen (Touch) bei Smartphones
    if (width <= 390) {
      await go(p, '#/level/7')
      await p.getByRole('tab', { name: 'Übung' }).click()
      const small = await p.evaluate(() => [...document.querySelectorAll('main button')].filter((b) => b.offsetParent && b.getBoundingClientRect().height < 32).map((b) => b.textContent.trim() || b.getAttribute('aria-label')))
      check('Antwort-Buttons groß genug zum Tippen', small.length === 0, small.join(', '))
    }
    await p.context().close()
  })
}

await browser.close()
server.httpServer.close()

const failed = results.filter((r) => !r.ok)
for (const r of results) console.log(`${r.ok ? 'OK  ' : 'FAIL'} ${r.name}${r.extra ? `  [${r.extra}]` : ''}`)
console.log(`\n${results.length - failed.length}/${results.length} Prüfungen bestanden`)
console.log(browserErrors.length ? `Browser-Fehler:\n${[...new Set(browserErrors)].join('\n')}` : 'Keine Browser-Fehler')
// In GitHub Actions erscheinen Fehler als Anmerkungen direkt am Workflow-Lauf
if (process.env.GITHUB_ACTIONS) {
  for (const r of failed) console.log(`::error title=E2E fehlgeschlagen::${r.name}${r.extra ? ` [${r.extra}]` : ''}`)
  for (const e of new Set(browserErrors)) console.log(`::warning title=Browser-Fehler::${e}`)
}
process.exit(failed.length ? 1 : 0)
