import type { ReactNode } from "react";
import {
  BLEED,
  CURSOR_LEFT,
  CURSOR_RIGHT,
  CURSOR_TAIL_L,
  CURSOR_TAIL_R,
  FONT_EN,
  ISSUE,
  NIB_RIGHT,
  NIB_COLLAR,
  PALETTE,
  SUBJECT_EN,
  artKind,
  isInfinity,
  sparkle,
  starFacets,
  type Kind,
} from "./shared";

/*
 * سبکِ کروم: همان حال‌وهوای پوسترِ ROBOTYPE. صحنهٔ تاریک، حلقهٔ کسوفی که
 * پشتِ سوژه می‌درخشه و سوژه‌ای از فلزِ سیاهِ براق با وجه‌های نورخورده و
 * لبه‌نورِ گرم. رنگِ دوره این‌جا عمداً کنار گذاشته شده؛ فقط نور حرف می‌زنه.
 *   بی‌نهایت: حلقه و لبه‌نورِ طلایی
 *   ویدیویی: حلقه و لبه‌نورِ نقره‌ای
 */

type P = { id: string; live: boolean };
const u = (id: string, k: string) => `url(#${id}-${k})`;

function Ui({ id }: P) {
  return (
    <>
      <g fill="none" stroke={u(id, "rim")} strokeWidth="1.6">
        <path d="M108 200 C70 232 40 200 34 150" />
        <path d="M84 224 L128 182" strokeOpacity=".7" />
      </g>
      <circle cx="84" cy="224" r="4" fill="#0b0a09" stroke={u(id, "rim")} strokeWidth="1.6" />
      <circle cx="128" cy="182" r="4" fill="#0b0a09" stroke={u(id, "rim")} strokeWidth="1.6" />
      <rect x="29" y="145" width="10" height="10" fill="#0b0a09" stroke={u(id, "rim")} strokeWidth="1.6" />

      <g transform="translate(108 200) rotate(35) scale(1.42) translate(0 -64)">
        <path d="M0 64 L-34 2 L-22 -34 L0 -34 Z" fill={u(id, "mS")} />
        <path d={NIB_RIGHT} fill={u(id, "mD")} />
        <path d="M-34 2 L-22 -34" stroke="#fff" strokeOpacity=".55" strokeWidth=".9" />
        <path d="M0 64 L-34 2" stroke="#fff" strokeOpacity=".22" strokeWidth=".8" />
        <path d="M0 64 L34 2 L22 -34" fill="none" stroke={u(id, "rim")} strokeWidth="1.3" />
        <path d="M0 64 V16" stroke="#000" strokeWidth="2" />
        <path d="M-1.2 62 V18" stroke="#fff" strokeOpacity=".35" strokeWidth=".6" />
        <circle cx="0" cy="9" r="7" fill="#050404" stroke={u(id, "rim")} strokeWidth="1.2" />
        <circle cx="-2" cy="7" r="1.8" fill="#fff" opacity=".7" />
        <rect {...NIB_COLLAR} fill={u(id, "cyl")} />
        <rect {...NIB_COLLAR} fill="none" stroke={u(id, "rim")} strokeWidth=".9" strokeOpacity=".8" />
      </g>
    </>
  );
}

function Ux({ id }: P) {
  return (
    <>
      <g transform="rotate(45 180 174)">
        <rect x="180" y="163" width="96" height="22" rx="10" fill={u(id, "cyl")} />
        <rect x="178" y="159" width="20" height="30" rx="4" fill={u(id, "cyl")} />
        <rect x="180" y="163" width="96" height="22" rx="10" fill="none" stroke={u(id, "rim")} strokeWidth="1" />
      </g>
      <circle cx="136" cy="130" r="56" fill={u(id, "glass")} />
      <clipPath id={`${id}-lens`}>
        <circle cx="136" cy="130" r="55" />
      </clipPath>
      <g clipPath={u(id, "lens")}>
        <circle cx="150" cy="140" r="104" fill="none" stroke={u(id, "ring")} strokeWidth="7" filter={u(id, "glow")} />
        <circle cx="150" cy="140" r="104" fill="none" stroke={u(id, "ring")} strokeWidth="4" />
        <g fill="none" stroke={u(id, "rim")} strokeWidth="2.2" strokeLinecap="round">
          <circle cx="136" cy="116" r="15" />
          <path d="M106 160 C110 140 122 134 136 134 C150 134 162 140 166 160" />
        </g>
        <path d="M86 98 C100 76 128 70 148 76 C122 80 104 92 94 112 Z" fill="#fff" opacity=".14" />
      </g>
      <circle cx="136" cy="130" r="66" fill="none" stroke={u(id, "torus")} strokeWidth="22" />
      <circle cx="136" cy="130" r="77" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth=".8" />
      <circle cx="136" cy="130" r="55" fill="none" stroke="#000" strokeWidth="1.5" />
      <path d="M76 104 A66 66 0 0 1 112 68" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M196 158 A66 66 0 0 1 166 190" fill="none" stroke={u(id, "rim")} strokeWidth="2.4" strokeLinecap="round" />
    </>
  );
}

