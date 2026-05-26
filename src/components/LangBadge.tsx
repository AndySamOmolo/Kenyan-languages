"use client";

interface LangBadgeProps {
  code: string;
  native: string;
  accent: string;
  size?: "sm" | "lg";
}

export function LangBadge({
  code,
  native,
  accent,
  size = "sm",
}: LangBadgeProps) {
  const isEn = code === "en";
  const fontSize = size === "sm" ? 10 : 12;

  return (
    <div className="flex items-center gap-1.5">
      {isEn ? (
        <svg
          width="22"
          height="14"
          viewBox="0 0 22 14"
          className="rounded-[3px] shrink-0"
        >
          <rect width="22" height="14" fill="#012169" />
          <path d="M0 0L22 14M22 0L0 14" stroke="white" strokeWidth="3" />
          <path d="M0 0L22 14M22 0L0 14" stroke="#C8102E" strokeWidth="1.5" />
          <rect x="9" width="4" height="14" fill="white" />
          <rect y="5" width="22" height="4" fill="white" />
          <rect x="10" width="2" height="14" fill="#C8102E" />
          <rect y="6" width="22" height="2" fill="#C8102E" />
        </svg>
      ) : (
        <div
          className="w-[22px] h-[14px] rounded-[3px] flex items-center justify-center text-[9px] font-bold tracking-[0.5px] shrink-0"
          style={{
            background: `${accent}30`,
            border: `1px solid ${accent}50`,
            color: accent,
          }}
        >
          {code.toUpperCase().slice(0, 3)}
        </div>
      )}
      <span
        className="tracking-[2px] uppercase font-medium"
        style={{
          fontSize,
          color: isEn ? "rgba(255,255,255,0.5)" : accent,
        }}
      >
        {isEn ? "English" : native}
      </span>
    </div>
  );
}
