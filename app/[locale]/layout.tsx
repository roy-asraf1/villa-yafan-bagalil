import type { Metadata } from "next";
import { Noto_Sans_Hebrew, Noto_Sans_JP, Noto_Serif_JP, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { locales, localeMeta, type Locale, getDict } from "@/lib/i18n";
import { Header } from "../_components/Header";
import { Footer } from "../_components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans-latin", display: "swap" });
const notoHe = Noto_Sans_Hebrew({ subsets: ["hebrew"], variable: "--font-sans-he", display: "swap" });
const notoJp = Noto_Sans_JP({ subsets: ["latin"], variable: "--font-sans-jp", display: "swap" });
const notoSerifJp = Noto_Serif_JP({ subsets: ["latin"], variable: "--font-serif-jp", display: "swap", weight: ["400", "700"] });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const l = locale as Locale;
  const d = getDict(l);
  return {
    title: `${d.brand} — ${d.tagline}`,
    description: d.hero.subtitle,
    openGraph: {
      title: `${d.brand} — ${d.tagline}`,
      description: d.hero.subtitle,
      locale: localeMeta[l].htmlLang,
      type: "website",
    },
    alternates: {
      languages: {
        he: "/he",
        en: "/en",
        ja: "/ja",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!locales.includes(rawLocale as Locale)) notFound();
  const locale = rawLocale as Locale;
  const meta = localeMeta[locale];
  const fontVars = `${inter.variable} ${notoHe.variable} ${notoJp.variable} ${notoSerifJp.variable}`;
  const sansFamily = locale === "he" ? "var(--font-sans-he)" : locale === "ja" ? "var(--font-sans-jp)" : "var(--font-sans-latin)";
  const serifFamily = locale === "ja" ? "var(--font-serif-jp)" : "Georgia, 'Noto Serif Hebrew', serif";

  return (
    <html lang={meta.htmlLang} dir={meta.dir} className={fontVars}>
      <body style={{ ["--font-sans" as string]: sansFamily, ["--font-serif" as string]: serifFamily } as React.CSSProperties}>
        <Header locale={locale} />
        <main className="min-h-screen">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
