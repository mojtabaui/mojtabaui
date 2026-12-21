import { useId, type CSSProperties, type ReactNode } from "react";
import { sparkle } from "@/components/course-cards/art/shared";

/**
 * تصویرهای یلدا به همون سبکِ ریسوگرافِ کارتِ دوره‌ها: مرکبِ تخت، بافتِ
 * دانه‌دانه، ترامِ نقطه‌ای و لایهٔ دوم که کمی از جاش دررفته.
 *
 * شش سوژه داریم تا تکراری نشه: انار، انارِ نیمه، قاچِ هندوانه، ماهِ شب
 * یلدا، دیوانِ حافظ و دانه‌های ریخته. هر سوژه روی سه زمینه می‌شینه:
 *   paper: کاغذِ کرم، مرکب‌ها روی هم multiply می‌شن (مثل کارتِ دوره)
 *   red:   زمینهٔ قرمزِ انار؛ شکل‌ها کرم‌ان و سایه آلویی
 *   dark:  بخش‌های تیرهٔ سایت
 *
 * همه تزئینی‌ان (aria-hidden) و هیچ اطلاعاتی توشون نیست.
 */

export type Ground = "paper" | "red" | "dark";
export type YaldaKind = "pom" | "half" | "melon" | "moon" | "book" | "seeds";

export const YALDA = {
  red: "#cf2347",
  paper: "#f6efe2",
  ink: "#1a1714",
  violet: "#5d3dff",
  yellow: "#ffd23f",
} as const;

type Tone = { body: string; shade: string; knock: string; pop: string; page: string; verse: string; mul: boolean };

const TONE: Record<Ground, Tone> = {
  paper: { body: "#f03e5a", shade: "#5d3dff", knock: "#f6efe2", pop: "#ffbe0b", page: "#f6efe2", verse: "#f03e5a", mul: true },
  red: { body: "#f6efe2", shade: "#4a0d33", knock: "#cf2347", pop: "#ffd23f", page: "#f6efe2", verse: "#cf2347", mul: false },
  dark: { body: "#ff4a6b", shade: "#8f73ff", knock: "#f6efe2", pop: "#ffd23f", page: "#f6efe2", verse: "#ff4a6b", mul: false },
};

/** شناسهٔ یکتا برای pattern و filter؛ useId سروری و کلاینتی یکیه */
function useUid(p: string) {
  return p + useId().replace(/[^a-zA-Z0-9_-]/g, "");
}

/* دانهٔ انار: قطره‌ای که نوکش رو به مرکزه (محورِ x منفی) */
const SEED = "M-10 0 C-4 -8 8 -8 9 0 C8 8 -4 8 -10 0Z";

/** جای دانه‌های انارِ نیمه: شش حجره، هر کدوم سه ردیف */
const HALF_SEEDS: { x: number; y: number; rot: number }[] = (() => {
  const out: { x: number; y: number; rot: number }[] = [];
  const rows: [number, number[]][] = [
    [21, [0]],
    [41, [-10, 10]],
    [60, [-17.5, 0, 17.5]],
  ];
  for (let ch = 0; ch < 6; ch++) {
    const base = ch * 60 - 90;
    for (const [dist, offs] of rows)
      for (const o of offs) {
        const deg = base + o;
        const a = (deg * Math.PI) / 180;
        out.push({
          x: +(100 + Math.cos(a) * dist).toFixed(1),
          y: +(106 + Math.sin(a) * dist).toFixed(1),
          rot: +deg.toFixed(1),
        });
      }
  }
  return out;
})();

const POM_BODY = "M100 50 C60 50 28 78 28 118 C28 158 60 186 100 186 C140 186 172 158 172 118 C172 78 140 50 100 50Z";
const POM_CROWN = "M80 58 L70 22 L88 37 L100 14 L112 37 L130 22 L120 58Z";

/** انارِ تک‌رنگ و خیلی کوچیک برای کنارِ متن (ربان و نوارِ متحرک) */
export function PomGlyph({ size = 14, color = "currentColor", className }: { size?: number; color?: string; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="20 8 160 184" aria-hidden="true" focusable="false" className={className}>
      <path d={POM_BODY} fill={color} />
      <path d={POM_CROWN} fill={color} />
    </svg>
  );
}

