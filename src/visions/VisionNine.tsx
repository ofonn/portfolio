import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Compass,
  Copy,
  FolderOpen,
  Globe,
  Lock,
  Monitor,
  Smartphone,
  User,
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

type AppWindow = "safari" | "finder" | "monitor" | "about";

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

const PINNED_TABS = [
  { id: "evergreen-ops", name: "Evergreen", url: "https://evergreen-ops.vercel.app" },
  { id: "origins", name: "origins", url: "https://origins-ng.pages.dev" },
  { id: "atmos", name: "Atmos", url: "https://atmos-ofonime.vercel.app" },
  { id: "eatright", name: "EatRight", url: "https://ofonn.github.io/concepts/eatright-office-lunch/" },
  { id: "patabah", name: "Patabah", url: "https://ofonn.github.io/concepts/patabah-booklist-pickup/" },
];

export function VisionNine({ onOpenNavigator, onCopyEmail }: VisionProps) {
  const [activeApp, setActiveApp] = useState<AppWindow>("safari");
  const [browserUrl, setBrowserUrl] = useState(PINNED_TABS[0].url);
  const [browserTitle, setBrowserTitle] = useState(PINNED_TABS[0].name);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [sector, setSector] = useState<string>("All");
  const [clock, setClock] = useState("--:--");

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
    const t = window.setInterval(update, 30000);
    return () => window.clearInterval(t);
  }, []);

  const allItems = useMemo(() => {
    const featured = FEATURED_WORK.map((f, i) => ({
      id: f.id,
      name: f.name,
      purpose: f.label,
      headline: f.concept,
      sector: "Live Platforms",
      url: f.url,
      rank: i,
    }));
    return [...featured, ...RANKED_WORKS];
  }, []);

  const finderItems = useMemo(() => {
    return sector === "All" ? allItems : allItems.filter((i) => i.sector === sector);
  }, [allItems, sector]);

  const openInSafari = (name: string, url: string) => {
    setBrowserTitle(name);
    setBrowserUrl(url);
    setActiveApp("safari");
  };

  const dockItems: { id: AppWindow; label: string; icon: typeof Globe }[] = [
    { id: "safari", label: "Live Browser", icon: Globe },
    { id: "finder", label: "Work Finder", icon: FolderOpen },
    { id: "monitor", label: "Capabilities", icon: Activity },
    { id: "about", label: "About Ofonime", icon: User },
  ];

  const appLabels: Record<AppWindow, string> = {
    safari: "Safari — Live Showcase",
    finder: "Finder — Ranked Work",
    monitor: "Activity Monitor — Disciplines",
    about: "About Ofonime Usuyak",
  };

  return (
    <div
      style={{
        background:
          "radial-gradient(920px 560px at 18% 12%, rgba(56, 114, 214, 0.28), transparent 62%), radial-gradient(780px 520px at 84% 20%, rgba(139, 92, 246, 0.22), transparent 60%), radial-gradient(640px 460px at 50% 92%, rgba(16, 185, 129, 0.16), transparent 65%), #050609",
      }}
      className="flex min-h-screen flex-col justify-between text-[#f5f5f7]"
    >
      {/* Authentic macOS Menu Bar */}
      <header className="sticky top-0 z-40 flex h-9 items-center justify-between border-b border-white/[0.08] bg-black/55 px-4 text-[12.5px] backdrop-blur-2xl">
        <div className="flex items-center gap-5">
          <span className="font-bold tracking-[-0.02em] text-white"> {OWNER.shortName}</span>
          <span className="hidden font-semibold text-white/90 sm:inline">{appLabels[activeApp]}</span>
          <div className="hidden items-center gap-4 text-white/60 md:flex">
            {dockItems.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setActiveApp(d.id)}
                className={`transition-colors hover:text-white ${
                  activeApp === d.id ? "text-white" : ""
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4 text-white/75">
          <span className="hidden items-center gap-1.5 text-[11.5px] text-[#4ade80] sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
            Available
          </span>
          <span className="tabular font-mono text-[11.5px]">{clock}</span>
          <button
            type="button"
            onClick={onOpenNavigator}
            className="inline-flex items-center gap-1 text-white/80 hover:text-white"
            aria-label="Open Spotlight"
          >
            <Compass className="h-3.5 w-3.5" />
            <span className="font-mono text-[11px]">⌘K</span>
          </button>
        </div>
      </header>

      {/* Main Spatial Workspace Stage */}
      <main className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-3 py-4 pb-24 sm:px-6 md:py-6">
        <AnimatePresence mode="wait">
          {/* WINDOW 1: LIVE SAFARI SHOWCASE */}
          {activeApp === "safari" && (
            <motion.section
              key="safari"
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -8 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="flex h-[calc(100vh-8.5rem)] min-h-[560px] flex-col overflow-hidden rounded-[22px] border border-white/[0.14] bg-[#0e1016]/90 shadow-[0_36px_110px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
            >
              {/* Safari Toolbar + Real Tabs */}
              <div className="border-b border-white/[0.08] bg-[#161922]/90 px-4 pt-3 pb-2.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                    <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                    <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
                  </div>

                  <div className="flex max-w-md flex-1 items-center justify-center gap-2 rounded-lg bg-black/45 px-3 py-1.5 font-mono text-[11.5px] text-white/75">
                    <Lock className="h-3 w-3 text-[#4ade80]" />
                    <span className="truncate">
                      {browserUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-[11.5px]">
                    <div className="hidden rounded-lg bg-white/[0.07] p-0.5 sm:flex">
                      <button
                        type="button"
                        onClick={() => setViewport("desktop")}
                        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium ${
                          viewport === "desktop" ? "bg-white/20 text-white" : "text-white/60"
                        }`}
                      >
                        <Monitor className="h-3.5 w-3.5" />
                        Desktop
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewport("mobile")}
                        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-medium ${
                          viewport === "mobile" ? "bg-white/20 text-white" : "text-white/60"
                        }`}
                      >
                        <Smartphone className="h-3.5 w-3.5" />
                        iPhone
                      </button>
                    </div>

                    <a
                      href={browserUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-white/12 px-3 py-1.5 font-semibold text-white hover:bg-white/20"
                    >
                      Open
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Live Tab Strip */}
                <div className="mt-2.5 flex items-center gap-1.5 overflow-x-auto">
                  {PINNED_TABS.map((tab) => {
                    const active = browserUrl === tab.url;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setBrowserTitle(tab.name);
                          setBrowserUrl(tab.url);
                        }}
                        className={`shrink-0 rounded-lg px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                          active
                            ? "bg-white/16 text-white"
                            : "text-white/55 hover:bg-white/[0.07] hover:text-white"
                        }`}
                      >
                        {tab.name}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => setActiveApp("finder")}
                    className="ml-auto shrink-0 rounded-lg px-3 py-1.5 text-[12px] font-medium text-[#60a5fa] hover:bg-white/[0.07]"
                  >
                    + Browse all {allItems.length} in Finder
                  </button>
                </div>
              </div>

              {/* Live Embedded Site Viewport */}
              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#07080c]">
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 280, damping: 30 }}
                  className={
                    viewport === "mobile"
                      ? "relative h-[94%] w-[min(390px,92%)] overflow-hidden rounded-[40px] border-[8px] border-[#1f232e] bg-white shadow-2xl"
                      : "h-full w-full bg-white"
                  }
                >
                  {viewport === "mobile" && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2 left-1/2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black"
                    />
                  )}
                  <iframe
                    key={browserUrl}
                    src={browserUrl}
                    title={browserTitle}
                    className="h-full w-full border-0 bg-white"
                  />
                </motion.div>
              </div>
            </motion.section>
          )}

          {/* WINDOW 2: MACOS FINDER — ALL 33 RANKED WORKS */}
          {activeApp === "finder" && (
            <motion.section
              key="finder"
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -8 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="flex h-[calc(100vh-8.5rem)] min-h-[560px] flex-col overflow-hidden rounded-[22px] border border-white/[0.14] bg-[#11131a]/88 shadow-[0_36px_110px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#181b24]/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                  <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
                  <span className="ml-3 text-[13px] font-semibold text-white">
                    Ranked Work ({finderItems.length})
                  </span>
                </div>
                <span className="font-mono text-[11px] text-white/50">
                  Click any row to launch live in Safari
                </span>
              </div>

              <div className="grid flex-1 grid-cols-1 overflow-hidden md:grid-cols-[220px_1fr]">
                {/* Finder Sidebar */}
                <aside className="flex gap-1 overflow-x-auto border-b border-white/[0.08] bg-black/25 p-3 md:flex-col md:overflow-y-auto md:border-r md:border-b-0">
                  {SECTORS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSector(s)}
                      className={`shrink-0 rounded-lg px-3 py-2 text-left text-[13px] font-medium transition-colors ${
                        sector === s
                          ? "bg-[#0a84ff] text-white"
                          : "text-white/65 hover:bg-white/[0.07] hover:text-white"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </aside>

                {/* Finder List */}
                <div className="overflow-y-auto divide-y divide-white/[0.06] px-4 py-2">
                  {finderItems.map((item, idx) => (
                    <div
                      key={item.id}
                      onClick={() => openInSafari(item.name, item.url)}
                      className="group flex cursor-pointer items-center justify-between gap-4 rounded-xl px-3 py-3.5 transition-colors hover:bg-white/[0.07]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[11px] text-white/40">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="font-semibold text-white group-hover:text-[#60a5fa]">
                            {item.name}
                          </span>
                          <span className="text-[11.5px] text-white/45">{item.sector}</span>
                        </div>
                        <p className="mt-0.5 truncate pl-7 text-[13px] text-white/65">
                          {item.purpose} · {item.headline}
                        </p>
                      </div>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/[0.08] px-2.5 py-1 text-[11.5px] font-medium text-white hover:bg-white/20"
                      >
                        Tab
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {/* WINDOW 3: ACTIVITY MONITOR — CV DISCIPLINES */}
          {activeApp === "monitor" && (
            <motion.section
              key="monitor"
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -8 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="flex h-[calc(100vh-8.5rem)] min-h-[560px] flex-col overflow-hidden rounded-[22px] border border-white/[0.14] bg-[#101218]/90 shadow-[0_36px_110px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#181b24]/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                  <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
                  <span className="ml-3 text-[13px] font-semibold text-white">
                    Activity Monitor — Engineering Disciplines
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#4ade80]">6 ACTIVE PROCESSES</span>
              </div>

              <div className="grid flex-1 grid-cols-1 gap-x-10 gap-y-8 overflow-y-auto p-6 md:grid-cols-2 md:p-8">
                {DISCIPLINES.map((d, idx) => (
                  <div key={d.title} className="border-t border-white/15 pt-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[18px] font-bold text-white">{d.title}</h3>
                      <span className="font-mono text-[11px] text-[#4ade80]">ACTIVE · 0{idx + 1}</span>
                    </div>
                    <p className="mt-2 text-[14px] leading-[1.65] text-white/70">{d.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {d.areas.map((a) => (
                        <span
                          key={a}
                          className="rounded-full bg-white/[0.08] px-3 py-1 font-mono text-[11px] text-white/85"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* WINDOW 4: ABOUT OFONIME — CREDENTIALS, EXPERIENCE & CONTACT */}
          {activeApp === "about" && (
            <motion.section
              key="about"
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -8 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="flex h-[calc(100vh-8.5rem)] min-h-[560px] flex-col overflow-hidden rounded-[22px] border border-white/[0.14] bg-[#101218]/90 shadow-[0_36px_110px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#181b24]/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                  <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
                  <span className="ml-3 text-[13px] font-semibold text-white">
                    About {OWNER.name}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-white/50">{OWNER.location}</span>
              </div>

              <div className="flex-1 overflow-y-auto p-6 md:p-10">
                <div className="grid grid-cols-2 gap-6 border-b border-white/12 pb-8 md:grid-cols-4">
                  {CREDENTIALS.map((c) => (
                    <div key={c.title}>
                      <div className="font-kenter text-[32px] font-extrabold text-white">
                        {c.metric}
                      </div>
                      <div className="mt-1 text-[13px] font-semibold text-[#60a5fa]">{c.title}</div>
                      <div className="text-[12px] text-white/55">{c.detail}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
                  {BACKGROUND.map((b) => (
                    <div key={b.title + b.org} className="border-t border-white/12 pt-4">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-[16px] font-bold text-white">{b.title}</h3>
                        <span className="font-mono text-[11px] text-white/50">{b.period}</span>
                      </div>
                      <p className="mt-0.5 text-[13px] font-medium text-[#60a5fa]">{b.org}</p>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-white/70">{b.note}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                  <a
                    href={`mailto:${OWNER.email}`}
                    className="text-[20px] font-bold text-white hover:text-[#60a5fa]"
                  >
                    {OWNER.email}
                  </a>
                  <div className="flex items-center gap-4 text-[13px] font-semibold">
                    <button
                      type="button"
                      onClick={onCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-black"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy Email
                    </button>
                    <a
                      href={OWNER.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-white/80 hover:text-white"
                    >
                      GitHub
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Authentic Floating macOS Dock */}
      <nav
        aria-label="Workspace Dock"
        className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-2xl border border-white/15 bg-[#12141c]/80 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
      >
        {dockItems.map((item) => {
          const Icon = item.icon;
          const active = activeApp === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveApp(item.id)}
              whileHover={{ y: -6, scale: 1.12 }}
              whileTap={{ scale: 0.95 }}
              title={item.label}
              className={`relative flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                active
                  ? "bg-white text-[#07080c]"
                  : "bg-white/[0.08] text-white hover:bg-white/[0.16]"
              }`}
            >
              <Icon className="h-5 w-5" />
              {active && (
                <span className="absolute -bottom-1.5 h-1 w-1 rounded-full bg-white" />
              )}
            </motion.button>
          );
        })}
      </nav>
    </div>
  );
}
