import type { CSSProperties, ReactNode } from "react";
import {
  BarChart3,
  Check,
  ChevronDown,
  Home,
  LayoutGrid,
  Lock,
  Palette,
  Play,
  Search,
  Settings,
  ShoppingBag,
  Type,
  Users,
} from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { NameCursor } from "./shared";
import styles from "./heroes.module.css";

/**
 * بنتوی هیروی ادیتوریال. هر کاشی یک رابطِ کوچیکِ واقعیه، با متن و عدد و
 * حالت، نه چند مستطیل خاکستری: همون چیزهایی که هنرجو آخر دوره می‌سازه.
 *
 * اندازه‌ها بر حسب em هستن و em هر کاشی از پهنای خودش می‌آد (cqi)، پس
 * کاشی‌ها در هر پهنایی با همون نسبت‌ها دیده می‌شن. همهٔ این بخش تزئینیه
 * و از دید صفحه‌خوان پنهانه.
 */

const INK = "#1a1714";
const PURPLE = "#7c5cfc";

const T = {
  fa: {
    hi: "سلام نگار",
    initial: "ن",
    week: "هفتهٔ ۴ از ۱۲",
    task: "تمرین این هفته",
    taskName: "صفحهٔ پرداخت",
    go: "ادامه",
    today: "درس‌های امروز",
    lessons: [
      ["گرید و فاصله‌گذاری", "۱۲ دقیقه"],
      ["سلسله‌مراتب تایپ", "۹ دقیقه"],
      ["رنگ و کنتراست", "۱۵ دقیقه"],
      ["کامپوننت و حالت‌ها", "۱۸ دقیقه"],
    ],
    pct: "۷۲٪",
    dash: "فروش این هفته",
    seg: ["روز", "هفته", "ماه"],
    stats: [
      ["درآمد", "۴۸٫۲ م", "+۱۲٪"],
      ["سفارش", "۱٬۲۸۴", "+۸٪"],
      ["نرخ تبدیل", "۳٫۶٪", "−۰٫۴"],
    ],
    tip: "۲۴٫۵ م",
    days: ["ش", "ی", "د", "س", "چ", "پ", "ج"],
    glyph: "طرح",
    scale: [
      ["تیتر", "۴۸ / ۵۶"],
      ["زیرتیتر", "۲۴ / ۳۶"],
      ["متن", "۱۶ / ۲۸"],
    ],
    weights: ["نازک", "معمولی", "سیاه"],
    save: "ذخیره",
    cancel: "انصراف",
    email: "ایمیل",
    emailVal: "negar@mail.com",
    product: "هدفون بی‌سیم",
    qty: "۱ عدد · مشکی",
    total: "جمع کل",
    price: "۲٬۴۸۰٬۰۰۰",
    unit: "تومان",
    pay: "پرداخت امن",
    cursor: "سارا",
    mentor: "منتور",
    note: "فاصلهٔ کارت‌ها رو ۱۶ کن",
  },
  en: {
    hi: "Hi Negar",
    initial: "N",
    week: "Week 4 of 12",
    task: "This week's exercise",
    taskName: "Checkout page",
    go: "Continue",
    today: "Today's lessons",
    lessons: [
      ["Grids & spacing", "12 min"],
      ["Type hierarchy", "9 min"],
      ["Color & contrast", "15 min"],
      ["Components", "18 min"],
    ],
    pct: "72%",
    dash: "Sales this week",
    seg: ["Day", "Week", "Month"],
    stats: [
      ["Revenue", "48.2M", "+12%"],
      ["Orders", "1,284", "+8%"],
      ["Conversion", "3.6%", "−0.4"],
    ],
    tip: "24.5M",
    days: ["S", "S", "M", "T", "W", "T", "F"],
    glyph: "Aa",
    scale: [
      ["Heading", "48 / 56"],
      ["Subhead", "24 / 36"],
      ["Body", "16 / 28"],
    ],
    weights: ["Light", "Regular", "Black"],
    save: "Save",
    cancel: "Cancel",
    email: "Email",
    emailVal: "negar@mail.com",
    product: "Wireless headphones",
    qty: "Qty 1 · Black",
    total: "Total",
    price: "2,480,000",
    unit: "Toman",
    pay: "Pay securely",
    cursor: "Sara",
    mentor: "Mentor",
    note: "Make the card gap 16",
  },
};

