"use client";

import { useMemo, useState } from "react";
import CopyButton from "@/components/tools/CopyButton";
import { contrast, textOn } from "@/lib/tools/color";
import { parseColor, toHex, type Rgba } from "@/lib/tools/pack/color-convert";
import { shownRatio } from "@/lib/tools/pack/contrast";
import { EXPORTS, buildPalette, exportPalette, type ExportId } from "@/lib/tools/pack/tailwind-palette";
import { chip, faDigits, field } from "@/lib/tools/pack/fa";

const EXAMPLES = [
  { hex: "#7C5CFC", name: "violet" },
  { hex: "#0EA5A4", name: "teal" },
  { hex: "#E4572E", name: "brand" },
  { hex: "#2F6FED", name: "primary" },
  { hex: "#F2B134", name: "amber" },
];

export default function TailwindPalette() {
  const [text, setText] = useState("#7C5CFC");
  const [color, setColor] = useState<Rgba>({ r: 124, g: 92, b: 252, a: 1 });
  const [name, setName] = useState("brand");
  const [keepExact, setKeepExact] = useState(true);
  const [exp, setExp] = useState<ExportId>("tw4");
  const [oklch, setOklch] = useState(true);
  const invalid = parseColor(text) === null;

  const shades = useMemo(() => buildPalette(color, keepExact), [color, keepExact]);
  const code = exportPalette(name, shades, exp, oklch);
  const hex = (step: number) => shades.find((s) => s.step === step)!.hex;

  const setFrom = (v: string) => {
    setText(v);
    const c = parseColor(v);
    if (c) setColor(c);
  };

  return (
    <div className="font-body grid gap-6">
      <div className="rounded-3xl bg-white border border-[#e8e2d9] p-5 sm:p-6 grid md:grid-cols-[auto_1fr_1fr] gap-4 items-end">
        <label className="block">
          <span className="font-bold text-sm text-[#1a1714] block mb-2">انتخاب رنگ</span>
          <input
            type="color"
            value={toHex(color).toLowerCase()}
            onChange={(e) => setFrom(e.target.value.toUpperCase())}
            className="h-11 w-16 rounded-xl border border-[#e8e2d9] bg-white p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
          />
        </label>
        <label className="block">
          <span className="font-bold text-sm text-[#1a1714] block mb-2">کد رنگ پایه</span>
          <input
            value={text}
            onChange={(e) => setFrom(e.target.value)}
            dir="ltr"
            aria-invalid={invalid}
            aria-describedby="tp-hint"
            className={`${field} font-display ${invalid ? "!border-[#dc2626]" : ""}`}
          />
          <span id="tp-hint" className={`text-xs mt-1.5 block ${invalid ? "text-[#dc2626]" : "text-[#a09990]"}`}>
            {invalid ? "این کد رنگ خونده نشد." : "HEX، RGB، HSL یا OKLCH"}
          </span>
        </label>
        <label className="block">
          <span className="font-bold text-sm text-[#1a1714] block mb-2">اسم رنگ در کد</span>
          <input value={name} onChange={(e) => setName(e.target.value)} dir="ltr" className={`${field} font-display`} />
          <span className="text-xs text-[#a09990] mt-1.5 block">مثلاً brand یا primary؛ فقط حروف انگلیسی</span>
        </label>
        <div className="md:col-span-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-[#a09990] me-1">نمونه:</span>
          {EXAMPLES.map((e) => (
            <button
              key={e.hex}
              type="button"
              onClick={() => {
                setFrom(e.hex);
                setName(e.name);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#e8e2d9] bg-white px-3 min-h-11 text-sm hover:border-[#1a1714] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
            >
              <span className="w-4 h-4 rounded-full border border-black/10" style={{ background: e.hex }} aria-hidden />
              <span dir="ltr" className="font-display">
                {e.hex}
              </span>
            </button>
          ))}
          <label className="inline-flex items-center gap-2 ms-auto min-h-11 cursor-pointer text-sm text-[#1a1714]">
            <input type="checkbox" checked={keepExact} onChange={(e) => setKeepExact(e.target.checked)} className="w-5 h-5 accent-[#7c5cfc]" />
            رنگ خودم دقیقاً در طیف بمونه
          </label>
        </div>
      </div>

      <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-11 gap-2" aria-label="طیف رنگ">
        {shades.map((s) => {
          const onWhite = contrast(s.hex, "#FFFFFF");
          return (
            <li key={s.step} className="rounded-2xl bg-white border border-[#e8e2d9] p-1.5">
              <div
                className="h-20 lg:h-28 rounded-xl flex items-start justify-between p-2 text-xs font-display"
                style={{ background: s.hex, color: textOn(s.hex) }}
              >
                <span className="font-bold">{faDigits(s.step)}</span>
                {s.isBase && keepExact && <span className="rounded-full bg-white/80 text-[#1a1714] px-1.5">پایه</span>}
              </div>
              <div className="px-1 pt-2 pb-1 flex flex-wrap items-center justify-between gap-1">
                <span className="font-display text-xs text-[#1a1714]" dir="ltr">
                  {s.hex}
                </span>
                <CopyButton text={s.hex} label="کپی" className="!px-2 !py-1 !text-xs" />
              </div>
              <p className="px-1 text-[11px] text-[#a09990]" title="کنتراست روی سفید">
                روی سفید: <span dir="ltr">{shownRatio(onWhite)}</span>
                {onWhite >= 4.5 ? " ✓" : ""}
              </p>
            </li>
          );
        })}
      </ul>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-6 items-start">
        <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6">
          <p className="font-bold text-[#1a1714] mb-4">پیش‌نمایش در رابط کاربری</p>
          <div className="rounded-2xl p-5 mb-4" style={{ background: hex(50), border: `1px solid ${hex(200)}` }}>
            <p className="font-bold mb-1" style={{ color: hex(900) }}>
              اشتراک شما فعال شد
            </p>
            <p className="text-sm leading-loose mb-4" style={{ color: hex(700) }}>
              از امروز به همهٔ دوره‌ها و فایل‌های تمرین دسترسی داری.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-xl px-4 py-2.5 text-sm font-bold" style={{ background: hex(600), color: textOn(hex(600)) }}>
                شروع یادگیری
              </span>
              <span className="rounded-xl px-4 py-2.5 text-sm font-bold" style={{ background: hex(100), color: hex(800) }}>
                بعداً
              </span>
              <span className="rounded-full px-3 py-1 text-xs font-bold self-center" style={{ background: hex(200), color: hex(900) }}>
                جدید
              </span>
            </div>
          </div>
          <div className="rounded-2xl p-5" style={{ background: hex(950) }}>
            <p className="font-bold mb-1" style={{ color: hex(50) }}>
              حالت تاریک
            </p>
            <p className="text-sm leading-loose mb-4" style={{ color: hex(300) }}>
              در تم تاریک پله‌های روشن برای متن و پله‌های ۴۰۰ تا ۵۰۰ برای دکمه مناسب‌ترن.
            </p>
            <span className="inline-block rounded-xl px-4 py-2.5 text-sm font-bold" style={{ background: hex(400), color: textOn(hex(400)) }}>
              ادامه
            </span>
          </div>
          <p className="text-xs text-[#a09990] mt-4 leading-loose">
            قاعدهٔ سرانگشتی: متن معمولی روی سفید از پلهٔ ۶۰۰ به بعد، پس‌زمینهٔ کارت و هشدار ۵۰ و ۱۰۰، و حاشیه ۲۰۰.
          </p>
        </div>

        <div className="rounded-3xl bg-[#1a1714] p-5 sm:p-6">
          <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="قالب خروجی">
            {EXPORTS.map((e) => (
              <button key={e.id} type="button" onClick={() => setExp(e.id)} className={chip(exp === e.id)} aria-pressed={exp === e.id}>
                {e.label}
              </button>
            ))}
          </div>
          {(exp === "tw4" || exp === "css") && (
            <label className="inline-flex items-center gap-2 text-sm text-white/80 mb-3 min-h-11 cursor-pointer">
              <input type="checkbox" checked={oklch} onChange={(e) => setOklch(e.target.checked)} className="w-5 h-5 accent-[#a48cff]" />
              مقدارها به OKLCH (مثل خود Tailwind v4)
            </label>
          )}
          <pre className="font-mono text-[13px] leading-relaxed text-white/90 overflow-x-auto max-h-96 mb-4" dir="ltr">
            {code}
          </pre>
          <CopyButton text={code} label="کپی کد" tone="dark" />
        </div>
      </div>
    </div>
  );
}
