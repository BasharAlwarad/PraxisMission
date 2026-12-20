import { useState } from 'react'
import { ArrowRight, Award, CheckCircle2, ClipboardCheck, RotateCcw, XCircle } from 'lucide-react'
import { PASS_PERCENT, QUIZ } from '../data/quiz.js'
import { LEVELS } from '../data/levels.js'
import QuestionCard from '../components/QuestionCard.jsx'
import { Confetti, PageTitle, ProgressBar } from '../components/ui.jsx'
import { useProgress } from '../lib/progress.jsx'
import { href } from '../lib/router.js'
import { shuffleOptions } from '../lib/theme.js'

const TYPE_LABELS = { mc: 'Multiple Choice', tf: 'Richtig oder falsch?', gap: 'Lückentext', match: 'Zuordnung', case: 'Fallbeispiel' }

export default function Quiz() {
  const p = useProgress()
  const [phase, setPhase] = useState('intro') // intro | running | result
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState([])
  // Antwortreihenfolge wird bei jedem Versuch neu gemischt
  const [quiz, setQuiz] = useState(QUIZ)

  const start = () => {
    setQuiz(QUIZ.map(shuffleOptions))
    setAnswers([])
    setIdx(0)
    setPhase('running')
  }

  if (phase === 'intro') {
    const allDone = p.completedCount === p.totalLevels
    return (
      <div className="mx-auto max-w-2xl">
        <PageTitle eyebrow="Separater Bereich" title="Das Abschlussquiz">
          {quiz.length} Fragen aus allen acht Leveln – so wie in den Mini-Tests aus dem Unterricht.
        </PageTitle>
        <div className="card p-6">
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {Object.values(TYPE_LABELS).map((t) => (
              <li key={t} className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="h-5 w-5 text-brand" /> {t}
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-2xl bg-p-gelb/60 p-4">
            Bestanden ab <b>{PASS_PERCENT} %</b> ({Math.ceil((quiz.length * PASS_PERCENT) / 100)} von {quiz.length} Fragen). Nach jeder Antwort siehst du eine Erklärung.
            {p.quiz.best != null && (
              <>
                {' '}
                Dein bestes Ergebnis bisher: <b>{p.quiz.best} %</b>.
              </>
            )}
          </p>
          {!allDone && (
            <p className="mt-3 text-sm text-brand">
              Tipp: Für das Zertifikat brauchst du alle 8 Level <b>und</b> das bestandene Quiz. Du hast bisher {p.completedCount} von {p.totalLevels} Leveln geschafft.
            </p>
          )}
          <button type="button" className="btn-gold mt-5 w-full text-lg" onClick={start}>
            <ClipboardCheck className="h-5 w-5" /> Quiz starten
          </button>
        </div>
      </div>
    )
  }

  if (phase === 'result') {
    const correct = answers.filter((a, i) => a === quiz[i].answer).length
    const percent = Math.round((correct / quiz.length) * 100)
    const passed = percent >= PASS_PERCENT
    const wrong = quiz.map((q, i) => ({ q, picked: answers[i] })).filter((x) => x.picked !== x.q.answer)
    const repeatLevels = [...new Set(wrong.map((w) => w.q.level))].sort()

    return (
      <div className="mx-auto max-w-3xl">
        {passed && <Confetti />}
        <div className={`card p-6 text-center sm:p-8 ${passed ? 'bg-p-gruen/40' : ''}`}>
          <p className="text-xs font-bold tracking-widest text-brand uppercase">Dein Ergebnis</p>
          <p className="mt-2 font-logo text-6xl font-semibold text-brand-dark">{percent} %</p>
          <p className="mt-1 text-lg">
            {correct} von {quiz.length} Fragen richtig
          </p>
          <p className="mt-3 font-head text-xl font-bold">{passed ? 'Bestanden! Die Praxis kann eröffnen! 🎉' : `Noch nicht bestanden – du brauchst ${PASS_PERCENT} %.`}</p>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button type="button" className="btn-soft" onClick={start}>
              <RotateCcw className="h-4 w-4" /> Quiz wiederholen
            </button>
            {p.certificateReady && (
              <a href={href('/zertifikat')} className="btn-gold">
                <Award className="h-4 w-4" /> Zum Zertifikat
              </a>
            )}
            {passed && !p.certificateReady && (
              <a href={href('/level')} className="btn-primary">
                Fehlende Level abschließen <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {repeatLevels.length > 0 && (
          <section className="mt-6">
            <h2 className="mb-3 text-xl font-bold">Das solltest du wiederholen</h2>
            <div className="flex flex-wrap gap-2">
              {repeatLevels.map((id) => {
                const l = LEVELS.find((x) => x.id === id)
                return (
                  <a key={id} href={href(`/level/${id}`)} className="chip bg-p-lila py-2 text-sm text-brand-dark hover:bg-brand hover:text-white">
                    Level {id}: {l.topic}
                  </a>
                )
              })}
            </div>
          </section>
        )}

        <section className="mt-6">
          <h2 className="mb-3 text-xl font-bold">Alle Antworten</h2>
          <ol className="flex flex-col gap-2">
            {quiz.map((q, i) => {
              const ok = answers[i] === q.answer
              return (
                <li key={i} className="paper flex gap-3">
                  {ok ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2f7a45]" /> : <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#c4416f]" />}
                  <div className="text-sm">
                    <p className="font-semibold">
                      {i + 1}. {q.case ? `${q.case} ` : ''}
                      {q.q}
                    </p>
                    {!ok && (
                      <p className="mt-1">
                        Deine Antwort: <s>{q.options[answers[i]]}</s> · Richtig: <b>{q.options[q.answer]}</b>
                      </p>
                    )}
                    <p className="mt-1 text-brand-dark/70">{q.why}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </section>
      </div>
    )
  }

  // running
  const q = quiz[idx]
  const picked = answers[idx] ?? null
  const last = idx === quiz.length - 1

  const pick = (i) => {
    const a = [...answers]
    a[idx] = i
    setAnswers(a)
  }

  const next = () => {
    if (!last) {
      setIdx(idx + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const correct = answers.filter((a, i) => a === quiz[i].answer).length
    const percent = Math.round((correct / quiz.length) * 100)
    const wrongLevels = [...new Set(quiz.filter((qq, i) => answers[i] !== qq.answer).map((qq) => qq.level))]
    p.saveQuiz(percent, wrongLevels)
    setPhase('result')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex items-center gap-3 text-sm font-semibold text-brand">
        <span className="shrink-0">
          Frage {idx + 1} / {quiz.length}
        </span>
        <ProgressBar value={idx + (picked != null ? 1 : 0)} max={quiz.length} />
      </div>
      <div className="card p-5 sm:p-7">
        <QuestionCard
          key={idx}
          typeLabel={TYPE_LABELS[q.type]}
          caseText={q.case}
          question={q.q}
          options={q.options}
          correct={q.answer}
          picked={picked}
          onPick={pick}
          why={q.why}
        />
        {picked != null && (
          <div className="mt-4 flex justify-end">
            <button type="button" className="btn-primary" onClick={next} autoFocus>
              {last ? 'Auswertung anzeigen' : 'Nächste Frage'} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
