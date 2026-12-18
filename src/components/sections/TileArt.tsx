// Small drawn pictures for the "Choose your business" tiles that have no real photo yet: flats for
// builders, a wedding invitation for events, and a laptop and phone showing a business website. They use the brand colour, but look the same in light and dark. The button text next
// to each one says what it is, so they are hidden from screen readers.

const frame = {
  viewBox: '0 0 200 160',
  preserveAspectRatio: 'xMidYMid slice',
  className: 'h-full w-full',
  'aria-hidden': true,
} as const;

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

export function BuilderArt() {
  return (
    <svg {...frame}>
      <rect width="200" height="160" fill="#cfe2e6" />
      <circle cx="164" cy="34" r="15" fill="#f6c45f" />
      <path d="M0 122 34 104l36 14 44-22 40 18 46-16v62H0z" fill="#a9c7bd" />

      {/* Back tower */}
      <rect x="112" y="52" width="46" height="92" fill="#f7ecdc" />
      <rect x="112" y="46" width="46" height="7" fill="#d9c3a5" />
      {range(6).map((row) =>
        range(3).map((col) => (
          <rect key={`${row}-${col}`} x={118 + col * 13} y={60 + row * 13} width="8" height="8" rx="1" fill="#7fa3ad" />
        )),
      )}

      {/* Front tower, with balconies */}
      <rect x="48" y="26" width="60" height="118" fill="var(--brand)" />
      <rect x="44" y="20" width="68" height="8" fill="var(--brand-deep)" />
      <rect x="70" y="10" width="16" height="11" fill="var(--brand-deep)" />
      {range(7).map((row) => (
        <g key={row}>
          {range(2).map((col) => (
            <g key={col}>
              <rect
                x={55 + col * 27}
                y={35 + row * 14}
                width="19"
                height="8"
                rx="1"
                fill={(row * 2 + col) % 5 === 1 ? '#fbd68b' : '#f8ece0'}
              />
              <rect x={53 + col * 27} y={42 + row * 14} width="23" height="3" fill="var(--brand-deep)" />
            </g>
          ))}
        </g>
      ))}

      <rect y="142" width="200" height="18" fill="#6f8f6a" />
      <circle cx="28" cy="130" r="14" fill="#4f7a55" />
      <circle cx="40" cy="136" r="10" fill="#5f8d62" />
      <circle cx="176" cy="132" r="13" fill="#4f7a55" />
      <circle cx="164" cy="138" r="9" fill="#5f8d62" />
    </svg>
  );
}

// One string of marigolds, sagging between two points.
function Garland({ from, to, sag }: { from: number; to: number; sag: number }) {
  const count = 9;
  return (
    <g>
      {range(count).map((i) => {
        const t = i / (count - 1);
        return (
          <circle
            key={i}
            cx={from + (to - from) * t}
            // Rounded, so the server and the browser print the same number.
            cy={Math.round((4 + sag * 4 * t * (1 - t)) * 10) / 10}
            r="6"
            fill={i % 2 ? '#f6b12f' : '#ef7d1a'}
          />
        );
      })}
    </g>
  );
}

export function EventsArt() {
  return (
    <svg {...frame}>
      <rect width="200" height="160" fill="#8b1a2f" />
      <circle cx="100" cy="88" r="70" fill="#9d2540" />

      {/* The invitation card, with an arched window */}
      <rect x="62" y="36" width="76" height="106" rx="3" fill="#fff6e6" />
      <rect x="67" y="41" width="66" height="96" rx="2" fill="none" stroke="#d99a2b" strokeWidth="1.5" />
      <path d="M78 98V74c0-13 10-20 22-27 12 7 22 14 22 27v24z" fill="#f8dfb0" />

      {/* Diya */}
      <path d="M100 60c6 7 7 11 7 14a7 7 0 0 1-14 0c0-3 1-7 7-14z" fill="#ef7d1a" />
      <path d="M100 68c3 4 3 5 3 7a3 3 0 0 1-6 0c0-2 0-3 3-7z" fill="#fde68a" />
      <path d="M83 83h34c-2 9-9 12-17 12s-15-3-17-12z" fill="#8b1a2f" />

      <rect x="78" y="106" width="44" height="4" rx="2" fill="#8b1a2f" />
      <rect x="84" y="115" width="32" height="3" rx="1.5" fill="#d99a2b" />
      <rect x="88" y="123" width="24" height="3" rx="1.5" fill="#d99a2b" />

      <Garland from={-4} to={68} sag={26} />
      <Garland from={66} to={134} sag={16} />
      <Garland from={132} to={204} sag={26} />
    </svg>
  );
}

export function WebsiteArt() {
  return (
    <svg {...frame}>
      <rect width="200" height="160" fill="#0f665f" />
      <circle cx="160" cy="132" r="64" fill="#ffffff" opacity="0.08" />

      {/* Laptop showing a business website */}
      <rect x="22" y="28" width="132" height="86" rx="7" fill="#1c1917" />
      <rect x="27" y="33" width="122" height="76" rx="3" fill="#fffdfa" />
      <rect x="27" y="33" width="122" height="10" rx="3" fill="#f3ebe0" />
      <rect x="27" y="39" width="122" height="4" fill="#f3ebe0" />
      <rect x="32" y="36.5" width="16" height="3" rx="1.5" fill="#1c1917" />
      <rect x="120" y="36" width="24" height="4" rx="2" fill="var(--brand)" />
      <rect x="32" y="50" width="48" height="7" rx="2" fill="#1c1917" />
      <rect x="32" y="60" width="38" height="7" rx="2" fill="var(--brand)" />
      <rect x="32" y="72" width="44" height="3" rx="1.5" fill="#cfc5b8" />
      <rect x="32" y="78" width="36" height="3" rx="1.5" fill="#cfc5b8" />
      <rect x="32" y="88" width="22" height="8" rx="4" fill="var(--brand)" />
      <rect x="57" y="88" width="20" height="8" rx="4" fill="none" stroke="#1c1917" strokeWidth="1.2" />
      <rect x="86" y="49" width="57" height="54" rx="4" fill="#f6c45f" />
      <circle cx="114" cy="76" r="16" fill="#fffdfa" />
      <circle cx="114" cy="76" r="10" fill="#e0894a" />
      <path d="M12 114h152l-8 8H20z" fill="#3a3530" />

      {/* Phone version beside it */}
      <rect x="142" y="58" width="40" height="78" rx="7" fill="#1c1917" />
      <rect x="145.5" y="62" width="33" height="70" rx="4" fill="#fffdfa" />
      <rect x="149" y="67" width="20" height="5" rx="2" fill="#1c1917" />
      <rect x="149" y="75" width="16" height="5" rx="2" fill="var(--brand)" />
      <rect x="149" y="85" width="26" height="22" rx="3" fill="#f6c45f" />
      <rect x="149" y="112" width="26" height="7" rx="3.5" fill="var(--brand)" />
    </svg>
  );
}
