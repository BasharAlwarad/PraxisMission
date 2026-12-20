import { useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Lightbulb, Lock, Pencil, RotateCcw, Trophy } from 'lucide-react'
import { LEVELS, levelById } from '../data/levels.js'
import { StoryBubble } from '../components/Brand.jsx'
import { Confetti, LevelIcon, SpeakButton, Stars } from '../components/ui.jsx'
import AssignExercise from '../components/exercises/AssignExercise.jsx'
import BudgetExercise from '../components/exercises/BudgetExercise.jsx'
import CircuitExercise from '../components/exercises/CircuitExercise.jsx'
import McExercise from '../components/exercises/McExercise.jsx'
import OrderExercise from '../components/exercises/OrderExercise.jsx'
import { starsFor, useProgress } from '../lib/progress.jsx'
import { href, navigate } from '../lib/router.js'
import { useSpeech } from '../lib/speech.js'
import { COLORS } from '../lib/theme.js'

const EXERCISES = { assign: AssignExercise, order: OrderExercise, budget: BudgetExercise, circuit: CircuitExercise, mc: McExercise }
const PYRAMID_COLORS = ['bg-p-gelb', 'bg-p-gruen', 'bg-p-blau', 'bg-p-rosa', 'bg-p-lila']

export default function LevelPage({ id }) {
  const level = levelById(id)
  const p = useProgress()
  const [tab, setTab] = useState('lernen')

  if (!level) {
    return (
      <div className="card p-8 text-center">
        <p className="font-head text-xl font-bold">Dieses Level gibt es nicht.</p>
        <a href={href('/level')} className="btn-primary mt-4">Zur Levelübersicht</a>
      </div>
    )
  }

  if (!p.isUnlocked(level.id)) {
    return (
      <div className="card mx-auto max-w-lg p-8 text-center">
        <Lock className="mx-auto h-10 w-10 text-brand" />
        <p className="mt-3 font-head text-xl font-bold">Level {level.id} ist noch gesperrt</p>
        <p className="mt-2 text-brand-dark/80">Schließe zuerst Level {level.id - 1} ab, um weiterzumachen.</p>
        <a href={href(`/level/${level.id - 1}`)} className="btn-primary mt-5">Zu Level {level.id - 1}</a>
      </div>
    )
  }

  const c = COLORS[level.color]
  const done = p.levels[level.id]
  const tabs = [
    { key: 'lernen', label: 'Lernen', icon: BookOpen },
    { key: 'beispiele', label: 'Beispiele', icon: Lightbulb },
    { key: 'uebung', label: 'Übung', icon: Pencil },
  ]

  return (
    <div>
      <a href={href('/level')} className="no-print mb-4 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
        <ArrowLeft className="h-4 w-4" /> Alle Level
      </a>

      <header className={`flex items-center gap-4 rounded-3xl p-4 sm:p-6 ${c.soft}`}>
        <LevelIcon level={level} className="h-14 w-14 sm:h-16 sm:w-16" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold tracking-widest text-brand uppercase">Level {level.id} von {LEVELS.length}</p>
          <h1 className="text-xl font-bold sm:text-3xl">{level.title}</h1>
          <p className="text-brand-dark/80">{level.topic}</p>
        </div>
        {done?.completed && (
          <div className="hidden text-right sm:block">
            <Stars value={done.stars} className="h-5 w-5" />
            <p className="text-xs font-semibold text-brand">abgeschlossen</p>
          </div>
        )}
      </header>

      <div className="sticky top-(--header-h) z-20 -mx-4 mt-4 bg-creme/90 px-4 py-2 backdrop-blur sm:mx-0 sm:px-0" role="tablist">
        <div className="grid grid-cols-3 gap-2 rounded-2xl bg-white p-1.5 ring-1 ring-brand/10">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              role="tab"
              aria-selected={tab === key}
              type="button"
              onClick={() => setTab(key)}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 font-head text-sm font-semibold transition ${
                tab === key ? 'bg-brand text-white shadow' : 'text-brand-dark hover:bg-p-lila'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        {tab === 'lernen' && <LearnTab level={level} onNext={() => setTab('beispiele')} />}
        {tab === 'beispiele' && <ExamplesTab level={level} onNext={() => setTab('uebung')} />}
        {tab === 'uebung' && <ExerciseRunner key={level.id} level={level} />}
      </div>
    </div>
  )
}

function LearnTab({ level, onNext }) {
  const speech = useSpeech()
  const [cards, setCards] = useState(false)
  const [flipped, setFlipped] = useState(() => new Set())
  const flip = (t) =>
    setFlipped((s) => {
      const n = new Set(s)
      if (n.has(t)) n.delete(t)
      else n.add(t)
      return n
    })

  return (
    <div className="flex flex-col gap-5">
      <StoryBubble speaker={level.story.speaker} text={level.story.text} />
      <div className="flex items-start gap-3">
        <p className="flex-1 text-lg">{level.intro}</p>
        <SpeakButton speech={speech} text={`${level.story.text} ${level.intro}`} id="intro" label="Einleitung vorlesen" />
      </div>

      {level.pyramid && (
        <div className="paper mx-auto flex w-full max-w-xl flex-col-reverse items-center gap-1.5 py-6">
          {level.pyramid.map((s, i) => (
            <div key={s.level} className={`rounded-xl px-3 py-2 text-center ${PYRAMID_COLORS[i]}`} style={{ width: `${100 - i * 15}%` }}>
              <p className="font-head text-sm font-bold sm:text-base">
                {s.level}. {s.name}
              </p>
              <p className="text-xs sm:text-sm">{s.short}</p>
            </div>
          ))}
        </div>
      )}

      {level.terms.length > 0 ? (
        <section>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold">Fachbegriffe &amp; Erklärungen</h2>
            <button type="button" onClick={() => setCards(!cards)} className="btn-soft py-2 text-sm" aria-pressed={cards}>
              {cards ? 'Alle Erklärungen zeigen' : 'Lernkarten-Modus'}
            </button>
          </div>
          {cards && <p className="mb-3 text-sm text-brand">Tippe auf eine Karte, um sie umzudrehen.</p>}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {level.terms.map((t) => {
              const hidden = cards && !flipped.has(t.term)
              const Tag = cards ? 'button' : 'div'
              return (
                <Tag
                  key={t.term}
                  type={cards ? 'button' : undefined}
                  onClick={cards ? () => flip(t.term) : undefined}
                  className={`paper text-left transition ${cards ? 'min-h-32 hover:-translate-y-0.5' : ''} ${hidden ? 'grid place-items-center bg-p-lila/40' : ''}`}
                >
                  {hidden ? (
                    <span className="font-head text-lg font-bold">{t.term}</span>
                  ) : (
                    <span className="block animate-fade-up">
                      <span className="flex items-start justify-between gap-2">
                        <span className="font-head text-lg font-bold text-brand">{t.term}</span>
                        {!cards && <SpeakButton speech={speech} text={`${t.term}. ${t.def} Beispiel: ${t.example}`} id={t.term} label={`${t.term} vorlesen`} />}
                      </span>
                      <span className="mt-1 block">{t.def}</span>
                      <span className="mt-2 block rounded-xl bg-p-gelb/50 px-3 py-2 text-sm">
                        <b>Beispiel:</b> {t.example}
                      </span>
                    </span>
                  )}
                </Tag>
              )
            })}
          </div>
        </section>
      ) : (
        <Recap />
      )}

      <div className="flex justify-end">
        <button type="button" className="btn-primary" onClick={onNext}>
          Weiter zu den Beispielen <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

// Level 8: Wiederholung aller Level vor der Anwendung
function Recap() {
  return (
    <section>
      <h2 className="mb-3 text-xl font-bold">Wiederholung vor der Eröffnung</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LEVELS.filter((l) => l.terms.length).map((l) => (
          <a key={l.id} href={href(`/level/${l.id}`)} className="paper transition hover:-translate-y-0.5">
            <p className="text-xs font-bold tracking-wider text-brand uppercase">Level {l.id} · {l.topic}</p>
            <p className="mt-1 text-sm">{l.terms.slice(0, 4).map((t) => t.term).join(' · ')}{l.terms.length > 4 ? ' …' : ''}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

function ExamplesTab({ level, onNext }) {
  const hasContent = level.merksatz || level.note || level.examples.length || level.pyramid
  return (
    <div className="flex flex-col gap-4">
      {level.merksatz && (
        <div className="rounded-3xl bg-p-gelb/70 p-5">
          <p className="font-hand text-2xl text-brand">Merksatz</p>
          <p className="mt-1 font-head text-lg font-semibold">{level.merksatz}</p>
        </div>
      )}
      {level.note && (
        <div className="rounded-3xl border-l-4 border-brand bg-p-blau/50 p-5">
          <p className="font-head font-bold">Wichtig</p>
          <p className="mt-1">{level.note}</p>
        </div>
      )}
      {level.examples.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {level.examples.map((e) => (
            <div key={e.title} className="paper">
              <p className="font-head font-bold text-brand">{e.title}</p>
              <p className="mt-1">{e.text}</p>
            </div>
          ))}
        </div>
      )}
      {level.pyramid && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {level.pyramid.map((s) => (
            <div key={s.level} className="paper">
              <p className="font-head font-bold text-brand">
                Stufe {s.level}: {s.name}
              </p>
              <p className="mt-1">{s.example}</p>
            </div>
          ))}
        </div>
      )}
      {!hasContent && (
        <div className="paper">
          <p className="font-head font-bold">Bereit für die Eröffnung?</p>
          <p className="mt-1">In der Übung erlebst du den Eröffnungstag von Begüm und Irem und wendest alle Fachbegriffe an.</p>
        </div>
      )}
      <div className="flex justify-end">
        <button type="button" className="btn-primary" onClick={onNext}>
          Weiter zur Übung <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

function ExerciseRunner({ level }) {
  const p = useProgress()
  const [attempt, setAttempt] = useState(0)
  const [step, setStep] = useState(0)
  const [total, setTotal] = useState({ score: 0, max: 0 })
  const [finished, setFinished] = useState(false)

  const ex = level.exercises[step]
  const Comp = EXERCISES[ex?.type]

  const handleDone = (score, max) => {
    const t = { score: total.score + score, max: total.max + max }
    setTotal(t)
    if (step < level.exercises.length - 1) {
      setStep(step + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setFinished(true)
      p.completeLevel(level.id, t.score, t.max)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const restart = () => {
    setAttempt(attempt + 1)
    setStep(0)
    setTotal({ score: 0, max: 0 })
    setFinished(false)
  }

  if (finished) {
    const stars = starsFor(total.score, total.max)
    const isLast = level.id === LEVELS.length
    return (
      <div className="card mx-auto max-w-xl p-6 text-center sm:p-8">
        {stars === 3 && <Confetti />}
        <Trophy className="mx-auto h-12 w-12 text-gold animate-pop" />
        <h2 className="mt-3 text-2xl font-bold">Level {level.id} geschafft!</h2>
        <div className="mt-3 flex justify-center">
          <Stars value={stars} className="h-8 w-8" />
        </div>
        <p className="mt-3 text-lg">
          {total.score} von {total.max} Punkten
        </p>
        <p className="mt-1 text-brand-dark/80">
          {stars === 3 ? 'Hervorragend – die Praxis wächst weiter!' : 'Gut gemacht! Wiederhole die Übung, um alle Sterne zu holen.'}
        </p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <button type="button" className="btn-soft" onClick={restart}>
            <RotateCcw className="h-4 w-4" /> Übung wiederholen
          </button>
          {isLast ? (
            <button type="button" className="btn-gold" onClick={() => navigate('/quiz')}>
              <Trophy className="h-4 w-4" /> Zum Abschlussquiz
            </button>
          ) : (
            <button type="button" className="btn-primary" onClick={() => navigate(`/level/${level.id + 1}`)}>
              Weiter zu Level {level.id + 1} <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <section className="card p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-bold">{ex.title}</h2>
        {level.exercises.length > 1 && (
          <span className="chip bg-p-lila text-brand">
            Teil {step + 1} / {level.exercises.length}
          </span>
        )}
      </div>
      {ex.prompt && <p className="mb-4 text-brand-dark/80">{ex.prompt}</p>}
      <Comp key={`${attempt}-${step}`} exercise={ex} level={level} onDone={handleDone} />
    </section>
  )
}
