import type { ReactNode } from "react";

/** دیاگرام سادهٔ هر قانون؛ تخت، بدون گرادیان، با پالت سایت. viewBox ثابت ۲۴۰×۱۶۰ */

const INK = "#1a1714";
const P = "#7c5cfc";
const PT = "rgba(124,92,252,0.14)";
const MUTED = "#a09990";
const LINE = "#e8e2d9";
const W = 2.5;

const s = { stroke: INK, strokeWidth: W, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const sm = { ...s, stroke: MUTED };
const sp = { ...s, stroke: P };

const Check = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x - 5} ${y} l3.5 3.5 l6.5 -7`} fill="none" stroke="#fff" strokeWidth={W} strokeLinecap="round" strokeLinejoin="round" />
);

const DIAGRAMS: Record<string, ReactNode> = {
  proximity: (
    <>
      {[52, 76, 100, 140, 164, 188].map((x) =>
        [56, 80, 104].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r={8} fill={INK} />)
      )}
      <path d="M44 128 H108" {...sp} />
      <path d="M132 128 H196" {...sp} />
    </>
  ),
  similarity: (
    <>
      {[44, 72, 100, 128].map((y, row) =>
        [56, 88, 120, 152, 184].map((x) =>
          row % 2 === 0 ? (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={8} fill={INK} />
          ) : (
            <rect key={`${x}-${y}`} x={x - 8} y={y - 8} width={16} height={16} rx={4} fill={P} />
          )
        )
      )}
    </>
  ),
  "common-region": (
    <>
      <rect x={24} y={56} width={94} height={48} rx={16} fill={PT} {...sp} />
      <rect x={122} y={56} width={94} height={48} rx={16} fill={PT} {...sp} />
      {[40, 72, 104, 136, 168, 200].map((x) => (
        <circle key={x} cx={x} cy={80} r={8} fill={INK} />
      ))}
    </>
  ),
  pragnanz: (
    <>
      <rect x={110} y={46} width={72} height={72} rx={8} fill={PT} {...sp} />
      <circle cx={100} cy={78} r={40} fill="none" {...s} />
      <path d="M150 34 L176 78 L124 78 Z" fill="none" {...sm} strokeDasharray="4 6" />
    </>
  ),
  "von-restorff": (
    <>
      {[40, 80, 120, 200].map((x) => (
        <circle key={x} cx={x} cy={80} r={12} fill="#fff" {...s} />
      ))}
      <circle cx={160} cy={80} r={17} fill={P} />
    </>
  ),
  "fitts-law": (
    <>
      <path d="M46 104 L80 84" {...sp} strokeDasharray="2 7" />
      <path d="M46 102 L196 46" {...sm} strokeDasharray="2 7" />
      <circle cx={100} cy={72} r={24} fill={P} />
      <circle cx={204} cy={42} r={7} fill="#fff" {...s} />
      <path d="M40 100 L40 130 L47.5 123 L53 134 L58.5 131.5 L53 120.5 L63 120 Z" fill="#fff" {...s} />
    </>
  ),
  "hicks-law": (
    <>
      {[29, 51, 73, 95, 117, 139].map((y) => (
        <path key={y} d={`M44 80 L158 ${y}`} {...(y === 73 ? sp : sm)} strokeWidth={y === 73 ? W : 1.5} />
      ))}
      {[22, 44, 66, 88, 110, 132].map((y) =>
        y === 66 ? (
          <rect key={y} x={160} y={y} width={48} height={14} rx={7} fill={P} />
        ) : (
          <rect key={y} x={160} y={y} width={48} height={14} rx={7} fill="#fff" {...s} />
        )
      )}
      <circle cx={40} cy={80} r={8} fill={INK} />
    </>
  ),
  "choice-overload": (
    <>
      <rect x={26} y={68} width={24} height={24} rx={6} fill="#fff" {...s} />
      <rect x={58} y={68} width={24} height={24} rx={6} fill={P} />
      <Check x={70} y={80} />
      <rect x={90} y={68} width={24} height={24} rx={6} fill="#fff" {...s} />
      <path d="M128 36 V124" {...sm} strokeDasharray="2 7" />
      {[0, 1, 2, 3, 4].map((i) =>
        [0, 1, 2, 3].map((j) => (
          <rect key={`${i}-${j}`} x={142 + i * 18} y={46 + j * 18} width={12} height={12} rx={3} fill="none" {...sm} strokeWidth={2} />
        ))
      )}
    </>
  ),
  "teslers-law": (
    <>
      <rect x={24} y={36} width={104} height={88} rx={14} fill="#fff" {...s} />
      {[56, 74, 92].map((y) => (
        <rect key={y} x={42} y={y} width={68} height={8} rx={4} fill={P} />
      ))}
      <path d="M138 80 H154" {...sm} strokeDasharray="2 6" />
      <circle cx={188} cy={64} r={14} fill="#fff" {...s} />
      <path d="M162 116 C162 92 214 92 214 116" fill="none" {...s} />
      <rect x={170} y={126} width={36} height={8} rx={4} fill={P} />
    </>
  ),
  "occams-razor": (
    <>
      <path d="M36 80 C56 20 84 140 112 70 S160 24 204 80" fill="none" {...sm} strokeDasharray="2 7" />
      <path d="M36 80 H204" {...sp} strokeWidth={3.5} />
      <circle cx={36} cy={80} r={8} fill={INK} />
      <circle cx={204} cy={80} r={8} fill={INK} />
    </>
  ),
  "millers-law": (
    <>
      <rect x={40} y={36} width={160} height={52} rx={14} fill="#fff" {...s} />
      {[56, 88, 120, 152].map((x) => (
        <rect key={x} x={x} y={50} width={24} height={24} rx={6} fill={P} />
      ))}
      {[64, 92, 120, 148, 176].map((x) => (
        <rect key={x} x={x - 8} y={108} width={16} height={16} rx={4} fill="none" {...sm} strokeWidth={2} strokeDasharray="3 4" />
      ))}
    </>
  ),
  chunking: (
    <>
      {Array.from({ length: 11 }, (_, i) => (
        <circle key={i} cx={30 + i * 18} cy={52} r={4} fill={MUTED} />
      ))}
      <rect x={24} y={92} width={66} height={24} rx={12} fill={PT} {...sp} />
      <rect x={98} y={92} width={48} height={24} rx={12} fill={PT} {...sp} />
      <rect x={154} y={92} width={66} height={24} rx={12} fill={PT} {...sp} />
      {[36, 50, 64, 78, 108, 122, 136, 166, 180, 194, 208].map((x) => (
        <circle key={x} cx={x} cy={104} r={4} fill={INK} />
      ))}
    </>
  ),
  "cognitive-load": (
    <>
      <rect x={30} y={44} width={180} height={24} rx={8} fill={LINE} />
      <rect x={30} y={44} width={74} height={24} rx={8} fill={P} />
      <rect x={30} y={44} width={180} height={24} rx={8} fill="none" {...s} />
      <rect x={30} y={96} width={100} height={24} rx={8} fill={LINE} />
      <rect x={30} y={96} width={74} height={24} rx={8} fill={P} />
      <rect x={30} y={96} width={180} height={24} rx={8} fill="none" {...s} />
    </>
  ),
  "serial-position": (
    <>
      <path d="M44 34 C72 104 168 104 196 34" fill="none" {...s} />
      <circle cx={44} cy={34} r={6} fill={P} />
      <circle cx={196} cy={34} r={6} fill={P} />
      {Array.from({ length: 7 }, (_, i) => {
        const x = 36 + i * 28;
        const edge = i === 0 || i === 6;
        return edge ? (
          <rect key={i} x={x} y={112} width={16} height={16} rx={4} fill={P} />
        ) : (
          <rect key={i} x={x} y={112} width={16} height={16} rx={4} fill="#fff" {...sm} strokeWidth={2} />
        );
      })}
    </>
  ),
  "zeigarnik-effect": (
    <>
      {[44, 76].map((y) => (
        <g key={y}>
          <rect x={30} y={y} width={20} height={20} rx={5} fill={INK} />
          <Check x={40} y={y + 10} />
          <rect x={62} y={y + 6} width={76} height={8} rx={4} fill={LINE} />
        </g>
      ))}
      <rect x={30} y={108} width={20} height={20} rx={5} fill="#fff" {...sp} />
      <rect x={62} y={114} width={76} height={8} rx={4} fill={P} />
      <circle cx={188} cy={84} r={26} fill="none" stroke={LINE} strokeWidth={7} />
      <circle
        cx={188}
        cy={84}
        r={26}
        fill="none"
        stroke={P}
        strokeWidth={7}
        strokeLinecap="round"
        strokeDasharray="108 164"
        transform="rotate(-90 188 84)"
      />
    </>
  ),
  "peak-end-rule": (
    <>
      <path d="M30 132 H210" stroke={LINE} strokeWidth={W} strokeLinecap="round" />
      <path d="M30 104 L60 96 L90 108 L120 40 L150 100 L180 92 L210 62" fill="none" {...s} />
      <circle cx={120} cy={40} r={8} fill={P} />
      <circle cx={210} cy={62} r={8} fill={P} />
    </>
  ),
  "jakobs-law": (
    <>
      {[24, 90, 156].map((x, i) => {
        const st = i === 2 ? sp : s;
        return (
          <g key={x}>
            <rect x={x} y={40} width={60} height={80} rx={8} fill="#fff" {...st} />
            <path d={`M${x} 58 H${x + 60}`} {...st} />
            <circle cx={x + 48} cy={49} r={4} fill={i === 2 ? P : INK} />
            <rect x={x + 10} y={68} width={40} height={8} rx={4} fill={LINE} />
            <rect x={x + 10} y={84} width={18} height={24} rx={4} fill={i === 2 ? PT : LINE} />
            <rect x={x + 32} y={84} width={18} height={24} rx={4} fill={i === 2 ? PT : LINE} />
          </g>
        );
      })}
    </>
  ),
  "doherty-threshold": (
    <>
      <rect x={30} y={42} width={168} height={16} rx={8} fill="none" {...sm} strokeDasharray="3 5" />
      <rect x={30} y={72} width={52} height={16} rx={8} fill={P} />
      <path d="M96 32 V112" {...sp} strokeDasharray="2 6" />
      <path d="M30 112 H210" {...s} />
      <text x={96} y={134} textAnchor="middle" fill={INK} fontSize={12} fontWeight={700} fontFamily="ui-sans-serif, system-ui, sans-serif">
        0.4s
      </text>
    </>
  ),
  "goal-gradient": (
    <>
      {[12, 16, 22, 30, 42, 58, 80].map((h, i) => (
        <rect key={i} x={32 + i * 24} y={128 - h} width={14} height={h} rx={4} fill={P} fillOpacity={0.25 + i * 0.125} />
      ))}
      <path d="M208 128 V34" {...s} />
      <path d="M208 34 L228 42 L208 50 Z" fill={P} stroke={P} strokeWidth={W} strokeLinejoin="round" />
    </>
  ),
  "aesthetic-usability": (
    <>
      <rect x={44} y={26} width={62} height={108} rx={12} fill="#fff" {...sm} />
      <rect x={54} y={44} width={36} height={7} rx={3.5} fill={LINE} transform="rotate(-6 72 47)" />
      <rect x={60} y={62} width={38} height={7} rx={3.5} fill={LINE} transform="rotate(5 79 65)" />
      <rect x={52} y={80} width={28} height={7} rx={3.5} fill={LINE} />
      <rect x={66} y={110} width={30} height={12} rx={3} fill={MUTED} transform="rotate(-4 81 116)" />
      <rect x={134} y={26} width={62} height={108} rx={12} fill="#fff" {...s} />
      <rect x={146} y={44} width={38} height={7} rx={3.5} fill={LINE} />
      <rect x={146} y={60} width={38} height={7} rx={3.5} fill={LINE} />
      <rect x={146} y={76} width={26} height={7} rx={3.5} fill={LINE} />
      <rect x={146} y={108} width={38} height={14} rx={7} fill={P} />
    </>
  ),
  "postels-law": (
    <>
      <circle cx={36} cy={44} r={7} fill="none" {...sm} />
      <path d="M28 76 L38 64 L46 78 Z" fill="none" {...sm} />
      <path d="M26 100 q5 -8 10 0 t10 0" fill="none" {...sm} />
      <rect x={30} y={116} width={12} height={12} rx={2} fill="none" {...sm} transform="rotate(20 36 122)" />
      <path d="M78 34 L148 66 V94 L78 126 Z" fill="#fff" {...s} />
      {[164, 186, 208].map((x) => (
        <rect key={x} x={x - 8} y={72} width={16} height={16} rx={4} fill={P} />
      ))}
    </>
  ),
};

export default function LawDiagram({ slug, label, className = "" }: { slug: string; label: string; className?: string }) {
  return (
    <svg viewBox="0 0 240 160" role="img" aria-label={label} className={className} xmlns="http://www.w3.org/2000/svg">
      {DIAGRAMS[slug]}
    </svg>
  );
}
