import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Check, Clock, ShieldCheck } from "lucide-react";
import { Reveal } from "../components/ui";

export default function PricingPage() {
  const [mode, setMode] = useState<"live" | "studio">("live");

  const livePlans = [
    {
      name: "Essential",
      price: "UGX 300,000",
      per: "event coverage",
      desc: "Perfect for intimate events that need clean, professional coverage.",
      cta: "Book Essential",
      featured: false,
      features: [
        "Cinematic camera",
        "Pro audio",
        "60 sec social teaser",
        "Online gallery",
      ],
    },
    {
      name: "Signature",
      price: "UGX 500,000",
      per: "event coverage",
      desc: "A strong package for events that need livestreaming, video, and photos.",
      cta: "Book Signature",
      featured: true,
      badge: "Most booked",
      features: [
        "Livestream services",
        "2 cameras",
        "Video and photos",
        "One highlights video",
      ],
    },
    {
      name: "Premium",
      price: "UGX 1,500,000",
      per: "full event coverage",
      desc: "High-end production for weddings, concerts, and major celebrations.",
      cta: "Book Premium",
      featured: false,
      features: [
        "3 cameras 4K HDR + drone",
        "32-track live multitrack + mix",
        "Same-day 60–90s teaser",
        "Highlight film (8–12 min) + full edit",
        "Up to 500 photos",
      ],
    },
    {
      name: "Legacy",
      price: "UGX 2,000,000",
      per: "premium experience",
      desc: "Our most complete package for unforgettable, once-in-a-lifetime events.",
      cta: "Book Legacy",
      featured: false,
      features: [
        "4 cams + gimbal + drone",
        "Live edit + streaming included",
        "Studio sweetening session",
        "Livestream services",
        "Up to 500 photos",
        "Same day teasers",
        "Highlight video",
      ],
    },
    {
      name: "Documentary Recording",
      price: "UGX 1,300,000",
      per: "up to 3 days recording",
      desc: "In-depth storytelling for documentaries, brands, and special projects.",
      cta: "Book Documentary",
      featured: false,
      features: [
        "Up to 3 days recording",
        "Professional video coverage",
        "On-location audio capture",
        "Story-driven editing",
        "Delivery ready for sharing",
      ],
    },
  ];

  const studioPlans = [
    {
      name: "BASIC",
      price: "UGX 150,000",
      per: "studio session",
      desc: "A solid starter package for regular show recordings.",
      cta: "Book Basic",
      featured: false,
      features: [
        "Regular show recording",
        "One camera",
        "10 short clip videos",
        "Up to 30 photos",
      ],
    },
    {
      name: "EXECUTIVE",
      price: "UGX 300,000",
      per: "studio session",
      desc: "A polished package for artists who want more angles and refined audio.",
      cta: "Book Executive",
      featured: true,
      badge: "Artist favorite",
      features: [
        "Regular show recording",
        "2 camera angles",
        "20 short clip videos",
        "Up to 50 photos",
        "Full performance video",
        "Rough audio mastering",
      ],
    },
    {
      name: "LIVEROOM",
      price: "UGX 1,000,000",
      per: "studio session",
      desc: "Full live-room production with complete professional audio mastering.",
      cta: "Book Liveroom",
      featured: false,
      features: [
        "Full 3 camera view setup",
        "Regular show recording",
        "Short clip videos",
        "Up to 200 photos",
        "Full performance video",
        "Complete professional audio mastering",
      ],
    },
  ];

  const plans = mode === "live" ? livePlans : studioPlans;

  return (
    <section aria-labelledby="pricing-heading" className="relative bg-cream-50 py-20 text-espresso-950 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-espresso-950 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-300">
              <BadgeCheck className="h-3.5 w-3.5" /> Clear pricing
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 id="pricing-heading" className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
              Packages made for
              <span className="italic font-light text-gold-600"> every moment.</span>
            </h1>
          </Reveal>
          <Reveal delay={170}>
            <p className="mt-4 text-[15.5px] leading-relaxed text-espresso-950/65">
              Transparent packages for events and studio sessions in Uganda. Choose the coverage that fits your
              vision, and we’ll handle the rest with professional audio, video, and delivery.
            </p>
          </Reveal>
          <Reveal delay={230}>
            <div className="mt-7 inline-flex rounded-full border border-espresso-950/12 bg-white p-1.5 shadow-sm" role="tablist" aria-label="Pricing type">
              {(["live", "studio"] as const).map((m) => (
                <button
                  key={m}
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => setMode(m)}
                  className={`rounded-full px-6 py-2.5 text-[14px] font-bold transition-all duration-300 ${
                    mode === m ? "bg-espresso-950 text-cream-50 shadow" : "text-espresso-950/60 hover:text-espresso-950"
                  }`}
                >
                  {m === "live" ? "Live Events" : "Studio Sessions"}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name + mode} delay={i * 90}>
              <article
                className={`relative flex h-full flex-col rounded-[28px] p-8 transition-all duration-500 hover:-translate-y-1.5 ${
                  p.featured
                    ? "bg-espresso-950 text-cream-50 shadow-[0_36px_80px_-24px_rgba(10,8,6,0.55)] ring-2 ring-gold-400"
                    : "border border-espresso-950/12 bg-white shadow-[0_20px_60px_-30px_rgba(10,8,6,0.3)]"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold-400 px-4 py-1.5 text-[12px] font-bold text-espresso-950 shadow-lg">
                    {(p as { badge?: string }).badge}
                  </span>
                )}
                <h2 className={`font-display text-[22px] font-medium ${p.featured ? "text-cream-50" : ""}`}>
                  {p.name}
                </h2>
                <p className={`mt-1.5 text-[14px] leading-relaxed ${p.featured ? "text-cream-50/70" : "text-espresso-950/60"}`}>
                  {p.desc}
                </p>
                <p className="mt-5 flex items-baseline gap-2">
                  <span className={`font-display text-[38px] font-medium tracking-tight sm:text-[44px] ${p.featured ? "text-gold-300" : ""}`}>
                    {p.price}
                  </span>
                </p>
                <p className={`font-mono text-[11px] uppercase tracking-[0.16em] ${p.featured ? "text-cream-50/55" : "text-espresso-950/50"}`}>
                  {p.per}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2.5 text-[14.5px] font-medium ${p.featured ? "text-cream-50/85" : "text-espresso-950/80"}`}>
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${p.featured ? "bg-gold-400 text-espresso-950" : "bg-espresso-950 text-cream-50"}`}>
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14.5px] font-bold transition-all duration-300 ${
                    p.featured
                      ? "bg-gold-400 text-espresso-950 hover:bg-gold-300"
                      : "border border-espresso-950/20 bg-espresso-950/[0.03] text-espresso-950 hover:bg-espresso-950 hover:text-cream-50"
                  }`}
                >
                  {p.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl border border-espresso-950/10 bg-white px-7 py-6 sm:flex-row">
            <p className="flex items-center gap-3 text-[14px] text-espresso-950/75">
              <ShieldCheck className="h-8 w-8 shrink-0 text-gold-600" aria-hidden="true" />
              <span>
                <strong className="font-bold text-espresso-950">Quality you can trust.</strong> We deliver clean audio,
                sharp visuals, and a professional experience from booking to final delivery.
              </span>
            </p>
            <p className="flex items-center gap-2 whitespace-nowrap font-mono text-[12px] text-espresso-950/60">
              <Clock className="h-4 w-4" /> Flexible bookings across Uganda
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
