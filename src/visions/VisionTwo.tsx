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

export function VisionTwo({ onOpenNavigator, onCopyEmail }: VisionProps) {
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
    <div id="top" className="min-h-screen bg-[#f1ede4] text-[#141414]">
      {/* Vermilion Top Hero Stage (pure MODEXA aesthetic) */}
      <section className="relative overflow-hidden bg-[#ee4b00] text-white">
        {/* Top Poster Nav */}
        <header className="mx-auto flex max-w-[1240px] items-start justify-between px-6 pt-7 pb-6 text-[13px]">
          <a href="#top" className="font-modexa text-[24px] leading-none font-extrabold tracking-wider uppercase">
            OFONIME
          </a>

          <nav className="hidden flex-col gap-1 text-[12.5px] text-white/85 md:flex" aria-label="Primary">
            <a href="#featured" className="hover:text-white">Featured</a>
            <a href="#capabilities" className="hover:text-white">Capabilities</a>
            <a href="#selected" className="hover:text-white">Selected</a>
            <a href="#background" className="hover:text-white">Background</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenNavigator}
              className="border border-white/40 px-3.5 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5" />
                ⌘K
              </span>
            </button>
            <a
              href="#contact"
              className="bg-white px-4 py-2 text-[12px] font-bold text-[#141414] transition-opacity hover:opacity-90"
            >
              Let’s Talk
            </a>
          </div>
        </header>

        {/* Bold Asymmetric Vermilion Poster Hero */}
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-6 pt-10 pb-20 md:grid-cols-12 md:items-end md:pb-24">
          <div className="md:col-span-4">
            <div className="font-modexa tabular text-[clamp(3.2rem,6vw,5rem)] leading-none font-extrabold">
              {RANKED_WORKS.length + FEATURED_WORK.length}+
            </div>
            <p className="mt-1 text-[13px] font-medium text-white/85">
              Live products &amp; original web concepts
            </p>
            <p className="mt-6 max-w-[30ch] text-[13.5px] leading-[1.6] text-white/85">
              Computer engineer &amp; product builder in Nigeria shipping operational software, cloud automation, and bespoke digital experiences.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="md:col-span-8 md:text-right"
          >
            <h1 className="font-modexa text-[clamp(3.6rem,9.5vw,8rem)] leading-[0.88] font-extrabold tracking-[-0.01em] uppercase">
              A Functional
              <br />
              &amp; Aesthetic
              <br />
              Builder
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Warm Stone Horizon + Giant Edge-to-Edge Watermark (MODEXA lower half) */}
      <section className="relative overflow-hidden border-b border-[#141414]/15 bg-[#f1ede4] py-20 md:py-28">
        <div
          aria-hidden="true"
          className="font-modexa pointer-events-none absolute inset-x-0 bottom-0 select-none text-center text-[clamp(6.5rem,23vw,20rem)] leading-[0.78] font-extrabold tracking-tight text-[#141414]/[0.07] uppercase"
        >
          SOLUTIONS
        </div>

        <div className="relative z-10 mx-auto max-w-[1240px] px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <p className="text-[16px] leading-[1.6] font-medium text-[#141414]">
                I build working systems and original web products that solve real operational problems without template noise.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#featured"
                  className="bg-[#ee4b00] px-6 py-3 text-[13px] font-bold tracking-wide text-white uppercase hover:opacity-90"
                >
                  See Featured Work
                </a>
                <a
                  href={OWNER.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#141414]/30 px-5 py-3 text-[13px] font-bold tracking-wide text-[#141414] uppercase hover:border-[#ee4b00] hover:text-[#ee4b00]"
                >
                  GitHub ↗
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-4">
              {CREDENTIALS.map((c) => (
                <div key={c.title} className="border-t-2 border-[#141414] pt-4">
                  <div className="font-modexa tabular text-[38px] leading-none font-extrabold text-[#ee4b00]">
                    {c.metric}
                  </div>
                  <div className="mt-2 text-[12.5px] font-bold text-[#141414] uppercase">
                    {c.title}
                  </div>
                  <div className="mt-0.5 text-[12px] text-[#555]">{c.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Poster Spreads */}
      <section id="featured" className="scroll-mt-8 bg-[#f1ede4]">
        {primary.map((work, i) => (
          <article key={work.id} className="border-b border-[#141414]/15">
            <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-10 px-6 py-20 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <span className="font-modexa text-[18px] font-bold tracking-widest text-[#ee4b00] uppercase">
                  0{i + 1} / {work.label}
                </span>
                <h2 className="font-modexa mt-2 text-[clamp(3.6rem,9vw,7.4rem)] leading-[0.88] font-extrabold text-[#141414] uppercase">
                  {work.name}
                </h2>
                <p className="mt-5 max-w-[38ch] text-[19px] leading-[1.35] font-semibold text-[#141414]">
                  {work.concept}
                </p>
              </div>
              <div className="flex flex-col justify-between gap-6 md:col-span-5">
                <p className="text-[15px] leading-[1.68] text-[#404040]">{work.narrative}</p>
                <div className="flex items-center justify-between border-t border-[#141414]/20 pt-5">
                  <span className="font-mono text-[12px] text-[#666]">{work.domain}</span>
                  <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#141414] px-5 py-2.5 text-[12.5px] font-bold tracking-wider text-white uppercase hover:bg-[#ee4b00]"
                  >
                    Launch
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Lighter Atmos row */}
        {secondary.map((work) => (
          <article key={work.id} className="border-b border-[#141414]/15">
            <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-6 px-6 py-12 md:grid-cols-12 md:items-center">
              <div className="md:col-span-4">
                <span className="font-modexa text-[15px] font-bold tracking-widest text-[#ee4b00] uppercase">
                  {work.label}
                </span>
                <h3 className="font-modexa text-[44px] leading-none font-extrabold uppercase">
                  {work.name}
                </h3>
              </div>
              <div className="md:col-span-6">
                <p className="text-[15px] font-semibold">{work.concept}</p>
                <p className="mt-1 text-[14px] text-[#555]">{work.narrative}</p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <a
                  href={work.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-[#ee4b00] uppercase hover:underline"
                >
                  Open <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Deep Ink Contrast Capabilities Band */}
      <section id="capabilities" className="scroll-mt-8 bg-[#121212] py-24 text-[#f1ede4]">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-modexa text-[17px] font-bold tracking-widest text-[#ee4b00] uppercase">
                Disciplines
              </p>
              <h2 className="font-modexa text-[clamp(2.8rem,6vw,5rem)] leading-[0.9] font-extrabold uppercase">
                What I Actually Do
              </h2>
            </div>
            <p className="max-w-[44ch] text-[14.5px] text-[#a3a098]">
              CI/CD, DevOps, web scraping, data reconciliation, custom PCB hardware, and high-craft web products.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-3">
            {DISCIPLINES.map((d) => (
              <div key={d.title} className="border-t border-white/20 pt-5">
                <h3 className="font-modexa text-[28px] leading-none font-bold text-white uppercase">
                  {d.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.6] text-[#b8b4ab]">{d.summary}</p>
                <p className="mt-4 font-mono text-[11px] text-[#ee4b00]">
                  {d.areas.join(" / ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ranked Selected Work on Warm Stone */}
      <section id="selected" className="scroll-mt-8 bg-[#f1ede4] py-24">
        <div className="mx-auto max-w-[1240px] px-6">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-modexa text-[17px] font-bold tracking-widest text-[#ee4b00] uppercase">
                Curated &amp; Ranked
              </p>
              <h2 className="font-modexa text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.9] font-extrabold uppercase">
                Selected Work
              </h2>
            </div>
            <p className="text-[13.5px] text-[#555]">Ranked by originality and craft.</p>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
            {topNine.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-t-2 border-[#141414] pt-5 hover:border-[#ee4b00]"
              >
                <div className="flex items-center justify-between text-[11.5px] font-bold tracking-wider text-[#666] uppercase">
                  <span>{item.sector}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#ee4b00]" />
                </div>
                <h3 className="font-modexa mt-2 text-[32px] leading-none font-extrabold text-[#141414] uppercase group-hover:text-[#ee4b00]">
                  {item.name}
                </h3>
                <p className="mt-2 text-[14px] font-semibold text-[#141414]">{item.purpose}</p>
                <p className="mt-1 text-[13.5px] text-[#555]">{item.headline}</p>
              </a>
            ))}
          </div>

          <div className="mt-20 border-t border-[#141414]/20 pt-12">
            <div className="mb-8 flex gap-6 overflow-x-auto border-b border-[#141414]/15 pb-3 text-[13px] font-bold uppercase">
              {SECTORS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSector(s);
                    setExpanded(false);
                  }}
                  className={`shrink-0 pb-1 transition-colors ${
                    sector === s ? "text-[#ee4b00] underline underline-offset-8" : "text-[#666] hover:text-[#141414]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
              {visible.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline justify-between gap-4 border-b border-[#141414]/15 py-3.5 hover:border-[#ee4b00]"
                >
                  <div className="min-w-0">
                    <span className="font-modexa text-[22px] font-bold uppercase group-hover:text-[#ee4b00]">
                      {item.name}
                    </span>
                    <span className="text-[13px] text-[#555]"> · {item.purpose}</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#ee4b00]" />
                </a>
              ))}
            </div>

            {sector === "All" && archive.length > 10 && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-7 font-bold tracking-wider text-[#ee4b00] uppercase hover:underline"
              >
                {expanded ? "Show fewer" : `Show all ${archive.length} remaining`}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Background */}
      <section id="background" className="scroll-mt-8 border-t border-[#141414]/15 bg-[#e7e2d7] py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <h2 className="font-modexa mb-12 text-[42px] leading-none font-extrabold uppercase">
            Background
          </h2>
          <div className="grid grid-cols-1 gap-x-14 gap-y-10 md:grid-cols-2">
            {BACKGROUND.map((b) => (
              <div key={b.title + b.org} className="border-t border-[#141414]/25 pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[17px] font-bold">{b.title}</h3>
                  <span className="font-mono text-[11.5px] text-[#555]">{b.period}</span>
                </div>
                <p className="mt-1 text-[13px] font-bold text-[#ee4b00] uppercase">{b.org}</p>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#3a3a3a]">{b.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vermilion Closing Footer */}
      <footer id="contact" className="scroll-mt-8 bg-[#ee4b00] py-20 text-white">
        <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 px-6 md:flex-row md:items-end">
          <div>
            <p className="font-modexa text-[18px] font-bold tracking-widest text-white/80 uppercase">
              Direct Contact
            </p>
            <a
              href={`mailto:${OWNER.email}`}
              className="font-modexa mt-2 block text-[clamp(2.2rem,6vw,4.5rem)] leading-none font-extrabold text-white hover:underline"
            >
              {OWNER.email}
            </a>
          </div>
          <div className="flex items-center gap-6 text-[13.5px] font-bold uppercase">
            <button type="button" onClick={onCopyEmail} className="inline-flex items-center gap-1.5 hover:opacity-80">
              <Copy className="h-4 w-4" />
              Copy Email
            </button>
            <a href={OWNER.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:opacity-80">
              GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
