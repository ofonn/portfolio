import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Copy,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  BACKGROUND,
  CREDENTIALS,
  DISCIPLINES,
  FEATURED_WORK,
  OWNER,
  RANKED_WORKS,
  type RankedWork,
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

const MARQUEE_ITEMS = [
  "CI/CD & DEVOPS",
  "WEB SCRAPING & AUTOMATION",
  "DATA RECONCILIATION",
  "EMBEDDED HARDWARE",
  "PRODUCT SYSTEMS",
  "GROWTH OPERATIONS",
];

const WORK_SWATCHES: Record<string, { bg: string; fg: string }> = {
  "Retail & Dining": { bg: "#ee4b00", fg: "#ffffff" },
  "Live Platforms": { bg: "#d9f71a", fg: "#070709" },
  Education: { bg: "#f7d94c", fg: "#070709" },
  Healthcare: { bg: "#22c55e", fg: "#051a0c" },
  Fitness: { bg: "#a855f7", fg: "#ffffff" },
  Hospitality: { bg: "#38bdf8", fg: "#041621" },
  "Food & Agro": { bg: "#f97316", fg: "#ffffff" },
  "Open Source": { bg: "#e5e5ea", fg: "#070709" },
};

/* Interactive 60fps kinetic light-grid canvas in the Hero */
function KineticCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    const pointer = { x: -999, y: -999, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerleave", onLeave);

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const spacing = w < 640 ? 44 : 54;
      const cols = Math.ceil(w / spacing) + 1;
      const rows = Math.ceil(h / spacing) + 1;
      const time = reduced ? 0 : t * 0.0012;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = c * spacing;
          const by = r * spacing;
          const wave = Math.sin(c * 0.45 + time) * Math.cos(r * 0.45 + time * 0.8) * 5;
          let x = bx + wave;
          let y = by + wave;
          let radius = 1.15;
          let alpha = 0.16;
          let limeMix = 0;

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            const influence = 210;
            if (dist < influence && dist > 0.1) {
              const force = (1 - dist / influence) ** 2;
              x += (dx / dist) * force * 24;
              y += (dy / dist) * force * 24;
              radius = 1.15 + force * 2.8;
              alpha = 0.2 + force * 0.78;
              limeMix = force;
            }
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle =
            limeMix > 0.25
              ? `rgba(217, 247, 26, ${alpha.toFixed(3)})`
              : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!reduced) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    raf = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/* Interactive live widgets inside the Featured Stage */
