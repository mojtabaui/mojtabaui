/*
 * پایهٔ مشترکِ تصویرهای کارت دوره.
 *
 * هر دوره یک «سوژه» داره که در همهٔ سبک‌ها تکرار می‌شه تا دوره در هر لباسی
 * شناخته بشه: UI قلمِ پن‌تول، UX ذره‌بینِ تحقیق، پرتفولیو قابِ اثر،
 * پروتوتایپ نشانگرِ کلیک، پرامپت تا پروداکت ستارهٔ AI.
 *
 * بومِ همهٔ سبک‌ها ۳۰۰ در ۳۰۰ـه و با meet جا می‌گیره، پس سوژه هیچ‌وقت برش
 * نمی‌خوره. پس‌زمینه از لبهٔ بوم بیرون زده (BLEED) تا نوارِ خالیِ دو طرفِ
 * بوم، وقتی قاب پهن‌تر یا بلندتر از مربعه، هم رنگ و بافت داشته باشه.
 */

export type Kind = "ui" | "ux" | "portfolio" | "prototype" | "p2p";

export function artKind(slug: string): Kind {
  if (slug.startsWith("ui")) return "ui";
  if (slug.startsWith("ux")) return "ux";
  if (slug === "portfolio") return "portfolio";
  if (slug === "prototype") return "prototype";
  return "p2p";
}

/** نسخهٔ بی‌نهایتِ هر دوره با نسخهٔ ویدیویی‌اش هم‌خانواده‌ست ولی یکی نیست */
export const isInfinity = (slug: string) => slug.endsWith("-infinity");

export const PALETTE: Record<Kind, { acc: string; deep: string; light: string; tint: string; wash: string; pop: string }> = {
  ui: { acc: "#7c5cfc", deep: "#4b2fd6", light: "#b9a4ff", tint: "#ddd2ff", wash: "#f1ecff", pop: "#ffd23f" },
  ux: { acc: "#2f7bf6", deep: "#1650c4", light: "#8ec1ff", tint: "#cfe1ff", wash: "#e8f1ff", pop: "#ffd23f" },
  portfolio: { acc: "#12996a", deep: "#0a6b4a", light: "#7fe0b6", tint: "#c8eedc", wash: "#e4f8ee", pop: "#ffd23f" },
  prototype: { acc: "#e97f17", deep: "#b85500", light: "#ffc978", tint: "#ffe1b5", wash: "#fff2de", pop: "#7c5cfc" },
  p2p: { acc: "#dd5238", deep: "#a8301b", light: "#ffa58f", tint: "#fbd5ca", wash: "#fdece6", pop: "#ffd23f" },
};

export const INK = "#1a1714";
export const PAPER = "#f3ede3";

/** مستطیلی که از چهار طرف بوم بیرون می‌زنه */
export const BLEED = { x: -500, y: -500, width: 1300, height: 1300 } as const;

/** شمارهٔ هر دوره در مجموعه، برای برچسب‌های پوستری */
export const ISSUE: Record<Kind, string> = { ui: "01", ux: "02", portfolio: "03", prototype: "04", p2p: "05" };
export const ISSUE_FA: Record<Kind, string> = { ui: "۰۱", ux: "۰۲", portfolio: "۰۳", prototype: "۰۴", p2p: "۰۵" };
export const SUBJECT_EN: Record<Kind, string> = {
  ui: "UI DESIGN",
  ux: "UX DESIGN",
  portfolio: "PORTFOLIO",
  prototype: "PROTOTYPE",
  p2p: "PROMPT TO PRODUCT",
};

export const FONT_FA = "var(--font-meem), Tahoma, sans-serif";
export const FONT_EN = "var(--font-space-grotesk), 'Space Grotesk', 'Segoe UI', Arial, sans-serif";

/* ── هندسهٔ سوژه‌ها، در مختصاتِ محلیِ هر شکل ── */

