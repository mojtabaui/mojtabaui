/** ساخت گرادینت CSS: خطی، دایره‌ای و مخروطی، با میان‌یابی اختیاری در OKLCH */

export type GradientType = "linear" | "radial" | "conic";
export type Stop = { id: number; color: string; pos: number };
export type Gradient = { type: GradientType; angle: number; stops: Stop[]; oklch: boolean };

export const TYPES: { id: GradientType; label: string }[] = [
  { id: "linear", label: "خطی" },
  { id: "radial", label: "دایره‌ای" },
  { id: "conic", label: "مخروطی" },
];

export function gradientCss(g: Gradient) {
  const stops = [...g.stops]
    .sort((a, b) => a.pos - b.pos)
    .map((s) => `${s.color} ${s.pos}%`)
    .join(", ");
  const space = g.oklch ? "in oklch" : "";
  switch (g.type) {
    case "linear":
      return `linear-gradient(${[space, `${g.angle}deg`].filter(Boolean).join(" ")}, ${stops})`;
    case "radial":
      return `radial-gradient(${["circle at center", space].filter(Boolean).join(" ")}, ${stops})`;
    case "conic":
      return `conic-gradient(${[`from ${g.angle}deg at center`, space].filter(Boolean).join(" ")}, ${stops})`;
  }
}

/** برای مرورگرهایی که «in oklch» رو نمی‌شناسن یک خط پشتیبان بدون اون می‌ذاریم */
export function gradientCode(g: Gradient) {
  const main = `background: ${gradientCss(g)};`;
  return g.oklch ? `background: ${gradientCss({ ...g, oklch: false })};\n${main}` : main;
}

/** کلاس دلخواه تیلویند: فاصله‌ها با _ عوض می‌شن */
export const tailwindClass = (g: Gradient) => `bg-[${gradientCss(g).replace(/, /g, ",").replace(/ /g, "_")}]`;

let nextId = 100;
export const newStopId = () => ++nextId;

const s = (color: string, pos: number, id: number): Stop => ({ id, color, pos });

export const PRESETS: { name: string; g: Gradient }[] = [
  { name: "بنفش ملینا", g: { type: "linear", angle: 135, oklch: true, stops: [s("#7C5CFC", 0, 1), s("#F2B134", 100, 2)] } },
  { name: "غروب", g: { type: "linear", angle: 160, oklch: true, stops: [s("#FF5F6D", 0, 1), s("#FFC371", 100, 2)] } },
  { name: "اقیانوس", g: { type: "linear", angle: 120, oklch: true, stops: [s("#2CA6A4", 0, 1), s("#1E3A8A", 100, 2)] } },
  { name: "نعناع", g: { type: "linear", angle: 90, oklch: false, stops: [s("#D4FC79", 0, 1), s("#96E6A1", 100, 2)] } },
  { name: "شب", g: { type: "linear", angle: 180, oklch: false, stops: [s("#1A1714", 0, 1), s("#3B2F63", 60, 2), s("#7C5CFC", 100, 3)] } },
  { name: "هاله", g: { type: "radial", angle: 0, oklch: true, stops: [s("#EFE9FF", 0, 1), s("#A48CFF", 55, 2), s("#1A1714", 100, 3)] } },
  { name: "رنگین‌کمان", g: { type: "conic", angle: 0, oklch: false, stops: [s("#FF4D4D", 0, 1), s("#F2B134", 25, 2), s("#2CA6A4", 50, 3), s("#7C5CFC", 75, 4), s("#FF4D4D", 100, 5)] } },
  { name: "کاغذی", g: { type: "linear", angle: 180, oklch: false, stops: [s("#FAF6F1", 0, 1), s("#F3EEE6", 100, 2)] } },
];
