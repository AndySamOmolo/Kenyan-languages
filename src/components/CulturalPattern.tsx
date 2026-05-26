"use client";

import { useId } from "react";

interface CulturalPatternProps {
  type: string;
  accent: string;
  opacity?: number;
}

/**
 * SVG-based cultural patterns that represent each Kenyan language's
 * geographic and cultural identity. Each pattern is unique and renders
 * as a repeating tile.
 */
export function CulturalPattern({
  type,
  accent,
  opacity = 0.13,
}: CulturalPatternProps) {
  const reactId = useId();
  const id = `pat${reactId.replace(/:/g, "")}`;


  const patterns: Record<string, React.ReactNode> = {
    coastal: (
      <>
        <defs>
          <pattern
            id={id}
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 40 Q20 15 40 40 Q60 65 80 40"
              fill="none"
              stroke={accent}
              strokeWidth="1.5"
            />
            <path
              d="M0 60 Q20 35 40 60 Q60 85 80 60"
              fill="none"
              stroke={accent}
              strokeWidth="0.8"
              opacity="0.5"
            />
            <circle cx="40" cy="20" r="3" fill={accent} opacity="0.5" />
            <circle cx="10" cy="10" r="1.5" fill={accent} opacity="0.3" />
            <circle cx="70" cy="70" r="1.5" fill={accent} opacity="0.3" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </>
    ),
    highlands: (
      <>
        <defs>
          <pattern
            id={id}
            width="90"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <polygon
              points="45,5 88,78 2,78"
              fill="none"
              stroke={accent}
              strokeWidth="1.4"
            />
            <polygon
              points="45,22 72,78 18,78"
              fill={accent}
              opacity="0.07"
            />
            <line
              x1="45"
              y1="5"
              x2="45"
              y2="78"
              stroke={accent}
              strokeWidth="0.6"
              opacity="0.3"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </>
    ),
    lake: (
      <>
        <defs>
          <pattern
            id={id}
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke={accent}
              strokeWidth="1.2"
            />
            <circle
              cx="32"
              cy="32"
              r="18"
              fill="none"
              stroke={accent}
              strokeWidth="0.8"
            />
            <circle
              cx="32"
              cy="32"
              r="8"
              fill="none"
              stroke={accent}
              strokeWidth="0.6"
            />
            <circle cx="32" cy="32" r="3" fill={accent} opacity="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </>
    ),
    savannah: (
      <>
        <defs>
          <pattern
            id={id}
            width="70"
            height="70"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="35"
              x2="70"
              y2="35"
              stroke={accent}
              strokeWidth="0.9"
              strokeDasharray="4,10"
            />
            <line
              x1="35"
              y1="0"
              x2="35"
              y2="70"
              stroke={accent}
              strokeWidth="0.9"
              strokeDasharray="4,10"
            />
            <rect
              x="28"
              y="28"
              width="14"
              height="14"
              fill="none"
              stroke={accent}
              strokeWidth="1.1"
              transform="rotate(45,35,35)"
            />
            <circle cx="35" cy="35" r="3" fill={accent} opacity="0.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </>
    ),
    valley: (
      <>
        <defs>
          <pattern
            id={id}
            width="70"
            height="65"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 65 L35 3 L70 65"
              fill="none"
              stroke={accent}
              strokeWidth="1.4"
            />
            <path d="M14 65 L35 28 L56 65" fill={accent} opacity="0.09" />
            <line
              x1="35"
              y1="3"
              x2="35"
              y2="65"
              stroke={accent}
              strokeWidth="0.5"
              opacity="0.3"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </>
    ),
    forest: (
      <>
        <defs>
          <pattern
            id={id}
            width="55"
            height="68"
            patternUnits="userSpaceOnUse"
          >
            <ellipse
              cx="27"
              cy="26"
              rx="19"
              ry="23"
              fill="none"
              stroke={accent}
              strokeWidth="1.2"
            />
            <ellipse
              cx="27"
              cy="22"
              rx="12"
              ry="15"
              fill={accent}
              opacity="0.06"
            />
            <line
              x1="27"
              y1="49"
              x2="27"
              y2="68"
              stroke={accent}
              strokeWidth="1.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </>
    ),
    mist: (
      <>
        <defs>
          <pattern
            id={id}
            width="90"
            height="45"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 22 Q22 5 45 22 Q68 39 90 22"
              fill="none"
              stroke={accent}
              strokeWidth="1.3"
            />
            <path
              d="M0 38 Q22 21 45 38 Q68 55 90 38"
              fill="none"
              stroke={accent}
              strokeWidth="0.7"
              opacity="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </>
    ),
    desert: (
      <>
        <defs>
          <pattern
            id={id}
            width="65"
            height="65"
            patternUnits="userSpaceOnUse"
          >
            <polygon
              points="32,3 60,18 60,47 32,62 4,47 4,18"
              fill="none"
              stroke={accent}
              strokeWidth="1.2"
            />
            <polygon
              points="32,16 46,24 46,41 32,49 18,41 18,24"
              fill="none"
              stroke={accent}
              strokeWidth="0.7"
            />
            <circle cx="32" cy="32" r="3" fill={accent} opacity="0.25" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </>
    ),
    maasai: (
      <>
        <defs>
          <pattern
            id={id}
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="30"
              cy="30"
              r="25"
              fill="none"
              stroke={accent}
              strokeWidth="1.2"
            />
            <circle
              cx="30"
              cy="30"
              r="16"
              fill="none"
              stroke={accent}
              strokeWidth="0.8"
            />
            <circle cx="30" cy="5" r="2.5" fill={accent} opacity="0.6" />
            <circle cx="55" cy="30" r="2.5" fill={accent} opacity="0.6" />
            <circle cx="30" cy="55" r="2.5" fill={accent} opacity="0.6" />
            <circle cx="5" cy="30" r="2.5" fill={accent} opacity="0.6" />
            <circle cx="48" cy="12" r="1.5" fill={accent} opacity="0.4" />
            <circle cx="48" cy="48" r="1.5" fill={accent} opacity="0.4" />
            <circle cx="12" cy="48" r="1.5" fill={accent} opacity="0.4" />
            <circle cx="12" cy="12" r="1.5" fill={accent} opacity="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </>
    ),
    borana: (
      <>
        <defs>
          <pattern
            id={id}
            width="75"
            height="75"
            patternUnits="userSpaceOnUse"
          >
            <rect
              x="5"
              y="5"
              width="65"
              height="65"
              fill="none"
              stroke={accent}
              strokeWidth="1"
            />
            <line
              x1="5"
              y1="37"
              x2="70"
              y2="37"
              stroke={accent}
              strokeWidth="0.7"
              strokeDasharray="5,8"
            />
            <line
              x1="37"
              y1="5"
              x2="37"
              y2="70"
              stroke={accent}
              strokeWidth="0.7"
              strokeDasharray="5,8"
            />
            <circle
              cx="37"
              cy="37"
              r="8"
              fill="none"
              stroke={accent}
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </>
    ),
    turkana: (
      <>
        <defs>
          <pattern
            id={id}
            width="55"
            height="55"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M5 50 L27 5 L50 50"
              fill="none"
              stroke={accent}
              strokeWidth="1"
            />
            <line
              x1="5"
              y1="32"
              x2="50"
              y2="32"
              stroke={accent}
              strokeWidth="0.7"
            />
            <line
              x1="14"
              y1="50"
              x2="27"
              y2="22"
              stroke={accent}
              strokeWidth="0.5"
              opacity="0.4"
            />
            <line
              x1="40"
              y1="50"
              x2="27"
              y2="22"
              stroke={accent}
              strokeWidth="0.5"
              opacity="0.4"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </>
    ),
  };

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity }}
      aria-hidden
    >
      {patterns[type] ?? patterns["coastal"]}
    </svg>
  );
}
