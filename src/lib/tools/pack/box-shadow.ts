/** ساخت سایهٔ CSS چندلایه و پیش‌فرض‌های آماده */
import { parseHex } from "@/lib/tools/color";

export type Layer = {
  id: number;
  x: number;
  y: number;
  blur: number;
  spread: number;
  color: string;
  /** ۰ تا ۱۰۰ */
  opacity: number;
  inset: boolean;
};

let nextId = 100;
export const newLayerId = () => ++nextId;

const rgba = (hex: string, opacity: number) => {
  const rgb = parseHex(hex) ?? [0, 0, 0];
  return `rgb(${rgb.join(" ")} / ${Number((opacity / 100).toFixed(2))})`;
};

export const layerCss = (l: Layer) =>
  `${l.inset ? "inset " : ""}${l.x}px ${l.y}px ${l.blur}px ${l.spread}px ${rgba(l.color, l.opacity)}`;

export const shadowCss = (layers: Layer[]) => (layers.length ? layers.map(layerCss).join(",\n    ") : "none");

export const shadowCode = (layers: Layer[]) => `box-shadow: ${shadowCss(layers)};`;

export const tailwindClass = (layers: Layer[]) =>
  !layers.length ? "shadow-none" : `shadow-[${layers.map(layerCss).join(",").replace(/ \/ /g, "/").replace(/ /g, "_")}]`;

const L = (x: number, y: number, blur: number, spread: number, opacity: number, color = "#1A1714", inset = false, id = 0): Layer => ({
  id,
  x,
  y,
  blur,
  spread,
  color,
  opacity,
  inset,
});

const withIds = (layers: Layer[]) => layers.map((l, i) => ({ ...l, id: i + 1 }));

export const PRESETS: { name: string; hint: string; layers: Layer[] }[] = [
  {
    name: "نرم و لایه‌ای",
    hint: "چند لایهٔ کم‌رنگ روی هم، مثل نور واقعی",
    layers: withIds([L(0, 1, 2, 0, 6), L(0, 4, 8, -2, 8), L(0, 12, 24, -6, 12), L(0, 24, 48, -12, 14)]),
  },
  { name: "کارت ساده", hint: "برای کارت روی پس‌زمینهٔ روشن", layers: withIds([L(0, 1, 3, 0, 10), L(0, 1, 2, -1, 10)]) },
  { name: "شناور", hint: "برای مودال و منوی بازشو", layers: withIds([L(0, 20, 25, -5, 10), L(0, 8, 10, -6, 10)]) },
  { name: "عمیق", hint: "برای هیرو و تصویر شاخص", layers: withIds([L(0, 40, 80, -30, 45)]) },
  { name: "رنگی", hint: "سایه به رنگ خود دکمه", layers: withIds([L(0, 10, 30, -8, 55, "#7C5CFC")]) },
  { name: "سخت (بروتالیست)", hint: "بدون محوشدگی، با جابه‌جایی", layers: withIds([L(6, 6, 0, 0, 100)]) },
  { name: "داخلی", hint: "برای فیلد و دکمهٔ فشرده‌شده", layers: withIds([L(0, 2, 4, 0, 12, "#1A1714", true)]) },
  {
    name: "نئومورفیسم",
    hint: "روی پس‌زمینهٔ هم‌رنگ کارت",
    layers: withIds([L(8, 8, 16, 0, 18), L(-8, -8, 16, 0, 90, "#FFFFFF")]),
  },
];
