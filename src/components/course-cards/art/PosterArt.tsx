import {
  BLEED,
  CURSOR,
  FONT_EN,
  FONT_FA,
  INK,
  ISSUE_FA,
  NIB,
  PALETTE,
  PAPER,
  artKind,
  infinityPath,
  isInfinity,
  starPath,
  type Kind,
} from "./shared";

/*
 * سبکِ پوسترِ تایپوگرافیک: مثل جلدِ یک مجلهٔ طراحی سوئیسی. اسمِ دوره با
 * حروفِ لاتینِ غول‌آسا و جاستیفای‌شده، یک فرمِ رنگیِ تخت (همان سوژهٔ دوره)
 * پشتِ حروف، خط‌کشی‌های ریز و برچسبِ فارسی. textLength پهنای هر سطر رو
 * قفل می‌کنه تا با هر فونتِ جایگزینی هم چیدمان به هم نخوره.
 *   بی‌نهایت: پوسترِ تیره با حروفِ کرم
 *   ویدیویی: کاغذِ کرم با حروفِ مرکبی
 */

type Line = { t: string; size: number; y: number; len: number };

const TYPE: Record<Kind, Line[]> = {
  ui: [{ t: "UI", size: 210, y: 228, len: 196 }],
  ux: [{ t: "UX", size: 200, y: 228, len: 256 }],
  portfolio: [
    { t: "PORT", size: 98, y: 134, len: 256 },
    { t: "FOLIO", size: 98, y: 226, len: 256 },
  ],
  prototype: [
    { t: "PROTO", size: 82, y: 124, len: 256 },
    { t: "TYPE", size: 106, y: 226, len: 256 },
  ],
  p2p: [
    { t: "PROMPT", size: 64, y: 112, len: 256 },
    { t: "PRODUCT", size: 56, y: 226, len: 256 },
  ],
};

const LABEL_FA: Record<Kind, string> = {
  ui: "طراحی رابط کاربری",
  ux: "طراحی تجربهٔ کاربری",
  portfolio: "طراحی پرتفولیو",
  prototype: "طراحی پروتوتایپ",
  p2p: "پرامپت تا پروداکت",
};

function Glyph({ kind, fill, bg }: { kind: Kind; fill: string; bg: string }) {
  switch (kind) {
    case "ui":
      return (
        <g transform="translate(214 134) rotate(32) scale(1.2)">
          <path d={NIB} fill={fill} />
          <path d="M0 64 V16" stroke={bg} strokeWidth="4" />
          <circle cx="0" cy="9" r="7.5" fill={bg} />
          <rect x="-27" y="-60" width="54" height="19" fill={fill} />
        </g>
      );
    case "ux":
      return (
        <g fill="none" stroke={fill}>
          <circle cx="206" cy="96" r="50" strokeWidth="24" />
          <path d="M244 134 L282 172" strokeWidth="28" strokeLinecap="round" />
        </g>
      );
    case "portfolio":
      return <rect x="168" y="42" width="96" height="120" fill="none" stroke={fill} strokeWidth="20" transform="rotate(8 216 102)" />;
    case "prototype":
      return <path d={CURSOR} transform="translate(176 40) scale(1.7) rotate(-6)" fill={fill} />;
    default:
      return <path d={starPath(34, 10)} transform="translate(150 146)" fill={fill} />;
  }
}

export default function PosterArt({ slug, id, className }: { slug: string; id: string; className?: string }) {
  const kind = artKind(slug);
  const c = PALETTE[kind];
  const live = isInfinity(slug);
  const bg = live ? "#15120f" : PAPER;
  const fg = live ? "#f3ede3" : INK;
  const dim = live ? "rgba(243,237,227,.55)" : "rgba(26,23,20,.55)";
  const lines = TYPE[kind];

  return (
    <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet" aria-hidden focusable="false" className={className} direction="ltr">
      <defs>
        <filter id={`${id}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0" />
        </filter>
      </defs>

      <rect {...BLEED} fill={bg} />
      <rect {...BLEED} filter={`url(#${id}-grain)`} opacity={live ? 0.5 : 0.35} />

      <Glyph kind={kind} fill={c.acc} bg={bg} />

      <g fill={fg} style={{ fontFamily: FONT_EN, fontWeight: 700 }}>
        {lines.map((l) => (
          <text key={l.t} x="22" y={l.y} fontSize={l.size} textLength={l.len} lengthAdjust="spacingAndGlyphs" letterSpacing="-2">
            {l.t}
          </text>
        ))}
      </g>
      {kind === "p2p" && (
        <g fill={fg} fontSize="10" letterSpacing="3" style={{ fontFamily: FONT_EN, fontWeight: 700 }}>
          <path d="M22 146 H106 M194 146 H278" stroke={fg} strokeWidth="1.2" />
          <text x="22" y="140">TO</text>
          <text x="278" y="140" textAnchor="end">
            →
          </text>
        </g>
      )}

      <g style={{ fontFamily: FONT_EN, fontWeight: 500 }} fontSize="7.5" letterSpacing="2.2" fill={dim}>
        <text x="22" y="27">MOLINA DESIGN SCHOOL</text>
        <text x="278" y="27" textAnchor="end">
          {live ? "INFINITY EDITION" : "VIDEO EDITION"}
        </text>
      </g>
      <path d="M22 35 H278" stroke={fg} strokeWidth="1.2" />

      <path d="M22 266 H278" stroke={fg} strokeWidth="1.2" />
      <text x="278" y="257" textAnchor="end" fill={fg} fontSize="16" style={{ fontFamily: FONT_FA, fontWeight: 700 }}>
        {LABEL_FA[kind]}
      </text>
      {live ? (
        <path d={infinityPath(15, 11)} transform="translate(40 251)" fill="none" stroke={c.acc} strokeWidth="4" />
      ) : (
        <path d="M24 243 L40 251 L24 259 Z" fill={c.acc} />
      )}
      <g fill={dim} fontSize="7.5" style={{ fontFamily: FONT_FA, fontWeight: 300 }}>
        <text x="22" y="284">مدرسه دیزاین ملینا</text>
        <text x="278" y="284" textAnchor="end" style={{ fontFamily: FONT_FA, fontWeight: 700 }} fontSize="9">
          {ISSUE_FA[kind]}
        </text>
      </g>
    </svg>
  );
}
