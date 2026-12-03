import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  AudioLines,
  Award,
  BadgeCheck,
  CalendarCheck,
  ExternalLink,
  Heart,
  Play,
  ShieldCheck,
  Star,
  X,
  Zap,
} from "lucide-react";
import { Counter, Reveal, useTimecode } from "../components/ui";

const CLIENTS = [
  {
    name: "Kaffii Kanimal Feeds",
    url: "https://www.tiktok.com/@kaffiikanimalfeeds",
    status: "Currently working with",
  },
  {
    name: "AK Fresh Fruits",
    url: "https://www.tiktok.com/@akfreshfruits",
    status: "Currently working with",
  },
  {
    name: "The Wake Band",
    url: "https://www.tiktok.com/@thewakeband",
    status: "Currently working with",
  },
];

function Hero() {
  const [showReel, setShowReel] = useState(false);
  const tc = useTimecode();

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.pexels.com/photos/32068856/pexels-photo-32068856.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
          className="h-full w-full object-cover"
        >
          <source
            src="https://videos.pexels.com/video-files/39204687/16681866_1920_1080_24fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-espresso-950/72" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-espresso-950" style={{ maskImage: "radial-gradient(120% 100% at 50% 100%, black 20%, transparent 70%)", WebkitMaskImage: "radial-gradient(120% 100% at 50% 100%, black 20%, transparent 70%)" }} />
        <div className="absolute -left-24 top-24 h-96 w-96 rounded-full bg-gold-500/20 blur-[110px]" />
        <div className="absolute -right-24 bottom-10 h-[28rem] w-[28rem] rounded-full bg-[#7a2e1d]/30 blur-[120px]" />
        <div className="dot-grid absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.07] py-1.5 pl-2 pr-4 backdrop-blur-xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-red-300">
                  <span className="h-2 w-2 animate-pulse-dot rounded-full bg-red-500" aria-hidden="true" />
                  Rec
                </span>
                <span className="text-[13px] font-medium text-cream-50/90">
                  Now booking 2026–2027 · Weddings · Concerts · Studio
                </span>
              </div>
            </Reveal>

            <Reveal delay={110}>
              <h1
                id="hero-heading"
                className="mt-6 font-display text-[42px] font-medium leading-[1.02] tracking-tight text-cream-50 sm:text-6xl lg:text-[76px]"
              >
                Your moment,
                <br />
                <span className="italic font-light text-gold-300">mastered</span> in
                <br />
                sound & cinema.
              </h1>
            </Reveal>

            <Reveal delay={210}>
              <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-cream-50/75 sm:text-lg">
                Brown Productions pairs cinema-grade video with studio-grade live audio — so your wedding,
                concert, or keynote doesn't just get filmed. It gets{" "}
                <span className="font-semibold text-cream-50">felt, heard, and kept forever.</span>
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/booking"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold-400 px-7 py-4 text-[15px] font-bold text-espresso-950 shadow-[0_18px_50px_-12px_rgba(201,154,74,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-300 hover:shadow-[0_24px_60px_-12px_rgba(217,173,98,0.75)] active:translate-y-0"
                >
                  <CalendarCheck className="h-5 w-5" />
                  Check my date
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <button
                  onClick={() => setShowReel(true)}
                  className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/[0.07] px-6 py-4 text-[15px] font-semibold text-cream-50 backdrop-blur-xl transition-all duration-300 hover:border-white/30 hover:bg-white/[0.12]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-50 text-espresso-950 transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  </span>
                  Watch showreel · 1:24
                </button>
              </div>
            </Reveal>

            <Reveal delay={380}>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5" aria-hidden="true">
                    {["AE", "MB", "PN", "SR"].map((t, i) => (
                      <span
                        key={t}
                        className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-espresso-950 text-[11px] font-bold ${
                          i % 2 === 0 ? "bg-gold-400 text-espresso-950" : "bg-espresso-700 text-cream-100"
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="text-[13px] leading-tight">
                    <span className="flex items-center gap-1" aria-label="Rated 4.9 out of 5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
                      ))}
                    </span>
                    <span className="mt-1 block font-semibold text-cream-50">
                      4.9/5 <span className="font-normal text-cream-50/60">· 120+ reviews</span>
                    </span>
                  </div>
                </div>
                <div className="hidden h-10 w-px bg-white/12 sm:block" aria-hidden="true" />
                <div className="flex items-center gap-6 text-[13px]">
                  <span>
                    <strong className="block font-display text-xl text-cream-50">
                      <Counter to={850} suffix="+" />
                    </strong>
                    <span className="text-cream-50/60">events captured</span>
                  </span>
                  <span>
                    <strong className="block font-display text-xl text-cream-50">
                      <Counter to={12} />
                      yrs
                    </strong>
                    <span className="text-cream-50/60">behind the board</span>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={250} className="relative">
            <div className="animate-float-slow relative">
              <div className="overflow-hidden rounded-[28px] border border-white/15 bg-espresso-900 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)]">
                <div className="flex items-center justify-between border-b border-white/10 bg-espresso-900 px-5 py-3.5">
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-cream-50/60">
                    BROWN_REEL_2026.MP4
                  </p>
                  <span className="flex items-center gap-1.5 font-mono text-[11px] text-red-300">
                    <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-red-500" /> LIVE
                  </span>
                </div>
                <button
                  onClick={() => setShowReel(true)}
                  className="group relative block w-full text-left"
                  aria-label="Play Brown Productions showreel"
                >
                  <img
                    src="https://images.pexels.com/photos/33419097/pexels-photo-33419097.jpeg?auto=compress&cs=tinysrgb&w=1200&h=750&fit=crop"
                    alt="Videographer capturing a live event with professional camera gear in Uganda"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="eager"
                  />
                  <span className="absolute inset-0 bg-espresso-950/35 transition group-hover:bg-espresso-950/20" aria-hidden="true" />
                  <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-cream-50 text-espresso-950 shadow-[0_0_0_12px_rgba(250,246,238,0.15)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_0_18px_rgba(250,246,238,0.12)]">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </span>
                  </span>
                  <span className="absolute bottom-16 left-5 flex h-8 items-end gap-1" aria-hidden="true">
                    {[14, 26, 18, 30, 12, 24, 16, 28, 20, 10, 22, 15, 27, 19, 13].map((h, i) => (
                      <span
                        key={i}
                        className="w-1 rounded-full bg-gold-300/90"
                        style={{ height: h, opacity: 0.9 - i * 0.03 }}
                      />
                    ))}
                  </span>
                </button>
                <div className="bg-espresso-900 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Play className="h-4 w-4 fill-cream-50 text-cream-50" aria-hidden="true" />
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/12" aria-hidden="true">
                      <div className="h-full w-[38%] rounded-full bg-gold-400" />
                    </div>
                    <span className="font-mono text-[11px] text-cream-50/70 tabular-nums">{tc}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {["4K HDR", "32-TRACK AUDIO", "DRONE", "SAME-DAY TEASER"].map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-cream-50/75"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -left-3 top-16 hidden rounded-2xl border border-white/12 bg-espresso-950/85 px-4 py-3 backdrop-blur-xl sm:block lg:-left-10">
                <p className="flex items-center gap-2 text-[12px] font-semibold text-cream-50">
                  <AudioLines className="h-4 w-4 text-gold-400" /> Studio-grade audio
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-cream-50/55">−14 LUFS · mastered</p>
              </div>
              <div className="absolute -right-3 bottom-24 hidden rounded-2xl border border-white/12 bg-espresso-950/85 px-4 py-3 backdrop-blur-xl sm:block lg:-right-8">
                <p className="flex items-center gap-2 text-[12px] font-semibold text-cream-50">
                  <BadgeCheck className="h-4 w-4 text-gold-400" /> Fully insured
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-cream-50/55">venues love us</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={450}>
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-cream-50/50">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" />
              Scroll — the good stuff is below
            </p>
            <div className="flex items-center gap-5 text-[13px] text-cream-50/60">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-gold-400" /> Backup on every take
              </span>
              <span className="hidden items-center gap-1.5 sm:flex">
                <Zap className="h-4 w-4 text-gold-400" /> 48-hr sneak peek
              </span>
              <span className="hidden items-center gap-1.5 md:flex">
                <Heart className="h-4 w-4 text-gold-400" /> Loved by clients across Uganda
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      {showReel && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-espresso-950/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Showreel video"
          onClick={() => setShowReel(false)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-espresso-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <p className="font-mono text-[12px] tracking-[0.18em] text-cream-50/70">BROWN PRODUCTIONS — SHOWREEL ’26</p>
              <button
                onClick={() => setShowReel(false)}
                className="rounded-full border border-white/15 p-2 text-cream-50 hover:bg-white/10"
                aria-label="Close showreel"
                autoFocus
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <video
              controls
              autoPlay
              playsInline
              className="aspect-video w-full bg-black"
              poster="https://images.pexels.com/photos/33419097/pexels-photo-33419097.jpeg?auto=compress&cs=tinysrgb&w=1200&h=750&fit=crop"
            >
              <source src="https://videos.pexels.com/video-files/13082773/13082773-hd_1920_1080_60fps.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[14px] text-cream-50/70">
                Weddings · concerts · corporate events — captured with clean audio and cinema visuals.
              </p>
              <Link
                to="/booking"
                onClick={() => setShowReel(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 text-[14px] font-bold text-espresso-950 hover:bg-gold-300"
              >
                Get this for my event <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function SocialProof() {
  return (
    <section aria-label="Companies we work with" className="relative border-y border-white/10 bg-espresso-900">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <Reveal>
          <p className="text-center font-mono text-[11px] uppercase tracking-[0.24em] text-cream-50/50">
            Companies we’ve worked with & currently working with
          </p>
        </Reveal>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {CLIENTS.map((c, i) => (
            <Reveal key={c.name} delay={i * 100}>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-5 transition hover:border-gold-500/40 hover:bg-white/[0.06]"
              >
                <div>
                  <p className="font-display text-[20px] font-medium text-cream-50 group-hover:text-gold-200">
                    {c.name}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-2 text-[12px] font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                    {c.status}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/12 text-cream-50/70 transition group-hover:border-gold-400/40 group-hover:text-gold-300">
                  <ExternalLink className="h-4 w-4" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            { icon: Award, title: "Trusted event coverage", sub: "Weddings, concerts, corporate & studio" },
            { icon: Star, title: "4.9 from 120+ reviews", sub: "Loved by couples, artists & brands" },
            { icon: ShieldCheck, title: "Professional & reliable", sub: "Prepared crew, backup gear, clean delivery" },
          ].map((b, i) => (
            <Reveal key={b.title} delay={i * 100}>
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition hover:border-gold-500/40 hover:bg-white/[0.06]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-300">
                  <b.icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[14.5px] font-semibold text-cream-50">{b.title}</span>
                  <span className="block text-[13px] text-cream-50/60">{b.sub}</span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <SocialProof />
    </>
  );
}
