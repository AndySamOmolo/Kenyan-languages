"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LANGUAGES } from "@/data/languages";
import { SelectionBackground } from "@/components/SelectionBackground";
import { LughaLogomark } from "@/components/LughaLogomark";
import { CulturalPattern } from "@/components/CulturalPattern";

export default function HomePage() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setTimeout(() => setMounted(true), 80);
  }, []);

  return (
    <div className="min-h-screen font-body relative text-white">
      <SelectionBackground />

      {/* ── Header ── */}
      <header
        className="relative z-10 flex items-center justify-between transition-all duration-[600ms] ease-out"
        style={{
          padding: "28px 40px 0",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "none" : "translateY(-14px)",
        }}
      >
        <div className="flex items-center gap-4">
          <LughaLogomark size={48} />
          <div>
            <div className="font-heading text-[32px] font-black text-white tracking-[-1px] leading-none">
              Lugha
            </div>
            <div className="text-[10px] text-white/35 tracking-[3px] uppercase mt-1">
              Kenyan Languages
            </div>
          </div>
        </div>
        <div
          className="rounded-full text-[11px] text-white/40 tracking-wider whitespace-nowrap"
          style={{
            padding: "8px 18px",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          🇰🇪 {LANGUAGES.length} Languages
        </div>
      </header>

      {/* ── Hero ── */}
      <div
        className="relative z-10 transition-all duration-700 ease-out"
        style={{
          padding: "32px 40px 36px",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "none" : "translateY(14px)",
          transitionDelay: "0.12s",
        }}
      >
        <div className="text-[11px] text-white/25 tracking-[4px] uppercase mb-4">
          Choose your language
        </div>
        <h1 className="font-heading text-[clamp(32px,5.5vw,60px)] font-black leading-[1.06] tracking-[-1.5px] text-white max-w-[600px]">
          Every language carries
          <br />
          <em
            className="text-transparent not-italic"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.22)" }}
          >
            a world
          </em>{" "}
          within it.
        </h1>
        <p className="mt-4 text-[15px] text-white/30 font-light leading-[1.8] max-w-[420px]">
          Select a language to translate, study grammar, and build vocabulary —
          each in its own cultural world.
        </p>
      </div>

      {/* ── Language grid ── */}
      <div
        className="relative z-10 grid gap-4"
        style={{
          padding: "0 40px 60px",
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        }}
      >
        {LANGUAGES.map((lang, i) => {
          const [c1, c2, c3] = lang.theme.bg;
          const isHovered = hovered === lang.code;

          return (
            <div
              key={lang.code}
              className="language-card"
              style={{
                background: `linear-gradient(145deg,${c1},${c2} 55%,${c3})`,
                boxShadow: isHovered
                  ? `0 18px 50px ${lang.theme.glow}30,0 0 0 1.5px ${lang.theme.accent}40`
                  : "0 4px 24px rgba(0,0,0,0.55)",
                animation: "lugha-card-in 0.5s ease both",
                animationDelay: `${i * 0.055 + 0.25}s`,
              }}
              onMouseEnter={() => setHovered(lang.code)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => router.push(`/${lang.code}`)}
            >
              {/* Pattern overlay */}
              <div className="absolute inset-0 overflow-hidden">
                <CulturalPattern
                  type={lang.theme.pattern}
                  accent={lang.theme.accent}
                  opacity={lang.theme.patternOpacity}
                />
                <div
                  className="absolute pointer-events-none"
                  style={{
                    top: "-30%",
                    right: "-20%",
                    width: "70%",
                    height: "70%",
                    background: `radial-gradient(circle,${lang.theme.glow}20,transparent 70%)`,
                  }}
                />
              </div>

              {/* Card content */}
              <div className="relative z-[2]" style={{ padding: "22px 20px" }}>
                {/* Top row */}
                <div className="flex justify-between items-start" style={{ marginBottom: 16 }}>
                  <span style={{ fontSize: 30 }}>{lang.emoji}</span>
                  <div
                    className="rounded-full text-white/40 tracking-wider uppercase whitespace-nowrap"
                    style={{
                      padding: "3px 10px",
                      fontSize: 10,
                      background: "rgba(255,255,255,0.07)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    {lang.speakers}
                  </div>
                </div>

                {/* Language name */}
                <div className="font-heading text-[22px] font-black text-white tracking-[-0.4px] leading-[1.05]">
                  {lang.native}
                </div>
                <div
                  className="font-light"
                  style={{ color: lang.theme.accent, fontSize: 12, marginTop: 4 }}
                >
                  {lang.name}
                </div>

                {/* Divider */}
                <div style={{ height: 1, background: "rgba(255,255,255,0.07)", margin: "14px 0" }} />

                {/* Greeting */}
                <div
                  className="italic"
                  style={{ color: lang.theme.text, fontSize: 14, opacity: 0.9, marginBottom: 3, lineHeight: 1.3 }}
                >
                  &ldquo;{lang.greeting}&rdquo;
                </div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.27)", letterSpacing: 0.2 }}>
                  {lang.greetingMeaning}
                </div>

                {/* Bottom row */}
                <div className="flex items-center justify-between" style={{ marginTop: 16 }}>
                  <div
                    className="overflow-hidden text-ellipsis whitespace-nowrap"
                    style={{ fontSize: 10, color: "rgba(255,255,255,0.22)", maxWidth: "55%" }}
                  >
                    📍 {lang.region.split("·")[0].trim()}
                  </div>
                  <div
                    className="font-bold shrink-0 whitespace-nowrap rounded-lg transition-transform duration-200"
                    style={{
                      padding: "8px 16px",
                      fontSize: 12,
                      background: lang.theme.accent,
                      color: "#040302",
                      transform: isHovered ? "scale(1.07)" : "scale(1)",
                    }}
                  >
                    Explore →
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
