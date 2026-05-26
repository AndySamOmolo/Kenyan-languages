import { NextRequest, NextResponse } from "next/server";
import { searchDictionary } from "@/data/dictionary";

/**
 * GET /api/translate?q=hello&to=sw
 *
 * Dictionary-only translation endpoint.
 * Searches the curated dictionary for exact and fuzzy matches.
 */
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim().toLowerCase() ?? "";
  const lang = req.nextUrl.searchParams.get("to") ?? "sw";

  if (!q || q.length < 2) {
    return NextResponse.json({ error: "Query too short" }, { status: 400 });
  }

  const result = searchDictionary(q, lang);

  if (result.type === "not_found") {
    return NextResponse.json(
      {
        type: "not_found",
        message: `No translation found for "${q}" in this language yet.`,
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    type: result.type,
    result: result.result
      ? {
          translation: result.result.translation,
          romanized: result.result.romanized || null,
          part_of_speech: result.result.partOfSpeech || null,
          example_en: result.result.example_en || null,
          example_tr: result.result.example_tr || null,
          category: result.result.category,
          note: result.result.note || null,
          alternatives: result.result.alternatives || [],
          contributors: result.result.contributors,
          is_verified: result.result.isVerified,
        }
      : null,
    suggestions: result.suggestions?.map((s) => ({
      english: s.english,
      translation: s.translation,
    })),
  });
}
