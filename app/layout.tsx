import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lugha — Kenyan Language Learning & Translation",
  description:
    "Translate and learn Kenya's 12 major indigenous languages. Human-curated dictionaries, grammar lessons, flashcards, and cultural immersion for Swahili, Kikuyu, Luo, Kamba, Kalenjin, Luhya, Meru, Somali, Maasai, Borana, Giriama, and Turkana.",
  keywords: [
    "Kenyan languages",
    "Swahili dictionary",
    "Kikuyu translation",
    "Luo dictionary",
    "learn Swahili",
    "Maasai language",
    "Kenya translation app",
  ],
  openGraph: {
    title: "Lugha — Learn Kenyan Languages",
    description:
      "Translate and learn 12 Kenyan languages with human-curated dictionaries and cultural immersion.",
    siteName: "Lugha",
    locale: "en_KE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
