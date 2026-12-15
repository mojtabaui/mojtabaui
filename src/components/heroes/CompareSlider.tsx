"use client";

import { useState, type ReactNode } from "react";
import { ChevronsLeftRight } from "lucide-react";

/*
 * کشوی «قبل / بعد». یک input از نوع range که نامرئی روی کل کادر نشسته،
 * پس با موس، لمس و صفحه‌کلید کار می‌کنه. لایهٔ «بعد» با clip-path بریده می‌شه؛
 * هیچ انیمیشنی در کار نیست، فقط دستِ کاربر.
 */
export default function CompareSlider({
  before,
  after,
  beforeLabel,
  afterLabel,
  ariaLabel,
  afterOnLeft,
}: {
  before: ReactNode;
  after: ReactNode;
  beforeLabel: string;
  afterLabel: string;
  ariaLabel: string;
  /** در فارسی «بعد» سمت چپه (جهتِ خوندن)، در انگلیسی سمت راست */
  afterOnLeft: boolean;
}) {
  const [p, setP] = useState(50);
  const clip = afterOnLeft ? `inset(0 ${100 - p}% 0 0)` : `inset(0 0 0 ${p}%)`;
  const chip = "absolute top-3 z-10 rounded-full px-2.5 py-1 font-body text-[11.5px] font-semibold";

  return (
    <div dir="ltr" className="relative h-[470px] select-none overflow-hidden rounded-[22px] border border-[#1a1714]/15 sm:h-[500px]">
      <div aria-hidden className="absolute inset-0">
        {before}
      </div>
      <div aria-hidden className="absolute inset-0" style={{ clipPath: clip }}>
        {after}
      </div>

      <span className={`${chip} bg-[#1a1714]/[0.07] text-[#4a4540] ${afterOnLeft ? "right-3" : "left-3"}`}>{beforeLabel}</span>
      <span className={`${chip} bg-[#1a1714] text-white ${afterOnLeft ? "left-3" : "right-3"}`}>{afterLabel}</span>

      <input
        type="range"
        min={6}
        max={94}
        value={p}
        onChange={(e) => setP(Number(e.target.value))}
        aria-label={ariaLabel}
        className="peer absolute inset-0 z-30 m-0 h-full w-full cursor-ew-resize appearance-none opacity-0"
        style={{ touchAction: "pan-y" }}
      />

      {/* خط و دستگیره */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 z-20 w-0 peer-focus-visible:[&>span]:ring-4 peer-focus-visible:[&>span]:ring-[#7c5cfc]/40"
        style={{ left: `${p}%` }}
      >
        <div className="absolute inset-y-0 -left-px w-0.5 bg-[#1a1714]" />
        <span className="absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#1a1714] text-white shadow-[0_8px_20px_-6px_rgba(26,23,20,0.6)]">
          <ChevronsLeftRight size={18} />
        </span>
      </div>
    </div>
  );
}
