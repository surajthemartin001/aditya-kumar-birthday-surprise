interface BalloonSpec {
  id: string;
  className: string;
  size: number;
  fillStart: string;
  fillMid: string;
  fillEnd: string;
  delay: string;
  slow?: boolean;
}

const DEFAULT_BALLOONS: BalloonSpec[] = [
  {
    id: 'b-left-gold',
    className: '-left-4 top-[4%] opacity-40 sm:left-[6%] sm:top-[14%] sm:opacity-80',
    size: 62,
    fillStart: '#fff2cc',
    fillMid: '#e5c07b',
    fillEnd: '#8c6626',
    delay: '0s',
  },
  {
    id: 'b-left-plum',
    className: '-left-3 bottom-[5%] opacity-35 sm:left-[12%] sm:bottom-[16%] sm:opacity-65',
    size: 48,
    fillStart: '#b79eff',
    fillMid: '#5f3aa6',
    fillEnd: '#24124a',
    delay: '-3.2s',
    slow: true,
  },
  {
    id: 'b-right-ivory',
    className: '-right-4 top-[8%] opacity-35 sm:right-[7%] sm:top-[20%] sm:opacity-75',
    size: 56,
    fillStart: '#ffffff',
    fillMid: '#dfd5c3',
    fillEnd: '#7e7366',
    delay: '-1.8s',
    slow: true,
  },
  {
    id: 'b-right-gold',
    className: '-right-4 bottom-[4%] opacity-40 sm:right-[13%] sm:bottom-[14%] sm:opacity-80',
    size: 66,
    fillStart: '#ffeec2',
    fillMid: '#d9ae62',
    fillEnd: '#78551f',
    delay: '-4.4s',
  },
];

export function LuxuryBalloons({ compact = false }: { compact?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {DEFAULT_BALLOONS.map((b) => {
        const scale = compact ? 0.82 : 1;
        const w = Math.round(b.size * scale);
        const h = Math.round(b.size * 1.55 * scale);
        return (
          <div
            key={b.id}
            className={`absolute ${b.className} ${b.slow ? 'balloon-drift-slow' : 'balloon-drift'}`}
            style={{ animationDelay: b.delay }}
          >
            <svg width={w} height={h} viewBox="0 0 80 124" fill="none">
              <defs>
                <radialGradient id={`grad-${b.id}`} cx="32%" cy="28%" r="72%">
                  <stop offset="0%" stopColor={b.fillStart} />
                  <stop offset="52%" stopColor={b.fillMid} />
                  <stop offset="100%" stopColor={b.fillEnd} />
                </radialGradient>
              </defs>
              {/* Soft curved metallic string */}
              <path
                d="M40 78 C36 92, 46 102, 38 122"
                stroke="rgba(245, 226, 186, 0.35)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              {/* Balloon body */}
              <ellipse cx="40" cy="40" rx="28" ry="34" fill={`url(#grad-${b.id})`} />
              {/* Knot */}
              <path d="M36 74L44 74L41.5 79H38.5L36 74Z" fill={b.fillEnd} />
              {/* Specular reflection */}
              <ellipse
                cx="29"
                cy="25"
                rx="6.5"
                ry="12"
                transform="rotate(24 29 25)"
                fill="rgba(255,255,255,0.34)"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
