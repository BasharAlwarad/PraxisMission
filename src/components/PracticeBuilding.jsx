// Die Praxis wächst mit dem Lernfortschritt:
// Level 1–3: Rohbau · Level 4–6: Einrichtung · Level 7–8: Schild & Deko · Quiz bestanden: Eröffnung
function Part({ show, children }) {
  return (
    <g
      style={{ transition: 'opacity .6s ease', opacity: show ? 1 : 0.12 }}
      strokeDasharray={show ? undefined : '4 4'}
    >
      {children}
    </g>
  )
}

export default function PracticeBuilding({ completed = 0, opened = false, className = '' }) {
  const n = completed
  return (
    <svg viewBox="0 0 320 200" className={className} role="img" aria-label={`Praxis-Fortschritt: ${n} von 8 Leveln, ${opened ? 'Praxis eröffnet' : 'noch nicht eröffnet'}`}>
      {/* Himmel & Boden */}
      <rect x="0" y="0" width="320" height="200" rx="18" fill="#FFF9F2" />
      <circle cx="275" cy="36" r="16" fill="#FFE6A7" />
      <rect x="0" y="168" width="320" height="32" fill="#D5EDDA" />

      {/* Bäume (Level 6) */}
      <Part show={n >= 6}>
        <rect x="24" y="138" width="6" height="32" fill="#a3785a" />
        <circle cx="27" cy="132" r="16" fill="#8fd0a2" stroke="#45235F" strokeOpacity=".15" />
        <rect x="288" y="142" width="6" height="28" fill="#a3785a" />
        <circle cx="291" cy="136" r="13" fill="#8fd0a2" stroke="#45235F" strokeOpacity=".15" />
      </Part>

      {/* Wände (Level 1) */}
      <Part show={n >= 1}>
        <rect x="60" y="72" width="200" height="98" fill="#fff" stroke="#45235F" strokeWidth="2" />
      </Part>
      {/* Dach (Level 2) */}
      <Part show={n >= 2}>
        <polygon points="48,74 160,24 272,74" fill="#8C4AB5" stroke="#45235F" strokeWidth="2" strokeLinejoin="round" />
      </Part>
      {/* Tür (Level 3) */}
      <Part show={n >= 3}>
        <rect x="144" y="118" width="32" height="52" rx="3" fill="#E9DDF8" stroke="#45235F" strokeWidth="2" />
        <circle cx="170" cy="146" r="2" fill="#45235F" />
      </Part>
      {/* Fenster links mit Therapieliege (Level 4) */}
      <Part show={n >= 4}>
        <rect x="78" y="100" width="50" height="38" rx="3" fill="#CDE5FA" stroke="#45235F" strokeWidth="2" />
        <rect x="86" y="122" width="34" height="5" rx="2" fill="#8C4AB5" />
        <rect x="88" y="127" width="3" height="7" fill="#45235F" />
        <rect x="115" y="127" width="3" height="7" fill="#45235F" />
      </Part>
      {/* Fenster rechts mit Gymnastikball (Level 5) */}
      <Part show={n >= 5}>
        <rect x="192" y="100" width="50" height="38" rx="3" fill="#CDE5FA" stroke="#45235F" strokeWidth="2" />
        <circle cx="217" cy="125" r="9" fill="#F6C9DE" stroke="#45235F" strokeWidth="1.5" />
      </Part>
      {/* Schild (Level 7) */}
      <Part show={n >= 7}>
        <rect x="92" y="78" width="136" height="16" rx="4" fill="#FFE6A7" stroke="#45235F" strokeWidth="1.5" />
        <text x="160" y="90" textAnchor="middle" fontSize="10" fontFamily="Fredoka, sans-serif" fill="#45235F">
          Physiotherapie Begüm &amp; Irem
        </text>
      </Part>
      {/* Ballons (Level 8) */}
      <Part show={n >= 8}>
        <line x1="44" y1="168" x2="48" y2="110" stroke="#45235F" strokeWidth="1" />
        <circle cx="48" cy="102" r="9" fill="#F6C9DE" />
        <line x1="276" y1="168" x2="272" y2="110" stroke="#45235F" strokeWidth="1" />
        <circle cx="272" cy="102" r="9" fill="#E9DDF8" />
        <circle cx="262" cy="112" r="7" fill="#FFE6A7" />
      </Part>
      {/* Eröffnung (Abschlussquiz bestanden) */}
      {opened ? (
        <g className="animate-pop" style={{ transformOrigin: '160px 150px' }}>
          <rect x="118" y="148" width="84" height="14" rx="3" fill="#8C4AB5" />
          <text x="160" y="158.5" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="Poppins, sans-serif" fill="#fff">
            GEÖFFNET
          </text>
        </g>
      ) : (
        n >= 8 && (
          <g>
            <line x1="132" y1="150" x2="188" y2="150" stroke="#e05a8a" strokeWidth="3" />
            <circle cx="160" cy="150" r="4" fill="#e05a8a" />
          </g>
        )
      )}
    </svg>
  )
}
