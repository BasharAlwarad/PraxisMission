import { useState } from 'react'
import { Award, GraduationCap, RotateCcw } from 'lucide-react'
import { LEVELS } from '../data/levels.js'
import PracticeBuilding from '../components/PracticeBuilding.jsx'
import { LevelIcon, PageTitle, ProgressBar, Stars } from '../components/ui.jsx'
import { useProgress } from '../lib/progress.jsx'
import { href } from '../lib/router.js'

export default function Achievements() {
  const p = useProgress()
  const [confirmReset, setConfirmReset] = useState(false)
  const lv = (id) => p.levels[id]

  const badges = [
    { name: 'Erster Patient', desc: 'Level 1 abgeschlossen', got: !!lv(1)?.completed, emoji: '🩺' },
    { name: 'Bedürfnis-Profi', desc: 'Level 1–3 abgeschlossen', got: [1, 2, 3].every((i) => lv(i)?.completed), emoji: '🧠' },
    { name: 'Güter-Checker', desc: 'Level 4 mit 3 Sternen', got: lv(4)?.stars === 3, emoji: '📦' },
    { name: 'Sparfuchs', desc: 'Budget-Level mit 3 Sternen', got: lv(5)?.stars === 3, emoji: '🦊' },
    { name: 'Kreislauf-Kenner', desc: 'Level 6 abgeschlossen', got: !!lv(6)?.completed, emoji: '🔄' },
    { name: 'Gesundheits-Expertin', desc: 'Alle 9 Eigenschaften (Level 7)', got: !!lv(7)?.completed, emoji: '💜' },
    { name: 'Alle Sterne', desc: `${LEVELS.length * 3} Sterne gesammelt`, got: p.totalStars === LEVELS.length * 3, emoji: '⭐' },
    { name: 'Praxis eröffnet', desc: 'Abschlussquiz bestanden', got: p.quiz.passed, emoji: '🎉' },
  ]

  return (
    <div>
      <PageTitle eyebrow="Fortschritt" title="Deine Erfolge" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
        <section className="card p-4 sm:p-6">
          <PracticeBuilding completed={p.completedCount} opened={p.certificateReady} className="h-auto w-full" />
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <Stat label="Level" value={`${p.completedCount}/${p.totalLevels}`} />
            <Stat label="Sterne" value={`${p.totalStars}/${LEVELS.length * 3}`} />
            <Stat label="Quiz" value={p.quiz.best != null ? `${p.quiz.best} %` : '–'} />
          </div>
          <ProgressBar value={p.completedCount} max={p.totalLevels} className="mt-4" />
          <a href={href('/zertifikat')} className={`mt-4 w-full ${p.certificateReady ? 'btn-gold' : 'btn-soft'}`}>
            <Award className="h-4 w-4" /> {p.certificateReady ? 'Zertifikat ansehen & drucken' : 'Zertifikat – Voraussetzungen ansehen'}
          </a>
        </section>

        <section className="card p-4 sm:p-6">
          <h2 className="mb-3 text-lg font-bold">Level</h2>
          <ul className="flex flex-col gap-2">
            {LEVELS.map((l) => {
              const d = lv(l.id)
              const locked = !p.isUnlocked(l.id)
              return (
                <li key={l.id}>
                  <a href={href(`/level/${l.id}`)} className={`flex items-center gap-3 rounded-2xl p-2 hover:bg-p-lila/40 ${locked ? 'pointer-events-none opacity-50' : ''}`}>
                    <LevelIcon level={l} locked={locked} className="h-10 w-10" />
                    <span className="flex-1 text-sm font-semibold">
                      {l.id}. {l.title}
                    </span>
                    <Stars value={d?.stars || 0} />
                  </a>
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <section className="mt-6">
        <h2 className="mb-3 text-lg font-bold">Abzeichen</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {badges.map((b) => (
            <li key={b.name} className={`paper text-center transition ${b.got ? '' : 'opacity-45 grayscale'}`}>
              <span className="text-3xl" aria-hidden="true">
                {b.emoji}
              </span>
              <p className="mt-1 font-head text-sm font-bold">{b.name}</p>
              <p className="text-xs text-brand-dark/70">{b.desc}</p>
              <p className="sr-only">{b.got ? 'erreicht' : 'noch nicht erreicht'}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="card p-5">
          <div className="flex items-start gap-3">
            <GraduationCap className="mt-0.5 h-6 w-6 shrink-0 text-brand" />
            <div className="flex-1">
              <h2 className="font-bold">Präsentationsmodus</h2>
              <p className="text-sm text-brand-dark/80">Schaltet alle Level frei – praktisch, um die App im Unterricht vorzustellen. Der Fortschritt bleibt erhalten.</p>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input type="checkbox" className="peer sr-only" checked={p.teacherMode} onChange={(e) => p.setTeacherMode(e.target.checked)} />
              <span className="h-7 w-12 rounded-full bg-p-lila transition peer-checked:bg-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand" />
              <span className="absolute left-1 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
              <span className="sr-only">Alle Level freischalten</span>
            </label>
          </div>
        </div>
        <div className="card p-5">
          <h2 className="font-bold">Fortschritt zurücksetzen</h2>
          <p className="text-sm text-brand-dark/80">Der Fortschritt wird nur in diesem Browser auf diesem Gerät gespeichert.</p>
          {!confirmReset ? (
            <button type="button" className="btn-soft mt-3" onClick={() => setConfirmReset(true)}>
              <RotateCcw className="h-4 w-4" /> Zurücksetzen
            </button>
          ) : (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-[#c4416f]">Wirklich alles löschen?</span>
              <button
                type="button"
                className="btn bg-[#c4416f] py-2 text-white"
                onClick={() => {
                  p.reset()
                  setConfirmReset(false)
                }}
              >
                Ja, löschen
              </button>
              <button type="button" className="btn-soft py-2" onClick={() => setConfirmReset(false)}>
                Abbrechen
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl bg-p-lila/50 p-3">
      <p className="font-head text-xl font-bold">{value}</p>
      <p className="text-xs font-semibold text-brand">{label}</p>
    </div>
  )
}
