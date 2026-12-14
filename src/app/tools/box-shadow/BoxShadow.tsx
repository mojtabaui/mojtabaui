"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import { chip, faDigits } from "@/lib/tools/pack/fa";
import { PRESETS, layerCss, newLayerId, shadowCode, shadowCss, tailwindClass, type Layer } from "@/lib/tools/pack/box-shadow";

const MAX_LAYERS = 6;

const SLIDERS: { key: "x" | "y" | "blur" | "spread" | "opacity"; label: string; min: number; max: number; unit: string }[] = [
  { key: "x", label: "جابه‌جایی افقی", min: -60, max: 60, unit: "px" },
  { key: "y", label: "جابه‌جایی عمودی", min: -60, max: 100, unit: "px" },
  { key: "blur", label: "محوشدگی", min: 0, max: 150, unit: "px" },
  { key: "spread", label: "گسترش", min: -60, max: 60, unit: "px" },
  { key: "opacity", label: "پررنگی", min: 0, max: 100, unit: "٪" },
];

const BACKGROUNDS = ["#FAF6F1", "#FFFFFF", "#E9E4DC", "#1A1714", "#7C5CFC"];

export default function BoxShadow() {
  const [layers, setLayers] = useState<Layer[]>(PRESETS[0].layers);
  const [active, setActive] = useState(PRESETS[0].layers[0].id);
  const [bg, setBg] = useState(BACKGROUNDS[0]);
  const [card, setCard] = useState("#FFFFFF");
  const [radius, setRadius] = useState(20);

  const current = layers.find((l) => l.id === active) ?? layers[0];
  const patch = (p: Partial<Layer>) => setLayers(layers.map((l) => (l.id === current.id ? { ...l, ...p } : l)));

  const load = (next: Layer[]) => {
    const withNew = next.map((l) => ({ ...l, id: newLayerId() }));
    setLayers(withNew);
    setActive(withNew[0].id);
  };

  const add = () => {
    if (layers.length >= MAX_LAYERS) return;
    const l: Layer = { id: newLayerId(), x: 0, y: 8, blur: 16, spread: 0, color: "#1A1714", opacity: 12, inset: false };
    setLayers([...layers, l]);
    setActive(l.id);
  };

  const remove = (id: number) => {
    const next = layers.filter((l) => l.id !== id);
    setLayers(next);
    if (id === active && next[0]) setActive(next[0].id);
  };

  const code = shadowCode(layers);
  const tw = tailwindClass(layers);
  const neumorph = bg === card;

  return (
    <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start font-body">
      <div className="min-w-0 space-y-6">
        <div className="rounded-3xl border border-[#e8e2d9] p-10 sm:p-16 flex items-center justify-center min-h-[320px] transition-colors" style={{ background: bg }}>
          <div
            className="w-full max-w-[280px] aspect-[4/3] p-6 flex flex-col justify-end"
            style={{ background: card, borderRadius: radius, boxShadow: shadowCss(layers).replace(/\n\s*/g, " ") }}
          >
            <span className="block h-2.5 w-2/3 rounded-full bg-black/10 mb-2" />
            <span className="block h-2.5 w-1/3 rounded-full bg-black/10" />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex items-center gap-2" role="radiogroup" aria-label="رنگ پس‌زمینه">
            <span className="text-sm text-[#4a4540]">پس‌زمینه</span>
            {BACKGROUNDS.map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={bg === c}
                aria-label={c}
                onClick={() => setBg(c)}
                className={`w-7 h-7 rounded-full border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${bg === c ? "border-[#7c5cfc]" : "border-[#e8e2d9]"}`}
                style={{ background: c }}
              />
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm text-[#4a4540]">
            رنگ کارت
            <input type="color" value={card.toLowerCase()} onChange={(e) => setCard(e.target.value.toUpperCase())} className="w-9 h-9 rounded-lg border border-[#e8e2d9] bg-white p-0.5 cursor-pointer" />
          </label>
          <label className="flex items-center gap-2 text-sm text-[#4a4540]">
            گردی گوشه
            <input type="range" min={0} max={60} value={radius} onChange={(e) => setRadius(+e.target.value)} className="w-28 accent-[#7c5cfc]" dir="ltr" />
            <span className="font-display w-8">{faDigits(radius)}</span>
          </label>
        </div>
        {neumorph || (
          <p className="text-xs text-[#a09990] -mt-3">برای نئومورفیسم، رنگ کارت رو با پس‌زمینه یکی کن.</p>
        )}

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
          <p className="font-bold text-[#1a1714] mb-3">سایه‌های آماده</p>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {PRESETS.map((p) => (
              <li key={p.name}>
                <button
                  type="button"
                  onClick={() => {
                    load(p.layers);
                    if (p.name === "نئومورفیسم") {
                      setBg("#E9E4DC");
                      setCard("#E9E4DC");
                    } else if (bg === card) setCard("#FFFFFF");
                  }}
                  className="w-full h-full text-start rounded-2xl bg-white border border-[#e8e2d9] p-3 hover:border-[#1a1714] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                >
                  <span className="block h-14 rounded-xl bg-[#FAF6F1] p-3 mb-2">
                    <span className="block h-full rounded-lg bg-white" style={{ boxShadow: p.layers.map(layerCss).join(", ") }} />
                  </span>
                  <span className="block text-sm font-bold text-[#1a1714]">{p.name}</span>
                  <span className="block text-xs text-[#a09990] leading-relaxed">{p.hint}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6 space-y-5 lg:sticky lg:top-28">
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="font-bold text-sm text-[#1a1714]">لایه‌ها</p>
            <button
              type="button"
              onClick={add}
              disabled={layers.length >= MAX_LAYERS}
              className="inline-flex items-center gap-1 text-sm text-[#7c5cfc] font-bold disabled:opacity-40 px-2 py-1 rounded focus-visible:outline-2 focus-visible:outline-[#7c5cfc]"
            >
              <Plus size={14} /> لایه
            </button>
          </div>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="لایهٔ در حال ویرایش">
            {layers.map((l, i) => (
              <button key={l.id} type="button" role="radio" aria-checked={l.id === current?.id} onClick={() => setActive(l.id)} className={chip(l.id === current?.id)}>
                لایهٔ {faDigits(i + 1)}
              </button>
            ))}
          </div>
          {!layers.length && <p className="text-sm text-[#a09990] mt-2">سایه‌ای نیست. یک لایه اضافه کن.</p>}
        </div>

        {current && (
          <>
            {SLIDERS.map((s) => (
              <label key={s.key} className="block">
                <span className="flex justify-between text-sm font-bold text-[#1a1714] mb-1.5">
                  {s.label}
                  <span className="font-display text-[#a09990]" dir="ltr">
                    {current[s.key]}
                    {s.unit === "px" ? "px" : "%"}
                  </span>
                </span>
                <input
                  type="range"
                  min={s.min}
                  max={s.max}
                  value={current[s.key]}
                  onChange={(e) => patch({ [s.key]: +e.target.value })}
                  className="w-full accent-[#7c5cfc]"
                  dir="ltr"
                />
              </label>
            ))}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <label className="flex items-center gap-2 text-sm font-bold text-[#1a1714]">
                رنگ سایه
                <input
                  type="color"
                  value={current.color.toLowerCase()}
                  onChange={(e) => patch({ color: e.target.value.toUpperCase() })}
                  className="w-9 h-9 rounded-lg border border-[#e8e2d9] bg-white p-0.5 cursor-pointer"
                />
              </label>
              <label className="flex items-center gap-2 text-sm font-bold text-[#1a1714] cursor-pointer">
                <input type="checkbox" checked={current.inset} onChange={(e) => patch({ inset: e.target.checked })} className="w-4 h-4 accent-[#7c5cfc]" />
                داخلی (inset)
              </label>
              <button
                type="button"
                onClick={() => remove(current.id)}
                className="inline-flex items-center gap-1 text-sm text-[#a09990] hover:text-[#991b1b] px-2 py-1 rounded focus-visible:outline-2 focus-visible:outline-[#7c5cfc]"
              >
                <Trash2 size={14} /> حذف لایه
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
