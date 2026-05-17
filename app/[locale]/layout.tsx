import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, localeMeta, type Locale, getDict } from "@/lib/i18n";
import { Header } from "../_components/Header";
import { Footer } from "../_components/Footer";
import { LocaleSync } from "../_components/LocaleSync";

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
  const sansFamily = locale === "he" ? "var(--font-sans-he)" : locale === "ja" ? "var(--font-sans-jp)" : "var(--font-sans-latin)";
  const serifFamily = locale === "he" ? "var(--font-serif-he)" : locale === "ja" ? "var(--font-serif-jp)" : "var(--font-serif-latin)";

  return (
    <div
      lang={meta.htmlLang}
      dir={meta.dir}
      style={{ ["--font-sans" as string]: sansFamily, ["--font-serif" as string]: serifFamily } as React.CSSProperties}
    >
      <LocaleSync lang={meta.htmlLang} dir={meta.dir} sansFamily={sansFamily} serifFamily={serifFamily} />
      <Header locale={locale} />
      <main className="min-h-screen">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
