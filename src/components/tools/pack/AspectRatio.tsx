"use client";

import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import { PRESETS, describe } from "@/lib/tools/pack/aspect-ratio";
import { chip, faDigits, faNum, trim } from "@/lib/tools/pack/fa";
import NumberField from "./NumberField";

export default function AspectRatio() {
  const [w, setW] = useState(1920);
  const [h, setH] = useState(1080);
  const [target, setTarget] = useState<{ by: "w" | "h"; v: number }>({ by: "w", v: 1080 });

  const { exact, value, near } = describe(w, h);
  const tw = target.by === "w" ? target.v : Math.round((target.v * w) / h);
  const th = target.by === "h" ? target.v : Math.round((target.v * h) / w);
  const ratioText = `${exact[0]}:${exact[1]}`;
  const css = `aspect-ratio: ${exact[0]} / ${exact[1]};`;
  const tailwind = `aspect-[${exact[0]}/${exact[1]}]`;
  const padding = `padding-top: ${trim((h / w) * 100, 4)}%;`;
  // نسبت‌هایی مثل ۱۹۲۰:۱۰۸۷ ساده نمی‌شن؛ اون‌وقت عدد اعشاری گویاتره
  const ugly = exact[0] > 50 || exact[1] > 50;

  return (
    <div className="font-body grid lg:grid-cols-[1fr_400px] gap-6 items-start">
      <div className="grid gap-6">
        <div className="rounded-3xl bg-white border border-[#e8e2d9] p-5 sm:p-6">
          <p className="font-black text-lg text-[#1a1714] mb-4">ابعاد اصلی</p>
          <div className="grid grid-cols-[1fr_auto_1fr] gap-3 items-end mb-5">
            <label className="block">
              <span className="font-bold text-sm text-[#1a1714] block mb-2">عرض (px)</span>
              <NumberField value={w} onChange={(n) => setW(Math.max(1, n))} min={1} max={100000} className="!h-14 !text-2xl font-bold" />
            </label>
            <button
              type="button"
              onClick={() => {
                setW(h);
                setH(w);
              }}
              aria-label="جابه‌جایی عرض و ارتفاع"
              className="w-11 h-11 mb-1.5 grid place-items-center rounded-xl border border-[#e8e2d9] hover:border-[#1a1714] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
            >
              <ArrowLeftRight size={18} />
            </button>
            <label className="block">
              <span className="font-bold text-sm text-[#1a1714] block mb-2">ارتفاع (px)</span>
              <NumberField value={h} onChange={(n) => setH(Math.max(1, n))} min={1} max={100000} className="!h-14 !text-2xl font-bold" />
            </label>
          </div>
          <p className="text-sm font-bold text-[#4a4540] mb-2">نسبت‌های رایج</p>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => {
                  setW(p.sizes[0][0]);
                  setH(p.sizes[0][1]);
                }}
                className={`${chip(near?.name === p.name)} min-h-11`}
                title={p.use}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-[#1a1714] text-white p-6 sm:p-8" aria-live="polite">
          <p className="text-white/55 text-sm mb-1">نسبت تصویر</p>
          <p className="font-display font-black text-5xl mb-3" dir="ltr" style={{ textAlign: "right" }}>
            {ugly ? `${trim(value, 3)}:1` : ratioText}
          </p>
          <p className="text-white/75 leading-loose">
            {near ? (
              <>
                برابر یا خیلی نزدیک به <b className="text-white">{near.name}</b>؛ {near.use}.
              </>
            ) : (
              "نسبت استاندارد رایجی نیست."
            )}{" "}
            عرض {faNum(trim(value, 3))} برابر ارتفاعه.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#e8e2d9] p-5 sm:p-6">
          <p className="font-black text-lg text-[#1a1714] mb-1">تغییر اندازه با حفظ نسبت</p>
          <p className="text-sm text-[#a09990] mb-4">یکی رو عوض کن، اون یکی خودش حساب می‌شه.</p>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="font-bold text-sm text-[#1a1714] block mb-2">عرض جدید</span>
              <NumberField value={tw} onChange={(v) => setTarget({ by: "w", v })} min={1} max={100000} />
            </label>
            <label className="block">
              <span className="font-bold text-sm text-[#1a1714] block mb-2">ارتفاع جدید</span>
              <NumberField value={th} onChange={(v) => setTarget({ by: "h", v })} min={1} max={100000} />
            </label>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <code className="font-display text-xl font-bold text-[#1a1714]" dir="ltr">
              {tw} × {th}
            </code>
            <CopyButton text={`${tw}x${th}`} label="کپی ابعاد" />
          </div>
          {near && (
            <div className="mt-5">
              <p className="text-sm font-bold text-[#4a4540] mb-2">ابعاد رایج برای {near.name}</p>
              <div className="flex flex-wrap gap-2">
                {near.sizes.map(([a, b]) => (
                  <button
                    key={`${a}x${b}`}
                    type="button"
                    onClick={() => setTarget({ by: "w", v: a })}
                    className={`${chip(false)} min-h-11 font-display`}
                  >
                    <span dir="ltr">
                      {a}×{b}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:sticky lg:top-[calc(var(--nav-h)+1rem)]">
        <div className="rounded-3xl bg-white border border-[#e8e2d9] p-5">
          <p className="font-bold text-[#1a1714] mb-3">پیش‌نمایش</p>
          <div className="grid place-items-center bg-[#FAF6F1] rounded-2xl h-72 p-4">
            <div
              className="bg-[#7c5cfc] rounded-lg grid place-items-center text-white font-display font-bold overflow-hidden"
              style={value >= 300 / 240 ? { width: 300, height: Math.max(4, 300 / value) } : { height: 240, width: Math.max(4, 240 * value) }}
            >
              <span dir="ltr">{ugly ? trim(value, 2) : ratioText}</span>
            </div>
          </div>
          <p className="text-xs text-[#a09990] mt-2">
            {faDigits(w)} × {faDigits(h)} پیکسل
          </p>
        </div>
        <div className="rounded-3xl bg-[#1a1714] p-5 grid gap-3">
          {[
            { label: "CSS", code: css },
            { label: "Tailwind", code: tailwind },
            { label: "روش قدیمی (padding)", code: padding },
          ].map((c) => (
            <div key={c.label}>
              <p className="text-white/55 text-xs mb-1">{c.label}</p>
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono text-sm text-white break-all" dir="ltr">
                  {c.code}
                </code>
                <CopyButton text={c.code} label="کپی" tone="dark" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
