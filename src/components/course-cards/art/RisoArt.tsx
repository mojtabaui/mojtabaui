import type { ReactNode } from "react";
import {
  BLEED,
  CURSOR,
  FONT_EN,
  ISSUE,
  NIB,
  NIB_COLLAR,
  SUBJECT_EN,
  artKind,
  isInfinity,
  sparkle,
  starPath,
  type Kind,
} from "./shared";

/*
 * سبکِ ریسوگراف: چاپِ دورنگ روی کاغذِ کرم. هر رنگ یک لایهٔ جدا با
 * بافتِ دانه‌دانهٔ مرکب، روی هم multiply می‌شن و رنگِ سوم می‌سازن، و لایهٔ
 * دوم کمی از جاش دررفته (مثلِ چاپِ واقعی که دقیق روی هم نمی‌افته).
 *   بی‌نهایت و ویدیویی همان طرح‌اند با جای دو مرکبِ عوض‌شده.
 */

export const RISO_INKS: Record<Kind, [string, string]> = {
  ui: ["#5d3dff", "#ff48b0"],
  ux: ["#0078bf", "#ffd400"],
  portfolio: ["#00a95c", "#ff48b0"],
  prototype: ["#ff6c2f", "#0078bf"],
  p2p: ["#ff4f4a", "#00a3a8"],
};

type P = { a: string; b: string; id: string; layer: "a" | "b" };

/* هر سوژه دو لایه داره؛ لایهٔ a مرکبِ اول و لایهٔ b مرکبِ دوم */
function Ui({ a, b, id, layer }: P) {
  if (layer === "a")
    return (
      <>
        <circle cx="124" cy="146" r="96" fill={`url(#${id}-dotA)`} />
        <circle cx="124" cy="146" r="62" fill={a} />
        <path d="M30 262 C70 176 112 238 150 186" fill="none" stroke={a} strokeWidth="9" strokeLinecap="round" />
        <rect x="22" y="254" width="16" height="16" fill={a} />
      </>
    );
  return (
    <g transform="translate(150 186) rotate(35) scale(1.45) translate(0 -64)">
      <path d={NIB} fill={b} />
      <rect {...NIB_COLLAR} fill={b} />
      <path d="M0 64 V16" stroke="#f1ebe0" strokeWidth="3.4" />
      <circle cx="0" cy="9" r="7" fill="#f1ebe0" />
    </g>
  );
}

function Ux({ a, b, id, layer }: P) {
  if (layer === "a")
    return (
      <>
        <circle cx="128" cy="128" r="64" fill="none" stroke={a} strokeWidth="24" />
        <path d="M176 176 L246 246" stroke={a} strokeWidth="30" strokeLinecap="round" />
        <path d="M20 60 C70 40 90 90 60 120" fill="none" stroke={a} strokeWidth="5" strokeDasharray="2 10" strokeLinecap="round" />
      </>
    );
  return (
    <>
      <circle cx="160" cy="150" r="100" fill={`url(#${id}-dotB)`} />
      <circle cx="128" cy="112" r="20" fill={b} />
      <path d="M90 176 C94 146 110 138 128 138 C146 138 162 146 166 176 Z" fill={b} />
    </>
  );
}

function Portfolio({ a, b, id, layer }: P) {
  if (layer === "a")
    return (
      <>
        <rect x="70" y="50" width="150" height="190" fill={`url(#${id}-dotA)`} transform="rotate(-8 145 145)" />
        <rect x="88" y="62" width="130" height="164" fill="none" stroke={a} strokeWidth="16" transform="rotate(5 153 144)" />
      </>
    );
  return (
    <>
      <circle cx="186" cy="100" r="26" fill={b} />
      <path d="M78 236 L136 136 L170 186 L192 160 L236 236 Z" fill={b} />
    </>
  );
}

function Prototype({ a, b, id, layer }: P) {
  if (layer === "a")
    return <path d={CURSOR} transform="translate(122 102) scale(1.75) rotate(-6)" fill={a} />;
  return (
    <>
      <circle cx="122" cy="102" r="92" fill={`url(#${id}-dotB)`} />
      {[30, 54].map((r) => (
        <circle key={r} cx="122" cy="102" r={r} fill="none" stroke={b} strokeWidth="12" />
      ))}
      <rect x="40" y="206" width="160" height="44" rx="22" fill={b} />
    </>
  );
}

