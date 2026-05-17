import { getDict, type Locale } from "@/lib/i18n";

export default async function AttractionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = getDict(locale as Locale);

  return (
    <div className="max-w-5xl mx-auto px-5 py-16">
      <div className="text-center mb-12">
        <div className="text-[color:var(--accent)] text-2xl">🗾</div>
        <h1 className="text-4xl font-serif mt-2">{d.attractions.title}</h1>
        <p className="text-[color:var(--muted)] mt-3 max-w-2xl mx-auto">{d.attractions.subtitle}</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        {d.attractions.items.map((item) => (
          <article
            key={item.name}
            className="bg-[color:var(--card)] border border-[color:var(--border)] rounded-xl p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between gap-4 mb-2">
              <h2 className="font-serif text-xl">{item.name}</h2>
              <span className="text-xs bg-[color:var(--accent)]/10 text-[color:var(--accent)] px-2 py-1 rounded-full whitespace-nowrap">
                {item.distance}
              </span>
            </div>
            <p className="text-sm text-[color:var(--muted)] leading-relaxed">{item.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
