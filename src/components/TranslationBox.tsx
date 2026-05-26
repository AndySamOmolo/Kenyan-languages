"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { LangBadge } from "./LangBadge";
import type { Language } from "@/data/languages";
import { COMMON_PHRASES } from "@/data/languages";

interface TranslationResult {
  translation: string;
  romanized?: string;
  partOfSpeech?: string;
  example_en?: string;
  example_tr?: string;
  note?: string;
  alternatives?: string[];
}

type TranslationStatus = "idle" | "waiting" | "loading" | "done" | "error";

interface TranslationBoxProps {
  lang: Language;
}

export function TranslationBox({ lang }: TranslationBoxProps) {
  const { theme } = lang;
  const [input, setInput] = useState("");
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [status, setStatus] = useState<TranslationStatus>("idle");
  const [copied, setCopied] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const t = setInterval(
      () => setPhraseIdx((i) => (i + 1) % COMMON_PHRASES.length),
      3000
    );
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (abortRef.current) abortRef.current.abort();

    if (!input.trim() || input.trim().length < 2) {
      setResult(null);
      setStatus("idle");
      return;
    }

    setStatus("waiting");
    timerRef.current = setTimeout(() => doTranslate(input), 650);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input, lang.code]);

  const doTranslate = async (text: string) => {
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    setStatus("loading");
    setResult(null);
    setShowExample(false);

    try {
      const res = await fetch(
        `/api/translate?q=${encodeURIComponent(text)}&to=${lang.code}`,
        { signal: ctrl.signal }
      );
      const data = await res.json();

      if (data.type === "not_found") {
        setResult({
          translation: "Translation not found",
          note: "This word hasn't been added to our dictionary yet. Try a common word or phrase.",
        });
        setStatus("done");
        return;
      }

      const entry = data.result;
      setResult({
        translation: entry.translation,
        romanized: entry.romanized || undefined,
        partOfSpeech: entry.part_of_speech || entry.partOfSpeech || undefined,
        example_en: entry.example_en || undefined,
        example_tr: entry.example_tr || undefined,
        note: entry.note || undefined,
        alternatives: entry.alternatives || undefined,
      });
      setStatus("done");
    } catch (e: unknown) {
      if (e instanceof Error && e.name === "AbortError") return;
      setStatus("error");
    }
  };

  const copy = useCallback(() => {
    if (result?.translation) {
      navigator.clipboard.writeText(result.translation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [result]);

  const clear = useCallback(() => {
    setInput("");
    setResult(null);
    setStatus("idle");
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  return (
    <div style={{ width: "100%", maxWidth: 720 }}>
      {/* Main card */}
      <div
        style={{
          borderRadius: 22,
          overflow: "hidden",
          backdropFilter: "blur(20px)",
          border: `1px solid ${theme.border}`,
          background: "rgba(0,0,0,0.35)",
          boxShadow: `0 0 0 1px ${theme.border}, 0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)`,
        }}
      >
        {/* Input section */}
        <div style={{ padding: "28px 28px 14px" }}>
          <LangBadge code="en" native="English" accent={theme.accent} />

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={COMMON_PHRASES[phraseIdx]}
            maxLength={500}
            className="font-body"
            style={{
              display: "block",
              width: "100%",
              minHeight: 160,
              marginTop: 14,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "white",
              fontSize: 18,
              resize: "none",
              lineHeight: 1.65,
              caretColor: theme.accent,
            }}
          />

          <div className="flex items-center justify-between" style={{ paddingTop: 10 }}>
            <StatusLine status={status} accent={theme.accent} />
            <div className="flex items-center" style={{ gap: 8 }}>
              <span style={{ fontSize: 10, color: "rgba(255,255,255,0.18)" }}>
                {input.length}/500
              </span>
              {input && (
                <button
                  onClick={clear}
                  style={{
                    color: "rgba(255,255,255,0.25)",
                    fontSize: 20,
                    lineHeight: 1,
                    padding: 4,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.25)"; }}
                >
                  ×
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Divider with swap icon */}
        <div
          style={{
            position: "relative",
            height: 1,
            background: `linear-gradient(to right, transparent 0%, ${theme.accent}35 30%, ${theme.accent}35 70%, transparent 100%)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              width: 36,
              height: 36,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 15,
              fontWeight: "bold",
              background: `linear-gradient(135deg,${theme.bg[1]},${theme.bg[2]})`,
              border: `1px solid ${theme.border}`,
              color: theme.accent,
              boxShadow: `0 0 16px ${theme.glow}30`,
            }}
          >
            ⇅
          </div>
        </div>

        {/* Result section */}
        <div
          style={{
            padding: "24px 28px 28px",
            minHeight: 200,
            transition: "background-color 0.5s",
            background: result?.translation ? `${theme.glow}08` : "transparent",
          }}
        >
          <LangBadge code={lang.code} native={lang.native} accent={theme.accent} />

          <div style={{ marginTop: 14, minHeight: 80 }}>
            {status === "loading" && (
              <div className="flex" style={{ gap: 6, paddingTop: 4 }}>
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="animate-lugha-bounce"
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      background: theme.accent,
                      animationDelay: `${i * 0.2}s`,
                    }}
                  />
                ))}
              </div>
            )}

            {status === "error" && (
              <p className="italic" style={{ fontSize: 14, color: "#f87171", margin: 0 }}>
                Translation failed — please try again.
              </p>
            )}

            {result?.translation && status === "done" && (
              <div className="animate-lugha-reveal">
                <div
                  className="font-heading"
                  style={{ fontSize: "clamp(24px,5vw,34px)", fontWeight: "bold", color: "white", lineHeight: 1.25, letterSpacing: "-0.3px" }}
                >
                  {result.translation}
                </div>

                {result.romanized && (
                  <div className="italic" style={{ marginTop: 8, fontSize: 14, letterSpacing: "0.5px", color: theme.accent }}>
                    /{result.romanized}/
                  </div>
                )}

                {result.partOfSpeech && (
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: 10,
                      borderRadius: 999,
                      padding: "4px 12px",
                      fontSize: 10,
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                      background: `${theme.accent}15`,
                      border: `1px solid ${theme.accent}30`,
                      color: theme.accent,
                    }}
                  >
                    {result.partOfSpeech}
                  </span>
                )}

                {result.alternatives && result.alternatives.length > 0 && (
                  <div className="flex flex-wrap" style={{ gap: 8, marginTop: 14 }}>
                    {result.alternatives.map((alt, i) => (
                      <span
                        key={i}
                        onClick={() => setInput(alt)}
                        style={{
                          background: "rgba(255,255,255,0.06)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          borderRadius: 8,
                          padding: "6px 14px",
                          fontSize: 12,
                          color: "rgba(255,255,255,0.55)",
                          cursor: "pointer",
                          transition: "all 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = "white";
                          e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = "rgba(255,255,255,0.55)";
                          e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                        }}
                      >
                        {alt}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {status === "idle" && !result && (
              <p className="italic font-light" style={{ fontSize: 16, color: "rgba(255,255,255,0.16)", margin: 0, lineHeight: 1.7 }}>
                Start typing — translation appears automatically
              </p>
            )}
          </div>

          {/* Action buttons */}
          {result?.translation && status === "done" && (
            <div
              className="flex items-center"
              style={{ gap: 10, marginTop: 18, paddingTop: 16, borderTop: `1px solid ${theme.border}` }}
            >
              <button
                onClick={copy}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  borderRadius: 10,
                  padding: "10px 18px",
                  color: "rgba(255,255,255,0.55)",
                  fontSize: 13,
                  border: `1px solid ${theme.border}`,
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "white"; e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.55)"; e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
              >
                {copied ? "✓ Copied" : "⧉ Copy"}
              </button>
              {result.example_en && (
                <button
                  onClick={() => setShowExample((s) => !s)}
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    borderRadius: 10,
                    padding: "10px 18px",
                    color: "rgba(255,255,255,0.55)",
                    fontSize: 13,
                    border: `1px solid ${theme.border}`,
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "white"; e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.55)"; e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
                >
                  {showExample ? "↑ Hide" : "↓ Example"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Example card */}
      {showExample && result?.example_en && (
        <div
          className="animate-lugha-reveal"
          style={{
            marginTop: 12,
            borderRadius: 16,
            padding: 22,
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${theme.border}`,
          }}
        >
          <div style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.28)", marginBottom: 10 }}>
            Example
          </div>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", marginBottom: 8, lineHeight: 1.6 }}>
            {result.example_en}
          </div>
          <div className="italic" style={{ fontSize: 15, lineHeight: 1.6, color: theme.text }}>
            {result.example_tr}
          </div>
        </div>
      )}

      {/* Cultural note */}
      {result?.note && status === "done" && (
        <div
          style={{
            marginTop: 10,
            paddingLeft: 16,
            borderLeft: `2.5px solid ${theme.accent}`,
            borderRadius: "0 10px 10px 0",
          }}
        >
          <div className="italic" style={{ fontSize: 13, opacity: 0.65, lineHeight: 1.75, color: theme.text, padding: "8px 0" }}>
            {result.note}
          </div>
        </div>
      )}

      {/* Quick phrases */}
      <div style={{ marginTop: 28 }}>
        <div style={{ fontSize: 10, letterSpacing: 2.5, textTransform: "uppercase", color: "rgba(255,255,255,0.22)", marginBottom: 12 }}>
          Common phrases
        </div>
        <div className="flex flex-wrap" style={{ gap: 8 }}>
          {COMMON_PHRASES.map((phrase, i) => (
            <button
              key={i}
              onClick={() => setInput(phrase)}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: 999,
                padding: "10px 18px",
                fontSize: 13,
                color: "rgba(255,255,255,0.45)",
                border: `1px solid ${theme.border}`,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${theme.accent}15`;
                e.currentTarget.style.borderColor = `${theme.accent}45`;
                e.currentTarget.style.color = "white";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                e.currentTarget.style.borderColor = theme.border;
                e.currentTarget.style.color = "rgba(255,255,255,0.45)";
              }}
            >
              {phrase}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatusLine({ status, accent }: { status: TranslationStatus; accent: string }) {
  if (status === "waiting") {
    return (
      <div className="flex items-center" style={{ gap: 6, height: 20 }}>
        <div className="animate-pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: accent, opacity: 0.5 }} />
        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: "0.5px" }}>typing…</span>
      </div>
    );
  }
  if (status === "loading") {
    return (
      <div className="flex items-center" style={{ gap: 5, height: 20 }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="animate-lugha-bounce"
            style={{ width: 5, height: 5, borderRadius: "50%", background: accent, animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
    );
  }
  return <div style={{ height: 20 }} />;
}
