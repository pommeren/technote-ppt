import { ReactNode, useEffect, useRef, useState, useCallback } from "react";

interface SlideLayoutProps {
  children: ReactNode;
  bg?: "noir" | "blanc";
}

export default function SlideLayout({ children, bg = "noir" }: SlideLayoutProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  const updateScale = useCallback(() => {
    if (!containerRef.current) return;
    const parent = containerRef.current.parentElement;
    if (!parent) return;
    const scaleX = parent.clientWidth / 1920;
    const scaleY = parent.clientHeight / 1080;
    setScale(Math.min(scaleX, scaleY));
  }, []);

  useEffect(() => {
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, [updateScale]);

  return (
    <div className="relative w-full h-full overflow-hidden" ref={containerRef}>
      <div
        className="absolute slide-content"
        style={{
          width: 1920,
          height: 1080,
          left: "50%",
          top: "50%",
          marginLeft: -960,
          marginTop: -540,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          background: bg === "noir" ? "hsl(0,0%,4%)" : "hsl(0,0%,100%)",
          color: bg === "noir" ? "white" : "hsl(0,0%,10%)",
        }}
      >
        {children}
      </div>
    </div>
  );
}
