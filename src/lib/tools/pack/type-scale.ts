/** مقیاس تایپوگرافی پیمانه‌ای: نسبت‌های رایج و محاسبهٔ پله‌ها */

export const RATIOS: { value: number; name: string; fa: string }[] = [
  { value: 1.067, name: "Minor Second", fa: "دوم کوچک" },
  { value: 1.125, name: "Major Second", fa: "دوم بزرگ" },
  { value: 1.2, name: "Minor Third", fa: "سوم کوچک" },
  { value: 1.25, name: "Major Third", fa: "سوم بزرگ" },
  { value: 1.333, name: "Perfect Fourth", fa: "چهارم درست" },
  { value: 1.414, name: "Augmented Fourth", fa: "چهارم افزوده" },
  { value: 1.5, name: "Perfect Fifth", fa: "پنجم درست" },
  { value: 1.618, name: "Golden Ratio", fa: "نسبت طلایی" },
];

export const ROOT_PX = 16;

/** نام پله‌ها به سبک Tailwind: پایه base، بالاتر lg و xl و ۲xl… */
export function stepName(i: number) {
  if (i === 0) return "base";
  if (i === -1) return "sm";
  if (i === -2) return "xs";
  if (i < -2) return `${-i - 1}xs`;
  if (i === 1) return "lg";
  if (i === 2) return "xl";
  return `${i - 1}xl`;
}

/**
 * ارتفاع خط پیشنهادی برای متن فارسی. حروف فارسی دندانه، نقطه و کشیدگی
 * زیر خط پایه دارن، برای همین به فاصلهٔ خط بیشتری از لاتین نیاز دارن.
 * هر چی متن درشت‌تر، ضریب کمتر.
 */
export function persianLineHeight(px: number) {
  if (px <= 18) return 1.9;
  if (px <= 24) return 1.7;
  if (px <= 36) return 1.5;
  if (px <= 56) return 1.35;
  return 1.25;
}

export type Step = { i: number; name: string; px: number; rem: number; lh: number };

export function buildScale(base: number, ratio: number, up: number, down: number, round: boolean): Step[] {
  const out: Step[] = [];
  for (let i = up; i >= -down; i--) {
    let px = base * ratio ** i;
    px = round ? Math.round(px) : Math.round(px * 100) / 100;
    out.push({ i, name: stepName(i), px, rem: Math.round((px / ROOT_PX) * 1000) / 1000, lh: persianLineHeight(px) });
  }
  return out;
}

export function scaleCss(steps: Step[], unit: "px" | "rem") {
  const lines = steps.map((s) =>
    unit === "rem"
      ? `  --text-${s.name}: ${s.rem}rem; /* ${s.px}px */\n  --leading-${s.name}: ${s.lh};`
      : `  --text-${s.name}: ${s.px}px;\n  --leading-${s.name}: ${s.lh};`,
  );
  return `:root {\n${lines.join("\n")}\n}`;
}

export function scaleTailwind4(steps: Step[]) {
  const lines = steps.map((s) => `  --text-${s.name}: ${s.rem}rem;\n  --text-${s.name}--line-height: ${s.lh};`);
  return `@theme {\n${lines.join("\n")}\n}`;
}

export function scaleTailwind3(steps: Step[]) {
  const lines = steps.map((s) => `        "${s.name}": ["${s.rem}rem", { lineHeight: "${s.lh}" }],`);
  return `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      fontSize: {\n${lines.join("\n")}\n      },\n    },\n  },\n};`;
}
