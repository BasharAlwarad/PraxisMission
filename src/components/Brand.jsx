// Logo: lilafarbenes Herz mit weißer EKG-Linie
export function LogoMark({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 56S6 40.5 6 22.5C6 13.4 13.1 7 21.2 7c4.7 0 8.6 2.3 10.8 5.9C34.2 9.3 38.1 7 42.8 7 50.9 7 58 13.4 58 22.5 58 40.5 32 56 32 56z"
        fill="#8C4AB5"
      />
      <path d="M12 30h11l4-8 6 16 4-8h15" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Logo({ subtitle = true }) {
  return (
    <span className="flex items-center gap-2">
      <LogoMark />
      <span className="leading-tight">
        <span className="block font-logo text-xl font-semibold text-brand-dark">PraxisMission</span>
        {subtitle && <span className="hidden text-xs text-brand sm:block md:hidden lg:block">Dein Weg zur eigenen Physiotherapiepraxis</span>}
      </span>
    </span>
  )
}

const LOOKS = {
  Begüm: { hair: '#2f1d14', shirt: '#F6C9DE', skin: '#e2a982', long: true },
  Irem: { hair: '#8a5530', shirt: '#CDE5FA', skin: '#f2c7a5', long: false },
}

// Einfache Paper-Cutout-Figuren für Begüm und Irem
export function Avatar({ who = 'Begüm', className = 'h-16 w-16' }) {
  const c = LOOKS[who] || LOOKS.Begüm
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label={who}>
      <circle cx="32" cy="32" r="31" fill="#fff" stroke="#E9DDF8" strokeWidth="2" />
      {c.long && <path d="M17 30c0-11 7-18 15-18s15 7 15 18v18H17z" fill={c.hair} />}
      <path d="M12 62c1-11 9-17 20-17s19 6 20 17z" fill={c.shirt} />
      <rect x="28" y="36" width="8" height="9" rx="3" fill={c.skin} />
      <circle cx="32" cy="28" r="11" fill={c.skin} />
      {c.long ? (
        <path d="M21 27c0-8 5-12 11-12s11 4 11 12c-4-1-9-4-11-7-2 3-7 6-11 7z" fill={c.hair} />
      ) : (
        <>
          <circle cx="32" cy="13" r="6" fill={c.hair} />
          <path d="M21 27c0-8 5-11 11-11s11 3 11 11c-3-3-7-5-11-5s-8 2-11 5z" fill={c.hair} />
        </>
      )}
      <circle cx="28" cy="29" r="1.4" fill="#45235F" />
      <circle cx="36" cy="29" r="1.4" fill="#45235F" />
      <circle cx="25.5" cy="32.5" r="2" fill="#F6C9DE" />
      <circle cx="38.5" cy="32.5" r="2" fill="#F6C9DE" />
      <path d="M29 33.5c1.8 1.6 4.2 1.6 6 0" fill="none" stroke="#45235F" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

export function StoryBubble({ speaker, text }) {
  return (
    <div className="flex items-start gap-3 animate-fade-up">
      <Avatar who={speaker} className="h-14 w-14 shrink-0 sm:h-16 sm:w-16" />
      <div className="paper flex-1 rounded-tl-sm">
        <p className="font-hand text-xl leading-none text-brand">{speaker}</p>
        <p className="mt-1">{text}</p>
      </div>
    </div>
  )
}
