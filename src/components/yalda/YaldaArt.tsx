import { useId, type CSSProperties, type ReactNode } from "react";

/**
 * تصویرهای یلدا: انار کامل، انار نیمه‌شده با دانه‌ها، ربان انار و گِرلند.
 * همه SVG و بدون وابستگی‌ان، سروری هم کلاینتی کار می‌کنن و تزئینی‌ان
 * (aria-hidden)؛ هیچ متنی توشون نیست که برای خواننده لازم باشه.
 *
 * رنگ‌ها: انار #c8143a، شرابی #6d0f26، برگ #3f7d3a، طلایی #e8b04b.
 */

export const YALDA = {
  red: "#c8143a",
  deep: "#6d0f26",
  wine: "#3b0a16",
  leaf: "#3f7d3a",
  gold: "#e8b04b",
  cream: "#fff3e3",
} as const;

/** شناسهٔ یکتا برای gradientها؛ چند انار توی یک صفحه نباید روی هم بیفتن.
    useId سروری و کلاینتی یکیه، پس hydration به‌هم نمی‌خوره. */
function useUid(p: string) {
  return p + useId().replace(/[^a-zA-Z0-9_-]/g, "");
}

/** انار کامل با تاج و برگ */
export function Pomegranate({
  size = 96,
  leaf = true,
  className,
  style,
}: {
  size?: number;
  leaf?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const g = useUid("pg");
  const h = useUid("ph");
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" focusable="false" className={className} style={style}>
      <defs>
        <radialGradient id={g} cx="38%" cy="32%" r="78%">
          <stop offset="0" stopColor="#f0506c" />
          <stop offset=".45" stopColor={YALDA.red} />
          <stop offset="1" stopColor={YALDA.deep} />
        </radialGradient>
        <radialGradient id={h} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff" stopOpacity=".75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {leaf && (
        <path d="M70 26c12-14 30-14 40-6-8 14-26 18-40 6z" fill={YALDA.leaf} />
      )}
      {/* سایه */}
      <ellipse cx="60" cy="112" rx="30" ry="5" fill="#3b0a16" opacity=".18" />
      {/* تنه: کمی پهن‌تر از دایره، مثل انار واقعی */}
      <path
        d="M60 22c-8 0-14 4-24 8C20 36 12 52 12 70c0 24 20 40 48 40s48-16 48-40c0-18-8-34-24-40-10-4-16-8-24-8z"
        fill={`url(#${g})`}
      />
      {/* تاج */}
      <path d="M46 24l5-12 6 8 3-10 3 10 6-8 5 12c-4 3-8 4-14 4s-10-1-14-4z" fill={YALDA.deep} />
      <path d="M52 22l3-6 5 5 5-5 3 6c-3 2-5 2-8 2s-5 0-8-2z" fill={YALDA.red} />
      {/* برق */}
      <ellipse cx="42" cy="56" rx="14" ry="20" fill={`url(#${h})`} transform="rotate(24 42 56)" />
      <path d="M26 78c4 16 16 24 32 25" stroke="#3b0a16" strokeOpacity=".25" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** موقعیت دانه‌های انارِ نیمه‌شده: پنج حجره، هر کدوم چند دانه، یک‌بار حساب می‌شه */
const SEEDS: { x: number; y: number; r: number; rot: number }[] = (() => {
  const out: { x: number; y: number; r: number; rot: number }[] = [];
  const cx = 60;
  const cy = 62;
  for (let ch = 0; ch < 5; ch++) {
    const base = (ch / 5) * Math.PI * 2 - Math.PI / 2;
    for (const [dist, off] of [
      [14, -0.2],
      [14, 0.2],
      [26, -0.26],
      [26, 0],
      [26, 0.26],
      [38, -0.2],
      [38, 0.08],
      [38, 0.3],
    ]) {
      const a = base + off * (30 / dist);
      out.push({
        x: cx + Math.cos(a) * dist,
        y: cy + Math.sin(a) * dist,
        r: 6.2 - dist / 14,
        rot: (a * 180) / Math.PI,
      });
    }
  }
  return out;
})();

/** انار برش‌خورده؛ دانه‌ها برق دارن */
export function PomegranateHalf({
  size = 120,
  className,
  style,
}: {
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const rim = useUid("pr");
  const seed = useUid("ps");
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" focusable="false" className={className} style={style}>
      <defs>
        <radialGradient id={rim} cx="50%" cy="50%" r="52%">
          <stop offset=".82" stopColor="#d8244a" />
          <stop offset="1" stopColor={YALDA.deep} />
        </radialGradient>
        <radialGradient id={seed} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ff7a92" />
          <stop offset=".5" stopColor="#d3173f" />
          <stop offset="1" stopColor="#8d0f2c" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="62" r="54" fill={`url(#${rim})`} />
      <circle cx="60" cy="62" r="48" fill="#f7dcc5" />
      {/* پرده‌های سفیدِ بین حجره‌ها */}
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2 + Math.PI / 5;
        return (
          <line
            key={i}
            x1="60"
            y1="62"
            x2={60 + Math.cos(a) * 47}
            y2={62 + Math.sin(a) * 47}
            stroke="#fff3e3"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="60" cy="62" r="6" fill="#fff3e3" />
      {SEEDS.map((s, i) => (
        <g key={i} transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${s.rot.toFixed(0)})`}>
          <ellipse rx={s.r * 1.08} ry={s.r * 0.82} fill={`url(#${seed})`} />
          <ellipse cx={-s.r * 0.3} cy={-s.r * 0.28} rx={s.r * 0.3} ry={s.r * 0.18} fill="#fff" opacity=".7" />
        </g>
      ))}
    </svg>
  );
}

/** چند دانهٔ انار که ریخته‌ان؛ برای پر کردن گوشه‌ها */
export function Seeds({ size = 80, className, style }: { size?: number; className?: string; style?: CSSProperties }) {
  const seed = useUid("sd");
  const pts: [number, number, number, number][] = [
    [18, 22, 7, -20],
    [44, 14, 6, 30],
    [68, 30, 7.5, 10],
    [30, 48, 6.5, 50],
    [56, 58, 7, -35],
    [14, 70, 6, 15],
    [76, 70, 6.5, 70],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 90 90" aria-hidden="true" focusable="false" className={className} style={style}>
      <defs>
        <radialGradient id={seed} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ff7a92" />
          <stop offset=".5" stopColor="#d3173f" />
          <stop offset="1" stopColor="#8d0f2c" />
        </radialGradient>
      </defs>
      {pts.map(([x, y, r, rot], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
          <ellipse rx={r * 1.1} ry={r * 0.82} fill={`url(#${seed})`} />
          <ellipse cx={-r * 0.3} cy={-r * 0.28} rx={r * 0.3} ry={r * 0.18} fill="#fff" opacity=".7" />
        </g>
      ))}
    </svg>
  );
}

/**
 * ربانِ انار: نوار ساتنِ شرابی با دم‌چلچله‌ای، لبهٔ دوخت‌طلایی و انار
 * کوچیک کنار متن. متن توی children میاد.
 */
export function YaldaRibbon({
  children,
  className = "",
  tone = "red",
}: {
  children: ReactNode;
  className?: string;
  tone?: "red" | "gold";
}) {
  const red = tone === "red";
  return (
    <span
      className={`relative inline-flex items-center gap-1.5 whitespace-nowrap px-6 py-1.5 font-body text-[12px] font-extrabold leading-5 shadow-[0_6px_14px_-6px_rgba(109,15,38,.7)] [clip-path:polygon(0_0,100%_0,calc(100%-10px)_50%,100%_100%,0_100%,10px_50%)] ${
        red ? "text-[#fff3e3]" : "text-[#3b0a16]"
      } ${className}`}
      style={{
        background: red
          ? "linear-gradient(180deg,#e0264b 0%,#b5133a 55%,#8d0f2c 100%)"
          : "linear-gradient(180deg,#f6cf7a 0%,#e8b04b 60%,#c88f2c 100%)",
      }}
    >
      {/* دوخت طلایی */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 inset-y-[3px] rounded-[2px] border border-dashed"
        style={{ borderColor: red ? "rgba(232,176,75,.75)" : "rgba(109,15,38,.45)" }}
      />
      <Pomegranate size={15} leaf={false} className="relative -my-0.5 shrink-0" />
      <span className="relative">{children}</span>
    </span>
  );
}

/**
 * گِرلند: ریسمانی که از بالای بخش آویزونه و چند انار ازش آویزونن.
 * عرضش ۱۰۰٪ و ارتفاعش ثابته؛ viewBox روی «slice» می‌شینه پس روی
 * صفحه‌های باریک فقط وسطش دیده می‌شه، نه اینکه ریز بشه.
 */
export function YaldaGarland({ className = "", sway = true }: { className?: string; sway?: boolean }) {
  const drops = [
    { x: 80, y: 38, s: 40, d: "0s" },
    { x: 230, y: 62, s: 54, d: ".6s" },
    { x: 400, y: 78, s: 46, d: "1.2s" },
    { x: 600, y: 84, s: 62, d: ".3s" },
    { x: 800, y: 78, s: 46, d: "1.5s" },
    { x: 970, y: 62, s: 54, d: ".9s" },
    { x: 1120, y: 38, s: 40, d: "1.8s" },
  ];
  return (
    <svg
      viewBox="0 0 1200 170"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false"
      className={`block h-[120px] w-full md:h-[150px] ${className}`}
    >
      <path d="M-10 6C200 70 400 92 600 92S1000 70 1210 6" fill="none" stroke={YALDA.gold} strokeWidth="3" strokeLinecap="round" />
      <path d="M-10 12C200 76 400 98 600 98S1000 76 1210 12" fill="none" stroke={YALDA.deep} strokeWidth="2" strokeOpacity=".55" strokeLinecap="round" />
      {drops.map((d) => (
        <g key={d.x} className={sway ? "yalda-sway" : undefined} style={{ animationDelay: d.d }}>
          <line x1={d.x} y1={d.y - 6} x2={d.x} y2={d.y + 6} stroke={YALDA.gold} strokeWidth="2" />
          <g transform={`translate(${d.x - d.s / 2} ${d.y})`}>
            <Pomegranate size={d.s} />
          </g>
        </g>
      ))}
    </svg>
  );
}

/**
 * پراکنده‌سازی تزئینی؛ بخش پدرش باید relative و overflow-hidden باشه.
 * روی موبایل کوچک‌تر و کم‌رنگ‌تره تا متن رو نپوشونه.
 */
export function YaldaCorner({
  side = "end",
  className = "",
  light = false,
}: {
  side?: "start" | "end";
  className?: string;
  light?: boolean;
}) {
  const pos = side === "end" ? "end-[-18px] sm:end-2" : "start-[-18px] sm:start-2";
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute top-0 z-0 ${pos} ${className}`}>
      <div className={`relative h-28 w-28 sm:h-40 sm:w-40 ${light ? "opacity-90" : "opacity-60 sm:opacity-90"}`}>
        <PomegranateHalf size={104} className="yalda-sway absolute start-0 top-3 rotate-[-12deg] sm:!h-[132px] sm:!w-[132px]" />
        <Pomegranate size={58} className="yalda-sway absolute end-0 top-14 sm:!h-[74px] sm:!w-[74px]" style={{ animationDelay: ".8s" }} />
        <Seeds size={46} className="absolute bottom-0 start-6 rotate-12" />
      </div>
    </div>
  );
}
