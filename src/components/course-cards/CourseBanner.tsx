import type { CSSProperties, ReactNode } from "react";

/*
 * بنرِ تصویریِ هر دوره، کاملاً با SVG. فایل عکس نداره، پس سبک و تیزه و
 * با هر اندازه‌ای پر می‌شه (slice). هر دوره یک موضوع داره:
 * UI کامپوننت و موبایل، UX فلو و پرسونا، پرتفولیو صفحهٔ نمونه‌کار،
 * پروتوتایپ دو صفحهٔ وصل‌شده، و پرامپت تا پروداکت باکس پرامپت و خروجی.
 */

export type BannerTone = "vivid" | "ink" | "pastel";
type Kind = "ui" | "ux" | "portfolio" | "prototype" | "p2p";

export const BANNER_PALETTE: Record<
  Kind,
  { acc: string; light: string; v1: string; v2: string; p1: string; p2: string; soft: string; pop: string }
> = {
  ui: { acc: "#7c5cfc", light: "#b9a4ff", v1: "#b7a3ff", v2: "#7652f5", p1: "#f1ecff", p2: "#ddd2ff", soft: "#e9e2ff", pop: "#ff8a4c" },
  ux: { acc: "#2f7bf6", light: "#8ec1ff", v1: "#8fc2ff", v2: "#2a6fe8", p1: "#e8f1ff", p2: "#cfe1ff", soft: "#dbe9ff", pop: "#ffd166" },
  portfolio: { acc: "#12996a", light: "#7fe0b6", v1: "#86e3bb", v2: "#12996a", p1: "#e4f8ee", p2: "#c8eedc", soft: "#d5f3e5", pop: "#ff8a4c" },
  prototype: { acc: "#e97f17", light: "#ffc978", v1: "#ffcf85", v2: "#ee8a1e", p1: "#fff2de", p2: "#ffe1b5", soft: "#ffe9c9", pop: "#7c5cfc" },
  p2p: { acc: "#dd5238", light: "#ffa58f", v1: "#ffab95", v2: "#dd5238", p1: "#fdece6", p2: "#fbd5ca", soft: "#fde0d8", pop: "#ffd166" },
};

export function bannerKind(slug: string): Kind {
  if (slug.startsWith("ui")) return "ui";
  if (slug.startsWith("ux")) return "ux";
  if (slug === "portfolio") return "portfolio";
  if (slug === "prototype") return "prototype";
  return "p2p";
}

const INK = "#1a1714";
const LINE = "#e6e0d7";
const FILL = "#f1ede6";

function Panel({ x, y, w, h, r = 12, children }: { x: number; y: number; w: number; h: number; r?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x + 3} y={y + 6} width={w} height={h} rx={r} fill="var(--shadow)" />
      <rect x={x} y={y} width={w} height={h} rx={r} fill="var(--panel)" />
      {children}
    </g>
  );
}

const Bar = ({ x, y, w, h = 6, fill = LINE, o }: { x: number; y: number; w: number; h?: number; fill?: string; o?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} opacity={o} />
);

const Cursor = ({ x, y }: { x: number; y: number }) => (
  <path
    transform={`translate(${x} ${y})`}
    d="M0 0 L0 18 L4.8 13.4 L8 20.4 L11 19.1 L7.9 12.2 L14 12.2 Z"
    fill={INK}
    stroke="#fff"
    strokeWidth="1.6"
    strokeLinejoin="round"
  />
);

function star(cx: number, cy: number, R: number, r: number, n = 5) {
  return Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI / n) * i - Math.PI / 2;
    const rad = i % 2 ? r : R;
    return `${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`;
  }).join(" ");
}

