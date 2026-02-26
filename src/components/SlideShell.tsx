import { ReactNode, useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize } from "lucide-react";

interface SlideShellProps {
  slides: ReactNode[];
}

export default function SlideShell({ slides }: SlideShellProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = slides.length;

  const go = useCallback(
    (delta: number) => {
      setDirection(delta);
      setCurrent((c) => Math.max(0, Math.min(total - 1, c + delta)));
    },
    [total],
  );

  const goFullscreen = () => {
    document.documentElement.requestFullscreen?.();
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "ArrowDown") {
        e.preventDefault();
        go(1);
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        go(-1);
      }
      if (e.key === "Home") setCurrent(0);
      if (e.key === "End") setCurrent(total - 1);
      if (e.key === "f" || e.key === "F5") {
        e.preventDefault();
        goFullscreen();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [go, total]);

  return (
    <div className="fixed inset-0 bg-[hsl(0,0%,2%)] flex flex-col select-none">
      {/* Slide area */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 60 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute inset-0"
          >
            {slides[current]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom bar */}
      <div className="h-14 bg-[hsl(0,0%,4%)] border-t border-[hsl(0,0%,12%)] flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => go(-1)}
            disabled={current === 0}
            className="text-white/50 hover:text-white disabled:opacity-20 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="text-white/70 text-sm font-medium tabular-nums min-w-[60px] text-center">
            {current + 1} / {total}
          </span>
          <button
            onClick={() => go(1)}
            disabled={current === total - 1}
            className="text-white/50 hover:text-white disabled:opacity-20 transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Progress bar */}
        <div className="flex-1 mx-8 h-1 bg-[hsl(0,0%,12%)] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[hsl(51,100%,50%)] rounded-full"
            animate={{ width: `${((current + 1) / total) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[hsl(51,100%,50%)] text-xs font-bold tracking-wider">PAF STUDIO</span>
          <button onClick={goFullscreen} className="text-white/50 hover:text-white transition-colors">
            <Maximize size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