function EvergreenInteractive() {
  const [matched, setMatched] = useState(true);
  const rows = [
    { inv: "INV-4821 · Depot A", amt: "₦1,420,000", bank: "NIP/GTB/4821", ok: true },
    { inv: "INV-4822 · Ikeja Hub", amt: "₦865,000", bank: "NIP/ZNB/4822", ok: true },
    { inv: "INV-4823 · Direct POS", amt: "₦310,500", bank: "UNCONFIRMED", ok: false },
  ];
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-white/15 pb-3">
        <span className="font-mono text-[11px] tracking-widest text-[#86efac] uppercase">
          Live Match Engine Preview
        </span>
        <button
          type="button"
          onClick={() => setMatched((m) => !m)}
          className="rounded-full bg-[#d9f71a] px-3.5 py-1 text-[11px] font-bold text-[#050507] transition-transform active:scale-95"
        >
          {matched ? "Show Raw Ledger" : "Run Reconciliation"}
        </button>
      </div>
      <div className="divide-y divide-white/10 font-mono text-[12px]">
        {rows.map((r) => (
          <div key={r.inv} className="flex items-center justify-between gap-3 py-3">
            <div>
              <div className="text-white">{r.inv}</div>
              <div className="text-[11px] text-white/50">{r.amt}</div>
            </div>
            <div className="text-right">
              {matched ? (
                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${
                    r.ok ? "text-[#4ade80]" : "text-[#fb923c]"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {r.ok ? r.bank : "FLAGGED EXCEPTION"}
                </span>
              ) : (
                <span className="text-[11px] text-white/40">Pending check…</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OriginsInteractive() {
  const [mode, setMode] = useState<"fact" | "legend">("fact");
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-white/15 pb-3">
        <span className="font-mono text-[11px] tracking-widest text-[#fcd34d] uppercase">
          Editorial Lens
        </span>
        <div className="flex gap-1.5">
          {(["fact", "legend"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMode(tab)}
              className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase transition-colors ${
                mode === tab ? "bg-[#f7d94c] text-[#050507]" : "text-white/60 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="py-2"
        >
          <p className="font-ceramic text-[30px] leading-[1.12] text-white">
            {mode === "fact"
              ? "“Every archive entry separates documented primary sources from oral tradition.”"
              : "“Old place-name myths and regional folktales preserved without losing historical rigour.”"}
          </p>
          <p className="mt-3 font-mono text-[11px] text-white/55">
            {mode === "fact" ? "VERIFIED CITATIONS · ARCHIVAL NOTES" : "ORAL TRADITION · REGIONAL FOLKLORE"}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function AtmosInteractive() {
  const [slot, setSlot] = useState(0);
  const slots = [
    { time: "Morning", temp: "27°C", note: "Clear skies · ideal commute window" },
    { time: "Afternoon", temp: "32°C", note: "Coastal breeze · light UV advisory" },
    { time: "Evening", temp: "25°C", note: "Passing showers · carry a shell" },
  ];
  const current = slots[slot];
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-white/15 pb-3">
        <span className="font-mono text-[11px] tracking-widest text-[#7dd3fc] uppercase">
          Interactive Forecast Briefing
        </span>
        <div className="flex gap-1.5">
          {slots.map((s, i) => (
            <button
              key={s.time}
              type="button"
              onClick={() => setSlot(i)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                slot === i ? "bg-[#38bdf8] text-[#041621]" : "text-white/60 hover:text-white"
              }`}
            >
              {s.time}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-baseline justify-between gap-4 py-2">
        <span className="font-modexa text-[54px] leading-none font-bold text-white">
          {current.temp}
        </span>
        <span className="text-right text-[14px] text-white/75">{current.note}</span>
      </div>
    </div>
  );
}

export function VisionSix({ onOpenNavigator, onCopyEmail }: VisionProps) {
  const [activeFeatIdx, setActiveFeatIdx] = useState(0);
  const [activeDiscIdx, setActiveDiscIdx] = useState(0);
  const [hoveredWork, setHoveredWork] = useState<RankedWork | null>(null);
  const [sector, setSector] = useState<string>("All");
  const [expanded, setExpanded] = useState(false);
  const [clock, setClock] = useState("--:--");

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const firstWordX = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const secondWordX = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  // Spring cursor tracker for floating hover preview plate on Top 9
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const springX = useSpring(mouseX, { stiffness: 260, damping: 26 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 26 });

  useEffect(() => {
    const update = () => {
      try {
        const fmt = new Intl.DateTimeFormat("en-GB", {
          timeZone: OWNER.timezone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        setClock(fmt.format(new Date()) + " WAT");
      } catch {
        setClock("WAT");
      }
    };
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const activeFeatured = FEATURED_WORK[activeFeatIdx];
  const activeDiscipline = DISCIPLINES[activeDiscIdx];
  const topNine = RANKED_WORKS.filter((w) => w.highlight);

  const archive = useMemo(() => {
    return sector === "All"
      ? RANKED_WORKS.filter((w) => !w.highlight)
      : RANKED_WORKS.filter((w) => w.sector === sector);
  }, [sector]);

  const visible = expanded || sector !== "All" ? archive : archive.slice(0, 10);

  const featAtmosphere = [
    "radial-gradient(680px 360px at 80% 35%, rgba(34, 197, 94, 0.22), transparent 68%), #070a08",
    "radial-gradient(680px 360px at 78% 35%, rgba(245, 158, 11, 0.22), transparent 68%), #0c0905",
    "radial-gradient(680px 360px at 80% 35%, rgba(56, 189, 248, 0.22), transparent 68%), #060a10",
  ][activeFeatIdx];

  return (
    <div id="top" className="min-h-screen bg-[#050507] text-[#f5f5f7]">
      {/* Translucent Obsidian Telemetry Top Bar */}
      <header className="font-kenter fixed inset-x-0 top-0 z-40 h-14 border-b border-white/[0.08] bg-[#050507]/75 backdrop-blur-2xl">
        <div className="mx-auto flex h-full max-w-[1260px] items-center justify-between px-6 text-[13px]">
          <a href="#top" className="flex items-center gap-2.5 font-extrabold tracking-[-0.03em] text-white">
            <span className="h-2 w-2 rounded-full bg-[#d9f71a] shadow-[0_0_12px_#d9f71a]" />
            <span>ofonn.</span>
          </a>

          <nav className="hidden items-center gap-7 text-[#a1a1aa] md:flex" aria-label="Primary">
            <a href="#stage" className="transition-colors hover:text-[#d9f71a]">Stage</a>
            <a href="#disciplines" className="transition-colors hover:text-[#d9f71a]">Disciplines</a>
            <a href="#gallery" className="transition-colors hover:text-[#d9f71a]">Gallery</a>
            <a href="#background" className="transition-colors hover:text-[#d9f71a]">Track Record</a>
            <a href="#contact" className="transition-colors hover:text-[#d9f71a]">Contact</a>
          </nav>

          <div className="flex items-center gap-4">
            <span className="tabular hidden font-mono text-[11px] text-[#71717a] sm:inline">
              {clock}
            </span>
            <button
              type="button"
              onClick={onOpenNavigator}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[11.5px] font-semibold text-white transition-colors hover:border-[#d9f71a] hover:text-[#d9f71a]"
            >
              <Compass className="h-3.5 w-3.5" />
              ⌘K
            </button>
          </div>
        </div>
      </header>

      {/* ACT 0: REACTIVE KINETIC CANVAS HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-10"
      >
        <KineticCanvas />

        <div className="relative z-10 mx-auto my-auto w-full max-w-[1260px] px-6 py-12">
          <motion.div style={{ opacity: heroOpacity }}>
            <div className="mb-8 flex flex-wrap items-center gap-3 font-mono text-[11.5px] tracking-[0.16em] text-[#a1a1aa] uppercase">
              <span className="inline-flex items-center gap-1.5 text-[#d9f71a]">
                <Zap className="h-3.5 w-3.5" />
                INTERACTIVE PORTFOLIO
              </span>
              <span>·</span>
              <span>COMPUTER ENGINEER &amp; PRODUCT BUILDER</span>
              <span>·</span>
              <span>NIGERIA</span>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                style={{ x: firstWordX }}
                className="font-modexa text-[clamp(4.4rem,15vw,13.5rem)] leading-[0.82] font-extrabold tracking-[-0.02em] text-white uppercase"
              >
                OFONIME
              </motion.h1>
              <motion.div
                style={{ x: secondWordX }}
                className="font-ceramic flex flex-wrap items-baseline gap-x-6 text-[clamp(3.6rem,11vw,9.8rem)] leading-[0.88] font-normal italic text-[#d9f71a]"
              >
                <span>Usuyak</span>
                <span className="font-kenter text-[clamp(1rem,1.8vw,1.35rem)] font-medium not-italic tracking-[-0.01em] text-[#a1a1aa]">
                  — systems that move real money, data &amp; ideas.
                </span>
              </motion.div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <motion.a
                href="#stage"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#d9f71a] px-7 py-3.5 text-[14px] font-bold text-[#050507] shadow-[0_0_40px_rgba(217,247,26,0.28)]"
              >
                Enter the Stage
                <ArrowDown className="h-4 w-4" />
              </motion.a>

              <a
                href={OWNER.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-white/80 transition-colors hover:text-[#d9f71a]"
              >
                github.com/{OWNER.handle}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Telemetry Strip inside Hero */}
        <div className="relative z-10 mx-auto w-full max-w-[1260px] px-6">
          <div className="grid grid-cols-2 gap-6 border-t border-white/15 pt-5 md:grid-cols-4">
            {CREDENTIALS.map((c) => (
              <div key={c.title}>
                <div className="font-modexa tabular text-[32px] leading-none font-bold text-white">
                  {c.metric}
                </div>
                <div className="mt-1 text-[12px] font-semibold text-[#d9f71a]">{c.title}</div>
                <div className="text-[11.5px] text-white/50">{c.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT I: INTERACTIVE FEATURED STAGE (Evergreen, origins, lighter Atmos) */}
      <section
        id="stage"
        style={{ background: featAtmosphere }}
        className="scroll-mt-14 border-y border-white/10 py-24 transition-all duration-700"
      >
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-2 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-[#d9f71a] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Interactive Stage · Select to Switch
              </p>
              <div className="flex flex-wrap gap-6 md:gap-10">
                {FEATURED_WORK.map((w, idx) => {
                  const selected = activeFeatIdx === idx;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setActiveFeatIdx(idx)}
                      className={`group relative pb-2 text-left transition-opacity ${
                        selected ? "opacity-100" : "opacity-40 hover:opacity-75"
                      }`}
                    >
                      <span className="block font-mono text-[11px] text-white/60">
                        0{idx + 1} {w.tier === "secondary" ? "· Secondary" : ""}
                      </span>
                      <span className="font-modexa text-[clamp(2.2rem,5vw,4rem)] leading-none font-extrabold text-white uppercase">
                        {w.name}
                      </span>
                      {selected && (
                        <motion.span
                          layoutId="stageActiveBar"
                          className="absolute inset-x-0 bottom-0 h-[3px] bg-[#d9f71a]"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeFeatured.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-12 border-t border-white/15 pt-12 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-6">
                <p className="font-mono text-[11.5px] tracking-[0.14em] text-white/55 uppercase">
                  {activeFeatured.label} · {activeFeatured.specStatus}
                </p>
                <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.1] font-bold tracking-[-0.03em] text-white">
                  {activeFeatured.concept}
                </h2>
                <p className="mt-5 max-w-[52ch] text-[15.5px] leading-[1.7] text-white/70">
                  {activeFeatured.narrative}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <a
                    href={activeFeatured.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[13.5px] font-bold text-[#050507] transition-transform hover:scale-[1.03]"
                  >
                    Launch {activeFeatured.name}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <span className="font-mono text-[12px] text-white/45">{activeFeatured.domain}</span>
                </div>
              </div>

              <div className="border-t border-white/15 pt-8 md:col-span-6 md:border-t-0 md:border-l md:pt-0 md:pl-12">
                {activeFeatIdx === 0 && <EvergreenInteractive />}
                {activeFeatIdx === 1 && <OriginsInteractive />}
                {activeFeatIdx === 2 && <AtmosInteractive />}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ACT II: CONTINUOUS ACID-LIME KINETIC MARQUEE */}
      <div className="overflow-hidden border-b border-[#050507] bg-[#d9f71a] py-4 text-[#050507]">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="font-modexa flex w-max gap-10 text-[28px] leading-none font-extrabold tracking-wide whitespace-nowrap uppercase"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="text-[18px]">✦</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* INTERACTIVE 2-PANE DISCIPLINE EXPLORER (CV capabilities, zero programming languages, zero boxes) */}
      <section id="disciplines" className="scroll-mt-14 bg-[#07070b] py-24">
        <div className="mx-auto max-w-[1260px] px-6">
          <div className="mb-14">
            <p className="font-mono text-[11.5px] tracking-[0.16em] text-[#d9f71a] uppercase">
              Capabilities · Interactive Explorer
            </p>
            <h2 className="font-kenter mt-2 text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.04] font-extrabold tracking-[-0.04em] text-white">
              What I actually engineer.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="divide-y divide-white/10 border-y border-white/10 md:col-span-5">
              {DISCIPLINES.map((d, idx) => {
                const active = activeDiscIdx === idx;
                return (
                  <button
                    key={d.title}
                    type="button"
                    onMouseEnter={() => setActiveDiscIdx(idx)}
                    onClick={() => setActiveDiscIdx(idx)}
                    className={`flex w-full items-center justify-between py-5 text-left transition-all ${
                      active ? "pl-3 text-[#d9f71a]" : "text-white/60 hover:text-white"
                    }`}
                  >
                    <span className="font-kenter text-[18px] font-bold tracking-[-0.02em]">
                      {d.title}
                    </span>
                    <span className="font-mono text-[11px] opacity-70">0{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative flex flex-col justify-center overflow-hidden md:col-span-7 md:pl-10">
              <span
                aria-hidden="true"
                className="font-modexa pointer-events-none absolute -top-10 right-0 select-none text-[180px] leading-none font-extrabold text-white/[0.04]"
              >
                0{activeDiscIdx + 1}
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDiscipline.title}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25 }}
                  className="relative z-10"
                >
                  <h3 className="font-modexa text-[clamp(2.4rem,5vw,4rem)] leading-[0.95] font-extrabold text-white uppercase">
                    {activeDiscipline.title}
                  </h3>
                  <p className="mt-5 max-w-[50ch] text-[16.5px] leading-[1.7] text-[#b4b4be]">
                    {activeDiscipline.summary}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {activeDiscipline.areas.map((a) => (
                      <span
                        key={a}
                        className="rounded-full border border-[#d9f71a]/40 px-4 py-1.5 font-mono text-[11.5px] text-[#d9f71a]"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ACT III: CURSOR-FOLLOWING HOVER-REVEAL GALLERY (Top 9 + Ranked Sector Explorer) */}
      <section
        id="gallery"
        onPointerMove={(e) => {
          mouseX.set(e.clientX + 24);
          mouseY.set(e.clientY - 40);
        }}
        onPointerLeave={() => setHoveredWork(null)}
        className="scroll-mt-14 bg-[#f6f4ef] py-24 text-[#0b0b0e]"
      >
        {/* Floating Spring Preview Plate following pointer on desktop */}
        <AnimatePresence>
          {hoveredWork && (
            <motion.div
              style={{ x: springX, y: springY }}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.16 }}
              className="pointer-events-none fixed top-0 left-0 z-50 hidden w-64 overflow-hidden rounded-2xl p-5 shadow-[0_24px_60px_rgba(0,0,0,0.35)] lg:block"
            >
              <div
                style={{
                  backgroundColor: (WORK_SWATCHES[hoveredWork.sector] || { bg: "#111" }).bg,
                  color: (WORK_SWATCHES[hoveredWork.sector] || { fg: "#fff" }).fg,
                }}
                className="rounded-xl p-5"
              >
                <div className="font-mono text-[10px] tracking-widest uppercase opacity-75">
                  {hoveredWork.sector}
                </div>
                <div className="font-modexa mt-2 text-[30px] leading-[0.95] font-extrabold uppercase">
                  {hoveredWork.name}
                </div>
                <p className="mt-2 text-[12px] leading-[1.45] opacity-90">
                  {hoveredWork.headline}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mx-auto max-w-[1260px] px-6">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11.5px] tracking-[0.14em] text-[#ee4b00] uppercase">
                Curated &amp; Ranked · Sweep to Preview
              </p>
              <h2 className="font-modexa mt-2 text-[clamp(2.8rem,6vw,5rem)] leading-[0.9] font-extrabold uppercase">
                Selected Work
              </h2>
            </div>
            <p className="max-w-[38ch] text-[14px] text-[#555]">
              Ranked by craft and originality. Every entry opens live.
            </p>
          </div>

          <div className="border-t-2 border-[#0b0b0e]">
            {topNine.map((item, idx) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredWork(item)}
                onMouseLeave={() => setHoveredWork(null)}
                className="group grid grid-cols-1 gap-3 border-b border-[#0b0b0e]/15 py-6 transition-all hover:bg-[#0b0b0e] hover:px-5 hover:text-white md:grid-cols-[54px_260px_minmax(0,1fr)_auto] md:items-center"
              >
                <span className="font-mono text-[12px] text-[#777] group-hover:text-[#d9f71a]">
                  0{idx + 1}
                </span>
                <span className="font-modexa text-[30px] leading-none font-extrabold uppercase">
                  {item.name}
                </span>
                <span className="text-[14.5px] text-[#444] group-hover:text-white/80">
                  <strong className="font-semibold text-[#0b0b0e] group-hover:text-white">
                    {item.purpose}
                  </strong>{" "}
                  · {item.headline}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase group-hover:text-[#d9f71a]">
                  Open
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}
          </div>

          {/* Interactive Sector Explorer */}
          <div className="mt-20">
            <div className="mb-8 flex gap-3 overflow-x-auto pb-2 text-[12.5px] font-bold">
              {SECTORS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSector(s);
                    setExpanded(false);
                  }}
                  className={`relative shrink-0 rounded-full px-4 py-1.5 transition-colors ${
                    sector === s
                      ? "bg-[#0b0b0e] text-[#d9f71a]"
                      : "text-[#555] hover:text-[#0b0b0e]"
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
                  className="group flex items-baseline justify-between gap-4 border-b border-[#0b0b0e]/15 py-3.5 transition-colors hover:border-[#0b0b0e]"
                >
                  <div className="min-w-0">
                    <span className="font-bold text-[#0b0b0e] group-hover:text-[#ee4b00]">
                      {item.name}
                    </span>
                    <span className="text-[13.5px] text-[#555]"> · {item.purpose}</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#0b0b0e]" />
                </a>
              ))}
            </div>

            {sector === "All" && archive.length > 10 && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-8 rounded-full border border-[#0b0b0e] px-5 py-2 text-[12.5px] font-bold uppercase transition-colors hover:bg-[#0b0b0e] hover:text-[#d9f71a]"
              >
                {expanded ? "Show fewer" : `Reveal all ${archive.length} remaining`}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ACT IV: TRACK RECORD & HARDWARE */}
      <section id="background" className="scroll-mt-14 bg-[#0b0b0f] py-24 text-white">
        <div className="mx-auto max-w-[1260px] px-6">
          <p className="font-mono text-[11.5px] tracking-[0.16em] text-[#d9f71a] uppercase">
            Track Record
          </p>
          <h2 className="font-modexa mt-2 mb-14 text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[0.9] font-extrabold uppercase">
            Experience &amp; Hardware
          </h2>

          <div className="grid grid-cols-1 gap-x-14 gap-y-12 md:grid-cols-2">
            {BACKGROUND.map((b) => (
              <div
                key={b.title + b.org}
                className="border-t border-white/15 pt-5 transition-colors hover:border-[#d9f71a]"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[18px] font-bold text-white">{b.title}</h3>
                  <span className="font-mono text-[11px] text-[#d9f71a]">{b.period}</span>
                </div>
                <p className="mt-1 text-[13px] font-semibold text-white/60">{b.org}</p>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#a1a1aa]">{b.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACT V: INTERACTIVE CLOSING FINALE */}
      <footer
        id="contact"
        className="relative scroll-mt-14 overflow-hidden border-t border-white/10 bg-[#050507] py-28 text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d9f71a]/12 blur-[130px]"
        />
        <div className="relative z-10 mx-auto max-w-[1260px] px-6">
          <p className="font-mono text-[11.5px] tracking-[0.18em] text-[#d9f71a] uppercase">
            Ready when you are
          </p>
          <a
            href={`mailto:${OWNER.email}`}
            className="font-ceramic mt-4 block text-[clamp(2.2rem,6vw,5.2rem)] leading-[0.95] text-white transition-colors hover:text-[#d9f71a]"
          >
            {OWNER.email}
          </a>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <motion.button
              type="button"
              onClick={onCopyEmail}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#d9f71a] px-6 py-3 text-[13.5px] font-bold text-[#050507]"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy Email
            </motion.button>
            <a
              href={OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-white/80 hover:text-[#d9f71a]"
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
