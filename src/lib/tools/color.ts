/** ریاضی رنگ، هارمونی‌ها و پالت‌های آماده برای ابزار چرخهٔ رنگ */

export type Hsl = { h: number; s: number; l: number };

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export function hslToRgb({ h, s, l }: Hsl): [number, number, number] {
  const S = s / 100;
  const L = l / 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = S * Math.min(L, 1 - L);
  const f = (n: number) => L - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

export function rgbToHex([r, g, b]: [number, number, number]) {
  return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
}

export const hslToHex = (c: Hsl) => rgbToHex(hslToRgb(c));

export function parseHex(input: string): [number, number, number] | null {
  let v = input.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(v)) v = v.replace(/./g, "$&$&");
  if (!/^[0-9a-f]{6}$/i.test(v)) return null;
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)) as [number, number, number];
}

export function rgbToHsl([r, g, b]: [number, number, number]): Hsl {
  const R = r / 255;
  const G = g / 255;
  const B = b / 255;
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === R) h = (G - B) / d + (G < B ? 6 : 0);
    else if (max === G) h = (B - R) / d + 2;
    else h = (R - G) / d + 4;
    h *= 60;
  }
  return { h: Math.round(h) % 360, s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hexToHsl(hex: string): Hsl | null {
  const rgb = parseHex(hex);
  return rgb && rgbToHsl(rgb);
}

/** روشنایی نسبی WCAG */
function luminance([r, g, b]: [number, number, number]) {
  const ch = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}

export function contrast(a: string, b: string) {
  const A = parseHex(a);
  const B = parseHex(b);
  if (!A || !B) return 1;
  const [hi, lo] = [luminance(A), luminance(B)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** رنگ متنی که روی این پس‌زمینه خواناتره */
export const textOn = (hex: string) => (contrast(hex, "#FFFFFF") >= contrast(hex, "#111111") ? "#FFFFFF" : "#111111");

// ── هارمونی‌ها ──

export type HarmonyId = "complementary" | "analogous" | "triadic" | "split" | "tetradic" | "monochrome";

export const HARMONIES: { id: HarmonyId; label: string; desc: string }[] = [
  { id: "complementary", label: "مکمل", desc: "دو رنگ روبه‌روی هم روی چرخه. بیشترین تضاد؛ یکی رو رنگ اصلی کن و اون یکی رو برای دکمه یا نکته‌های مهم نگه دار." },
  { id: "analogous", label: "مشابه", desc: "رنگ‌های همسایه روی چرخه. آروم و هماهنگ؛ برای پس‌زمینه، تصویرسازی و برندهای طبیعی." },
  { id: "triadic", label: "سه‌گانه", desc: "سه رنگ با فاصلهٔ مساوی. پرانرژی و متنوع؛ یکی غالب باشه و دوتای دیگه کم استفاده بشن." },
  { id: "split", label: "مکمل دوشاخه", desc: "یک رنگ و دو همسایهٔ رنگ مکملش. تضاد مکمل رو داره ولی کمتر تند و خطرناکه." },
  { id: "tetradic", label: "چهارگانه", desc: "چهار رنگ با فاصلهٔ مساوی. خیلی پرتنوع؛ فقط وقتی جواب می‌ده که یک رنگ غالب باشه و بقیه کم استفاده بشن." },
  { id: "monochrome", label: "تک‌رنگ", desc: "یک رنگ در روشنایی‌های مختلف. امن‌ترین انتخاب برای رابط کاربری تمیز و مینیمال." },
];

export const isHarmony = (v: unknown): v is HarmonyId => HARMONIES.some((h) => h.id === v);

const rot = (h: number, d: number) => (((h + d) % 360) + 360) % 360;

export function harmony(base: Hsl, id: HarmonyId): Hsl[] {
  const { h, s, l } = base;
  const hues = (ds: number[]) => ds.map((d) => ({ h: rot(h, d), s, l }));
  switch (id) {
    case "complementary":
      return hues([0, 180]);
    case "analogous":
      return hues([-30, 0, 30]);
    case "triadic":
      return hues([0, 120, 240]);
    case "split":
      return hues([0, 150, 210]);
    case "tetradic":
      return hues([0, 90, 180, 270]);
    case "monochrome":
      return [-30, -15, 0, 15, 30].map((d) => ({ h, s, l: clamp(l + d, 6, 96) }));
  }
}

/** طیف ده‌پله‌ای ۵۰ تا ۹۰۰ برای رابط کاربری */
export const SCALE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;
const SCALE_L = [97, 93, 85, 75, 64, 53, 43, 34, 25, 17];

export function scale(base: Hsl): { step: number; hex: string }[] {
  return SCALE_STEPS.map((step, i) => {
    const l = SCALE_L[i];
    // دو سر طیف کمی کم‌رنگ‌تر، تا روشن‌ترین‌ها جیغ و تیره‌ترین‌ها گل‌آلود نشن
    const s = clamp(base.s * (l > 90 || l < 20 ? 0.85 : 1), 0, 100);
    return { step, hex: hslToHex({ h: base.h, s, l }) };
  });
}

// ── پالت‌های آماده ──
// داده‌شون جدا در palettes.ts نگه داشته شده؛ این‌جا فقط برای سازگاری دوباره export می‌شن.
export { MOODS, PALETTE_GROUPS, ROLE_LABELS, moodById, type Mood, type PaletteGroup } from "./palettes";
