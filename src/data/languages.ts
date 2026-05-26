// ── Language Definitions (12 total) ──────────────────────────────────────
// Each language has its own cultural theme, color palette, and metadata.
// Theme colors are carefully chosen to evoke the cultural/geographic identity.

export interface LanguageTheme {
  bg: [string, string, string, string];
  accent: string;
  text: string;
  muted: string;
  border: string;
  glow: string;
  pattern: string;
  patternOpacity: number;
  sidebar: string;
}

export interface Language {
  code: string;
  name: string;
  native: string;
  region: string;
  speakers: string;
  greeting: string;
  greetingMeaning: string;
  tagline: string;
  emoji: string;
  icon: string;
  theme: LanguageTheme;
}

export const LANGUAGES: Language[] = [
  {
    code: "sw",
    name: "Swahili",
    native: "Kiswahili",
    region: "National · Coast",
    speakers: "50M+",
    greeting: "Habari?",
    greetingMeaning: "How are you?",
    tagline: "The ocean tongue of East Africa",
    emoji: "🌊",
    icon: "⛵",
    theme: {
      bg: ["#04111F", "#0B2D52", "#082240", "#05192E"],
      accent: "#C9A84C",
      text: "#E8D5A3",
      muted: "rgba(232,213,163,0.45)",
      border: "rgba(201,168,76,0.18)",
      glow: "#C9A84C",
      pattern: "coastal",
      patternOpacity: 0.13,
      sidebar: "#040E1A",
    },
  },
  {
    code: "ki",
    name: "Kikuyu",
    native: "Gĩkũyũ",
    region: "Central · Mt. Kenya",
    speakers: "8M+",
    greeting: "Wĩ mwega?",
    greetingMeaning: "Are you well?",
    tagline: "Voice of the highland forests",
    emoji: "🌿",
    icon: "🏔️",
    theme: {
      bg: ["#060F03", "#102208", "#0A1B05", "#07140A"],
      accent: "#7BC944",
      text: "#C4E8A0",
      muted: "rgba(196,232,160,0.45)",
      border: "rgba(123,201,68,0.18)",
      glow: "#7BC944",
      pattern: "highlands",
      patternOpacity: 0.14,
      sidebar: "#050D03",
    },
  },
  {
    code: "luo",
    name: "Luo",
    native: "Dholuo",
    region: "Nyanza · Lake Victoria",
    speakers: "4M+",
    greeting: "Misawa?",
    greetingMeaning: "Hello!",
    tagline: "Songs of the great lake shores",
    emoji: "🌅",
    icon: "🐟",
    theme: {
      bg: ["#030C17", "#0B2B44", "#071E33", "#041427"],
      accent: "#E8892A",
      text: "#B8DCF0",
      muted: "rgba(184,220,240,0.45)",
      border: "rgba(232,137,42,0.18)",
      glow: "#E8892A",
      pattern: "lake",
      patternOpacity: 0.13,
      sidebar: "#030A14",
    },
  },
  {
    code: "kam",
    name: "Kamba",
    native: "Kikamba",
    region: "Eastern · Ukambani",
    speakers: "4M+",
    greeting: "Ũvoo waku?",
    greetingMeaning: "How is your health?",
    tagline: "Crafted words of the eastern lands",
    emoji: "🌾",
    icon: "🪘",
    theme: {
      bg: ["#160804", "#4A1C08", "#2E1005", "#1E0B03"],
      accent: "#E8B84C",
      text: "#F0D4A8",
      muted: "rgba(240,212,168,0.45)",
      border: "rgba(232,184,76,0.18)",
      glow: "#E8B84C",
      pattern: "savannah",
      patternOpacity: 0.14,
      sidebar: "#110604",
    },
  },
  {
    code: "kal",
    name: "Kalenjin",
    native: "Nandi",
    region: "Rift Valley · Highlands",
    speakers: "5M+",
    greeting: "Chamgei!",
    greetingMeaning: "Hello!",
    tagline: "Language of the valley runners",
    emoji: "⛰️",
    icon: "🏃",
    theme: {
      bg: ["#0A0417", "#2C1050", "#18072E", "#100524"],
      accent: "#9CCC4A",
      text: "#D4B8F0",
      muted: "rgba(212,184,240,0.45)",
      border: "rgba(156,204,74,0.18)",
      glow: "#9CCC4A",
      pattern: "valley",
      patternOpacity: 0.14,
      sidebar: "#080314",
    },
  },
  {
    code: "luh",
    name: "Luhya",
    native: "Kiluhya",
    region: "Western · Kakamega",
    speakers: "6M+",
    greeting: "Olio orie?",
    greetingMeaning: "How are you?",
    tagline: "Warmth from the western forests",
    emoji: "🍃",
    icon: "🌳",
    theme: {
      bg: ["#030A03", "#0D3610", "#061F07", "#041404"],
      accent: "#FFB300",
      text: "#C8EAC8",
      muted: "rgba(200,234,200,0.45)",
      border: "rgba(255,179,0,0.18)",
      glow: "#FFB300",
      pattern: "forest",
      patternOpacity: 0.14,
      sidebar: "#030803",
    },
  },
  {
    code: "mer",
    name: "Meru",
    native: "Kimeru",
    region: "Eastern · Mt. Kenya Forest",
    speakers: "2M+",
    greeting: "Ūgūa?",
    greetingMeaning: "How are you?",
    tagline: "Misty language of forest slopes",
    emoji: "🗻",
    icon: "🌫️",
    theme: {
      bg: ["#030E18", "#093040", "#051E2C", "#031422"],
      accent: "#4CC494",
      text: "#B0D8D0",
      muted: "rgba(176,216,208,0.45)",
      border: "rgba(76,196,148,0.18)",
      glow: "#4CC494",
      pattern: "mist",
      patternOpacity: 0.12,
      sidebar: "#020C14",
    },
  },
  {
    code: "som",
    name: "Somali",
    native: "Soomaali",
    region: "North Eastern · Arid",
    speakers: "2M+",
    greeting: "Nabad miyaa?",
    greetingMeaning: "Is there peace?",
    tagline: "Desert poetry under open skies",
    emoji: "🌙",
    icon: "🐪",
    theme: {
      bg: ["#0E0703", "#341804", "#201002", "#170B02"],
      accent: "#4FC3F7",
      text: "#F5DEB3",
      muted: "rgba(245,222,179,0.45)",
      border: "rgba(79,195,247,0.18)",
      glow: "#4FC3F7",
      pattern: "desert",
      patternOpacity: 0.15,
      sidebar: "#0B0502",
    },
  },
  {
    code: "maa",
    name: "Maasai",
    native: "Maa",
    region: "Rift Valley · Southern",
    speakers: "1M+",
    greeting: "Sopa!",
    greetingMeaning: "Hello! (to one)",
    tagline: "Ancient voice of the plains warrior",
    emoji: "🦁",
    icon: "🛡️",
    theme: {
      bg: ["#1A0303", "#4A0A0A", "#2E0606", "#1E0404"],
      accent: "#4A9EE8",
      text: "#F0C8C8",
      muted: "rgba(240,200,200,0.45)",
      border: "rgba(74,158,232,0.18)",
      glow: "#E85A4A",
      pattern: "maasai",
      patternOpacity: 0.15,
      sidebar: "#140202",
    },
  },
  {
    code: "bor",
    name: "Borana",
    native: "Afaan Boorana",
    region: "Northern · Arid Lands",
    speakers: "1M+",
    greeting: "Akkam?",
    greetingMeaning: "How are you?",
    tagline: "Pastoral poetry of the northern plains",
    emoji: "🐃",
    icon: "🌵",
    theme: {
      bg: ["#0F0C04", "#2E2308", "#1E1706", "#150F03"],
      accent: "#E8A84C",
      text: "#F0E0A0",
      muted: "rgba(240,224,160,0.45)",
      border: "rgba(232,168,76,0.18)",
      glow: "#E8A84C",
      pattern: "borana",
      patternOpacity: 0.13,
      sidebar: "#0C0A03",
    },
  },
  {
    code: "gir",
    name: "Giriama",
    native: "Kigiriama",
    region: "Coastal · Kilifi",
    speakers: "1M+",
    greeting: "Huyoo!",
    greetingMeaning: "Hello!",
    tagline: "Coastal melodies of the Mijikenda",
    emoji: "🌴",
    icon: "🪸",
    theme: {
      bg: ["#031415", "#063C3E", "#042628", "#031A1C"],
      accent: "#F4A340",
      text: "#B0E8E8",
      muted: "rgba(176,232,232,0.45)",
      border: "rgba(244,163,64,0.18)",
      glow: "#4CC8C8",
      pattern: "coastal",
      patternOpacity: 0.13,
      sidebar: "#021010",
    },
  },
  {
    code: "tur",
    name: "Turkana",
    native: "Ng'aturkana",
    region: "Northwestern · Lake Turkana",
    speakers: "1M+",
    greeting: "Ejok!",
    greetingMeaning: "It is well!",
    tagline: "Resilient voice of the Jade Sea shores",
    emoji: "🪨",
    icon: "🎣",
    theme: {
      bg: ["#100804", "#30190A", "#1E1006", "#140B04"],
      accent: "#4EC4B0",
      text: "#F0D4B0",
      muted: "rgba(240,212,176,0.45)",
      border: "rgba(78,196,176,0.18)",
      glow: "#4EC4B0",
      pattern: "turkana",
      patternOpacity: 0.13,
      sidebar: "#0D0603",
    },
  },
];

