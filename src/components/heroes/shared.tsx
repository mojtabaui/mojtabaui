import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/dict/home";
import { HERO_COPY } from "./copy";

/** دکمهٔ اصلی و ثانویه، با پیکانی که در فارسی به چپ و در انگلیسی به راست می‌ره */
export function HeroCtas({
  lang,
  dark = false,
  secondary,
  className = "",
}: {
  lang: Lang;
  dark?: boolean;
  secondary?: { href: string; label: string };
  className?: string;
}) {
  const c = HERO_COPY[lang].common;
  const rtl = lang === "fa";
  const Forward = rtl ? ArrowLeft : ArrowRight;
  const Next = rtl ? ChevronLeft : ChevronRight;
  const sec = secondary ?? { href: "/checklist", label: c.secondary };

  return (
    <div className={`flex items-center gap-3 flex-wrap ${className}`}>
      <Link
        href="/courses"
        className={
          dark
            ? "inline-flex items-center gap-2 bg-white hover:bg-[#f1ece5] text-[#1a1714] font-body font-semibold px-7 py-3.5 rounded-2xl transition-colors"
            : "inline-flex items-center gap-2 bg-[#1a1714] hover:bg-[#2d2926] text-white font-body font-semibold px-7 py-3.5 rounded-2xl transition-colors"
        }
      >
        {c.primary}
        <Forward size={16} aria-hidden />
      </Link>
      <Link
        href={sec.href}
        className={
          dark
            ? "inline-flex items-center gap-2 text-white/80 hover:text-white font-body text-sm border border-white/15 hover:border-white/40 px-5 py-3.5 rounded-2xl transition-colors"
            : "inline-flex items-center gap-2 text-[#4a4540] hover:text-[#1a1714] font-body text-sm border border-[#e8e2d9] hover:border-[#1a1714]/25 px-5 py-3.5 rounded-2xl bg-white transition-colors"
        }
      >
        {sec.label}
        <Next size={15} aria-hidden />
      </Link>
    </div>
  );
}

/** خطِ اعتماد: سه عددِ اولِ نوار آمار، همون‌هایی که پایین هیرو هم هستن */
export function TrustLine({
  lang,
  dark = false,
  className = "",
}: {
  lang: Lang;
  dark?: boolean;
  className?: string;
}) {
  const stats = HOME[lang].stats.slice(0, 3);
  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-2 font-body text-[13px] ${className}`}>
      {stats.map((s, i) => (
        <li key={s.label} className="flex items-center gap-5">
          {i > 0 && <span className={`h-3 w-px ${dark ? "bg-white/20" : "bg-[#1a1714]/15"}`} aria-hidden />}
          <span>
            <span className={`font-black ${dark ? "text-white" : "text-[#1a1714]"}`}>{s.value}</span>{" "}
            <span className={dark ? "text-white/50" : "text-[#6b6560]"}>{s.label}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** نشانگرِ موسِ فیگما با برچسبِ اسم */
export function NameCursor({
  name,
  color,
  className = "",
  flip = false,
}: {
  name: string;
  color: string;
  className?: string;
  flip?: boolean;
}) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden>
      <svg width="18" height="20" viewBox="0 0 18 20" style={flip ? { transform: "scaleX(-1)" } : undefined}>
        <path d="M1.5 1.5 L16 9.2 L9.4 10.6 L6.2 17.6 Z" fill={color} stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
      <span
        className="ms-3 -mt-1 inline-block rounded-md rounded-ss-none px-2 py-0.5 font-body text-[11px] font-semibold text-white whitespace-nowrap"
        style={{ backgroundColor: color }}
      >
        {name}
      </span>
    </div>
  );
}
