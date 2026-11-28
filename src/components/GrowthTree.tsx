/** Stylised "tree of growth" with gold coins, inspired by the company brochure. */
const COINS = [
  { x: 262, y: 118, r: 27 },
  { x: 180, y: 175, r: 24 },
  { x: 346, y: 170, r: 24 },
  { x: 262, y: 215, r: 28 },
  { x: 168, y: 262, r: 21 },
  { x: 358, y: 258, r: 21 },
];

function Coin({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="url(#coinGrad)" stroke="#A8832B" strokeWidth="1.5" />
      <circle cx={x} cy={y} r={r - 5} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1" />
      <text
        x={x}
        y={y + r * 0.36}
        textAnchor="middle"
        fontSize={r * 1.05}
        fontWeight="700"
        fill="#876922"
        fontFamily="Manrope, system-ui, sans-serif"
      >
        ₹
      </text>
    </g>
  );
}

function CoinStack({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const cy = y - i * 9;
        return (
          <g key={i}>
            <ellipse cx={x} cy={cy + 6} rx="26" ry="8" fill="#A8832B" />
            <rect x={x - 26} y={cy - 3} width="52" height="9" fill="#C39B3E" />
            <ellipse cx={x} cy={cy - 3} rx="26" ry="8" fill="url(#coinGrad)" stroke="#A8832B" strokeWidth="1" />
          </g>
        );
      })}
    </g>
  );
}

export default function GrowthTree({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 540"
      role="img"
      aria-label="Illustration of a tree of growth bearing gold rupee coins above stacks of coins"
      className={className}
    >
      <defs>
        <radialGradient id="coinGrad" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#F4E2A6" />
          <stop offset="0.55" stopColor="#D4AF57" />
          <stop offset="1" stopColor="#B88F33" />
        </radialGradient>
        <radialGradient id="halo" cx="50%" cy="45%" r="55%">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity=".95" />
          <stop offset="1" stopColor="#F1EEDB" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="trunk" x1="0" x2="1">
          <stop offset="0" stopColor="#5A4126" />
          <stop offset="0.5" stopColor="#7A5A35" />
          <stop offset="1" stopColor="#4F391F" />
        </linearGradient>
        <linearGradient id="ground" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2E8B4D" />
          <stop offset="1" stopColor="#075B24" />
        </linearGradient>
      </defs>

      {/* halo + gold orbit ring */}
      <circle cx="260" cy="250" r="236" fill="url(#halo)" />
      <circle cx="260" cy="250" r="226" fill="none" stroke="#D4AF57" strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="2 7" />
      <circle cx="260" cy="250" r="206" fill="none" stroke="#D4AF57" strokeOpacity=".35" strokeWidth="1" />

      {/* canopy */}
      <g>
        <circle cx="262" cy="212" r="128" fill="#075B24" />
        <circle cx="172" cy="242" r="82" fill="#0B6A2B" />
        <circle cx="352" cy="240" r="84" fill="#0B6A2B" />
        <circle cx="205" cy="162" r="78" fill="#126B2D" />
        <circle cx="322" cy="158" r="80" fill="#126B2D" />
        <circle cx="262" cy="120" r="72" fill="#17803A" />
        <circle cx="236" cy="150" r="46" fill="#1F9246" opacity=".55" />
        <circle cx="318" cy="205" r="52" fill="#1F9246" opacity=".35" />
        <circle cx="200" cy="215" r="48" fill="#075B24" opacity=".5" />
      </g>
      {/* leaf accents */}
      {[
        [130, 215, -30],
        [400, 205, 30],
        [212, 82, -20],
        [318, 84, 25],
        [262, 292, 0],
      ].map(([x, y, rot], i) => (
        <path
          key={i}
          d="M0 0 C10 -14 26 -14 34 0 C26 14 10 14 0 0Z"
          transform={`translate(${x} ${y}) rotate(${rot})`}
          fill="#D4AF57"
          opacity=".75"
        />
      ))}

      {COINS.map((c, i) => (
        <Coin key={i} {...c} />
      ))}

      {/* trunk + roots */}
      <path d="M242 290 C246 340 238 380 214 432 L312 432 C288 380 280 340 284 290 Z" fill="url(#trunk)" />
      <path d="M252 300 C256 350 252 380 244 420" stroke="#9B7A4F" strokeOpacity=".5" strokeWidth="2" fill="none" />

      {/* ground */}
      <ellipse cx="262" cy="438" rx="200" ry="30" fill="url(#ground)" />
      <ellipse cx="262" cy="432" rx="200" ry="26" fill="#2E8B4D" opacity=".45" />
      <CoinStack x={118} y={440} n={3} />
      <CoinStack x={400} y={444} n={4} />
      <CoinStack x={360} y={452} n={2} />
      <Coin x={206} y={448} r={19} />

      {/* sparkles */}
      {[
        [82, 120],
        [452, 140],
        [60, 330],
        [470, 330],
      ].map(([x, y], i) => (
        <path
          key={i}
          d={`M${x} ${y - 9} L${x + 2.5} ${y - 2.5} L${x + 9} ${y} L${x + 2.5} ${y + 2.5} L${x} ${y + 9} L${x - 2.5} ${y + 2.5} L${x - 9} ${y} L${x - 2.5} ${y - 2.5}Z`}
          fill="#D4AF57"
        />
      ))}
    </svg>
  );
}