// Helper to find a language by code
export function getLanguageByCode(code: string): Language | undefined {
  return LANGUAGES.find((l) => l.code === code);
}

// All language codes
export const LANGUAGE_CODES = LANGUAGES.map((l) => l.code);

// Map of URL slugs to language codes (for SEO-friendly URLs)
export const LANG_SLUGS: Record<string, string> = {
  swahili: "sw",
  kikuyu: "ki",
  luo: "luo",
  kamba: "kam",
  kalenjin: "kal",
  luhya: "luh",
  meru: "mer",
  somali: "som",
  maasai: "maa",
  borana: "bor",
  giriama: "gir",
  turkana: "tur",
};

// Reverse mapping: code -> slug
export const CODE_TO_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(LANG_SLUGS).map(([slug, code]) => [code, slug])
);

// Common phrases for the quick-translate buttons
export const COMMON_PHRASES = [
  "Hello, how are you?",
  "Good morning",
  "Thank you very much",
  "Where is the market?",
  "What is your name?",
  "Safe travels",
  "I love Kenya",
  "Welcome home",
  "Peace be upon you",
  "How much does this cost?",
];

// Navigation items for the language hub sidebar
export const NAV_ITEMS = [
  { id: "translate", label: "Translate", icon: "⌨️" },
  { id: "lessons", label: "Lessons", icon: "📖" },
  { id: "flashcards", label: "Flashcards", icon: "🃏" },
  { id: "culture", label: "Culture", icon: "🪔" },
] as const;

export type NavItemId = (typeof NAV_ITEMS)[number]["id"];
