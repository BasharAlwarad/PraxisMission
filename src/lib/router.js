import { useEffect, useState } from 'react'

// Minimaler Hash-Router: funktioniert ohne Server-Konfiguration,
// auch wenn die gebaute App direkt als Datei geöffnet wird.
//   #/            Startseite
//   #/level       Levelübersicht
//   #/level/3     Level 3
//   #/quiz        Abschlussquiz
//   #/glossar     Glossar
//   #/erfolge     Fortschritt & Erfolge
//   #/zertifikat  Zertifikat

function parse() {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return hash.split('/').filter(Boolean)
}

export function useRoute() {
  const [parts, setParts] = useState(parse)
  useEffect(() => {
    const onChange = () => {
      setParts(parse())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return parts
}

export function navigate(path) {
  window.location.hash = path.startsWith('/') ? path : `/${path}`
}

export const href = (path) => `#${path.startsWith('/') ? path : `/${path}`}`
