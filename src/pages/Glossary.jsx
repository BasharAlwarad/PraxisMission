import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { LEVELS, allTerms } from '../data/levels.js'
import { PageTitle, SpeakButton } from '../components/ui.jsx'
import { href } from '../lib/router.js'
import { useSpeech } from '../lib/speech.js'
import { COLORS } from '../lib/theme.js'

const TERMS = allTerms()
const norm = (s) => s.toLocaleLowerCase('de').normalize('NFD').replace(/\p{Diacritic}/gu, '')

export default function Glossary() {
  const speech = useSpeech()
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState(null)

  const filtered = useMemo(() => {
    const q = norm(query.trim())
    return TERMS.filter((t) => (level == null || t.level === level) && (!q || norm(`${t.term} ${t.def} ${t.example}`).includes(q)))
  }, [query, level])

  // Nach Anfangsbuchstaben gruppieren
  const groups = useMemo(() => {
    const g = new Map()
    for (const t of filtered) {
      const letter = norm(t.term[0]).toUpperCase()
      if (!g.has(letter)) g.set(letter, [])
      g.get(letter).push(t)
    }
    return [...g.entries()]
  }, [filtered])

  return (
    <div>
      <PageTitle eyebrow="Glossar" title="Alle Fachbegriffe von A bis Z">
        {TERMS.length} Begriffe aus allen acht Leveln – mit Erklärung, Beispiel und Vorlesefunktion.
      </PageTitle>

      <div className="sticky top-(--header-h) z-20 -mx-4 bg-creme/90 px-4 py-2 backdrop-blur sm:mx-0 sm:px-0">
        <label className="relative block">
          <span className="sr-only">Fachbegriff suchen</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-brand" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Fachbegriff suchen …"
            className="w-full rounded-2xl border-0 bg-white py-3.5 pr-12 pl-12 text-base ring-1 ring-brand/20 focus:ring-2 focus:ring-brand focus:outline-none"
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1.5 hover:bg-p-lila" aria-label="Suche löschen">
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
        <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
          <button type="button" onClick={() => setLevel(null)} className={`chip shrink-0 py-1.5 ${level == null ? 'bg-brand text-white' : 'bg-white ring-1 ring-brand/20'}`}>
            Alle
          </button>
          {LEVELS.filter((l) => l.terms.length).map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setLevel(level === l.id ? null : l.id)}
              className={`chip shrink-0 py-1.5 ${level === l.id ? 'bg-brand text-white' : `${COLORS[l.color].bg}`}`}
            >
              L{l.id} · {l.topic}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 && <p className="mt-8 text-center font-semibold text-brand">Kein Begriff gefunden. Versuche ein anderes Wort.</p>}

      <div className="mt-4 flex flex-col gap-6">
        {groups.map(([letter, terms]) => (
          <section key={letter} aria-label={`Buchstabe ${letter}`}>
            <h2 className="mb-2 font-logo text-2xl text-brand">{letter}</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {terms.map((t) => (
                <article key={t.term} className="paper flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-head text-lg font-bold">{t.term}</h3>
                    <SpeakButton speech={speech} text={`${t.term}. ${t.def} Beispiel: ${t.example}`} id={t.term} label={`${t.term} vorlesen`} />
                  </div>
                  <p className="mt-1">{t.def}</p>
                  <p className="mt-2 rounded-xl bg-p-gelb/50 px-3 py-2 text-sm">
                    <b>Beispiel:</b> {t.example}
                  </p>
                  <a href={href(`/level/${t.level}`)} className="mt-auto pt-3 text-xs font-semibold text-brand hover:underline">
                    Level {t.level}: {t.levelTitle} →
                  </a>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
