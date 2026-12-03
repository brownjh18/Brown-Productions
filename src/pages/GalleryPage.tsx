import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, FolderOpen, ImageIcon, Images, PlayCircle, RefreshCw } from "lucide-react";
import { Reveal } from "../components/ui";

type MediaItem = { id: string; name: string; type: "image" | "video" };
type GalleryGroup = { name: string; folderId: string; items: MediaItem[] };

const FALLBACK_GROUPS: GalleryGroup[] = [
  {
    name: "Adonai - VBS & Medical Camp",
    folderId: "15ENCwgSz9k4f_2p0DjI4C9vxzgDt1xOr",
    items: [
      { id: "1shBqyF7c-O_DqC69MdeldYXQBv_GgsQW", name: "AK FF-62.jpg", type: "image" },
      { id: "14iNWYaTRaDXltaf-RAYVrLXgcHTlZ37b", name: "AK FF-65.jpg", type: "image" },
      { id: "1VS4ge6PWvl9Sz9BquKXVW9ScuVLFV5sQ", name: "AK FF-66.jpg", type: "image" },
      { id: "1LmGxJiWEy89DIiGpHhNh3dX-jj3pTC1M", name: "AK FF-73.jpg", type: "image" },
      { id: "13i7dhClONNPUIoeltGjw56NoC-y0gw80", name: "AK FF-79.jpg", type: "image" },
      { id: "1UDNJsr4VJ2za4p-UJFi3wmKYZBQH_m12", name: "AMC-2.jpg", type: "image" },
      { id: "1CJ4yNnB_gQ-_6rzIrWVrV4QIMUnK-Hle", name: "AMC-36.jpg", type: "image" },
      { id: "1zA4KILpuWwZ6AirBqIBQRWav-1qs2-E9", name: "AMC-100.jpg", type: "image" },
      { id: "1mPcCQDwOgCVuMXSJTSAkzg_lAKI8tFrC", name: "AMC-185.jpg", type: "image" },
      { id: "1FGptd4ECi6i3-BkjrQCypEMiuIcJlO0Y", name: "AMC-222.jpg", type: "image" },
      { id: "16VHtkLbNXOVvdm6MGvFi7KyxwDEt469u", name: "AMC-288.jpg", type: "image" },
      { id: "1QQKwRe-chEObOzVsv7rrlggy9FY_99Zc", name: "AMC-319.jpg", type: "image" },
      { id: "1iMWGM9V787ub-2EW8DwsIUEXBKy5cMrZ", name: "AMC-409.jpg", type: "image" },
      { id: "1kW-edCBmogYw54Non3ukPHSkQ8V3FnxZ", name: "AMC-410.jpg", type: "image" },
      { id: "1s_wD0Zp6HvVlxLqLYRH2HScgEt9KBxWy", name: "AMCN-124.jpg", type: "image" },
      { id: "1Kjeu9MucOSPpWR9H1Ee9kjoE_S3PGdcx", name: "AMCN-287.jpg", type: "image" },
      { id: "1gvwVVwLSUhC0gomUOaaCAlzdWCym-Gv9", name: "AMCN-303.jpg", type: "image" },
      { id: "1EBnT8M7zCl4DmovaRqm1X4BN4Y3xIDsy", name: "AMCN-344.jpg", type: "image" },
      { id: "1FWSpFsq9JQnHuqUfHKPbROZ_vRH6QSPE", name: "AMCN-411.jpg", type: "image" },
      { id: "1arzI-KzA6s0cebL0jtt2Xy3mMWhDNiOl", name: "AMCN-432.jpg", type: "image" },
      { id: "1xFattHCFxU0Eslwit7o_Q0vZzdoXW_OZ", name: "AMCN-457.jpg", type: "image" },
      { id: "1kavMPSdSGlgZtPADiHF1S87vwj-xk5Qp", name: "AMCN-538.jpg", type: "image" },
    ],
  },
  {
    name: "Camping",
    folderId: "1p2nUtfjlUPAeiJd8OfuqE8QeYN4YrOM-",
    items: [
      { id: "16wjFibMhao72hGrXeLpPzMOOlAREDhlR", name: "ABU-117.jpg", type: "image" },
      { id: "1xPZtVaURgncfoPLY4puLOFiAZzse6WIl", name: "ABU-119.jpg", type: "image" },
      { id: "1oFdLVHcM2Q41POWwq9Xkqpnd3BCd3fxs", name: "ABU-130.jpg", type: "image" },
      { id: "1NMpkC9BwGVQliu4Zx2N_Uz9dyJOAsGrb", name: "ABU-131.jpg", type: "image" },
      { id: "1poXgk6p3sV5Me9iKQTp2Q5RmEDD8kaJN", name: "ABU-149.jpg", type: "image" },
      { id: "1Zn-6p7wzyHCbbT3vfgKKMg--gRGIYGHx", name: "ABU-151.jpg", type: "image" },
      { id: "1Y1tuV7o8u-yKFb0AnkqN-gom55lQOCwL", name: "ABU-153.jpg", type: "image" },
      { id: "1L07uA9njaHABIV0Qx2tmik1c4f-DBVYq", name: "ABU-155.jpg", type: "image" },
      { id: "1NiXg5WuzB_GjYZIim6uGWgcHtmSzj8X7", name: "ABU-161.jpg", type: "image" },
      { id: "1ZW8nTVqBF6s8KZHnRA1Cn5uPSt5pFuuf", name: "ABU-175.jpg", type: "image" },
      { id: "1Yy6ThBh9iOJSzyukZ0bsoV5Pd7rZ1m2R", name: "ABU-178.jpg", type: "image" },
      { id: "1Sa9yVnsay80ED1-8tEwVoJLKHBRciWVo", name: "ABU-183.jpg", type: "image" },
      { id: "1iL-j7PrjJ7Gcp3ppCnEQ3T8Bk0ZfS9GR", name: "ABU-189.jpg", type: "image" },
      { id: "1vT7TwfaSthKqpYe-ftXj-3HKJZjninp2", name: "ABU-194.jpg", type: "image" },
      { id: "1KvZo6viYWlUKYpZGcJTlFGuLWC1WCQBS", name: "ABU-199.jpg", type: "image" },
      { id: "1xR_PYgqeLie8iMIDRvskDOkEPofUndgX", name: "ABU-206.jpg", type: "image" },
      { id: "1mPSDwAeKg9z6VlkvsZI_XC2xFclx-pjU", name: "ABU-208.jpg", type: "image" },
      { id: "10Uny9W4rbQCUYWZW1GBWj-0doWwYXGyN", name: "ABU-210.jpg", type: "image" },
      { id: "1eZqT7rG_DFjsI6fSn75-qlDnccDtoS_N", name: "ABU-217.jpg", type: "image" },
      { id: "1R_mym23_n5L4nn5scrKud6SAIyB4aKtX", name: "ABU-228.jpg", type: "image" },
      { id: "1JT1k7zmtXUicxae6dFKMy8QDWvh5OMZK", name: "ABU-237.jpg", type: "image" },
      { id: "11S3_X2lCkIWu4asWhPPhw0KVh_v_txr1", name: "ABU-241.jpg", type: "image" },
      { id: "1XgIvJXo0LGdd8F8tbkUmzdNK6UZZRJbl", name: "ABU-249.jpg", type: "image" },
      { id: "1VTpZ-IKOxVqSq0hCCnwd_CT7ffQkd1wp", name: "ABU-251.jpg", type: "image" },
      { id: "1QhBD_TeNMYKyI4tuFo39EMQ0DaNVqnBe", name: "ABU-252.jpg", type: "image" },
      { id: "1j_S_350POShsh_qrucoCewKn7WjklPgy", name: "ABU-256.jpg", type: "image" },
      { id: "1b0czZEJgL_Wvtw76BFZqbGupZ_R-yVDQ", name: "ABU-258.jpg", type: "image" },
    ],
  },
  {
    name: "Documentaries",
    folderId: "1oabkZlmWHIk-9d8mlPDU3CPCvZaKFj3o",
    items: [{ id: "1IfQFwusveoIu8yCAFR7tjXbD0OFGmMbE", name: "Discipleship.mov", type: "video" }],
  },
  {
    name: "Graduations",
    folderId: "1IwH4W0ETRpjb-5kB11DdHUd6UjKAy9x2",
    items: [{ id: "1wlB3lOv3i0lHcfb3Zbioo_eMKoe-o9oi", name: "GI-1.jpg", type: "image" }],
  },
  {
    name: "Highlights",
    folderId: "1qVlmEQXq5zGxSK2fnNSu-nrEPg4zj3yr",
    items: [],
  },
];

