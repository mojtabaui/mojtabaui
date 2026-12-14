import type { ReactNode } from "react";

/**
 * ابزار مشترک نمودارهای آناتومی. همهٔ نمودارها روی یک بوم ۳۶۰×۲۰۰
 * کشیده می‌شن، با یک رنگ‌بندی و یک سبک شماره‌گذاری، تا کنار هم یک
 * خانواده باشن. شماره‌ها فقط وقتی دیده می‌شن که callouts روشن باشه؛
 * همون طرح بی‌شماره، تصویر کوچک کارت‌های فهرسته.
 */

export const W = 360;
export const H = 200;

export const K = {
  ink: "#1a1714",
  body: "#4a4540",
  muted: "#a09990",
  faint: "#cfc7bc",
  line: "#e8e2d9",
  cream: "#FAF6F1",
  sand: "#f3ede5",
  white: "#ffffff",
  purple: "#7c5cfc",
  purpleSoft: "#efeaff",
  purpleLight: "#a48cff",
  red: "#d64545",
  green: "#2f9e6a",
  amber: "#c98a1b",
} as const;

export const faNum = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export type DiagramProps = { callouts: boolean };
export type Diagram = (p: DiagramProps) => ReactNode;

/** متن فارسی داخل SVG؛ راست‌چین و با فونت سایت */
export function T({
  x,
  y,
  children,
  size = 12,
  weight = 400,
  fill = K.ink,
  anchor = "end",
  ltr = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  weight?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  ltr?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      // با direction=rtl مرورگر start و end رو برعکس می‌خونه؛ اینجا «end» یعنی لبهٔ راست متن روی x
      textAnchor={ltr || anchor === "middle" ? anchor : anchor === "end" ? "start" : "end"}
      direction={ltr ? "ltr" : "rtl"}
      dominantBaseline="central"
      style={{ fontFamily: "inherit" }}
    >
      {children}
    </text>
  );
}

/** خط‌های خاکستری جای متن */
export function Lines({
  x,
  y,
  widths,
  gap = 10,
  h = 5,
  fill = K.line,
}: {
  x: number;
  y: number;
  widths: number[];
  gap?: number;
  h?: number;
  fill?: string;
}) {
  // x لبهٔ راست خطه؛ متن فارسی از راست شروع می‌شه
  return (
    <g>
      {widths.map((w, i) => (
        <rect key={i} x={x - w} y={y + i * gap} width={w} height={h} rx={h / 2} fill={fill} />
      ))}
    </g>
  );
}

/**
 * شمارهٔ آناتومی: نقطه روی بخش (x,y)، خط راهنما، و دایرهٔ شماره در (lx,ly).
 */
export function Callout({ n, x, y, lx, ly }: { n: number; x: number; y: number; lx: number; ly: number }) {
  return (
    <g>
      <line x1={x} y1={y} x2={lx} y2={ly} stroke={K.purple} strokeWidth={1} />
      <circle cx={x} cy={y} r={2.6} fill={K.white} stroke={K.purple} strokeWidth={1.4} />
      <circle cx={lx} cy={ly} r={9} fill={K.purple} />
      <text
        x={lx}
        y={ly + 0.5}
        fontSize={10.5}
        fontWeight={700}
        fill={K.white}
        textAnchor="middle"
        dominantBaseline="central"
        style={{ fontFamily: "inherit" }}
      >
        {faNum(n)}
      </text>
    </g>
  );
}

/** همهٔ شماره‌ها با هم؛ ترتیب آرایه = ترتیب بخش‌های آناتومی در داده */
export function Callouts({ on, points }: { on: boolean; points: [number, number, number, number][] }) {
  if (!on) return null;
  return (
    <g>
      {points.map(([x, y, lx, ly], i) => (
        <Callout key={i} n={i + 1} x={x} y={y} lx={lx} ly={ly} />
      ))}
    </g>
  );
}