const Sparkle = ({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) => (
  <path
    d={`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z`}
    fill={fill}
  />
);

/* ── UI: موبایل، پالت و پنل کامپوننت ── */
function UiArt() {
  return (
    <>
      <circle cx="66" cy="40" r="7" fill="none" stroke="var(--wire)" strokeWidth="2" />
      <Panel x={40} y={66} w={94} h={118}>
        <text x="55" y="103" fontSize="27" fontWeight="800" fill={INK} fontFamily="Georgia, serif">
          Aa
        </text>
        <Bar x={55} y={114} w={54} />
        <Bar x={55} y={126} w={36} />
        <circle cx="64" cy="160" r="9.5" fill="var(--acc)" />
        <circle cx="87" cy="160" r="9.5" fill="var(--pop)" />
        <circle cx="110" cy="160" r="9.5" fill={INK} />
      </Panel>

      <rect x="154" y="28" width="108" height="198" rx="21" fill="var(--dev)" stroke="var(--dev-line)" />
      <rect x="161" y="35" width="94" height="184" rx="15" fill="#fbfaf8" />
      <rect x="169" y="45" width="78" height="54" rx="10" fill="var(--acc)" />
      <circle cx="231" cy="63" r="9" fill="#fff" opacity=".35" />
      <Bar x={177} y={76} w={42} h={5} fill="#fff" />
      <Bar x={177} y={86} w={26} h={5} fill="#fff" o={0.6} />
      {[109, 132, 155].map((y) => (
        <g key={y}>
          <rect x="169" y={y} width="78" height="17" rx="6" fill={FILL} />
          <circle cx="179" cy={y + 8.5} r="3.5" fill="var(--acc)" opacity=".7" />
          <Bar x={188} y={y + 6} w={34} h={5} fill="#d6cfc4" />
        </g>
      ))}
      <rect x="169" y="186" width="78" height="22" rx="11" fill={INK} />
      <Bar x={193} y={195} w={30} h={4} fill="#fff" />
      {/* قابِ انتخاب دور یک ردیف */}
      <rect x="165" y="128" width="86" height="25" fill="none" stroke="var(--pop)" strokeWidth="1.6" />
      {[
        [165, 128],
        [251, 128],
        [165, 153],
        [251, 153],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 3} y={y - 3} width="6" height="6" fill="#fff" stroke="var(--pop)" strokeWidth="1.4" />
      ))}
      <Cursor x={254} y={150} />

      <Panel x={282} y={48} w={84} h={100}>
        <Bar x={294} y={62} w={42} />
        <rect x="294" y="78" width="30" height="16" rx="8" fill="var(--acc)" />
        <circle cx="316" cy="86" r="6" fill="#fff" />
        <rect x="294" y="104" width="14" height="14" rx="4" fill={INK} />
        <path d="M297.5 111 l2.6 2.8 l4.6 -5.4" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <Bar x={314} y={108} w={36} />
        <Bar x={294} y={130} w={60} h={4} />
        <circle cx="332" cy="132" r="6" fill="var(--pop)" stroke="#fff" strokeWidth="2" />
      </Panel>

      <rect x="300" y="168" width="46" height="46" rx="13" fill="var(--k)" />
      {[
        [0, -9],
        [-9, 0],
        [9, 0],
        [0, 9],
      ].map(([dx, dy]) => (
        <rect
          key={`${dx}${dy}`}
          x={323 + dx - 4}
          y={191 + dy - 4}
          width="8"
          height="8"
          rx="1.5"
          fill="var(--ok)"
          transform={`rotate(45 ${323 + dx} ${191 + dy})`}
        />
      ))}
    </>
  );
}