/** نوکِ قلمِ پن‌تول: نوک در (0,64)، یقه بالای بدنه */
export const NIB = "M0 64 L-34 2 L-22 -34 L22 -34 L34 2 Z";
export const NIB_RIGHT = "M0 64 L0 -34 L22 -34 L34 2 Z";
export const NIB_COLLAR = { x: -27, y: -60, width: 54, height: 21, rx: 4 };

/** نشانگرِ موس: نوک در (0,0) */
export const CURSOR = "M0 0 L0 80 L20 62 L34 94 L49 87 L35 56 L60 56 Z";
export const CURSOR_LEFT = "M0 0 L0 80 L20 62 L28 59 Z";
export const CURSOR_RIGHT = "M0 0 L28 59 L35 56 L60 56 Z";
export const CURSOR_TAIL_L = "M20 62 L34 94 L41.5 90.5 L28 59 Z";
export const CURSOR_TAIL_R = "M28 59 L41.5 90.5 L49 87 L35 56 Z";

/** ستارهٔ چهارپَر با شعاعِ R و کمرِ r، به‌صورت هشت وجه (برای نورپردازی) */
export function starFacets(R: number, r: number) {
  const k = r * Math.SQRT1_2;
  const tips = [
    [0, -R],
    [R, 0],
    [0, R],
    [-R, 0],
  ];
  const waists = [
    [k, -k],
    [k, k],
    [-k, k],
    [-k, -k],
  ];
  const facets: { d: string; side: number }[] = [];
  tips.forEach(([tx, ty], i) => {
    const [ax, ay] = waists[(i + 3) % 4];
    const [bx, by] = waists[i];
    facets.push({ d: `M0 0 L${ax} ${ay} L${tx} ${ty} Z`, side: i * 2 });
    facets.push({ d: `M0 0 L${tx} ${ty} L${bx} ${by} Z`, side: i * 2 + 1 });
  });
  return facets;
}

export function starPath(R: number, r: number) {
  const k = r * Math.SQRT1_2;
  return `M0 ${-R} L${k} ${-k} L${R} 0 L${k} ${k} L0 ${R} L${-k} ${k} L${-R} 0 L${-k} ${-k} Z`;
}

/** ستاره‌ی ریزِ چهارپَرِ منحنی */
export const sparkle = (x: number, y: number, s: number) =>
  `M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z`;

/** ستارهٔ انفجاریِ کمیک با n پَر */
export function burst(cx: number, cy: number, R: number, r: number, n: number, jitter = 0) {
  return (
    Array.from({ length: n * 2 }, (_, i) => {
      const a = (Math.PI / n) * i - Math.PI / 2;
      const rad = i % 2 ? r : R - (i % 4 === 0 ? jitter : 0);
      return `${i ? "L" : "M"}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)}`;
    }).join(" ") + "Z"
  );
}

/** پرتوهای خورشیدی از مرکز، برای پس‌زمینهٔ کمیک */
export function rays(cx: number, cy: number, n: number, len = 900) {
  return Array.from({ length: n }, (_, i) => {
    const a0 = ((Math.PI * 2) / n) * i;
    const a1 = a0 + Math.PI / n;
    return `M${cx} ${cy} L${(cx + Math.cos(a0) * len).toFixed(0)} ${(cy + Math.sin(a0) * len).toFixed(0)} L${(cx + Math.cos(a1) * len).toFixed(0)} ${(cy + Math.sin(a1) * len).toFixed(0)}Z`;
  }).join(" ");
}

/** مسیرِ نمادِ بی‌نهایت، به مرکزِ (0,0) و پهنای 2w */
export const infinityPath = (w: number, h: number) =>
  `M0 0 C${w * 0.35} ${-h} ${w} ${-h} ${w} 0 C${w} ${h} ${w * 0.35} ${h} 0 0 C${-w * 0.35} ${-h} ${-w} ${-h} ${-w} 0 C${-w} ${h} ${-w * 0.35} ${h} 0 0Z`;
