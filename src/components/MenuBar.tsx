import { useEffect, useState } from "react";
import { Compass } from "lucide-react";
import { OWNER } from "../data/portfolio";

interface MenuBarProps {
  onOpenNavigator: () => void;
}

export function MenuBar({ onOpenNavigator }: MenuBarProps) {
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
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-14 border-b border-white/[0.08] bg-[#070709]/85 text-[#f5f5f7] backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-[1220px] items-center justify-between px-6 text-[13px]">
        <a
          href="#top"
          className="font-display flex items-center gap-2.5 text-[15px] font-bold tracking-[-0.03em] text-white"
        >
          <span>{OWNER.shortName.toLowerCase()}.</span>
        </a>

        <nav className="hidden items-center gap-8 text-[#a1a1aa] md:flex" aria-label="Primary">
          <a href="#featured" className="transition-colors hover:text-white">
            Featured
          </a>
          <a href="#capabilities" className="transition-colors hover:text-white">
            Capabilities
          </a>
          <a href="#selected" className="transition-colors hover:text-white">
            Selected
          </a>
          <a href="#background" className="transition-colors hover:text-white">
            Background
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-5">
          <span className="tabular hidden font-mono text-[11px] text-[#71717a] sm:inline">
            {clock}
          </span>
          <button
            type="button"
            onClick={onOpenNavigator}
            className="inline-flex items-center gap-1.5 text-[#d4d4d8] transition-colors hover:text-white"
            aria-label="Open Quick Jump"
          >
            <Compass className="h-3.5 w-3.5 text-[#ee4b00]" />
            <span className="font-mono text-[11px]">⌘K</span>
          </button>
        </div>
      </div>
    </header>
  );
}
