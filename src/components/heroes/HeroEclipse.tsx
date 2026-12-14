import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  PenTool,
  Settings,
  UserPlus,
  Users,
} from "lucide-react";
import type { Lang } from "@/lib/i18n";
import BrandMark from "@/components/BrandMark";
import { TrustLine } from "./shared";
import EclipseParallax from "./EclipseParallax";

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
    title: ["طراحی محصول رو اصولی یاد بگیر،", "با هوش مصنوعی بسازش."],
    body: "دوره‌های UI، UX و طراحی با AI؛ هر هفته روی پروژهٔ واقعیِ خودت کار می‌کنی و منتور فایلت رو می‌بینه.",
    primary: "مشاهده دوره‌ها",
    secondary: "از کجا شروع کنم؟",
    dash: {
      tabs: ["داشبورد", "دوره‌ها", "تمرین‌ها", "گروه", "تنظیمات"],
      title: "داشبورد",
      hello: "سلام نگار، هفتهٔ ۴ از ۱۲",
      invite: "دعوت هم‌گروهی",
      stats: [
        { k: "پیشرفت دوره", v: "۷۲٪", d: "+۸٪", up: true },
        { k: "تمرین تحویلی", v: "۱۸", d: "+۳", up: true },
        { k: "فیدبک منتور", v: "۲۴", d: "+۶", up: true },
        { k: "ساعت تمرین", v: "۳۶", d: "−۲", up: false },
      ],
      tasksTitle: "تمرین‌های این هفته",
      tasksSub: "فایلت رو تحویل بده تا منتور ببینه",
      tasks: [
        { name: "صفحهٔ پرداخت", meta: "UI · موبایل", state: "تحویل شد", tone: "ok" },
        { name: "نقشهٔ سفر کاربر", meta: "UX · پژوهش", state: "در حال بررسی", tone: "wait" },
        { name: "سیستم رنگ", meta: "دیزاین سیستم", state: "شروع کن", tone: "go" },
      ],
      chartTitle: "ساعت تمرین ماهانه",
      chartSub: "۱۲ هفتهٔ اخیر",
      chartTip: "۶ ساعت",
    },
  },
  en: {
    badgeNew: "New",
    badge: "ROBOTYPE course · enrolment open",
    title: ["Learn product design properly,", "then build it with AI."],
    body: "UI, UX and AI-native design courses. Every week you work on your own real project, and a mentor reviews your file.",
    primary: "Browse courses",
    secondary: "Where do I start?",
    dash: {
      tabs: ["Dashboard", "Courses", "Exercises", "Team", "Settings"],
      title: "Dashboard",
      hello: "Hi Negar, week 4 of 12",
      invite: "Invite teammate",
      stats: [
        { k: "Course progress", v: "72%", d: "+8%", up: true },
        { k: "Submitted", v: "18", d: "+3", up: true },
        { k: "Mentor feedback", v: "24", d: "+6", up: true },
        { k: "Practice hours", v: "36", d: "−2", up: false },
      ],
      tasksTitle: "This week's exercises",
      tasksSub: "Submit your file so your mentor can review it",
      tasks: [
        { name: "Checkout page", meta: "UI · Mobile", state: "Submitted", tone: "ok" },
        { name: "User journey map", meta: "UX · Research", state: "In review", tone: "wait" },
        { name: "Color system", meta: "Design system", state: "Start", tone: "go" },
      ],
      chartTitle: "Monthly practice hours",
      chartSub: "Last 12 weeks",
      chartTip: "6 hrs",
    },
  },
} as const;

type Dash = (typeof COPY)[Lang]["dash"];

const SPARKS = [
  "M0 14 C6 12 9 6 15 8 S24 3 30 4 S38 1 44 2",
  "M0 12 C5 13 9 7 14 9 S22 4 28 6 S37 2 44 3",
  "M0 13 C6 9 10 11 16 7 S25 8 30 4 S39 5 44 1",
  "M0 4 C6 5 10 3 16 7 S25 6 30 10 S38 9 44 12",
];

const BARS = [38, 52, 44, 61, 48, 70, 57, 66, 74, 59, 92, 68];

function TaskIcon({ i }: { i: number }) {
  const Icons = [LayoutGrid, Users, PenTool];
  const Icon = Icons[i];
  const tints = ["rgba(124,92,252,0.18)", "rgba(224,120,63,0.18)", "rgba(52,211,153,0.16)"];
  const inks = [PL, "#f0a274", "#5ee0ac"];
  return (
    <span
      className="w-[2.6em] h-[2.6em] rounded-[0.8em] shrink-0 flex items-center justify-center"
      style={{ background: tints[i], color: inks[i] }}
    >
      <Icon style={{ width: "1.2em", height: "1.2em" }} />
    </span>
  );
}