/* ── UX: پرسونا، فلو و استیکی‌نوت ── */
function UxArt() {
  const wire = { fill: "none", stroke: "var(--wire)", strokeWidth: 2.2, strokeLinecap: "round" as const };
  return (
    <>
      <Panel x={38} y={40} w={102} h={130}>
        <circle cx="89" cy="76" r="21" fill="var(--soft)" />
        <circle cx="89" cy="70" r="7.5" fill="var(--acc)" />
        <path d="M75.5 91 a13.5 11.5 0 0 1 27 0 z" fill="var(--acc)" />
        <Bar x={57} y={108} w={64} fill={INK} />
        <Bar x={57} y={121} w={46} />
        <rect x="57" y="138" width="28" height="15" rx="7.5" fill="var(--soft)" />
        <rect x="90" y="138" width="34" height="15" rx="7.5" fill="var(--soft)" />
      </Panel>

      {/* استیکی‌نوت‌ها */}
      <g transform="rotate(-8 318 66)">
        <rect x="296" y="44" width="44" height="44" rx="4" fill="#ff9ec4" />
      </g>
      <g transform="rotate(7 346 58)">
        <rect x="323" y="34" width="46" height="46" rx="4" fill="var(--pop)" />
        <Bar x={331} y={46} w={28} h={4} fill={INK} o={0.55} />
        <Bar x={331} y={56} w={20} h={4} fill={INK} o={0.35} />
      </g>

      {/* فلو */}
      <path d="M205 66 V94" {...wire} />
      <path d="M246 116 H274" {...wire} />
      <path d="M298 142 V172" {...wire} />
      <path d="M205 138 V172" {...wire} strokeDasharray="4 5" />
      <path d="M200 88 l5 7 l5 -7" {...wire} strokeLinejoin="round" />
      <path d="M267 111 l7 5 l-7 5" {...wire} strokeLinejoin="round" />
      <path d="M293 165 l5 7 l5 -7" {...wire} strokeLinejoin="round" />

      <rect x="170" y="38" width="70" height="28" rx="14" fill="var(--k)" />
      <Bar x={187} y={49.5} w={36} h={5} fill="var(--ok)" />

      <Panel x={164} y={96} w={82} h={40} r={10}>
        <rect x="174" y="108" width="16" height="16" rx="5" fill="var(--acc)" />
        <Bar x={197} y={106} w={38} />
        <Bar x={197} y={118} w={24} />
      </Panel>

      <rect x="281" y="99" width="34" height="34" rx="7" fill="var(--k)" transform="rotate(45 298 116)" />
      <text x="298" y="122.5" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--ok)" fontFamily="Arial, sans-serif">
        ?
      </text>

      <rect x="166" y="174" width="78" height="40" rx="10" fill="none" stroke="var(--wire)" strokeWidth="2" strokeDasharray="5 5" />
      <Panel x={256} y={174} w={92} h={40} r={10}>
        <circle cx="274" cy="194" r="9" fill="var(--acc)" />
        <path d="M269.8 194 l3 3.2 l5.2 -6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <Bar x={290} y={185} w={44} />
        <Bar x={290} y={197} w={28} />
      </Panel>

      {/* ذره‌بین */}
      <circle cx="80" cy="200" r="14" fill="#fff" fillOpacity=".3" stroke="var(--k)" strokeWidth="5" />
      <path d="M90.5 210.5 L103 223" stroke="var(--k)" strokeWidth="6" strokeLinecap="round" />
    </>
  );
}

/* ── پرتفولیو: صفحهٔ نمونه‌کار در مرورگر ── */
function PortfolioArt() {
  return (
    <>
      <Panel x={96} y={32} w={214} h={182} r={14}>
        {[112, 124, 136].map((cx) => (
          <circle key={cx} cx={cx} cy="48" r="3.6" fill="#e0d9ce" />
        ))}
        <rect x="158" y="42" width="96" height="12" rx="6" fill={FILL} />
        <rect x="108" y="64" width="190" height="72" rx="10" fill="var(--soft)" />
        <circle cx="266" cy="86" r="11" fill="var(--pop)" />
        <path d="M118 136 L156 98 L182 122 L212 92 L262 136 Z" fill="var(--acc)" />
        <Bar x={108} y={148} w={92} h={7} fill={INK} />
        <Bar x={108} y={162} w={60} h={5} />
        {[108, 174, 240].map((x, i) => (
          <rect key={x} x={x} y="178" width="58" height="26" rx="7" fill={i === 1 ? "var(--soft)" : FILL} />
        ))}
      </Panel>

      <Panel x={34} y={112} w={86} h={98}>
        <circle cx="77" cy="140" r="15" fill="var(--pop)" />
        <circle cx="77" cy="136" r="5.2" fill="#fff" />
        <path d="M67.5 150.5 a9.5 8 0 0 1 19 0 z" fill="#fff" />
        <Bar x={53} y={164} w={48} fill={INK} />
        <Bar x={59} y={176} w={36} h={5} />
        <rect x="51" y="188" width="52" height="13" rx="6.5" fill="var(--acc)" />
      </Panel>

      <circle cx="338" cy="66" r="25" fill="var(--k)" />
      <polygon points={star(338, 66, 12.5, 5.4)} fill="var(--ok)" />

      <Panel x={296} y={148} w={76} h={52} r={11}>
        {[
          [308, 22],
          [322, 14],
          [336, 28],
          [350, 34],
        ].map(([x, h]) => (
          <rect key={x} x={x} y={190 - h} width="9" height={h} rx="3" fill="var(--acc)" opacity={h > 25 ? 1 : 0.45} />
        ))}
      </Panel>
      <Cursor x={286} y={118} />
    </>
  );
}

