"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import CopyButton from "@/components/tools/CopyButton";
import {
  HARMONIES,
  MOODS,
  contrast,
  harmony,
  hexToHsl,
  hslToHex,
  hslToRgb,
  scale,
  textOn,
  type HarmonyId,
  type Hsl,
} from "@/lib/tools/color";

const SIZE = 300;
const toFa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]).replace(".", "٫");
const ratio = (a: string, b: string) => toFa(contrast(a, b).toFixed(1));

/** یک رنگ قابل کپی؛ با کلیک کد هگز کپی می‌شه */
function Swatch({ hex, label, tall }: { hex: string; label?: string; tall?: boolean }) {
  const [done, setDone] = useState(false);
  const fg = textOn(hex);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(hex).catch(() => {});
        setDone(true);
        setTimeout(() => setDone(false), 1200);
      }}
      title={`کپی ${hex}`}
      style={{ background: hex, color: fg }}
      className={`flex-1 min-w-0 ${tall ? "h-32 sm:h-40" : "h-16"} flex flex-col justify-end items-start p-2.5 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] first:rounded-s-2xl last:rounded-e-2xl`}
    >
      {label && <span className="font-display text-[10px] opacity-70">{label}</span>}
      <span className={`font-display text-[10px] sm:text-[11px] font-bold truncate max-w-full ${label && !done ? "hidden md:block" : ""}`} dir="ltr" aria-live="polite">
        {done ? "کپی شد" : hex}
      </span>
    </button>
  );
}

