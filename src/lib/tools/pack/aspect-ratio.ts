/** محاسبهٔ نسبت تصویر: ساده‌کردن، پیدا کردن نسبت آشنا و ابعاد رایج هر نسبت */

export const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

export type Preset = { w: number; h: number; name: string; use: string; sizes: [number, number][] };

export const PRESETS: Preset[] = [
  { w: 1, h: 1, name: "۱:۱", use: "پست مربعی، آواتار، آیکون", sizes: [[1080, 1080], [512, 512], [2048, 2048]] },
  { w: 4, h: 5, name: "۴:۵", use: "پست عمودی اینستاگرام", sizes: [[1080, 1350], [1440, 1800]] },
  { w: 9, h: 16, name: "۹:۱۶", use: "استوری، ریلز، شورتز", sizes: [[1080, 1920], [720, 1280]] },
  { w: 16, h: 9, name: "۱۶:۹", use: "ویدیو، اسلاید، کاور یوتیوب", sizes: [[1280, 720], [1920, 1080], [2560, 1440], [3840, 2160]] },
  { w: 4, h: 3, name: "۴:۳", use: "عکس دوربین، تبلت، اسلاید قدیمی", sizes: [[1024, 768], [1600, 1200], [2048, 1536]] },
  { w: 3, h: 2, name: "۳:۲", use: "عکس DSLR، کارت محصول", sizes: [[1200, 800], [1800, 1200], [3000, 2000]] },
  { w: 21, h: 9, name: "۲۱:۹", use: "بنر عریض، هیروی سینمایی", sizes: [[2560, 1080], [3440, 1440]] },
  { w: 2, h: 1, name: "۲:۱", use: "بنر سایت، توییتر", sizes: [[1200, 600], [1600, 800]] },
  { w: 191, h: 100, name: "۱٫۹۱:۱", use: "تصویر اشتراک‌گذاری (Open Graph)", sizes: [[1200, 630], [1200, 628]] },
  { w: 3, h: 4, name: "۳:۴", use: "عکس عمودی موبایل، پوستر", sizes: [[1536, 2048], [1200, 1600]] },
  { w: 2, h: 3, name: "۲:۳", use: "پوستر، پین پینترست", sizes: [[1000, 1500], [1200, 1800]] },
];

/** ساده‌شدهٔ نسبت؛ اگر خیلی نزدیک یک نسبت آشنا باشه، اون رو هم برمی‌گردونه */
export function describe(w: number, h: number) {
  const W = Math.round(w);
  const H = Math.round(h);
  const g = W > 0 && H > 0 ? gcd(W, H) : 1;
  const exact: [number, number] = [W / g, H / g];
  const value = w / h;
  const near = PRESETS.reduce<Preset | null>((best, p) => {
    const d = Math.abs(p.w / p.h - value) / value;
    if (d > 0.012) return best;
    if (!best) return p;
    return d < Math.abs(best.w / best.h - value) / value ? p : best;
  }, null);
  return { exact, value, near };
}