/* ── پروتوتایپ: دو صفحه که با یک اتصال به هم می‌رسن ── */
function Phone({ x, children }: { x: number; children: ReactNode }) {
  return (
    <g>
      <rect x={x} y="34" width="98" height="184" rx="19" fill="var(--dev)" stroke="var(--dev-line)" />
      <rect x={x + 7} y="41" width="84" height="170" rx="13" fill="#fbfaf8" />
      {children}
    </g>
  );
}

function PrototypeArt() {
  return (
    <>
      <Phone x={62}>
        <rect x="77" y="51" width="68" height="52" rx="9" fill="var(--soft)" />
        <circle cx="128" cy="68" r="7" fill="var(--acc)" />
        <path d="M83 103 L103 80 L117 94 L128 84 L141 103 Z" fill="var(--acc)" opacity=".55" />
        <Bar x={77} y={114} w={52} h={7} fill={INK} />
        <Bar x={77} y={128} w={66} h={5} />
        <Bar x={77} y={139} w={40} h={5} />
        <rect x="77" y="166" width="68" height="22" rx="11" fill="var(--acc)" />
        <Bar x={97} y={175} w={28} h={4} fill="#fff" />
      </Phone>

      <Phone x={240}>
        <rect x="255" y="51" width="68" height="22" rx="8" fill="var(--acc)" />
        <Bar x={263} y={60} w={30} h={4} fill="#fff" />
        <circle cx="289" cy="110" r="19" fill="var(--soft)" />
        <circle cx="289" cy="110" r="12" fill="var(--acc)" />
        <path d="M283.4 110 l4 4.2 l7 -8" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <Bar x={263} y={142} w={52} h={7} fill={INK} />
        <Bar x={269} y={156} w={40} h={5} />
        <rect x="255" y="176" width="68" height="20" rx="10" fill={FILL} />
      </Phone>

      {/* اتصالِ پروتوتایپ */}
      <circle cx="111" cy="177" r="17" fill="var(--pop)" opacity=".28" />
      <path d="M111 177 C 190 177, 176 110, 232 110" fill="none" stroke="var(--pop)" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M224 103 l9 7 l-9 7" fill="none" stroke="var(--pop)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="111" cy="177" r="7" fill="var(--pop)" stroke="#fff" strokeWidth="2.2" />

      <Panel x={172} y={40} w={56} h={24} r={12}>
        <text x="200" y="56.5" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} fontFamily="ui-monospace, Menlo, monospace">
          300ms
        </text>
      </Panel>

      <circle cx="200" cy="196" r="21" fill="var(--k)" />
      <path d="M194 185.5 L211 196 L194 206.5 Z" fill="var(--ok)" />
    </>
  );
}

