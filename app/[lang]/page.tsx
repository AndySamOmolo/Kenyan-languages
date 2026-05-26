"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { LANGUAGES, type NavItemId } from "@/data/languages";
import { HubBackground } from "@/components/HubBackground";
import { Sidebar } from "@/components/Sidebar";
import { TranslationBox } from "@/components/TranslationBox";
import { ContentPanel } from "@/components/ContentPanel";

const SIDEBAR_WIDTH = 250;

export default function LanguageHubPage() {
  const params = useParams();
  const router = useRouter();
  const langCode = params.lang as string;
  const lang = LANGUAGES.find((l) => l.code === langCode);

  const [active, setActive] = useState<NavItemId>("translate");
  const [drawer, setDrawer] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const fn = () => setMobile(window.innerWidth < 768);
    fn();
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  if (!lang) {
    return (
      <div className="flex items-center justify-center" style={{ minHeight: "100vh", background: "#030201", color: "white" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 20 }}>🤔</div>
          <h1 className="font-heading" style={{ fontSize: 28, fontWeight: "bold", marginBottom: 10 }}>
            Language not found
          </h1>
          <p style={{ color: "rgba(255,255,255,0.4)", marginBottom: 28 }}>
            The language &ldquo;{langCode}&rdquo; is not in our collection yet.
          </p>
          <button
            onClick={() => router.push("/")}
            style={{
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 10,
              padding: "14px 28px",
              color: "white",
              fontSize: 14,
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
          >
            ← Back to all languages
          </button>
        </div>
      </div>
    );
  }

  const { theme } = lang;

  return (
    <div className="font-body" style={{ minHeight: "100vh", position: "relative", color: "white" }}>
      <HubBackground lang={lang} />

      {/* Desktop sidebar */}
      {!mobile && (
        <div
          style={{
            position: "fixed",
            left: 0,
            top: 0,
            bottom: 0,
            zIndex: 20,
            overflowY: "auto",
            width: SIDEBAR_WIDTH,
            background: theme.sidebar,
            borderRight: `1px solid ${theme.border}`,
            backdropFilter: "blur(20px)",
          }}
        >
          <Sidebar
            lang={lang}
            active={active}
            setActive={setActive}
            onBack={() => router.push("/")}
          />
        </div>
      )}

      {/* Mobile header */}
      {mobile && (
        <div
          className="flex items-center"
          style={{
            position: "sticky",
            top: 0,
            zIndex: 30,
            gap: 12,
            padding: "14px 18px",
            background: `${theme.sidebar}F8`,
            borderBottom: `1px solid ${theme.border}`,
            backdropFilter: "blur(16px)",
          }}
        >
          <button
            onClick={() => router.push("/")}
            style={{
              background: "rgba(255,255,255,0.07)",
              borderRadius: 10,
              padding: "10px 14px",
              color: "rgba(255,255,255,0.6)",
              fontSize: 15,
              flexShrink: 0,
            }}
          >
            ←
          </button>
          <div className="flex items-center" style={{ gap: 10, flex: 1, minWidth: 0 }}>
            <span style={{ fontSize: 24, flexShrink: 0 }}>{lang.emoji}</span>
            <div style={{ minWidth: 0 }}>
              <div className="font-heading" style={{ fontSize: 17, fontWeight: "bold", color: "white", lineHeight: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {lang.native}
              </div>
              <div style={{ fontSize: 10, marginTop: 2, color: theme.accent }}>
                {lang.name}
              </div>
            </div>
          </div>
          <button
            onClick={() => setDrawer(true)}
            className="flex flex-col items-center justify-center"
            style={{
              background: "rgba(255,255,255,0.07)",
              borderRadius: 10,
              padding: "10px 12px",
              gap: 4,
              flexShrink: 0,
              border: `1px solid ${theme.border}`,
            }}
          >
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ height: 2, background: "white", borderRadius: 1, width: i === 1 ? 12 : 16 }} />
            ))}
          </button>
        </div>
      )}

      {/* Mobile drawer */}
      {mobile && drawer && (
        <>
          <div
            onClick={() => setDrawer(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.65)",
              zIndex: 40,
              backdropFilter: "blur(6px)",
            }}
          />
          <div
            style={{
              position: "fixed",
              left: 0,
              top: 0,
              bottom: 0,
              zIndex: 50,
              overflowY: "auto",
              width: 270,
              background: theme.sidebar,
              borderRight: `1px solid ${theme.border}`,
              animation: "lugha-slide-left 0.26s cubic-bezier(0.34, 1.1, 0.64, 1)",
            }}
          >
            <div className="flex justify-end" style={{ padding: "16px 18px", borderBottom: `1px solid ${theme.border}` }}>
              <button
                onClick={() => setDrawer(false)}
                style={{
                  background: "rgba(255,255,255,0.07)",
                  borderRadius: 8,
                  padding: "8px 14px",
                  color: "rgba(255,255,255,0.55)",
                  fontSize: 14,
                }}
              >
                ✕
              </button>
            </div>
            <Sidebar
              lang={lang}
              active={active}
              setActive={setActive}
              onBack={() => router.push("/")}
              onClose={() => setDrawer(false)}
            />
          </div>
        </>
      )}

      {/* Main content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          marginLeft: mobile ? 0 : SIDEBAR_WIDTH,
          padding: mobile ? "24px 20px 60px" : "48px 48px 60px",
        }}
      >
        {active === "translate" ? (
          <TranslationBox lang={lang} />
        ) : (
          <ContentPanel id={active} lang={lang} />
        )}
      </div>
    </div>
  );
}
