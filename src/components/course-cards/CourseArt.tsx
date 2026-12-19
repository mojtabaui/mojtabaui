import type { CSSProperties, ReactNode } from "react";

/*
 * تصویرِ کارت دوره در سه سبک، همه با SVG و بدون فایل عکس:
 *   shapes    ترکیب هندسیِ تخت (پوستری)
 *   blueprint طرحِ خطی روی کاغذ شطرنجی، مثل وایرفریم با خط‌اندازه
 *   orbit     تیره، با حلقه‌هایی که از هیروی سایت اومده
 *
 * بومِ همه مربعِ ۳۰۰ در ۳۰۰ـه و با meet جا می‌گیره: تصویر در هیچ نسبتی برش
 * نمی‌خوره و پس‌زمینه (که روی خودِ svg نشسته) بقیهٔ قاب رو پر می‌کنه.
 */

export type ArtStyle = "shapes" | "blueprint" | "orbit";
type Kind = "ui" | "ux" | "portfolio" | "prototype" | "p2p";

export const ART_PALETTE: Record<Kind, { acc: string; light: string; tint: string; wash: string; pop: string }> = {
  ui: { acc: "#7c5cfc", light: "#b9a4ff", tint: "#ddd2ff", wash: "#f1ecff", pop: "#ff8a4c" },
  ux: { acc: "#2f7bf6", light: "#8ec1ff", tint: "#cfe1ff", wash: "#e8f1ff", pop: "#ffd166" },
  portfolio: { acc: "#12996a", light: "#7fe0b6", tint: "#c8eedc", wash: "#e4f8ee", pop: "#ff8a4c" },
  prototype: { acc: "#e97f17", light: "#ffc978", tint: "#ffe1b5", wash: "#fff2de", pop: "#7c5cfc" },
  p2p: { acc: "#dd5238", light: "#ffa58f", tint: "#fbd5ca", wash: "#fdece6", pop: "#ffd166" },
};

export function artKind(slug: string): Kind {
  if (slug.startsWith("ui")) return "ui";
  if (slug.startsWith("ux")) return "ux";
  if (slug === "portfolio") return "portfolio";
  if (slug === "prototype") return "prototype";
  return "p2p";
}

const INK = "#1a1714";
const MONO = "ui-monospace, Menlo, Consolas, monospace";

function star(cx: number, cy: number, R: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rad = i % 2 ? r : R;
    return `${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`;
  }).join(" ");
}

const sparkle = (x: number, y: number, s: number) =>
  `M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z`;

/* ════════ ۱. shapes: ترکیب هندسیِ تخت ════════ */

function ShapesUi() {
  return (
    <>
      {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={44 + c * 16} cy={52 + r * 16} r="3.6" fill={INK} />))}
      <path d="M262 262 H186 A76 76 0 0 1 262 186 Z" fill="var(--pop)" />
      <rect x="112" y="42" width="132" height="132" rx="30" fill={INK} />
      <rect x="82" y="80" width="132" height="132" rx="30" fill="var(--acc)" />
      <rect x="52" y="118" width="132" height="132" rx="30" fill="#fff" />
      <circle cx="94" cy="160" r="20" fill="var(--pop)" />
      <rect x="126" y="148" width="40" height="9" rx="4.5" fill={INK} />
      <rect x="126" y="164" width="26" height="9" rx="4.5" fill={INK} opacity=".25" />
      <rect x="74" y="200" width="88" height="28" rx="14" fill={INK} />
      <rect x="100" y="210.5" width="36" height="7" rx="3.5" fill="#fff" />
    </>
  );
}