function Portfolio({ id }: P) {
  return (
    <g transform="rotate(-5 150 140)">
      <path d="M84 56 H216 L196 76 H104 Z" fill={u(id, "mL")} />
      <path d="M84 56 L104 76 V204 L84 224 Z" fill={u(id, "mM")} />
      <path d="M216 56 V224 L196 204 V76 Z" fill={u(id, "mD")} />
      <path d="M84 224 L104 204 H196 L216 224 Z" fill="#060505" />
      <path d="M84 56 H216" stroke="#fff" strokeOpacity=".6" strokeWidth="1" />
      <path d="M216 56 V224 H84" fill="none" stroke={u(id, "rim")} strokeWidth="1.4" />
      <rect x="104" y="76" width="92" height="128" fill={u(id, "pic")} />
      <circle cx="170" cy="108" r="22" fill={u(id, "ring")} opacity=".25" filter={u(id, "glow")} />
      <circle cx="170" cy="108" r="12" fill={u(id, "ring")} />
      <path d="M104 204 V170 L132 136 L152 160 L166 146 L196 178 V204 Z" fill={u(id, "mD")} />
      <path d="M104 170 L132 136 L152 160 L166 146 L196 178" fill="none" stroke={u(id, "rim")} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M132 136 L152 160 L140 204 H118 Z" fill="#fff" opacity=".06" />
      <path d="M104 76 H196 V204" fill="none" stroke="#000" strokeWidth="1.2" />
    </g>
  );
}

function Prototype({ id }: P) {
  return (
    <>
      {[18, 32, 48].map((r, i) => (
        <circle key={r} cx="112" cy="88" r={r} fill="none" stroke={u(id, "ring")} strokeWidth={1.8 - i * 0.4} opacity={0.9 - i * 0.28} />
      ))}
      <circle cx="112" cy="88" r="5" fill={u(id, "ring")} filter={u(id, "glow")} />
      <g transform="translate(112 88) scale(1.62)">
        <path d={CURSOR_LEFT} fill={u(id, "mS")} />
        <path d={CURSOR_RIGHT} fill={u(id, "mD")} />
        <path d={CURSOR_TAIL_L} fill={u(id, "mM")} />
        <path d={CURSOR_TAIL_R} fill="#070606" />
        <path d="M0 0 L0 80" stroke="#fff" strokeOpacity=".6" strokeWidth=".7" />
        <path d="M0 0 L28 59" stroke="#fff" strokeOpacity=".18" strokeWidth=".5" />
        <path d="M0 0 L60 56 H35 L49 87 L34 94" fill="none" stroke={u(id, "rim")} strokeWidth=".9" strokeLinejoin="round" />
      </g>
    </>
  );
}

const SHADES = ["mS", "mL", "mM", "mD", "mD", "mM", "mL", "mS"];

function P2p({ id }: P) {
  return (
    <>
      <g transform="translate(150 140) rotate(8)">
        {starFacets(92, 30).map((f) => (
          <path key={f.side} d={f.d} fill={u(id, SHADES[f.side])} />
        ))}
        {starFacets(92, 30).map((f) => (
          <path
            key={f.side}
            d={f.d}
            fill="none"
            stroke={f.side >= 2 && f.side <= 4 ? u(id, "rim") : "#fff"}
            strokeOpacity={f.side >= 2 && f.side <= 4 ? 0.9 : 0.16}
            strokeWidth=".8"
          />
        ))}
        <circle r="3.5" fill="#fff" filter={u(id, "glow")} />
      </g>
      <path d={sparkle(232, 62, 15)} fill={u(id, "ring")} />
      <path d={sparkle(62, 220, 10)} fill={u(id, "ring")} opacity=".8" />
      <path d={sparkle(80, 72, 6)} fill="#fff" opacity=".7" />
    </>
  );
}

const SUBJECT: Record<Kind, (p: P) => ReactNode> = { ui: Ui, ux: Ux, portfolio: Portfolio, prototype: Prototype, p2p: P2p };

