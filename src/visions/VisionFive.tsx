import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Compass, Copy } from "lucide-react";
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

const PILLARS = [
  {
    num: "1",
    tag: "EVERGREEN",
    lines: ["Financial Operations", "Sales-to-bank evidence"],
    href: "https://evergreen-ops.vercel.app",
    external: true,
    bgStyle:
      "radial-gradient(circle at 30% 25%, rgba(48, 209, 88, 0.24), transparent 55%), repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 36px), #0a0c0e",
  },
  {
    num: "2",
    tag: "ORIGINS",
    lines: ["Cultural Archive", "Fact & legend in Nigeria"],
    href: "https://origins-ng.pages.dev",
    external: true,
    bgStyle:
      "radial-gradient(circle at 65% 30%, rgba(217, 247, 26, 0.2), transparent 55%), repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 28px), #0c0d0b",
  },
  {
    num: "3",
    tag: "ATMOS",
    lines: ["Weather & Trips", "Hyper-local briefings"],
    href: "https://atmos-ofonime.vercel.app",
    external: true,
    bgStyle:
      "radial-gradient(circle at 50% 25%, rgba(56, 189, 248, 0.24), transparent 56%), repeating-linear-gradient(135deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 24px), #090c11",
  },
  {
    num: "4",
    tag: "CAPABILITIES & WORK",
    lines: ["CI/CD, Scraping, Hardware", "& 30+ Ranked Concepts"],
    href: "#capabilities",
    external: false,
    bgStyle:
      "radial-gradient(circle at 50% 65%, rgba(217, 247, 26, 0.22), transparent 60%), repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 22px), #0b0b0c",
  },
] as const;

