/** معیارهای کنتراست WCAG 2 و پیدا کردن نزدیک‌ترین رنگ متنِ قبول‌شده */
import { contrast, hexToHsl, hslToHex } from "@/lib/tools/color";

export const CHECKS = [
  { id: "aa", label: "AA · متن معمولی", min: 4.5, note: "حداقل لازم برای متن بدنه" },
  { id: "aa-large", label: "AA · متن درشت", min: 3, note: "۲۴px به بالا، یا ۱۸٫۵px به بالا و بولد" },
  { id: "aaa", label: "AAA · متن معمولی", min: 7, note: "سطح بالاتر؛ برای متن طولانی" },
  { id: "aaa-large", label: "AAA · متن درشت", min: 4.5, note: "سطح بالاتر برای تیتر" },
  { id: "ui", label: "اجزای رابط و آیکون", min: 3, note: "مرز فیلد، آیکون، حالت فوکوس" },
] as const;

export const TARGETS = [
  { min: 4.5, label: "AA متن معمولی (۴٫۵)" },
  { min: 7, label: "AAA متن معمولی (۷)" },
  { min: 3, label: "متن درشت و اجزای رابط (۳)" },
] as const;

/** WCAG گرد کردن رو مجاز نمی‌دونه؛ برای نمایش رو به پایین می‌بُریم که ۴٫۴۹۸ «۴٫۵۰» دیده نشه */
export const shownRatio = (r: number) => (Math.floor(r * 100) / 100).toFixed(2);

/**
 * فام و اشباع رنگ متن ثابت می‌مونه و فقط روشنایی‌اش جابه‌جا می‌شه، از نزدیک به دور،
 * تا اولین رنگی که به حد لازم برسه. اگر به هیچ روشنایی‌ای نرسه null برمی‌گردونه.
 */
export function closestPassing(fg: string, bg: string, min: number): string | null {
  const hsl = hexToHsl(fg);
  if (!hsl) return null;
  for (let d = 1; d <= 100; d++) {
    const options = [hsl.l - d, hsl.l + d]
      .filter((l) => l >= 0 && l <= 100)
      .map((l) => hslToHex({ ...hsl, l }))
      .filter((hex) => contrast(hex, bg) >= min);
    if (options.length) return options.sort((a, b) => contrast(b, bg) - contrast(a, bg))[0];
  }
  return null;
}
