"use client";
import { useState } from "react";
import type { Dict } from "@/lib/i18n";
import { contact } from "@/lib/data";

export function BookingForm({ d }: { d: Dict }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");

  const buildText = () => {
    return [
      `${d.booking.formTitle} — ${d.brand}`,
      `${d.booking.name}: ${name}`,
      `${d.booking.email}: ${email}`,
      `${d.booking.phone}: ${phone}`,
      `${d.booking.checkin}: ${checkin}`,
      `${d.booking.checkout}: ${checkout}`,
      `${d.booking.guests}: ${guests}`,
      message ? `${d.booking.message}: ${message}` : "",
    ].filter(Boolean).join("\n");
  };

  const submitWhatsapp = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(buildText())}`;
    window.open(url, "_blank");
  };

  const submitMail = (e: React.MouseEvent) => {
    e.preventDefault();
    const subject = `${d.booking.formTitle} — ${name}`;
    const url = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildText())}`;
    window.location.href = url;
  };

  const input = "w-full rounded-lg border border-[color:var(--border)] bg-white px-3 py-2.5 text-sm focus:outline-none focus:border-[color:var(--accent)]";
  const label = "block text-xs font-semibold mb-1 text-[color:var(--muted)] uppercase tracking-wide";

  return (
    <form onSubmit={submitWhatsapp} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={label}>{d.booking.name}</label>
          <input className={input} required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className={label}>{d.booking.phone}</label>
          <input className={input} type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
      </div>
      <div>
        <label className={label}>{d.booking.email}</label>
        <input className={input} type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className={label}>{d.booking.checkin}</label>
          <input className={input} type="date" required value={checkin} onChange={(e) => setCheckin(e.target.value)} />
        </div>
        <div>
          <label className={label}>{d.booking.checkout}</label>
          <input className={input} type="date" required value={checkout} onChange={(e) => setCheckout(e.target.value)} />
        </div>
        <div>
          <label className={label}>{d.booking.guests}</label>
          <input className={input} type="number" min={1} max={12} value={guests} onChange={(e) => setGuests(e.target.value)} />
        </div>
      </div>
      <div>
        <label className={label}>{d.booking.message}</label>
        <textarea className={`${input} min-h-[100px]`} value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-[color:var(--accent)] hover:bg-[color:var(--accent-dark)] text-white font-semibold py-3 rounded-lg transition-colors"
        >
          {d.booking.whatsapp}
        </button>
        <button
          onClick={submitMail}
          className="flex-1 border border-[color:var(--foreground)] hover:bg-[color:var(--foreground)] hover:text-[color:var(--background)] font-semibold py-3 rounded-lg transition-colors"
        >
          {d.booking.submit}
        </button>
      </div>
    </form>
  );
}