function filePreviewUrl(id: string) {
  return `https://drive.google.com/file/d/${id}/preview`;
}

function imageThumbUrl(id: string) {
  return `https://drive.google.com/thumbnail?id=${id}&sz=w1600`;
}

function imageFallbackUrl(id: string) {
  return `https://lh3.googleusercontent.com/d/${id}=w1600`;
}

function DriveImage({ id, alt, className }: { id: string; alt: string; className?: string }) {
  const [src, setSrc] = useState(imageThumbUrl(id));
  useEffect(() => {
    setSrc(imageThumbUrl(id));
  }, [id]);
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      className={className}
      onError={() => {
        setSrc((current) => (current === imageThumbUrl(id) ? imageFallbackUrl(id) : current));
      }}
    />
  );
}

function normalizeGroups(input: unknown): GalleryGroup[] | null {
  if (!Array.isArray(input)) return null;
  const groups: GalleryGroup[] = [];
  for (const g of input) {
    if (!g || typeof g !== "object") continue;
    const name = typeof (g as any).name === "string" ? (g as any).name : "";
    const folderId = typeof (g as any).folderId === "string" ? (g as any).folderId : "";
    const rawItems = Array.isArray((g as any).items) ? (g as any).items : [];
    if (!name || !folderId) continue;
    const items: MediaItem[] = rawItems
      .filter((it: any) => it && typeof it.id === "string" && (it.type === "image" || it.type === "video"))
      .map((it: any) => ({ id: it.id, name: typeof it.name === "string" ? it.name : it.id, type: it.type }));
    groups.push({ name, folderId, items });
  }
  return groups.length ? groups : null;
}

