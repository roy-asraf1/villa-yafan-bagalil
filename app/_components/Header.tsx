import Link from "next/link";
import { getDict, locales, localeMeta, type Locale } from "@/lib/i18n";

export function Header({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const base = `/${locale}`;
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[color:var(--background)]/85 border-b border-[color:var(--border)]">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-6">
        <Link href={base} className="flex items-center gap-2 group">
          <span className="text-2xl font-serif text-[color:var(--accent)] leading-none">⛩</span>
          <div className="leading-tight">
            <div className="font-serif text-lg tracking-wide">{d.brand}</div>
            <div className="text-[11px] text-[color:var(--muted)] hidden sm:block">{d.tagline}</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm">
          <Link href={base} className="hover:text-[color:var(--accent)] transition-colors">{d.nav.home}</Link>
          <Link href={`${base}/gallery`} className="hover:text-[color:var(--accent)] transition-colors">{d.nav.gallery}</Link>
          <Link href={`${base}/attractions`} className="hover:text-[color:var(--accent)] transition-colors">{d.nav.attractions}</Link>
          <Link href={`${base}/booking`} className="px-4 py-2 rounded-full bg-[color:var(--accent)] text-white hover:bg-[color:var(--accent-dark)] transition-colors">{d.nav.booking}</Link>
        </nav>
        <div className="flex items-center gap-1 text-xs">
          {locales.map((l) => (
            <Link
              key={l}
              href={`/${l}`}
              className={`px-2 py-1 rounded ${l === locale ? "bg-[color:var(--foreground)] text-[color:var(--background)]" : "text-[color:var(--muted)] hover:text-[color:var(--foreground)]"}`}
              aria-current={l === locale ? "page" : undefined}
            >
              {localeMeta[l].name}
            </Link>
          ))}
        </div>
      </div>
      <div className="md:hidden border-t border-[color:var(--border)] flex justify-around text-xs py-2">
        <Link href={base}>{d.nav.home}</Link>
        <Link href={`${base}/gallery`}>{d.nav.gallery}</Link>
        <Link href={`${base}/attractions`}>{d.nav.attractions}</Link>
        <Link href={`${base}/booking`} className="text-[color:var(--accent)] font-semibold">{d.nav.booking}</Link>
      </div>
    </header>
  );
}
