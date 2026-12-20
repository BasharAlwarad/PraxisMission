import { useMemo, useState } from 'react'
import { ArrowRight, Check, Lock, RotateCcw } from 'lucide-react'

const euro = (n) => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })

// Bestmöglicher Nutzen innerhalb des Budgets (Maximalprinzip) – kleine Menge, daher alle Kombinationen prüfen.
function bestCombination(items, budget) {
  const required = items.filter((i) => i.required)
  const optional = items.filter((i) => !i.required)
  const base = required.reduce((s, i) => s + i.price, 0)
  let best = { value: 0, ids: [] }
  for (let mask = 0; mask < 1 << optional.length; mask++) {
    let cost = base
    let value = 0
    const ids = []
    optional.forEach((it, k) => {
      if (mask & (1 << k)) {
        cost += it.price
        value += it.value
        ids.push(it.id)
      }
    })
    if (cost <= budget && value > best.value) best = { value, ids }
  }
  return best
}

export default function BudgetExercise({ exercise, onDone }) {
  const { items, budget } = exercise
  const initial = () => new Set(items.filter((i) => i.required).map((i) => i.id))
  const [selected, setSelected] = useState(initial)
  const [checked, setChecked] = useState(false)
  const best = useMemo(() => bestCombination(items, budget), [items, budget])

  const spent = items.filter((i) => selected.has(i.id)).reduce((s, i) => s + i.price, 0)
  const value = items.filter((i) => selected.has(i.id)).reduce((s, i) => s + i.value, 0)
  const rest = budget - spent
  const over = rest < 0

  const toggle = (it) => {
    if (it.required || checked) return
    const s = new Set(selected)
    if (s.has(it.id)) s.delete(it.id)
    else s.add(it.id)
    setSelected(s)
  }

  const score = value >= best.value ? 3 : value >= best.value * 0.7 ? 2 : 1
  const bestNames = items.filter((i) => best.ids.includes(i.id)).map((i) => i.name)

  return (
    <div>
      <div className="grid grid-cols-3 gap-2 text-center sm:gap-3">
        <div className="rounded-2xl bg-p-lila/60 p-3">
          <p className="text-xs font-semibold text-brand">Ausgaben (Input)</p>
          <p className="font-head text-lg font-bold sm:text-2xl">{euro(spent)}</p>
        </div>
        <div className={`rounded-2xl p-3 ${over ? 'bg-p-rosa' : 'bg-p-gruen/70'}`}>
          <p className="text-xs font-semibold text-brand">Restbudget</p>
          <p className="font-head text-lg font-bold sm:text-2xl">{euro(rest)}</p>
        </div>
        <div className="rounded-2xl bg-p-gelb/70 p-3">
          <p className="text-xs font-semibold text-brand">Nutzen (Output)</p>
          <p className="font-head text-lg font-bold sm:text-2xl">{value} ★</p>
        </div>
      </div>
      <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-p-lila">
        <div className={`h-full rounded-full transition-all ${over ? 'bg-[#c4416f]' : 'bg-brand'}`} style={{ width: `${Math.min(100, (spent / budget) * 100)}%` }} />
      </div>

      <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {items.map((it) => {
          const on = selected.has(it.id)
          return (
            <li key={it.id}>
              <button
                type="button"
                onClick={() => toggle(it)}
                aria-pressed={on}
                disabled={checked && !it.required}
                className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left ring-2 transition ${
                  on ? 'bg-p-lila/70 ring-brand' : 'bg-white ring-brand/10 hover:ring-brand/40'
                } ${it.required ? 'cursor-default' : ''}`}
              >
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md ${on ? 'bg-brand text-white' : 'bg-white ring-2 ring-brand/30'}`}>
                  {it.required ? <Lock className="h-3.5 w-3.5" /> : on && <Check className="h-4 w-4" />}
                </span>
                <span className="flex-1">
                  <span className="block font-semibold">{it.name}</span>
                  <span className="text-xs text-brand-dark/70">
                    {it.required ? 'Pflicht' : `Nutzen: ${it.value} ★`} · {it.good}
                  </span>
                </span>
                <span className="font-head font-bold">{euro(it.price)}</span>
              </button>
            </li>
          )
        })}
      </ul>

      {over && !checked && <p className="mt-3 font-semibold text-[#c4416f]">Du liegst über dem Budget! Entferne etwas.</p>}

      {checked && (
        <div className={`mt-5 rounded-2xl p-4 animate-pop ${score === 3 ? 'bg-p-gruen/70' : 'bg-p-gelb/70'}`} role="status">
          <p className="font-head font-bold">
            {score === 3 ? 'Maximalprinzip perfekt angewendet! 🎉' : `Gut! Du hast ${value} von maximal ${best.value} ★ erreicht.`}
          </p>
          <p className="mt-1">
            Beim <b>Maximalprinzip</b> sind die Mittel fest vorgegeben (5.000 €) und das Ergebnis soll möglichst groß sein.
            {score !== 3 && <> Die beste Kombination neben den Pflicht-Geräten: {bestNames.join(', ')}.</>}
          </p>
        </div>
      )}

      <div className="mt-5 flex flex-wrap justify-end gap-2">
        {!checked ? (
          <>
            <button type="button" className="btn-soft" onClick={() => setSelected(initial())}>
              <RotateCcw className="h-4 w-4" /> Neu starten
            </button>
            <button type="button" className="btn-primary" disabled={over} onClick={() => setChecked(true)}>
              Auswahl prüfen
            </button>
          </>
        ) : (
          <button type="button" className="btn-primary" onClick={() => onDone(score, 3)}>
            Weiter <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