type Copy = (typeof T)["fa"];

function Tile({
  n,
  label,
  className = "",
  tone = "light",
  em,
  children,
}: {
  n: string;
  label: string;
  className?: string;
  tone?: "light" | "dark" | "lilac" | "sand";
  /** درصدی از پهنای کاشی که یک em می‌شه */
  em: number;
  children: ReactNode;
}) {
  const bg = { light: "bg-white", dark: "bg-[#1a1714]", lilac: "bg-[#ebe5ff]", sand: "bg-[#f1eae1]" }[tone];
  return (
    <figure
      className={`group/tile relative overflow-hidden rounded-2xl border transition-transform duration-500 hover:-translate-y-1 ${
        tone === "dark" ? "border-[#1a1714]" : "border-[#e8e2d9]"
      } ${bg} ${className}`}
      style={{ containerType: "inline-size" }}
    >
      <div className="absolute inset-x-0 top-0 bottom-7 overflow-hidden font-body" style={{ fontSize: `clamp(6.5px, ${em}cqi, 11.5px)` }}>
        {children}
      </div>
      <figcaption
        className={`absolute bottom-0 inset-x-0 flex items-center justify-between px-3.5 pb-2.5 font-display text-[9.5px] tracking-[0.18em] uppercase ${
          tone === "dark" ? "text-white/45" : "text-[#a09990]"
        }`}
        dir="ltr"
      >
        <span>{label}</span>
        <span>{n}</span>
      </figcaption>
    </figure>
  );
}

