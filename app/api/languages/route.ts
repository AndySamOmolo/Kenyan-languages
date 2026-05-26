import { NextResponse } from "next/server";
import { LANGUAGES } from "@/data/languages";

/**
 * GET /api/languages
 * Returns all 12 supported Kenyan languages.
 */
export async function GET() {
  return NextResponse.json({
    total: LANGUAGES.length,
    languages: LANGUAGES.map((l) => ({
      code: l.code,
      name: l.name,
      native: l.native,
      region: l.region,
      speakers: l.speakers,
      greeting: l.greeting,
      greetingMeaning: l.greetingMeaning,
      tagline: l.tagline,
    })),
  });
}