/** آیکن‌های ساده و هم‌وزن برای داخل نمودارها (۱۶×۱۶ دور نقطهٔ x,y) */
export function Icon({
  name,
  x,
  y,
  color = K.ink,
  size = 16,
}: {
  name:
    | "plus"
    | "check"
    | "chevron-down"
    | "chevron-left"
    | "chevron-right"
    | "close"
    | "search"
    | "menu"
    | "heart"
    | "more"
    | "home"
    | "user"
    | "bell"
    | "calendar"
    | "upload"
    | "info"
    | "alert"
    | "star"
    | "image"
    | "settings"
    | "edit"
    | "arrow-left";
  x: number;
  y: number;
  color?: string;
  size?: number;
}) {
  const s = size / 16;
  const p = { fill: "none", stroke: color, strokeWidth: 1.6 / s, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  let d: ReactNode;
  switch (name) {
    case "plus":
      d = <path d="M8 3v10M3 8h10" {...p} />;
      break;
    case "check":
      d = <path d="M3.5 8.5l3 3 6-7" {...p} />;
      break;
    case "chevron-down":
      d = <path d="M4 6l4 4 4-4" {...p} />;
      break;
    case "chevron-left":
      d = <path d="M10 3.5L5.5 8l4.5 4.5" {...p} />;
      break;
    case "chevron-right":
      d = <path d="M6 3.5L10.5 8 6 12.5" {...p} />;
      break;
    case "arrow-left":
      d = <path d="M13 8H3.5M7.5 4L3.5 8l4 4" {...p} />;
      break;
    case "close":
      d = <path d="M4 4l8 8M12 4l-8 8" {...p} />;
      break;
    case "search":
      d = (
        <g {...p}>
          <circle cx="7" cy="7" r="4.2" />
          <path d="M10.2 10.2L13.5 13.5" />
        </g>
      );
      break;
    case "menu":
      d = <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" {...p} />;
      break;
    case "heart":
      d = <path d="M8 13s-5-3.1-5-6.6A2.7 2.7 0 0 1 8 4.8a2.7 2.7 0 0 1 5 1.6C13 9.9 8 13 8 13z" {...p} />;
      break;
    case "more":
      d = (
        <g fill={color}>
          <circle cx="8" cy="3.5" r="1.3" />
          <circle cx="8" cy="8" r="1.3" />
          <circle cx="8" cy="12.5" r="1.3" />
        </g>
      );
      break;
    case "home":
      d = <path d="M2.5 7.5L8 3l5.5 4.5V13h-3.5V9.5h-4V13H2.5z" {...p} />;
      break;
    case "user":
      d = (
        <g {...p}>
          <circle cx="8" cy="5.5" r="2.6" />
          <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
        </g>
      );
      break;
    case "bell":
      d = <path d="M4 11V7.5a4 4 0 0 1 8 0V11l1 1.5H3zM6.5 14h3" {...p} />;
      break;
    case "calendar":
      d = (
        <g {...p}>
          <rect x="2.5" y="3.5" width="11" height="10" rx="2" />
          <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" />
        </g>
      );
      break;
    case "upload":
      d = <path d="M8 10.5V3M4.8 6.2L8 3l3.2 3.2M3 10.5v2.5h10v-2.5" {...p} />;
      break;
    case "info":
      d = (
        <g {...p}>
          <circle cx="8" cy="8" r="5.8" />
          <path d="M8 7.3v3.7M8 5v.1" />
        </g>
      );
      break;
    case "alert":
      d = (
        <g {...p}>
          <path d="M8 2.5l6 10.5H2z" />
          <path d="M8 6.5v3M8 11.3v.1" />
        </g>
      );
      break;
    case "star":
      d = <path d="M8 2.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L8 11.2 4.6 13l.7-3.8L2.5 6.5l3.8-.5z" {...p} />;
      break;
    case "image":
      d = (
        <g {...p}>
          <rect x="2.5" y="3" width="11" height="10" rx="2" />
          <circle cx="6" cy="6.5" r="1.2" />
          <path d="M3 12l3.5-3.5 2.5 2.5 1.5-1.5L13 12" />
        </g>
      );
      break;
    case "settings":
      d = (
        <g {...p}>
          <circle cx="8" cy="8" r="2.2" />
          <path d="M8 2v2M8 12v2M2 8h2M12 8h2M3.8 3.8l1.4 1.4M10.8 10.8l1.4 1.4M3.8 12.2l1.4-1.4M10.8 5.2l1.4-1.4" />
        </g>
      );
      break;
    case "edit":
      d = <path d="M3 13l.6-2.6L10.5 3.5l2 2-6.9 6.9zM9.5 4.5l2 2" {...p} />;
      break;
  }
  return <g transform={`translate(${x - size / 2} ${y - size / 2}) scale(${s})`}>{d}</g>;
}

/** بومی که هر نمودار روش کشیده می‌شه */
export function DiagramFrame({
  children,
  title,
  className = "",
}: {
  children: ReactNode;
  title?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`block w-full h-auto ${className}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}
