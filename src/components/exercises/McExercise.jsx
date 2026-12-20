import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import QuestionCard from '../QuestionCard.jsx'
import { ProgressBar } from '../ui.jsx'
import { shuffleOptions } from '../../lib/theme.js'

export default function McExercise({ exercise, onDone }) {
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const [correctCount, setCorrectCount] = useState(0)
  // Eigene Optionen werden gemischt; die feste Liste der 9 Eigenschaften (Level 7) bleibt in Lernreihenfolge
  const [questions] = useState(() => exercise.questions.map(shuffleOptions))

  const q = questions[idx]
  const options = q.options || exercise.optionsAll
  const correct = typeof q.answer === 'number' ? q.answer : options.indexOf(q.answer)
  const last = idx === questions.length - 1

  const pick = (i) => {
    setPicked(i)
    if (i === correct) setCorrectCount((c) => c + 1)
  }

  const next = () => {
    if (last) return onDone(correctCount, questions.length)
    setIdx(idx + 1)
    setPicked(null)
  }

  return (
    <div>
      <div className="mb-4 flex items-center gap-3 text-sm font-semibold text-brand">
        <span className="shrink-0">
          Frage {idx + 1} / {questions.length}
        </span>
        <ProgressBar value={idx + (picked != null ? 1 : 0)} max={questions.length} />
      </div>
      <QuestionCard
        key={idx}
        caseText={exercise.optionsAll ? q.q : undefined}
        question={exercise.optionsAll ? 'Welche besondere Eigenschaft wird hier deutlich?' : q.q}
        options={options}
        correct={correct}
        picked={picked}
        onPick={pick}
        why={q.why}
        whyLabel={exercise.optionsAll ? 'Musterbegründung' : 'Erklärung'}
        compact={options.length > 4}
      />
      {picked != null && (
        <div className="mt-4 flex justify-end">
          <button type="button" className="btn-primary" onClick={next} autoFocus>
            {last ? 'Übung abschließen' : 'Nächste Frage'} <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}
