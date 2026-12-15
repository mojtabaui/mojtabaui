/**
 * آواتارهای پروفایل. همه برداری و با یک زبان: پس‌زمینهٔ رنگی، شخصیت ساده،
 * یک نشونهٔ طراحی (عینک، هدفون، مداد، ...). کاربر از بینشون یکی رو انتخاب می‌کنه.
 */
import { AVATAR_IDS, type AvatarId } from "@/lib/avatars";

type Hair = "short" | "bun" | "long" | "curly" | "cap" | "beanie" | "bald" | "bob" | "spiky";
type Acc = "glasses" | "headphones" | "pencil" | "none" | "earring" | "round-glasses";

interface Look {
  bg: string;
  skin: string;
  hair: Hair;
  hairColor: string;
  shirt: string;
  acc: Acc;
}

const INK = "#1a1714";

const LOOKS: Record<AvatarId, Look> = {
  a1: { bg: "#efe9ff", skin: "#f2c9a5", hair: "short", hairColor: INK, shirt: "#7c5cfc", acc: "glasses" },
  a2: { bg: "#fde5d6", skin: "#e8b48f", hair: "long", hairColor: "#5a3825", shirt: "#e0783f", acc: "none" },
  a3: { bg: "#dff3ea", skin: "#c98e66", hair: "curly", hairColor: INK, shirt: "#1f8a5b", acc: "headphones" },
  a4: { bg: "#fff3cc", skin: "#f5d3b5", hair: "bun", hairColor: "#8a4b2a", shirt: "#F2B134", acc: "pencil" },
  a5: { bg: "#e3ecff", skin: "#a8724f", hair: "cap", hairColor: "#2f5bd3", shirt: "#2f5bd3", acc: "none" },
  a6: { bg: "#f3efff", skin: "#f2c9a5", hair: "bob", hairColor: "#c2410c", shirt: INK, acc: "round-glasses" },
  a7: { bg: "#ffe4ea", skin: "#e8b48f", hair: "beanie", hairColor: "#db2777", shirt: "#db2777", acc: "none" },
  a8: { bg: "#eae6df", skin: "#d7a27c", hair: "bald", hairColor: INK, shirt: "#4a4540", acc: "headphones" },
  a9: { bg: "#dff3ea", skin: "#f5d3b5", hair: "spiky", hairColor: "#7c5cfc", shirt: "#7c5cfc", acc: "earring" },
  a10: { bg: "#fde5d6", skin: "#8d5a3b", hair: "curly", hairColor: "#3a2418", shirt: "#e0783f", acc: "round-glasses" },
  a11: { bg: "#e3ecff", skin: "#f2c9a5", hair: "long", hairColor: INK, shirt: "#2f5bd3", acc: "headphones" },
  a12: { bg: "#fff3cc", skin: "#c98e66", hair: "short", hairColor: "#5a3825", shirt: "#1f8a5b", acc: "pencil" },
};

function HairBack({ l }: { l: Look }) {
  if (l.hair === "long") return <path d="M28 40 q0 -22 20 -22 q20 0 20 22 v30 h-40 z" fill={l.hairColor} />;
  if (l.hair === "bob") return <path d="M29 42 q0 -23 19 -23 q19 0 19 23 v14 h-38 z" fill={l.hairColor} />;
  return null;
}

