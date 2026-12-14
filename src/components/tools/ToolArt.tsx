/**
 * تصویرسازی کارت ابزارها. همه با یک زبان: خط مشکی ۲ پیکسلی، گوشه‌های گرد،
 * بنفش برای نکتهٔ اصلی، زمینهٔ کِرِم نقطه‌چین که خودِ قاب می‌ده.
 */
import type { ReactNode } from "react";

export type ToolArtKey =
  | "brief"
  | "color"
  | "fonts-fa"
  | "fonts-en"
  | "prompts"
  | "resources"
  | "ux-laws"
  | "lorem"
  | "type-scale"
  | "contrast"
  | "social-sizes"
  | "px-rem"
  | "components"
  | "persian-text"
  | "color-converter"
  | "image-palette"
  | "gradient"
  | "box-shadow";

const INK = "#1a1714";
const PURPLE = "#7c5cfc";
const PAPER = "#FFFFFF";
const SOFT = "#efe9ff";
const LINE = "#d9d1c5";

const s = { stroke: INK, strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function Cursor({ x, y, color = INK }: { x: number; y: number; color?: string }) {
  return (
    <path
      d={`M${x} ${y} l0 18 l5 -5 l4 8 l3 -1.5 l-4 -8 l7 0 z`}
      fill={color}
      stroke={PAPER}
      strokeWidth={1.5}
      strokeLinejoin="round"
    />
  );
}

function Spark({ x, y, r = 7, color = PURPLE }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <path
      d={`M${x} ${y - r}C${x + r * 0.12} ${y - r * 0.12} ${x + r * 0.12} ${y - r * 0.12} ${x + r} ${y}C${x + r * 0.12} ${y + r * 0.12} ${x + r * 0.12} ${y + r * 0.12} ${x} ${y + r}C${x - r * 0.12} ${y + r * 0.12} ${x - r * 0.12} ${y + r * 0.12} ${x - r} ${y}C${x - r * 0.12} ${y - r * 0.12} ${x - r * 0.12} ${y - r * 0.12} ${x} ${y - r}Z`}
      fill={color}
    />
  );
}

