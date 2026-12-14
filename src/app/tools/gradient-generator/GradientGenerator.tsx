"use client";

import { useState } from "react";
import { Plus, Shuffle, Trash2 } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import { hslToHex, parseHex } from "@/lib/tools/color";
import { chip, faDigits, field } from "@/lib/tools/pack/fa";
import { PRESETS, TYPES, gradientCode, gradientCss, newStopId, tailwindClass, type Gradient, type Stop } from "@/lib/tools/pack/gradient";

const MAX_STOPS = 6;

function mid(a: string, b: string) {
  const A = parseHex(a) ?? [0, 0, 0];
  const B = parseHex(b) ?? [255, 255, 255];
  return "#" + A.map((v, i) => Math.round((v + B[i]) / 2).toString(16).padStart(2, "0")).join("").toUpperCase();
}

function HexField({ value, onChange, label }: { value: string; onChange: (hex: string) => void; label: string }) {
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <input
      value={draft ?? value}
      onChange={(e) => {
        setDraft(e.target.value);
        const rgb = parseHex(e.target.value);
        if (rgb) onChange("#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase());
      }}
      onBlur={() => setDraft(null)}
      aria-label={label}
      spellCheck={false}
      dir="ltr"
      className={`${field} font-display uppercase !h-10 w-28`}
    />
  );
}