export default function ChromeArt({ slug, id, className }: { slug: string; id: string; className?: string }) {
  const kind = artKind(slug);
  const live = isInfinity(slug);
  const Subject = SUBJECT[kind];
  const ring = live ? ["#fff3d1", "#f1bd62", "#8a5a1c", "#f7d38c"] : ["#ffffff", "#c9d0d8", "#4a5059", "#e6e9ee"];
  const warm = live ? "#f1bd62" : PALETTE[kind].light;

  return (
    <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet" aria-hidden focusable="false" className={className} direction="ltr">
      <defs>
        <radialGradient id={`${id}-bg`} cx="150" cy="140" r="330" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={live ? "#2a2118" : "#1e2022"} />
          <stop offset=".45" stopColor="#0c0b0a" />
          <stop offset="1" stopColor="#050404" />
        </radialGradient>
        <radialGradient id={`${id}-haze`} cx="150" cy="140" r="120" gradientUnits="userSpaceOnUse">
          <stop offset=".55" stopColor={warm} stopOpacity="0" />
          <stop offset=".86" stopColor={warm} stopOpacity=".22" />
          <stop offset="1" stopColor={warm} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={ring[0]} />
          <stop offset=".35" stopColor={ring[1]} />
          <stop offset=".7" stopColor={ring[2]} />
          <stop offset="1" stopColor={ring[3]} />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={ring[0]} />
          <stop offset="1" stopColor={ring[1]} />
        </linearGradient>
        <linearGradient id={`${id}-mS`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2ede6" />
          <stop offset=".22" stopColor="#a39d94" />
          <stop offset=".55" stopColor="#34302c" />
          <stop offset="1" stopColor="#4a4540" />
        </linearGradient>
        <linearGradient id={`${id}-mL`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a857e" />
          <stop offset=".18" stopColor="#3b3733" />
          <stop offset=".6" stopColor="#151311" />
          <stop offset="1" stopColor="#2a2622" />
        </linearGradient>
        <linearGradient id={`${id}-mM`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3d3935" />
          <stop offset=".5" stopColor="#141210" />
          <stop offset="1" stopColor="#24211e" />
        </linearGradient>
        <linearGradient id={`${id}-mD`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1c1a18" />
          <stop offset=".7" stopColor="#060505" />
          <stop offset="1" stopColor="#14110e" />
        </linearGradient>
        <linearGradient id={`${id}-cyl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a0908" />
          <stop offset=".18" stopColor="#4d4842" />
          <stop offset=".3" stopColor="#f4efe8" />
          <stop offset=".4" stopColor="#3a3632" />
          <stop offset=".75" stopColor="#090807" />
          <stop offset="1" stopColor={ring[1]} stopOpacity=".8" />
        </linearGradient>
        <linearGradient id={`${id}-torus`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9b958d" />
          <stop offset=".2" stopColor="#2d2a27" />
          <stop offset=".5" stopColor="#0a0908" />
          <stop offset=".82" stopColor="#1d1a17" />
          <stop offset="1" stopColor={ring[1]} />
        </linearGradient>
        <radialGradient id={`${id}-glass`} cx=".38" cy=".32" r=".8">
          <stop offset="0" stopColor="#2b2722" />
          <stop offset="1" stopColor="#050404" />
        </radialGradient>
        <linearGradient id={`${id}-pic`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24201b" />
          <stop offset="1" stopColor="#070606" />
        </linearGradient>
        <radialGradient id={`${id}-floor`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor={warm} stopOpacity=".22" />
          <stop offset="1" stopColor={warm} stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <rect {...BLEED} fill={u(id, "bg")} />
      <circle cx="150" cy="140" r="120" fill={u(id, "haze")} />
      <circle cx="150" cy="140" r="104" fill="none" stroke={u(id, "ring")} strokeWidth="6" opacity=".55" filter={u(id, "glow")} />
      <circle cx="150" cy="140" r="104" fill="none" stroke={u(id, "ring")} strokeWidth={live ? 2.2 : 1.6} />
      <ellipse cx="150" cy="252" rx="110" ry="9" fill={u(id, "floor")} />

      <g fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth=".8">
        <path d="M22 26 H34 M28 20 V32" />
        <path d="M266 252 H278 M272 246 V258" />
      </g>
      <text x="278" y="31" textAnchor="end" fill="#fff" fillOpacity=".5" fontSize="8.5" letterSpacing="2" style={{ fontFamily: FONT_EN, fontWeight: 500 }}>
        No.{ISSUE[kind]}
      </text>

      <Subject id={id} live={live} />

      <text x="150" y="284" textAnchor="middle" fill="#fff" fillOpacity=".55" fontSize="7.5" letterSpacing="3.2" style={{ fontFamily: FONT_EN, fontWeight: 500 }}>
        {SUBJECT_EN[kind]} {live ? "· ∞ INFINITY" : "· VIDEO"}
      </text>
    </svg>
  );
}
