import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { LEVELS } from '../data/levels.js'
import { PASS_PERCENT } from '../data/quiz.js'

const STORAGE_KEY = 'praxismission:v1'

const DEFAULT_STATE = {
  name: '',
  // { [levelId]: { completed, score, max, stars, completedAt } }
  levels: {},
  // best = bestes Ergebnis in Prozent, last = letzter Versuch
  quiz: { best: null, passed: false, attempts: 0, last: null, passedAt: null },
  teacherMode: false,
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw)
    return {
      ...DEFAULT_STATE,
      ...parsed,
      levels: { ...(parsed.levels || {}) },
      quiz: { ...DEFAULT_STATE.quiz, ...(parsed.quiz || {}) },
    }
  } catch {
    // Kein Zugriff auf localStorage (z. B. privater Modus) oder kaputte Daten → neu starten
    return DEFAULT_STATE
  }
}

export function starsFor(score, max) {
  if (!max) return 3
  const r = score / max
  if (r >= 0.9) return 3
  if (r >= 0.6) return 2
  return 1
}

const ProgressContext = createContext(null)

export function ProgressProvider({ children }) {
  const [state, setState] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* Speichern nicht möglich – App funktioniert trotzdem für diese Sitzung */
    }
  }, [state])

  // Fortschritt synchron halten, wenn die App in mehreren Tabs offen ist
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setState(load())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const completeLevel = useCallback((id, score, max) => {
    setState((s) => {
      const prev = s.levels[id]
      const stars = starsFor(score, max)
      // Bestes Ergebnis behalten
      if (prev?.completed && prev.stars >= stars && prev.score / (prev.max || 1) >= score / (max || 1)) return s
      return {
        ...s,
        levels: { ...s.levels, [id]: { completed: true, score, max, stars, completedAt: new Date().toISOString() } },
      }
    })
  }, [])

  const saveQuiz = useCallback((percent, wrongLevels) => {
    setState((s) => {
      const passed = percent >= PASS_PERCENT
      return {
        ...s,
        quiz: {
          best: Math.max(s.quiz.best ?? 0, percent),
          passed: s.quiz.passed || passed,
          attempts: s.quiz.attempts + 1,
          last: { percent, wrongLevels, at: new Date().toISOString() },
          passedAt: s.quiz.passedAt || (passed ? new Date().toISOString() : null),
        },
      }
    })
  }, [])

  const setName = useCallback((name) => setState((s) => ({ ...s, name })), [])
  const setTeacherMode = useCallback((teacherMode) => setState((s) => ({ ...s, teacherMode })), [])
  const reset = useCallback(() => setState({ ...DEFAULT_STATE, name: '' }), [])

  const value = useMemo(() => {
    const completedCount = LEVELS.filter((l) => state.levels[l.id]?.completed).length
    const isCompleted = (id) => !!state.levels[id]?.completed
    const isUnlocked = (id) => state.teacherMode || id === 1 || isCompleted(id - 1)
    const nextLevel = LEVELS.find((l) => !isCompleted(l.id)) || null
    const totalStars = LEVELS.reduce((sum, l) => sum + (state.levels[l.id]?.stars || 0), 0)
    const certificateReady = completedCount === LEVELS.length && state.quiz.passed
    return {
      ...state,
      completedCount,
      totalLevels: LEVELS.length,
      isCompleted,
      isUnlocked,
      nextLevel,
      totalStars,
      certificateReady,
      completeLevel,
      saveQuiz,
      setName,
      setTeacherMode,
      reset,
    }
  }, [state, completeLevel, saveQuiz, setName, setTeacherMode, reset])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress muss innerhalb von <ProgressProvider> verwendet werden')
  return ctx
}