export default function GradientGenerator() {
  const [g, setG] = useState<Gradient>(PRESETS[0].g);
  const sorted = [...g.stops].sort((a, b) => a.pos - b.pos);

  const setStop = (id: number, patch: Partial<Stop>) => setG({ ...g, stops: g.stops.map((s) => (s.id === id ? { ...s, ...patch } : s)) });

  const addStop = () => {
    if (g.stops.length >= MAX_STOPS) return;
    // بزرگ‌ترین فاصلهٔ بین دو نقطه رو نصف می‌کنیم
    let best = 0;
    for (let i = 1; i < sorted.length - 1; i++) if (sorted[i + 1].pos - sorted[i].pos > sorted[best + 1].pos - sorted[best].pos) best = i;
    const a = sorted[best];
    const b = sorted[best + 1] ?? a;
    setG({ ...g, stops: [...g.stops, { id: newStopId(), color: mid(a.color, b.color), pos: Math.round((a.pos + b.pos) / 2) }] });
  };

  const shuffle = () => {
    const h = Math.floor(Math.random() * 360);
    const spread = 40 + Math.floor(Math.random() * 120);
    setG({
      ...g,
      stops: [
        { id: newStopId(), color: hslToHex({ h, s: 70 + Math.random() * 25, l: 55 + Math.random() * 10 }), pos: 0 },
        { id: newStopId(), color: hslToHex({ h: (h + spread) % 360, s: 70 + Math.random() * 25, l: 50 + Math.random() * 15 }), pos: 100 },
      ],
      angle: [45, 90, 120, 135, 160, 180][Math.floor(Math.random() * 6)],
    });
  };

  const css = gradientCss(g);
  const code = gradientCode(g);
  const tw = tailwindClass(g);

  return (
    <div className="grid lg:grid-cols-[1fr_400px] gap-8 items-start font-body">
      <div className="min-w-0 space-y-6">
        <div className="rounded-3xl border border-[#e8e2d9] aspect-[16/10] sm:aspect-[16/8]" style={{ background: css }} role="img" aria-label="پیش‌نمایش گرادینت" />

        <div className="rounded-3xl bg-[#1a1714] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <p className="text-white font-bold">کد CSS</p>
            <CopyButton text={code} label="کپی CSS" />
          </div>
          <pre className="font-mono text-sm text-white/90 whitespace-pre-wrap break-all leading-relaxed" dir="ltr">
            {code}
          </pre>
          <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-white/10">
            <p className="text-white/60 text-sm">کلاس Tailwind</p>
            <CopyButton text={tw} label="کپی کلاس" />
          </div>
          <code className="block font-mono text-xs text-white/70 break-all mt-2" dir="ltr">
            {tw}
          </code>
        </div>

        <div>
          <p className="font-bold text-[#1a1714] mb-3">گرادینت‌های آماده</p>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {PRESETS.map((p) => (
              <li key={p.name}>
                <button
                  type="button"
                  onClick={() => setG(p.g)}
                  className="w-full text-start rounded-2xl bg-white border border-[#e8e2d9] p-1.5 hover:border-[#1a1714] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                >
                  <span className="block h-16 rounded-xl" style={{ background: gradientCss(p.g) }} />
                  <span className="block text-sm font-bold text-[#1a1714] px-1.5 pt-2 pb-1">{p.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6 space-y-6 lg:sticky lg:top-28">
        <div>
          <p className="font-bold text-sm text-[#1a1714] mb-2">نوع</p>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="نوع گرادینت">
            {TYPES.map((t) => (
              <button key={t.id} type="button" role="radio" aria-checked={g.type === t.id} onClick={() => setG({ ...g, type: t.id })} className={chip(g.type === t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {g.type !== "radial" && (
          <label className="block">
            <span className="flex justify-between text-sm font-bold text-[#1a1714] mb-2">
              {g.type === "linear" ? "زاویه" : "زاویهٔ شروع"}
              <span className="font-display text-[#a09990]">{faDigits(g.angle)}°</span>
            </span>
            <input type="range" min={0} max={360} step={5} value={g.angle} onChange={(e) => setG({ ...g, angle: +e.target.value })} className="w-full accent-[#7c5cfc]" dir="ltr" />
          </label>
        )}

        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="font-bold text-sm text-[#1a1714]">رنگ‌ها</p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={shuffle}
                className="inline-flex items-center gap-1 text-sm text-[#4a4540] hover:text-[#1a1714] px-2 py-1 rounded focus-visible:outline-2 focus-visible:outline-[#7c5cfc]"
              >
                <Shuffle size={14} /> تصادفی
              </button>
              <button
                type="button"
                onClick={addStop}
                disabled={g.stops.length >= MAX_STOPS}
                className="inline-flex items-center gap-1 text-sm text-[#7c5cfc] font-bold disabled:opacity-40 px-2 py-1 rounded focus-visible:outline-2 focus-visible:outline-[#7c5cfc]"
              >
                <Plus size={14} /> رنگ
              </button>
            </div>
          </div>
          <div className="h-3 rounded-full mb-4 border border-black/10" style={{ background: gradientCss({ ...g, type: "linear", angle: 90 }) }} aria-hidden />
          <ul className="space-y-3">
            {sorted.map((s, i) => (
              <li key={s.id} className="rounded-2xl bg-[#FAF6F1] p-3">
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={s.color.toLowerCase()}
                    onChange={(e) => setStop(s.id, { color: e.target.value.toUpperCase() })}
                    className="w-10 h-10 shrink-0 rounded-xl border border-[#e8e2d9] bg-white p-1 cursor-pointer"
                    aria-label={`رنگ ${faDigits(i + 1)}، انتخاب از پالت`}
                  />
                  <HexField value={s.color} onChange={(color) => setStop(s.id, { color })} label={`کد رنگ ${faDigits(i + 1)}`} />
                  <button
                    type="button"
                    onClick={() => setG({ ...g, stops: g.stops.filter((x) => x.id !== s.id) })}
                    disabled={g.stops.length <= 2}
                    className="ms-auto p-2 rounded-lg text-[#a09990] hover:text-[#991b1b] disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-[#7c5cfc]"
                    aria-label={`حذف رنگ ${faDigits(i + 1)}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <label className="flex items-center gap-3 mt-2">
                  <span className="text-xs text-[#a09990] w-12 shrink-0">جایگاه</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={s.pos}
                    onChange={(e) => setStop(s.id, { pos: +e.target.value })}
                    className="flex-1 accent-[#7c5cfc]"
                    dir="ltr"
                    aria-label={`جایگاه رنگ ${faDigits(i + 1)}`}
                  />
                  <span className="text-xs font-display text-[#4a4540] w-9 text-end">{faDigits(s.pos)}٪</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        <label className="flex gap-3 cursor-pointer">
          <input type="checkbox" checked={g.oklch} onChange={(e) => setG({ ...g, oklch: e.target.checked })} className="mt-1 w-4 h-4 shrink-0 accent-[#7c5cfc]" />
          <span>
            <span className="block text-sm font-bold text-[#1a1714]">میان‌یابی در OKLCH</span>
            <span className="block text-xs text-[#a09990] leading-relaxed mt-0.5">
              وسط گرادینت خاکستری و گل‌آلود نمی‌شه. برای مرورگرهای قدیمی یک خط پشتیبان هم در کد هست.
            </span>
          </span>
        </label>
      </div>
    </div>
  );
}