function HairFront({ l }: { l: Look }) {
  const c = l.hairColor;
  switch (l.hair) {
    case "short":
      return <path d="M32 38 q2 -16 16 -16 q15 0 17 15 q-8 -6 -18 -5 q-9 1 -15 6 z" fill={c} />;
    case "long":
    case "bob":
      return <path d="M31 40 q1 -18 17 -18 q16 0 17 18 q-10 -9 -17 -9 q-8 0 -17 9 z" fill={c} />;
    case "bun":
      return (
        <>
          <circle cx="48" cy="16" r="7" fill={c} />
          <path d="M32 39 q1 -17 16 -17 q15 0 16 17 q-7 -8 -16 -8 q-9 0 -16 8 z" fill={c} />
        </>
      );
    case "curly":
      return (
        <g fill={c}>
          {[[34, 32], [40, 25], [48, 22], [56, 25], [62, 32], [36, 39], [60, 39]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="6.5" />
          ))}
        </g>
      );
    case "cap":
      return (
        <>
          <path d="M31 36 q1 -15 17 -15 q16 0 17 15 z" fill={c} />
          <path d="M60 35 h14 q2 0 0 3 h-14 z" fill={c} />
        </>
      );
    case "beanie":
      return (
        <>
          <path d="M31 37 q0 -18 17 -18 q17 0 17 18 z" fill={c} />
          <rect x="30" y="33" width="36" height="6" rx="3" fill={c} stroke="#fff" strokeOpacity={0.35} />
          <circle cx="48" cy="17" r="4" fill={c} />
        </>
      );
    case "spiky":
      return <path d="M32 38 l2 -12 l5 5 l3 -10 l5 7 l4 -9 l4 9 l5 -6 l2 10 l3 6 q-8 -5 -17 -5 q-9 0 -16 5 z" fill={c} />;
    default:
      return null;
  }
}

function Accessory({ l }: { l: Look }) {
  switch (l.acc) {
    case "glasses":
      return (
        <g fill="none" stroke={INK} strokeWidth={2}>
          <rect x="36" y="39" width="10" height="7" rx="2" />
          <rect x="50" y="39" width="10" height="7" rx="2" />
          <path d="M46 42 h4" />
        </g>
      );
    case "round-glasses":
      return (
        <g fill="none" stroke={INK} strokeWidth={2}>
          <circle cx="41" cy="43" r="5" />
          <circle cx="55" cy="43" r="5" />
          <path d="M46 43 h4" />
        </g>
      );
    case "headphones":
      return (
        <>
          <path d="M29 44 q0 -24 19 -24 q19 0 19 24" fill="none" stroke={INK} strokeWidth={3} />
          <rect x="25" y="40" width="8" height="13" rx="4" fill={INK} />
          <rect x="63" y="40" width="8" height="13" rx="4" fill={INK} />
        </>
      );
    case "pencil":
      return (
        <g transform="rotate(-35 66 30)">
          <rect x="63" y="18" width="6" height="22" rx="1.5" fill="#F2B134" stroke={INK} strokeWidth={1.2} />
          <path d="M63 40 l3 6 l3 -6 z" fill="#f5d3b5" stroke={INK} strokeWidth={1.2} />
        </g>
      );
    case "earring":
      return <circle cx="33" cy="52" r="2.5" fill="#F2B134" />;
    default:
      return null;
  }
}

export default function AvatarArt({ id, className = "" }: { id: string; className?: string }) {
  const l = LOOKS[(AVATAR_IDS as readonly string[]).includes(id) ? (id as AvatarId) : "a1"];
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden>
      <rect width="96" height="96" fill={l.bg} />
      <HairBack l={l} />
      {/* بدن */}
      <path d="M20 96 q2 -26 28 -26 q26 0 28 26 z" fill={l.shirt} />
      <path d="M41 70 h14 l-7 8 z" fill={l.skin} />
      <rect x="43" y="56" width="10" height="16" rx="5" fill={l.skin} />
      {/* سر */}
      <ellipse cx="48" cy="43" rx="16" ry="18" fill={l.skin} />
      <circle cx="32.5" cy="45" r="3.5" fill={l.skin} />
      <circle cx="63.5" cy="45" r="3.5" fill={l.skin} />
      <HairFront l={l} />
      {/* صورت */}
      <circle cx="41.5" cy="43" r="1.8" fill={INK} />
      <circle cx="54.5" cy="43" r="1.8" fill={INK} />
      <path d="M43 51 q5 4 10 0" fill="none" stroke={INK} strokeWidth={1.8} strokeLinecap="round" />
      <circle cx="38" cy="49" r="2.5" fill="#e0783f" opacity={0.18} />
      <circle cx="58" cy="49" r="2.5" fill="#e0783f" opacity={0.18} />
      <Accessory l={l} />
    </svg>
  );
}
