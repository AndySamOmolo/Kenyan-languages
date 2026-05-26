"use client";

import type { Language, NavItemId } from "@/data/languages";
import { NAV_ITEMS } from "@/data/languages";

interface SidebarProps {
  lang: Language;
  active: NavItemId;
  setActive: (id: NavItemId) => void;
  onBack: () => void;
  onClose?: () => void;
}

export function Sidebar({
  lang,
  active,
  setActive,
  onBack,
  onClose,
}: SidebarProps) {
  const { theme } = lang;

  return (
    <div className="flex flex-col" style={{ height: "100%", paddingBottom: 28 }}>
      {/* Back button */}
      <div style={{ padding: "20px 18px", borderBottom: `1px solid ${theme.border}` }}>
        <button
          onClick={onBack}
          className="flex items-center justify-center"
          style={{
            gap: 6,
            width: "100%",
            padding: "12px 14px",
            borderRadius: 10,
            fontSize: 13,
            color: "rgba(255,255,255,0.5)",
            background: "rgba(255,255,255,0.05)",
            border: `1px solid ${theme.border}`,
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "white";
            e.currentTarget.style.background = "rgba(255,255,255,0.09)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "rgba(255,255,255,0.5)";
            e.currentTarget.style.background = "rgba(255,255,255,0.05)";
          }}
        >
          ← All Languages
        </button>
      </div>

      {/* Language info */}
      <div style={{ padding: "24px 18px", borderBottom: `1px solid ${theme.border}` }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>{lang.emoji}</div>
        <div className="font-heading" style={{ fontSize: 24, fontWeight: "bold", color: "white", lineHeight: 1.1 }}>
          {lang.native}
        </div>
        <div style={{ fontSize: 13, marginTop: 4, color: theme.accent }}>
          {lang.name}
        </div>

        {/* Greeting card */}
        <div
          style={{
            marginTop: 16,
            padding: "14px 16px",
            background: "rgba(255,255,255,0.05)",
            borderRadius: 12,
            border: `1px solid ${theme.border}`,
          }}
        >
          <div className="font-heading italic" style={{ fontSize: 18, color: "white" }}>
            &ldquo;{lang.greeting}&rdquo;
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.32)", marginTop: 4 }}>
            {lang.greetingMeaning}
          </div>
        </div>

        {/* Region & speakers */}
        <div style={{ marginTop: 12, fontSize: 11, color: "rgba(255,255,255,0.28)", lineHeight: 1.8 }}>
          📍 {lang.region} &nbsp;·&nbsp; 👥 {lang.speakers}
        </div>
      </div>

      {/* Navigation items */}
      <div style={{ padding: "14px 10px", flex: 1 }}>
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActive(item.id);
                if (onClose) onClose();
              }}
              className="flex items-center"
              style={{
                gap: 12,
                width: "100%",
                borderRadius: 12,
                padding: "14px 16px",
                marginBottom: 4,
                textAlign: "left",
                fontSize: 14,
                fontWeight: isActive ? 600 : 400,
                color: isActive ? "white" : "rgba(255,255,255,0.45)",
                background: isActive ? `${theme.accent}16` : "transparent",
                border: isActive
                  ? `1px solid ${theme.accent}30`
                  : "1px solid transparent",
                transition: "all 0.18s",
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.color = "rgba(255,255,255,0.75)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "rgba(255,255,255,0.45)";
                }
              }}
            >
              <span style={{ fontSize: 18 }}>{item.icon}</span>
              <span>{item.label}</span>
              {isActive && (
                <span
                  style={{
                    marginLeft: "auto",
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: theme.accent,
                    flexShrink: 0,
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tagline footer */}
      <div style={{ paddingTop: 16, paddingLeft: 18, paddingRight: 18, borderTop: `1px solid ${theme.border}` }}>
        <div className="italic" style={{ fontSize: 12, color: "rgba(255,255,255,0.18)", lineHeight: 1.7 }}>
          &ldquo;{lang.tagline}&rdquo;
        </div>
      </div>
    </div>
  );
}
