import { useMemo, useState } from 'react'
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react'
import { shuffle } from '../../lib/theme.js'

// Aussagen Kategorien zuordnen – mit sofortiger Rückmeldung pro Karte.
export default function AssignExercise({ exercise, onDone }) {
  const items = useMemo(() => shuffle(exercise.items), [exercise])
  const [answers, setAnswers] = useState({})

  const answeredCount = Object.keys(answers).length
  const correctCount = items.filter((it) => answers[it.text] === it.answer).length
  const done = answeredCount === items.length

  const choose = (item, cat) => {
    if (answers[item.text]) return
    setAnswers((a) => ({ ...a, [item.text]: cat }))
  }

  return (
    <div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item) => {
          const cats = item.categories || exercise.categories
          const chosen = answers[item.text]
          const right = chosen === item.answer
          return (
            <div
              key={item.text}
              className={`paper transition ${chosen ? (right ? 'ring-2 ring-[#3a9a58]' : 'ring-2 ring-[#c4416f]') : ''}`}
            >
              <p className="font-semibold">{item.text}</p>

              {!chosen && cats.length > 5 ? (
                <select
                  className="mt-3 w-full rounded-xl border-0 bg-p-lila/60 px-3 py-3 font-semibold ring-1 ring-brand/20 focus:ring-2 focus:ring-brand"
                  defaultValue=""
                  onChange={(e) => e.target.value && choose(item, e.target.value)}
                  aria-label={`Begriff wählen für: ${item.text}`}
                >
                  <option value="" disabled>
                    Begriff wählen …
                  </option>
                  {cats.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              ) : !chosen ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {cats.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => choose(item, c)}
                      className="rounded-xl bg-p-lila/60 px-3 py-2 text-sm font-semibold ring-1 ring-brand/15 transition hover:bg-brand hover:text-white"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="mt-3 animate-pop text-sm" role="status">
                  <p className="flex items-center gap-1.5 font-bold">
                    {right ? <CheckCircle2 className="h-4 w-4 text-[#2f7a45]" /> : <XCircle className="h-4 w-4 text-[#c4416f]" />}
                    {right ? item.answer : `${chosen} → richtig: ${item.answer}`}
                  </p>
                  {item.why && <p className="mt-1 text-brand-dark/80">{item.why}</p>}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold text-brand">
          {answeredCount} / {items.length} zugeordnet {done && `· ${correctCount} richtig`}
        </p>
        <button type="button" className="btn-primary" disabled={!done} onClick={() => onDone(correctCount, items.length)}>
          Weiter <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
