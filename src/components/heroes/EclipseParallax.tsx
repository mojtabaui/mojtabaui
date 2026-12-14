"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * با اسکرول، داشبورد کمی تندتر از صفحه بالا می‌آد و هالهٔ سیاره کم‌نور می‌شه.
 * با Reduce Motion هیچ جابه‌جایی‌ای نیست؛ همه‌چیز سر جای خودش و کامل دیده می‌شه.
 */
export default function EclipseParallax({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
      el.style.setProperty("--rise", `${(-p * 90).toFixed(1)}px`);
      el.style.setProperty("--tilt", `${(8 - p * 8).toFixed(2)}deg`);
      el.style.setProperty("--glow", (1 - p * 0.55).toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
