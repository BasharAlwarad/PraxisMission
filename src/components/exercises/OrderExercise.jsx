import { useState } from 'react'
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react'
import { shuffle } from '../../lib/theme.js'

const STAGE_COLORS = ['bg-p-gelb', 'bg-p-gruen', 'bg-p-blau', 'bg-p-rosa', 'bg-p-lila']

function initialOrder(items) {
  let o = shuffle(items)
  // Nicht schon richtig starten
  while (items.length > 1 && o.every((x, i) => x === items[i])) o = shuffle(items)
  return o
}

// Pyramide bauen: order[0] = Stufe 1 (unten). Dargestellt von oben (Stufe 5) nach unten.
export default function OrderExercise({ exercise, onDone }) {
  const correct = exercise.items
  const [order, setOrder] = useState(() => initialOrder(correct))
  const [checked, setChecked] = useState(false)

  const move = (i, dir) => {
    const j = i + dir
    if (j < 0 || j >= order.length) return
    const o = [...order]
    ;[o[i], o[j]] = [o[j], o[i]]
    setOrder(o)
  }

  const score = order.filter((x, i) => x === correct[i]).length
  const n = order.length

  return (
    <div>
      <ol className="mx-auto flex max-w-xl flex-col-reverse items-center gap-2">
        {order.map((item, i) => {
          const ok = order[i] === correct[i]
          const width = 55 + ((n - 1 - i) / (n - 1)) * 45 // unten breit, oben schmal
          return (
            <li
              key={item}
              className={`flex w-full items-center gap-2 rounded-2xl px-3 py-2 ring-2 transition-all ${STAGE_COLORS[i]} ${
                checked ? (ok ? 'ring-[#3a9a58]' : 'ring-[#c4416f]') : 'ring-transparent'
              }`}
              style={{ maxWidth: `${width}%`, minWidth: '15rem' }}
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/80 text-sm font-bold">{i + 1}</span>
              <span className="flex-1 text-sm font-semibold sm:text-base">{item}</span>
              {!checked && (
                <span className="flex flex-col">
                  <button type="button" onClick={() => move(i, 1)} disabled={i === n - 1} className="rounded p-0.5 hover:bg-white/60 disabled:opacity-30" aria-label={`${item} eine Stufe nach oben`}>
                    <ChevronUp className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="rounded p-0.5 hover:bg-white/60 disabled:opacity-30" aria-label={`${item} eine Stufe nach unten`}>
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </span>
              )}
            </li>
          )
        })}
      </ol>

      {checked && (
        <div className={`mt-5 rounded-2xl p-4 animate-pop ${score === n ? 'bg-p-gruen/70' : 'bg-p-gelb/70'}`} role="status">
          <p className="font-head font-bold">
            {score === n ? 'Perfekt gebaut! 🎉' : `${score} von ${n} Stufen sind richtig.`}
          </p>
          {score !== n && <p className="mt-1">Richtig von unten nach oben: {correct.join(' → ')}</p>}
        </div>
      )}

      <div className="mt-5 flex justify-end">
        {!checked ? (
          <button type="button" className="btn-primary" onClick={() => setChecked(true)}>
            Überprüfen
          </button>
        ) : (
          <button type="button" className="btn-primary" onClick={() => onDone(score, n)}>
            Weiter <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}
