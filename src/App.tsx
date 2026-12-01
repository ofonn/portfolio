import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Compass, Copy } from "lucide-react";
import {
  BACKGROUND,
  CREDENTIALS,
  DISCIPLINES,
  FEATURED_WORK,
  OWNER,
  RANKED_WORKS,
} from "./data/portfolio";
import { MenuBar } from "./components/MenuBar";
import { Spotlight } from "./components/Spotlight";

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

export default function App() {
  const [activeSector, setActiveSector] = useState<string>("All");
  const [showAllArchive, setShowAllArchive] = useState(false);
  const [navigatorOpen, setNavigatorOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  };

  const copyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(OWNER.email).then(() => showToast(`Copied ${OWNER.email}`));
    } else {
      showToast(OWNER.email);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setNavigatorOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const primaryFeatured = FEATURED_WORK.filter((w) => w.tier === "primary");
  const secondaryFeatured = FEATURED_WORK.filter((w) => w.tier === "secondary");
  const topNine = RANKED_WORKS.filter((w) => w.highlight);

  const archiveWorks = useMemo(() => {
    return activeSector === "All"
      ? RANKED_WORKS.filter((w) => !w.highlight)
      : RANKED_WORKS.filter((w) => w.sector === activeSector);
  }, [activeSector]);

  const visibleArchive =
    showAllArchive || activeSector !== "All" ? archiveWorks : archiveWorks.slice(0, 12);

  return (
    <div id="top" className="min-h-screen bg-[#f6f4ef] text-[#111113]">
      <MenuBar onOpenNavigator={() => setNavigatorOpen(true)} />

      {/* BAND 1: Obsidian Editorial Hero (Kenter + MODEXA contrast) */}
      <section className="relative overflow-hidden bg-[#070709] pt-36 pb-24 text-white md:pt-44 md:pb-32">
        <div className="mx-auto max-w-[1220px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <p className="mb-8 font-mono text-[11.5px] tracking-[0.18em] text-[#a1a1aa] uppercase">
              {OWNER.name} · {OWNER.location}
            </p>

            <div className="relative inline-block">
              <span className="pointer-events-none absolute -top-5 -left-6 hidden rotate-[-6deg] rounded-full bg-[#ee4b00] px-3 py-1 text-[11px] font-semibold tracking-wide text-white md:inline-block">
                Systems
              </span>
              <span className="pointer-events-none absolute -right-8 bottom-3 hidden rotate-[5deg] rounded-full bg-[#f7d94c] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#111113] md:inline-block">
                Products
              </span>
              <h1 className="font-display max-w-[12ch] text-[clamp(3.1rem,8.4vw,6.8rem)] leading-[0.94] font-bold tracking-[-0.05em] text-white">
                Engineer &amp; Product Builder
              </h1>
            </div>

            <p className="mt-8 max-w-[52ch] text-[16px] leading-[1.65] text-[#a1a1aa] md:text-[18px]">
              Building reconciliation software, cultural archives, automated cloud pipelines, and original web concepts with distinct visual identity.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-[14.5px] font-semibold">
              <a
                href="#featured"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[#070709] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Explore work
                <ArrowDown className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => setNavigatorOpen(true)}
                className="inline-flex items-center gap-2 text-[#d4d4d8] transition-colors hover:text-white"
              >
                <Compass className="h-4 w-4 text-[#ee4b00]" />
                Quick Jump <span className="font-mono text-[11.5px] text-[#71717a]">⌘K</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BAND 2: Oversized Watermark Transition + Open Credentials Strip (MODEXA + Kenter stats, zero boxes) */}
      <section className="relative overflow-hidden border-b border-[#111113]/15 bg-[#f6f4ef] py-16 md:py-20">
        <div
          aria-hidden="true"
          className="font-display pointer-events-none absolute inset-x-0 -bottom-6 select-none text-center text-[clamp(5.5rem,18vw,15rem)] leading-none font-bold tracking-[-0.04em] text-[#111113]/[0.045]"
        >
          SOLUTIONS
        </div>

        <div className="relative z-10 mx-auto max-w-[1220px] px-6">
          <div className="grid grid-cols-2 gap-x-10 gap-y-10 md:grid-cols-4">
            {CREDENTIALS.map((c) => (
              <div key={c.title} className="border-t border-[#111113]/20 pt-5">
                <div className="font-display tabular text-[clamp(2rem,4vw,3.1rem)] leading-none font-bold tracking-[-0.04em] text-[#111113]">
                  {c.metric}
                </div>
                <div className="mt-2.5 text-[14px] font-semibold text-[#111113]">{c.title}</div>
                <div className="mt-1 text-[12.5px] leading-[1.45] text-[#55555d]">{c.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 3: Museum-Editorial Featured Spreads (CERAMIC serif + geometric sun disc + split stone canvas) */}
      <section id="featured" className="scroll-mt-14 bg-[#f6f4ef]">
        {primaryFeatured.map((work, idx) => (
          <article
            key={work.id}
            className="border-b border-[#111113]/15"
          >
            <div className="mx-auto grid max-w-[1220px] grid-cols-1 md:grid-cols-12">
              {/* Left gallery column */}
              <div className="relative flex flex-col justify-between px-6 py-16 md:col-span-7 md:py-24 md:pr-12">
                <div className="flex items-center justify-between text-[12px] font-medium tracking-[0.12em] text-[#55555d] uppercase">
                  <span>0{idx + 1} · {work.label}</span>
                  <span className="font-mono text-[11px]">{work.domain}</span>
                </div>

                {/* Monumental Serif Title overlapping geometric sun disc (CERAMIC homage) */}
                <div className="relative my-10 md:my-14">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: work.discColor }}
                    className="pointer-events-none absolute -top-6 right-4 h-28 w-28 rounded-full opacity-90 sm:right-12 sm:h-36 sm:w-36 md:h-44 md:w-44"
                  />
                  <h2 className="font-editorial relative z-10 text-[clamp(3.6rem,8.5vw,6.8rem)] leading-[0.9] font-normal tracking-[-0.02em] text-[#111113]">
                    {work.name}
                  </h2>
                </div>

                {/* Crisp CERAMIC-style horizontal spec lines */}
                <div className="max-w-md border-t border-[#111113] text-[13px]">
                  <div className="flex items-center justify-between border-b border-[#111113]/25 py-2.5">
                    <span className="text-[#55555d]">Scope</span>
                    <span className="font-medium text-[#111113]">{work.specRole}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#111113] py-2.5">
                    <span className="text-[#55555d]">Status</span>
                    <span className="font-medium text-[#111113]">{work.specStatus}</span>
                  </div>
                </div>
              </div>

              {/* Right color-blocked stone panel (no rounded box, full architectural column split) */}
              <div className="flex flex-col justify-between bg-[#eae6dd] px-6 py-14 md:col-span-5 md:px-10 md:py-24">
                <div>
                  <p className="font-display text-[22px] leading-[1.3] font-semibold tracking-[-0.025em] text-[#111113] md:text-[26px]">
                    {work.concept}
                  </p>
                  <p className="mt-5 text-[15px] leading-[1.7] text-[#45454d]">
                    {work.narrative}
                  </p>
                </div>

                <div className="mt-10 border-t border-[#111113]/20 pt-6">
                  <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display inline-flex items-center gap-2 text-[15px] font-bold tracking-[-0.01em] text-[#111113] transition-colors hover:text-[#ee4b00]"
                  >
                    Visit {work.name}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Atmos: lighter secondary band */}
        {secondaryFeatured.map((work) => (
          <article key={work.id} className="border-b border-[#111113]/15 bg-[#f6f4ef]">
            <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-6 px-6 py-12 md:grid-cols-12 md:items-center">
              <div className="flex items-center gap-4 md:col-span-4">
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: work.discColor }}
                  className="h-6 w-6 shrink-0 rounded-full"
                />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#55555d] uppercase">
                    {work.label}
                  </p>
                  <h3 className="font-editorial text-[36px] leading-none text-[#111113]">
                    {work.name}
                  </h3>
                </div>
              </div>
              <div className="md:col-span-6">
                <p className="text-[15.5px] font-semibold text-[#111113]">{work.concept}</p>
                <p className="mt-1 text-[14px] text-[#55555d]">{work.narrative}</p>
              </div>
              <div className="md:col-span-2 md:text-right">
                <a
                  href={work.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display inline-flex items-center gap-1.5 text-[14px] font-bold text-[#111113] transition-colors hover:text-[#ee4b00]"
                >
                  Open
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* BAND 4: Bold Vermilion Color-Block Capabilities Band (MODEXA energy, zero boxes, zero languages) */}
      <section id="capabilities" className="scroll-mt-14 bg-[#ee4b00] py-24 text-white">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="mb-3 font-mono text-[11.5px] tracking-[0.16em] text-white/75 uppercase">
                Capabilities &amp; Disciplines
              </p>
              <h2 className="font-display text-[clamp(2.2rem,5vw,3.9rem)] leading-[0.98] font-bold tracking-[-0.04em] uppercase">
                Functional systems built end to end.
              </h2>
            </div>
            <p className="text-[15px] leading-[1.65] text-white/85 md:col-span-5">
              CI/CD and DevOps pipelines, automated web scraping, financial reconciliation, custom PCB hardware, and high-craft product delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {DISCIPLINES.map((d) => (
              <div key={d.title} className="border-t border-white/35 pt-6">
                <h3 className="font-display text-[20px] font-bold tracking-[-0.02em] text-white">
                  {d.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-white/85">{d.summary}</p>
                <p className="mt-4 font-mono text-[11.5px] leading-[1.6] text-white/70">
                  {d.areas.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 5: Pure White Selected Work — Ranked Favorites First (no boxes, no alphabetical list) */}
      <section id="selected" className="scroll-mt-14 bg-white py-24">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-2 font-mono text-[11.5px] tracking-[0.14em] text-[#ee4b00] uppercase">
                Selected Work · Ranked by Craft
              </p>
              <h2 className="font-display text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.02] font-bold tracking-[-0.035em] text-[#111113]">
                Standout platforms &amp; original concepts.
              </h2>
            </div>
            <p className="max-w-[38ch] text-[14px] text-[#55555d]">
              Curated in order of originality and execution. Every link opens live.
            </p>
          </div>

          {/* Top 9 Magazine Spread — open 3-column hairline grid, zero boxes */}
          <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-3">
            {topNine.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-t-2 border-[#111113] pt-5 transition-colors hover:border-[#ee4b00]"
              >
                <div className="flex items-center justify-between text-[11.5px] font-medium tracking-wider text-[#55555d] uppercase">
                  <span>{item.sector}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#111113] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ee4b00]" />
                </div>
                <h3 className="font-display mt-3 text-[23px] font-bold tracking-[-0.03em] text-[#111113] group-hover:text-[#ee4b00]">
                  {item.name}
                </h3>
                <p className="mt-1 text-[14px] font-semibold text-[#27272a]">{item.purpose}</p>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#55555d]">{item.headline}</p>
              </a>
            ))}
          </div>

          {/* Compact Sector Explorer for remaining approved works */}
          <div className="mt-24 border-t border-[#111113]/15 pt-14">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-1.5 font-mono text-[11px] tracking-[0.14em] text-[#55555d] uppercase">
                  More Ranked Work
                </p>
                <h3 className="font-display text-[26px] font-bold tracking-[-0.03em] text-[#111113]">
                  Browse by sector
                </h3>
              </div>
              <p className="text-[13px] text-[#55555d]">
                {RANKED_WORKS.length + FEATURED_WORK.length} curated live builds &amp; unique concepts
              </p>
            </div>

            <div
              className="mb-8 flex gap-6 overflow-x-auto border-b border-[#111113]/12 pb-3 text-[13.5px]"
              role="tablist"
              aria-label="Filter ranked work by sector"
            >
              {SECTORS.map((sector) => {
                const selected = activeSector === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setActiveSector(sector);
                      setShowAllArchive(false);
                    }}
                    className={`relative shrink-0 pb-1 font-semibold transition-colors ${
                      selected ? "text-[#111113]" : "text-[#71717a] hover:text-[#111113]"
                    }`}
                  >
                    {sector}
                    {selected && (
                      <motion.span
                        layoutId="editorialSectorLine"
                        className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#ee4b00]"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-x-14 md:grid-cols-2">
              {visibleArchive.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-baseline justify-between gap-4 border-b border-[#111113]/12 py-4 transition-colors hover:border-[#ee4b00]"
                >
                  <div className="min-w-0">
                    <span className="font-display font-semibold tracking-[-0.015em] text-[#111113] group-hover:text-[#ee4b00]">
                      {item.name}
                    </span>
                    <span className="text-[13.5px] text-[#55555d]"> · {item.purpose}</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#71717a] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ee4b00]" />
                </a>
              ))}
            </div>

            {activeSector === "All" && archiveWorks.length > 12 && (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setShowAllArchive((s) => !s)}
                  className="font-display text-[14px] font-bold text-[#ee4b00] hover:underline"
                >
                  {showAllArchive
                    ? "Show fewer"
                    : `Show all ${archiveWorks.length} remaining ranked works`}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* BAND 6: Warm Stone Background & Experience */}
      <section id="background" className="scroll-mt-14 border-t border-[#111113]/15 bg-[#f6f4ef] py-24">
        <div className="mx-auto max-w-[1220px] px-6">
          <div className="mb-14">
            <p className="mb-2 font-mono text-[11.5px] tracking-[0.14em] text-[#55555d] uppercase">
              Background
            </p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.04] font-bold tracking-[-0.035em] text-[#111113]">
              Experience &amp; hardware foundations.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-x-14 gap-y-12 md:grid-cols-2">
            {BACKGROUND.map((item) => (
              <div key={item.title + item.org} className="border-t border-[#111113]/20 pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[18px] font-bold tracking-[-0.02em] text-[#111113]">
                    {item.title}
                  </h3>
                  <span className="tabular font-mono text-[11.5px] text-[#55555d]">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 text-[13.5px] font-semibold text-[#ee4b00]">{item.org}</p>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#45454d]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 7: Obsidian Closing Contact Footer */}
      <footer id="contact" className="scroll-mt-14 bg-[#070709] py-24 text-white">
        <div className="mx-auto flex max-w-[1220px] flex-col justify-between gap-10 px-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-[11.5px] tracking-[0.16em] text-[#a1a1aa] uppercase">
              Let’s talk
            </p>
            <a
              href={`mailto:${OWNER.email}`}
              className="font-editorial block text-[clamp(2rem,5vw,3.8rem)] leading-none text-white transition-colors hover:text-[#f7d94c]"
            >
              {OWNER.email}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[14px] font-semibold text-[#d4d4d8]">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Copy className="h-3.5 w-3.5 text-[#ee4b00]" />
              Copy email
            </button>
            <a
              href={OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              github.com/{OWNER.handle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      <Spotlight
        open={navigatorOpen}
        onClose={() => setNavigatorOpen(false)}
        onCopyEmail={copyEmail}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-16 left-1/2 z-50 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#111113] px-4 py-2 text-[13px] font-medium text-white shadow-2xl"
          >
            <Check className="h-3.5 w-3.5 text-[#f7d94c]" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
