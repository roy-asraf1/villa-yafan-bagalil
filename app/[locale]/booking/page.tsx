import { getDict, type Locale } from "@/lib/i18n";
import { contact } from "@/lib/data";
import { BookingForm } from "../../_components/BookingForm";

export default async function BookingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const d = getDict(locale as Locale);

  return (
    <div className="max-w-5xl mx-auto px-5 py-16">
      <div className="text-center mb-10">
        <div className="text-[color:var(--accent)] text-2xl">⛩</div>
        <h1 className="text-4xl font-serif mt-2">{d.booking.title}</h1>
        <p className="text-[color:var(--muted)] mt-3 max-w-2xl mx-auto">{d.booking.subtitle}</p>
      </div>

      <div className="grid md:grid-cols-5 gap-8">
        <aside className="md:col-span-2 space-y-5">
          <div className="bg-[color:var(--card)] border border-[color:var(--border)] rounded-xl p-6">
            <h2 className="font-serif text-lg mb-3">{d.contact.title}</h2>
            <a href={`tel:${contact.phoneE164}`} className="block text-sm py-1 hover:text-[color:var(--accent)]">
              📞 {contact.phoneDisplay}
            </a>
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" className="block text-sm py-1 hover:text-[color:var(--accent)]">
              💬 WhatsApp
            </a>
            <a href={contact.mapsUrl} target="_blank" rel="noreferrer" className="block text-sm py-1 hover:text-[color:var(--accent)]">
              📍 {d.contact.address}
            </a>
          </div>

          <div className="bg-[color:var(--card)] border border-[color:var(--border)] rounded-xl p-6">
            <h2 className="font-serif text-lg mb-2">{d.booking.calendarTitle}</h2>
            <p className="text-xs text-[color:var(--muted)] mb-3">{d.booking.calendarDesc}</p>
            {/* Placeholder for iCal embed — replace src with parents' Airbnb/Booking iCal URL once available */}
            <div className="aspect-square bg-gradient-to-br from-[color:var(--accent)]/10 to-[color:var(--background)] rounded-lg border border-dashed border-[color:var(--border)] flex items-center justify-center text-center text-xs text-[color:var(--muted)] p-4">
              <span>iCal sync<br/><span className="opacity-60">(Airbnb / Booking.com)</span></span>
            </div>
          </div>

          <div className="bg-[color:var(--card)] border border-[color:var(--border)] rounded-xl p-6">
            <h2 className="font-serif text-lg mb-3">{d.booking.rules}</h2>
            <ul className="space-y-2 text-sm text-[color:var(--muted)]">
              {d.booking.rulesItems.map((r) => (
                <li key={r} className="flex gap-2">
                  <span className="text-[color:var(--accent)]">◆</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="md:col-span-3 bg-[color:var(--card)] border border-[color:var(--border)] rounded-xl p-6 md:p-8">
          <h2 className="font-serif text-xl mb-5">{d.booking.formTitle}</h2>
          <BookingForm d={d} />
        </div>
      </div>
    </div>
  );
}
