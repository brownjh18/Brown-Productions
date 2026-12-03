import { Link } from "react-router-dom";
import {
  Aperture,
  ArrowRight,
  AudioLines,
  Disc3,
  MonitorPlay,
  SlidersHorizontal,
  Sparkles,
  Video,
} from "lucide-react";
import { Reveal } from "../components/ui";

const feats = [
  {
    icon: Video,
    title: "Multi-cam 4K cinema",
    copy: "Three to four synced cinema cameras — wide, tight, roaming, and crane — so no vow, solo, or keynote slide is ever missed.",
    tag: "Blackmagic · Sony FX",
  },
  {
    icon: AudioLines,
    title: "32-track live audio",
    copy: "Direct board feeds plus lavs, podium, and room mics. Mixed and mastered in-studio to −14 LUFS streaming loudness.",
    tag: "Sound Devices · Sennheiser",
  },
  {
    icon: Disc3,
    title: "In-house studio",
    copy: "Track vocals, overdub vows, or cut a single in our treated live room with a Neumann & vintage mic locker.",
    tag: "Live room + vocal booth",
  },
  {
    icon: MonitorPlay,
    title: "Live stream + live edit",
    copy: "Bonded-cellular streaming with switched cameras and clean board audio. Same-day sizzle reels while guests are still dancing.",
    tag: "YouTube · Private pages",
  },
  {
    icon: Aperture,
    title: "Drone & gimbal",
    copy: "Licensed drone coverage for stunning venue reveals, plus smooth gimbal walk-throughs and dance-floor orbits.",
    tag: "Licensed drone pilot",
  },
  {
    icon: SlidersHorizontal,
    title: "Edit that respects music",
    copy: "Editors who actually mix. Cuts land on beats, speeches breathe, and crowd energy is shaped — never flattened.",
    tag: "Premiere · DaVinci · Pro Tools",
  },
];

export default function ServicesPage() {
  return (
    <section aria-labelledby="services-heading" className="relative overflow-hidden bg-espresso-950 py-20 sm:py-28">
      <div className="absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gold-500/10 blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-400/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-300">
              <Sparkles className="h-3.5 w-3.5" /> What you get
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 id="services-heading" className="mt-5 font-display text-4xl font-medium tracking-tight text-cream-50 sm:text-5xl">
              Everything captured.
              <br />
              <span className="italic font-light text-gold-300">Nothing missed.</span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-5 text-[16px] leading-relaxed text-cream-50/70">
              Most vendors give you pretty pictures with crunchy audio. We built Brown Productions to end
              that trade-off — a film crew and a record crew in one, obsessed with both.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {feats.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 110}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-espresso-900 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-500/40 hover:shadow-[0_30px_70px_-20px_rgba(201,154,74,0.35)]">
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gold-500/0 blur-3xl transition-all duration-500 group-hover:bg-gold-500/15" aria-hidden="true" />
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-400 text-espresso-950 shadow-[0_10px_28px_-8px_rgba(201,154,74,0.7)] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <f.icon className="h-6 w-6" strokeWidth={2} />
                </span>
                <h2 className="mt-5 font-display text-[21px] font-medium text-cream-50">{f.title}</h2>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-cream-50/65">{f.copy}</p>
                <p className="mt-5 inline-block rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-gold-300/90">
                  {f.tag}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-12 flex justify-center">
            <Link
              to="/booking"
              className="group inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-4 text-[15px] font-bold text-espresso-950 transition hover:bg-gold-300"
            >
              Book these services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
