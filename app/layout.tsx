import type { Metadata } from "next";
import { Heebo, Frank_Ruhl_Libre, DM_Sans, Playfair_Display, Noto_Sans_JP, Noto_Serif_JP } from "next/font/google";
import "./globals.css";

// Body fonts — warm, inviting, readable
const heebo = Heebo({ subsets: ["hebrew", "latin"], weight: ["400", "500", "700"], variable: "--font-sans-he", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-sans-latin", display: "swap" });
const notoJp = Noto_Sans_JP({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-sans-jp", display: "swap" });

// Display fonts — elegant, hospitality-feel for headings
const frankRuhl = Frank_Ruhl_Libre({ subsets: ["hebrew", "latin"], weight: ["400", "500", "700"], variable: "--font-serif-he", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "700"], style: ["normal", "italic"], variable: "--font-serif-latin", display: "swap" });
const notoSerifJp = Noto_Serif_JP({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-serif-jp", display: "swap" });

export const metadata: Metadata = {
  title: "יפן בגליל · Yafan BaGalil · ヤファン・バガリル",
  description: "וילה יפנית בפקיעין החדשה — A Japanese villa in the Galilee",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontVars = `${heebo.variable} ${dmSans.variable} ${notoJp.variable} ${frankRuhl.variable} ${playfair.variable} ${notoSerifJp.variable}`;
  return (
    <html lang="he" dir="rtl" className={fontVars} suppressHydrationWarning>
      <body
        style={{
          ["--font-sans" as string]: "var(--font-sans-he)",
          ["--font-serif" as string]: "var(--font-serif-he)",
        } as React.CSSProperties}
      >
        {children}
      </body>
    </html>
  );
}
