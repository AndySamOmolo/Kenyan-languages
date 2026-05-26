"use client";

import { CulturalPattern } from "./CulturalPattern";
import type { Language } from "@/data/languages";

interface HubBackgroundProps {
  lang: Language;
}

export function HubBackground({ lang }: HubBackgroundProps) {
  const { theme } = lang;
  const [c1, c2, c3, c4] = theme.bg;

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(160deg,${c1} 0%,${c2} 40%,${c3} 70%,${c4} 100%)`,
        }}
      />
      {/* Central glow */}
      <div
        className="absolute top-[15%] left-[30%] w-[55%] h-[55%] blur-[40px]"
        style={{
          background: `radial-gradient(ellipse,${theme.glow}22 0%,transparent 70%)`,
        }}
      />
      {/* Corner accent top-right */}
      <div
        className="absolute -top-[10%] -right-[8%] w-[380px] h-[380px] blur-[30px]"
        style={{
          background: `radial-gradient(circle,${theme.glow}18 0%,transparent 65%)`,
        }}
      />
      {/* Corner accent bottom-left */}
      <div
        className="absolute -bottom-[8%] -left-[5%] w-[280px] h-[280px] blur-[30px]"
        style={{
          background: `radial-gradient(circle,${theme.glow}12 0%,transparent 65%)`,
        }}
      />
      {/* Cultural pattern */}
      <CulturalPattern
        type={theme.pattern}
        accent={theme.accent}
        opacity={theme.patternOpacity}
      />
      {/* Dot grid overlay */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.04]"
        aria-hidden
      >
        <defs>
          <pattern
            id="dotg"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dotg)" />
      </svg>
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,0.55) 100%)",
        }}
      />
    </div>
  );
}
