import { useCallback, useEffect, useState } from 'react'

// Deutsche Vorlesefunktion über die Web Speech API des Browsers.
// Die Stimme hängt vom Browser/Betriebssystem ab.

const supported = typeof window !== 'undefined' && 'speechSynthesis' in window

function germanVoice() {
  const voices = window.speechSynthesis.getVoices()
  return voices.find((v) => v.lang === 'de-DE') || voices.find((v) => v.lang?.startsWith('de')) || null
}

export function useSpeech() {
  const [speakingId, setSpeakingId] = useState(null)

  useEffect(() => {
    if (!supported) return
    // Manche Browser laden die Stimmen erst asynchron
    window.speechSynthesis.getVoices()
    return () => window.speechSynthesis.cancel()
  }, [])

  const stop = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.cancel()
    setSpeakingId(null)
  }, [])

  const speak = useCallback(
    (text, id = text) => {
      if (!supported) return
      if (speakingId === id) return stop()
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.lang = 'de-DE'
      u.rate = 0.95
      const voice = germanVoice()
      if (voice) u.voice = voice
      u.onend = () => setSpeakingId((cur) => (cur === id ? null : cur))
      u.onerror = () => setSpeakingId((cur) => (cur === id ? null : cur))
      setSpeakingId(id)
      window.speechSynthesis.speak(u)
    },
    [speakingId, stop],
  )

  return { supported, speak, stop, speakingId }
}
