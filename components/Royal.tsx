/* Ornamentos do tema "Conto de fadas da princesa" (SVG, sem imagens externas). */

export function GoldDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8e3a8" />
          <stop offset=".35" stopColor="#d9ae5c" />
          <stop offset=".6" stopColor="#f6dc95" />
          <stop offset="1" stopColor="#a8792f" />
        </linearGradient>
        <linearGradient id="goldV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbe9b8" />
          <stop offset=".5" stopColor="#d4a550" />
          <stop offset="1" stopColor="#9a6c27" />
        </linearGradient>
        <radialGradient id="gem" cx=".35" cy=".35" r=".7">
          <stop offset="0" stopColor="#ffd6e6" />
          <stop offset=".5" stopColor="#e0558d" />
          <stop offset="1" stopColor="#7d1d47" />
        </radialGradient>
        <radialGradient id="gemBlue" cx=".35" cy=".35" r=".7">
          <stop offset="0" stopColor="#e9ddff" />
          <stop offset=".5" stopColor="#9a7ae0" />
          <stop offset="1" stopColor="#4b2f8a" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function Crown({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 84" aria-hidden="true">
      <path
        d="M10 70 L4 22 L34 44 L60 6 L86 44 L116 22 L110 70 Z"
        fill="url(#gold)"
        stroke="#8a5f22"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M10 70 h100 v10 a3 3 0 0 1 -3 3 h-94 a3 3 0 0 1 -3 -3z" fill="url(#goldV)" stroke="#8a5f22" strokeWidth="2" />
      <circle cx="4" cy="20" r="5" fill="url(#gem)" stroke="#8a5f22" />
      <circle cx="60" cy="6" r="6" fill="url(#gem)" stroke="#8a5f22" />
      <circle cx="116" cy="20" r="5" fill="url(#gem)" stroke="#8a5f22" />
      <ellipse cx="60" cy="56" rx="7" ry="9" fill="url(#gemBlue)" stroke="#8a5f22" />
      <circle cx="33" cy="60" r="4.5" fill="url(#gem)" stroke="#8a5f22" />
      <circle cx="87" cy="60" r="4.5" fill="url(#gem)" stroke="#8a5f22" />
      <path d="M18 66 Q60 54 102 66" stroke="#fff6d8" strokeOpacity=".6" strokeWidth="2" fill="none" />
    </svg>
  );
}

/** Canto de filigrana dourada. Gire com CSS para os outros cantos. */
export function Filigree({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <g fill="none" stroke="url(#gold)" strokeWidth="2.4" strokeLinecap="round">
        <path d="M6 94 V30 Q6 6 30 6 H94" />
        <path d="M14 94 V36 Q14 14 36 14 H94" strokeWidth="1.2" />
        <path d="M22 50 C22 30 34 22 50 22" />
        <path d="M26 30 c10 -4 14 4 8 10 c-6 6 -14 -2 -8 -10z" />
        <path d="M50 22 c8 0 12 -10 4 -14" />
        <path d="M22 50 c0 8 -10 12 -14 4" />
        <path d="M60 14 c6 6 16 6 20 -2" strokeWidth="1.6" />
        <path d="M14 60 c6 6 6 16 -2 20" strokeWidth="1.6" />
      </g>
      <circle cx="30" cy="30" r="4" fill="url(#gem)" />
    </svg>
  );
}

export function Divider({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 30" aria-hidden="true">
      <g fill="none" stroke="url(#gold)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M10 15 H110" />
        <path d="M190 15 H290" />
        <path d="M110 15 c10 -14 26 -14 30 0 c4 14 -12 14 -12 4" />
        <path d="M190 15 c-10 -14 -26 -14 -30 0 c-4 14 12 14 12 4" />
      </g>
      <path d="M150 3 l5 12 -5 12 -5 -12z" fill="url(#gem)" stroke="#8a5f22" strokeWidth=".8" />
    </svg>
  );
}

export function Castle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 160" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g fill="#2a1a45">
        <path d="M0 160 V120 Q60 100 120 118 Q200 96 280 116 Q340 102 400 118 V160Z" opacity=".6" />
        <rect x="150" y="70" width="100" height="90" />
        <rect x="130" y="50" width="26" height="110" />
        <rect x="244" y="50" width="26" height="110" />
        <rect x="186" y="30" width="28" height="130" />
        <path d="M126 50 L143 14 L160 50Z" />
        <path d="M240 50 L257 14 L274 50Z" />
        <path d="M182 30 L200 -6 L218 30Z" />
        <rect x="100" y="92" width="34" height="68" />
        <rect x="266" y="92" width="34" height="68" />
        <path d="M97 92 L117 64 L137 92Z" />
        <path d="M263 92 L283 64 L303 92Z" />
      </g>
      <g fill="#f6dc95">
        <rect x="196" y="52" width="8" height="12" rx="4" />
        <rect x="139" y="72" width="7" height="10" rx="3.5" />
        <rect x="254" y="72" width="7" height="10" rx="3.5" />
        <rect x="190" y="110" width="20" height="50" rx="10" fill="#f3b8cf" opacity=".85" />
        <rect x="112" y="110" width="8" height="10" rx="4" />
        <rect x="280" y="110" width="8" height="10" rx="4" />
      </g>
      <g stroke="#2a1a45" strokeWidth="2">
        <path d="M143 14 V2" />
        <path d="M257 14 V2" />
        <path d="M200 -6 V-18" />
      </g>
      <path d="M200 -18 l14 5 -14 5z" fill="#e0558d" />
    </svg>
  );
}

export function Moon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="34" fill="#fff4d6" />
      <circle cx="64" cy="40" r="30" fill="#2b1c4a" opacity="0.0" />
      <circle cx="40" cy="42" r="5" fill="#f1e1b8" />
      <circle cx="58" cy="62" r="7" fill="#f1e1b8" />
      <circle cx="62" cy="36" r="3" fill="#f1e1b8" />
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

export function Lock({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 28" aria-hidden="true">
      <path d="M6 12 V8 a6 6 0 0 1 12 0 v4" fill="none" stroke="url(#gold)" strokeWidth="3" />
      <rect x="2" y="12" width="20" height="15" rx="3" fill="url(#goldV)" stroke="#8a5f22" />
      <circle cx="12" cy="19" r="2.4" fill="#5a3a14" />
    </svg>
  );
}
