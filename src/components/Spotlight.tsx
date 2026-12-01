import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Compass, Copy, Layers, Mail, Sparkles, X } from "lucide-react";
import { FEATURED_WORK, OWNER } from "../data/portfolio";

interface NavigatorProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
}

const SECTIONS = [
  { label: "Featured", desc: "Evergreen, origins, and Atmos", href: "#featured" },
  { label: "Capabilities", desc: "CI/CD, DevOps, Web Scraping, Data Analysis, Hardware", href: "#capabilities" },
  { label: "Selected Work", desc: "Curated & ranked live platforms and bespoke concepts", href: "#selected" },
  { label: "Background", desc: "GDG Eket 1st place, iLINK, Manful Technologies, B.Eng", href: "#background" },
] as const;

export function Spotlight({ open, onClose, onCopyEmail }: NavigatorProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const jumpTo = (href: string) => {
    onClose();
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#070709]/70 px-4 pt-[10vh] backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-[580px] overflow-hidden bg-[#f6f4ef] text-[#111113] shadow-[0_32px_90px_rgba(0,0,0,0.45)]"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#111113]/15 px-5 py-4">
              <div className="font-display flex items-center gap-2 text-[13px] font-bold tracking-wider uppercase">
                <Compass className="h-4 w-4 text-[#ee4b00]" />
                <span>Quick Jump</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="inline-flex items-center gap-1.5 text-[12px] text-[#55555d] hover:text-[#111113]"
              >
                <span className="font-mono text-[10.5px]">ESC</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="divide-y divide-[#111113]/10">
              <div className="p-4">
                <p className="mb-2 flex items-center gap-1.5 px-2 text-[11px] font-semibold tracking-widest text-[#55555d] uppercase">
                  <Sparkles className="h-3 w-3 text-[#ee4b00]" />
                  Start here
                </p>
                {FEATURED_WORK.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="flex items-center justify-between gap-4 px-2 py-2.5 transition-colors hover:bg-[#111113]/[0.05]"
                  >
                    <div className="min-w-0">
                      <div className="font-display text-[15px] font-semibold text-[#111113]">{item.name}</div>
                      <div className="truncate text-[12.5px] text-[#55555d]">{item.concept}</div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-[#ee4b00]">
                      Open
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </a>
                ))}
              </div>

              <div className="p-4">
                <p className="mb-2 flex items-center gap-1.5 px-2 text-[11px] font-semibold tracking-widest text-[#55555d] uppercase">
                  <Layers className="h-3 w-3" />
                  Jump to section
                </p>
                {SECTIONS.map((s) => (
                  <button
                    key={s.href}
                    type="button"
                    onClick={() => jumpTo(s.href)}
                    className="flex w-full items-center justify-between gap-4 px-2 py-2 text-left transition-colors hover:bg-[#111113]/[0.05]"
                  >
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-[#111113]">{s.label}</div>
                      <div className="truncate text-[12px] text-[#55555d]">{s.desc}</div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#eae6dd] px-5 py-3.5 text-[12.5px]">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onCopyEmail();
                  }}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#111113] hover:text-[#ee4b00]"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy {OWNER.email}
                </button>
                <div className="flex items-center gap-4 text-[#55555d]">
                  <a
                    href={`mailto:${OWNER.email}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1 hover:text-[#111113]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </a>
                  <a
                    href={OWNER.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="inline-flex items-center gap-1 hover:text-[#111113]"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
