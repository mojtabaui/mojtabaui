import type { ReactNode } from "react";
import {
  BLEED,
  CURSOR,
  CURSOR_RIGHT,
  CURSOR_TAIL_R,
  INK,
  NIB,
  NIB_COLLAR,
  NIB_RIGHT,
  PALETTE,
  artKind,
  burst,
  infinityPath,
  isInfinity,
  rays,
  sparkle,
  starFacets,
  starPath,
  type Kind,
} from "./shared";

/*
 * سبکِ کمیک: مثل جلدِ شماره‌ای از یک کمیک‌بوک. پرتوهای خورشیدی، تُنِ
 * هاف‌تون، خطِ مرکبیِ کلفت و سایهٔ تختِ جابه‌جاشده. هم‌خانوادهٔ کارت‌های
 * صفحهٔ تست شخصیت (quiz).
 *   بی‌نهایت: زمینهٔ پررنگِ رنگِ دوره و مُهرِ ∞
 *   ویدیویی: زمینهٔ روشن و مُهرِ پخش
 */

const CREAM = "#fff8ec";
const SW = 5;

type P = { id: string; c: (typeof PALETTE)[Kind]; live: boolean };

function Ui({ id, c }: P) {
  const at = (x: number, y: number) => `translate(${x} ${y}) rotate(35) scale(1.28) translate(0 -64)`;
  return (
    <>
      <path d={burst(198, 112, 104, 74, 13, 10)} fill={c.pop} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <g filter={`url(#${id}-sh)`}>
        <path d="M34 252 C74 160 108 232 138 180" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" />
        <path d="M34 252 C74 160 108 232 138 180" fill="none" stroke={CREAM} strokeWidth="5" strokeLinecap="round" />
        <path d="M104 200 L172 160" stroke={INK} strokeWidth="3.5" />
        <circle cx="104" cy="200" r="7" fill={CREAM} stroke={INK} strokeWidth="3.5" />
        <circle cx="172" cy="160" r="7" fill={CREAM} stroke={INK} strokeWidth="3.5" />
        <rect x="26" y="244" width="16" height="16" fill={c.pop} stroke={INK} strokeWidth="3.5" />
      </g>
      <g transform={at(138, 180)} filter={`url(#${id}-sh)`}>
        <path d={NIB} fill={CREAM} />
        <path d={NIB_RIGHT} fill={`url(#${id}-ht)`} />
        <path d={NIB} fill="none" stroke={INK} strokeWidth={SW / 1.28} strokeLinejoin="round" />
        <rect {...NIB_COLLAR} fill={INK} />
        <rect x="-19" y="-55" width="30" height="4" rx="2" fill="#fff" opacity=".55" />
        <path d="M0 64 V14" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="0" cy="8" r="7" fill={c.acc} stroke={INK} strokeWidth="3.4" />
      </g>
      <rect x="131" y="173" width="14" height="14" fill={CREAM} stroke={INK} strokeWidth="3.5" />
      <g stroke={INK} strokeWidth="4" strokeLinecap="round">
        <path d="M262 40 L282 22" />
        <path d="M270 70 L294 62" />
        <path d="M238 26 L246 6" />
      </g>
    </>
  );
}

