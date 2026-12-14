"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import CopyButton from "@/components/tools/CopyButton";
import {
  HARMONIES,
  MOODS,
  PALETTE_GROUPS,
  ROLE_LABELS,
  contrast,
  harmony,
  hexToHsl,
  hslToHex,
  hslToRgb,
  scale,
  textOn,
  type HarmonyId,
  type Hsl,
  type Mood,
  type PaletteGroup,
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

      {/* ── پالت‌های آماده ── */}
      <PaletteCollection
        onOpen={(hex) => {
          const c = hexToHsl(hex);
          if (c) setBase(c, hex);
          top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      />
    </div>
  );
}

const ROLE_KEYS = ["bg", "text", "primary", "secondary", "accent"] as const;
const CSS_NAMES = { bg: "bg", text: "text", primary: "primary", secondary: "secondary", accent: "accent" } as const;

/** کنتراست با برچسب سطح WCAG؛ ۴٫۵ برای متن معمولی، ۷ برای AAA */
function Grade({ label, value }: { label: string; value: number }) {
  const level = value >= 7 ? "AAA" : value >= 4.5 ? "AA" : value >= 3 ? "متن درشت" : "رد";
  const ok = value >= 4.5;
  return (
    <div className="flex justify-between gap-2">
      <span className="text-[#4a4540]">{label}</span>
      <span className={ok ? "text-[#1d6b45] font-bold" : "text-[#9a3412] font-bold"}>
        {toFa(value.toFixed(1))} <span className="font-display text-[11px]">{level}</span>
      </span>
    </div>
  );
}

function PaletteCard({ m, onOpen }: { m: Mood; onOpen: (hex: string) => void }) {
  const { roles } = m;
  const bg = m.colors[roles.bg];
  const text = m.colors[roles.text];
  const primary = m.colors[roles.primary];
  // متن دکمه: هر کدوم از دو رنگ پس‌زمینه یا متنِ خود پالت که روی رنگ اصلی خواناتره
  const label = contrast(primary, bg) >= contrast(primary, text) ? bg : text;
  const roleOf = (i: number) => ROLE_KEYS.map((k, ri) => (roles[k] === i ? ROLE_LABELS[ri] : null)).filter(Boolean).join(" · ");
  const css = `:root {\n${ROLE_KEYS.map((k) => `  --color-${CSS_NAMES[k]}: ${m.colors[roles[k]]};`).join("\n")}\n  --color-on-primary: ${label};\n}`;
  const lowEdge = contrast(primary, bg) < 3;

  return (
    <article id={m.id} className="rounded-3xl bg-white border border-[#e8e2d9] p-4 flex flex-col scroll-mt-28">
      <div className="flex rounded-2xl ring-1 ring-black/5">
        {m.colors.map((c, i) => (
          <Swatch key={i} hex={c} />
        ))}
      </div>
      <div className="flex mt-1.5 mb-4" aria-hidden>
        {m.colors.map((_, i) => (
          <span key={i} className="flex-1 min-w-0 truncate font-body text-[10px] text-[#a09990] text-center">
            {roleOf(i)}
          </span>
        ))}
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-body font-black text-lg text-[#1a1714]">{m.name}</h3>
        <p className="font-display text-xs text-[#a09990]" dir="ltr">
          {m.en}
        </p>
      </div>
      <p className="font-body text-sm text-[#4a4540] leading-loose mt-1 mb-4">{m.desc}</p>

      {/* پیش‌نمایش نقش‌ها روی یک کارت کوچک */}
      <div className="rounded-2xl p-4 mb-3 border border-black/5" style={{ background: bg, color: text }}>
        <p className="font-body font-black text-base leading-snug">تیتر نمونه با رنگ متن</p>
        <p className="font-body text-xs mt-1 mb-3 opacity-80">متن توضیح روی پس‌زمینهٔ پالت</p>
        <div className="flex items-center gap-2">
          <span className="rounded-lg px-3 py-1.5 font-body text-xs font-bold" style={{ background: primary, color: label }}>
            دکمهٔ اصلی
          </span>
          <span className="w-3 h-3 rounded-full" style={{ background: m.colors[roles.secondary] }} />
          <span className="w-3 h-3 rounded-full" style={{ background: m.colors[roles.accent] }} />
        </div>
      </div>

      <div className="font-body text-sm space-y-1 mb-4 flex-1">
        <Grade label="متن روی پس‌زمینه" value={contrast(text, bg)} />
        <Grade label="متن دکمه روی رنگ اصلی" value={contrast(primary, label)} />
        {lowEdge && <p className="text-xs text-[#6b6560] leading-relaxed pt-1">رنگ اصلی روی پس‌زمینه کم‌رنگه؛ برای دکمه مرز تیره‌تر بذار.</p>}
      </div>

      <div className="flex gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => onOpen(primary)}
          className="rounded-lg bg-[#1a1714] text-white px-3 py-1.5 text-sm font-body hover:bg-[#3a342e] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
        >
          باز کن در چرخه
        </button>
        <CopyButton text={m.colors.join(", ")} label="کپی کدها" />
        <CopyButton text={css} label="کپی CSS" />
      </div>
    </article>
  );
}

function PaletteCollection({ onOpen }: { onOpen: (hex: string) => void }) {
  const [group, setGroup] = useState<PaletteGroup | "all">("all");
  const shown = group === "all" ? MOODS : MOODS.filter((m) => m.group === group);
  const activeGroup = PALETTE_GROUPS.find((g) => g.id === group);
  const chip = (active: boolean) =>
    `shrink-0 px-3.5 py-2 rounded-full text-sm font-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${
      active ? "bg-[#1a1714] text-white" : "bg-white text-[#4a4540] border border-[#e8e2d9] hover:border-[#1a1714]"
    }`;

  return (
    <div className="mt-20" id="palettes">
      <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] mb-3">پالت‌های آماده</h2>
      <p className="font-body text-[#4a4540] leading-loose mb-6 max-w-2xl">
        {toFa(MOODS.length)} پالت در {toFa(PALETTE_GROUPS.length)} گروه، هر کدوم با نقش رنگ‌ها (پس‌زمینه، متن، اصلی، ثانویه و
        تأکیدی) و کنتراستی که همین‌جا حساب می‌شه. روی هر رنگ بزن تا کپی بشه، CSS نقش‌ها رو بردار، یا پالت رو در چرخه باز کن و از رنگ
        اصلی‌اش هارمونی و طیف بساز.
      </p>
      <div className="flex gap-2 overflow-x-auto sm:flex-wrap pb-1 mb-3" role="group" aria-label="گروه پالت">
        <button type="button" onClick={() => setGroup("all")} aria-pressed={group === "all"} className={chip(group === "all")}>
          همه <span className="opacity-60">{toFa(MOODS.length)}</span>
        </button>
        {PALETTE_GROUPS.map((g) => (
          <button key={g.id} type="button" onClick={() => setGroup(g.id)} aria-pressed={group === g.id} className={chip(group === g.id)}>
            {g.label} <span className="opacity-60">{toFa(MOODS.filter((m) => m.group === g.id).length)}</span>
          </button>
        ))}
      </div>
      <p className="font-body text-sm text-[#6b6560] mb-6" aria-live="polite">
        {toFa(shown.length)} پالت{activeGroup && <span> · {activeGroup.desc}</span>}
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {shown.map((m) => (
          <PaletteCard key={m.id} m={m} onOpen={onOpen} />
        ))}
      </div>
    </div>
  );
}