export default function ColorWheel({ initial }: { initial: { color: Hsl; hex: string | null; harmony: HarmonyId } }) {
  const [base, setBaseRaw] = useState<Hsl>(initial.color);
  // کدی که کاربر خودش داده عیناً می‌مونه؛ تبدیل به HSL و برگشت می‌تونه یک واحد جابه‌جاش کنه
  const [pinned, setPinned] = useState<string | null>(initial.hex);
  const setBase = (next: Hsl | ((b: Hsl) => Hsl), hex: string | null = null) => {
    setBaseRaw(next);
    setPinned(hex);
  };
  const [harm, setHarm] = useState<HarmonyId>(initial.harmony);
  const baseHex = pinned ?? hslToHex(base);
  // تا وقتی کاربر داره تایپ می‌کنه متن خودش می‌مونه؛ بعدش کد رنگ فعلی
  const [draft, setDraft] = useState<string | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const top = useRef<HTMLDivElement>(null);

  const colors = useMemo(() => harmony(base, harm), [base, harm]);
  const hexes = colors.map((c) => (pinned && c.h === base.h && c.l === base.l ? pinned : hslToHex(c)));
  const steps = useMemo(() => scale(base), [base]);

  useEffect(() => {
    window.history.replaceState(null, "", `?c=${baseHex.slice(1)}&h=${harm}`);
  }, [baseHex, harm]);

  // چرخه با روشنایی فعلی کشیده می‌شه، تا رنگِ زیر هر نشانگر همون رنگ واقعی باشه
  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const px = cv.width;
    const img = ctx.createImageData(px, px);
    const r = px / 2;
    for (let y = 0; y < px; y++) {
      for (let x = 0; x < px; x++) {
        const dx = x + 0.5 - r;
        const dy = y + 0.5 - r;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > r) continue;
        const h = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;
        const [R, G, B] = hslToRgb({ h, s: (d / r) * 100, l: base.l });
        const i = (y * px + x) * 4;
        img.data[i] = R;
        img.data[i + 1] = G;
        img.data[i + 2] = B;
        // لبهٔ نرم
        img.data[i + 3] = Math.min(1, r - d) * 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [base.l]);

  function pick(e: React.PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const r = box.width / 2;
    const dx = e.clientX - box.left - r;
    const dy = e.clientY - box.top - r;
    const h = Math.round(((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360) % 360;
    const s = Math.round(Math.min(1, Math.sqrt(dx * dx + dy * dy) / r) * 100);
    setBase((b) => ({ ...b, h, s }));
  }

  const pos = (c: Hsl) => {
    const a = (c.h * Math.PI) / 180;
    const d = (c.s / 100) * 50;
    return { left: `${50 + Math.sin(a) * d}%`, top: `${50 - Math.cos(a) * d}%` };
  };

  const css = `:root {\n${hexes.map((h, i) => `  --color-${i + 1}: ${h};`).join("\n")}\n\n${steps
    .map((s) => `  --primary-${s.step}: ${s.hex};`)
    .join("\n")}\n}`;

  const chip = (active: boolean) =>
    `px-3.5 py-2 rounded-full text-sm font-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${
      active ? "bg-[#1a1714] text-white" : "bg-white text-[#4a4540] border border-[#e8e2d9] hover:border-[#1a1714]"
    }`;

  const sliders: { key: keyof Hsl; label: string; max: number; unit: string }[] = [
    { key: "h", label: "فام", max: 359, unit: "°" },
    { key: "s", label: "اشباع", max: 100, unit: "٪" },
    { key: "l", label: "روشنایی", max: 100, unit: "٪" },
  ];

  return (
    <div>
      <div ref={top} className="grid lg:grid-cols-[340px_1fr] gap-10 items-start scroll-mt-28">
        {/* ── چرخه و کنترل‌ها ── */}
        <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6">
          <div
            className="relative mx-auto touch-none select-none cursor-crosshair"
            style={{ width: "100%", maxWidth: SIZE, aspectRatio: "1" }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              pick(e);
            }}
            onPointerMove={(e) => e.buttons > 0 && pick(e)}
          >
            <canvas ref={canvas} width={SIZE * 2} height={SIZE * 2} className="w-full h-full block" aria-hidden />
            {colors.map((c, i) => {
              const isBase = harm === "monochrome" ? c.l === base.l : i === 0;
              return (
                <span
                  key={i}
                  style={{ ...pos(c), background: hexes[i] }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,.35)] pointer-events-none ${
                    isBase ? "w-7 h-7 z-10" : "w-5 h-5"
                  }`}
                />
              );
            })}
          </div>

          <div className="mt-6 space-y-4">
            {sliders.map(({ key, label, max, unit }) => (
              <label key={key} className="block font-body text-sm text-[#4a4540]">
                <span className="flex justify-between mb-1.5">
                  <span className="font-bold text-[#1a1714]">{label}</span>
                  <span>
                    {toFa(base[key])}
                    {unit}
                  </span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={max}
                  value={base[key]}
                  onChange={(e) => setBase((b) => ({ ...b, [key]: Number(e.target.value) }))}
                  className="w-full accent-[#1a1714]"
                />
              </label>
            ))}
            <label className="block font-body text-sm">
              <span className="font-bold text-[#1a1714] block mb-1.5">کد رنگ (HEX)</span>
              <span className="flex gap-2 items-center">
                <span className="w-11 h-11 rounded-xl border border-[#e8e2d9] shrink-0" style={{ background: baseHex }} aria-hidden />
                <input
                  dir="ltr"
                  value={draft ?? baseHex}
                  spellCheck={false}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    const c = hexToHsl(e.target.value);
                    if (c && e.target.value.trim().replace("#", "").length === 6) setBase(c, "#" + e.target.value.trim().replace("#", "").toUpperCase());
                  }}
                  onBlur={() => setDraft(null)}
                  className="flex-1 min-w-0 rounded-xl border border-[#e8e2d9] px-3 h-11 font-display text-[#1a1714] focus:outline-none focus:border-[#1a1714]"
                />
              </span>
            </label>
          </div>
        </div>

        {/* ── پالت ── */}
        <div className="min-w-0">
          <p className="font-body font-bold text-sm text-[#1a1714] mb-3" id="harmony-label">
            هارمونی رنگ
          </p>
          <div className="flex flex-wrap gap-2 mb-4" role="group" aria-labelledby="harmony-label">
            {HARMONIES.map((h) => (
              <button key={h.id} type="button" aria-pressed={harm === h.id} onClick={() => setHarm(h.id)} className={chip(harm === h.id)}>
                {h.label}
              </button>
            ))}
          </div>
          <p className="font-body text-[#4a4540] leading-loose mb-6">{HARMONIES.find((h) => h.id === harm)!.desc}</p>

          <div className="flex mb-3">
            {hexes.map((h, i) => (
              <Swatch key={i} hex={h} tall />
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-10">
            <p className="font-body text-sm text-[#a09990]">روی هر رنگ بزن تا کدش کپی بشه.</p>
            <div className="flex gap-2">
              <CopyButton text={hexes.join(", ")} label="کپی کدها" />
              <CopyButton text={css} label="کپی CSS" />
            </div>
          </div>

          <h3 className="font-body font-black text-lg text-[#1a1714] mb-2">طیف رنگ پایه</h3>
          <p className="font-body text-sm text-[#4a4540] leading-loose mb-4">
            ده پله از همین رنگ برای رابط کاربری: روشن‌ها برای پس‌زمینه، میانه‌ها برای دکمه و تیره‌ها برای متن.
          </p>
          <div className="flex mb-10 overflow-hidden">
            {steps.map((s) => (
              <Swatch key={s.step} hex={s.hex} label={String(s.step)} />
            ))}
          </div>

          <h3 className="font-body font-black text-lg text-[#1a1714] mb-2">کنتراست متن</h3>
          <p className="font-body text-sm text-[#4a4540] leading-loose mb-4">
            نسبت کنتراست هر رنگ با متن سفید و مشکی. برای متن معمولی حداقل ۴٫۵ لازمه (WCAG AA).
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {hexes.map((h, i) => (
              <div key={i} className="rounded-2xl border border-[#e8e2d9] bg-white p-3 flex gap-3 items-center">
                <span className="w-10 h-10 rounded-xl shrink-0 border border-black/5" style={{ background: h }} aria-hidden />
                <div className="font-body text-sm flex-1 space-y-1">
                  {(["#FFFFFF", "#111111"] as const).map((t) => {
                    const ok = contrast(h, t) >= 4.5;
                    return (
                      <div key={t} className="flex justify-between gap-2">
                        <span className="text-[#4a4540]">متن {t === "#FFFFFF" ? "سفید" : "مشکی"}</span>
                        <span className={ok ? "text-[#1d6b45] font-bold" : "text-[#a09990]"}>
                          {ratio(h, t)} {ok ? "قبول" : "رد"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── مودها ── */}
      <div className="mt-20">
        <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] mb-3">پالت‌های آماده بر اساس مود</h2>
        <p className="font-body text-[#4a4540] leading-loose mb-8 max-w-2xl">
          {toFa(MOODS.length)} پالت برای حال‌وهواهای پرطرفدار. روی هر رنگ بزن تا کپی بشه، یا پالت رو در چرخه باز کن و از رنگ
          اصلی‌اش هارمونی و طیف بساز.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOODS.map((m) => (
            <article key={m.id} id={m.id} className="rounded-3xl bg-white border border-[#e8e2d9] p-4 flex flex-col">
              <div className="flex mb-4 rounded-2xl ring-1 ring-black/5">
                {m.colors.map((c) => (
                  <Swatch key={c} hex={c} />
                ))}
              </div>
              <h3 className="font-body font-black text-lg text-[#1a1714]">{m.name}</h3>
              <p className="font-display text-xs text-[#a09990] mb-2">{m.en}</p>
              <p className="font-body text-sm text-[#4a4540] leading-loose flex-1 mb-4">{m.desc}</p>
              <div className="flex gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    const c = hexToHsl(m.colors[m.accent]);
                    if (c) setBase(c, m.colors[m.accent]);
                    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className="rounded-lg bg-[#1a1714] text-white px-3 py-1.5 text-sm font-body hover:bg-[#3a342e] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                >
                  باز کن در چرخه
                </button>
                <CopyButton text={m.colors.join(", ")} label="کپی پالت" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