function Ux({ id, c }: P) {
  return (
    <>
      <path
        d="M10 252 C60 236 64 196 108 200 M196 112 C232 92 238 48 290 40"
        fill="none"
        stroke={INK}
        strokeWidth="4"
        strokeDasharray="2 11"
        strokeLinecap="round"
      />
      {[
        [10, 252],
        [290, 40],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="9" fill={c.pop} stroke={INK} strokeWidth="4" />
      ))}
      <g filter={`url(#${id}-sh)`}>
        <rect x="186" y="168" width="84" height="34" rx="10" transform="rotate(45 186 183)" fill={c.deep} stroke={INK} strokeWidth={SW} />
        <rect x="186" y="170" width="22" height="30" rx="4" transform="rotate(45 186 183)" fill={CREAM} stroke={INK} strokeWidth="4" />
        <circle cx="132" cy="134" r="82" fill={INK} />
        <circle cx="132" cy="134" r="74" fill={c.pop} stroke={INK} strokeWidth="4" />
        <circle cx="132" cy="134" r="62" fill={c.wash} stroke={INK} strokeWidth="4" />
      </g>
      <clipPath id={`${id}-lens`}>
        <circle cx="132" cy="134" r="60" />
      </clipPath>
      <g clipPath={`url(#${id}-lens)`}>
        <rect x="60" y="60" width="150" height="150" fill={`url(#${id}-htl)`} opacity=".5" />
        <circle cx="132" cy="116" r="24" fill={c.acc} stroke={INK} strokeWidth="4" />
        <path d="M84 200 C88 160 108 148 132 148 C156 148 176 160 180 200 Z" fill={c.acc} stroke={INK} strokeWidth="4" />
        <circle cx="124" cy="112" r="3.6" fill={INK} />
        <circle cx="140" cy="112" r="3.6" fill={INK} />
        <path d="M122 124 Q132 132 142 124" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      </g>
      <path d="M92 104 A48 48 0 0 1 120 80" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      <circle cx="88" cy="122" r="4.5" fill="#fff" />
    </>
  );
}

function Portfolio({ id, c }: P) {
  return (
    <>
      <g transform="rotate(-11 150 158)" filter={`url(#${id}-sh)`}>
        <rect x="76" y="66" width="140" height="176" rx="6" fill={c.deep} stroke={INK} strokeWidth={SW} />
      </g>
      <g transform="rotate(6 150 150)" filter={`url(#${id}-sh)`}>
        <rect x="80" y="54" width="146" height="186" rx="6" fill={CREAM} stroke={INK} strokeWidth={SW} />
        <rect x="96" y="70" width="114" height="118" fill={c.light} stroke={INK} strokeWidth="4" />
        <clipPath id={`${id}-pic`}>
          <rect x="96" y="70" width="114" height="118" />
        </clipPath>
        <g clipPath={`url(#${id}-pic)`}>
          <rect x="96" y="70" width="114" height="118" fill={`url(#${id}-htl)`} opacity=".35" />
          <circle cx="178" cy="104" r="17" fill={c.pop} stroke={INK} strokeWidth="4" />
          <path d="M88 196 L132 126 L160 166 L176 146 L218 196 Z" fill={c.acc} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          <path d="M132 126 L160 166 L148 196 L118 196 Z" fill={`url(#${id}-ht)`} />
        </g>
        <rect x="96" y="202" width="70" height="7" rx="3.5" fill={INK} />
        <rect x="96" y="216" width="44" height="7" rx="3.5" fill={INK} opacity=".3" />
      </g>
      <g filter={`url(#${id}-sh)`}>
        <path d={burst(232, 222, 40, 30, 12)} fill={c.pop} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path
          d="M232 204 L237 216 L250 217 L240 225 L243 238 L232 231 L221 238 L224 225 L214 217 L227 216 Z"
          fill={INK}
        />
      </g>
    </>
  );
}

function Prototype({ id, c }: P) {
  return (
    <>
      <path d={burst(150, 196, 96, 66, 16, 12)} fill="#fff" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <g filter={`url(#${id}-sh)`}>
        <rect x="58" y="172" width="184" height="54" rx="27" fill={c.acc} stroke={INK} strokeWidth={SW} />
        <rect x="88" y="193" width="78" height="12" rx="6" fill={CREAM} />
        <circle cx="206" cy="199" r="10" fill={c.pop} stroke={INK} strokeWidth="3.5" />
      </g>
      <g stroke={INK} strokeWidth="4" strokeLinecap="round">
        <path d="M134 150 L118 132" />
        <path d="M156 146 L158 122" />
        <path d="M118 172 L96 166" />
      </g>
      <g transform="translate(150 166) scale(1.4) rotate(-8)" filter={`url(#${id}-sh)`}>
        <path d={CURSOR} fill={CREAM} />
        <path d={CURSOR_RIGHT} fill={`url(#${id}-ht)`} />
        <path d={CURSOR_TAIL_R} fill={`url(#${id}-ht)`} />
        <path d={CURSOR} fill="none" stroke={INK} strokeWidth={SW / 1.4} strokeLinejoin="round" />
      </g>
      <g filter={`url(#${id}-sh)`}>
        <path d="M246 22 L224 72 L242 72 L230 112 L268 54 L248 54 L264 22 Z" fill={c.pop} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      </g>
    </>
  );
}

