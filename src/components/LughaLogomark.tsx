"use client";

interface LughaLogomarkProps {
  size?: number;
}

/**
 * Lugha logomark — a premium circular emblem with layered
 * concentric rings evoking a Maasai shield, the Kenyan sunset
 * gradient, and a bold "L" at center.
 */
export function LughaLogomark({ size = 44 }: LughaLogomarkProps) {
  const s = size;
  const cx = s / 2;
  const cy = s / 2;

  return (
    <svg
      width={s}
      height={s}
      viewBox={`0 0 ${s} ${s}`}
      fill="none"
      aria-label="Lugha logo"
    >
      <defs>
        <linearGradient id="logo-main" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C9A84C" />
          <stop offset="45%" stopColor="#E8603A" />
          <stop offset="100%" stopColor="#9C2F1F" />
        </linearGradient>
        <linearGradient id="logo-inner" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDD835" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#E8603A" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Outer circle */}
      <circle cx={cx} cy={cy} r={cx} fill="url(#logo-main)" />

      {/* Inner ring — Maasai beadwork inspired */}
      <circle
        cx={cx}
        cy={cy}
        r={cx * 0.78}
        fill="none"
        stroke="white"
        strokeWidth="1.2"
        strokeOpacity="0.2"
      />

      {/* Inner glow */}
      <circle cx={cx} cy={cy} r={cx * 0.72} fill="url(#logo-inner)" />

      {/* Bold L letterform */}
      <text
        x={cx}
        y={cy + s * 0.12}
        textAnchor="middle"
        fontFamily="'Playfair Display', serif"
        fontWeight="900"
        fontSize={s * 0.52}
        fill="white"
        fillOpacity="0.95"
      >
        L
      </text>

      {/* Accent dot — like a star */}
      <circle cx={s * 0.76} cy={s * 0.22} r={s * 0.045} fill="white" fillOpacity="0.7" />
    </svg>
  );
}
