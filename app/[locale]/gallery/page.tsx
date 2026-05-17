import { getDict, type Locale } from "@/lib/i18n";
import { villaImages } from "@/lib/data";
import { Gallery } from "../../_components/Gallery";

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = getDict(locale as Locale);
  return (
    <div className="max-w-6xl mx-auto px-5 py-16">
      <div className="text-center mb-10">
        <div className="text-[color:var(--accent)] text-2xl">⛩</div>
        <h1 className="text-4xl font-serif mt-2">{d.gallery.title}</h1>
        <p className="text-[color:var(--muted)] mt-2">{d.gallery.subtitle}</p>
      </div>
      <Gallery images={villaImages} alt={d.brand} />
    </div>
  );
}
