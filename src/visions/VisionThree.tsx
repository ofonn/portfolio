import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Copy, Menu } from "lucide-react";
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

export function VisionThree({ onOpenNavigator, onCopyEmail }: VisionProps) {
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
      {/* Architectural 65/35 Split Gallery Hero (pure CERAMIC aesthetic) */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[35%] bg-[#e6e7e9] md:block"
        />

        <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10">
          {/* Quiet Museum Top Bar */}
          <header className="flex h-20 items-center justify-between text-[14px]">
            <a href="#top" className="font-medium tracking-[-0.01em] text-[#0e0e0e]">
              {OWNER.shortName}
            </a>

            <nav className="hidden items-center gap-8 text-[13px] text-[#555] md:flex" aria-label="Primary">
              <a href="#featured" className="hover:text-[#0e0e0e]">Exhibition</a>
              <a href="#capabilities" className="hover:text-[#0e0e0e]">Disciplines</a>
              <a href="#selected" className="hover:text-[#0e0e0e]">Catalogue</a>
              <a href="#background" className="hover:text-[#0e0e0e]">Background</a>
            </nav>

            <button
              type="button"
              onClick={onOpenNavigator}
              aria-label="Open menu"
              className="inline-flex items-center gap-2 text-[#0e0e0e] hover:opacity-60"
            >
              <Menu className="h-5 w-5 stroke-[1.5]" />
            </button>
          </header>

          {/* Monumental Serif Wordmark + Cadmium Yellow Sun Disc */}
          <div className="relative pt-14 pb-16 md:pt-24 md:pb-24">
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

            {/* Asymmetric Curatorial Captions */}
            <div className="mt-10 grid grid-cols-1 gap-8 text-[13px] leading-[1.65] text-[#222] md:grid-cols-12">
              <div className="md:col-span-3 md:col-start-2">
                <p className="font-medium text-[#0e0e0e]">Practice</p>
                <p className="mt-1 text-[#555]">Systems, products &amp; bespoke web design</p>
              </div>
              <div className="md:col-span-4">
                <p>
                  A curated body of work spanning financial reconciliation software, cultural archives, automated cloud workflows, and original brand concepts.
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

          {/* Razor-Sharp 2px Black Architectural Divider */}
          <div className="h-[2px] w-full bg-[#0e0e0e]" />

          {/* CERAMIC Spec Ledger Row */}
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
                Every entry in this catalogue is live and verified. Templated duplicates have been removed so each piece stands on its own idea.
              </p>
              <a
                href="#featured"
                className="mt-5 inline-flex items-center gap-1.5 border-b border-[#0e0e0e] pb-1 text-[13px] font-medium text-[#0e0e0e] hover:opacity-60"
              >
                Enter the exhibition
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Exhibition Plates */}
      <section id="featured" className="scroll-mt-8 border-t border-[#0e0e0e] bg-[#f7f7f5]">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          {primary.map((work, i) => (
            <article
              key={work.id}
              className="grid grid-cols-1 gap-10 border-b border-[#0e0e0e]/20 py-20 md:grid-cols-12 md:items-end"
            >
              <div className="md:col-span-7">
                <p className="text-[12px] tracking-[0.14em] text-[#555] uppercase">
                  Plate 0{i + 1} · {work.label}
                </p>
                <div className="relative mt-4 inline-block">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-4 -right-8 h-24 w-24 rounded-full bg-[#f7d94c]/85"
                  />
                  <h2 className="font-ceramic relative z-10 text-[clamp(3.2rem,7vw,6rem)] leading-[0.9] font-normal text-[#0e0e0e]">
                    {work.name}
                  </h2>
                </div>
                <p className="mt-5 max-w-[38ch] text-[17px] leading-[1.45] font-medium text-[#111]">
                  {work.concept}
                </p>
              </div>

              <div className="md:col-span-5">
                <p className="text-[14px] leading-[1.75] text-[#444]">{work.narrative}</p>
                <div className="mt-7 border-t border-[#0e0e0e] pt-4 text-[13px]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11.5px] text-[#555]">{work.domain}</span>
                    <a
                      href={work.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#0e0e0e] underline underline-offset-4 hover:opacity-60"
                    >
                      Visit {work.name}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Lighter Atmos plate */}
          {secondary.map((work) => (
            <article
              key={work.id}
              className="grid grid-cols-1 gap-6 border-b border-[#0e0e0e]/20 py-14 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-4">
                <p className="text-[11px] tracking-[0.14em] text-[#555] uppercase">{work.label}</p>
                <h3 className="font-ceramic text-[42px] leading-none text-[#0e0e0e]">{work.name}</h3>
              </div>
              <div className="md:col-span-6">
                <p className="text-[14.5px] font-medium text-[#111]">{work.concept}</p>
                <p className="mt-1 text-[13.5px] text-[#555]">{work.narrative}</p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <a
                  href={work.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[13px] font-medium underline underline-offset-4 hover:opacity-60"
                >
                  Open <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Disciplines on Architectural Concrete Band */}
      <section id="capabilities" className="scroll-mt-8 bg-[#e6e7e9] py-24">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="mb-14 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="text-[12px] tracking-[0.14em] text-[#555] uppercase">Disciplines</p>
              <h2 className="font-ceramic mt-2 text-[clamp(2.6rem,5.5vw,4.4rem)] leading-[0.95] font-normal text-[#0e0e0e]">
                Engineering &amp; Operations
              </h2>
            </div>
            <p className="text-[13.5px] leading-[1.7] text-[#444] md:col-span-5">
              CI/CD and DevOps, automated web scraping, data analysis and reconciliation, embedded hardware, and product systems.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-3">
            {DISCIPLINES.map((d) => (
              <div key={d.title} className="border-t border-[#0e0e0e] pt-5">
                <h3 className="text-[16px] font-semibold text-[#0e0e0e]">{d.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[#444]">{d.summary}</p>
                <p className="mt-4 text-[12px] text-[#666]">{d.areas.join(" · ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ranked Catalogue */}
      <section id="selected" className="scroll-mt-8 bg-[#f7f7f5] py-24">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[12px] tracking-[0.14em] text-[#555] uppercase">Catalogue · Ranked</p>
              <h2 className="font-ceramic mt-2 text-[clamp(2.6rem,5.5vw,4.4rem)] leading-[0.95] font-normal text-[#0e0e0e]">
                Selected Works
              </h2>
            </div>
            <p className="text-[13px] text-[#555]">Curated by craft and originality.</p>
          </div>

          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-3">
            {topNine.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-t border-[#0e0e0e] pt-5 transition-opacity hover:opacity-70"
              >
                <div className="flex items-center justify-between text-[11.5px] text-[#555]">
                  <span>{item.sector}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#0e0e0e]" />
                </div>
                <h3 className="font-ceramic mt-2 text-[30px] leading-tight text-[#0e0e0e]">
                  {item.name}
                </h3>
                <p className="mt-1 text-[13.5px] font-medium text-[#222]">{item.purpose}</p>
                <p className="mt-1 text-[13px] leading-[1.6] text-[#555]">{item.headline}</p>
              </a>
            ))}
          </div>

          <div className="mt-20 border-t border-[#0e0e0e] pt-12">
            <div className="mb-8 flex gap-6 overflow-x-auto pb-2 text-[13px]">
              {SECTORS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSector(s);
                    setExpanded(false);
                  }}
                  className={`shrink-0 pb-1 transition-colors ${
                    sector === s
                      ? "border-b-2 border-[#0e0e0e] font-semibold text-[#0e0e0e]"
                      : "text-[#666] hover:text-[#0e0e0e]"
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
                  className="group flex items-baseline justify-between gap-4 border-b border-[#0e0e0e]/20 py-3.5 hover:border-[#0e0e0e]"
                >
                  <div className="min-w-0">
                    <span className="font-ceramic text-[22px] text-[#0e0e0e]">{item.name}</span>
                    <span className="text-[13px] text-[#555]"> · {item.purpose}</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#0e0e0e]" />
                </a>
              ))}
            </div>

            {sector === "All" && archive.length > 10 && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-7 border-b border-[#0e0e0e] pb-0.5 text-[13px] font-medium text-[#0e0e0e] hover:opacity-60"
              >
                {expanded ? "Show fewer" : `View all ${archive.length} remaining entries`}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Background */}
      <section id="background" className="scroll-mt-8 border-t border-[#0e0e0e]/20 bg-[#e6e7e9] py-20">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <h2 className="font-ceramic mb-12 text-[40px] leading-none text-[#0e0e0e]">Background</h2>
          <div className="grid grid-cols-1 gap-x-14 gap-y-10 md:grid-cols-2">
            {BACKGROUND.map((b) => (
              <div key={b.title + b.org} className="border-t border-[#0e0e0e] pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[15.5px] font-semibold text-[#0e0e0e]">{b.title}</h3>
                  <span className="font-mono text-[11px] text-[#555]">{b.period}</span>
                </div>
                <p className="mt-1 text-[13px] text-[#444]">{b.org}</p>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#555]">{b.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Gallery Footer */}
      <footer id="contact" className="scroll-mt-8 border-t-2 border-[#0e0e0e] bg-[#f7f7f5] py-20">
        <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 px-6 md:flex-row md:items-end md:px-10">
          <div>
            <p className="text-[12px] tracking-[0.14em] text-[#555] uppercase">Correspondence</p>
            <a
              href={`mailto:${OWNER.email}`}
              className="font-ceramic mt-2 block text-[clamp(2rem,5vw,3.8rem)] leading-none text-[#0e0e0e] hover:opacity-60"
            >
              {OWNER.email}
            </a>
          </div>
          <div className="flex items-center gap-6 text-[13.5px] font-medium text-[#0e0e0e]">
            <button type="button" onClick={onCopyEmail} className="inline-flex items-center gap-1.5 hover:opacity-60">
              <Copy className="h-3.5 w-3.5" />
              Copy email
            </button>
            <a href={OWNER.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:opacity-60">
              github.com/{OWNER.handle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
