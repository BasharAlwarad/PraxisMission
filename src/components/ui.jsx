import { useEffect, useState } from 'react'
import { Lock, Star, Volume2, VolumeX } from 'lucide-react'
import { COLORS, ICONS } from '../lib/theme.js'

export function Stars({ value = 0, max = 3, className = 'h-4 w-4' }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} von ${max} Sternen`}>
      {Array.from({ length: max }, (_, i) => (
        <Star key={i} className={`${className} ${i < value ? 'fill-[#f5b83d] text-[#e0a21f]' : 'text-brand/20'}`} />
      ))}
    </span>
  )
}

export function LevelIcon({ level, locked = false, className = 'h-12 w-12' }) {
  const Icon = locked ? Lock : ICONS[level.icon]
  const c = COLORS[level.color]
  return (
    <span className={`grid shrink-0 place-items-center rounded-2xl ${locked ? 'bg-gray-100 text-gray-400' : `${c.bg} ${c.text}`} ${className}`}>
      <Icon className="h-1/2 w-1/2" />
    </span>
  )
}

export function ProgressBar({ value, max, className = '' }) {
  const pct = max ? Math.round((value / max) * 100) : 0
  return (
    <div className={`h-3 w-full overflow-hidden rounded-full bg-p-lila ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
      <div className="h-full rounded-full bg-brand transition-all duration-500" style={{ width: `${pct}%` }} />
    </div>
  )
}

export function SpeakButton({ speech, text, id, label = 'Vorlesen' }) {
  if (!speech.supported) return null
  const active = speech.speakingId === (id ?? text)
  return (
    <button
      type="button"
      onClick={() => speech.speak(text, id ?? text)}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${active ? 'bg-brand text-white' : 'bg-p-lila text-brand hover:bg-brand/20'}`}
      aria-label={active ? 'Vorlesen stoppen' : label}
      title={active ? 'Stopp' : label}
    >
      {active ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
    </button>
  )
}

const CONFETTI_COLORS = ['#8C4AB5', '#F6C9DE', '#CDE5FA', '#D5EDDA', '#FFE6A7', '#e05a8a']

export function Confetti({ count = 70 }) {
  const [pieces] = useState(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.8,
      duration: 2.2 + Math.random() * 1.8,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      rotate: Math.random() * 360,
    })),
  )
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 4500)
    return () => clearTimeout(t)
  }, [])
  if (!visible) return null
  return (
    <div aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}vw`,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  )
}

export function PageTitle({ eyebrow, title, children }) {
  return (
    <div className="mb-6">
      {eyebrow && <p className="text-xs font-bold tracking-widest text-brand uppercase">{eyebrow}</p>}
      <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{title}</h1>
      {children && <p className="mt-2 max-w-2xl text-brand-dark/80">{children}</p>}
    </div>
  )
}