function Dashboard({ d, lang }: { d: Dash; lang: Lang }) {
  const tabIcons = [BarChart3, BookOpen, PenTool, Users, Settings];
  const pill: Record<string, string> = {
    ok: "bg-[#34d399]/12 text-[#5ee0ac]",
    wait: "bg-[#e0783f]/14 text-[#f0a274]",
    go: "bg-[#7c5cfc] text-white",
  };
  return (
    <div className="@container w-full">
      <div
        className="font-body text-white text-[clamp(7px,2.1cqi,11px)] @[640px]:text-[clamp(7px,1.25cqi,13px)] rounded-[1.4em] border border-white/[0.09] bg-[#12100f]/95 backdrop-blur-sm shadow-[0_-1px_0_rgba(255,255,255,0.08),0_40px_80px_-30px_rgba(0,0,0,0.9)] overflow-hidden"
      >
        {/* نوار بالای اپ */}
        <div className="flex items-center justify-between gap-[1em] px-[1.8em] h-[4.4em] border-b border-white/[0.07]">
          <div className="flex items-center gap-[0.7em] shrink-0">
            <BrandMark size={22} rounded={28} />
            <span className="font-black text-[1.05em] tracking-tight">Melina</span>
          </div>
          <div className="flex items-center gap-[0.4em] min-w-0 overflow-hidden">
            {d.tabs.map((tab, i) => {
              const Icon = tabIcons[i];
              return (
                <span
                  key={tab}
                  className={`flex items-center gap-[0.45em] rounded-[0.7em] px-[0.85em] py-[0.5em] text-[0.9em] whitespace-nowrap ${
                    i === 0 ? "bg-white/[0.08] text-white" : "text-white/45"
                  } ${i > 2 ? "hidden @[520px]:flex" : ""}`}
                >
                  <Icon style={{ width: "1.1em", height: "1.1em" }} />
                  {tab}
                </span>
              );
            })}
          </div>
          <div className="flex items-center gap-[0.9em] shrink-0">
            <span className="relative text-white/60">
              <Bell style={{ width: "1.3em", height: "1.3em" }} />
              <span className="absolute -top-[0.15em] -end-[0.1em] w-[0.5em] h-[0.5em] rounded-full bg-[#e0783f]" />
            </span>
            <span className="w-[2.2em] h-[2.2em] rounded-full flex items-center justify-center text-[0.95em] font-black" style={{ background: `linear-gradient(135deg, ${PL}, #e0783f)` }}>
              {lang === "fa" ? "ن" : "N"}
            </span>
          </div>
        </div>

        <div className="p-[1.8em] space-y-[1.4em]">
          {/* عنوان */}
          <div className="flex items-end justify-between gap-[1em]">
            <div>
              <div className="font-black text-[1.7em] leading-tight">{d.title}</div>
              <div className="text-[0.95em] text-white/45 mt-[0.2em]">{d.hello}</div>
            </div>
            <span className="flex items-center gap-[0.5em] rounded-[0.8em] border border-white/10 bg-white/[0.04] px-[1em] py-[0.6em] text-[0.9em] text-white/80 whitespace-nowrap">
              <UserPlus style={{ width: "1.1em", height: "1.1em" }} />
              {d.invite}
            </span>
          </div>

          {/* کارت‌های عدد */}
          <div className="grid grid-cols-2 @[520px]:grid-cols-4 gap-[1em]">
            {d.stats.map((s, i) => (
              <div key={s.k} className="rounded-[1em] border border-white/[0.07] bg-white/[0.03] p-[1.1em]">
                <div className="flex items-center justify-between text-[0.82em] text-white/45">
                  <span className="whitespace-nowrap">{s.k}</span>
                  <span className={`rounded-full px-[0.6em] py-[0.15em] font-bold ${s.up ? "bg-[#34d399]/10 text-[#5ee0ac]" : "bg-[#f87171]/10 text-[#fb8a8a]"}`}>
                    {s.d}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-[0.6em] mt-[0.7em]">
                  <span className="font-black text-[1.75em] leading-none">{s.v}</span>
                  <svg viewBox="0 0 44 16" className="w-[5.2em] h-[1.9em]" direction="ltr" aria-hidden>
                    <path d={SPARKS[i]} fill="none" stroke={s.up ? PL : "#fb8a8a"} strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* تمرین‌ها و نمودار */}
          <div className="grid grid-cols-1 @[520px]:grid-cols-[1.05fr_1fr] gap-[1em]">
            <div className="rounded-[1em] border border-white/[0.07] bg-white/[0.03] p-[1.3em]">
              <div className="font-black text-[1.1em]">{d.tasksTitle}</div>
              <div className="text-[0.85em] text-white/40 mt-[0.2em] mb-[1em]">{d.tasksSub}</div>
              <ul className="space-y-[0.85em]">
                {d.tasks.map((t, i) => (
                  <li key={t.name} className="flex items-center gap-[0.9em]">
                    <TaskIcon i={i} />
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold text-[0.98em] truncate">{t.name}</span>
                      <span className="block text-[0.8em] text-white/40">{t.meta}</span>
                    </span>
                    <span className={`rounded-[0.6em] px-[0.8em] py-[0.4em] text-[0.8em] font-bold whitespace-nowrap ${pill[t.tone]}`}>{t.state}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1em] border border-white/[0.07] bg-white/[0.03] p-[1.3em] flex flex-col">
              <div className="font-black text-[1.1em]">{d.chartTitle}</div>
              <div className="text-[0.85em] text-white/40 mt-[0.2em]">{d.chartSub}</div>
              <div className="relative flex-1 min-h-[9em] mt-[1em] flex items-end gap-[0.55em]" dir="ltr">
                {/* خطوط راهنما */}
                {[0.25, 0.5, 0.75].map((y) => (
                  <span key={y} className="absolute inset-x-0 border-t border-dashed border-white/[0.07]" style={{ bottom: `${y * 100}%` }} />
                ))}
                {BARS.map((h, i) => {
                  const peak = i === 10;
                  return (
                    <span key={i} className="relative flex-1 rounded-t-[0.35em]" style={{ height: `${h}%`, background: peak ? `linear-gradient(to top, ${P}, ${PL})` : "rgba(255,255,255,0.09)" }}>
                      {peak && (
                        <span className="absolute -top-[2.3em] left-1/2 -translate-x-1/2 rounded-[0.5em] bg-white text-[#1a1714] font-black text-[0.8em] px-[0.6em] py-[0.25em] whitespace-nowrap">
                          {d.chartTip}
                        </span>
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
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
            className="font-body font-extrabold text-[clamp(1.65rem,3.1vw,2.6rem)] leading-[1.5] mt-6 fade-in-up"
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

          <TrustLine lang={lang} dark className="justify-center mt-7 text-white/45 fade-in-up" />
        </div>

        {/* ── افقِ سیاره ── */}
        <div className="relative mt-10 sm:mt-6" aria-hidden>
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 w-[200vw] sm:w-[150vw] lg:w-[min(1500px,120vw)] aspect-square rounded-full"
            style={{
              opacity: "var(--glow, 1)",
              background: `radial-gradient(38% 9% at 60% 0%, rgba(224,120,63,0.55), transparent 100%), radial-gradient(70% 22% at 50% 0%, rgba(124,92,252,0.75), rgba(124,92,252,0.18) 45%, transparent 75%), ${BG}`,
              boxShadow: `inset 0 1.5px 0 rgba(255,255,255,0.75), inset 0 24px 60px -24px rgba(196,180,255,0.75), 0 -2px 30px rgba(164,140,255,0.55), 0 -50px 160px -30px rgba(124,92,252,0.6)`,
            }}
          />
          {/* حلقهٔ نازکِ بیرونی */}
          <div
            className="absolute left-1/2 -translate-x-1/2 -top-[14px] w-[calc(200vw+28px)] sm:w-[calc(150vw+28px)] lg:w-[calc(min(1500px,120vw)+28px)] aspect-square rounded-full border border-white/[0.13]"
            style={{ opacity: "var(--glow, 1)", maskImage: "linear-gradient(to bottom, #000 0, #000 6%, transparent 18%)", WebkitMaskImage: "linear-gradient(to bottom, #000 0, #000 6%, transparent 18%)" }}
          />
        </div>

        {/* ── پنلِ دانشجو، از پشتِ افق بالا می‌آد ── */}
        <div className="relative z-10 max-w-[1080px] mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-16" style={{ perspective: "1600px" }}>
          <div
            className="will-change-transform"
            style={{ transform: "translateY(var(--rise, 0px)) rotateX(var(--tilt, 0deg))", transformOrigin: "50% 0%" }}
          >
            <Dashboard d={c.dash} lang={lang} />
          </div>
        </div>
      </EclipseParallax>

      {/* لبهٔ پایین آرام در سکشن بعدی (ROBOTYPE که آن هم تیره است) حل می‌شه */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-56 z-[5]" style={{ background: `linear-gradient(to bottom, transparent, ${BG})` }} />
    </section>
  );
}
