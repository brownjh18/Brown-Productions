import { useState } from "react";
import { ArrowRight, Calendar, Check, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Reveal } from "../components/ui";

const BOOKED_DATES: Record<number, string> = {
  5: "Evening performance",
  12: "Evening performance",
  13: "Evening performance",
  21: "Evening performance",
};

function BookingCalendar() {
  const year = 2026;
  const month = 11; // December
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const weeks: (number | null)[][] = [];
  let week: (number | null)[] = Array(firstDay).fill(null);
  for (let d = 1; d <= daysInMonth; d++) {
    week.push(d);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="mt-8 rounded-2xl border border-white/12 bg-white/[0.05] p-5 backdrop-blur-xl">
      <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-cream-50/60">
        <span>December 2026 availability</span>
        <span className="flex items-center gap-1.5 text-gold-300">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-400" /> Live calendar
        </span>
      </p>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center">
        {dayNames.map((d) => (
          <div key={d} className="py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-cream-50/45">
            {d}
          </div>
        ))}
        {weeks.flat().map((d, i) => {
          const booked = d ? BOOKED_DATES[d] : undefined;
          return (
            <div
              key={`${d ?? "e"}-${i}`}
              className={`relative rounded-lg py-2 text-[13px] font-medium ${
                d === null
                  ? ""
                  : booked
                    ? "bg-red-500/15 text-red-200 ring-1 ring-red-400/30"
                    : "text-cream-50/80 hover:bg-white/[0.06]"
              }`}
              title={booked ? `${d} Dec — ${booked}` : d ? `${d} Dec — Available` : undefined}
            >
              {d ?? ""}
              {booked && <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-red-400" />}
            </div>
          );
        })}
      </div>
      <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
        {Object.entries(BOOKED_DATES).map(([day, label]) => (
          <p key={day} className="flex items-center justify-between text-[12.5px]">
            <span className="text-cream-50/70">
              <span className="font-semibold text-red-200">Dec {day}</span> — {label}
            </span>
            <span className="rounded-full bg-red-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-red-200">Booked</span>
          </p>
        ))}
      </div>
      <p className="mt-4 text-[13px] font-semibold text-gold-300">
        Dates fill up fast — book your date now.
      </p>
    </div>
  );
}

export default function BookingPage() {
  const [form, setForm] = useState({ name: "", email: "", type: "Wedding", date: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section aria-labelledby="booking-heading" className="relative overflow-hidden bg-espresso-900 py-20 sm:py-28">
      <div className="absolute left-1/2 top-10 h-80 w-[50rem] -translate-x-1/2 rounded-full bg-gold-500/12 blur-[130px]" aria-hidden="true" />
      <div className="dot-grid absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-[32px] border border-white/12 bg-espresso-950 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.8)]">
          <div className="grid lg:grid-cols-[1fr_1.1fr]">
            <div className="relative overflow-hidden p-8 sm:p-12">
              <img
                src="https://images.pexels.com/photos/32068856/pexels-photo-32068856.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-espresso-950/60" aria-hidden="true" />
              <div className="relative">
                <Reveal>
                  <p className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-espresso-950">
                    <Calendar className="h-3.5 w-3.5" /> Free date check
                  </p>
                </Reveal>
                <Reveal delay={100}>
                  <h1 id="booking-heading" className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-tight text-cream-50 sm:text-5xl">
                    Let’s make it
                    <br />
                    <span className="italic font-light text-gold-300">unforgettable.</span>
                  </h1>
                </Reveal>
                <Reveal delay={180}>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-cream-50/70">
                    Tell us about your event. We’ll reply with availability, a tailored quote, and two recent
                    films like yours — within 3 business hours.
                  </p>
                </Reveal>
                <Reveal delay={240}>
                  <ul className="mt-7 space-y-3.5 text-[14.5px]">
                    {[
                      { icon: Phone, label: "+256 742 076375 · call or WhatsApp", href: "tel:+256742076375" },
                      { icon: Mail, label: "brownjh18@gmail.com · booking email", href: "mailto:brownjh18@gmail.com" },
                      { icon: Mail, label: "hello@brownproductions.ug", href: "mailto:hello@brownproductions.ug" },
                      { icon: MapPin, label: "Kampala, Uganda · available nationwide" },
                    ].map((r) => (
                      <li key={r.label} className="flex items-center gap-3 text-cream-50/85">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.07] text-gold-300">
                          <r.icon className="h-4.5 w-4.5" />
                        </span>
                        {r.href ? (
                          <a href={r.href} className="hover:text-gold-300 transition-colors">
                            {r.label}
                          </a>
                        ) : (
                          r.label
                        )}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={300}>
                  <BookingCalendar />
                </Reveal>
              </div>
            </div>

            <div className="border-t border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl sm:p-12 lg:border-l lg:border-t-0">
              {sent ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                    <Check className="h-8 w-8" strokeWidth={2.5} />
                  </span>
                  <h2 className="mt-6 font-display text-3xl font-medium text-cream-50">
                    Date received, {form.name.split(" ")[0] || "friend"}!
                  </h2>
                  <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-cream-50/70">
                    We’re checking crew + venue availability for{" "}
                    <strong className="text-cream-50">{form.type}</strong>
                    {form.date ? (
                      <>
                        {" "}on <strong className="text-cream-50">{form.date}</strong>
                      </>
                    ) : null}
                    . Expect films + quote in your inbox within 3 business hours.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-7 rounded-full border border-white/15 px-6 py-3 text-[14px] font-semibold text-cream-50 hover:bg-white/10"
                  >
                    Check another date
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-4" aria-label="Check availability form">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-name" className="mb-1.5 block text-[13px] font-semibold text-cream-50/85">
                        Your name *
                      </label>
                      <input
                        id="bk-name"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-white/12 bg-espresso-950 px-4 py-3.5 text-[14.5px] text-cream-50 placeholder:text-cream-50/30 focus:border-gold-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="bk-email" className="mb-1.5 block text-[13px] font-semibold text-cream-50/85">
                        Email *
                      </label>
                      <input
                        id="bk-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@email.com"
                        className="w-full rounded-xl border border-white/12 bg-espresso-950 px-4 py-3.5 text-[14.5px] text-cream-50 placeholder:text-cream-50/30 focus:border-gold-400 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-type" className="mb-1.5 block text-[13px] font-semibold text-cream-50/85">
                        Event type *
                      </label>
                      <select
                        id="bk-type"
                        value={form.type}
                        onChange={(e) => setForm({ ...form, type: e.target.value })}
                        className="w-full appearance-none rounded-xl border border-white/12 bg-espresso-950 px-4 py-3.5 text-[14.5px] text-cream-50 focus:border-gold-400 focus:outline-none"
                      >
                        {["Wedding", "Concert / Live show", "Corporate / Gala", "Studio session", "Documentary recording", "Podcast / Voiceover", "Something else"].map((o) => (
                          <option key={o} className="bg-espresso-950">{o}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="bk-date" className="mb-1.5 block text-[13px] font-semibold text-cream-50/85">
                        Event date
                      </label>
                      <input
                        id="bk-date"
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full rounded-xl border border-white/12 bg-espresso-950 px-4 py-3.5 text-[14.5px] text-cream-50 [color-scheme:dark] focus:border-gold-400 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="bk-msg" className="mb-1.5 block text-[13px] font-semibold text-cream-50/85">
                      Tell us the vision
                    </label>
                    <textarea
                      id="bk-msg"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Venue, guest count, vibe — e.g. 200 guests in Kampala, live band + MC, want full coverage + highlight video…"
                      className="w-full resize-none rounded-xl border border-white/12 bg-espresso-950 px-4 py-3.5 text-[14.5px] leading-relaxed text-cream-50 placeholder:text-cream-50/30 focus:border-gold-400 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-4 text-[15px] font-bold text-espresso-950 transition-all duration-300 hover:bg-gold-300 hover:shadow-[0_18px_50px_-12px_rgba(217,173,98,0.7)]"
                  >
                    Check availability — free
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                  <p className="flex items-center justify-center gap-2 text-center text-[12.5px] text-cream-50/50">
                    <ShieldCheck className="h-4 w-4 text-gold-400" />
                    No spam. No pressure. 7-day courtesy hold on your date.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
