import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Copy,
  Plus,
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

const BLADE_PALETTES = [
  { bg: "#1c2b22", accent: "#a7f3d0", ink: "#f4fbf7" }, // EatRight
  { bg: "#2b1e16", accent: "#fcd34d", ink: "#fdf8f3" }, // Patabah
  { bg: "#162033", accent: "#93c5fd", ink: "#f3f7ff" }, // FAVID
  { bg: "#2e1a27", accent: "#f9a8d4", ink: "#fff5fa" }, // Tiny Toes
  { bg: "#13292b", accent: "#5eead4", ink: "#f0fdfa" }, // St. Ives
  { bg: "#262116", accent: "#fde047", ink: "#fefce8" }, // Prime Rose
];

/* 3D pointer-tilting visual plate for each Featured Work */
function TiltShowcasePlate({ index }: { index: number }) {
  const plateRef = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const smoothRx = useSpring(rx, { stiffness: 180, damping: 20 });
  const smoothRy = useSpring(ry, { stiffness: 180, damping: 20 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = plateRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rx.set(-py * 11);
    ry.set(px * 13);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const themes = [
    {
      bg: "linear-gradient(145deg, #0d2318 0%, #07120c 60%, #102a1d 100%)",
      accent: "#4ade80",
      kicker: "RECONCILIATION ENGINE",
      metric: "1,896 → 2,934",
      caption: "Sales matched to bank narrations · 12 statements",
      bars: [88, 94, 72, 96, 84],
    },
    {
      bg: "linear-gradient(145deg, #2a180a 0%, #140b05 60%, #341d0c 100%)",
      accent: "#f7d94c",
      kicker: "CULTURAL ARCHIVE · NIGERIA",
      metric: "Fact / Legend",
      caption: "Primary-source histories & oral folklore across states",
      bars: [76, 88, 95, 81, 90],
    },
    {
      bg: "linear-gradient(145deg, #0b1f33 0%, #06101b 60%, #102b46 100%)",
      accent: "#7dd3fc",
      kicker: "HYPER-LOCAL WEATHER",
      metric: "27° → 32°",
      caption: "Live GPS forecast streams · conversational trip briefings",
      bars: [62, 84, 92, 74, 68],
    },
  ];
  const t = themes[index];

  return (
    <div style={{ perspective: 1100 }} className="w-full">
      <motion.div
        ref={plateRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{
          rotateX: smoothRx,
          rotateY: smoothRy,
          background: t.bg,
          transformStyle: "preserve-3d",
        }}
        className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] p-8 shadow-[0_32px_90px_rgba(0,0,0,0.6)] md:min-h-[400px] md:p-10"
      >
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(320px 220px at 80% 15%, ${t.accent}33, transparent 70%)`,
          }}
          className="pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-white/60 uppercase">
          <span>{t.kicker}</span>
          <span style={{ color: t.accent }}>● LIVE</span>
        </div>

        <div className="relative z-10 my-8">
          <div className="font-ceramic text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95] text-white">
            {t.metric}
          </div>
          <p className="mt-3 max-w-[34ch] text-[14px] text-white/70">{t.caption}</p>
        </div>

        {/* Sculptural animated equalizer / signal bars */}
        <div className="relative z-10 flex h-14 items-end gap-2.5">
          {t.bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: "18%" }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{ backgroundColor: i === 2 ? t.accent : "rgba(255,255,255,0.22)" }}
              className="w-full rounded-full"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function VisionSeven({ onOpenNavigator, onCopyEmail }: VisionProps) {
  const [reelIdx, setReelIdx] = useState(0);
  const [activeBlade, setActiveBlade] = useState(0);
  const [openDisc, setOpenDisc] = useState<number>(0);
  const [sector, setSector] = useState<string>("All");
  const [expanded, setExpanded] = useState(false);

  const apertureRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: apertureRef,
    offset: ["start end", "center center"],
  });
  const stageScale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const stageRadius = useTransform(scrollYProgress, [0, 1], [40, 0]);

  const activeWork = FEATURED_WORK[reelIdx];
  const topSix = RANKED_WORKS.slice(0, 6);

  const archive = useMemo(() => {
    const rest = RANKED_WORKS.slice(6);
    return sector === "All" ? rest : RANKED_WORKS.filter((w) => w.sector === sector);
  }, [sector]);

  const visible = expanded || sector !== "All" ? archive : archive.slice(0, 10);

  return (
    <div id="top" className="min-h-screen bg-[#faf9f6] text-[#111113]">
      {/* Clean Floating Editorial Top Bar */}
      <header className="font-kenter fixed inset-x-0 top-0 z-40 h-14 border-b border-[#111113]/[0.07] bg-[#faf9f6]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1260px] items-center justify-between px-6 text-[13px]">
          <a href="#top" className="font-extrabold tracking-[-0.03em] text-[#111113]">
            Ofonime Usuyak
          </a>

          <nav className="hidden items-center gap-8 text-[#55555d] md:flex" aria-label="Primary">
            <a href="#cinema" className="transition-colors hover:text-[#111113]">Featured</a>
            <a href="#blades" className="transition-colors hover:text-[#111113]">Selected</a>
            <a href="#disciplines" className="transition-colors hover:text-[#111113]">Capabilities</a>
            <a href="#background" className="transition-colors hover:text-[#111113]">Background</a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenNavigator}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#111113]/20 px-3 py-1 text-[11.5px] font-semibold text-[#111113] transition-colors hover:bg-[#111113] hover:text-white"
            >
              <Compass className="h-3.5 w-3.5" />
              ⌘K
            </button>
          </div>
        </div>
      </header>

      {/* WARM IVORY EDITORIAL HERO */}
      <section className="mx-auto max-w-[1260px] px-6 pt-32 pb-14 md:pt-44 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-6 font-mono text-[11.5px] tracking-[0.16em] text-[#6e6e73] uppercase">
            Computer Engineer · Product Builder · {OWNER.location}
          </p>

          <h1 className="max-w-[14ch] text-[clamp(3.1rem,8.4vw,6.8rem)] leading-[0.94] tracking-[-0.04em] text-[#111113]">
            <span className="font-kenter font-extrabold">I build </span>
            <span className="font-ceramic font-normal italic">living</span>
            <span className="font-kenter font-extrabold"> systems &amp; products.</span>
          </h1>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <p className="text-[17px] leading-[1.65] text-[#52525b] md:col-span-6 md:text-[18.5px]">
              Financial reconciliation platforms, cultural archives, automated cloud pipelines, custom PCB hardware, and original web concepts built to be felt and used.
            </p>
            <div className="flex flex-wrap items-center gap-5 md:col-span-6 md:justify-end">
              <a
                href="#cinema"
                className="inline-flex items-center gap-2 rounded-full bg-[#111113] px-7 py-3.5 text-[14px] font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.97]"
              >
                Enter the showcase
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={OWNER.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#111113] underline underline-offset-4 hover:opacity-60"
              >
                github.com/{OWNER.handle}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SCROLL-EXPANDING OBSIDIAN CINEMA STAGE (Evergreen, origins, lighter Atmos) */}
      <div id="cinema" ref={apertureRef} className="scroll-mt-14 px-2 sm:px-4 md:px-0">
        <motion.section
          style={{ scale: stageScale, borderRadius: stageRadius }}
          className="overflow-hidden bg-[#09090c] py-20 text-white md:py-28"
        >
          <div className="mx-auto max-w-[1260px] px-6">
            {/* Stage Controls */}
            <div className="mb-12 flex flex-wrap items-center justify-between gap-6 border-b border-white/12 pb-6">
              <div className="flex flex-wrap items-center gap-6">
                {FEATURED_WORK.map((w, idx) => {
                  const active = reelIdx === idx;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setReelIdx(idx)}
                      className={`text-left transition-opacity ${
                        active ? "opacity-100" : "opacity-35 hover:opacity-75"
                      }`}
                    >
                      <span className="block font-mono text-[10.5px] text-white/60">
                        0{idx + 1} {w.tier === "secondary" ? "· Secondary" : ""}
                      </span>
                      <span className="font-kenter text-[22px] font-extrabold tracking-[-0.03em] md:text-[26px]">
                        {w.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous featured work"
                  onClick={() =>
                    setReelIdx((i) => (i - 1 + FEATURED_WORK.length) % FEATURED_WORK.length)
                  }
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next featured work"
                  onClick={() => setReelIdx((i) => (i + 1) % FEATURED_WORK.length)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:bg-white hover:text-black"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 3D Tilt Visual + Story */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeWork.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 items-center gap-12 md:grid-cols-12"
              >
                <div className="md:col-span-6">
                  <TiltShowcasePlate index={reelIdx} />
                </div>

                <div className="md:col-span-6 md:pl-6">
                  <p className="font-mono text-[11.5px] tracking-[0.16em] text-white/55 uppercase">
                    {activeWork.label} · {activeWork.specStatus}
                  </p>
                  <h2 className="font-ceramic mt-3 text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.92] text-white">
                    {activeWork.name}
                  </h2>
                  <p className="mt-4 text-[19px] leading-[1.4] font-semibold text-white/95">
                    {activeWork.concept}
                  </p>
                  <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.72] text-white/65">
                    {activeWork.narrative}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <a
                      href={activeWork.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14px] font-bold text-[#09090c] transition-transform hover:scale-[1.03]"
                    >
                      Visit {activeWork.name}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <span className="font-mono text-[12px] text-white/45">{activeWork.domain}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.section>
      </div>

      {/* INTERACTIVE HORIZONTAL BLADE ACCORDION — TOP 6 FAVORITES */}
      <section id="blades" className="scroll-mt-14 bg-[#faf9f6] py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11.5px] tracking-[0.16em] text-[#6e6e73] uppercase">
                Interactive Gallery · Hover to Expand
              </p>
              <h2 className="font-kenter mt-2 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.02] font-extrabold tracking-[-0.04em] text-[#111113]">
                Six standout builds.
              </h2>
            </div>
            <p className="text-[14px] text-[#6e6e73]">Ranked by originality and craft.</p>
          </div>

          <div className="flex flex-col gap-2.5 lg:h-[460px] lg:flex-row">
            {topSix.map((item, idx) => {
              const expandedBlade = activeBlade === idx;
              const pal = BLADE_PALETTES[idx % BLADE_PALETTES.length];
              return (
                <motion.a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  layout
                  onMouseEnter={() => setActiveBlade(idx)}
                  onFocus={() => setActiveBlade(idx)}
                  style={{ backgroundColor: pal.bg, color: pal.ink }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-[22px] p-7 ${
                    expandedBlade ? "min-h-[260px] lg:flex-[3.2]" : "min-h-[110px] lg:flex-[1]"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] opacity-65">
                    <span>0{idx + 1}</span>
                    {expandedBlade && <span>{item.sector}</span>}
                  </div>

                  <div className="mt-auto">
                    <h3
                      className={`font-ceramic leading-[0.96] transition-all ${
                        expandedBlade
                          ? "text-[clamp(2.2rem,3.6vw,3.4rem)]"
                          : "text-[26px] lg:text-[24px]"
                      }`}
                    >
                      {item.name}
                    </h3>

                    <AnimatePresence initial={false}>
                      {expandedBlade && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.24 }}
                          className="mt-3"
                        >
                          <p className="text-[14.5px] font-semibold" style={{ color: pal.accent }}>
                            {item.purpose}
                          </p>
                          <p className="mt-1.5 max-w-[36ch] text-[13.5px] leading-[1.55] opacity-80">
                            {item.headline}
                          </p>
                          <span
                            style={{ color: pal.accent }}
                            className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold"
                          >
                            Open live site
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.a>
              );
            })}
          </div>

          {/* Compact Sector Explorer for remaining ranked works */}
          <div className="mt-20 border-t border-[#111113]/15 pt-12">
            <div className="mb-8 flex gap-4 overflow-x-auto pb-2 text-[13px] font-semibold">
              {SECTORS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSector(s);
                    setExpanded(false);
                  }}
                  className={`shrink-0 rounded-full px-4 py-1.5 transition-colors ${
                    sector === s
                      ? "bg-[#111113] text-white"
                      : "text-[#6e6e73] hover:text-[#111113]"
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
                  className="group flex items-baseline justify-between gap-4 border-b border-[#111113]/12 py-3.5 transition-colors hover:border-[#111113]"
                >
                  <div className="min-w-0">
                    <span className="font-kenter font-bold text-[#111113]">{item.name}</span>
                    <span className="text-[13.5px] text-[#6e6e73]"> · {item.purpose}</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#111113] opacity-50 transition-opacity group-hover:opacity-100" />
                </a>
              ))}
            </div>

            {sector === "All" && archive.length > 10 && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-7 text-[13.5px] font-bold text-[#111113] underline underline-offset-4 hover:opacity-60"
              >
                {expanded ? "Show fewer" : `Show all ${archive.length} remaining ranked works`}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* STICKY SPLIT-SCREEN DISCIPLINES (CV Capabilities, zero programming languages) */}
      <section id="disciplines" className="scroll-mt-14 border-t border-[#111113]/12 bg-[#f1efe9] py-24">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-12 px-6 md:grid-cols-12">
          <div className="md:sticky md:top-24 md:col-span-5 md:self-start">
            <p className="font-mono text-[11.5px] tracking-[0.16em] text-[#6e6e73] uppercase">
              Disciplines
            </p>
            <h2 className="font-kenter mt-3 text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1] font-extrabold tracking-[-0.04em] text-[#111113]">
              Built across the entire lifecycle.
            </h2>
            <p className="mt-5 max-w-[38ch] text-[15px] leading-[1.68] text-[#52525b]">
              CI/CD and DevOps pipelines, automated web scraping, financial data reconciliation, embedded PCB hardware, and team operations.
            </p>
          </div>

          <div className="divide-y divide-[#111113]/15 border-y border-[#111113]/15 md:col-span-7">
            {DISCIPLINES.map((d, idx) => {
              const isOpen = openDisc === idx;
              return (
                <div key={d.title} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenDisc(idx)}
                    onMouseEnter={() => setOpenDisc(idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[11.5px] text-[#6e6e73]">0{idx + 1}</span>
                      <span className="font-kenter text-[21px] font-bold tracking-[-0.025em] text-[#111113]">
                        {d.title}
                      </span>
                    </div>
                    <Plus
                      className={`h-4 w-4 shrink-0 text-[#111113] transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 pl-8 text-[14.5px] leading-[1.68] text-[#52525b]">
                          {d.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2 pl-8">
                          {d.areas.map((a) => (
                            <span
                              key={a}
                              className="rounded-full bg-[#111113]/[0.07] px-3 py-1 font-mono text-[11px] text-[#111113]"
                            >
                              {a}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CREDENTIALS & TRACK RECORD */}
      <section id="background" className="scroll-mt-14 bg-[#faf9f6] py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="mb-16 grid grid-cols-2 gap-10 border-b border-[#111113]/15 pb-14 md:grid-cols-4">
            {CREDENTIALS.map((c) => (
              <div key={c.title}>
                <div className="font-ceramic text-[clamp(2.6rem,5vw,4.2rem)] leading-none text-[#111113]">
                  {c.metric}
                </div>
                <div className="mt-2 text-[13.5px] font-bold text-[#111113]">{c.title}</div>
                <div className="mt-1 text-[12.5px] text-[#6e6e73]">{c.detail}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-x-14 gap-y-10 md:grid-cols-2">
            {BACKGROUND.map((b) => (
              <div key={b.title + b.org} className="border-t border-[#111113]/15 pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-kenter text-[17px] font-bold text-[#111113]">{b.title}</h3>
                  <span className="font-mono text-[11px] text-[#6e6e73]">{b.period}</span>
                </div>
                <p className="mt-1 text-[13px] font-semibold text-[#52525b]">{b.org}</p>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#6e6e73]">{b.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OBSIDIAN CLOSING STAGE */}
      <footer id="contact" className="scroll-mt-14 bg-[#09090c] py-24 text-white">
        <div className="mx-auto flex max-w-[1260px] flex-col justify-between gap-10 px-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11.5px] tracking-[0.16em] text-white/50 uppercase">
              Start a conversation
            </p>
            <a
              href={`mailto:${OWNER.email}`}
              className="font-ceramic mt-3 block text-[clamp(2.2rem,5.8vw,4.6rem)] leading-none text-white transition-opacity hover:opacity-75"
            >
              {OWNER.email}
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-[14px] font-semibold text-white/80">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[#09090c] transition-transform hover:scale-[1.03]"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy email
            </button>
            <a
              href={OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              github.com/{OWNER.handle}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
