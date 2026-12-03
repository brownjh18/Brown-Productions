import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Film } from "lucide-react";
import { Reveal } from "../components/ui";

const SHOWCASE_TABS = [
  {
    id: "weddings",
    label: "Weddings",
    tagline: "Vows that sound like a record, films that feel like cinema.",
    image:
      "https://images.pexels.com/photos/32068856/pexels-photo-32068856.jpeg?auto=compress&cs=tinysrgb&w=1200&h=750&fit=crop",
    alt: "Beautiful outdoor wedding ceremony captured in Uganda",
    stats: [
      { k: "320+", v: "weddings filmed" },
      { k: "48hr", v: "sneak-peek delivery" },
      { k: "4K HDR", v: "cinema masters" },
    ],
    deliverables: ["3-cam ceremony film", "32-track vow audio", "60-sec social teaser", "Heirloom highlight (8–12 min)"],
  },
  {
    id: "live",
    label: "Concerts & Live",
    tagline: "Board feeds, crowd roar, lights — mixed like a live album.",
    image:
      "https://images.pexels.com/photos/41194200/pexels-photo-41194200.jpeg?auto=compress&cs=tinysrgb&w=1200&h=750&fit=crop",
    alt: "Cameraman capturing a live event with professional equipment",
    stats: [
      { k: "410+", v: "shows recorded" },
      { k: "32-track", v: "live multitrack" },
      { k: "4-cam", v: "synced 4K iso" },
    ],
    deliverables: ["Multitrack board + room mics", "Full-set 4K edit", "Live-stream ready feed", "Artist EPK cutdown"],
  },
  {
    id: "corporate",
    label: "Corporate & Gala",
    tagline: "Keynotes that land. Brand films your board will replay.",
    image:
      "https://images.pexels.com/photos/30449119/pexels-photo-30449119.jpeg?auto=compress&cs=tinysrgb&w=1200&h=750&fit=crop",
    alt: "Professional cameraman recording an indoor corporate event",
    stats: [
      { k: "180+", v: "summits covered" },
      { k: "Same-day", v: "sizzle reels" },
      { k: "Clean", v: "lav + podium audio" },
    ],
    deliverables: ["Keynote iso + wide", "Same-day sizzle (60–90s)", "Breakout audio capture", "Branded lower-thirds"],
  },
  {
    id: "studio",
    label: "Studio Sessions",
    tagline: "A treated room, a great mic locker, and ears you can trust.",
    image:
      "https://images.pexels.com/photos/14699461/pexels-photo-14699461.jpeg?auto=compress&cs=tinysrgb&w=1200&h=750&fit=crop",
    alt: "Videographer behind a camera in a studio production setup",
    stats: [
      { k: "900+", v: "songs tracked" },
      { k: "Neumann", v: "& vintage locker" },
      { k: "Dolby", v: "monitored mix room" },
    ],
    deliverables: ["Vocal + live-room tracking", "Podcast / voiceover suite", "Mix + master", "Performance video takes"],
  },
];

export default function WorkPage() {
  const [active, setActive] = useState(SHOWCASE_TABS[1]);
  const [fade, setFade] = useState(true);

  const select = (t: (typeof SHOWCASE_TABS)[number]) => {
    if (t.id === active.id) return;
    setFade(false);
    setTimeout(() => {
      setActive(t);
      setFade(true);
    }, 180);
  };

  return (
    <section aria-labelledby="work-heading" className="relative bg-cream-50 py-20 text-espresso-950 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full bg-espresso-950 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-300">
                <Film className="h-3.5 w-3.5" /> Selected work
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h1 id="work-heading" className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
                One crew. Every kind
                <br />
                of <span className="italic font-light text-gold-600">unforgettable.</span>
              </h1>
            </Reveal>
          </div>
          <Reveal delay={180}>
            <p className="max-w-sm text-[15px] leading-relaxed text-espresso-950/65">
              Tap a world. Every project below was shot + recorded + mixed by Brown — no subcontracted audio,
              no excuses.
            </p>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="mt-8 flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Work categories">
            {SHOWCASE_TABS.map((t) => {
              const isActive = t.id === active.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => select(t)}
                  className={`shrink-0 rounded-full px-5 py-3 text-[14px] font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-espresso-950 text-cream-50 shadow-[0_14px_30px_-10px_rgba(10,8,6,0.5)]"
                      : "border border-espresso-950/15 bg-white text-espresso-950/65 hover:border-espresso-950/35 hover:text-espresso-950"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <Reveal delay={100}>
            <div
              className={`relative overflow-hidden rounded-[28px] bg-espresso-950 transition-all duration-300 ${
                fade ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={active.image}
                alt={active.alt}
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-espresso-950/10" aria-hidden="true" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-espresso-950/80 px-4 py-2 backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse-dot rounded-full bg-red-500" aria-hidden="true" />
                <span className="font-mono text-[11px] tracking-[0.16em] text-cream-50">
                  {active.label.toUpperCase()} · 4K HDR · 32-TRACK
                </span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
                <p className="max-w-md font-display text-2xl font-medium leading-tight text-cream-50 drop-shadow-[0_2px_18px_rgba(0,0,0,0.7)]">
                  {active.tagline}
                </p>
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 rounded-full bg-cream-50 px-5 py-3 text-[13.5px] font-bold text-espresso-950 transition hover:bg-gold-300"
                >
                  Book this look <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-5">
            <Reveal delay={200}>
              <div
                className={`rounded-[28px] border border-espresso-950/10 bg-white p-7 shadow-[0_20px_60px_-30px_rgba(10,8,6,0.35)] transition-opacity duration-300 ${
                  fade ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="grid grid-cols-3 gap-4">
                  {active.stats.map((s) => (
                    <div key={s.v}>
                      <p className="font-display text-2xl font-semibold text-espresso-950">{s.k}</p>
                      <p className="mt-1 text-[12.5px] leading-snug text-espresso-950/60">{s.v}</p>
                    </div>
                  ))}
                </div>
                <div className="my-5 h-px bg-espresso-950/10" aria-hidden="true" />
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-espresso-950/50">
                  What’s delivered
                </p>
                <ul className="mt-3 space-y-2.5">
                  {active.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-[14.5px] font-medium text-espresso-950/85">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-espresso-950 text-cream-50">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={280}>
              <div className="grid grid-cols-3 gap-3">
                {[
                  {
                    img: "https://images.pexels.com/photos/33419097/pexels-photo-33419097.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
                    alt: "Photographer capturing event highlights with a gimbal",
                  },
                  {
                    img: "https://images.pexels.com/photos/29002892/pexels-photo-29002892.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
                    alt: "Event photographer using a gimbal at an outdoor function",
                  },
                  {
                    img: "https://images.pexels.com/photos/40192700/pexels-photo-40192700.jpeg?auto=compress&cs=tinysrgb&w=800&h=800&fit=crop",
                    alt: "Filmmaker operating camera equipment at an outdoor event",
                  },
                ].map((t) => (
                  <div key={t.img} className="group overflow-hidden rounded-2xl">
                    <img
                      src={t.img}
                      alt={t.alt}
                      loading="lazy"
                      className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
