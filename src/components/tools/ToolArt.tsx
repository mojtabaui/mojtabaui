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
  | "box-shadow"
  | "learn-ux"
  | "learn-ui"
  | "learn-brand"
  | "icons"
  | "mockups"
  | "illustrations"
  | "inspiration"
  | "blogs"
  | "ai-tools"
  | "video"
  | "voice"
  | "book"
  | "certificate"
  | "graduates"
  | "contract"
  | "client-brief"
  | "tailwind-palette"
  | "color-blindness"
  | "date"
  | "aspect-ratio"
  | "app-icon"
  | "quiz";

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
  "learn-ux": (
    <>
      <path d="M94 100 H126 M194 100 H222" stroke={INK} strokeWidth={2} strokeDasharray="4 5" strokeLinecap="round" />
      <circle cx="66" cy="100" r="28" fill={PAPER} {...s} />
      <circle cx="57" cy="94" r="3" fill={INK} />
      <circle cx="75" cy="94" r="3" fill={INK} />
      <path d="M55 106 q11 10 22 0" fill="none" {...s} />
      <rect x="128" y="70" width="64" height="60" rx="12" fill={PAPER} {...s} />
      <rect x="140" y="84" width="40" height="7" rx="3.5" fill={INK} />
      <rect x="140" y="98" width="30" height="6" rx="3" fill={LINE} />
      <rect x="140" y="110" width="36" height="6" rx="3" fill={LINE} />
      <path d="M254 68 l32 32 l-32 32 l-32 -32 z" fill={SOFT} stroke={PURPLE} strokeWidth={2} strokeLinejoin="round" />
      <path d="M243 100 l8 8 l14 -16" fill="none" stroke={PURPLE} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <Spark x={104} y={52} r={8} />
      <Spark x={206} y={150} r={6} color={INK} />
    </>
  ),
  "learn-ui": (
    <>
      <rect x="108" y="22" width="104" height="160" rx="18" fill={PAPER} {...s} />
      <rect x="146" y="30" width="28" height="6" rx="3" fill={INK} />
      <rect x="120" y="48" width="80" height="44" rx="10" fill="#fde5d6" />
      <circle cx="140" cy="70" r="10" fill="#e0783f" />
      <rect x="120" y="102" width="52" height="7" rx="3.5" fill={INK} />
      <rect x="120" y="116" width="72" height="6" rx="3" fill={LINE} />
      <rect x="120" y="128" width="60" height="6" rx="3" fill={LINE} />
      <rect x="120" y="146" width="80" height="24" rx="12" fill={PURPLE} />
      <rect x="146" y="155" width="28" height="6" rx="3" fill={PAPER} />
      <rect x="40" y="60" width="48" height="48" rx="12" fill={SOFT} stroke={PURPLE} strokeWidth={2} />
      <text x="64" y="92" textAnchor="middle" fontSize="24" fontWeight="800" fill={PURPLE} fontFamily="ui-sans-serif, system-ui">Aa</text>
      {["#1a1714", "#7c5cfc", "#e0783f"].map((c, i) => (
        <circle key={c} cx="252" cy={64 + i * 30} r="11" fill={c} stroke={PAPER} strokeWidth={2} />
      ))}
      <Cursor x={196} y={158} />
    </>
  ),
  "learn-brand": (
    <>
      <rect x="84" y="36" width="152" height="132" rx="16" fill={PAPER} {...s} />
      <circle cx="160" cy="76" r="22" fill={SOFT} stroke={PURPLE} strokeWidth={2} />
      <circle cx="160" cy="70" r="7" fill={PURPLE} />
      <path d="M147 88 q13 -13 26 0" fill="none" stroke={PURPLE} strokeWidth={2} strokeLinecap="round" />
      <rect x="130" y="108" width="60" height="8" rx="4" fill={INK} />
      <rect x="118" y="124" width="84" height="6" rx="3" fill={LINE} />
      <rect x="126" y="142" width="68" height="18" rx="9" fill={INK} />
      <circle cx="244" cy="50" r="18" fill={PURPLE} stroke={PAPER} strokeWidth={3} />
      <text x="244" y="57" textAnchor="middle" fontSize="19" fontWeight="800" fill={PAPER} fontFamily="ui-sans-serif, system-ui">@</text>
      <rect x="40" y="118" width="58" height="28" rx="14" fill="#fde5d6" stroke="#e0783f" strokeWidth={2} />
      <path d="M57 129 c-4 -5 -10 1 0 9 c10 -8 4 -14 0 -9 z" fill="#e0783f" />
      <rect x="70" y="128" width="18" height="6" rx="3" fill="#e0783f" />
      <Spark x={262} y={140} r={8} color={INK} />
    </>
  ),
  icons: (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 76 + (i % 3) * 60;
        const y = 44 + Math.floor(i / 3) * 60;
        const hot = i === 4;
        const c = hot ? PAPER : INK;
        return (
          <g key={i}>
            <rect x={x} y={y} width="48" height="48" rx="13" fill={hot ? PURPLE : PAPER} stroke={hot ? PURPLE : INK} strokeWidth={2} />
            <g fill="none" stroke={c} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${x + 24} ${y + 24})`}>
              {i === 0 && <path d="M0 9 c-14 -9 -8 -20 0 -12 c8 -8 14 3 0 12 z" />}
              {i === 1 && <path d="M0 -10 l3 7 l7.5 .8 l-5.6 5 l1.7 7.4 l-6.6 -3.9 l-6.6 3.9 l1.7 -7.4 l-5.6 -5 l7.5 -.8 z" />}
              {i === 2 && <><circle r="7" cx="-2" cy="-2" /><path d="M3.5 3.5 l6 6" /></>}
              {i === 3 && <path d="M-9 0 l9 -8 l9 8 M-6 -2 v10 h12 v-10" />}
              {i === 4 && <path d="M-8 0 h16 M0 -8 v16" />}
              {i === 5 && <><circle r="4" cy="-4" /><path d="M-8 9 q8 -10 16 0" /></>}
            </g>
          </g>
        );
      })}
    </>
  ),
  mockups: (
    <>
      <rect x="62" y="48" width="170" height="104" rx="10" fill={PAPER} {...s} />
      <rect x="74" y="60" width="146" height="80" rx="4" fill={SOFT} />
      <rect x="86" y="74" width="60" height="8" rx="4" fill={PURPLE} />
      <rect x="86" y="90" width="90" height="6" rx="3" fill={PURPLE} opacity={0.35} />
      <rect x="86" y="102" width="70" height="6" rx="3" fill={PURPLE} opacity={0.35} />
      <path d="M44 152 h206 l-10 14 h-186 z" fill={PAPER} {...s} />
      <rect x="216" y="78" width="60" height="104" rx="12" fill={PAPER} {...s} />
      <rect x="224" y="92" width="44" height="50" rx="6" fill="#fde5d6" />
      <rect x="224" y="150" width="30" height="6" rx="3" fill={INK} />
      <rect x="224" y="162" width="44" height="10" rx="5" fill={PURPLE} />
      <Spark x={48} y={52} r={8} color={INK} />
    </>
  ),
  illustrations: (
    <>
      <rect x="70" y="42" width="160" height="116" rx="12" fill={PAPER} {...s} transform="rotate(-3 150 100)" />
      <g transform="rotate(-3 150 100)">
        <rect x="82" y="54" width="136" height="92" rx="6" fill={SOFT} />
        <circle cx="188" cy="80" r="13" fill="#F2B134" />
        <path d="M82 146 l38 -46 l26 30 l18 -18 l54 34 z" fill={PURPLE} />
        <path d="M82 146 l38 -46 l26 30" fill="none" stroke={PAPER} strokeWidth={2} strokeLinejoin="round" />
      </g>
      <g transform="rotate(35 250 120)">
        <rect x="243" y="70" width="14" height="78" rx="3" fill="#e0783f" {...s} />
        <path d="M243 148 l7 16 l7 -16 z" fill={PAPER} {...s} />
        <rect x="243" y="70" width="14" height="12" rx="3" fill={INK} />
      </g>
      <Spark x={54} y={64} r={8} />
    </>
  ),
  inspiration: (
    <>
      <rect x="52" y="54" width="88" height="104" rx="10" fill="#fde5d6" {...s} transform="rotate(-7 96 106)" />
      <rect x="182" y="50" width="88" height="104" rx="10" fill={SOFT} {...s} transform="rotate(6 226 102)" />
      <rect x="112" y="38" width="96" height="124" rx="12" fill={PAPER} {...s} />
      <rect x="122" y="48" width="76" height="60" rx="7" fill={PURPLE} />
      <circle cx="146" cy="72" r="9" fill={PAPER} opacity={0.9} />
      <path d="M122 108 l24 -20 l18 14 l14 -10 l20 16 z" fill={PAPER} opacity={0.35} />
      <rect x="122" y="118" width="48" height="7" rx="3.5" fill={INK} />
      <rect x="122" y="132" width="66" height="6" rx="3" fill={LINE} />
      <rect x="122" y="144" width="40" height="6" rx="3" fill={LINE} />
      <circle cx="160" cy="36" r="6" fill="#e0783f" stroke={INK} strokeWidth={2} />
      <Spark x={274} y={44} r={8} color={INK} />
    </>
  ),
  blogs: (
    <>
      <rect x="56" y="40" width="130" height="124" rx="12" fill={PAPER} {...s} />
      <rect x="70" y="56" width="70" height="10" rx="5" fill={INK} />
      <rect x="70" y="76" width="102" height="34" rx="6" fill={SOFT} />
      <rect x="70" y="120" width="102" height="6" rx="3" fill={LINE} />
      <rect x="70" y="132" width="84" height="6" rx="3" fill={LINE} />
      <rect x="70" y="144" width="94" height="6" rx="3" fill={LINE} />
      <rect x="218" y="52" width="36" height="62" rx="18" fill={PURPLE} {...s} />
      <path d="M206 100 q0 32 30 32 q30 0 30 -32 M236 132 v22 M220 154 h32" fill="none" {...s} />
      <path d="M228 70 h16 M228 82 h16" stroke={PAPER} strokeWidth={2} strokeLinecap="round" />
      <Spark x={202} y={44} r={7} color={INK} />
    </>
  ),
  "ai-tools": (
    <>
      <rect x="60" y="46" width="170" height="92" rx="16" fill={PAPER} {...s} />
      <path d="M96 138 l-4 24 l28 -24 z" fill={PAPER} {...s} />
      <path d="M92 137 h30" stroke={PAPER} strokeWidth={4} />
      <rect x="78" y="66" width="96" height="8" rx="4" fill={INK} />
      <rect x="78" y="84" width="134" height="6" rx="3" fill={LINE} />
      <rect x="78" y="98" width="110" height="6" rx="3" fill={LINE} />
      <rect x="78" y="112" width="60" height="6" rx="3" fill={LINE} />
      <circle cx="244" cy="60" r="30" fill={PURPLE} stroke={PAPER} strokeWidth={4} />
      <Spark x={244} y={60} r={16} color={PAPER} />
      <Spark x={262} y={118} r={9} />
      <Spark x={46} y={40} r={7} color={INK} />
    </>
  ),
  video: (
    <>
      <rect x="56" y="36" width="208" height="128" rx="14" fill={INK} {...s} />
      <rect x="66" y="46" width="188" height="92" rx="8" fill="#2d2926" />
      <circle cx="160" cy="92" r="24" fill={PURPLE} />
      <path d="M153 80 l20 12 l-20 12 z" fill={PAPER} />
      <rect x="70" y="148" width="180" height="5" rx="2.5" fill="#4a4540" />
      <rect x="70" y="148" width="74" height="5" rx="2.5" fill={PURPLE} />
      <circle cx="144" cy="150.5" r="6" fill={PAPER} />
      <Spark x={278} y={40} r={8} color={INK} />
      <Spark x={42} y={150} r={7} />
    </>
  ),
  voice: (
    <>
      <rect x="50" y="62" width="220" height="76" rx="38" fill={PAPER} {...s} />
      <circle cx="88" cy="100" r="24" fill={PURPLE} />
      <path d="M81 89 l18 11 l-18 11 z" fill={PAPER} />
      {[14, 26, 18, 34, 22, 40, 16, 30, 20, 36, 12, 24].map((h, i) => (
        <rect key={i} x={126 + i * 11} y={100 - h / 2} width="5" height={h} rx="2.5" fill={i < 5 ? PURPLE : LINE} />
      ))}
      <rect x="216" y="34" width="52" height="24" rx="12" fill={INK} />
      <text x="242" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill={PAPER} fontFamily="ui-monospace, monospace">07:24</text>
      <Spark x={60} y={46} r={8} color={INK} />
    </>
  ),
  book: (
    <>
      <path d="M160 58 q-44 -18 -92 -6 v104 q48 -12 92 6 z" fill={PAPER} {...s} />
      <path d="M160 58 q44 -18 92 -6 v104 q-48 -12 -92 6 z" fill={SOFT} {...s} />
      <path d="M84 76 q32 -6 60 4 M84 94 q32 -6 60 4 M84 112 q32 -6 60 4" fill="none" stroke={LINE} strokeWidth={5} strokeLinecap="round" />
      <path d="M176 80 q28 -10 60 -4 M176 98 q28 -10 60 -4" fill="none" stroke={PURPLE} strokeWidth={5} strokeLinecap="round" opacity={0.45} />
      <path d="M214 40 v52 l11 -9 l11 9 v-52 z" fill="#e0783f" {...s} />
      <Spark x={52} y={44} r={8} color={INK} />
    </>
  ),
  certificate: (
    <>
      <rect x="70" y="40" width="180" height="120" rx="10" fill={PAPER} {...s} />
      <rect x="82" y="52" width="156" height="96" rx="5" fill="none" stroke={LINE} strokeWidth={2} />
      <path d="M112 76 h96" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M124 96 h72 M134 110 h52" fill="none" stroke={LINE} strokeWidth={5} strokeLinecap="round" />
      <path d="M212 148 l-8 32 l16 -10 l16 10 l-8 -32" fill="#e0783f" {...s} />
      <circle cx="220" cy="138" r="19" fill={PURPLE} {...s} />
      <path d="M211 138 l6 6 l11 -12" fill="none" stroke={PAPER} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      <Spark x={50} y={40} r={7} color={INK} />
    </>
  ),
  graduates: (
    <>
      <ellipse cx="160" cy="166" rx="74" ry="7" fill={LINE} opacity={0.6} />
      <path d="M116 104 v32 q44 26 88 0 v-32" fill={SOFT} {...s} />
      <path d="M160 58 l88 36 l-88 36 l-88 -36 z" fill={INK} {...s} />
      <path d="M248 94 v38" fill="none" {...s} />
      <path d="M241 132 h14 l-3 20 h-8 z" fill="#e0783f" {...s} />
      <Spark x={60} y={50} r={8} />
      <Spark x={270} y={56} r={5} color={INK} />
    </>
  ),
  contract: (
    <>
      <rect x="112" y="30" width="128" height="150" rx="8" fill={SOFT} {...s} transform="rotate(5 176 105)" />
      <rect x="92" y="26" width="128" height="152" rx="8" fill={PAPER} {...s} />
      <path d="M126 48 h60" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      {[70, 84, 98, 112].map((y, i) => (
        <path key={y} d={`M108 ${y} h${[96, 80, 92, 64][i]}`} fill="none" stroke={LINE} strokeWidth={5} strokeLinecap="round" />
      ))}
      <path d="M108 146 q10 -14 18 -2 t18 -4 t16 2" fill="none" stroke={PURPLE} strokeWidth={3} strokeLinecap="round" />
      <path d="M108 158 h48" fill="none" stroke={INK} strokeWidth={2} strokeDasharray="4 4" />
      <path d="M232 70 l14 14 l-46 46 l-18 4 l4 -18 z" fill="#F2B134" {...s} />
      <path d="M232 70 l14 14" fill="none" {...s} />
      <Spark x={64} y={62} r={8} color={INK} />
    </>
  ),
  "client-brief": (
    <>
      <rect x="70" y="32" width="180" height="136" rx="14" fill={PAPER} {...s} />
      <rect x="86" y="48" width="70" height="8" rx="4" fill={INK} />
      {[68, 104].map((y, i) => (
        <g key={y}>
          <rect x="86" y={y} width="148" height="26" rx="8" fill={i ? SOFT : PAPER} stroke={i ? PURPLE : LINE} strokeWidth={2} />
          <rect x="96" y={y + 10} width={i ? 70 : 96} height="6" rx="3" fill={i ? PURPLE : LINE} opacity={i ? 0.6 : 1} />
        </g>
      ))}
      <rect x="86" y="140" width="148" height="8" rx="4" fill={LINE} />
      <rect x="86" y="140" width="96" height="8" rx="4" fill={PURPLE} />
      <circle cx="252" cy="44" r="20" fill={PURPLE} {...s} />
      <text x="252" y="51" textAnchor="middle" fontSize="20" fontWeight="900" fill={PAPER} fontFamily="inherit">؟</text>
      <Cursor x={196} y={112} />
    </>
  ),
  quiz: (
    <>
      <rect x="96" y="22" width="96" height="160" rx="16" fill={INK} {...s} />
      <rect x="104" y="34" width="80" height="136" rx="10" fill={SOFT} />
      <circle cx="144" cy="78" r="22" fill={PURPLE} {...s} />
      <path d="M134 78 l7 7 l13 -14" fill="none" stroke={PAPER} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      <rect x="116" y="112" width="56" height="7" rx="3.5" fill={INK} />
      <rect x="122" y="126" width="44" height="5" rx="2.5" fill={PURPLE} opacity={0.5} />
      <rect x="208" y="54" width="62" height="24" rx="12" fill={PAPER} {...s} />
      <rect x="208" y="88" width="62" height="24" rx="12" fill="#F2B134" {...s} />
      <rect x="208" y="122" width="62" height="24" rx="12" fill={PAPER} {...s} />
      <Spark x={64} y={60} r={9} />
      <Spark x={70} y={150} r={6} color={INK} />
    </>
  ),
  "tailwind-palette": (
    <>
      {["#F6F6FF", "#E9E9FF", "#D5D4FF", "#BCB7FF", "#9D91FF", "#7C5CFC", "#7051E9", "#5C3FC3", "#4A32A0", "#3D2B83", "#241754"].map((c, i) => (
        <rect key={c} x={34 + i * 23} y={62} width={20} height={76} rx={6} fill={c} stroke={INK} strokeWidth={i === 5 ? 2.5 : 1.2} />
      ))}
      <rect x="140" y="36" width="44" height="18" rx="9" fill={INK} />
      <text x="162" y="49" textAnchor="middle" fontSize="10" fontWeight="800" fill={PAPER} fontFamily="ui-monospace, monospace">
        500
      </text>
      <text x="40" y="164" fontSize="12" fontWeight="700" fill={INK} fontFamily="ui-monospace, monospace">
        50
      </text>
      <text x="268" y="164" textAnchor="end" fontSize="12" fontWeight="700" fill={INK} fontFamily="ui-monospace, monospace">
        950
      </text>
      <Spark x={270} y={40} r={8} />
    </>
  ),
  "color-blindness": (
    <>
      <circle cx="118" cy="100" r="58" fill={PAPER} {...s} />
      <path d="M118 42 A58 58 0 0 1 118 158 Z" fill="#B9A86A" />
      <path d="M118 42 A58 58 0 0 0 118 158 Z" fill="#D94A3A" />
      <circle cx="118" cy="100" r="58" fill="none" {...s} />
      <path d="M190 100 C214 72 252 72 276 100 C252 128 214 128 190 100 Z" fill={PAPER} {...s} />
      <circle cx="233" cy="100" r="14" fill={PURPLE} stroke={INK} strokeWidth={2} />
      <circle cx="233" cy="100" r="5" fill={INK} />
      <Spark x={270} y={50} r={8} color={INK} />
    </>
  ),
  date: (
    <>
      <rect x="66" y="40" width="130" height="130" rx="14" fill={PAPER} {...s} />
      <rect x="66" y="40" width="130" height="34" rx="14" fill={INK} />
      <rect x="66" y="60" width="130" height="14" fill={INK} />
      <text x="131" y="63" textAnchor="middle" fontSize="15" fontWeight="800" fill={PAPER} fontFamily="inherit" direction="rtl" unicodeBidi="embed">
        آذر
      </text>
      <text x="131" y="140" textAnchor="middle" fontSize="50" fontWeight="900" fill={INK} fontFamily="inherit">
        ۲۹
      </text>
      <rect x="182" y="104" width="100" height="40" rx="10" fill={PURPLE} {...s} />
      <text x="232" y="130" textAnchor="middle" fontSize="13" fontWeight="800" fill={PAPER} fontFamily="ui-monospace, monospace">
        Dec 20
      </text>
      <path d="M200 70 q20 -14 40 0" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d="M236 64 l5 6 l-7 3" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  "aspect-ratio": (
    <>
      <rect x="40" y="46" width="176" height="99" rx="10" fill={PAPER} {...s} />
      <rect x="226" y="46" width="56" height="99" rx="10" fill={SOFT} stroke={PURPLE} strokeWidth={2} strokeDasharray="5 4" />
      <path d="M40 160 h176" stroke={INK} strokeWidth={1.5} />
      <path d="M40 155 v10 M216 155 v10" stroke={INK} strokeWidth={1.5} />
      <rect x="98" y="80" width="60" height="30" rx="15" fill={INK} />
      <text x="128" y="100" textAnchor="middle" fontSize="13" fontWeight="800" fill={PAPER} fontFamily="ui-monospace, monospace">
        16:9
      </text>
      <text x="254" y="100" textAnchor="middle" fontSize="12" fontWeight="800" fill={PURPLE} fontFamily="ui-monospace, monospace">
        9:16
      </text>
      <Spark x={48} y={32} r={7} />
    </>
  ),
  "app-icon": (
    <>
      <rect x="40" y="52" width="96" height="96" rx="22" fill={PURPLE} {...s} />
      <path d="M68 116 l20 -38 l20 38 z" fill={PAPER} />
      <circle cx="176" cy="100" r="30" fill={INK} />
      <path d="M164 112 l12 -23 l12 23 z" fill={PAPER} />
      <rect x="226" y="86" width="28" height="28" rx="6" fill={PAPER} {...s} />
      <path d="M233 108 l7 -14 l7 14 z" fill={PURPLE} />
      <rect x="266" y="94" width="14" height="14" rx="3" fill={PAPER} {...s} />
      <text x="88" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} fontFamily="ui-monospace, monospace">
        1024
      </text>
      <text x="176" y="152" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} fontFamily="ui-monospace, monospace">
        192
      </text>
      <text x="240" y="134" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} fontFamily="ui-monospace, monospace">
        48
      </text>
      <Spark x={280} y={50} r={8} />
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
