import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Copy,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Radar,
  TrendingUp,
} from "lucide-react";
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

const DISC_ICONS = [GitBranch, Radar, Database, Layers, Cpu, TrendingUp];

export function VisionOne({ onOpenNavigator, onCopyEmail }: VisionProps) {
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
    <div id="top" className="font-kenter min-h-screen bg-white text-[#0b0b10]">
      {/* Obsidian Top Bar (Kenter style) */}
      <header className="fixed inset-x-0 top-0 z-40 h-14 border-b border-white/[0.08] bg-[#06050a]/85 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1160px] items-center justify-between px-6 text-[13px]">
          <div className="hidden items-center gap-6 text-[#9e9eb0] md:flex">
            <a href="#featured" className="hover:text-white">Featured</a>
            <a href="#capabilities" className="hover:text-white">Capabilities</a>
            <a href="#selected" className="hover:text-white">Work</a>
          </div>

          <a href="#top" className="text-[16px] font-extrabold tracking-[-0.03em] text-white">
            ofonn.
          </a>

          <div className="flex items-center gap-5">
            <a
              href={OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden text-[#9e9eb0] hover:text-white sm:inline"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={onOpenNavigator}
              className="inline-flex items-center gap-1.5 text-[#c8b6ff] hover:text-white"
            >
              <Compass className="h-3.5 w-3.5" />
              <span className="font-mono text-[11px]">⌘K</span>
            </button>
          </div>
        </div>
      </header>

      {/* Pure Obsidian Hero (Kenter high-contrast stage) */}
      <section className="relative overflow-hidden bg-[#06050a] pt-36 pb-28 text-white md:pt-48 md:pb-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8b5cf6]/14 blur-[120px]"
        />
        <div className="relative z-10 mx-auto max-w-[1040px] px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="relative inline-block">
              <span className="pointer-events-none absolute top-2 -left-16 hidden rounded-full bg-[#c8b6ff] px-3.5 py-1 text-[11.5px] font-bold text-[#140c29] md:inline-block">
                Strategic
              </span>
              <span className="pointer-events-none absolute -right-14 bottom-4 hidden rounded-full bg-[#ff2e63] px-3.5 py-1 text-[11.5px] font-bold text-white md:inline-block">
                Shipped
              </span>
              <h1 className="text-[clamp(3rem,8.5vw,6.4rem)] leading-[0.98] font-extrabold tracking-[-0.045em] text-white">
                Systems
                <br />
                &amp; Products
              </h1>
            </div>

            <p className="mx-auto mt-7 max-w-[48ch] text-[16px] leading-[1.65] text-[#a2a2b5] md:text-[17.5px]">
              Ofonime Okon Usuyak. Building financial reconciliation software, cultural archives, automated pipelines, and original web experiences.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14px] font-bold text-[#06050a] transition-transform hover:scale-[1.03]"
              >
                Let’s Contact
                <span className="h-2 w-2 rounded-full bg-[#8b5cf6]" />
              </a>
              <a
                href="#featured"
                className="inline-flex items-center gap-1.5 rounded-full px-5 py-3.5 text-[14px] font-semibold text-[#c8b6ff] hover:text-white"
              >
                Explore work
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pure White Oversized Metrics Strip (Kenter 120+ / 650+ rhythm — ZERO boxes) */}
      <section className="border-b border-[#0b0b10]/10 bg-white py-16">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {CREDENTIALS.map((c) => (
              <div key={c.title} className="border-t border-[#0b0b10]/12 pt-5">
                <div className="tabular text-[clamp(2.2rem,4.5vw,3.4rem)] leading-none font-extrabold tracking-[-0.045em] text-[#0b0b10]">
                  {c.metric}
                </div>
                <div className="mt-3 text-[13px] font-bold tracking-wide text-[#0b0b10] uppercase">
                  {c.title}
                </div>
                <div className="mt-1 text-[12.5px] text-[#6b6b7a]">{c.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities — Kenter "Insights for growth" 3-column icon rhythm, pure white, zero boxes */}
      <section id="capabilities" className="scroll-mt-14 bg-white py-24">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="mx-auto mb-16 max-w-[52ch] text-center">
            <h2 className="text-[clamp(2rem,4.2vw,3.1rem)] leading-[1.08] font-extrabold tracking-[-0.04em] text-[#0b0b10]">
              Built for operational clarity
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.65] text-[#6b6b7a]">
              From CI/CD and DevOps automation to web scraping, reconciliation logic, and embedded hardware.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-3">
            {DISCIPLINES.map((d, i) => {
              const Icon = DISC_ICONS[i % DISC_ICONS.length];
              return (
                <div key={d.title}>
                  <Icon className="mb-4 h-5 w-5 text-[#7c3aed]" />
                  <h3 className="text-[17px] font-bold tracking-[-0.02em] text-[#0b0b10]">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#5e5e6e]">{d.summary}</p>
                  <p className="mt-3 text-[12px] font-medium text-[#8b5cf6]">
                    {d.areas.join(" · ")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Work — Pure White + Sculptural Lavender Glass Orbs (Kenter lower half) */}
      <section id="featured" className="scroll-mt-14 border-t border-[#0b0b10]/10 bg-[#faf9fe] py-24">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="space-y-24">
            {primary.map((work, idx) => (
              <article
                key={work.id}
                className="grid grid-cols-1 items-center gap-12 md:grid-cols-12"
              >
                <div className={idx % 2 === 1 ? "md:order-2 md:col-span-5" : "md:col-span-5"}>
                  <div className="relative mx-auto flex h-56 w-56 items-center justify-center md:h-64 md:w-64">
                    <div className="lavender-orb h-44 w-44 rounded-full md:h-52 md:w-52" />
                    <span className="absolute right-2 bottom-4 rounded-full bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#5b21b6] shadow-md">
                      {work.domain}
                    </span>
                  </div>
                </div>

                <div className={idx % 2 === 1 ? "md:order-1 md:col-span-7" : "md:col-span-7"}>
                  <p className="text-[12px] font-bold tracking-[0.12em] text-[#7c3aed] uppercase">
                    {work.label} · {work.specStatus}
                  </p>
                  <h2 className="mt-2 text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.04] font-extrabold tracking-[-0.04em] text-[#0b0b10]">
                    {work.name}
                  </h2>
                  <p className="mt-4 text-[18px] leading-[1.45] font-semibold text-[#1f1f29]">
                    {work.concept}
                  </p>
                  <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.7] text-[#5e5e6e]">
                    {work.narrative}
                  </p>
                  <div className="mt-7">
                    <a
                      href={work.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#e9dfff] px-6 py-3 text-[13.5px] font-bold text-[#3b0764] transition-colors hover:bg-[#d8c4ff]"
                    >
                      Visit {work.name}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}

            {/* Atmos lighter feature */}
            {secondary.map((work) => (
              <article
                key={work.id}
                className="grid grid-cols-1 items-center gap-6 border-t border-[#0b0b10]/10 pt-12 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <p className="text-[11.5px] font-bold tracking-[0.12em] text-[#7c3aed] uppercase">
                    {work.label}
                  </p>
                  <h3 className="mt-1 text-[28px] font-extrabold tracking-[-0.03em] text-[#0b0b10]">
                    {work.name}
                  </h3>
                </div>
                <div className="md:col-span-6">
                  <p className="text-[15.5px] font-semibold text-[#1f1f29]">{work.concept}</p>
                  <p className="mt-1 text-[14px] text-[#5e5e6e]">{work.narrative}</p>
                </div>
                <div className="md:col-span-2 md:text-right">
                  <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[14px] font-bold text-[#7c3aed] hover:underline"
                  >
                    Open
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ranked Selected Work */}
      <section id="selected" className="scroll-mt-14 bg-white py-24">
        <div className="mx-auto max-w-[1160px] px-6">
          <div className="mb-14 text-center">
            <p className="text-[12px] font-bold tracking-[0.12em] text-[#7c3aed] uppercase">
              Selected Projects · Ranked
            </p>
            <h2 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.04em] text-[#0b0b10]">
              Favorites &amp; original builds
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-3">
            {topNine.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-t border-[#0b0b10]/15 pt-5 transition-colors hover:border-[#7c3aed]"
              >
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#7c3aed]">
                  <span>{item.sector}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <h3 className="mt-2.5 text-[20px] font-bold tracking-[-0.025em] text-[#0b0b10]">
                  {item.name}
                </h3>
                <p className="mt-1 text-[13.5px] font-semibold text-[#3f3f4a]">{item.purpose}</p>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-[#6b6b7a]">{item.headline}</p>
              </a>
            ))}
          </div>

          <div className="mt-20 border-t border-[#0b0b10]/10 pt-12">
            <div className="mb-8 flex gap-6 overflow-x-auto border-b border-[#0b0b10]/10 pb-3 text-[13px]">
              {SECTORS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSector(s);
                    setExpanded(false);
                  }}
                  className={`shrink-0 pb-1 font-semibold transition-colors ${
                    sector === s ? "text-[#7c3aed] underline underline-offset-8" : "text-[#6b6b7a] hover:text-[#0b0b10]"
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
                  className="group flex items-baseline justify-between gap-4 border-b border-[#0b0b10]/10 py-3.5 hover:border-[#7c3aed]"
                >
                  <div className="min-w-0">
                    <span className="font-bold text-[#0b0b10] group-hover:text-[#7c3aed]">{item.name}</span>
                    <span className="text-[13.5px] text-[#6b6b7a]"> · {item.purpose}</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8b5cf6]" />
                </a>
              ))}
            </div>

            {sector === "All" && archive.length > 10 && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-7 text-[13.5px] font-bold text-[#7c3aed] hover:underline"
              >
                {expanded ? "Show fewer" : `Show all ${archive.length} remaining works`}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Background */}
      <section id="background" className="scroll-mt-14 border-t border-[#0b0b10]/10 bg-[#faf9fe] py-20">
        <div className="mx-auto max-w-[1160px] px-6">
          <h2 className="mb-12 text-[28px] font-extrabold tracking-[-0.03em] text-[#0b0b10]">
            Experience &amp; Engineering
          </h2>
          <div className="grid grid-cols-1 gap-x-14 gap-y-10 md:grid-cols-2">
            {BACKGROUND.map((b) => (
              <div key={b.title + b.org} className="border-t border-[#0b0b10]/12 pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[16.5px] font-bold text-[#0b0b10]">{b.title}</h3>
                  <span className="font-mono text-[11.5px] text-[#6b6b7a]">{b.period}</span>
                </div>
                <p className="mt-1 text-[13px] font-semibold text-[#7c3aed]">{b.org}</p>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#5e5e6e]">{b.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Obsidian Footer */}
      <footer id="contact" className="scroll-mt-14 bg-[#06050a] py-20 text-white">
        <div className="mx-auto flex max-w-[1160px] flex-col justify-between gap-8 px-6 md:flex-row md:items-end">
          <div>
            <p className="text-[12px] font-semibold tracking-widest text-[#c8b6ff] uppercase">Contact</p>
            <a
              href={`mailto:${OWNER.email}`}
              className="mt-2 block text-[clamp(1.6rem,4vw,3rem)] font-extrabold tracking-[-0.035em] text-white hover:text-[#c8b6ff]"
            >
              {OWNER.email}
            </a>
          </div>
          <div className="flex items-center gap-6 text-[14px] font-semibold text-[#a2a2b5]">
            <button type="button" onClick={onCopyEmail} className="inline-flex items-center gap-1.5 hover:text-white">
              <Copy className="h-3.5 w-3.5 text-[#c8b6ff]" />
              Copy email
            </button>
            <a href={OWNER.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
              github.com/{OWNER.handle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
