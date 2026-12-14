import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/dict/home";

/**
 * هیروی «دو دست»: دستِ ربات و دستِ آدم که به هم می‌رسن.
 *
 * جایگزینِ هیروی پرتره‌ست تا صفحهٔ اول دربارهٔ مدرسه باشه نه یک نفر.
 * فعلاً پشت ?hero=hands دیده می‌شه.
 *
 * تصویرِ دست‌ها هنوز ساخته نشده. وقتی فایلش در public/images گذاشته شد،
 * مسیرش رو اینجا بنویس؛ تا اون موقع فقط مدارها و نور وسط دیده می‌شن و
 * چیدمان بدون تصویر هم کامله.
 *   مشخصات فایل: پهن (حدود ۲۴۰۰×۹۰۰)، زمینهٔ سفیدِ خالص، سیاه‌وسفید،
 *   دست ربات از لبهٔ چپ و دست آدم از لبهٔ راست، نوک انگشت‌ها دقیقاً وسط.
 *   زمینهٔ سفید با mix-blend-multiply روی کِرِمِ سایت محو می‌شه.
 */
const HANDS_IMAGE: string | null = null;

const ACCENT = "#E0261C";

/** ستارهٔ چهارپر، همون نشانهٔ ریزِ گوشه‌ها */
function Spark({ className = "", size = 14 }: { className?: string; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      <path d="M12 0C12.6 6.8 17.2 11.4 24 12C17.2 12.6 12.6 17.2 12 24C11.4 17.2 6.8 12.6 0 12C6.8 11.4 11.4 6.8 12 0Z" fill="currentColor" />
    </svg>
  );
}

