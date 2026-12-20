import { useLayoutEffect, useRef } from 'react'
import { BookOpen, ClipboardCheck, Home, Layers, Trophy } from 'lucide-react'
import { Logo } from './Brand.jsx'
import { href } from '../lib/router.js'

const NAV = [
  { key: '', label: 'Home', icon: Home },
  { key: 'level', label: 'Level', icon: Layers },
  { key: 'glossar', label: 'Glossar', icon: BookOpen },
  { key: 'quiz', label: 'Quiz', icon: ClipboardCheck },
  { key: 'erfolge', label: 'Erfolge', icon: Trophy },
]

export default function Layout({ section, children }) {
  const active = (key) => (section || '') === key || (key === 'erfolge' && section === 'zertifikat')
  const headerRef = useRef(null)

  // Header-Höhe als CSS-Variable, damit Sticky-Leisten (Tabs, Suche) immer direkt darunter sitzen
  useLayoutEffect(() => {
    const el = headerRef.current
    const update = () => document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="min-h-dvh">
      <header ref={headerRef} className="no-print sticky top-0 z-30 border-b border-brand/10 bg-creme/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href={href('/')} aria-label="PraxisMission – Startseite">
            <Logo />
          </a>
          <nav className="hidden md:block" aria-label="Hauptnavigation">
            <ul className="flex gap-1">
              {NAV.map(({ key, label, icon: Icon }) => (
                <li key={key}>
                  <a
                    href={href(`/${key}`)}
                    aria-current={active(key) ? 'page' : undefined}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 font-head text-sm font-semibold transition ${
                      active(key) ? 'bg-brand text-white' : 'text-brand-dark hover:bg-p-lila'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-6 pb-28 sm:px-6 md:pb-12">{children}</main>

      {/* Untere Navigation auf Smartphone & kleinen Tablets */}
      <nav
        className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-brand/10 bg-white/95 backdrop-blur md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        aria-label="Hauptnavigation"
      >
        <ul className="mx-auto grid max-w-lg grid-cols-5">
          {NAV.map(({ key, label, icon: Icon }) => (
            <li key={key}>
              <a
                href={href(`/${key}`)}
                aria-current={active(key) ? 'page' : undefined}
                className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold ${active(key) ? 'text-brand' : 'text-brand-dark/60'}`}
              >
                <span className={`grid h-8 w-12 place-items-center rounded-full transition ${active(key) ? 'bg-p-lila' : ''}`}>
                  <Icon className="h-5 w-5" />
                </span>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