function ShapesUx() {
  return (
    <>
      <circle cx="200" cy="108" r="78" fill="var(--acc)" />
      <rect x="43" y="231" width="30" height="30" rx="6" fill="var(--pop)" transform="rotate(45 58 246)" />
      <path
        d="M52 70 H152 a41 41 0 0 1 0 82 H112 a41 41 0 0 0 0 82 H248"
        fill="none"
        stroke={INK}
        strokeWidth="16"
        strokeLinecap="round"
      />
      <circle cx="52" cy="70" r="18" fill="var(--pop)" stroke={INK} strokeWidth="8" />
      <circle cx="132" cy="152" r="16" fill="#fff" stroke={INK} strokeWidth="8" />
      <circle cx="248" cy="234" r="22" fill="#fff" stroke={INK} strokeWidth="8" />
      <path d="M238 234 l7 7.5 l12 -14" fill="none" stroke="var(--acc)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function ShapesPortfolio() {
  return (
    <>
      <circle cx="62" cy="226" r="40" fill="var(--acc)" />
      <rect x="72" y="50" width="160" height="200" rx="22" fill="#fff" stroke={INK} strokeWidth="12" />
      <circle cx="184" cy="104" r="24" fill="var(--pop)" />
      <path d="M92 196 L134 134 L176 196 Z" fill="var(--acc)" />
      <path d="M146 196 L180 150 L214 196 Z" fill={INK} />
      <rect x="92" y="210" width="72" height="9" rx="4.5" fill={INK} />
      <rect x="92" y="226" width="44" height="7" rx="3.5" fill={INK} opacity=".25" />
      <circle cx="236" cy="56" r="30" fill={INK} />
      <polygon points={star(236, 56, 15, 6.4)} fill="#fff" />
    </>
  );
}

function ShapesPrototype() {
  return (
    <>
      <circle cx="248" cy="62" r="14" fill="none" stroke={INK} strokeWidth="8" />
      <rect x="40" y="226" width="62" height="10" rx="5" fill={INK} />
      <rect x="40" y="244" width="38" height="10" rx="5" fill="#fff" />
      <rect x="40" y="96" width="100" height="100" rx="24" fill="var(--acc)" />
      <rect x="162" y="124" width="100" height="100" rx="24" fill={INK} />
      <path d="M201 152 L231 174 L201 196 Z" fill="#fff" />
      <path d="M90 100 C 90 34, 212 34, 212 106" fill="none" stroke="var(--pop)" strokeWidth="12" strokeLinecap="round" />
      <path d="M194 92 L212 110 L230 92" fill="none" stroke="var(--pop)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="90" cy="146" r="22" fill="#fff" />
      <circle cx="90" cy="146" r="9" fill="var(--pop)" />
    </>
  );
}

function ShapesP2p() {
  return (
    <>
      <path d={sparkle(104, 108, 68)} fill={INK} />
      <path d={sparkle(186, 54, 24)} fill="var(--pop)" />
      <rect x="44" y="198" width="11" height="58" rx="5.5" fill="var(--acc)" />
      <rect x="66" y="206" width="66" height="10" rx="5" fill={INK} />
      <rect x="66" y="226" width="42" height="10" rx="5" fill="#fff" />
      <rect x="156" y="150" width="50" height="50" rx="14" fill="var(--acc)" />
      <rect x="214" y="150" width="50" height="50" rx="14" fill={INK} />
      <rect x="156" y="208" width="50" height="50" rx="14" fill="#fff" />
      <rect x="214" y="208" width="50" height="50" rx="14" fill="var(--pop)" />
    </>
  );
}

/* ════════ ۲. blueprint: طرحِ خطی با خط‌اندازه ════════ */

const line = { fill: "none", stroke: INK, strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const thin = { ...line, strokeWidth: 1.3, opacity: 0.45 } as const;

function Arrow({ x1, y1, x2, y2, stroke = INK, dash }: { x1: number; y1: number; x2: number; y2: number; stroke?: string; dash?: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (d: number) => `${(x2 - Math.cos(a + d) * 7).toFixed(1)} ${(y2 - Math.sin(a + d) * 7).toFixed(1)}`;
  return (
    <g fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x1} ${y1} L${x2} ${y2}`} strokeDasharray={dash} />
      <path d={`M${p(0.55)} L${x2} ${y2} L${p(-0.55)}`} />
    </g>
  );
}

/** خط‌اندازه با دو سرِ تیک‌خورده و عدد */
function Dim({ x1, y1, x2, y2, label }: { x1: number; y1: number; x2: number; y2: number; label: string }) {
  const vertical = x1 === x2;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g stroke="var(--acc)" strokeWidth="1.4" strokeLinecap="round">
      <path d={`M${x1} ${y1} L${x2} ${y2}`} />
      {vertical ? (
        <path d={`M${x1 - 5} ${y1} h10 M${x2 - 5} ${y2} h10`} />
      ) : (
        <path d={`M${x1} ${y1 - 5} v10 M${x2} ${y2 - 5} v10`} />
      )}
      <text
        x={mx}
        y={my}
        dx={vertical ? 0 : 0}
        dy={vertical ? -6 : -6}
        transform={vertical ? `rotate(90 ${mx} ${my})` : undefined}
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fontFamily={MONO}
        fill="var(--acc)"
        stroke="none"
      >
        {label}
      </text>
    </g>
  );
}

const Cross = ({ x, y, w, h }: { x: number; y: number; w: number; h: number }) => (
  <>
    <rect x={x} y={y} width={w} height={h} rx="8" {...line} fill="#fff" />
    <path d={`M${x + 5} ${y + 5} L${x + w - 5} ${y + h - 5} M${x + w - 5} ${y + 5} L${x + 5} ${y + h - 5}`} {...thin} />
  </>
);

function BlueUi() {
  return (
    <>
      <Dim x1={92} y1={26} x2={208} y2={26} label="390" />
      <Dim x1={232} y1={40} x2={232} y2={268} label="844" />
      <rect x="92" y="40" width="116" height="228" rx="22" {...line} fill="#fff" />
      <path d="M136 54 H164" {...line} strokeWidth="4" />
      <Cross x={106} y={70} w={88} h={62} />
      <rect x="106" y="132" width="88" height="16" fill="var(--acc)" opacity=".16" />
      <path d="M72 140 H100" stroke="var(--acc)" strokeWidth="1.4" />
      <text x="62" y="143.5" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily={MONO} fill="var(--acc)">
        16
      </text>
      <path d="M108 158 H168" {...line} strokeWidth="5" />
      <path d="M108 172 H192 M108 183 H176" {...thin} strokeWidth="3" />
      <rect x="106" y="196" width="40" height="18" rx="9" {...line} />
      <rect x="152" y="196" width="40" height="18" rx="9" {...line} />
      <rect x="106" y="228" width="88" height="26" rx="13" fill="var(--acc)" />
      <path d="M134 241 H166" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path
        transform="translate(186 240)"
        d="M0 0 L0 18 L4.8 13.4 L8 20.4 L11 19.1 L7.9 12.2 L14 12.2 Z"
        fill={INK}
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </>
  );
}

function BlueUx() {
  const tag = { fontSize: 10, fontWeight: 700, fontFamily: MONO, fill: "var(--acc)" } as const;
  return (
    <>
      <circle cx="68" cy="74" r="27" {...line} fill="#fff" />
      <circle cx="68" cy="66" r="8" {...line} />
      <path d="M52 90 a16 14 0 0 1 32 0" {...line} />
      <Arrow x1={100} y1={74} x2={132} y2={74} />
      <rect x="138" y="54" width="96" height="40" rx="9" {...line} fill="#fff" />
      <path d="M152 68 H206" {...line} strokeWidth="4" />
      <path d="M152 80 H190" {...thin} strokeWidth="3" />
      <Arrow x1={186} y1={96} x2={186} y2={120} />
      <polygon points="186,124 216,154 186,184 156,154" {...line} fill="#fff" />
      <text x="186" y="160" textAnchor="middle" fontSize="17" fontWeight="800" fontFamily="Arial, sans-serif" fill={INK}>
        ?
      </text>
      <Arrow x1={186} y1={186} x2={186} y2={210} />
      <text x="196" y="202" {...tag}>
        yes
      </text>
      <rect x="138" y="214" width="96" height="40" rx="9" fill="var(--acc)" />
      <circle cx="158" cy="234" r="9" fill="#fff" />
      <path d="M153.8 234 l3 3.2 l5.2 -6" fill="none" stroke="var(--acc)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M176 234 H218" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <path d="M154 154 H86 V196" {...line} strokeDasharray="4 6" />
      <text x="112" y="146" {...tag}>
        no
      </text>
      <rect x="44" y="200" width="84" height="40" rx="9" {...line} strokeDasharray="5 6" />
      <rect x="236" y="118" width="34" height="34" rx="4" fill="var(--acc)" fillOpacity=".16" stroke="var(--acc)" strokeWidth="1.6" transform="rotate(8 253 135)" />
    </>
  );
}

function BluePortfolio() {
  return (
    <>
      <Dim x1={38} y1={272} x2={262} y2={272} label="1440" />
      <rect x="38" y="46" width="224" height="204" rx="14" {...line} fill="#fff" />
      <path d="M38 74 H262" {...line} />
      {[54, 67, 80].map((cx) => (
        <circle key={cx} cx={cx} cy="60" r="3.6" {...line} strokeWidth="1.6" />
      ))}
      <Cross x={52} y={88} w={118} h={84} />
      <path d="M184 96 H244" {...line} strokeWidth="5" />
      <path d="M184 112 H246 M184 123 H236 M184 134 H222" {...thin} strokeWidth="3" />
      <rect x="184" y="150" width="60" height="22" rx="11" fill="var(--acc)" />
      <path d="M200 161 H228" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
      {[52, 122, 192].map((x, i) => (
        <rect key={x} x={x} y="186" width="56" height="50" rx="8" {...line} fill={i === 1 ? "var(--acc)" : "#fff"} fillOpacity={i === 1 ? 0.16 : 1} />
      ))}
      <circle cx="258" cy="48" r="21" fill="var(--acc)" />
      <polygon points={star(258, 48, 11, 4.8)} fill="#fff" />
    </>
  );
}

function BluePrototype() {
  return (
    <>
      <text x="150" y="44" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily={MONO} fill="var(--acc)">
        on tap · 300ms
      </text>
      <rect x="36" y="60" width="96" height="186" rx="18" {...line} fill="#fff" />
      <Cross x={48} y={76} w={72} h={52} />
      <path d="M50 142 H102" {...line} strokeWidth="5" />
      <path d="M50 156 H116 M50 167 H98" {...thin} strokeWidth="3" />
      <rect x="48" y="202" width="72" height="24" rx="12" fill="var(--acc)" />
      <path d="M70 214 H98" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
      <rect x="168" y="60" width="96" height="186" rx="18" {...line} fill="#fff" />
      <path d="M182 82 H226" {...line} strokeWidth="5" />
      <circle cx="216" cy="138" r="24" fill="var(--acc)" fillOpacity=".16" stroke="var(--acc)" strokeWidth="2.2" />
      <path d="M206 138 l7 7.4 l12 -14" fill="none" stroke="var(--acc)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M186 184 H246 M196 196 H236" {...thin} strokeWidth="3" />
      <rect x="182" y="212" width="68" height="20" rx="10" {...line} />
      <circle cx="120" cy="214" r="15" fill="none" stroke="var(--acc)" strokeWidth="1.6" strokeDasharray="3 4" />
      <path d="M120 214 C 152 214, 138 138, 162 138" fill="none" stroke="var(--acc)" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M155 132 l8 6 l-8 6" fill="none" stroke="var(--acc)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="120" cy="214" r="5" fill="var(--acc)" stroke="#fff" strokeWidth="2" />
    </>
  );
}

function BlueP2p() {
  return (
    <>
      <rect x="30" y="98" width="128" height="104" rx="13" {...line} fill="#fff" />
      <path d={sparkle(50, 120, 9)} fill="var(--acc)" />
      <path d="M68 120 H138" {...line} strokeWidth="4.4" />
      <path d="M44 140 H142 M44 152 H112" {...thin} strokeWidth="3" />
      <rect x="118" y="146" width="2.6" height="13" fill="var(--acc)" />
      <rect x="44" y="172" width="44" height="18" rx="9" {...line} />
      <circle cx="138" cy="181" r="12" fill={INK} />
      <path d="M138 187 V175.5 M133 180 l5 -5 l5 5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <Arrow x1={164} y1={150} x2={188} y2={150} stroke="var(--acc)" dash="2 6" />
      <path d={sparkle(176, 118, 10)} fill="var(--acc)" />
      <rect x="194" y="62" width="80" height="176" rx="13" {...line} fill="#fff" />
      <path d="M194 84 H274" {...line} />
      {[206, 217, 228].map((cx) => (
        <circle key={cx} cx={cx} cy="73" r="3" {...line} strokeWidth="1.5" />
      ))}
      <rect x="204" y="94" width="60" height="44" rx="7" fill="var(--acc)" />
      <path d="M212 108 H240 M212 120 H230" stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
      <rect x="204" y="146" width="27" height="30" rx="6" {...line} />
      <rect x="237" y="146" width="27" height="30" rx="6" {...line} />
      <path d="M204 190 H264 M204 201 H246" {...thin} strokeWidth="3" />
      <rect x="204" y="212" width="40" height="16" rx="8" {...line} />
      <text x="94" y="232" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily={MONO} fill="var(--acc)">
        {"prompt → </>"}
      </text>
    </>
  );
}

/* ════════ ۳. orbit: حلقه‌ها روی زمینهٔ تیره ════════ */

const polar = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [150 + Math.cos(a) * r, 150 + Math.sin(a) * r] as const;
};

function Glyph({ kind }: { kind: Kind }) {
  if (kind === "ui")
    return (
      <>
        {[
          [0, -13],
          [-13, 0],
          [13, 0],
          [0, 13],
        ].map(([dx, dy]) => (
          <rect key={`${dx}${dy}`} x={150 + dx - 6} y={150 + dy - 6} width="12" height="12" rx="2.4" fill="#fff" transform={`rotate(45 ${150 + dx} ${150 + dy})`} />
        ))}
      </>
    );
  if (kind === "ux")
    return (
      <>
        <path d="M132 162 L150 136 L168 160" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="132" cy="162" r="7" fill="#fff" />
        <circle cx="150" cy="136" r="7" fill="#fff" />
        <circle cx="168" cy="160" r="7" fill="#fff" />
      </>
    );
  if (kind === "portfolio") return <polygon points={star(150, 151, 21, 9)} fill="#fff" />;
  if (kind === "prototype") return <path d="M141 131 L171 150 L141 169 Z" fill="#fff" />;
  return <path d={sparkle(150, 150, 24)} fill="#fff" />;
}

function Orbit({ kind, alt }: { kind: Kind; alt: boolean }) {
  // نسخهٔ ویدیوییِ همون دوره حلقه‌ها رو از زاویهٔ دیگه‌ای می‌چینه تا کنار بی‌نهایت تکراری نشه
  const turn = alt ? 140 : 0;
  const chips = [
    { r: 88, deg: -38 + turn, s: "dot" },
    { r: 88, deg: 150 + turn, s: "sq" },
    { r: 124, deg: 24 + turn, s: "pill" },
    { r: 124, deg: 208 + turn, s: "dot" },
    { r: 124, deg: 112 + turn, s: "sq" },
  ] as const;
  return (
    <>
      <circle cx="150" cy="150" r="124" fill="none" stroke="#fff" strokeOpacity=".1" strokeWidth="1.4" />
      <circle cx="150" cy="150" r="88" fill="none" stroke="#fff" strokeOpacity=".14" strokeWidth="1.4" />
      <circle cx="150" cy="150" r="124" fill="none" stroke="var(--pop)" strokeWidth="3" strokeLinecap="round" strokeDasharray="110 669" transform={`rotate(${-150 + turn} 150 150)`} />
      <circle cx="150" cy="150" r="88" fill="none" stroke="var(--light)" strokeWidth="3" strokeLinecap="round" strokeDasharray="150 403" transform={`rotate(${20 + turn} 150 150)`} />
      <circle cx="150" cy="150" r="58" fill="var(--acc)" opacity=".22" />
      <circle cx="150" cy="150" r="44" fill="var(--acc)" />
      <circle cx="150" cy="150" r="44" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.4" />
      <Glyph kind={kind} />
      {chips.map(({ r, deg, s }) => {
        const [x, y] = polar(r, deg);
        if (s === "dot") return <circle key={deg} cx={x} cy={y} r="7" fill="#f7f4ef" stroke="#15120f" strokeWidth="4" />;
        if (s === "sq")
          return <rect key={deg} x={x - 8} y={y - 8} width="16" height="16" rx="4" fill="var(--pop)" stroke="#15120f" strokeWidth="4" transform={`rotate(45 ${x} ${y})`} />;
        return (
          <g key={deg}>
            <rect x={x - 23} y={y - 11} width="46" height="22" rx="11" fill="#2a2521" stroke="#fff" strokeOpacity=".22" />
            <circle cx={x - 11} cy={y} r="4" fill="var(--light)" />
            <rect x={x - 3} y={y - 2.5} width="18" height="5" rx="2.5" fill="#fff" opacity=".7" />
          </g>
        );
      })}
    </>
  );
}

/* ════════ قاب ════════ */

const SHAPES: Record<Kind, () => ReactNode> = { ui: ShapesUi, ux: ShapesUx, portfolio: ShapesPortfolio, prototype: ShapesPrototype, p2p: ShapesP2p };
const BLUE: Record<Kind, () => ReactNode> = { ui: BlueUi, ux: BlueUx, portfolio: BluePortfolio, prototype: BluePrototype, p2p: BlueP2p };

export default function CourseArt({ slug, style, className }: { slug: string; style: ArtStyle; className?: string }) {
  const kind = artKind(slug);
  const c = ART_PALETTE[kind];
  const alt = slug.endsWith("-offline");

  const background =
    style === "shapes"
      ? alt
        ? c.wash
        : c.tint
      : style === "blueprint"
        ? "linear-gradient(rgba(26,23,20,.055) 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(90deg, rgba(26,23,20,.055) 1px, transparent 1px) 0 0 / 20px 20px, #fbf9f5"
        : `radial-gradient(70% 70% at 50% 50%, ${c.acc}40, transparent 70%), #15120f`;

  const vars = { background, "--acc": c.acc, "--light": c.light, "--pop": c.pop } as CSSProperties;

  const Art = style === "shapes" ? SHAPES[kind] : style === "blueprint" ? BLUE[kind] : null;

  return (
    <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet" aria-hidden focusable="false" className={className} style={vars} direction="ltr">
      {Art ? <Art /> : <Orbit kind={kind} alt={alt} />}
    </svg>
  );
}
