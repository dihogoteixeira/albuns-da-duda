/* Elementos decorativos em SVG (sem imagens externas). */

const flagColors = ["#f4b6c8", "#fbe3ea", "#e7c3e8", "#f8cfb8", "#f4b6c8", "#fbe3ea", "#e7c3e8", "#f8cfb8", "#f4b6c8"];

export function Garland({ letters = "DUDA" }: { letters?: string }) {
  const n = flagColors.length;
  const start = Math.floor((n - letters.length) / 2);
  // pontos ao longo de uma curva (catenária simples)
  const pts = Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n;
    const x = 40 + t * 920;
    const y = 18 + Math.sin(t * Math.PI) * 46;
    return { x, y, t };
  });
  return (
    <svg className="garland" viewBox="0 0 1000 150" aria-hidden="true">
      <path d="M0 10 Q500 120 1000 10" fill="none" stroke="#c9a063" strokeWidth="2" />
      <path d="M0 4 Q500 150 1000 4" fill="none" stroke="#9e7b4f" strokeWidth="1" opacity=".45" />
      {Array.from({ length: 22 }, (_, i) => {
        const t = (i + 0.5) / 22;
        const x = t * 1000;
        const y = 4 + 2 * (1 - t) * t * 146;
        return <circle key={i} className="bulb" cx={x} cy={y + 4} r="4.2" style={{ animationDelay: `${(i % 5) * 0.4}s` }} />;
      })}
      {pts.map((p, i) => {
        const angle = (p.t - 0.5) * -28;
        const letter = i >= start && i < start + letters.length ? letters[i - start] : null;
        return (
          <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${angle})`}>
            <path d="M-38 0 L38 0 L0 78 Z" fill={flagColors[i]} stroke="#fff" strokeWidth="2" />
            <path d="M-38 0 L38 0 L0 78 Z" fill="url(#flagShade)" />
            {letter ? (
              <text y="36" textAnchor="middle" className="garland-letter">
                {letter}
              </text>
            ) : (
              <path d="M0 22 c-6 -8 -16 -2 -10 6 l10 10 l10 -10 c6 -8 -4 -14 -10 -6z" fill="#fff" opacity=".85" />
            )}
          </g>
        );
      })}
      <defs>
        <linearGradient id="flagShade" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".06" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".15" />
          <stop offset="1" stopColor="#000" stopOpacity=".08" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function RoseVase({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 150" aria-hidden="true">
      <g stroke="#6f9a6a" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M60 95 C58 70 40 55 32 38" />
        <path d="M60 95 C60 70 62 50 60 28" />
        <path d="M60 95 C64 72 80 58 90 42" />
      </g>
      <g fill="#8fb486">
        <ellipse cx="46" cy="66" rx="10" ry="5" transform="rotate(-35 46 66)" />
        <ellipse cx="74" cy="70" rx="10" ry="5" transform="rotate(30 74 70)" />
      </g>
      {[
        [32, 34, "#e98aa6"],
        [60, 24, "#f3a9bd"],
        [90, 38, "#d9668a"],
      ].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="13" fill={c as string} />
          <path d="M-7 -2 q7 -10 14 0 q-7 8 -14 0z" fill="#fff" opacity=".35" />
          <path d="M-9 4 q9 8 18 0" stroke="#fff" strokeOpacity=".4" fill="none" strokeWidth="2" />
        </g>
      ))}
      <path d="M38 95 h44 l-6 50 a6 6 0 0 1 -6 5 h-20 a6 6 0 0 1 -6 -5z" fill="#fff6f8" stroke="#e8b4c4" strokeWidth="2" />
      <path d="M40 108 h40" stroke="#f2c6d3" strokeWidth="5" />
    </svg>
  );
}

export function Bow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 70" aria-hidden="true">
      <path d="M50 30 C30 0 2 8 8 30 C14 50 40 40 50 30Z" fill="#f29bb5" />
      <path d="M50 30 C70 0 98 8 92 30 C86 50 60 40 50 30Z" fill="#f29bb5" />
      <path d="M46 34 L30 68 L40 64 L46 70 L50 36Z" fill="#e6829f" />
      <path d="M54 34 L70 68 L60 64 L54 70 L50 36Z" fill="#e6829f" />
      <circle cx="50" cy="31" r="9" fill="#e6829f" />
      <path d="M20 22 C26 16 36 18 42 26" stroke="#fff" strokeOpacity=".5" strokeWidth="3" fill="none" />
    </svg>
  );
}

export function Heart({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 22" aria-hidden="true">
      <path d="M12 21s-9-5.6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.4-9 12-9 12z" fill="currentColor" />
    </svg>
  );
}

export function Ornament({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 240 30" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M10 15 H95" />
        <path d="M145 15 H230" />
        <path d="M95 15 c8 -12 20 -12 25 0 c5 -12 17 -12 25 0" />
        <path d="M95 15 c8 12 20 12 25 0 c5 12 17 12 25 0" />
      </g>
      <circle cx="120" cy="15" r="3" fill="currentColor" />
    </svg>
  );
}
