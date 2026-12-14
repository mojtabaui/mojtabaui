/** تبدیل رنگ بین HEX، RGB، HSL، HSB، CMYK و OKLCH، و ساختن تینت و شید */
import { rgbToHex, rgbToHsl, hslToRgb } from "@/lib/tools/color";

export type Rgba = { r: number; g: number; b: number; a: number };

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));
const r2 = (n: number, d = 2) => String(Number(n.toFixed(d)));

// ── sRGB ↔ OKLCH ──

const toLin = (c: number) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const fromLin = (v: number) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);

export function rgbToOklch({ r, g, b }: Rgba) {
  const R = toLin(r);
  const G = toLin(g);
  const B = toLin(b);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const Bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.sqrt(A * A + Bb * Bb);
  let H = (Math.atan2(Bb, A) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { l: L, c: C, h: C < 0.0001 ? 0 : H };
}

export function oklchToRgb(L: number, C: number, H: number): [number, number, number] {
  const hr = (H * Math.PI) / 180;
  const A = C * Math.cos(hr);
  const B = C * Math.sin(hr);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const R = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const G = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const Bl = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  return [R, G, Bl].map((v) => Math.round(clamp(fromLin(v), 0, 255))) as [number, number, number];
}

// ── خواندن هر فرمتی که کاربر بچسبونه ──

const num = (s: string, max: number) => {
  const v = s.trim();
  return v.endsWith("%") ? (parseFloat(v) / 100) * max : parseFloat(v);
};
const alpha = (s?: string) => (s === undefined ? 1 : clamp(num(s, 1), 0, 1));

/** تا جای ممکن بخشنده: ‎#fff، ‎fff، rgb(…)، ‎rgba(…)، hsl(…)، oklch(…)، یا سه عدد خالی */
export function parseColor(input: string): Rgba | null {
  const v = input
    .trim()
    .toLowerCase()
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/٫/g, ".")
    .replace(/;$/, "");
  if (!v) return null;

  const hex = v.replace(/^#/, "");
  if (/^([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(hex)) {
    const full = hex.length <= 4 ? hex.replace(/./g, "$&$&") : hex;
    const n = [0, 2, 4, 6].map((i) => parseInt(full.slice(i, i + 2), 16));
    return { r: n[0], g: n[1], b: n[2], a: full.length === 8 ? Math.round((n[3] / 255) * 100) / 100 : 1 };
  }

  const fn = v.match(/^([a-z]+)\(([^)]*)\)$/);
  const name = fn ? fn[1] : "rgb";
  const body = fn ? fn[2] : v;
  const parts = body.split(/[\s,/]+/).filter(Boolean);
  if (parts.length < 3 || parts.length > 4) return null;
  const [p0, p1, p2, p3] = parts;

  let rgb: [number, number, number];
  if (name === "rgb" || name === "rgba") {
    rgb = [num(p0, 255), num(p1, 255), num(p2, 255)].map((x) => Math.round(clamp(x, 0, 255))) as [number, number, number];
  } else if (name === "hsl" || name === "hsla") {
    rgb = hslToRgb({ h: ((parseFloat(p0) % 360) + 360) % 360, s: clamp(parseFloat(p1), 0, 100), l: clamp(parseFloat(p2), 0, 100) });
  } else if (name === "oklch") {
    const L = p0.endsWith("%") ? parseFloat(p0) / 100 : parseFloat(p0);
    const C = p1.endsWith("%") ? (parseFloat(p1) / 100) * 0.4 : parseFloat(p1);
    rgb = oklchToRgb(L, C, parseFloat(p2) || 0);
  } else return null;

  if (rgb.some((x) => !Number.isFinite(x))) return null;
  const a = alpha(p3);
  if (!Number.isFinite(a)) return null;
  return { r: rgb[0], g: rgb[1], b: rgb[2], a };
}

// ── خروجی‌ها ──

export function rgbToHsb({ r, g, b }: Rgba) {
  const R = r / 255;
  const G = g / 255;
  const B = b / 255;
  const max = Math.max(R, G, B);
  const d = max - Math.min(R, G, B);
  let h = 0;
  if (d) {
    if (max === R) h = ((G - B) / d) % 6;
    else if (max === G) h = (B - R) / d + 2;
    else h = (R - G) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return { h: Math.round(h), s: Math.round(max ? (d / max) * 100 : 0), b: Math.round(max * 100) };
}

export function rgbToCmyk({ r, g, b }: Rgba) {
  const k = 1 - Math.max(r, g, b) / 255;
  if (k >= 1) return { c: 0, m: 0, y: 0, k: 100 };
  const f = (x: number) => Math.round(((1 - x / 255 - k) / (1 - k)) * 100);
  return { c: f(r), m: f(g), y: f(b), k: Math.round(k * 100) };
}

export type Format = { id: string; label: string; value: string; note?: string };

export function formats(c: Rgba): Format[] {
  const hex = rgbToHex([c.r, c.g, c.b]);
  const hasA = c.a < 1;
  const a = r2(c.a);
  const hsl = rgbToHsl([c.r, c.g, c.b]);
  const hsb = rgbToHsb(c);
  const cmyk = rgbToCmyk(c);
  const ok = rgbToOklch(c);
  const aHex = Math.round(c.a * 255)
    .toString(16)
    .padStart(2, "0")
    .toUpperCase();

  return [
    { id: "hex", label: "HEX", value: hasA ? hex + aHex : hex, note: hasA ? "هشت رقمی، دو رقم آخر شفافیت" : undefined },
    { id: "rgb", label: "RGB", value: hasA ? `rgb(${c.r} ${c.g} ${c.b} / ${a})` : `rgb(${c.r} ${c.g} ${c.b})` },
    { id: "rgb-legacy", label: "RGBA (قدیمی)", value: `rgba(${c.r}, ${c.g}, ${c.b}, ${a})` },
    {
      id: "hsl",
      label: "HSL",
      value: hasA ? `hsl(${hsl.h} ${hsl.s}% ${hsl.l}% / ${a})` : `hsl(${hsl.h} ${hsl.s}% ${hsl.l}%)`,
    },
    { id: "oklch", label: "OKLCH", value: `oklch(${r2(ok.l * 100, 1)}% ${r2(ok.c, 3)} ${r2(ok.h, 1)}${hasA ? ` / ${a}` : ""})`, note: "فضای رنگ جدید CSS" },
    { id: "hsb", label: "HSB / HSV", value: `${hsb.h}°, ${hsb.s}%, ${hsb.b}%`, note: "همون عددهای فیگما و فتوشاپ" },
    { id: "cmyk", label: "CMYK", value: `${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%`, note: "تقریبی؛ برای چاپ دقیق از پروفایل چاپخونه استفاده کن" },
    { id: "android", label: "Android", value: `0x${aHex}${hex.slice(1)}`, note: "ARGB برای Compose و XML" },
    { id: "swift", label: "SwiftUI", value: `Color(red: ${r2(c.r / 255, 3)}, green: ${r2(c.g / 255, 3)}, blue: ${r2(c.b / 255, 3)}${hasA ? `, opacity: ${a}` : ""})` },
  ];
}

/** ترکیب با سفید (تینت) یا مشکی (شید) با درصدهای ۱۰ تا ۹۰ */
export function mixSteps(c: Rgba, toward: 255 | 0) {
  return [10, 20, 30, 40, 50, 60, 70, 80, 90].map((p) => {
    const m = (x: number) => Math.round(x + (toward - x) * (p / 100));
    return { p, hex: rgbToHex([m(c.r), m(c.g), m(c.b)]) };
  });
}

export const toHex = (c: Rgba) => rgbToHex([c.r, c.g, c.b]);