export function YaldaArt({
  kind,
  ground = "paper",
  size = 120,
  grain = true,
  className,
  style,
}: {
  kind: YaldaKind;
  ground?: Ground;
  size?: number;
  /** بافتِ دانه‌دانهٔ مرکب؛ برای اندازه‌های خیلی ریز خاموشش کن */
  grain?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const id = useUid("y");
  const t = TONE[ground];
  const dots = `url(#${id}d)`;
  const ink: CSSProperties = t.mul ? { mixBlendMode: "multiply" } : {};
  // بافتِ مرکب با کلاس و فقط روی دسکتاپ اعمال می‌شه (پایینِ همین فایل، تگِ style)
  const f = grain ? `${id}i` : undefined;
  // لایهٔ دوم مثل چاپِ واقعی دقیق روی لایهٔ اول نمی‌افته
  const off = "translate(3 -2.5)";

  let art: ReactNode;
  switch (kind) {
    case "pom":
      art = (
        <>
          <g style={ink} className={f}>
            <path d={POM_BODY} fill={t.body} />
            <path d={POM_CROWN} fill={t.body} />
          </g>
          <g style={ink} className={f} transform={off}>
            <path d="M172 118 C172 158 140 186 100 186 C76 186 55 176 42 160 C86 176 146 150 152 78 C165 90 172 103 172 118Z" fill={dots} />
            <path d="M122 46 C134 12 170 8 190 22 C180 54 146 62 122 46Z" fill={t.shade} />
          </g>
          <path d="M50 114 C52 94 64 78 82 70" fill="none" stroke={t.knock} strokeWidth="8" strokeLinecap="round" />
          <circle cx="49" cy="134" r="4.5" fill={t.knock} />
          <path d="M132 44 C148 32 166 26 182 25" fill="none" stroke={t.knock} strokeWidth="3" strokeLinecap="round" />
        </>
      );
      break;

    case "half":
      art = (
        <>
          <g style={ink} className={f}>
            <path d="M84 32 L78 6 L92 19 L100 4 L108 19 L122 6 L116 32Z" fill={t.body} />
            <circle cx="100" cy="106" r="86" fill={t.body} />
          </g>
          <circle cx="100" cy="106" r="73" fill={t.knock} />
          <g style={ink} className={f}>
            {HALF_SEEDS.map((s, i) => (
              <path key={i} d={SEED} transform={`translate(${s.x} ${s.y}) rotate(${s.rot}) scale(.9)`} fill={t.body} />
            ))}
          </g>
          <g style={ink} className={f} transform={off}>
            <path d="M100 33 A73 73 0 0 1 100 179 A95 95 0 0 0 100 33Z" fill={dots} />
            <circle cx="100" cy="106" r="86" fill="none" stroke={t.shade} strokeWidth="3" />
          </g>
        </>
      );
      break;

    case "melon":
      art = (
        <g transform="rotate(-18 100 100) translate(0 22)">
          <g style={ink} className={f}>
            <path d="M36 78 A64 64 0 0 0 164 78Z" fill={t.body} />
          </g>
          <g style={ink} className={f} transform={off}>
            <path d="M16 78 A84 84 0 0 0 184 78 L171 78 A71 71 0 0 1 29 78Z" fill={t.shade} />
            <path d="M36 78 A64 64 0 0 0 164 78 L142 78 A42 42 0 0 1 58 78Z" fill={dots} />
          </g>
          {[
            [76, 92, 60],
            [100, 98, 90],
            [124, 92, 120],
            [88, 116, 75],
            [112, 116, 105],
          ].map(([x, y, r]) => (
            <path key={`${x}-${y}`} d={SEED} transform={`translate(${x} ${y}) rotate(${r}) scale(.5)`} fill={t.knock} />
          ))}
        </g>
      );
      break;

    case "moon":
      art = (
        <>
          <mask id={`${id}m`}>
            <rect width="200" height="200" fill="#000" />
            <circle cx="94" cy="106" r="68" fill="#fff" />
            <circle cx="124" cy="86" r="58" fill="#000" />
          </mask>
          <g style={ink} className={f} transform={off}>
            <circle cx="112" cy="100" r="78" fill={dots} opacity=".85" />
          </g>
          <g style={ink} className={f}>
            <rect width="200" height="200" fill={t.pop} mask={`url(#${id}m)`} />
          </g>
          <g style={ink} className={f}>
            <path d={sparkle(138, 78, 22)} fill={t.body} />
            <path d={sparkle(170, 128, 11)} fill={t.body} />
            <path d={sparkle(110, 36, 9)} fill={t.pop} />
          </g>
        </>
      );
      break;

    case "book":
      art = (
        <>
          <g style={ink} className={f} transform={off}>
            <circle cx="100" cy="96" r="80" fill={dots} opacity=".8" />
          </g>
          <path d="M100 66 C82 52 50 50 22 60 V156 C50 146 82 148 100 160Z" fill={t.page} />
          <path d="M100 66 C118 52 150 50 178 60 V156 C150 146 118 148 100 160Z" fill={t.page} />
          <g fill="none" stroke={t.shade} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" style={ink} className={f}>
            <path d="M100 66 C82 52 50 50 22 60 V156 C50 146 82 148 100 160Z" />
            <path d="M100 66 C118 52 150 50 178 60 V156 C150 146 118 148 100 160Z" />
          </g>
          {/* بیت‌های دو مصرعی، مثلِ صفحهٔ دیوان */}
          <g fill="none" stroke={t.verse} strokeWidth="4.5" strokeLinecap="round" style={ink}>
            <path d="M34 82 H56 M66 80 H88 M34 100 H56 M66 98 H88 M34 118 H56 M66 116 H88 M34 136 H56 M66 134 H88" />
            <path d="M112 80 H134 M144 82 H166 M112 98 H134 M144 100 H166 M112 116 H134 M144 118 H166 M112 134 H134 M144 136 H166" />
          </g>
          <path d="M100 156 V190 L91 181" fill="none" stroke={t.pop} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d={sparkle(160, 30, 16)} fill={t.pop} />
        </>
      );
      break;

    case "seeds":
      art = (
        <>
          <g style={ink} className={f}>
            {[
              [40, 44, -30, 1.5],
              [104, 30, 20, 1.2],
              [160, 60, 70, 1.5],
              [70, 104, 110, 1.3],
              [136, 118, -50, 1.6],
              [44, 160, 10, 1.2],
              [108, 170, 140, 1.4],
            ].map(([x, y, r, s]) => (
              <path key={`${x}-${y}`} d={SEED} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={t.body} />
            ))}
          </g>
          <g style={ink} className={f} transform={off}>
            {[
              [160, 60, 70, 1.5],
              [70, 104, 110, 1.3],
              [164, 156, 40, 1.3],
            ].map(([x, y, r, s]) => (
              <path key={`${x}-${y}`} d={SEED} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={dots} />
            ))}
          </g>
        </>
      );
      break;
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      overflow="visible"
      aria-hidden="true"
      focusable="false"
      direction="ltr"
      className={className}
      style={style}
    >
      <defs>
        <pattern id={`${id}d`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <circle cx="3.5" cy="3.5" r="2.2" fill={t.shade} />
        </pattern>
        {/* فیلترِ بافت روی گوشی خاموشه: feTurbulence روی iOS حافظهٔ زیادی می‌بره و
            بخش‌های صفحه خالی رندر می‌شن. شکل و ترام و رنگ همون می‌مونه. */}
        {grain && <style dangerouslySetInnerHTML={{ __html: `@media (min-width:1024px) and (pointer:fine){.${id}i{filter:url(#${id}g)}}` }} />}
        {grain && (
          <filter id={`${id}g`} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="4" result="n" />
            <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 2.45" result="m" />
            <feComposite in="SourceGraphic" in2="m" operator="in" />
          </filter>
        )}
      </defs>
      {art}
    </svg>
  );
}

/**
 * برچسبِ کمپین: نوارِ دم‌چلچله‌ای با مرکبِ تخت و سایهٔ «دررفتهٔ» چاپ،
 * مثل دکمهٔ کارتِ دوره. متن توی children میاد.
 */
export function YaldaRibbon({
  children,
  className = "",
  tone = "red",
}: {
  children: ReactNode;
  className?: string;
  tone?: "red" | "paper" | "ink";
}) {
  const c = {
    red: { bg: YALDA.red, fg: YALDA.paper, sh: YALDA.violet },
    paper: { bg: YALDA.paper, fg: YALDA.red, sh: YALDA.ink },
    ink: { bg: YALDA.ink, fg: YALDA.paper, sh: YALDA.red },
  }[tone];
  return (
    <span className={`inline-flex ${className}`} style={{ filter: `drop-shadow(2.5px -2.5px 0 ${c.sh})` }}>
      <span
        className="inline-flex items-center gap-1.5 whitespace-nowrap px-5 py-1 font-body text-[12px] font-black leading-5 [clip-path:polygon(0_0,100%_0,calc(100%-9px)_50%,100%_100%,0_100%,9px_50%)]"
        style={{ background: c.bg, color: c.fg }}
      >
        <PomGlyph size={13} className="shrink-0" />
        <span>{children}</span>
      </span>
    </span>
  );
}

/**
 * آویزها: چند سوژه که با نخ از لبهٔ بالای بخش آویزونن و آروم تاب می‌خورن.
 * کلاً توی فاصلهٔ خالیِ بالای بخش (py-24) جا می‌شن و روی متن نمیان.
 * بخشِ پدر باید relative و overflow-hidden باشه.
 */
export function YaldaHangers({
  ground,
  items,
  side = "end",
  className = "",
}: {
  ground: Ground;
  /** [سوژه، طولِ نخ، اندازه] */
  items: [YaldaKind, number, number][];
  side?: "start" | "end";
  className?: string;
}) {
  const line = ground === "paper" ? "rgba(26,23,20,.55)" : "rgba(246,239,226,.6)";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 z-0 mx-auto flex max-w-7xl items-start gap-5 px-6 sm:gap-8 sm:px-10 ${
        side === "end" ? "justify-end" : "justify-start"
      } ${className}`}
    >
      {items.map(([kind, string, size], i) => (
        <div
          key={`${kind}-${i}`}
          className={`yalda-sway flex-col items-center ${i > 2 ? "hidden sm:flex" : "flex"}`}
          style={{ animationDelay: `${(i * 0.7) % 2.8}s`, transformOrigin: "50% 0" }}
        >
          <span style={{ width: 1.5, height: string, background: line }} />
          <YaldaArt kind={kind} ground={ground} size={size} />
        </div>
      ))}
    </div>
  );
}

/**
 * نوارِ متحرک: یک نوارِ چسبِ مشکی که متنِ کمپین روش رد می‌شه. متن تکراریه
 * و تزئینی (aria-hidden)؛ همین اطلاعات توی متنِ خودِ بخش هم هست. با «کاهش
 * حرکت» می‌ایسته ولی متن سر جاش دیده می‌شه.
 */
export function YaldaTicker({ words, className = "" }: { words: string[]; className?: string }) {
  const run = (k: string) => (
    <span key={k} className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={i} className="flex items-center gap-4 pe-4">
          <span dir="auto">{w}</span>
          {i % 2 ? (
            <PomGlyph size={15} color={YALDA.red} />
          ) : (
            <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden="true">
              <path d={sparkle(10, 10, 10)} fill={YALDA.yellow} />
            </svg>
          )}
        </span>
      ))}
    </span>
  );
  return (
    <div aria-hidden="true" className={`pointer-events-none overflow-hidden bg-[#1a1714] py-2.5 text-[#f6efe2] ${className}`} dir="ltr">
      <div className="yalda-marquee flex w-max whitespace-nowrap font-body text-[13px] font-extrabold">
        {["a", "b", "c", "d"].map(run)}
      </div>
    </div>
  );
}
