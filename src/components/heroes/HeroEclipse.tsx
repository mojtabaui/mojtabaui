import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import EclipseParallax from "./EclipseParallax";
import s from "./heroes.module.css";

/**
 * هیروی تیره با افقِ یک سیاره: عنوانِ کوچیک وسط، زیرش قوسِ نورانی و
 * پنلِ دانشجوی مدرسه که از پشتِ افق بالا می‌آد. همیشه تیره‌ست، حتی وقتی
 * بقیهٔ سایت روشنه؛ نوار بالا هم تا وقتی روی این هیروئه تیره می‌شه
 * (data-nav-dark).
 */

const P = "#7c5cfc";
const PL = "#a48cff";
const BG = "#0a0908";

const COPY = {
  fa: {
    badgeNew: "جدید",
    badge: "دورهٔ ROBOTYPE · ثبت‌نام باز است",
    title: ["آموزش طراحی محصول دیجیتال،", "از اولین تمرین تا گواهی پایان دوره."],
    body: "دوره‌های UI، UX و طراحی با هوش مصنوعی. هر هفته تمرینت رو تحویل می‌دی و منتور روی فایل خودت نظر می‌ده؛ آخرش یک پروژهٔ واقعی برای پرتفولیوت داری.",
    chips: ["بررسی هفتگی تمرین", "پروژهٔ واقعی", "کار گروهی", "گواهی پایان دوره"],
    primary: "مشاهده دوره‌ها",
    secondary: "از کجا شروع کنم؟",
  },
  en: {
    badgeNew: "New",
    badge: "ROBOTYPE course · enrolment open",
    title: ["Digital product design, taught properly,", "from your first exercise to your certificate."],
    body: "UI, UX and AI-native design courses. Every week you submit your work and a mentor reviews your own file; you finish with a real project for your portfolio.",
    chips: ["Weekly reviews", "Real projects", "Team work", "Certificate"],
    primary: "Browse courses",
    secondary: "Where do I start?",
  },
} as const;

/** حلقه: نوارِ رنگی که رنگ‌هاش دورِ حلقه می‌چرخن، لبهٔ بیرونیِ روشن و لبهٔ داخلیِ تیره */
function Ring() {
  return (
    <div
      aria-hidden
      className="relative mx-auto mt-14 sm:mt-16 w-[118vw] sm:w-[86vw] lg:w-[min(860px,62vw)]"
      style={{ aspectRatio: "100 / 40", clipPath: "inset(-300px -300px 0 -300px)" }}
    >
      <div className="absolute inset-x-0 top-0" style={{ transform: "translateY(calc(var(--rise, 0px) * -0.6))" }}>
        <div className={`relative w-full ${s.ringIn}`} style={{ aspectRatio: "1" }}>
          {/* هاله و درونِ حلقه */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: `radial-gradient(closest-side at 50% 34%, rgba(124,92,252,0.32), rgba(224,120,63,0.08) 45%, rgba(10,9,8,0.9) 72%, ${BG} 82%)`,
              boxShadow: "0 -12px 90px -10px rgba(164,140,255,0.45), 0 0 160px 10px rgba(124,92,252,0.18)",
              opacity: "var(--glow, 1)",
            }}
          />
          {/* نوارِ رنگی که می‌چرخه */}
          <div className={`absolute inset-0 rounded-full overflow-hidden ${s.ringMask}`}>
            <div
              className={`absolute -inset-[4%] ${s.ringSpin}`}
              style={{
                background:
                  "conic-gradient(from 0deg, #b9a4ff 0deg, #7c5cfc 30deg, #ff7a35 62deg, #c2461c 82deg, #4d505c 118deg, #1d1b22 160deg, #6a4ee6 200deg, #2c2740 232deg, #7d828f 266deg, #ff7a35 300deg, #8f72ff 332deg, #b9a4ff 360deg)",
                filter: "blur(7px)",
              }}
            />
          </div>
          {/* سایه‌روشنِ حجم: لبهٔ داخلی تیره، لبهٔ بیرونی براق */}
          <div
            className={`absolute inset-0 rounded-full ${s.ringMask}`}
            style={{
              background:
                "radial-gradient(closest-side, rgba(0,0,0,0.9) 83%, rgba(0,0,0,0.35) 86%, transparent 90.5%, transparent 95%, rgba(255,255,255,0.22) 98.4%, rgba(255,255,255,0.8) 99.5%)",
            }}
          />
          <div
            className={`absolute inset-0 rounded-full ${s.ringMask}`}
            style={{ background: "linear-gradient(to bottom, transparent 6%, rgba(10,9,8,0.5) 22%, rgba(10,9,8,0.72) 36%)" }}
          />
          <div
            className={`absolute inset-0 rounded-full mix-blend-screen ${s.ringMask}`}
            style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.28), transparent 16%)" }}
          />
          {/* خطِ نازکِ بیرونی */}
          <div
            className="absolute -inset-[5px] rounded-full border border-white/25"
            style={{
              maskImage: "linear-gradient(to bottom, #000, transparent 45%)",
              WebkitMaskImage: "linear-gradient(to bottom, #000, transparent 45%)",
            }}
          />
        </div>
      </div>
      {/* پایینِ حلقه آرام در سکشن بعدی محو می‌شه */}
      <div className="absolute inset-x-[-20%] bottom-0 h-[38%]" style={{ background: `linear-gradient(to bottom, transparent, ${BG})` }} />
    </div>
  );
}

