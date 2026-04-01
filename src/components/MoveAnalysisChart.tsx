/** Real-time win rate vs step count (Reversi) */
export function MoveAnalysisChart() {
  return (
    <svg
      className="cb-chart"
      viewBox="0 0 240 140"
      role="img"
      aria-label="Real-time Reversi win rate over steps"
    >
      <defs>
        <linearGradient id="chartGrid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.07)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
      </defs>
      <rect width="240" height="140" fill="url(#chartGrid)" rx="6" />
      {/* Axes */}
      <line
        x1="36"
        y1="12"
        x2="36"
        y2="108"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1"
      />
      <line
        x1="36"
        y1="108"
        x2="228"
        y2="108"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1"
      />
      {/* Grid: 4 horizontal, 10 vertical bands */}
      {[28, 48, 68, 88].map((y) => (
        <line
          key={y}
          x1="36"
          y1={y}
          x2="228"
          y2={y}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />
      ))}
      {[55, 74, 93, 112, 131, 150, 169, 188, 207].map((x) => (
        <line
          key={x}
          x1={x}
          y1="12"
          x2={x}
          y2="108"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />
      ))}
      {/* Win rate curve (coral) */}
      <path
        d="M 40 72 C 60 88, 80 52, 100 68 S 140 40, 160 58 S 200 78, 224 48"
        fill="none"
        stroke="#e5534b"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="120"
        y="128"
        fill="rgba(232,242,236,0.75)"
        fontSize="11"
        textAnchor="middle"
      >
        Steps →
      </text>
      <text
        x="10"
        y="64"
        fill="rgba(232,242,236,0.75)"
        fontSize="11"
        transform="rotate(-90 10 64)"
        textAnchor="middle"
      >
        Win rate
      </text>
      <text
        x="22"
        y="18"
        fill="rgba(232,242,236,0.5)"
        fontSize="9"
        textAnchor="end"
      >
        100%
      </text>
      <text
        x="22"
        y="112"
        fill="rgba(232,242,236,0.5)"
        fontSize="9"
        textAnchor="end"
      >
        0%
      </text>
      <text x="36" y="122" fill="rgba(232,242,236,0.55)" fontSize="9">
        1
      </text>
      <text x="210" y="122" fill="rgba(232,242,236,0.55)" fontSize="9">
        12
      </text>
    </svg>
  );
}
