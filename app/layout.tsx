import type { Metadata } from "next";
import { Noto_Sans_Hebrew, Noto_Sans_JP, Noto_Serif_JP, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans-latin", display: "swap" });
const notoHe = Noto_Sans_Hebrew({ subsets: ["hebrew"], variable: "--font-sans-he", display: "swap" });
const notoJp = Noto_Sans_JP({ subsets: ["latin"], variable: "--font-sans-jp", display: "swap" });
const notoSerifJp = Noto_Serif_JP({ subsets: ["latin"], variable: "--font-serif-jp", display: "swap", weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "יפן בגליל · Yafan BaGalil · ヤファン・バガリル",
  description: "וילה יפנית בפקיעין החדשה — A Japanese villa in the Galilee",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fontVars = `${inter.variable} ${notoHe.variable} ${notoJp.variable} ${notoSerifJp.variable}`;
  return (
    <html lang="he" dir="rtl" className={fontVars} suppressHydrationWarning>
      <body style={{ ["--font-sans" as string]: "var(--font-sans-he)", ["--font-serif" as string]: "Georgia, serif" } as React.CSSProperties}>
        {children}
      </body>
    </html>
  );
}
