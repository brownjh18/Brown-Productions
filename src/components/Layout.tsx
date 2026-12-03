import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  ArrowRight,
  AtSign,
  CalendarCheck,
  Check,
  Clapperboard,
  Globe,
  MapPin,
  Menu,
  Phone,
  Share2,
  X,
} from "lucide-react";
import { NAV_LINKS } from "../data";

function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <div className="relative z-[60] flex items-center justify-center gap-3 bg-gold-400 px-4 py-2 text-center">
      <span className="hidden h-1.5 w-1.5 rounded-full bg-espresso-950 sm:block" aria-hidden="true" />
      <p className="text-[12.5px] font-semibold tracking-wide text-espresso-950">
        Now booking 2026–2027 · Only 6 Signature dates left this season
        <Link to="/booking" className="ml-2 underline underline-offset-2 hover:no-underline">
          Check your date →
        </Link>
      </p>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 rounded-full p-1 text-espresso-950/70 hover:bg-espresso-950/10"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-espresso-950/85 backdrop-blur-xl"
          : "border-b border-transparent bg-espresso-950/40 backdrop-blur-md"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-espresso-950"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="group flex items-center gap-3" aria-label="Brown Productions home">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gold-400 text-espresso-950 shadow-[0_8px_30px_-6px_rgba(201,154,74,0.6)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            <span className="absolute inset-0 rounded-xl border border-white/30" aria-hidden="true" />
            <Clapperboard className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[19px] font-semibold tracking-tight text-cream-50">
              Brown <span className="italic font-light text-gold-300">Productions</span>
            </span>
            <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.22em] text-cream-50/55">
              Audio · Video · Studio
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-[14px] font-medium transition ${
                  isActive
                    ? "bg-white/[0.1] text-cream-50"
                    : "text-cream-50/75 hover:bg-white/[0.07] hover:text-cream-50"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+256742076375"
            className="flex items-center gap-2 text-[13.5px] font-medium text-cream-50/70 hover:text-cream-50"
          >
            <Phone className="h-4 w-4 text-gold-400" />
            +256 742 076375
          </a>
          <Link
            to="/booking"
            className="group inline-flex items-center gap-2 rounded-full bg-cream-50 px-5 py-2.5 text-[14px] font-semibold text-espresso-950 transition-all duration-300 hover:bg-gold-300 hover:shadow-[0_10px_36px_-8px_rgba(217,173,98,0.7)]"
          >
            <CalendarCheck className="h-4 w-4" />
            Book a date
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-cream-50 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={`grid overflow-hidden transition-all duration-500 lg:hidden ${
          open ? "grid-rows-[1fr] border-t border-white/10" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="space-y-1 bg-espresso-950/95 px-5 py-5 backdrop-blur-xl">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-[15px] font-medium ${
                    isActive ? "bg-white/[0.08] text-cream-50" : "text-cream-50/85 hover:bg-white/[0.06] hover:text-cream-50"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/booking"
              onClick={() => setOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-gold-400 px-4 py-3.5 text-[15px] font-bold text-espresso-950"
            >
              <CalendarCheck className="h-4 w-4" /> Check availability
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="border-t border-white/10 bg-espresso-950" aria-label="Footer">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1.2fr]">
          <div>
            <Link to="/" className="flex items-center gap-3" aria-label="Brown Productions home">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-400 text-espresso-950">
                <Clapperboard className="h-5 w-5" />
              </span>
              <span className="font-display text-[19px] font-semibold text-cream-50">
                Brown <span className="italic font-light text-gold-300">Productions</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-cream-50/60">
              Cinema video + studio audio for weddings, concerts, corporate events, and studio sessions.
              Based in Kampala, Uganda, available nationwide.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { icon: AtSign, label: "Instagram" },
                { icon: Globe, label: "YouTube" },
                { icon: Share2, label: "Facebook" },
              ].map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-cream-50/70 transition hover:border-gold-400 hover:bg-gold-400 hover:text-espresso-950"
                >
                  <s.icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Services">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream-50/45">Services</p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {[
                { l: "Wedding films", to: "/services" },
                { l: "Concert recording", to: "/services" },
                { l: "Corporate & galas", to: "/services" },
                { l: "Studio sessions", to: "/studio" },
                { l: "Live streaming", to: "/services" },
                { l: "Podcasts", to: "/studio" },
              ].map((l) => (
                <li key={l.l}>
                  <Link to={l.to} className="text-cream-50/70 transition hover:text-gold-300">
                    {l.l}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream-50/45">Company</p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {[
                { l: "Selected work", to: "/work" },
                { l: "The studio", to: "/studio" },
                { l: "Gallery", to: "/gallery" },
                { l: "Stories", to: "/stories" },
                { l: "Pricing", to: "/pricing" },
                { l: "FAQ", to: "/faq" },
                { l: "Book a date", to: "/booking" },
              ].map((l) => (
                <li key={l.l}>
                  <Link to={l.to} className="text-cream-50/70 transition hover:text-gold-300">
                    {l.l}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream-50/45">
              Backstage pass · monthly
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-cream-50/60">
              Real films, audio tips, and first dibs on peak dates. One email a month.
            </p>
            {subscribed ? (
              <p className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-300/25 bg-emerald-400/10 px-4 py-3 text-[14px] font-semibold text-emerald-200">
                <Check className="h-4 w-4" /> You’re on the list. Welcome backstage!
              </p>
            ) : (
              <form
                className="mt-4 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubscribed(true);
                }}
              >
                <label htmlFor="nl-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="nl-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="min-w-0 flex-1 rounded-full border border-white/12 bg-white/[0.05] px-5 py-3 text-[14px] text-cream-50 placeholder:text-cream-50/35 focus:border-gold-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-cream-50 px-5 py-3 text-[14px] font-bold text-espresso-950 transition hover:bg-gold-300"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
            <p className="mt-4 flex items-center gap-2 text-[12.5px] text-cream-50/45">
              <MapPin className="h-3.5 w-3.5" /> Kampala, Uganda
            </p>
            <a
              href="mailto:brownjh18@gmail.com"
              className="mt-2 flex items-center gap-2 text-[12.5px] text-cream-50/45 transition hover:text-gold-300"
            >
              <AtSign className="h-3.5 w-3.5" /> brownjh18@gmail.com
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-[12.5px] text-cream-50/45">
            © 2026 Brown Productions LLC. All moments reserved.
          </p>
          <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-cream-50/40">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-hidden="true" />
            REC · 4K · 32-TRACK · EST. 2014
          </p>
          <div className="flex gap-5 text-[12.5px] text-cream-50/45">
            <a href="#" className="hover:text-cream-50">Privacy</a>
            <a href="#" className="hover:text-cream-50">Terms</a>
            <a href="#" className="hover:text-cream-50">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Layout() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-espresso-950 font-sans text-cream-50 antialiased">
      <AnnouncementBar />
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
