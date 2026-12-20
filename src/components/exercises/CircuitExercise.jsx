import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'

// Positionen der fünf Wirtschaftssektoren im SVG
const NODES = {
  staat: { x: 180, y: 40, label: 'Staat', fill: '#FFE6A7' },
  haushalte: { x: 70, y: 150, label: 'Haushalte', fill: '#CDE5FA' },
  unternehmen: { x: 290, y: 150, label: 'Unternehmen', sub: '(z. B. die Physiopraxis)', fill: '#E9DDF8' },
  banken: { x: 180, y: 262, label: 'Banken', fill: '#D5EDDA' },
  ausland: { x: 440, y: 150, label: 'Ausland', fill: '#F6C9DE' },
}
const W = 124
const H = 50

// Linie zwischen zwei Kästen (vom Rand, nicht von der Mitte)
function edge(a, b, offset = 0) {
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy)
  const ux = dx / len
  const uy = dy / len
  // Abstand bis zum Rand des Kastens
  const t = Math.min(W / 2 / Math.abs(ux || 1e-6), H / 2 / Math.abs(uy || 1e-6)) + 6
  const nx = -uy * offset
  const ny = ux * offset
  return { x1: a.x + ux * t + nx, y1: a.y + uy * t + ny, x2: b.x - ux * t + nx, y2: b.y - uy * t + ny }
}

export default function CircuitExercise({ level, onDone }) {
  const flows = level.flows
  const [active, setActive] = useState(null)
  const [seen, setSeen] = useState(() => new Set())

  const select = (i) => {
    setActive(i)
    setSeen((s) => new Set(s).add(i))
  }

  const pairs = new Set(flows.map((f) => [f.from, f.to].sort().join('|')))
  const cur = active != null ? flows[active] : null
  const curPair = cur ? [cur.from, cur.to].sort().join('|') : null
  const allSeen = seen.size === flows.length

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_1fr]">
      <div className="paper p-2 sm:p-4">
        <svg viewBox="0 0 510 300" className="h-auto w-full" role="img" aria-label="Vollständiger Wirtschaftskreislauf mit fünf Sektoren">
          <defs>
            <marker id="arrow-geld" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#b07d12" />
            </marker>
            <marker id="arrow-gut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#8C4AB5" />
            </marker>
          </defs>

          {[...pairs].map((p) => {
            const [a, b] = p.split('|')
            const e = edge(NODES[a], NODES[b])
            const hot = p === curPair
            return <line key={p} {...e} stroke="#45235F" strokeOpacity={hot ? 0.18 : 0.1} strokeWidth={hot ? 10 : 6} strokeLinecap="round" />
          })}

          {cur && (
            <line
              {...edge(NODES[cur.from], NODES[cur.to])}
              stroke={cur.kind === 'geld' ? '#b07d12' : '#8C4AB5'}
              strokeWidth="4"
              strokeDasharray={cur.kind === 'geld' ? '7 5' : undefined}
              markerEnd={`url(#arrow-${cur.kind})`}
            />
          )}

          {Object.entries(NODES).map(([key, n]) => {
            const hot = cur && (cur.from === key || cur.to === key)
            return (
              <g key={key}>
                <rect x={n.x - W / 2} y={n.y - H / 2} width={W} height={H} rx="12" fill={n.fill} stroke="#45235F" strokeWidth={hot ? 2.5 : 1} />
                <text x={n.x} y={n.sub ? n.y - 2 : n.y + 6} textAnchor="middle" fontSize="17" fontWeight="700" fontFamily="Poppins, sans-serif" fill="#45235F">
                  {n.label}
                </text>
                {n.sub && (
                  <text x={n.x} y={n.y + 15} textAnchor="middle" fontSize="10.5" fontFamily="Nunito, sans-serif" fill="#45235F">
                    {n.sub}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
        <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs font-semibold">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-6 border-t-[3px] border-dashed border-gold" /> Geldstrom
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-6 border-t-[3px] border-brand" /> Güterstrom
          </span>
        </div>
      </div>

      <div>
        <div className="min-h-32 rounded-2xl bg-p-blau/50 p-4" aria-live="polite">
          {cur ? (
            <div key={active} className="animate-fade-up">
              <p className="text-xs font-bold tracking-wide text-brand uppercase">
                {cur.kind === 'geld' ? 'Geldstrom' : 'Güterstrom'} · {NODES[cur.from].label} → {NODES[cur.to].label}
              </p>
              <p className="mt-1 font-head text-lg font-bold">{cur.label}</p>
              <p className="mt-1">{cur.text}</p>
            </div>
          ) : (
            <p className="font-semibold">Tippe unten auf einen Strom, um ihn im Kreislauf zu sehen.</p>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {flows.map((f, i) => (
            <button
              key={i}
              type="button"
              onClick={() => select(i)}
              className={`rounded-xl px-3 py-1.5 text-left text-sm font-semibold ring-1 transition ${
                active === i ? 'bg-brand text-white ring-brand' : seen.has(i) ? 'bg-p-gruen/70 ring-[#3a9a58]/40' : 'bg-white ring-brand/20 hover:bg-p-lila'
              }`}
            >
              <span className="flex items-center gap-1">
                {seen.has(i) && active !== i && <Check className="h-3.5 w-3.5" />}
                {f.label}
              </span>
              <span className="block text-[11px] font-normal opacity-75">
                {NODES[f.from].label} → {NODES[f.to].label}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-brand">
            {seen.size} / {flows.length} erkundet
          </p>
          <button type="button" className="btn-primary" disabled={!allSeen} onClick={() => onDone(flows.length, flows.length)}>
            Weiter <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