/* ── پرامپت تا پروداکت: باکس پرامپت و خروجیِ ساخته‌شده ── */
function P2pArt() {
  return (
    <>
      <Panel x={30} y={68} w={156} h={116} r={15}>
        <Sparkle x={52} y={90} s={9} fill="var(--acc)" />
        <Bar x={68} y={86} w={96} fill={INK} o={0.85} />
        <Bar x={46} y={106} w={122} />
        <Bar x={46} y={120} w={84} />
        <rect x="135" y="116.5" width="2.6" height="13" fill="var(--acc)" />
        <rect x="46" y="150" width="42" height="18" rx="9" fill={FILL} />
        <rect x="93" y="150" width="30" height="18" rx="9" fill={FILL} />
        <circle cx="162" cy="159" r="13" fill={INK} />
        <path d="M162 165 V153.5 M157 158 l5 -5 l5 5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </Panel>

      <path d="M194 126 H228" fill="none" stroke="var(--wire)" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="2 7" />
      <path d="M224 120 l7 6 l-7 6" fill="none" stroke="var(--wire)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <Sparkle x={210} y={92} s={13} fill="var(--pop)" />
      <Sparkle x={222} y={160} s={7} fill="var(--pop)" />

      <rect x="240" y="36" width="128" height="176" rx="15" fill="var(--dev)" stroke="var(--dev-line)" />
      {[254, 264, 274].map((cx) => (
        <circle key={cx} cx={cx} cy="50" r="3.2" fill="#fff" opacity=".3" />
      ))}
      <rect x="252" y="62" width="104" height="46" rx="9" fill="var(--acc)" />
      <Bar x={262} y={74} w={48} h={6} fill="#fff" />
      <Bar x={262} y={87} w={30} h={5} fill="#fff" o={0.6} />
      <rect x="252" y="116" width="49" height="40" rx="8" fill="#fff" opacity=".1" />
      <rect x="307" y="116" width="49" height="40" rx="8" fill="#fff" opacity=".1" />
      {[
        [262, 12],
        [272, 22],
        [282, 16],
      ].map(([x, h]) => (
        <rect key={x} x={x} y={148 - h} width="6" height={h} rx="2" fill="var(--pop)" />
      ))}
      <circle cx="331" cy="136" r="10" fill="none" stroke="var(--light)" strokeWidth="4" strokeDasharray="40 63" strokeLinecap="round" />
      <Bar x={252} y={166} w={104} h={7} fill="#fff" o={0.14} />
      <Bar x={252} y={180} w={70} h={7} fill="#fff" o={0.14} />
      <rect x="252" y="194" width="44" height="12" rx="6" fill="var(--pop)" />

      <Panel x={312} y={184} w={62} h={32} r={11}>
        <text x="343" y="205.5" textAnchor="middle" fontSize="14" fontWeight="800" fill={INK} fontFamily="ui-monospace, Menlo, monospace">
          {"</>"}
        </text>
      </Panel>
    </>
  );
}

const ART: Record<Kind, () => ReactNode> = {
  ui: UiArt,
  ux: UxArt,
  portfolio: PortfolioArt,
  prototype: PrototypeArt,
  p2p: P2pArt,
};

export default function CourseBanner({
  slug,
  tone = "vivid",
  className,
}: {
  slug: string;
  tone?: BannerTone;
  className?: string;
}) {
  const kind = bannerKind(slug);
  const c = BANNER_PALETTE[kind];
  const Art = ART[kind];
  const dark = tone === "ink";
  // نسخهٔ ویدیوییِ همون دوره شیبِ روشن‌تری می‌گیره تا کنار نسخهٔ بی‌نهایت تکراری نشه
  const alt = slug.endsWith("-offline");

  const bg =
    tone === "vivid"
      ? `linear-gradient(${alt ? 215 : 135}deg, ${c.v1}, ${c.v2})`
      : tone === "pastel"
        ? `linear-gradient(135deg, ${c.p1}, ${c.p2})`
        : `radial-gradient(90% 120% at ${alt ? 20 : 80}% 0%, ${c.acc}55, transparent 62%), #15120f`;

  const vars = {
    background: bg,
    "--acc": c.acc,
    "--light": c.light,
    "--soft": c.soft,
    "--pop": c.pop,
    "--panel": dark ? "#f7f4ef" : "#ffffff",
    "--shadow": dark ? "rgba(0,0,0,.45)" : "rgba(26,23,20,.16)",
    "--dev": dark ? "#2a2521" : INK,
    "--dev-line": dark ? "rgba(255,255,255,.16)" : "transparent",
    "--k": dark ? "#f7f4ef" : INK,
    "--ok": dark ? INK : "#ffffff",
    "--wire": tone === "vivid" ? "rgba(255,255,255,.92)" : dark ? "rgba(255,255,255,.6)" : "rgba(26,23,20,.5)",
  } as CSSProperties;

  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      focusable="false"
      className={className}
      style={vars}
      direction="ltr"
    >
      <Art />
    </svg>
  );
}
