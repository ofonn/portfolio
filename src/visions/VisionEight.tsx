import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass, Copy } from "lucide-react";
import {
  BACKGROUND,
  CREDENTIALS,
  DISCIPLINES,
  FEATURED_WORK,
  OWNER,
  RANKED_WORKS,
} from "../data/portfolio";

interface VisionProps {
  onOpenNavigator: () => void;
  onCopyEmail: () => void;
}

const SECTORS = [
  "All",
  "Live Platforms",
  "Retail & Dining",
  "Education",
  "Healthcare",
  "Hospitality",
  "Fitness",
  "Food & Agro",
  "Open Source",
] as const;

/* Real scaled live website viewport — never a blank colored card */
function LiveViewportFrame({
  url,
  title,
  tall = false,
}: {
  url: string;
  title: string;
  tall?: boolean;
}) {
  return (
    <div
      className={`group relative w-full overflow-hidden bg-[#f2f1ee] ${
        tall ? "aspect-[16/10]" : "aspect-[16/10]"
      }`}
    >
      {/* Scaled real desktop render (1440px -> container width) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <iframe
          src={url}
          title={title}
          loading="lazy"
          tabIndex={-1}
          className="h-[250%] w-[250%] origin-top-left scale-[0.4] border-0 bg-white transition-transform duration-700 ease-out group-hover:scale-[0.415]"
        />
      </div>

      {/* Subtle top-right live pill + click overlay */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title} live`}
        className="absolute inset-0 z-10 flex items-end justify-between bg-gradient-to-t from-black/35 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      >
        <span className="rounded-full bg-white/95 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#0a0a0a] shadow-lg backdrop-blur">
          {url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#0a0a0a] px-4 py-1.5 text-[12px] font-bold text-white shadow-lg">
          Open Live
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </a>
    </div>
  );
}

export function VisionEight({ onOpenNavigator, onCopyEmail }: VisionProps) {
  const heroItems = [
    { name: "Evergreen", label: "Financial Operations", url: "https://evergreen-ops.vercel.app" },
    { name: "origins", label: "Cultural Archive", url: "https://origins-ng.pages.dev" },
    { name: "EatRight", label: "Office Lunch Concept", url: "https://ofonn.github.io/concepts/eatright-office-lunch/" },
    { name: "Patabah Books", label: "Booklist Pickup", url: "https://ofonn.github.io/concepts/patabah-booklist-pickup/" },
    { name: "Atmos", label: "Weather Assistant", url: "https://atmos-ofonime.vercel.app" },
  ];

  const [heroIdx, setHeroIdx] = useState(0);
  const [sector, setSector] = useState<string>("All");
  const [expanded, setExpanded] = useState(false);

  const primary = FEATURED_WORK.filter((w) => w.tier === "primary");
  const secondary = FEATURED_WORK.filter((w) => w.tier === "secondary");
  const topSix = RANKED_WORKS.slice(0, 6);

  const archive = useMemo(() => {
    const rest = RANKED_WORKS.slice(6);
    return sector === "All" ? rest : RANKED_WORKS.filter((w) => w.sector === sector);
  }, [sector]);

  const visible = expanded || sector !== "All" ? archive : archive.slice(0, 12);

  return (
    <div id="top" className="min-h-screen bg-white text-[#0a0a0a]">
      {/* Pure Monochrome Editorial Bar */}
      <header className="fixed inset-x-0 top-0 z-40 h-14 border-b border-[#0a0a0a]/10 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1320px] items-center justify-between px-6 text-[13px]">
          <a href="#top" className="font-kenter font-extrabold tracking-[-0.03em] text-[#0a0a0a]">
            OFONIME USUYAK
          </a>

          <nav className="hidden items-center gap-8 text-[#555] md:flex" aria-label="Primary">
            <a href="#featured" className="hover:text-[#0a0a0a]">Featured</a>
            <a href="#live-gallery" className="hover:text-[#0a0a0a]">Live Gallery</a>
            <a href="#capabilities" className="hover:text-[#0a0a0a]">Disciplines</a>
            <a href="#background" className="hover:text-[#0a0a0a]">Background</a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${OWNER.email}`}
              className="hidden text-[12.5px] font-semibold text-[#0a0a0a] underline underline-offset-4 sm:inline"
            >
              {OWNER.email}
            </a>
            <button
              type="button"
              onClick={onOpenNavigator}
              className="inline-flex items-center gap-1.5 border border-[#0a0a0a] px-3 py-1 font-mono text-[11px] font-semibold text-[#0a0a0a] transition-colors hover:bg-[#0a0a0a] hover:text-white"
            >
              <Compass className="h-3.5 w-3.5" />
              ⌘K
            </button>
          </div>
        </div>
      </header>

      {/* LIVING HERO: Interactive Index Left + Real Live Site Viewport Right */}
      <section className="mx-auto max-w-[1320px] px-6 pt-24 pb-16 md:pt-28 md:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="mb-5 font-mono text-[11px] tracking-[0.16em] text-[#666] uppercase">
              Living Monograph · {OWNER.location}
            </p>
            <h1 className="font-ceramic text-[clamp(3.2rem,6.5vw,5.4rem)] leading-[0.9] text-[#0a0a0a]">
              Real products, running live.
            </h1>
            <p className="mt-5 max-w-[40ch] text-[15px] leading-[1.65] text-[#555]">
              Hover or click any title below to inspect the live deployed site right here — no flat mockups, no filler.
            </p>

            {/* Interactive Live Switcher List */}
            <div className="mt-8 border-t border-[#0a0a0a]">
              {heroItems.map((item, idx) => {
                const active = heroIdx === idx;
                return (
                  <div
                    key={item.name}
                    onMouseEnter={() => setHeroIdx(idx)}
                    onClick={() => setHeroIdx(idx)}
                    className={`flex cursor-pointer items-center justify-between border-b border-[#0a0a0a]/15 py-3.5 transition-all ${
                      active ? "bg-[#0a0a0a] px-4 text-white" : "hover:px-2"
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] opacity-55">0{idx + 1}</span>
                      <span className="font-kenter text-[16px] font-bold tracking-[-0.02em]">
                        {item.name}
                      </span>
                      <span className={`text-[12.5px] ${active ? "text-white/70" : "text-[#666]"}`}>
                        {item.label}
                      </span>
                    </div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[12px] font-semibold"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-[#0a0a0a]/15">
              <div className="flex items-center justify-between border-b border-[#0a0a0a]/10 bg-[#f7f7f5] px-4 py-2.5 font-mono text-[11px] text-[#555]">
                <span>LIVE PREVIEW · {heroItems[heroIdx].name.toUpperCase()}</span>
                <a
                  href={heroItems[heroIdx].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0a0a0a] hover:underline"
                >
                  Open full site
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <LiveViewportFrame
                key={heroItems[heroIdx].url}
                url={heroItems[heroIdx].url}
                title={heroItems[heroIdx].name}
                tall
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Credentials Strip */}
      <section className="border-y border-[#0a0a0a] bg-[#fafaf8] py-12">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-8 px-6 md:grid-cols-4">
          {CREDENTIALS.map((c) => (
            <div key={c.title}>
              <div className="font-ceramic text-[46px] leading-none text-[#0a0a0a]">{c.metric}</div>
              <div className="mt-1.5 text-[13px] font-bold uppercase">{c.title}</div>
              <div className="mt-0.5 text-[12.5px] text-[#555]">{c.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED LIVE SPREADS (Evergreen, origins, lighter Atmos — every one with real live viewport) */}
      <section id="featured" className="scroll-mt-14 bg-white py-20">
        <div className="mx-auto max-w-[1320px] space-y-24 px-6">
          {primary.map((work, i) => (
            <motion.article
              key={work.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 gap-10 border-t-2 border-[#0a0a0a] pt-10 lg:grid-cols-12 lg:items-start"
            >
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#666] uppercase">
                  0{i + 1} · {work.label} · {work.specStatus}
                </p>
                <h2 className="font-ceramic mt-3 text-[clamp(3rem,6vw,5rem)] leading-[0.9] text-[#0a0a0a]">
                  {work.name}
                </h2>
                <p className="mt-4 text-[18px] leading-[1.4] font-semibold text-[#111]">
                  {work.concept}
                </p>
                <p className="mt-4 text-[14.5px] leading-[1.7] text-[#555]">{work.narrative}</p>
                <div className="mt-7">
                  <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#0a0a0a] px-6 py-3 text-[13px] font-bold text-white transition-opacity hover:opacity-80"
                  >
                    Visit {work.name}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="border border-[#0a0a0a]/15 lg:col-span-7">
                <LiveViewportFrame url={work.url} title={work.name} />
              </div>
            </motion.article>
          ))}

          {/* Lighter Atmos live row */}
          {secondary.map((work) => (
            <article
              key={work.id}
              className="grid grid-cols-1 gap-8 border-t border-[#0a0a0a]/25 pt-10 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#666] uppercase">
                  {work.label}
                </p>
                <h3 className="font-ceramic mt-1 text-[44px] leading-none">{work.name}</h3>
                <p className="mt-2 text-[14.5px] font-semibold">{work.concept}</p>
                <p className="mt-1.5 text-[13.5px] text-[#555]">{work.narrative}</p>
                <a
                  href={work.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-[13.5px] font-bold underline underline-offset-4"
                >
                  Open {work.name}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="border border-[#0a0a0a]/15 lg:col-span-8">
                <LiveViewportFrame url={work.url} title={work.name} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* LIVE GALLERY OF TOP 6 FAVORITES — REAL LIVE PREVIEWS, NOT SOLID COLOR BOXES */}
      <section id="live-gallery" className="scroll-mt-14 border-t border-[#0a0a0a] bg-[#fafaf8] py-24">
        <div className="mx-auto max-w-[1320px] px-6">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#666] uppercase">
                Live Gallery · Ranked Favorites
              </p>
              <h2 className="font-ceramic mt-2 text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.95]">
                Selected platforms &amp; bespoke concepts
              </h2>
            </div>
            <p className="text-[13.5px] text-[#555]">Every frame below is the actual live site.</p>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
            {topSix.map((item, idx) => (
              <div key={item.id} className="group">
                <div className="border border-[#0a0a0a]/15">
                  <LiveViewportFrame url={item.url} title={item.name} />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#0a0a0a]/15 pb-4">
                  <div>
                    <span className="font-mono text-[11px] text-[#666]">
                      0{idx + 1} · {item.sector}
                    </span>
                    <h3 className="font-kenter mt-1 text-[21px] font-bold tracking-[-0.025em]">
                      {item.name}
                    </h3>
                    <p className="text-[13.5px] text-[#555]">
                      {item.purpose} — {item.headline}
                    </p>
                  </div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-[13px] font-bold underline underline-offset-4 hover:opacity-60"
                  >
                    Open
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Sector Archive */}
          <div className="mt-20 pt-6">
            <div className="mb-8 flex gap-5 overflow-x-auto border-b border-[#0a0a0a]/15 pb-3 text-[13px] font-semibold">
              {SECTORS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSector(s);
                    setExpanded(false);
                  }}
                  className={`shrink-0 pb-1 ${
                    sector === s
                      ? "border-b-2 border-[#0a0a0a] text-[#0a0a0a]"
                      : "text-[#666] hover:text-[#0a0a0a]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-x-14 md:grid-cols-2">
              {visible.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline justify-between gap-4 border-b border-[#0a0a0a]/15 py-3.5 hover:border-[#0a0a0a]"
                >
                  <div className="min-w-0">
                    <span className="font-kenter font-bold">{item.name}</span>
                    <span className="text-[13.5px] text-[#555]"> · {item.purpose}</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              ))}
            </div>

            {sector === "All" && archive.length > 12 && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-7 text-[13.5px] font-bold underline underline-offset-4 hover:opacity-60"
              >
                {expanded ? "Show fewer" : `Show all ${archive.length} remaining works`}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* DISCIPLINES & BACKGROUND */}
      <section id="capabilities" className="scroll-mt-14 border-t border-[#0a0a0a] bg-white py-24">
        <div className="mx-auto max-w-[1320px] px-6">
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#666] uppercase">
            Engineering Disciplines
          </p>
          <h2 className="font-ceramic mt-2 mb-14 text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.95]">
            Capabilities
          </h2>

          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-3">
            {DISCIPLINES.map((d, i) => (
              <div key={d.title} className="border-t-2 border-[#0a0a0a] pt-5">
                <span className="font-mono text-[11px] text-[#666]">0{i + 1}</span>
                <h3 className="font-kenter mt-1 text-[18px] font-bold">{d.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#555]">{d.summary}</p>
                <p className="mt-4 font-mono text-[11px] text-[#0a0a0a]">{d.areas.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="background" className="scroll-mt-14 border-t border-[#0a0a0a]/20 bg-[#fafaf8] py-20">
        <div className="mx-auto max-w-[1320px] px-6">
          <h2 className="font-ceramic mb-12 text-[42px] leading-none">Background</h2>
          <div className="grid grid-cols-1 gap-x-14 gap-y-10 md:grid-cols-2">
            {BACKGROUND.map((b) => (
              <div key={b.title + b.org} className="border-t border-[#0a0a0a]/20 pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-kenter text-[16.5px] font-bold">{b.title}</h3>
                  <span className="font-mono text-[11px] text-[#666]">{b.period}</span>
                </div>
                <p className="mt-1 text-[13px] font-semibold text-[#333]">{b.org}</p>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#555]">{b.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="border-t-2 border-[#0a0a0a] bg-[#0a0a0a] py-20 text-white">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-8 px-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.16em] text-white/55 uppercase">Contact</p>
            <a
              href={`mailto:${OWNER.email}`}
              className="font-ceramic mt-2 block text-[clamp(2rem,5vw,4rem)] leading-none text-white hover:opacity-75"
            >
              {OWNER.email}
            </a>
          </div>
          <div className="flex items-center gap-6 text-[13.5px] font-semibold">
            <button type="button" onClick={onCopyEmail} className="inline-flex items-center gap-1.5 hover:opacity-75">
              <Copy className="h-3.5 w-3.5" />
              Copy email
            </button>
            <a href={OWNER.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:opacity-75">
              github.com/{OWNER.handle}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