function P2p({ id, c }: P) {
  return (
    <>
      <g filter={`url(#${id}-sh)`}>
        <path d="M26 176 H156 A14 14 0 0 1 170 190 V238 A14 14 0 0 1 156 252 H66 L42 274 L46 252 H26 A14 14 0 0 1 12 238 V190 A14 14 0 0 1 26 176 Z" fill={CREAM} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M34 200 L50 214 L34 228" fill="none" stroke={c.acc} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="62" y="222" width="26" height="8" rx="2" fill={INK} />
        <rect x="100" y="198" width="52" height="7" rx="3.5" fill={INK} opacity=".25" />
        <rect x="100" y="214" width="36" height="7" rx="3.5" fill={INK} opacity=".25" />
      </g>
      <g transform="translate(196 112)" filter={`url(#${id}-sh)`}>
        {starFacets(92, 26).map((f) => (
          <path key={f.side} d={f.d} fill={f.side % 2 ? c.pop : CREAM} />
        ))}
        {starFacets(92, 26)
          .filter((f) => f.side % 2)
          .map((f) => (
            <path key={f.side} d={f.d} fill={`url(#${id}-ht)`} />
          ))}
        <path d={starPath(92, 26)} fill="none" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      </g>
      <path d={sparkle(86, 66, 22)} fill={c.acc} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d={sparkle(268, 232, 14)} fill={CREAM} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
    </>
  );
}

const SUBJECT: Record<Kind, (p: P) => ReactNode> = { ui: Ui, ux: Ux, portfolio: Portfolio, prototype: Prototype, p2p: P2p };

function Badge({ live, c }: { live: boolean; c: P["c"] }) {
  if (live)
    return (
      <g transform="translate(46 44) rotate(-12)">
        <path d={burst(0, 0, 36, 27, 12)} fill={INK} transform="translate(4 4)" />
        <path d={burst(0, 0, 36, 27, 12)} fill={c.pop} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d={infinityPath(17, 13)} fill="none" stroke={INK} strokeWidth="5.5" strokeLinejoin="round" />
      </g>
    );
  return (
    <g transform="translate(42 40)">
      <circle r="24" fill={INK} transform="translate(4 4)" />
      <circle r="24" fill="#fff" stroke={INK} strokeWidth="4" />
      <path d="M-7 -11 L12 0 L-7 11 Z" fill={c.acc} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
    </g>
  );
}

export default function ComicArt({ slug, id, className }: { slug: string; id: string; className?: string }) {
  const kind = artKind(slug);
  const c = PALETTE[kind];
  const live = isInfinity(slug);
  const Subject = SUBJECT[kind];
  const base = live ? c.acc : c.light;
  const ray = live ? c.deep : "#ffffff";

  return (
    <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet" aria-hidden focusable="false" className={className} direction="ltr">
      <defs>
        <pattern id={`${id}-ht`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="3.5" cy="3.5" r="1.7" fill={INK} />
        </pattern>
        <pattern id={`${id}-htl`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <circle cx="5" cy="5" r="2.6" fill={INK} />
        </pattern>
        <radialGradient id={`${id}-fade`} cx="0" cy="1" r="1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#fff" stopOpacity=".9" />
          <stop offset=".75" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x="-500" y="-500" width="1300" height="1300">
          <rect x="-200" y="80" width="420" height="420" fill={`url(#${id}-fade)`} />
        </mask>
        <filter id={`${id}-sh`} x="-30%" y="-30%" width="160%" height="160%">
          <feOffset in="SourceAlpha" dx="6" dy="6" result="o" />
          <feFlood floodColor={INK} />
          <feComposite in2="o" operator="in" />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect {...BLEED} fill={base} />
      <path d={rays(150, 150, 22, 1100)} fill={ray} opacity={live ? 0.45 : 0.55} />
      <rect {...BLEED} fill={`url(#${id}-htl)`} mask={`url(#${id}-m)`} opacity={live ? 0.5 : 0.28} />

      <Subject id={id} c={c} live={live} />
      <Badge live={live} c={c} />
    </svg>
  );
}