function P2p({ a, b, id, layer }: P) {
  if (layer === "a")
    return (
      <>
        <path d={starPath(104, 30)} transform="translate(170 126)" fill={a} />
        <path d={sparkle(60, 64, 26)} fill={a} />
      </>
    );
  return (
    <>
      <circle cx="150" cy="150" r="104" fill={`url(#${id}-dotB)`} />
      <path d="M20 188 H120 A12 12 0 0 1 132 200 V244 A12 12 0 0 1 120 256 H56 L36 276 L38 256 H20 A12 12 0 0 1 8 244 V200 A12 12 0 0 1 20 188 Z" fill={b} />
      <path d="M26 210 L42 222 L26 234" fill="none" stroke="#f1ebe0" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="52" y="228" width="24" height="7" fill="#f1ebe0" />
    </>
  );
}

const SUBJECT: Record<Kind, (p: P) => ReactNode> = { ui: Ui, ux: Ux, portfolio: Portfolio, prototype: Prototype, p2p: P2p };

function RegMark({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g fill="none" stroke={color} strokeWidth="1.2">
      <circle cx={x} cy={y} r="7" />
      <path d={`M${x - 11} ${y} H${x + 11} M${x} ${y - 11} V${y + 11}`} />
    </g>
  );
}

export default function RisoArt({ slug, id, className }: { slug: string; id: string; className?: string }) {
  const kind = artKind(slug);
  const live = isInfinity(slug);
  const [i1, i2] = RISO_INKS[kind];
  const [a, b] = live || !slug.endsWith("-offline") ? [i1, i2] : [i2, i1];
  const Subject = SUBJECT[kind];
  const ink = { mixBlendMode: "multiply" as const };

  return (
    <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet" aria-hidden focusable="false" className={className} direction="ltr">
      <defs>
        {/* بافتِ کاغذ و مرکب فقط روی دسکتاپ: این فیلترها (به‌خصوص کاغذ که کلِ BLEED
            رو می‌پوشونه) روی iOS حافظهٔ زیادی می‌برن و بخش‌های صفحه خالی رندر می‌شن. */}
        <style
          dangerouslySetInnerHTML={{
            __html: `@media (min-width:1024px) and (pointer:fine){.${id}-i{filter:url(#${id}-ink)}.${id}-p{display:inline;filter:url(#${id}-paper)}}`,
          }}
        />
        <pattern id={`${id}-dotA`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
          <circle cx="3" cy="3" r="1.9" fill={a} />
        </pattern>
        <pattern id={`${id}-dotB`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(75)">
          <circle cx="3" cy="3" r="1.9" fill={b} />
        </pattern>
        <filter id={`${id}-ink`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="4" result="n" />
          <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 2.45" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" />
        </filter>
        <filter id={`${id}-paper`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed="11" />
          <feColorMatrix values="0 0 0 0 .45  0 0 0 0 .38  0 0 0 0 .28  0 0 0 .5 0" />
        </filter>
      </defs>

      <rect {...BLEED} fill="#f1ebe0" />
      <rect {...BLEED} className={`${id}-p`} display="none" opacity=".45" />

      <g style={ink} className={`${id}-i`} opacity=".92">
        <Subject a={a} b={b} id={id} layer="a" />
        <RegMark x={276} y={24} color={a} />
      </g>
      <g style={ink} className={`${id}-i`} opacity=".9" transform="translate(2.5 -2)">
        <Subject a={a} b={b} id={id} layer="b" />
        <RegMark x={276} y={24} color={b} />
      </g>
      <g style={ink} fill={i1} fontSize="9" letterSpacing="2.4" className={`${id}-i`}>
        <text x="22" y="286" style={{ fontFamily: FONT_EN, fontWeight: 700 }}>
          {ISSUE[kind]} · {SUBJECT_EN[kind]}
        </text>
        <text x="278" y="286" textAnchor="end" style={{ fontFamily: FONT_EN, fontWeight: 700 }}>
          {live ? "∞ LIVE" : "▶ VIDEO"}
        </text>
      </g>
    </svg>
  );
}
