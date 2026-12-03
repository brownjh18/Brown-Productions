import { useEffect, useState } from "react";
import { Quote, Star } from "lucide-react";
import { Reveal } from "../components/ui";

const TESTIMONIALS = [
  {
    quote:
      "Brown Productions didn't just film our wedding — they made it sound like a film. You can hear my father's voice break during his toast, crystal clear, over the music. I cry every time.",
    name: "Achan & Daniel Kato",
    role: "Married at Speke Resort Munyonyo, Kampala",
    initials: "AK",
  },
  {
    quote:
      "Professional cameras, clean audio, and zero stress. Our live performance video sounds better than we expected, and the crowd energy came through perfectly.",
    name: "Moses Ssemanda — The Nile Sessions",
    role: "Live performance recording, Kampala",
    initials: "MS",
  },
  {
    quote:
      "They delivered a same-day teaser before our event ended. Guests were sharing it immediately. The quality made our brand look world-class.",
    name: "Patricia Nambooze",
    role: "Events Manager, Kampala Corporate Gala",
    initials: "PN",
  },
  {
    quote:
      "I've recorded in different studios, but Brown's team gave my session the attention and sound quality I needed. Patient, precise, and professional.",
    name: "Sandra Namirembe",
    role: "Artist — Studio Session, Kampala",
    initials: "SN",
  },
  {
    quote:
      "Three speakers, two breakout sessions, one tight schedule — handled with total calm. Clean audio on every mic, and a highlight film our team still uses.",
    name: "David Okello",
    role: "Communications Lead, Entebbe Summit",
    initials: "DO",
  },
];

export default function StoriesPage() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(id);
  }, [paused]);

  const t = TESTIMONIALS[idx];

  return (
    <section aria-labelledby="stories-heading" className="relative bg-espresso-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-400/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-300">
              <Quote className="h-3.5 w-3.5" /> Client stories
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 id="stories-heading" className="mt-5 font-display text-4xl font-medium tracking-tight text-cream-50 sm:text-5xl">
              Don’t take our word.
              <br />
              <span className="italic font-light text-gold-300">Take theirs.</span>
            </h1>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div
            className="relative mx-auto mt-12 max-w-4xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-espresso-950 p-8 sm:p-12">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-500/12 blur-[80px]" aria-hidden="true" />
              <Quote className="h-10 w-10 text-gold-400/50" aria-hidden="true" />
              <div key={idx} className="animate-[fadeUp_0.6s_ease]">
                <div className="flex gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <blockquote className="mt-5 font-display text-[22px] font-light leading-[1.45] text-cream-50 sm:text-[28px]">
                  “{t.quote}”
                </blockquote>
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-13 w-13 items-center justify-center rounded-full bg-gold-400 p-3.5 font-display text-[16px] font-semibold text-espresso-950" aria-hidden="true">
                      {t.initials}
                    </span>
                    <span>
                      <span className="block text-[15px] font-bold text-cream-50">{t.name}</span>
                      <span className="block text-[13px] text-cream-50/60">{t.role}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIdx((idx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-cream-50 transition hover:bg-white/10"
                      aria-label="Previous testimonial"
                    >
                      ←
                    </button>
                    <button
                      onClick={() => setIdx((idx + 1) % TESTIMONIALS.length)}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-cream-50 text-espresso-950 transition hover:bg-gold-300"
                      aria-label="Next testimonial"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-center gap-2" role="tablist" aria-label="Testimonial selector">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={i === idx}
                    aria-label={`Show testimonial ${i + 1}`}
                    onClick={() => setIdx(i)}
                    className={`h-2 rounded-full transition-all duration-400 ${
                      i === idx ? "w-8 bg-gold-400" : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { big: "98%", small: "say audio quality exceeded expectations" },
            { big: "4.9★", small: "average across Google + WeddingWire" },
            { big: "72%", small: "of bookings come from referrals" },
          ].map((s, i) => (
            <Reveal key={s.big} delay={i * 100}>
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center">
                <p className="font-display text-4xl font-medium text-gold-300">{s.big}</p>
                <p className="mt-2 text-[14px] text-cream-50/65">{s.small}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@keyframes fadeUp { from { opacity: 0; transform: translateY(14px);} to { opacity: 1; transform: none; } }`}</style>
    </section>
  );
}
