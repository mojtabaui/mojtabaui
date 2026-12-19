/**
 * شبیه‌سازی کوررنگی با ماتریس‌های Machado، Oliveira و Fernandes (۲۰۰۹) با شدت کامل،
 * روی RGB خطی. برای کوررنگی کامل (آکروماتوپسی) فقط روشنایی نسبی می‌مونه.
 */
import { rgbToHex } from "@/lib/tools/color";

export type CvdId = "protanopia" | "deuteranopia" | "tritanopia" | "achromatopsia";

export const CVD: { id: CvdId; label: string; short: string; hint: string; share: string }[] = [
  {
    id: "deuteranopia",
    label: "دوترانوپی (سبزکوری)",
    short: "سبزکوری",
    hint: "مخروط‌های سبز کار نمی‌کنن؛ قرمز و سبز شبیه هم می‌شن. رایج‌ترین نوع.",
    share: "حدود ۶ درصد مردان (همراه با دوترانومالی)",
  },
  {
    id: "protanopia",
    label: "پروتانوپی (قرمزکوری)",
    short: "قرمزکوری",
    hint: "مخروط‌های قرمز کار نمی‌کنن؛ قرمز تیره و کدر دیده می‌شه و با سبز قاطی می‌شه.",
    share: "حدود ۲ درصد مردان (همراه با پروتانومالی)",
  },
  {
    id: "tritanopia",
    label: "تریتانوپی (آبی‌کوری)",
    short: "آبی‌کوری",
    hint: "مخروط‌های آبی کار نمی‌کنن؛ آبی و سبز، و زرد و صورتی با هم اشتباه می‌شن.",
    share: "کمتر از ۰٫۰۱ درصد",
  },
  {
    id: "achromatopsia",
    label: "آکروماتوپسی (تک‌رنگ‌بینی)",
    short: "سیاه‌وسفید",
    hint: "هیچ رنگی دیده نمی‌شه، فقط روشنایی. تست خوبی برای اینکه بدون رنگ هم طرح خوانا می‌مونه یا نه.",
    share: "بسیار نادر؛ ولی شبیه نمایش در نور شدید آفتاب یا چاپ سیاه‌وسفید",
  },
];

const M: Record<Exclude<CvdId, "achromatopsia">, number[]> = {
  protanopia: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deuteranopia: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  tritanopia: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
};

/** جدول sRGB ← خطی برای سرعت روی عکس */
const LIN = Array.from({ length: 256 }, (_, i) => {
  const v = i / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
});
const toSrgb = (v: number) => {
  const x = v <= 0 ? 0 : v >= 1 ? 1 : v;
  return Math.round(255 * (x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055));
};

export function simulate(r: number, g: number, b: number, id: CvdId): [number, number, number] {
  const R = LIN[r];
  const G = LIN[g];
  const B = LIN[b];
  if (id === "achromatopsia") {
    const y = toSrgb(0.2126 * R + 0.7152 * G + 0.0722 * B);
    return [y, y, y];
  }
  const m = M[id];
  return [
    toSrgb(m[0] * R + m[1] * G + m[2] * B),
    toSrgb(m[3] * R + m[4] * G + m[5] * B),
    toSrgb(m[6] * R + m[7] * G + m[8] * B),
  ];
}

export const simulateHex = (rgb: [number, number, number], id: CvdId) => rgbToHex(simulate(rgb[0], rgb[1], rgb[2], id));

/** روی دادهٔ یک بوم (canvas) اجرا می‌شه؛ دادهٔ تازه برمی‌گردونه */
export function simulateImage(src: ImageData, id: CvdId): ImageData {
  const out = new ImageData(src.width, src.height);
  const a = src.data;
  const o = out.data;
  for (let i = 0; i < a.length; i += 4) {
    const [r, g, b] = simulate(a[i], a[i + 1], a[i + 2], id);
    o[i] = r;
    o[i + 1] = g;
    o[i + 2] = b;
    o[i + 3] = a[i + 3];
  }
  return out;
}

/** فاصلهٔ ادراکی دو رنگ در OKLab (تقریبِ ΔE)؛ زیر ۰٫۰۶ یعنی سخت از هم جدا می‌شن */
export function okDistance(a: [number, number, number], b: [number, number, number]) {
  const lab = ([r, g, bb]: [number, number, number]) => {
    const R = LIN[r];
    const G = LIN[g];
    const B = LIN[bb];
    const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
    const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
    const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
  };
  const p = lab(a);
  const q = lab(b);
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
}

export const CONFUSABLE = 0.06;
