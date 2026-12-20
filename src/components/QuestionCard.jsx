import { CheckCircle2, XCircle } from 'lucide-react'

// Eine Frage mit Antwortmöglichkeiten und sofortiger Rückmeldung.
export default function QuestionCard({ typeLabel, caseText, question, options, correct, picked, onPick, why, whyLabel = 'Erklärung', compact = false }) {
  const answered = picked != null
  const right = answered && picked === correct
  return (
    <div className="animate-fade-up">
      {typeLabel && <span className="chip mb-3 bg-p-lila text-brand">{typeLabel}</span>}
      {caseText && (
        <div className="mb-3 rounded-2xl border-l-4 border-brand bg-p-blau/50 p-4">
          <p className="text-xs font-bold tracking-wide text-brand uppercase">Fallbeispiel</p>
          <p className="mt-1">{caseText}</p>
        </div>
      )}
      <p className="font-head text-lg font-semibold">{question}</p>

      <div className={`mt-4 grid grid-cols-1 gap-2 ${compact ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {options.map((opt, i) => {
          const isCorrect = i === correct
          const isPicked = i === picked
          let style = 'bg-white ring-brand/15 hover:ring-brand hover:bg-p-lila/40'
          if (answered) {
            if (isCorrect) style = 'bg-p-gruen ring-[#3a9a58]'
            else if (isPicked) style = 'bg-p-rosa ring-[#c4416f]'
            else style = 'bg-white ring-brand/10 opacity-60'
          }
          return (
            <button
              key={opt}
              type="button"
              disabled={answered}
              onClick={() => onPick(i)}
              className={`flex min-h-12 items-center gap-2 rounded-2xl px-4 py-3 text-left font-semibold ring-2 transition disabled:cursor-default ${style}`}
            >
              {answered && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2f7a45]" />}
              {answered && isPicked && !isCorrect && <XCircle className="h-5 w-5 shrink-0 text-[#c4416f]" />}
              <span>{opt}</span>
            </button>
          )
        })}
      </div>

      {answered && (
        <div className={`mt-4 rounded-2xl p-4 animate-pop ${right ? 'bg-p-gruen/70' : 'bg-p-gelb/70'}`} role="status">
          <p className="font-head font-bold">{right ? 'Richtig! 🎉' : 'Nicht ganz – kein Problem!'}</p>
          {why && (
            <p className="mt-1">
              <span className="font-semibold">{whyLabel}: </span>
              {why}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