export default function HeroHands({ lang }: { lang: Lang }) {
  const t = HOME[lang];
  const h = t.heroHands;
  const rtl = lang === "fa";
  const Forward = rtl ? ArrowLeft : ArrowRight;
  const Next = rtl ? ChevronLeft : ChevronRight;

  return (
    <section
      className="relative overflow-hidden flex flex-col pt-[var(--nav-h)] text-[#1a1714]"
      style={{ backgroundColor: "#FAF6F1", minHeight: "clamp(620px, 92vh, 900px)" }}
    >
      {/* ── برچسب‌های ریزِ کناری، فقط دسکتاپ ── */}
      <div className="hidden lg:block absolute top-[calc(var(--nav-h)+3.5rem)] end-10 xl:end-16 z-10" dir="ltr" aria-hidden>
        <Spark className="text-[#1a1714] mb-3" size={12} />
        <div className="border-s border-[#1a1714]/25 ps-3 space-y-1.5 font-display text-[10px] tracking-[0.28em] text-[#6b6560]">
          <p>UI DESIGN</p>
          <p>UX DESIGN</p>
          <p>AI NATIVE</p>
        </div>
      </div>
      <div className="hidden lg:block absolute bottom-40 start-10 xl:start-16 z-10" dir="ltr" aria-hidden>
        <div className="border-s border-[#1a1714]/25 ps-3 space-y-1.5 font-display text-[10px] tracking-[0.28em] text-[#6b6560]">
          <p>REAL</p>
          <p>PROJECTS</p>
          <p>WEEKLY FEEDBACK</p>
        </div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center text-center w-full max-w-7xl mx-auto px-4 sm:px-6 pt-10 lg:pt-14">
        {/* سرخط */}
        <div className="flex items-center gap-4 mb-6 fade-in-up" dir="ltr" aria-hidden>
          <span className="h-px w-8 sm:w-14 bg-[#1a1714]/30" />
          <span className="font-display text-[10px] sm:text-[11px] tracking-[0.38em] text-[#4a4540]">LEARN · DESIGN · BUILD</span>
          <span className="h-px w-8 sm:w-14 bg-[#1a1714]/30" />
        </div>

        <h1
          className="font-body font-black leading-[1.28] tracking-tight text-[clamp(2.2rem,6.2vw,5.25rem)] max-w-5xl fade-in-up"
          style={{ animationDelay: "80ms" }}
        >
          <span className="block">{h.titleTop}</span>
          <span className="block">
            {h.titleBottom}{" "}
            <span style={{ color: ACCENT }}>
              {h.accent}
              {h.stop}
            </span>
          </span>
        </h1>

        <p
          className="mt-5 max-w-xl text-[#4a4540] font-body text-base sm:text-lg leading-relaxed fade-in-up"
          style={{ animationDelay: "160ms" }}
        >
          {t.hero.body}
        </p>

        {/* ── جایی که نوک انگشت‌ها به هم می‌رسن ── */}
        <div
          className="relative w-full flex-1"
          style={{ minHeight: HANDS_IMAGE ? "clamp(120px, 20vh, 210px)" : "clamp(72px, 11vh, 120px)" }}
          aria-hidden
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[190vw] sm:w-[130vw] max-w-[1750px] aspect-[2400/900]">
            {/* مدارها */}
            <svg viewBox="0 0 2400 900" className="absolute inset-0 w-full h-full" fill="none">
              <g stroke="#1a1714" strokeWidth="1.4">
                <ellipse cx="1200" cy="450" rx="820" ry="210" opacity="0.16" transform="rotate(-9 1200 450)" />
                <ellipse cx="1200" cy="450" rx="640" ry="300" opacity="0.1" transform="rotate(14 1200 450)" />
                <ellipse cx="1200" cy="450" rx="1050" ry="120" opacity="0.08" transform="rotate(4 1200 450)" />
                <line x1="1200" y1="250" x2="1200" y2="650" opacity="0.14" />
              </g>
              <defs>
                <radialGradient id="hero-hands-glow">
                  <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.7" />
                  <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="1200" cy="450" r="170" fill="url(#hero-hands-glow)" />
            </svg>

            {HANDS_IMAGE && (
              <Image
                src={HANDS_IMAGE}
                alt=""
                fill
                priority
                sizes="(max-width: 640px) 190vw, 130vw"
                className="object-contain mix-blend-multiply"
              />
            )}

            {/* جرقهٔ وسط و ستاره‌های پراکنده */}
            <Spark className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#1a1714]" size={18} />
            <Spark className="absolute left-[22%] top-[24%] text-[#1a1714]/70" size={11} />
            <Spark className="absolute left-[71%] top-[70%] text-[#1a1714]/60" size={9} />
            <Spark className="absolute left-[60%] top-[18%] text-[#1a1714]/40" size={8} />
          </div>
        </div>

        {/* دکمه‌ها */}
        <div className="flex items-center justify-center gap-3 flex-wrap fade-in-up" style={{ animationDelay: "240ms" }}>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 bg-[#1a1714] hover:bg-[#2d2926] text-white font-body font-semibold px-7 py-3.5 rounded-full transition-colors"
          >
            {t.hero.primary}
            <Forward size={16} />
          </Link>
          <Link
            href="/checklist"
            className="inline-flex items-center gap-2 text-[#1a1714] font-body text-sm border border-[#1a1714]/20 hover:border-[#1a1714] px-5 py-3.5 rounded-full bg-white/70 transition-colors"
          >
            {t.hero.secondary}
            <Next size={15} />
          </Link>
        </div>

        {/* ── ردیف پایین: ابزارهایی که واقعاً در دوره‌ها هستن، نه لوگوی مشتری ── */}
        <div className="w-full mt-10 lg:mt-14 pb-8 fade-in-up" style={{ animationDelay: "320ms" }}>
          <div className="flex items-center gap-4 justify-center mb-5">
            <span className="h-px flex-1 max-w-40 bg-[#1a1714]/15" />
            <span className="font-body text-[11px] sm:text-xs text-[#6b6560]">{h.toolsLabel}</span>
            <span className="h-px flex-1 max-w-40 bg-[#1a1714]/15" />
          </div>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 gap-y-3" dir="ltr">
            {["Figma", "Figma AI", "Claude Code", "Vercel"].map((name) => (
              <li key={name} className="font-display font-bold text-base sm:text-lg text-[#1a1714]/55 tracking-tight">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