const ART: Record<ToolArtKey, ReactNode> = {
  brief: (
    <>
      <rect x="92" y="34" width="136" height="150" rx="10" fill={PAPER} {...s} transform="rotate(-4 160 110)" />
      <g transform="rotate(-4 160 110)">
        <rect x="108" y="52" width="60" height="9" rx="4.5" fill={INK} />
        {[76, 92, 108].map((y, i) => (
          <g key={y}>
            <rect x="108" y={y} width="12" height="12" rx="3" fill={i < 2 ? PURPLE : PAPER} stroke={i < 2 ? PURPLE : INK} strokeWidth={2} />
            {i < 2 && <path d={`M111 ${y + 6} l2.5 2.5 l4.5 -5`} stroke={PAPER} strokeWidth={2} fill="none" strokeLinecap="round" />}
            <rect x="128" y={y + 3} width={[72, 56, 64][i]} height="6" rx="3" fill={LINE} />
          </g>
        ))}
        <rect x="108" y="136" width="104" height="30" rx="6" fill={SOFT} />
        <rect x="116" y="144" width="60" height="5" rx="2.5" fill={PURPLE} opacity={0.5} />
        <rect x="116" y="154" width="40" height="5" rx="2.5" fill={PURPLE} opacity={0.3} />
      </g>
      <rect x="214" y="26" width="58" height="26" rx="13" fill={PURPLE} transform="rotate(8 243 39)" />
      <text x="243" y="44" textAnchor="middle" fontSize="12" fontWeight="800" fill={PAPER} transform="rotate(8 243 39)" fontFamily="inherit">
        بریف
      </text>
      <Spark x={74} y={60} r={8} color={INK} />
    </>
  ),
  color: (
    <>
      {Array.from({ length: 12 }, (_, i) => {
        const a0 = ((i * 30 - 90) * Math.PI) / 180;
        const a1 = (((i + 1) * 30 - 90) * Math.PI) / 180;
        const r = 66;
        const cx = 130;
        const cy = 104;
        return (
          <path
            key={i}
            d={`M${cx} ${cy} L${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} Z`}
            fill={`hsl(${i * 30} 78% 62%)`}
            stroke={PAPER}
            strokeWidth={2}
          />
        );
      })}
      <circle cx="130" cy="104" r="26" fill={PAPER} {...s} />
      <circle cx="130" cy="104" r="66" fill="none" {...s} />
      <circle cx="163" cy="47" r="8" fill={PAPER} {...s} />
      <circle cx="97" cy="161" r="8" fill={PAPER} {...s} />
      <path d="M163 47 L130 104 L97 161" stroke={INK} strokeWidth={1.5} strokeDasharray="3 4" fill="none" />
      {["#F2B134", "#2CA6A4", "#7c5cfc"].map((c, i) => (
        <rect key={c} x="222" y={48 + i * 40} width="56" height="30" rx="8" fill={c} {...s} />
      ))}
    </>
  ),
  "fonts-fa": (
    <>
      <line x1="40" y1="128" x2="280" y2="128" stroke={PURPLE} strokeWidth={1.5} strokeDasharray="4 4" />
      <line x1="40" y1="78" x2="280" y2="78" stroke={LINE} strokeWidth={1.5} strokeDasharray="4 4" />
      <text x="160" y="128" textAnchor="middle" fontSize="92" fontWeight="900" fill={INK} fontFamily="inherit">
        آبی
      </text>
      <rect x="70" y="160" width="180" height="6" rx="3" fill={LINE} />
      <rect x="70" y="160" width="118" height="6" rx="3" fill={INK} />
      <circle cx="188" cy="163" r="9" fill={PURPLE} stroke={PAPER} strokeWidth={3} />
      <text x="282" y="74" textAnchor="end" fontSize="10" fontWeight="700" fill={PURPLE} fontFamily="ui-monospace, monospace">
        x-height
      </text>
    </>
  ),
  "fonts-en": (
    <>
      <line x1="40" y1="132" x2="280" y2="132" stroke={PURPLE} strokeWidth={1.5} strokeDasharray="4 4" />
      <line x1="40" y1="56" x2="280" y2="56" stroke={LINE} strokeWidth={1.5} strokeDasharray="4 4" />
      <text x="120" y="132" textAnchor="middle" fontSize="96" fill={INK} fontFamily="Georgia, 'Times New Roman', serif">
        Aa
      </text>
      <text x="222" y="132" textAnchor="middle" fontSize="64" fontWeight="800" fill={PURPLE} fontFamily="ui-sans-serif, system-ui, sans-serif">
        g
      </text>
      <rect x="60" y="156" width="200" height="22" rx="11" fill={PAPER} {...s} />
      <text x="160" y="171" textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} fontFamily="ui-monospace, monospace" letterSpacing="2">
        THE QUICK BROWN FOX
      </text>
    </>
  ),
  prompts: (
    <>
      <rect x="54" y="38" width="150" height="46" rx="14" fill={PAPER} {...s} />
      <rect x="70" y="52" width="96" height="6" rx="3" fill={LINE} />
      <rect x="70" y="64" width="70" height="6" rx="3" fill={LINE} />
      <rect x="116" y="100" width="150" height="66" rx="14" fill={INK} />
      <rect x="132" y="116" width="104" height="6" rx="3" fill={PAPER} opacity={0.85} />
      <rect x="132" y="128" width="118" height="6" rx="3" fill={PAPER} opacity={0.5} />
      <rect x="132" y="140" width="80" height="6" rx="3" fill={PAPER} opacity={0.5} />
      <Spark x={262} y={92} r={12} />
      <Spark x={240} y={60} r={6} color={INK} />
    </>
  ),
  resources: (
    <>
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => {
          const i = r * 3 + c;
          const fill = [INK, PAPER, SOFT, PAPER, PURPLE, PAPER, SOFT, PAPER, INK][i];
          const fg = fill === INK || fill === PURPLE ? PAPER : INK;
          return (
            <g key={i}>
              <rect x={86 + c * 52} y={30 + r * 50} width="42" height="42" rx="11" fill={fill} {...s} />
              <text x={107 + c * 52} y={57 + r * 50} textAnchor="middle" fontSize="15" fontWeight="900" fill={fg} fontFamily="ui-sans-serif, system-ui, sans-serif">
                {"FLPMIRGUS"[i]}
              </text>
            </g>
          );
        }),
      )}
      <path d="M244 40 h26 v40 l-13 -9 l-13 9 z" fill={PURPLE} {...s} />
    </>
  ),
  "ux-laws": (
    <>
      <circle cx="226" cy="98" r="40" fill={SOFT} stroke={PURPLE} strokeWidth={2} />
      <circle cx="226" cy="98" r="12" fill={PURPLE} />
      <circle cx="96" cy="58" r="10" fill={PAPER} {...s} />
      <path d="M96 58 L226 98" stroke={INK} strokeWidth={1.5} strokeDasharray="4 5" />
      <text x="160" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK} fontFamily="ui-monospace, monospace">
        D
      </text>
      <path d="M186 150 h80" {...s} />
      <path d="M186 145 v10 M266 145 v10" {...s} />
      <text x="226" y="172" textAnchor="middle" fontSize="12" fontWeight="700" fill={INK} fontFamily="ui-monospace, monospace">
        W
      </text>
      <Cursor x={92} y={110} />
      <text x="40" y="34" fontSize="13" fontWeight="800" fill={PURPLE} fontFamily="ui-monospace, monospace">
        T = a + b·log(1+D/W)
      </text>
    </>
  ),
  lorem: (
    <>
      <rect x="60" y="30" width="200" height="146" rx="12" fill={PAPER} {...s} />
      {[52, 68, 84, 100, 116, 132, 148].map((y, i) => (
        <rect key={y} x={i === 6 ? 140 : 80} y={y} width={i === 6 ? 160 - 60 : 160} height="7" rx="3.5" fill={i === 2 ? PURPLE : LINE} />
      ))}
      <rect x="212" y="138" width="2" height="22" fill={PURPLE} />
      <rect x="226" y="18" width="56" height="26" rx="13" fill={INK} />
      <text x="254" y="35" textAnchor="middle" fontSize="12" fontWeight="800" fill={PAPER} fontFamily="inherit">
        لورم
      </text>
    </>
  ),
  "type-scale": (
    <>
      {[
        { size: 50, y: 78, label: "3.05" },
        { size: 36, y: 122, label: "1.95" },
        { size: 26, y: 156, label: "1.25" },
        { size: 17, y: 182, label: "1.00" },
      ].map(({ size, y, label }, i) => (
        <g key={label}>
          <text x="272" y={y} textAnchor="end" fontSize={size} fontWeight="900" fill={i === 0 ? PURPLE : INK} fontFamily="inherit">
            طراحی
          </text>
          <text x="44" y={y - 2} fontSize="11" fontWeight="700" fill="#a09990" fontFamily="ui-monospace, monospace">
            {label}rem
          </text>
          <line x1="108" y1={y - 6} x2="132" y2={y - 6} stroke={LINE} strokeWidth={1.5} strokeDasharray="2 3" />
        </g>
      ))}
    </>
  ),
  contrast: (
    <>
      <rect x="60" y="40" width="120" height="120" rx="14" fill={INK} />
      <rect x="140" y="56" width="120" height="120" rx="14" fill={PAPER} {...s} />
      <text x="110" y="108" textAnchor="middle" fontSize="40" fontWeight="900" fill={PAPER} fontFamily="inherit">
        آ
      </text>
      <text x="210" y="128" textAnchor="middle" fontSize="40" fontWeight="900" fill={INK} fontFamily="inherit">
        آ
      </text>
      <rect x="196" y="22" width="84" height="28" rx="14" fill={PURPLE} />
      <text x="238" y="41" textAnchor="middle" fontSize="13" fontWeight="800" fill={PAPER} fontFamily="ui-monospace, monospace">
        AA ✓ 4.5
      </text>
    </>
  ),
  "social-sizes": (
    <>
      <rect x="62" y="44" width="96" height="96" rx="8" fill={PAPER} {...s} />
      <rect x="132" y="34" width="84" height="105" rx="8" fill={SOFT} stroke={PURPLE} strokeWidth={2} />
      <rect x="196" y="22" width="66" height="117" rx="10" fill={INK} />
      <rect x="206" y="34" width="46" height="6" rx="3" fill={PAPER} opacity={0.4} />
      {[
        { x: 110, t: "1:1" },
        { x: 174, t: "4:5" },
        { x: 229, t: "9:16" },
      ].map(({ x, t }) => (
        <text key={t} x={x} y="164" textAnchor="middle" fontSize="12" fontWeight="800" fill={INK} fontFamily="ui-monospace, monospace">
          {t}
        </text>
      ))}
      <Spark x={60} y={30} r={7} />
    </>
  ),
  "px-rem": (
    <>
      <rect x="40" y="110" width="240" height="40" rx="8" fill={PAPER} {...s} />
      {Array.from({ length: 23 }, (_, i) => (
        <line key={i} x1={50 + i * 10} y1="110" x2={50 + i * 10} y2={i % 5 === 0 ? 132 : 122} stroke={INK} strokeWidth={1.5} />
      ))}
      <rect x="70" y="40" width="72" height="44" rx="10" fill={INK} />
      <text x="106" y="68" textAnchor="middle" fontSize="16" fontWeight="800" fill={PAPER} fontFamily="ui-monospace, monospace">
        16px
      </text>
      <text x="160" y="69" textAnchor="middle" fontSize="20" fontWeight="800" fill={INK} fontFamily="ui-monospace, monospace">
        =
      </text>
      <rect x="178" y="40" width="72" height="44" rx="10" fill={PURPLE} />
      <text x="214" y="68" textAnchor="middle" fontSize="16" fontWeight="800" fill={PAPER} fontFamily="ui-monospace, monospace">
        1rem
      </text>
    </>
  ),
  components: (
    <>
      <rect x="52" y="34" width="104" height="36" rx="10" fill={INK} />
      <rect x="78" y="49" width="52" height="6" rx="3" fill={PAPER} />
      <rect x="172" y="38" width="56" height="28" rx="14" fill={PURPLE} />
      <circle cx="214" cy="52" r="10" fill={PAPER} />
      <rect x="52" y="88" width="176" height="36" rx="10" fill={PAPER} {...s} />
      <rect x="66" y="103" width="70" height="6" rx="3" fill={LINE} />
      <rect x="196" y="98" width="2" height="16" fill={PURPLE} />
      <rect x="52" y="142" width="20" height="20" rx="5" fill={PURPLE} />
      <path d="M57 152 l4 4 l7 -8" stroke={PAPER} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      <rect x="82" y="149" width="60" height="6" rx="3" fill={LINE} />
      <rect x="244" y="34" width="36" height="128" rx="10" fill={SOFT} stroke={PURPLE} strokeWidth={2} strokeDasharray="5 4" />
      <Cursor x={250} y={110} color={PURPLE} />
    </>
  ),
  "persian-text": (
    <>
      <rect x="54" y="30" width="212" height="112" rx="14" fill={PAPER} {...s} />
      <text x="150" y="104" textAnchor="end" fontSize="54" fontWeight="900" fill={INK} fontFamily="inherit">
        روم
      </text>
      <rect x="156" y="62" width="5" height="52" rx="2.5" fill={PURPLE} />
      <text x="167" y="104" textAnchor="start" fontSize="54" fontWeight="900" fill={INK} fontFamily="inherit">
        می
      </text>
      <rect x="54" y="154" width="98" height="30" rx="15" fill={INK} />
      <text x="103" y="174" textAnchor="middle" fontSize="13" fontWeight="800" fill={PAPER} fontFamily="ui-monospace, monospace">
        123 → ۱۲۳
      </text>
      <rect x="164" y="154" width="102" height="30" rx="15" fill={SOFT} stroke={PURPLE} strokeWidth={2} />
      <text x="215" y="175" textAnchor="middle" fontSize="15" fontWeight="800" fill={PURPLE} fontFamily="inherit" direction="rtl" unicodeBidi="embed">
        ي ← ی
      </text>
      <Spark x={262} y={28} r={9} />
    </>
  ),
  "color-converter": (
    <>
      <circle cx="92" cy="100" r="52" fill={PURPLE} {...s} />
      <circle cx="92" cy="100" r="20" fill={PAPER} opacity={0.25} />
      {[
        { y: 42, t: "#7C5CFC", dark: true },
        { y: 86, t: "rgb(124 92 252)", dark: false },
        { y: 130, t: "oklch(60% .23 287)", dark: false },
      ].map(({ y, t, dark }) => (
        <g key={t}>
          <rect x="162" y={y} width="126" height="30" rx="8" fill={dark ? INK : PAPER} {...s} />
          <text x="225" y={y + 19.5} textAnchor="middle" fontSize="10.5" fontWeight="700" fill={dark ? PAPER : INK} fontFamily="ui-monospace, monospace">
            {t}
          </text>
        </g>
      ))}
      <path d="M146 100 h12 M152 94 l6 6 l-6 6" {...s} fill="none" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={40 + i * 22} y="168" width="20" height="14" rx="4" fill={`hsl(252 ${90 - i * 6}% ${86 - i * 12}%)`} stroke={INK} strokeWidth={1.5} />
      ))}
    </>
  ),
  "image-palette": (
    <>
      <rect x="44" y="26" width="160" height="112" rx="12" fill="#F2B134" {...s} />
      <circle cx="160" cy="58" r="14" fill={PAPER} />
      <path d="M45 120 L95 70 L130 104 L152 86 L203 128 L203 126 Q203 137 192 137 L56 137 Q45 137 45 126 Z" fill="#2CA6A4" />
      <path d="M45 132 L95 96 L140 137 L56 137 Q45 137 45 128 Z" fill={INK} opacity={0.85} />
      <rect x="44" y="26" width="160" height="112" rx="12" fill="none" {...s} />
      {["#F2B134", "#2CA6A4", "#1A1714", PAPER, PURPLE].map((c, i) => (
        <rect key={c} x={44 + i * 33} y="152" width="28" height="28" rx="7" fill={c} {...s} />
      ))}
      <rect x="226" y="40" width="58" height="96" rx="12" fill={PAPER} {...s} />
      {["#F2B134", "#2CA6A4", INK].map((c, i) => (
        <g key={c}>
          <rect x="236" y={52 + i * 26} width="14" height="14" rx="4" fill={c} />
          <rect x="256" y={57 + i * 26} width="18" height="5" rx="2.5" fill={LINE} />
        </g>
      ))}
      <Cursor x={118} y={82} color={PURPLE} />
    </>
  ),
  gradient: (
    <>
      <defs>
        <linearGradient id="ta-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={PURPLE} />
          <stop offset="1" stopColor="#F2B134" />
        </linearGradient>
        <linearGradient id="ta-gradient-bar" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={PURPLE} />
          <stop offset="1" stopColor="#F2B134" />
        </linearGradient>
      </defs>
      <rect x="50" y="24" width="220" height="112" rx="16" fill="url(#ta-gradient)" {...s} />
      <circle cx="232" cy="62" r="20" fill="none" stroke={PAPER} strokeWidth={2} opacity={0.9} />
      <path d="M232 62 L246 48" stroke={PAPER} strokeWidth={2.5} strokeLinecap="round" />
      <circle cx="232" cy="62" r="3" fill={PAPER} />
      <text x="232" y="98" textAnchor="middle" fontSize="11" fontWeight="800" fill={PAPER} fontFamily="ui-monospace, monospace">
        135°
      </text>
      <rect x="50" y="156" width="220" height="12" rx="6" fill="url(#ta-gradient-bar)" {...s} />
      {[
        { x: 50, c: PURPLE },
        { x: 270, c: "#F2B134" },
      ].map(({ x, c }) => (
        <circle key={x} cx={x} cy="162" r="10" fill={c} stroke={INK} strokeWidth={2} />
      ))}
      <circle cx="160" cy="162" r="7" fill={PAPER} stroke={INK} strokeWidth={2} strokeDasharray="3 3" />
    </>
  ),
  "box-shadow": (
    <>
      <defs>
        <filter id="ta-shadow" x="-40%" y="-40%" width="180%" height="200%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor={INK} floodOpacity="0.28" />
        </filter>
      </defs>
      <rect x="86" y="40" width="148" height="104" rx="16" fill={PAPER} filter="url(#ta-shadow)" />
      <rect x="86" y="40" width="148" height="104" rx="16" fill="none" {...s} />
      <rect x="104" y="108" width="80" height="7" rx="3.5" fill={LINE} />
      <rect x="104" y="122" width="52" height="7" rx="3.5" fill={LINE} />
      <rect x="104" y="58" width="34" height="34" rx="9" fill={SOFT} stroke={PURPLE} strokeWidth={2} />
      <path d="M86 160 h148" stroke={PURPLE} strokeWidth={1.5} strokeDasharray="4 4" />
      <path d="M252 46 v94" stroke={INK} strokeWidth={1.5} />
      <path d="M248 46 h8 M248 140 h8" stroke={INK} strokeWidth={1.5} />
      <text x="262" y="97" fontSize="11" fontWeight="800" fill={PURPLE} fontFamily="ui-monospace, monospace">
        y
      </text>
      <text x="160" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} fontFamily="ui-monospace, monospace">
        0 14px 24px
      </text>
    </>
  ),
};

/** قاب کارت: زمینهٔ کِرِم نقطه‌چین با تصویر وسطش */
export default function ToolArt({ art, className = "" }: { art: ToolArtKey; className?: string }) {
  return (
    <div
      className={`relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F3EEE6] ${className}`}
      style={{ backgroundImage: "radial-gradient(#1a171418 1px, transparent 1px)", backgroundSize: "14px 14px" }}
      aria-hidden
    >
      <svg viewBox="0 0 320 200" direction="ltr" className="absolute inset-0 w-full h-full transition-transform duration-500 group-hover:scale-[1.04]">
        {ART[art]}
      </svg>
    </div>
  );
}
