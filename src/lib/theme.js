import { Box, Heart, RefreshCw, Store, Target, Triangle, Users, Wallet } from 'lucide-react'

// Feste Klassen-Strings, damit Tailwind sie beim Build findet.
export const COLORS = {
  rosa: { bg: 'bg-p-rosa', soft: 'bg-p-rosa/50', ring: 'ring-p-rosa', text: 'text-[#9b3a68]' },
  lila: { bg: 'bg-p-lila', soft: 'bg-p-lila/60', ring: 'ring-p-lila', text: 'text-brand' },
  blau: { bg: 'bg-p-blau', soft: 'bg-p-blau/60', ring: 'ring-p-blau', text: 'text-[#2c6a9e]' },
  gruen: { bg: 'bg-p-gruen', soft: 'bg-p-gruen/60', ring: 'ring-p-gruen', text: 'text-[#2f7a45]' },
  gelb: { bg: 'bg-p-gelb', soft: 'bg-p-gelb/60', ring: 'ring-p-gelb', text: 'text-[#8a6410]' },
}

export const ICONS = {
  target: Target,
  users: Users,
  triangle: Triangle,
  box: Box,
  wallet: Wallet,
  refresh: RefreshCw,
  heart: Heart,
  store: Store,
}

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
