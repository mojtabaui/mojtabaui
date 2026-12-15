"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import s from "./heroes.module.css";

/*
 * صحنهٔ هیروی Stage: یک کار بزرگ زیر نور، با بازتاب روی کف و ردیف کوچکِ
 * انتخاب. عوض‌شدن فقط با opacity انجام می‌شه و همیشه یک کار کامل دیده می‌شه.
 * چرخش خودکار با «کاهش حرکت» یا بعد از اولین انتخابِ کاربر خاموش می‌شه.
 */
export default function StageSpotlight({
  items,
  caption,
  pickLabel,
  fa,
}: {
  items: string[];
  caption: string;
  pickLabel: string;
  fa: boolean;
}) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % items.length), 5200);
    return () => window.clearInterval(id);
  }, [auto, items.length]);

  const num = (n: number) => {
    const two = String(n).padStart(2, "0");
    return fa ? two.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]) : two;
  };

  const stack = (priorityFirst: boolean) =>
    items.map((src, i) => (
      <Image
        key={src}
        src={src}
        alt=""
        fill
        priority={priorityFirst && i === 0}
        sizes="(min-width:1024px) 900px, 100vw"
        className={`object-cover transition-opacity duration-700 motion-reduce:transition-none ${
          i === active ? "opacity-100" : "opacity-0"
        }`}
      />
    ));

  return (
    <div className="relative mx-auto w-full max-w-[900px]">
      {/* مخروط نور */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -top-28 left-1/2 h-[calc(100%+2rem)] w-[170%] max-w-[100vw] -translate-x-1/2 blur-3xl ${s.beam}`}
      >
        <div
          className="h-full w-full"
          style={{
            clipPath: "polygon(46% 0, 54% 0, 92% 100%, 8% 100%)",
            background: "linear-gradient(to bottom, rgba(255,232,206,0.34), rgba(255,232,206,0.10) 55%, rgba(255,232,206,0.02))",
          }}
        />
      </div>

      <figure className="relative">
        <div
          className="relative overflow-hidden rounded-[14px] bg-[#151311] shadow-[0_0_0_1px_rgba(255,255,255,0.10),0_50px_100px_-30px_rgba(0,0,0,0.9)] sm:rounded-[18px]"
          style={{ aspectRatio: "16 / 9" }}
        >
          {stack(true)}
        </div>

        {/* بازتاب روی کف */}
        <div aria-hidden className="relative mt-1.5 h-10 overflow-hidden sm:h-28">
          <div
            className={`absolute inset-x-0 top-0 overflow-hidden rounded-[14px] opacity-30 sm:rounded-[18px] ${s.reflect}`}
            style={{ aspectRatio: "16 / 9", transform: "scaleY(-1)" }}
          >
            {stack(false)}
          </div>
        </div>

        <figcaption className="relative -mt-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 sm:-mt-16">
          <div className="font-body">
            <div className="flex items-baseline gap-2 text-white">
              <span className="text-[26px] font-black leading-none tabular-nums sm:text-[32px]">{num(active + 1)}</span>
              <span className="text-[13px] text-white/45 tabular-nums">/ {num(items.length)}</span>
            </div>
            <div className="mt-2 text-[12.5px] text-white/60">{caption}</div>
          </div>

          <div className="flex gap-2" role="group" aria-label={pickLabel}>
            {items.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`${pickLabel} ${num(i + 1)}`}
                aria-pressed={i === active}
                onClick={() => {
                  setActive(i);
                  setAuto(false);
                }}
                className={`relative h-10 w-[58px] cursor-pointer overflow-hidden rounded-md transition-opacity duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none sm:h-[52px] sm:w-[88px] sm:rounded-lg ${
                  i === active ? "opacity-100 ring-2 ring-white" : "opacity-55 ring-1 ring-white/20 hover:opacity-90"
                }`}
              >
                <Image src={src} alt="" fill sizes="88px" className="object-cover" />
              </button>
            ))}
          </div>
        </figcaption>
      </figure>
    </div>
  );
}
