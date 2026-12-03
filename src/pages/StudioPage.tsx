import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  Camera,
  Check,
  Clock,
  Disc3,
  Heart,
  MapPin,
  Mic,
  Music,
  Radio,
  Users,
} from "lucide-react";
import { Reveal } from "../components/ui";

const steps = [
  {
    n: "01",
    title: "Lock your date",
    copy: "Tell us the venue + vibe. We check crew, confirm audio inputs with your DJ/band/AV team, and hold your date for 7 days.",
    icon: Calendar,
  },
  {
    n: "02",
    title: "We scout + plan",
    copy: "Site walk or virtual scout, shot list, mic plot, lighting plan, and a run-of-show built with your planner.",
    icon: MapPin,
  },
  {
    n: "03",
    title: "We capture it all",
    copy: "Invisible when it matters, everywhere when it counts. Redundant recording on every camera and every audio track.",
    icon: Camera,
  },
  {
    n: "04",
    title: "You relive it",
    copy: "48-hour teaser, then cinema film + mastered audio. Share-ready cuts for socials, plus archival masters for life.",
    icon: Heart,
  },
];

export default function StudioPage() {
  return (
    <section aria-labelledby="studio-heading" className="relative overflow-hidden bg-espresso-950 py-20 sm:py-28">
      <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-gold-500/10 blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-400/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-300">
                <Mic className="h-3.5 w-3.5" /> Studio + Live, under one roof
              </p>
            </Reveal>
            <Reveal delay={100}>
              <h1 id="studio-heading" className="mt-5 font-display text-4xl font-medium tracking-tight text-cream-50 sm:text-5xl">
                Record it live.
                <br />
                <span className="italic font-light text-gold-300">Perfect it in-studio.</span>
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-cream-50/70">
                Your wedding vows recorded on the day, then sweetened in our vocal booth. Your concert
                captured multitrack, then mixed like a record. Nobody else gives you both rooms.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Reveal delay={220}>
                <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-espresso-900">
                  <img
                    src="https://images.pexels.com/photos/14699461/pexels-photo-14699461.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900&fit=crop"
                    alt="Camera operator working in a professional studio setup"
                    className="aspect-[4/3] w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="p-6">
                    <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-gold-300">
                      <Disc3 className="h-4 w-4" /> The Studio
                    </p>
                    <h2 className="mt-2 font-display text-[22px] font-medium text-cream-50">Treated. Tuned. Ready.</h2>
                    <ul className="mt-4 space-y-2 text-[14px] text-cream-50/70">
                      {["Live room + isolated vocal booth", "Neumann U87 · SM7B · vintage ribbons", "Mix + master with stems included"].map((x) => (
                        <li key={x} className="flex gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /> {x}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[13px] font-semibold text-cream-50">
                      from UGX 150,000 <span className="font-normal text-cream-50/55">· studio session</span>
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={300}>
                <div className="group relative overflow-hidden rounded-3xl border border-gold-500/25 bg-espresso-800">
                  <img
                    src="https://images.pexels.com/photos/33419097/pexels-photo-33419097.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900&fit=crop"
                    alt="Videographer capturing event highlights with a gimbal outdoors"
                    className="aspect-[4/3] w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="p-6">
                    <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-gold-300">
                      <Radio className="h-4 w-4" /> On Location
                    </p>
                    <h2 className="mt-2 font-display text-[22px] font-medium text-cream-50">We bring the studio.</h2>
                    <ul className="mt-4 space-y-2 text-[14px] text-cream-50/70">
                      {["Portable 32-track rig + backup", "Silent, planner-friendly crew", "Venue + vendor coordination done"].map((x) => (
                        <li key={x} className="flex gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" /> {x}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[13px] font-semibold text-cream-50">
                      from UGX 300,000 <span className="font-normal text-cream-50/55">· Kampala & nationwide</span>
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:pl-6">
            <Reveal>
              <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl sm:p-9">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cream-50/55">
                  How it works · zero stress
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium text-cream-50">
                  From “yes” to <span className="italic text-gold-300"> goosebumps</span>
                </h2>
                <div className="mt-7 space-y-2">
                  {steps.map((s, i) => (
                    <Reveal key={s.n} delay={i * 90}>
                      <div className="group flex gap-5 rounded-2xl border border-transparent p-4 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.05]">
                        <div className="flex flex-col items-center">
                          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-400 font-display text-[17px] font-semibold text-espresso-950">
                            {s.n}
                          </span>
                          {i < steps.length - 1 && (
                            <span className="mt-2 w-px flex-1 bg-white/12" aria-hidden="true" />
                          )}
                        </div>
                        <div className="pb-4">
                          <h3 className="flex items-center gap-2 text-[16px] font-semibold text-cream-50">
                            <s.icon className="h-4 w-4 text-gold-400" /> {s.title}
                          </h3>
                          <p className="mt-1.5 text-[14px] leading-relaxed text-cream-50/65">{s.copy}</p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div className="mt-4 flex flex-col gap-3 rounded-2xl bg-gold-400 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <Clock className="h-8 w-8 text-espresso-950" aria-hidden="true" />
                    <p className="text-[14px] font-semibold leading-snug text-espresso-950">
                      Average response time: 3 hours.
                      <span className="block font-normal">Real humans. No bots, no pressure.</span>
                    </p>
                  </div>
                  <Link
                    to="/booking"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-espresso-950 px-5 py-3 text-[14px] font-bold text-cream-50 transition hover:bg-espresso-800"
                  >
                    Start step 01 <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={120}>
          <div className="mt-12 grid gap-3 rounded-[28px] border border-white/10 bg-espresso-900 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
            {[
              { icon: Camera, k: "Cinema cameras", v: "Sony FX6 · FX3 · BRAW 4K120" },
              { icon: Mic, k: "Mic locker", v: "Sennheiser · DPA · Neumann" },
              { icon: Music, k: "Live multitrack", v: "32ch · redundant · timecoded" },
              { icon: Users, k: "Crew of 2–6", v: "Vetted, insured, invisible" },
            ].map((g) => (
              <div key={g.k} className="flex items-center gap-4 rounded-2xl px-3 py-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-gold-300">
                  <g.icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[14px] font-bold text-cream-50">{g.k}</span>
                  <span className="block text-[12.5px] text-cream-50/60">{g.v}</span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
