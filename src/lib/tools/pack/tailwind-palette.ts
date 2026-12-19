/**
 * ساختن طیف ۱۱ پله‌ای به سبک Tailwind (۵۰ تا ۹۵۰) از یک رنگ، در فضای OKLCH.
 * روشنایی هر پله ثابته (نزدیک به طیف‌های خود Tailwind v4)، فام رنگ ثابت می‌مونه
 * و کروما با یک منحنی نرم کم و زیاد می‌شه و اگر از گاموت sRGB بیرون بزنه کم می‌شه.
 */
import { rgbToHex } from "@/lib/tools/color";
import { rgbToOklch, type Rgba } from "./color-convert";

export const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
export type Step = (typeof STEPS)[number];

/** روشنایی پله‌ها؛ میانگین تقریبی طیف‌های رنگی Tailwind v4 */
const L = [0.975, 0.94, 0.885, 0.81, 0.715, 0.635, 0.555, 0.48, 0.415, 0.365, 0.265];
/** ضریب کروما نسبت به کرومای رنگ پایه */
const C = [0.1, 0.24, 0.48, 0.78, 0.96, 1, 0.96, 0.86, 0.74, 0.62, 0.46];

const toLinRgb = (l: number, c: number, h: number) => {
  const hr = (h * Math.PI) / 180;
  const a = c * Math.cos(hr);
  const b = c * Math.sin(hr);
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ];
};

const inGamut = (l: number, c: number, h: number) => toLinRgb(l, c, h).every((v) => v >= -0.0005 && v <= 1.0005);

const fromLin = (v: number) => {
  const x = Math.min(1, Math.max(0, v));
  return Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055));
};

/** کروما رو اون‌قدر کم می‌کنه که رنگ قابل نمایش روی صفحهٔ معمولی بمونه */
function fit(l: number, c: number, h: number) {
  if (inGamut(l, c, h)) return c;
  let lo = 0;
  let hi = c;
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2;
    if (inGamut(l, mid, h)) lo = mid;
    else hi = mid;
  }
  return lo;
}

export type Shade = { step: Step; hex: string; l: number; c: number; h: number; isBase: boolean };

const r3 = (n: number) => Number(n.toFixed(3));

export function buildPalette(base: Rgba, keepExact: boolean): Shade[] {
  const o = rgbToOklch(base);
  // پله‌ای که روشنایی‌اش به رنگ پایه نزدیک‌تره، جای خود رنگ پایه‌ست
  const nearest = L.reduce((best, l, i) => (Math.abs(l - o.l) < Math.abs(L[best] - o.l) ? i : best), 0);
  const baseC = Math.max(o.c, 0) / C[nearest] || 0;
  const baseHex = rgbToHex([base.r, base.g, base.b]);

  return STEPS.map((step, i) => {
    if (keepExact && i === nearest) return { step, hex: baseHex, l: r3(o.l), c: r3(o.c), h: Math.round(o.h), isBase: true };
    const l = L[i];
    const c = fit(l, Math.min(baseC * C[i], 0.37), o.h);
    const [R, G, B] = toLinRgb(l, c, o.h).map(fromLin);
    return { step, hex: rgbToHex([R, G, B]), l: r3(l), c: r3(c), h: Math.round(o.h), isBase: i === nearest };
  });
}

export type ExportId = "tw4" | "tw3" | "css" | "json";
export const EXPORTS: { id: ExportId; label: string }[] = [
  { id: "tw4", label: "Tailwind v4" },
  { id: "tw3", label: "Tailwind v3" },
  { id: "css", label: "متغیر CSS" },
  { id: "json", label: "JSON توکن" },
];

export function exportPalette(name: string, shades: Shade[], id: ExportId, oklch: boolean) {
  const n = name.trim().toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "") || "brand";
  const val = (s: Shade) => (oklch ? `oklch(${(s.l * 100).toFixed(1)}% ${s.c} ${s.h})` : s.hex);
  switch (id) {
    case "tw4":
      return `@theme {\n${shades.map((s) => `  --color-${n}-${s.step}: ${val(s)};`).join("\n")}\n}`;
    case "tw3":
      return `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: {\n        "${n}": {\n${shades
        .map((s) => `          ${s.step}: "${s.hex}",`)
        .join("\n")}\n        },\n      },\n    },\n  },\n};`;
    case "css":
      return `:root {\n${shades.map((s) => `  --${n}-${s.step}: ${val(s)};`).join("\n")}\n}`;
    case "json":
      return JSON.stringify({ color: { [n]: Object.fromEntries(shades.map((s) => [s.step, { $type: "color", $value: s.hex }])) } }, null, 2);
  }
}