export default function GalleryPage() {
  const [groups, setGroups] = useState<GalleryGroup[]>(FALLBACK_GROUPS);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const [syncing, setSyncing] = useState(true);
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch("/api/gallery", { headers: { Accept: "application/json" } });
        if (!res.ok) return;
        const data = await res.json();
        const next = normalizeGroups(data?.groups);
        if (!cancelled && next) {
          setGroups(next);
          setActive((i) => Math.min(i, Math.max(0, next.length - 1)));
          setSynced(true);
        }
      } catch {
        // Keep fallback data when API is unavailable (e.g. GitHub Pages/static preview).
      } finally {
        if (!cancelled) setSyncing(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const group = groups[Math.min(active, groups.length - 1)] || groups[0];

  const counts = useMemo(() => {
    const images = group.items.filter((i) => i.type === "image").length;
    const videos = group.items.filter((i) => i.type === "video").length;
    return { images, videos };
  }, [group]);

  const imageItems = useMemo(() => group.items.filter((i) => i.type === "image"), [group]);
  const selectedIndex = selected ? imageItems.findIndex((i) => i.id === selected.id) : -1;

  const showPrev = () => {
    if (!imageItems.length) return;
    setSelected((current) => {
      const idx = current ? imageItems.findIndex((i) => i.id === current.id) : -1;
      const nextIdx = idx <= 0 ? imageItems.length - 1 : idx - 1;
      return imageItems[nextIdx];
    });
  };

  const showNext = () => {
    if (!imageItems.length) return;
    setSelected((current) => {
      const idx = current ? imageItems.findIndex((i) => i.id === current.id) : -1;
      const nextIdx = idx < 0 || idx >= imageItems.length - 1 ? 0 : idx + 1;
      return imageItems[nextIdx];
    });
  };

  useEffect(() => {
    if (!selected || selected.type !== "image") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); showPrev(); }
      if (e.key === "ArrowRight") { e.preventDefault(); showNext(); }
      if (e.key === "Escape") { e.preventDefault(); setSelected(null); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, imageItems]);

  return (
    <section aria-labelledby="gallery-heading" className="bg-cream-50 py-20 text-espresso-950 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-espresso-950 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-300">
              <Images className="h-3.5 w-3.5" /> Gallery
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 id="gallery-heading" className="mt-5 font-display text-4xl font-medium tracking-tight sm:text-5xl">
              Moments we've
              <span className="italic font-light text-gold-600"> captured.</span>
            </h1>
          </Reveal>
          <Reveal delay={170}>
            <p className="mt-4 text-[15.5px] leading-relaxed text-espresso-950/65">
              Browse photos and videos grouped by folder. Media is stored on Google Drive and previews/plays directly
              inside the website.
            </p>
          </Reveal>
        </div>

        <Reveal delay={220}>
          <div className="mt-10 overflow-hidden rounded-[28px] border border-espresso-950/10 bg-white shadow-[0_20px_60px_-30px_rgba(10,8,6,0.3)]">
            <div className="border-b border-espresso-950/10 p-4 sm:p-5">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery folders">
                {groups.map((g, i) => {
                  const isActive = i === active;
                  return (
                    <button
                      key={g.folderId}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActive(i);
                        setSelected(null);
                      }}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition ${
                        isActive
                          ? "bg-espresso-950 text-cream-50"
                          : "border border-espresso-950/12 bg-espresso-950/[0.03] text-espresso-950/70 hover:border-espresso-950/25 hover:text-espresso-950"
                      }`}
                    >
                      <FolderOpen className="h-4 w-4" />
                      {g.name}
                      <span className={`rounded-full px-2 py-0.5 text-[11px] ${isActive ? "bg-white/15 text-cream-50" : "bg-espresso-950/8 text-espresso-950/60"}`}>
                        {g.items.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-b border-espresso-950/10 px-5 py-4 sm:px-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[14px] font-semibold text-espresso-950">{group.name}</p>
                  <p className="text-[12.5px] text-espresso-950/55">
                    {counts.images} photo{counts.images !== 1 ? "s" : ""} · {counts.videos} video{counts.videos !== 1 ? "s" : ""}
                  </p>
                </div>
                <p className="inline-flex items-center gap-1.5 text-[11.5px] text-espresso-950/45">
                  <RefreshCw className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`} />
                  {syncing ? "Updating from Drive" : synced ? "Synced from Drive" : "Gallery"}
                </p>
              </div>
            </div>

            {group.items.length === 0 ? (
              <div className="px-6 py-16 text-center text-[15px] text-espresso-950/60">
                No media files found in this folder yet.
              </div>
            ) : (
              <div className="grid gap-4 p-4 sm:p-6 md:grid-cols-2 xl:grid-cols-3">
                {group.items.map((item) => (
                  <article key={item.id} className="overflow-hidden rounded-2xl border border-espresso-950/10 bg-espresso-950/[0.02]">
                    <div className="aspect-video bg-espresso-950/5">
                      {item.type === "video" ? (
                        <iframe
                          title={item.name}
                          src={filePreviewUrl(item.id)}
                          className="h-full w-full"
                          allow="autoplay; encrypted-media; fullscreen"
                          allowFullScreen
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelected(item)}
                          className="group relative block h-full w-full"
                          aria-label={`Preview ${item.name}`}
                        >
                          <DriveImage
                            id={item.id}
                            alt={item.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <span className="absolute inset-0 bg-espresso-950/0 transition group-hover:bg-espresso-950/10" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-2 px-4 py-3">
                      <span className="shrink-0 text-espresso-950/45">
                        {item.type === "video" ? <PlayCircle className="h-4 w-4" /> : <ImageIcon className="h-4 w-4" />}
                      </span>
                      <p className="min-w-0 truncate text-[13px] font-medium text-espresso-950/80" title={item.name}>
                        {item.name}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        {selected && selected.type === "image" && (
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-espresso-950/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
            onClick={() => setSelected(null)}
          >
            <div className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
              {imageItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-espresso-950/70 p-2.5 text-cream-50 backdrop-blur transition hover:bg-espresso-950/90 sm:left-4 sm:p-3"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-espresso-950/70 p-2.5 text-cream-50 backdrop-blur transition hover:bg-espresso-950/90 sm:right-4 sm:p-3"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-espresso-900">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3">
                  <p className="min-w-0 truncate text-[13px] font-semibold text-cream-50">{selected.name}</p>
                  <div className="flex shrink-0 items-center gap-3">
                    {imageItems.length > 1 && (
                      <span className="text-[12px] text-cream-50/55">{selectedIndex + 1} / {imageItems.length}</span>
                    )}
                    <button onClick={() => setSelected(null)} className="rounded-full border border-white/15 px-3 py-1.5 text-[12px] font-semibold text-cream-50 hover:bg-white/10">
                      Close
                    </button>
                  </div>
                </div>
                <DriveImage id={selected.id} alt={selected.name} className="max-h-[78vh] w-full bg-black object-contain" />
              </div>
            </div>
          </div>
        )}

        <Reveal delay={280}>
          <div className="mt-8 flex justify-center">
            <Link
              to="/booking"
              className="group inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-[15px] font-bold text-espresso-950 transition hover:bg-gold-300"
            >
              Book your date <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
