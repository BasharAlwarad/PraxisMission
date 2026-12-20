import { ChevronRight, Trophy } from 'lucide-react'
import { LEVELS } from '../data/levels.js'
import { LevelIcon, PageTitle, Stars } from '../components/ui.jsx'
import { useProgress } from '../lib/progress.jsx'
import { href } from '../lib/router.js'

const STAGES = [
  { title: 'Die leere Praxis', range: [1, 3] },
  { title: 'Die Einrichtung', range: [4, 6] },
  { title: 'Die Eröffnung', range: [7, 8] },
]

export default function LevelsPage() {
  const p = useProgress()
  return (
    <div>
      <PageTitle eyebrow="Levelübersicht" title="Acht Level bis zur Praxiseröffnung">
        Jedes Level schaltet das nächste frei. Mit jedem Level wächst eure Praxis.
      </PageTitle>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {STAGES.map((stage) => (
          <section key={stage.title}>
            <h2 className="mb-3 font-hand text-2xl text-brand">
              Level {stage.range[0]}–{stage.range[1]}: {stage.title}
            </h2>
            <ul className="flex flex-col gap-3">
              {LEVELS.filter((l) => l.id >= stage.range[0] && l.id <= stage.range[1]).map((l) => {
                const locked = !p.isUnlocked(l.id)
                const done = p.levels[l.id]
                const inner = (
                  <>
                    <LevelIcon level={l} locked={locked} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-bold tracking-wider text-brand uppercase">Level {l.id}</span>
                      <span className="block font-head font-bold">{l.title}</span>
                      <span className="block truncate text-sm text-brand-dark/70">{l.topic}</span>
                    </span>
                    {done?.completed ? <Stars value={done.stars} /> : !locked && <ChevronRight className="h-5 w-5 text-brand" />}
                  </>
                )
                return (
                  <li key={l.id}>
                    {locked ? (
                      <div className="card flex items-center gap-3 p-4 opacity-60" aria-disabled="true" title={`Schließe zuerst Level ${l.id - 1} ab`}>
                        {inner}
                      </div>
                    ) : (
                      <a href={href(`/level/${l.id}`)} className="card flex items-center gap-3 p-4 transition hover:-translate-y-0.5 hover:shadow-md">
                        {inner}
                      </a>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>

      <a href={href('/quiz')} className="mt-6 flex items-center gap-4 rounded-3xl bg-p-gelb p-5 ring-1 ring-gold/40 transition hover:-translate-y-0.5 hover:shadow-md">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-gold">
          <Trophy className="h-6 w-6" />
        </span>
        <span className="flex-1">
          <span className="block font-head text-lg font-bold">Abschlussquiz</span>
          <span className="text-sm text-brand-dark/80">Separater Bereich · 30 Fragen aus allen acht Leveln · ab 80 % bestanden</span>
        </span>
        <ChevronRight className="h-5 w-5" />
      </a>
    </div>
  )
}