/* ── ۱. اپ موبایل ── */
function PhoneTile({ t }: { t: Copy }) {
  const icons = [LayoutGrid, Type, Palette, Check];
  const tints = ["#efeaff", "#fbe9df", "#e3f4ea", "#eef0f3"];
  const inks = [PURPLE, "#c2571f", "#1d8a55", "#6b6560"];
  return (
    <div className="absolute inset-0 flex justify-center pt-[1.3em]">
      <div className="w-[80%] rounded-t-[2.2em] bg-white border border-b-0 border-[#1a1714]/10 shadow-[0_2em_3em_-1.5em_rgba(60,40,140,0.45)] px-[1em] pt-[0.7em]">
        {/* نوار وضعیت */}
        <div className="flex items-center justify-between text-[0.72em] font-display font-bold text-[#1a1714]" dir="ltr">
          <span>9:41</span>
          <span className="w-[4.6em] h-[1.3em] rounded-full bg-[#1a1714]" />
          <span className="flex items-end gap-[0.14em]">
            {[0.45, 0.65, 0.85, 1.05].map((h) => (
              <span key={h} className="w-[0.22em] rounded-[1px] bg-[#1a1714]" style={{ height: `${h}em` }} />
            ))}
          </span>
        </div>
        {/* سلام */}
        <div className="flex items-center gap-[0.7em] mt-[1em]">
          <span
            className="w-[2.6em] h-[2.6em] rounded-full shrink-0 flex items-center justify-center text-white font-black text-[0.95em]"
            style={{ background: `linear-gradient(135deg, ${PURPLE}, #c4b5fd)` }}
          >
            {t.initial}
          </span>
          <span className="min-w-0">
            <span className="block font-black text-[1.05em] text-[#1a1714] leading-tight">{t.hi}</span>
            <span className="block text-[0.78em] text-[#a09990]">{t.week}</span>
          </span>
          <span className="ms-auto w-[2.2em] h-[2.2em] rounded-full border border-[#e8e2d9] flex items-center justify-center text-[#6b6560]">
            <Search style={{ width: "1em", height: "1em" }} />
          </span>
        </div>
        {/* کارت پیشرفت */}
        <div className="mt-[0.9em] rounded-[1.2em] bg-[#1a1714] text-white p-[0.75em] flex items-center gap-[0.6em]">
          <span className="relative w-[3.3em] h-[3.3em] shrink-0">
            <svg viewBox="0 0 40 40" className="w-full h-full -rotate-90">
              <circle cx="20" cy="20" r="16" fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="4.5" />
              <circle cx="20" cy="20" r="16" fill="none" stroke="#a48cff" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="72.4 100.5" />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-black text-[0.72em]">{t.pct}</span>
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[0.72em] text-white/50">{t.task}</span>
            <span className="block font-black text-[0.9em] leading-snug whitespace-nowrap">{t.taskName}</span>
            <span className="mt-[0.5em] inline-flex items-center gap-[0.3em] rounded-full bg-[#7c5cfc] px-[0.8em] py-[0.25em] text-[0.75em] font-bold">
              <Play style={{ width: "0.8em", height: "0.8em" }} fill="currentColor" />
              {t.go}
            </span>
          </span>
        </div>
        {/* درس‌ها */}
        <div className="mt-[1em] mb-[0.5em] font-black text-[0.85em] text-[#1a1714]">{t.today}</div>
        <ul className="space-y-[0.55em]">
          {t.lessons.map(([title, len], i) => {
            const Icon = icons[i];
            return (
              <li key={title} className="flex items-center gap-[0.7em]">
                <span className="w-[2.4em] h-[2.4em] rounded-[0.7em] shrink-0 flex items-center justify-center" style={{ background: tints[i], color: inks[i] }}>
                  <Icon style={{ width: "1.15em", height: "1.15em" }} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-[0.85em] text-[#1a1714] truncate">{title}</span>
                  <span className="block text-[0.7em] text-[#a09990]">{len}</span>
                </span>
                <span
                  className={`w-[1.5em] h-[1.5em] rounded-full shrink-0 flex items-center justify-center ${
                    i === 0 ? "bg-[#1d8a55] text-white" : "border border-[#d8d1c7]"
                  }`}
                >
                  {i === 0 && <Check style={{ width: "0.9em", height: "0.9em" }} strokeWidth={3} />}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3.2em] bg-gradient-to-t from-white via-white/80 to-transparent" />
    </div>
  );
}

/* ── ۲. داشبورد ── */
function DashTile({ t }: { t: Copy }) {
  const bars = [42, 58, 46, 72, 54, 88, 64];
  const nav = [Home, BarChart3, ShoppingBag, Users, Settings];
  return (
    <div className="absolute inset-[0.9em] bottom-0 rounded-t-[1em] border border-b-0 border-[#1a1714]/10 bg-white flex overflow-hidden shadow-[0_1.5em_2.5em_-1.5em_rgba(26,23,20,0.25)]">
      {/* نوار کناری */}
      <div className="w-[3.4em] shrink-0 bg-[#f6f2ec] border-e border-[#1a1714]/5 flex flex-col items-center gap-[0.7em] py-[0.9em]">
        <span className="w-[1.9em] h-[1.9em] rounded-[0.55em] bg-[#1a1714] mb-[0.4em] flex items-center justify-center">
          <span className="w-[0.7em] h-[0.7em] rounded-full bg-[#a48cff]" />
        </span>
        {nav.map((Icon, i) => (
          <span
            key={i}
            className={`w-[2.1em] h-[2.1em] rounded-[0.6em] flex items-center justify-center ${i === 1 ? "bg-white text-[#7c5cfc] shadow-sm" : "text-[#a09990]"}`}
          >
            <Icon style={{ width: "1.1em", height: "1.1em" }} />
          </span>
        ))}
      </div>
      {/* بدنه */}
      <div className="flex-1 min-w-0 p-[1em] flex flex-col">
        <div className="flex items-center justify-between gap-[1em]">
          <span className="font-black text-[1.1em] text-[#1a1714]">{t.dash}</span>
          <span className="flex rounded-[0.6em] bg-[#f6f2ec] p-[0.2em] text-[0.72em] font-bold">
            {t.seg.map((s, i) => (
              <span key={s} className={`px-[0.8em] py-[0.25em] rounded-[0.45em] ${i === 1 ? "bg-white text-[#1a1714] shadow-sm" : "text-[#a09990]"}`}>
                {s}
              </span>
            ))}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-[0.6em] mt-[0.8em]">
          {t.stats.map(([k, v, d], i) => (
            <div key={k} className={`rounded-[0.8em] px-[0.8em] py-[0.6em] ${i === 0 ? "bg-[#efeaff]" : "bg-[#faf6f1]"}`}>
              <div className="text-[0.7em] text-[#6b6560]">{k}</div>
              <div className="flex items-baseline justify-between gap-[0.3em]">
                <span className={`font-black text-[1.15em] ${i === 0 ? "text-[#5b3fd9]" : "text-[#1a1714]"}`}>{v}</span>
                <span className={`text-[0.66em] font-bold ${i === 2 ? "text-[#c2571f]" : "text-[#1d8a55]"}`} dir="ltr">
                  {d}
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex-1 min-h-0 flex gap-[1em] mt-[0.8em]" dir="ltr">
          {/* نمودار خطی */}
          <div className="relative flex-[1.5] min-w-0">
            <svg viewBox="0 0 200 90" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
              <defs>
                <linearGradient id="ed-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={PURPLE} stopOpacity="0.28" />
                  <stop offset="1" stopColor={PURPLE} stopOpacity="0" />
                </linearGradient>
              </defs>
              {[22, 45, 68].map((y) => (
                <line key={y} x1="0" y1={y} x2="200" y2={y} stroke={INK} strokeOpacity="0.07" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
              ))}
              <path d="M0,70 C20,66 30,58 50,60 S80,40 100,44 S135,14 150,18 S185,30 200,22 L200,90 L0,90 Z" fill="url(#ed-area)" />
              <path
                d="M0,70 C20,66 30,58 50,60 S80,40 100,44 S135,14 150,18 S185,30 200,22"
                fill="none"
                stroke={PURPLE}
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
              <line x1="150" y1="18" x2="150" y2="90" stroke={PURPLE} strokeOpacity="0.35" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="absolute w-[0.8em] h-[0.8em] rounded-full bg-white border-2 border-[#7c5cfc] -translate-x-1/2 -translate-y-1/2" style={{ left: "75%", top: "20%" }} />
            <span
              className="absolute -translate-x-1/2 rounded-[0.5em] bg-[#1a1714] text-white text-[0.7em] font-bold px-[0.6em] py-[0.2em] whitespace-nowrap"
              style={{ left: "75%", top: "-4%" }}
            >
              {t.tip}
            </span>
          </div>
          {/* میله‌ها */}
          <div className="flex-1 min-w-0 flex flex-col">
            <div className="flex-1 min-h-0 flex items-end gap-[0.35em]">
              {bars.map((h, i) => (
                <span key={i} className="flex-1 rounded-t-[0.25em]" style={{ height: `${h}%`, background: i === 5 ? INK : "#ddd6cc" }} />
              ))}
            </div>
            <div className="flex gap-[0.35em] mt-[0.3em] text-[0.6em] text-[#a09990] text-center">
              {t.days.map((d, i) => (
                <span key={i} className={`flex-1 ${i === 5 ? "text-[#1a1714] font-bold" : ""}`}>
                  {d}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── ۳. تایپوگرافی ── */
function TypeTile({ t }: { t: Copy }) {
  return (
    <div className="absolute inset-0 px-[1.3em] pt-[1.1em] text-white flex flex-col">
      <div className="flex items-center justify-between font-display text-[0.7em] tracking-[0.14em] text-white/40" dir="ltr">
        <span>TYPE SCALE</span>
        <span>1.250</span>
      </div>
      {/* حرف بزرگ با خط‌های راهنما */}
      <div className="relative mt-[0.5em] h-[6.6em] shrink-0 flex items-center justify-center">
        {[18, 78].map((y, i) => (
          <span key={y} className="absolute inset-x-0 border-t border-dashed border-[#a48cff]/55" style={{ top: `${y}%` }}>
            <span className="absolute end-0 -top-[1.5em] font-display text-[0.58em] text-[#a48cff]" dir="ltr">
              {i === 0 ? "ascender" : "baseline"}
            </span>
          </span>
        ))}
        <span className="font-black leading-none text-[5em]">{t.glyph}</span>
      </div>
      {/* وزن‌ها */}
      <div className="flex items-baseline justify-between mt-[0.6em] text-[1em]">
        {t.weights.map((w, i) => (
          <span key={w} style={{ fontWeight: [300, 500, 900][i] }} className={i === 2 ? "text-white" : "text-white/60"}>
            {w}
          </span>
        ))}
      </div>
      {/* مقیاس */}
      <ul className="mt-[0.7em] border-t border-white/10">
        {t.scale.map(([name, spec], i) => (
          <li key={name} className="flex items-baseline justify-between border-b border-white/10 py-[0.35em]">
            <span className="font-bold text-white/90" style={{ fontSize: `${[1.25, 1.0, 0.82][i]}em` }}>
              {name}
            </span>
            <span className="font-display text-[0.7em] text-white/40" dir="ltr">
              {spec}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── ۴. دیزاین سیستم ── */
function SystemTile({ t }: { t: Copy }) {
  const sw: [string, string][] = [
    [INK, "1A1714"],
    [PURPLE, "7C5CFC"],
    ["#a48cff", "A48CFF"],
    ["#e0783f", "E0783F"],
    ["#f1eae1", "F1EAE1"],
  ];
  return (
    <div className="absolute inset-0 px-[1.2em] pt-[1.1em] flex flex-col gap-[0.85em]">
      <div className="flex gap-[0.35em]" dir="ltr">
        {sw.map(([c, hex], i) => (
          <span key={hex} className="flex-1 min-w-0">
            <span className={`block h-[2.6em] rounded-[0.6em] ${i === 4 ? "border border-[#1a1714]/10" : ""}`} style={{ background: c }} />
            <span className="block mt-[0.3em] font-display text-[0.52em] text-[#a09990] truncate">{hex}</span>
          </span>
        ))}
      </div>
      <div className="flex gap-[0.5em]">
        <span className="relative flex-1 rounded-[0.7em] bg-[#7c5cfc] text-white font-bold text-[0.9em] py-[0.55em] text-center">{t.save}</span>
        <span className="flex-1 rounded-[0.7em] border border-[#1a1714]/20 text-[#1a1714] font-bold text-[0.9em] py-[0.55em] text-center">{t.cancel}</span>
      </div>
      <div>
        <div className="text-[0.7em] font-bold text-[#4a4540] mb-[0.3em]">{t.email}</div>
        <div className="rounded-[0.7em] border-[1.5px] border-[#7c5cfc] shadow-[0_0_0_0.25em_rgba(124,92,252,0.15)] px-[0.8em] py-[0.5em] flex items-center justify-between" dir="ltr">
          <span className="font-display text-[0.8em] text-[#1a1714]">
            {t.emailVal}
            <span className={`inline-block w-px h-[1.1em] bg-[#7c5cfc] align-middle ms-[0.1em] ${styles.blink}`} />
          </span>
          <Check className="text-[#1d8a55]" style={{ width: "1.1em", height: "1.1em" }} strokeWidth={3} />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="w-[3.2em] h-[1.8em] rounded-full bg-[#1a1714] p-[0.2em] flex justify-end">
          <span className="w-[1.4em] h-[1.4em] rounded-full bg-white" />
        </span>
        <span className="w-[1.6em] h-[1.6em] rounded-[0.45em] bg-[#7c5cfc] text-white flex items-center justify-center">
          <Check style={{ width: "1em", height: "1em" }} strokeWidth={3.5} />
        </span>
        <span className="w-[1.6em] h-[1.6em] rounded-full border-[0.45em] border-[#1a1714]" />
        <span className="rounded-full bg-[#e3f4ea] text-[#1d8a55] text-[0.68em] font-bold px-[0.7em] py-[0.2em]">Active</span>
        <span className="rounded-[0.5em] border border-[#e8e2d9] px-[0.4em] py-[0.15em] text-[#6b6560] flex items-center">
          <ChevronDown style={{ width: "1em", height: "1em" }} />
        </span>
      </div>
      <div className="flex items-end gap-[0.5em] font-display text-[0.55em] text-[#a09990]" dir="ltr">
        {[4, 8, 16, 24, 32].map((s) => (
          <span key={s} className="flex flex-col items-center gap-[0.4em]">
            <span className="bg-[#efeaff] border border-[#7c5cfc]/40 rounded-[2px]" style={{ width: `${s / 10 + 0.6}em`, height: `${s / 10 + 0.6}em` }} />
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── ۵. پرداخت ── */
function CheckoutTile({ t }: { t: Copy }) {
  return (
    <div className="absolute inset-[0.9em] bottom-[0.2em] rounded-[1.1em] bg-white border border-[#1a1714]/10 p-[0.9em] flex flex-col shadow-[0_1.2em_2em_-1.4em_rgba(26,23,20,0.35)]">
      <div className="flex items-center gap-[0.7em]">
        <span className="w-[3em] h-[3em] rounded-[0.8em] shrink-0 flex items-center justify-center" style={{ background: "linear-gradient(135deg,#efeaff,#d9ccff)" }}>
          <svg viewBox="0 0 24 24" style={{ width: "1.7em", height: "1.7em" }} fill="none" stroke={PURPLE} strokeWidth="2" strokeLinecap="round">
            <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
            <rect x="2.5" y="13" width="4.5" height="7" rx="2" fill={PURPLE} />
            <rect x="17" y="13" width="4.5" height="7" rx="2" fill={PURPLE} />
          </svg>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-black text-[0.95em] text-[#1a1714] truncate">{t.product}</span>
          <span className="block text-[0.72em] text-[#a09990]">{t.qty}</span>
        </span>
      </div>
      <div className="flex items-baseline justify-between border-t border-dashed border-[#1a1714]/15 mt-[0.7em] pt-[0.55em]">
        <span className="text-[0.75em] text-[#6b6560]">{t.total}</span>
        <span className="font-black text-[1.05em] text-[#1a1714]">
          {t.price} <span className="font-normal text-[0.65em] text-[#6b6560]">{t.unit}</span>
        </span>
      </div>
      <span className="mt-auto rounded-[0.7em] bg-[#1a1714] text-white font-bold text-[0.9em] py-[0.55em] flex items-center justify-center gap-[0.4em]">
        <Lock style={{ width: "0.95em", height: "0.95em" }} />
        {t.pay}
      </span>
    </div>
  );
}

export default function EditorialBento({ lang, labels }: { lang: Lang; labels: string[] }) {
  const t = T[lang === "fa" ? "fa" : "en"];
  const float: CSSProperties = { position: "absolute", zIndex: 5 };

  return (
    <div className="relative" aria-hidden>
      {/* موبایل: داشبورد تمام‌عرض بالا، سه کاشی زیرش. از sm: بنتوی کامل پنج‌تایی */}
      <div className="grid grid-cols-6 grid-rows-7 sm:grid-rows-6 gap-3 h-[540px] sm:h-[500px] lg:h-[min(560px,60vh)] lg:min-h-[460px]">
        <Tile n="01" label={labels[0]} tone="lilac" em={5.7} className="order-2 sm:order-1 col-span-3 sm:col-span-2 row-span-4">
          <PhoneTile t={t} />
        </Tile>
        <Tile n="02" label={labels[1]} tone="sand" em={2.85} className="order-1 sm:order-2 col-span-6 sm:col-span-4 row-span-3">
          <DashTile t={t} />
        </Tile>
        <Tile n="03" label={labels[4]} tone="dark" em={5.7} className="order-3 col-span-3 sm:col-span-2 row-span-2 sm:row-span-3">
          <TypeTile t={t} />
        </Tile>
        <Tile n="04" label={labels[2]} em={5.7} className="order-4 hidden sm:block col-span-2 row-span-3">
          <SystemTile t={t} />
        </Tile>
        <Tile n="05" label={labels[5]} tone="sand" em={5.7} className="order-5 col-span-3 sm:col-span-2 row-span-2">
          <CheckoutTile t={t} />
        </Tile>
      </div>

      {/* لایه‌های روی بنتو: هم‌کلاسی، کامنت منتور و اندازهٔ انتخاب. فقط از sm به بالا */}
      <div className="hidden sm:block">
        <div style={{ ...float, insetInlineStart: lang === "fa" ? "84%" : "42%", top: "20%" }} className={styles.drift}>
          <NameCursor name={t.cursor} color="#e0783f" />
        </div>

        <div style={{ ...float, insetInlineStart: "65%", top: "calc(50% - 19px)" }} className={`${styles.driftAlt} flex items-center gap-1.5`}>
          <span className="w-7 h-7 rounded-full rounded-es-none bg-[#1a1714] text-white flex items-center justify-center font-body font-black text-[11px] shadow-lg ring-2 ring-white">
            {lang === "fa" ? "م" : "M"}
          </span>
          <span className="rounded-xl rounded-ss-none bg-white border border-[#e8e2d9] shadow-[0_14px_30px_-14px_rgba(26,23,20,0.4)] px-3 py-2 font-body flex items-baseline gap-1.5 whitespace-nowrap">
            <span className="text-[10px] font-bold text-[#7c5cfc]">{t.mentor}</span>
            <span className="text-[12px] font-bold text-[#1a1714]">{t.note}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
