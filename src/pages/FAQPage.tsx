import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "../components/ui";

const FAQS = [
  {
    q: "Do you handle both audio AND video, or do we need two vendors?",
    a: "One crew, both crafts. Every Brown Productions team pairs cinema camera operators with a dedicated audio engineer. You get multitrack live audio (up to 32 tracks off the board plus room and lav mics) synced to multi-cam 4K video — mixed and mastered in our studio, not just 'camera sound.'",
  },
  {
    q: "What's the difference between live event recording and a studio session?",
    a: "Live recording captures the magic where it happens — your venue, your crowd, your energy — with portable multitrack rigs and cinema cameras. Studio sessions happen in our treated rooms with premium mics, isolation, and controlled acoustics for singles, EPs, podcasts, voiceover, and overdubs. Many clients do both: record live, then polish or overdub in-studio.",
  },
  {
    q: "How far in advance should we book our date?",
    a: "Peak wedding and event seasons in Uganda typically book 3–6 months out, and weekends go first. Corporate and studio sessions can often be accommodated in 1–3 weeks. Share your date and we'll confirm availability and hold it for you while you decide.",
  },
  {
    q: "How long until we receive our film and audio?",
    a: "You'll get a sneak-peek teaser within 48 hours (same-day for Signature and Legacy live events). Full highlight films deliver in 2–3 weeks, full ceremony / full-set edits and mastered audio in 3–5 weeks. Need it faster? Ask about priority post-production.",
  },
  {
    q: "Do you offer live streaming and same-day edits?",
    a: "Yes. We provide bonded-cellular live streaming to YouTube, Vimeo, or private pages with switched multi-cam, and same-day 60–90 second edits built on-site for weddings, galas, and conferences — perfect for socials while the night is still buzzing.",
  },
  {
    q: "Do you travel for events outside Kampala?",
    a: "Absolutely — we cover events across Uganda, from Kampala to Jinja, Entebbe, Mbarara, Gulu, and beyond. Share your location and event details, and we’ll plan transport and logistics clearly with you in advance.",
  },
  {
    q: "Can we get the raw files?",
    a: "Yes. Every package includes polished masters; RAW video (.BRAW / ProRes) and multitrack stems (.WAV) are available as an add-on with a lifetime archival copy. Most couples and artists love having stems for anniversaries, remixes, or press.",
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section aria-labelledby="faq-heading" className="bg-espresso-950 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-400/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-300">
              Questions, answered
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 id="faq-heading" className="mt-5 font-display text-4xl font-medium tracking-tight text-cream-50 sm:text-5xl">
              Everything hosts
              <br />
              <span className="italic font-light text-gold-300">ask us first.</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-cream-50/65">
              Still unsure? Call or WhatsApp{" "}
              <a href="tel:+256742076375" className="font-semibold text-gold-300 underline-offset-4 hover:underline">
                +256 742 076375
              </a>{" "}
              — a producer (not a bot) replies within 3 business hours.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-7 overflow-hidden rounded-3xl border border-white/10">
              <img
                src="https://images.pexels.com/photos/32068861/pexels-photo-32068861.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&fit=crop"
                alt="Elegant outdoor wedding couple in a lush garden setting in Uganda"
                className="aspect-[16/9] w-full object-cover"
                loading="lazy"
              />
              <div className="flex items-center justify-between bg-espresso-900 px-6 py-4">
                <p className="text-[13.5px] font-semibold text-cream-50">Garden wedding · Kampala — multi-cam + clean audio</p>
                <span className="rounded-full bg-gold-400/15 px-3 py-1 font-mono text-[11px] text-gold-300">4K HDR</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 60}>
                <div
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen ? "border-gold-500/40 bg-espresso-900" : "border-white/10 bg-white/[0.03] hover:border-white/25"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-[15.5px] font-semibold leading-snug text-cream-50">{f.q}</span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? "rotate-180 bg-gold-400 text-espresso-950" : "border border-white/15 text-cream-50"
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    id={`faq-panel-${i}`}
                    className={`grid transition-all duration-400 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="px-6 pb-6 text-[14.5px] leading-relaxed text-cream-50/70">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