export function VisionFive({ onOpenNavigator, onCopyEmail }: VisionProps) {
  const [hoveredCol, setHoveredCol] = useState<number | null>(1);
  const [sector, setSector] = useState<string>("All");
  const [expanded, setExpanded] = useState(false);

  const primary = FEATURED_WORK.filter((w) => w.tier === "primary");
  const secondary = FEATURED_WORK.filter((w) => w.tier === "secondary");
  const topNine = RANKED_WORKS.filter((w) => w.highlight);

  const archive = useMemo(() => {
    return sector === "All"
      ? RANKED_WORKS.filter((w) => !w.highlight)
      : RANKED_WORKS.filter((w) => w.sector === sector);
  }, [sector]);

  const visible = expanded || sector !== "All" ? archive : archive.slice(0, 10);

  return (
    <div id="top" className="min-h-screen bg-[#f7f7f5] text-[#0e0e0e]">
      {/* V1 NAV HEADER BAR: Kenter Obsidian Glass */}
      <header className="font-kenter fixed inset-x-0 top-0 z-40 h-14 border-b border-white/[0.08] bg-[#06050a]/88 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1220px] items-center justify-between px-6 text-[13px]">
          <div className="hidden items-center gap-6 text-[#9e9eb0] md:flex">
            <a href="#pillars" className="transition-colors hover:text-white">Featured</a>
            <a href="#capabilities" className="transition-colors hover:text-white">Capabilities</a>
            <a href="#selected" className="transition-colors hover:text-white">Selected</a>
            <a href="#background" className="transition-colors hover:text-white">Background</a>
          </div>

          <a href="#top" className="text-[16px] font-extrabold tracking-[-0.03em] text-white">
            ofonn.
          </a>

          <div className="flex items-center gap-5">
            <a
              href={OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-[#9e9eb0] transition-colors hover:text-white sm:inline"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={onOpenNavigator}
              className="inline-flex items-center gap-1.5 text-[#c8b6ff] transition-colors hover:text-white"
              aria-label="Open Quick Jump"
            >
              <Compass className="h-3.5 w-3.5" />
              <span className="font-mono text-[11px]">⌘K</span>
            </button>
          </div>
        </div>
      </header>

      {/* V3 OPENING: Ceramic Architectural 65/35 Gallery Hero + Yellow Sun Disc + Black Spec Ledger */}
      <section className="relative overflow-hidden bg-[#f7f7f5] pt-14 text-[#0e0e0e]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[35%] bg-[#e6e7e9] md:block"
        />

        <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="relative pt-16 pb-16 md:pt-24 md:pb-20">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="relative flex items-center justify-center py-6 md:py-10"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-[62%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f7d94c] sm:h-60 sm:w-60 md:h-72 md:w-72"
              />
              <h1 className="font-ceramic relative z-10 text-center text-[clamp(4.2rem,14vw,11.5rem)] leading-[0.85] font-normal tracking-[0.04em] text-[#0e0e0e] uppercase">
                OFONIME
              </h1>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-8 text-[13px] leading-[1.65] text-[#222] md:grid-cols-12">
              <div className="md:col-span-3 md:col-start-2">
                <p className="font-medium text-[#0e0e0e]">Practice</p>
                <p className="mt-1 text-[#555]">Systems, products &amp; bespoke web design</p>
              </div>
              <div className="md:col-span-4">
                <p>
                  A curated body of work spanning financial reconciliation software, cultural archives, automated cloud pipelines, and original brand concepts.
                </p>
              </div>
              <div className="md:col-span-3 md:col-start-10">
                <p className="font-medium text-[#0e0e0e]">2026</p>
                <p className="mt-1 text-[#555]">
                  Based in Nigeria. Built for clarity, craft, and real operational use.
                </p>
              </div>
            </div>
          </div>

          <div className="h-[2px] w-full bg-[#0e0e0e]" />

          <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <div className="border-t border-[#0e0e0e] text-[13.5px]">
                {CREDENTIALS.map((c) => (
                  <div
                    key={c.title}
                    className="flex items-baseline justify-between gap-4 border-b border-[#0e0e0e] py-3"
                  >
                    <span className="font-medium text-[#0e0e0e]">{c.title}</span>
                    <span className="text-right text-[#444]">{c.metric}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 md:col-start-9">
              <p className="text-[13px] leading-[1.7] text-[#444]">
                Every entry below is live and verified. Templated duplicates have been removed so each piece stands on its own idea.
              </p>
              <a
                href="#pillars"
                className="mt-5 inline-flex items-center gap-1.5 border-b border-[#0e0e0e] pb-1 text-[13px] font-medium text-[#0e0e0e] hover:opacity-60"
              >
                Explore the work
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* V4 MIDDLE: Acid-Lime Strip + Signature 4-Column Kinetic Interactive Stage */}
      <div id="pillars" className="scroll-mt-14 grid h-11 w-full grid-cols-2 border-y border-[#0a0a0a] md:grid-cols-4">
        <div className="flex items-center gap-2 bg-[#0a0a0a] px-6 text-[11px] font-bold tracking-[0.14em] text-white uppercase">
          <span className="inline-block h-2 w-2 bg-[#d9f71a]" />
          <span>INDEX 01 — 04</span>
        </div>
        <div className="col-span-1 flex items-center justify-between bg-[#d9f71a] px-6 text-[11.5px] font-semibold text-[#0a0a0a] md:col-span-3">
          <span>HOVER OR SELECT A PILLAR TO ENTER</span>
          <span className="hidden font-mono sm:inline">LIVE BUILDS</span>
        </div>
      </div>

      <section className="grid min-h-[78vh] grid-cols-1 border-b border-[#0a0a0a] bg-white sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((col, idx) => {
          const active = hoveredCol === idx;
          return (
            <a
              key={col.num}
              href={col.href}
              target={col.external ? "_blank" : undefined}
              rel={col.external ? "noopener noreferrer" : undefined}
              onMouseEnter={() => setHoveredCol(idx)}
              onFocus={() => setHoveredCol(idx)}
              style={active ? { background: col.bgStyle } : undefined}
              className={`group relative flex min-h-[420px] flex-col justify-between border-b border-[#d4d4d4] p-7 transition-colors duration-300 sm:border-r lg:min-h-[78vh] lg:border-b-0 ${
                active ? "text-white" : "bg-white text-[#0a0a0a]"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] opacity-60">
                <span>0{col.num}</span>
                <span>{col.external ? "LIVE" : "INDEX"}</span>
              </div>

              <div className="my-auto py-8 text-center">
                <span className="font-modexa block select-none text-[clamp(9rem,17vw,17.5rem)] leading-[0.82] font-extralight tracking-[-0.04em] transition-transform duration-500 group-hover:scale-[1.04]">
                  {col.num}
                </span>
              </div>

              <div>
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-[10.5px] font-semibold tracking-[0.1em] uppercase transition-colors ${
                    active ? "border-white/50 text-white" : "border-[#0a0a0a]/30 text-[#0a0a0a]"
                  }`}
                >
                  {col.tag}
                </span>

                <div className="mt-5 flex items-end justify-between gap-4">
                  <div className="text-[14px] leading-[1.35] font-medium">
                    <div>{col.lines[0]}</div>
                    <div className={active ? "text-white/75" : "text-[#555]"}>{col.lines[1]}</div>
                  </div>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors ${
                      active ? "bg-[#d9f71a] text-[#0a0a0a]" : "bg-[#0a0a0a] text-white"
                    }`}
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </section>

      {/* V4 Featured Architectural Rows */}
      <section id="featured" className="scroll-mt-14 border-b border-[#0a0a0a] bg-white">
        {primary.map((work, i) => (
          <article
            key={work.id}
            className="grid grid-cols-1 border-b border-[#d4d4d4] last:border-b-0 md:grid-cols-4"
          >
            <div className="flex flex-col justify-between border-b border-[#d4d4d4] p-7 md:border-r md:border-b-0">
              <span className="font-modexa text-[72px] leading-none font-extralight text-[#0a0a0a]">
                0{i + 1}
              </span>
              <span className="mt-6 inline-block w-fit rounded-full border border-[#0a0a0a]/30 px-3 py-1 text-[10.5px] font-semibold tracking-wider uppercase">
                {work.label}
              </span>
            </div>

            <div className="p-7 md:col-span-2 md:border-r md:border-[#d4d4d4] md:p-10">
              <h2 className="text-[clamp(2rem,4vw,3.1rem)] leading-[1.02] font-bold tracking-[-0.035em]">
                {work.name}
              </h2>
              <p className="mt-3 text-[17px] font-medium text-[#111]">{work.concept}</p>
              <p className="mt-3 text-[14.5px] leading-[1.68] text-[#555]">{work.narrative}</p>
            </div>

            <div className="flex flex-col justify-between p-7 md:p-10">
              <span className="font-mono text-[11.5px] text-[#666]">{work.domain}</span>
              <a
                href={work.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#0a0a0a] px-5 py-2.5 text-[12.5px] font-semibold text-[#d9f71a] transition-opacity hover:opacity-85"
              >
                Open live
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}

        {secondary.map((work) => (
          <article key={work.id} className="grid grid-cols-1 border-t border-[#d4d4d4] md:grid-cols-4">
            <div className="p-7 md:border-r md:border-[#d4d4d4]">
              <span className="inline-block rounded-full border border-[#0a0a0a]/30 px-3 py-1 text-[10.5px] font-semibold tracking-wider uppercase">
                {work.label}
              </span>
              <h3 className="mt-3 text-[26px] font-bold tracking-[-0.03em]">{work.name}</h3>
            </div>
            <div className="p-7 md:col-span-2 md:border-r md:border-[#d4d4d4]">
              <p className="text-[15px] font-medium">{work.concept}</p>
              <p className="mt-1 text-[13.5px] text-[#555]">{work.narrative}</p>
            </div>
            <div className="flex items-center p-7">
              <a
                href={work.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-bold hover:underline"
              >
                Open {work.name}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        ))}
      </section>

      {/* V4 Capabilities — Dark Obsidian + Acid Lime Accent */}
      <section id="capabilities" className="scroll-mt-14 bg-[#0a0a0a] py-24 text-white">
        <div className="mx-auto max-w-[1240px] px-7">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="inline-block rounded-full bg-[#d9f71a] px-3 py-1 text-[10.5px] font-bold tracking-wider text-[#0a0a0a] uppercase">
                Capabilities
              </span>
              <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.02] font-bold tracking-[-0.035em]">
                Engineering disciplines
              </h2>
            </div>
            <p className="max-w-[44ch] text-[14.5px] text-[#a1a1aa]">
              CI/CD, DevOps, web scraping, data analysis and reconciliation, embedded hardware, and product systems.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-3">
            {DISCIPLINES.map((d) => (
              <div key={d.title} className="border-t border-white/20 pt-5">
                <h3 className="text-[18px] font-bold text-white">{d.title}</h3>
                <p className="mt-2.5 text-[14px] leading-[1.62] text-[#a1a1aa]">{d.summary}</p>
                <p className="mt-4 font-mono text-[11px] text-[#d9f71a]">
                  {d.areas.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* V4 Ranked Selected Work */}
      <section id="selected" className="scroll-mt-14 bg-white py-24">
        <div className="mx-auto max-w-[1240px] px-7">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full border border-[#0a0a0a]/30 px-3 py-1 text-[10.5px] font-semibold tracking-wider uppercase">
                Selected · Ranked
              </span>
              <h2 className="mt-3 text-[clamp(2rem,4vw,3.1rem)] leading-[1.04] font-bold tracking-[-0.035em]">
                Top platforms &amp; bespoke concepts
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-3">
            {topNine.map((item, idx) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-t border-[#0a0a0a] pt-5"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#666]">
                  <span>0{idx + 1} · {item.sector}</span>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[#0a0a0a] text-white transition-colors group-hover:bg-[#d9f71a] group-hover:text-[#0a0a0a]">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <h3 className="mt-3 text-[21px] font-bold tracking-[-0.025em]">{item.name}</h3>
                <p className="mt-1 text-[13.5px] font-semibold text-[#222]">{item.purpose}</p>
                <p className="mt-1 text-[13.5px] text-[#666]">{item.headline}</p>
              </a>
            ))}
          </div>

          <div className="mt-20 border-t border-[#0a0a0a] pt-12">
            <div className="mb-8 flex gap-5 overflow-x-auto pb-2 text-[12.5px] font-semibold">
              {SECTORS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSector(s);
                    setExpanded(false);
                  }}
                  className={`shrink-0 rounded-full px-3.5 py-1 transition-colors ${
                    sector === s
                      ? "bg-[#d9f71a] text-[#0a0a0a]"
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
                  className="group flex items-baseline justify-between gap-4 border-b border-[#d4d4d4] py-3.5 hover:border-[#0a0a0a]"
                >
                  <div className="min-w-0">
                    <span className="font-bold text-[#0a0a0a]">{item.name}</span>
                    <span className="text-[13.5px] text-[#666]"> · {item.purpose}</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#0a0a0a]" />
                </a>
              ))}
            </div>

            {sector === "All" && archive.length > 10 && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-7 rounded-full border border-[#0a0a0a] px-4 py-1.5 text-[12.5px] font-semibold hover:bg-[#0a0a0a] hover:text-[#d9f71a]"
              >
                {expanded ? "Show fewer" : `Show all ${archive.length} remaining`}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Background */}
      <section id="background" className="scroll-mt-14 border-t border-[#0a0a0a] bg-[#f7f7f5] py-20">
        <div className="mx-auto max-w-[1240px] px-7">
          <h2 className="mb-12 text-[28px] font-bold tracking-[-0.03em]">Background</h2>
          <div className="grid grid-cols-1 gap-x-14 gap-y-10 md:grid-cols-2">
            {BACKGROUND.map((b) => (
              <div key={b.title + b.org} className="border-t border-[#0a0a0a]/20 pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[16.5px] font-bold">{b.title}</h3>
                  <span className="font-mono text-[11px] text-[#666]">{b.period}</span>
                </div>
                <p className="mt-1 text-[13px] font-semibold text-[#0a0a0a]">{b.org}</p>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#555]">{b.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* V1 ENDING BAND: Kenter Obsidian + Soft Lavender Sculptural Closing Stage */}
      <footer
        id="contact"
        className="font-kenter relative scroll-mt-14 overflow-hidden bg-[#06050a] py-24 text-white md:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8b5cf6]/16 blur-[120px]"
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-6">
          <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.14em] text-[#c8b6ff] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#c8b6ff]" />
                Let’s build
              </div>
              <a
                href={`mailto:${OWNER.email}`}
                className="mt-4 block text-[clamp(1.75rem,4.6vw,3.4rem)] leading-[1.06] font-extrabold tracking-[-0.04em] text-white transition-colors hover:text-[#c8b6ff]"
              >
                {OWNER.email}
              </a>
              <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.65] text-[#a2a2b5]">
                Open to software engineering roles, operational systems, cloud automation, and bespoke web builds.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href={`mailto:${OWNER.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14px] font-bold text-[#06050a] transition-transform hover:scale-[1.02]"
                >
                  Let’s Contact
                  <span className="h-2 w-2 rounded-full bg-[#8b5cf6]" />
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#c8b6ff] hover:text-white"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy email
                </button>
                <a
                  href={OWNER.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#a2a2b5] hover:text-white"
                >
                  github.com/{OWNER.handle}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="hidden justify-end md:col-span-4 md:flex">
              <div className="lavender-orb h-40 w-40 rounded-full opacity-90" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
