"use client";

import { useLayoutEffect, useRef, useState } from "react";
import CertificateDocument from "@/components/CertificateDocument";
import type { Graduate } from "@/lib/graduates-shared";

/** پهنایی که سند با اون چیده می‌شه؛ بعد کوچیک می‌شه تا جای کارت بشه */
const BASE = 1000;

/**
 * خودِ سند گواهی، کوچیک‌شده. سند اندازهٔ فونت‌هاش حداقل پیکسلی داره، پس
 * اگه مستقیم در ظرف کوچیک بشینه چیدمانش می‌ریزه؛ این‌جا در پهنای ۱۰۰۰
 * ساخته می‌شه و با scale کوچیک می‌شه. QR نداره: در این اندازه اسکن نمی‌شه
 * و سند اصلی یک کلیک اون‌طرف‌تره.
 */
export default function CertificateThumb({ g }: { g: Graduate }) {
  const box = useRef<HTMLDivElement>(null);
  // حدس اولیه برای کارت‌های معمولی، تا قبل از اندازه‌گیری هم درست دیده بشه
  const [scale, setScale] = useState(0.3);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / BASE);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className="relative w-full overflow-hidden" style={{ aspectRatio: "1.414 / 1" }} aria-hidden>
      <div
        className="absolute top-0 left-0 origin-top-left pointer-events-none select-none"
        style={{ width: BASE, transform: `scale(${scale})`, containerType: "inline-size" }}
        inert
      >
        <CertificateDocument
          thumb
          cert={{
            code: g.code,
            studentName: g.name,
            track: g.track,
            year: g.year,
            startDate: g.startDate,
            endDate: g.endDate,
            distinction: g.distinction,
            createdAt: new Date(g.issued),
          }}
        />
      </div>
    </div>
  );
}
