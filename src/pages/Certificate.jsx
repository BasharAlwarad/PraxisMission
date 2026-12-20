import { Award, CheckCircle2, Circle, Printer, Trophy } from 'lucide-react'
import { LogoMark } from '../components/Brand.jsx'
import { PageTitle } from '../components/ui.jsx'
import { useProgress } from '../lib/progress.jsx'
import { href } from '../lib/router.js'

export default function Certificate() {
  const p = useProgress()
  const ready = p.certificateReady
  const date = new Date(p.quiz.passedAt || Date.now()).toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric' })
  const name = p.name.trim()

  const requirements = [
    { done: p.completedCount === p.totalLevels, text: `Alle 8 Lernlevel abgeschlossen (${p.completedCount}/${p.totalLevels})`, to: '/level' },
    { done: p.quiz.passed, text: `Abschlussquiz bestanden${p.quiz.best != null ? ` (bestes Ergebnis: ${p.quiz.best} %)` : ''}`, to: '/quiz' },
  ]

  return (
    <div>
      <div className="no-print">
        <PageTitle eyebrow="Abschluss" title="Dein Zertifikat">
          {ready ? 'Glückwunsch! Trage deinen Namen ein und drucke dein Zertifikat aus.' : 'Das Zertifikat wird freigeschaltet, sobald du alle Voraussetzungen erfüllt hast.'}
        </PageTitle>

        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="card p-5">
            <h2 className="font-bold">Voraussetzungen</h2>
            <ul className="mt-2 flex flex-col gap-2">
              {requirements.map((r) => (
                <li key={r.text}>
                  <a href={href(r.to)} className="flex items-center gap-2 font-semibold hover:underline">
                    {r.done ? <CheckCircle2 className="h-5 w-5 text-[#2f7a45]" /> : <Circle className="h-5 w-5 text-brand/40" />}
                    {r.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-5">
            <label htmlFor="cert-name" className="font-bold">
              Name für das Zertifikat
            </label>
            <input
              id="cert-name"
              type="text"
              value={p.name}
              onChange={(e) => p.setName(e.target.value)}
              placeholder="Vor- und Nachname"
              maxLength={60}
              autoComplete="name"
              className="mt-2 w-full rounded-2xl border-0 bg-p-lila/40 px-4 py-3 text-base ring-1 ring-brand/20 focus:ring-2 focus:ring-brand focus:outline-none"
            />
            <button type="button" className="btn-primary mt-3 w-full" disabled={!ready || !name} onClick={() => window.print()}>
              <Printer className="h-4 w-4" /> Zertifikat drucken / als PDF speichern
            </button>
          </div>
        </div>
      </div>

      {/* Zertifikat (wird beim Drucken allein ausgegeben) */}
      <div className="relative">
        <article className={`print-area card mx-auto max-w-3xl bg-creme p-3 sm:p-5 ${ready ? '' : 'select-none'}`} aria-label="Zertifikat">
          <div className="rounded-2xl border-2 border-gold/60 p-6 text-center sm:p-10">
            <Award className="mx-auto h-10 w-10 text-gold" />
            <p className="mt-2 text-xs font-bold tracking-[0.3em] text-brand">PRAXISMISSION</p>
            <h2 className="mt-1 text-3xl font-bold tracking-wide sm:text-4xl">ZERTIFIKAT</h2>
            <p className="mt-1 text-brand">Erfolgreiche Teilnahme an der Lernmission</p>
            <p className="mt-6 font-hand text-4xl text-brand-dark sm:text-5xl">{name || 'Vor- und Nachname'}</p>
            <div className="mx-auto mt-2 h-px w-3/4 bg-gold/60" />
            <p className="mt-5">hat die Lernmission</p>
            <p className="mt-1 font-head text-xl font-bold text-brand">„Praxisgründung – wirtschaftlich planen“</p>
            <p className="mt-1">erfolgreich abgeschlossen und grundlegende volkswirtschaftliche Kenntnisse nachgewiesen.</p>
            <ul className="mx-auto mt-5 inline-flex flex-col gap-1 text-left text-sm">
              {['Alle 8 Lernlevel abgeschlossen', 'Abschlussquiz bestanden', 'Wirtschaftliche Fachbegriffe angewendet'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#2f7a45]" /> {t}
                </li>
              ))}
            </ul>
            <Trophy className="mx-auto mt-5 h-8 w-8 text-gold" />
            <div className="mt-4 flex items-end justify-between text-sm">
              <span className="flex items-center gap-1.5">
                <LogoMark className="h-6 w-6" /> PraxisMission
              </span>
              <span>Datum: {ready ? date : '__________'}</span>
            </div>
            <p className="mt-4 text-[10px] text-brand-dark/60">Interaktive Lern-App – kein offizieller Qualifikationsnachweis.</p>
          </div>
        </article>
        {!ready && (
          <div className="no-print absolute inset-0 grid place-items-center">
            <span className="-rotate-12 rounded-2xl bg-white/90 px-6 py-3 font-head text-2xl font-bold text-brand shadow ring-2 ring-brand">VORSCHAU</span>
          </div>
        )}
      </div>
    </div>
  )
}
