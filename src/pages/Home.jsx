import { Award, BookOpen, ClipboardCheck, Layers, PlayCircle } from 'lucide-react'
import { Avatar } from '../components/Brand.jsx'
import PracticeBuilding from '../components/PracticeBuilding.jsx'
import { ProgressBar } from '../components/ui.jsx'
import { useProgress } from '../lib/progress.jsx'
import { href } from '../lib/router.js'

export default function Home() {
  const p = useProgress()
  const allDone = p.completedCount === p.totalLevels
  const missionHref = allDone ? (p.quiz.passed ? '/zertifikat' : '/quiz') : `/level/${p.nextLevel.id}`
  const missionLabel = allDone ? (p.quiz.passed ? 'Zertifikat ansehen' : 'Zum Abschlussquiz') : p.completedCount === 0 ? 'Mission starten' : `Weiter mit Level ${p.nextLevel.id}`

  const tiles = [
    { to: '/glossar', label: 'Fachbegriffe', sub: 'Glossar mit Erklärungen', icon: BookOpen, cls: 'bg-p-blau' },
    { to: '/level', label: 'Alle Level', sub: `${p.completedCount} von ${p.totalLevels} geschafft`, icon: Layers, cls: 'bg-p-lila' },
    { to: '/zertifikat', label: 'Zertifikat', sub: p.certificateReady ? 'Bereit zum Drucken!' : 'Nach allen Leveln + Quiz', icon: Award, cls: 'bg-p-gruen' },
    { to: '/quiz', label: 'Abschlussquiz', sub: p.quiz.best != null ? `Bestes Ergebnis: ${p.quiz.best} %` : '30 Fragen aus allen Leveln', icon: ClipboardCheck, cls: 'bg-p-gelb ring-1 ring-gold/40' },
  ]

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-start">
      <section className="card overflow-hidden">
        <div className="bg-linear-to-br from-p-lila via-white to-p-rosa/40 p-4 sm:p-6">
          <PracticeBuilding completed={p.completedCount} opened={p.certificateReady} className="mx-auto h-auto w-full max-w-md" />
        </div>
        <div className="p-5 sm:p-7">
          <div className="flex items-center gap-2">
            <Avatar who="Begüm" className="h-12 w-12" />
            <Avatar who="Irem" className="-ml-4 h-12 w-12" />
            <p className="font-hand text-2xl text-brand">Begüm &amp; Irem</p>
          </div>
          <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
            {p.name ? `Hallo ${p.name.split(' ')[0]}!` : 'Herzlich willkommen bei PraxisMission!'}
          </h1>
          <p className="mt-2 text-brand-dark/80">
            Begleite Begüm und Irem bei der Gründung ihrer eigenen Physiotherapiepraxis in Hannover. Lerne wichtige wirtschaftliche
            Fachbegriffe, meistere spannende Herausforderungen und eröffne deine eigene Praxis!
          </p>
        </div>
      </section>

      <div className="flex flex-col gap-4">
        <section className="card p-5 sm:p-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-lg font-bold">Deine Mission</h2>
            <span className="text-sm font-semibold text-brand">
              Level {p.completedCount} / {p.totalLevels}
            </span>
          </div>
          <ProgressBar value={p.completedCount} max={p.totalLevels} className="mt-3" />
          <a href={href(missionHref)} className="btn-primary mt-4 w-full text-lg">
            <PlayCircle className="h-5 w-5" /> {missionLabel}
          </a>
        </section>

        <section className="grid grid-cols-2 gap-3 sm:gap-4">
          {tiles.map(({ to, label, sub, icon: Icon, cls }) => (
            <a key={to} href={href(to)} className={`group rounded-3xl p-4 transition hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${cls}`}>
              <Icon className="h-6 w-6 text-brand-dark transition group-hover:scale-110" />
              <p className="mt-3 font-head font-bold">{label}</p>
              <p className="text-xs text-brand-dark/70 sm:text-sm">{sub}</p>
            </a>
          ))}
        </section>
      </div>
    </div>
  )
}
