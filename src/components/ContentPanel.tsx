"use client";

import type { Language } from "@/data/languages";

interface ContentPanelProps {
  id: "lessons" | "flashcards" | "culture";
  lang: Language;
}

const LESSONS = [
  ["Greetings", "👋", "Beginner"],
  ["Numbers", "🔢", "Beginner"],
  ["Food & Drink", "🍛", "Beginner"],
  ["Family", "👨‍👩‍👧", "Beginner"],
  ["Grammar", "📖", "Intermediate"],
  ["Verbs", "🗣️", "Intermediate"],
  ["Travel", "✈️", "Intermediate"],
  ["Proverbs", "🪔", "Advanced"],
] as const;

const FLASHCARD_DECKS = [
  ["Daily Phrases", "30 cards", "8 due", "👋"],
  ["Numbers 1–100", "100 cards", "0 due", "🔢"],
  ["Food Vocab", "45 cards", "5 due", "🍛"],
  ["Verb Forms", "60 cards", "12 due", "🗣️"],
] as const;

export function ContentPanel({ id, lang }: ContentPanelProps) {
  const { theme } = lang;

  if (id === "lessons") {
    return (
      <div style={{ width: "100%", maxWidth: 720 }}>
        <h2 className="font-heading" style={{ fontSize: 28, fontWeight: "bold", color: "white", marginBottom: 6 }}>
          {lang.name} Lessons
        </h2>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.32)", marginBottom: 24 }}>
          Structured learning — beginner to advanced
        </p>
        <div
          className="grid"
          style={{ gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}
        >
          {LESSONS.map(([title, icon, level], i) => (
            <div
              key={i}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: 16,
                padding: "20px 18px",
                cursor: "pointer",
                transition: "all 0.2s",
                border: `1.5px solid ${theme.border}`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${theme.accent}55`;
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = theme.border;
                e.currentTarget.style.transform = "none";
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
              <div style={{ fontSize: 14, fontWeight: 500, color: "white", lineHeight: 1.4 }}>
                {title}
              </div>
              <div style={{ fontSize: 11, marginTop: 6, color: theme.accent, letterSpacing: "0.5px" }}>
                {level}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "flashcards") {
    return (
      <div style={{ width: "100%", maxWidth: 720 }}>
        <h2 className="font-heading" style={{ fontSize: 28, fontWeight: "bold", color: "white", marginBottom: 6 }}>
          Flashcard Decks
        </h2>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.32)", marginBottom: 24 }}>
          Spaced repetition for lasting vocabulary
        </p>
        {FLASHCARD_DECKS.map(([title, count, due, icon], i) => (
          <div
            key={i}
            className="flex items-center justify-between"
            style={{
              background: "rgba(255,255,255,0.05)",
              borderRadius: 16,
              padding: "18px 22px",
              marginBottom: 10,
              cursor: "pointer",
              transition: "all 0.2s",
              border: `1.5px solid ${theme.border}`,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${theme.accent}45`; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = theme.border; }}
          >
            <div className="flex items-center" style={{ gap: 14 }}>
              <span style={{ fontSize: 26 }}>{icon}</span>
              <div>
                <div style={{ color: "white", fontSize: 15, fontWeight: 500 }}>{title}</div>
                <div style={{ color: "rgba(255,255,255,0.32)", fontSize: 12, marginTop: 3 }}>
                  {count} ·{" "}
                  <span style={{ color: due === "0 due" ? "rgba(255,255,255,0.2)" : theme.accent }}>
                    {due}
                  </span>
                </div>
              </div>
            </div>
            <div
              className="font-bold shrink-0"
              style={{
                fontSize: 12,
                padding: "10px 20px",
                borderRadius: 10,
                background: theme.accent,
                color: "#050302",
              }}
            >
              Study
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (id === "culture") {
    return (
      <div style={{ width: "100%", maxWidth: 720 }}>
        <h2 className="font-heading" style={{ fontSize: 28, fontWeight: "bold", color: "white", marginBottom: 6 }}>
          Culture & Heritage
        </h2>
        <p className="italic" style={{ fontSize: 13, color: "rgba(255,255,255,0.32)", marginBottom: 24 }}>
          {lang.tagline}
        </p>
        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            borderRadius: 20,
            padding: "28px",
            border: `1.5px solid ${theme.border}`,
          }}
        >
          <div style={{ fontSize: 44, marginBottom: 16 }}>
            {lang.icon} {lang.emoji}
          </div>
          <div style={{ fontSize: 15, lineHeight: 1.9, opacity: 0.85, color: theme.text }}>
            <strong style={{ color: "white" }}>{lang.name}</strong> is spoken
            across {lang.region} by over{" "}
            <strong style={{ color: theme.accent }}>{lang.speakers}</strong>{" "}
            speakers who carry rich oral tradition, poetry, and communal wisdom
            passed across generations.
          </div>
          <div
            style={{
              marginTop: 22,
              padding: "16px 20px",
              borderLeft: `3px solid ${theme.accent}`,
              borderRadius: "0 12px 12px 0",
              background: `${theme.accent}08`,
            }}
          >
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.28)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>
              Greeting
            </div>
            <div className="font-heading italic" style={{ fontSize: 22, color: "white" }}>
              &ldquo;{lang.greeting}&rdquo;
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.38)", marginTop: 6 }}>
              {lang.greetingMeaning}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
