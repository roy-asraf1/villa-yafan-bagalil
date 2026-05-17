import Image from "next/image";
import Link from "next/link";
import { getDict, type Locale } from "@/lib/i18n";
import { villaImages, contact } from "@/lib/data";
import { Gallery } from "../_components/Gallery";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = getDict(locale as Locale);
  const base = `/${locale}`;

  return (
    <>
      {/* HERO */}
      <section className="relative h-[88vh] min-h-[560px] flex items-center justify-center text-white overflow-hidden">
        <Image
          src={villaImages[0]}
          alt={d.brand}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" />
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <div className="text-5xl md:text-6xl font-serif mb-3 text-[#f8e0c4]">⛩</div>
          <h1 className="text-4xl md:text-6xl font-serif leading-tight mb-5 drop-shadow-md">
            {d.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            {d.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href={`${base}/booking`}
              className="px-8 py-3.5 bg-[color:var(--accent)] hover:bg-[color:var(--accent-dark)] rounded-full font-semibold transition-colors"
            >
              {d.hero.ctaBook}
            </Link>
            <Link
              href={`${base}/gallery`}
              className="px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur border border-white/40 rounded-full font-semibold transition-colors"
            >
              {d.hero.ctaGallery}
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="washi py-20">
        <div className="max-w-5xl mx-auto px-5">
          <div className="text-center mb-12">
            <div className="text-[color:var(--accent)] text-2xl mb-2">— 和 —</div>
            <h2 className="text-3xl md:text-4xl font-serif mb-4">{d.about.title}</h2>
            <p className="text-[color:var(--muted)] max-w-2xl mx-auto leading-relaxed">{d.about.body}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              { t: d.about.feature1Title, b: d.about.feature1Body, icon: "🎋" },
              { t: d.about.feature2Title, b: d.about.feature2Body, icon: "♨" },
              { t: d.about.feature3Title, b: d.about.feature3Body, icon: "🏯" },
            ].map((f) => (
              <div key={f.t} className="bg-[color:var(--card)] rounded-xl p-6 border border-[color:var(--border)]">
                <div className="text-3xl mb-2">{f.icon}</div>
                <h3 className="font-serif text-xl mb-2">{f.t}</h3>
                <p className="text-sm text-[color:var(--muted)] leading-relaxed">{f.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROOMS / CAPACITY */}
      <section className="py-16 bg-[color:var(--card)] border-y border-[color:var(--border)]">
        <div className="max-w-5xl mx-auto px-5 grid md:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
            <Image src={villaImages[3]} alt={d.rooms.title} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <h2 className="text-3xl font-serif mb-3">{d.rooms.title}</h2>
            <p className="text-[color:var(--accent)] font-semibold mb-4">{d.rooms.subtitle}</p>
            <ul className="space-y-2 text-[color:var(--muted)]">
              <li>👥 {d.rooms.capacity}</li>
              <li>🛏 {d.rooms.bedrooms}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-5">
          <h2 className="text-3xl md:text-4xl font-serif text-center mb-12">{d.amenities.title}</h2>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {d.amenities.items.map((item) => (
              <li
                key={item}
                className="bg-[color:var(--card)] border border-[color:var(--border)] rounded-lg px-4 py-3 text-sm flex items-center gap-2"
              >
                <span className="text-[color:var(--accent)]">◆</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-16 bg-[color:var(--card)] border-y border-[color:var(--border)]">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-serif">{d.gallery.title}</h2>
              <p className="text-sm text-[color:var(--muted)] mt-1">{d.gallery.subtitle}</p>
            </div>
            <Link href={`${base}/gallery`} className="text-sm text-[color:var(--accent)] hover:underline whitespace-nowrap">
              {d.gallery.viewAll} →
            </Link>
          </div>
          <Gallery images={villaImages.slice(0, 8)} alt={d.brand} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center bg-[color:var(--foreground)] text-[color:var(--background)]">
        <div className="max-w-2xl mx-auto px-5">
          <div className="text-[color:var(--accent)] text-2xl mb-2">⛩</div>
          <h2 className="text-3xl md:text-4xl font-serif mb-4">{d.booking.title}</h2>
          <p className="text-white/70 mb-8">{d.booking.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href={`${base}/booking`} className="px-8 py-3.5 bg-[color:var(--accent)] hover:bg-[color:var(--accent-dark)] rounded-full font-semibold">
              {d.hero.ctaBook}
            </Link>
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" className="px-8 py-3.5 border border-white/30 hover:bg-white/10 rounded-full font-semibold">
              WhatsApp · {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
