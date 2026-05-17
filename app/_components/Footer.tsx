import { getDict, type Locale } from "@/lib/i18n";
import { contact } from "@/lib/data";

export function Footer({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <footer className="border-t border-[color:var(--border)] bg-[color:var(--card)] mt-20">
      <div className="max-w-6xl mx-auto px-5 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="text-2xl font-serif text-[color:var(--accent)]">⛩ {d.brand}</div>
          <p className="mt-2 text-sm text-[color:var(--muted)]">{d.tagline}</p>
        </div>
        <div>
          <div className="font-semibold mb-2">{d.contact.title}</div>
          <a href={`tel:${contact.phoneE164}`} className="block text-sm hover:text-[color:var(--accent)]">{d.contact.phone}: {contact.phoneDisplay}</a>
          <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" className="block text-sm hover:text-[color:var(--accent)]">WhatsApp</a>
        </div>
        <div>
          <div className="font-semibold mb-2">{d.contact.location}</div>
          <a href={contact.mapsUrl} target="_blank" rel="noreferrer" className="text-sm hover:text-[color:var(--accent)]">{d.contact.address}</a>
        </div>
      </div>
      <div className="text-center text-xs text-[color:var(--muted)] py-4 border-t border-[color:var(--border)]">
        © {new Date().getFullYear()} {d.footer.built} — {d.footer.rights}
      </div>
    </footer>
  );
}