export default function HeroEclipse({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const rtl = lang === "fa";
  const Forward = rtl ? ArrowLeft : ArrowRight;
  const Next = rtl ? ChevronLeft : ChevronRight;

  return (
    <section
      data-nav-dark
      className="relative overflow-hidden pt-[var(--nav-h)] text-white"
      style={{ background: BG }}
    >
      <EclipseParallax className="relative">
        {/* نورِ کمرنگِ بالا، مثل نوری که از گوشه می‌تابه */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
          style={{ background: `radial-gradient(50% 70% at 20% 0%, rgba(255,255,255,0.07), transparent 70%)` }}
        />

        {/* ── متن ── */}
        <div className="relative z-10 max-w-3xl mx-auto px-5 pt-12 sm:pt-16 text-center">
          <Link
            href="/robotype"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] ps-1 pe-3 py-1 font-body text-[12px] text-white/75 hover:text-white hover:border-white/25 transition-colors fade-in-up"
          >
            <span className="rounded-full px-2.5 py-0.5 font-bold text-white" style={{ background: P }}>
              {c.badgeNew}
            </span>
            {c.badge}
            <Next size={13} aria-hidden />
          </Link>

          <h1
            className="font-body font-extrabold text-[clamp(1.55rem,2.9vw,2.45rem)] leading-[1.5] mt-6 fade-in-up"
            style={{ animationDelay: "80ms" }}
          >
            {c.title[0]}
            <br />
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: `linear-gradient(90deg, #fff, ${PL})` }}>
              {c.title[1]}
            </span>
          </h1>

          <p className="font-body text-[15px] leading-[1.9] text-white/55 max-w-xl mx-auto mt-4 fade-in-up" style={{ animationDelay: "160ms" }}>
            {c.body}
          </p>

          <div className="flex items-center justify-center gap-3 flex-wrap mt-7 fade-in-up" style={{ animationDelay: "240ms" }}>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-white font-body font-semibold text-sm px-6 py-3 rounded-xl transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-[0_10px_30px_-10px_rgba(124,92,252,0.9)]"
              style={{ background: P }}
            >
              {c.primary}
              <Forward size={15} aria-hidden />
            </Link>
            <Link
              href="/checklist"
              className="inline-flex items-center gap-2 text-white/75 hover:text-white font-body text-sm px-5 py-3 rounded-xl border border-white/12 hover:border-white/30 bg-white/[0.03] transition-colors"
            >
              {c.secondary}
              <Next size={14} aria-hidden />
            </Link>
          </div>

          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-7 font-body text-[13px] text-white/55 fade-in-up" style={{ animationDelay: "320ms" }}>
            {c.chips.map((chip) => (
              <li key={chip} className="flex items-center gap-1.5">
                <Check size={14} className="text-[#a48cff]" aria-hidden />
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <Ring />
      </EclipseParallax>

    </section>
  );
}
