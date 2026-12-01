import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { OWNER } from "./data/portfolio";
import { Spotlight } from "./components/Spotlight";
import { VisionOne } from "./visions/VisionOne";
import { VisionTwo } from "./visions/VisionTwo";
import { VisionThree } from "./visions/VisionThree";
import { VisionFour } from "./visions/VisionFour";
import { VisionFive } from "./visions/VisionFive";

type VisionKey = "1" | "2" | "3" | "4" | "5";

const VISIONS: { key: VisionKey; label: string; name: string }[] = [
  { key: "1", label: "01", name: "Kenter" },
  { key: "2", label: "02", name: "Modexa" },
  { key: "3", label: "03", name: "Ceramic" },
  { key: "4", label: "04", name: "Facture" },
  { key: "5", label: "05", name: "V5" },
];

function readInitialVision(): VisionKey {
  if (typeof window === "undefined") return "5";
  const param = new URLSearchParams(window.location.search).get("v");
  if (param === "1" || param === "2" || param === "3" || param === "4" || param === "5") {
    return param;
  }
  return "5";
}

export default function App() {
  const [vision, setVision] = useState<VisionKey>(readInitialVision);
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

  const selectVision = (next: VisionKey) => {
    setVision(next);
    const url = new URL(window.location.href);
    url.searchParams.set("v", next);
    window.history.replaceState({}, "", url.toString());
    window.scrollTo({ top: 0, behavior: "smooth" });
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

  return (
    <>
      {vision === "1" && (
        <VisionOne
          onOpenNavigator={() => setNavigatorOpen(true)}
          onCopyEmail={copyEmail}
        />
      )}
      {vision === "2" && (
        <VisionTwo
          onOpenNavigator={() => setNavigatorOpen(true)}
          onCopyEmail={copyEmail}
        />
      )}
      {vision === "3" && (
        <VisionThree
          onOpenNavigator={() => setNavigatorOpen(true)}
          onCopyEmail={copyEmail}
        />
      )}
      {vision === "4" && (
        <VisionFour
          onOpenNavigator={() => setNavigatorOpen(true)}
          onCopyEmail={copyEmail}
        />
      )}
      {vision === "5" && (
        <VisionFive
          onOpenNavigator={() => setNavigatorOpen(true)}
          onCopyEmail={copyEmail}
        />
      )}

      {/* Minimal unobtrusive 5-Vision Switcher (bottom-right) */}
      <nav
        aria-label="Switch portfolio vision"
        className="fixed right-4 bottom-4 z-40 flex items-center gap-1 rounded-full border border-white/15 bg-[#0b0b0e]/90 p-1 text-[12px] text-[#a1a1aa] shadow-[0_14px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl"
      >
        {VISIONS.map((v) => {
          const active = vision === v.key;
          return (
            <button
              key={v.key}
              type="button"
              onClick={() => selectVision(v.key)}
              className={`rounded-full px-3 py-1.5 font-medium transition-colors ${
                active ? "bg-white text-[#0b0b0e]" : "hover:text-white"
              }`}
            >
              <span className="font-mono text-[10.5px] opacity-65">{v.label}</span>{" "}
              {v.name}
            </button>
          );
        })}
      </nav>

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
            <Check className="h-3.5 w-3.5 text-[#30d158]" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
