/**
 * استخراج رنگ‌های غالب عکس با k-means روی پیکسل‌های کوچک‌شده.
 * شروع خوشه‌ها قطعیه (دورترین نقطه)، پس یک عکس همیشه یک پالت می‌ده.
 */
import { rgbToHex } from "@/lib/tools/color";

type V = [number, number, number];

export type Swatch = { hex: string; share: number };

const d2 = (a: V, b: V) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;

/** pixels: خروجی getImageData. پیکسل‌های تقریباً شفاف کنار گذاشته می‌شن. */
export function extractPalette(pixels: Uint8ClampedArray, k: number): Swatch[] {
  const pts: V[] = [];
  for (let i = 0; i < pixels.length; i += 4) {
    if (pixels[i + 3] < 128) continue;
    pts.push([pixels[i], pixels[i + 1], pixels[i + 2]]);
  }
  if (!pts.length) return [];
  k = Math.min(k, pts.length);

  // شروع k-means++ با عدد تصادفی ثابت: نقطه‌های دورتر شانس بیشتری دارن ولی یک پیکسل تک‌افتاده کل پالت رو نمی‌گیره
  let seed = 7;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const first = pts[Math.floor(rand() * pts.length)];
  const centers: V[] = [[...first]];
  const near = pts.map((p) => d2(p, first));
  while (centers.length < k) {
    const total = near.reduce((a, b) => a + b, 0);
    if (!total) break;
    let r = rand() * total;
    let idx = 0;
    while (idx < pts.length - 1 && (r -= near[idx]) > 0) idx++;
    const c: V = [...pts[idx]];
    centers.push(c);
    for (let i = 0; i < pts.length; i++) near[i] = Math.min(near[i], d2(pts[i], c));
  }

  const assign = new Int32Array(pts.length);
  for (let iter = 0; iter < 12; iter++) {
    const sum = centers.map(() => [0, 0, 0, 0]);
    for (let i = 0; i < pts.length; i++) {
      let best = 0;
      let bd = Infinity;
      for (let j = 0; j < centers.length; j++) {
        const d = d2(pts[i], centers[j]);
        if (d < bd) {
          bd = d;
          best = j;
        }
      }
      assign[i] = best;
      const s = sum[best];
      s[0] += pts[i][0];
      s[1] += pts[i][1];
      s[2] += pts[i][2];
      s[3]++;
    }
    let moved = 0;
    centers.forEach((c, j) => {
      const s = sum[j];
      if (!s[3]) return;
      const n: V = [s[0] / s[3], s[1] / s[3], s[2] / s[3]];
      moved += d2(n, c);
      centers[j] = n;
    });
    if (moved < 1) break;
  }

  const counts = new Array(centers.length).fill(0);
  for (let i = 0; i < pts.length; i++) counts[assign[i]]++;

  return centers
    .map((c, j) => ({ hex: rgbToHex(c.map((v) => Math.round(v)) as V), share: counts[j] / pts.length }))
    .filter((s) => s.share > 0)
    .sort((a, b) => b.share - a.share);
}

export type ExportId = "css" | "tailwind" | "json" | "list";

export const EXPORTS: { id: ExportId; label: string }[] = [
  { id: "css", label: "CSS" },
  { id: "tailwind", label: "Tailwind" },
  { id: "json", label: "JSON" },
  { id: "list", label: "فهرست HEX" },
];

export function exportPalette(swatches: Swatch[], id: ExportId) {
  const hexes = swatches.map((s) => s.hex);
  switch (id) {
    case "css":
      return `:root {\n${hexes.map((h, i) => `  --color-${i + 1}: ${h};`).join("\n")}\n}`;
    case "tailwind":
      return `@theme {\n${hexes.map((h, i) => `  --color-brand-${i + 1}: ${h};`).join("\n")}\n}`;
    case "json":
      return JSON.stringify(hexes, null, 2);
    case "list":
      return hexes.join("\n");
  }
}
