import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { HERO_COPY } from "./copy";
import { HeroCtas, TrustLine } from "./shared";

/* ── کاشی‌های نمونه‌کار: هر کدوم یک موک‌آپِ کوچیکِ UI که با SVG کشیده شده ── */

function MobileMock() {
  return (
    <svg viewBox="0 0 200 360" className="absolute inset-x-0 top-0 bottom-7 w-full h-[calc(100%-1.75rem)]" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <rect x="28" y="22" width="144" height="300" rx="22" fill="#fff" stroke="#1a1714" strokeOpacity="0.14" />
      <rect x="82" y="30" width="36" height="6" rx="3" fill="#1a1714" opacity="0.85" />
      {/* سرصفحه */}
      <circle cx="152" cy="58" r="8" fill="#e8e2d9" />
      <rect x="62" y="52" width="58" height="5" rx="2.5" fill="#1a1714" />
      <rect x="84" y="61" width="36" height="4" rx="2" fill="#a09990" />
      {/* کارت پیشرفت */}
      <rect x="40" y="78" width="120" height="92" rx="14" fill="#1a1714" />
      <circle cx="74" cy="124" r="20" fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="6" />
      <circle
        cx="74"
        cy="124"
        r="20"
        fill="none"
        stroke="#a48cff"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="88 126"
        transform="rotate(-90 74 124)"
      />
      <rect x="106" y="108" width="40" height="6" rx="3" fill="#fff" />
      <rect x="116" y="120" width="30" height="4" rx="2" fill="#fff" opacity="0.4" />
      <rect x="110" y="134" width="36" height="12" rx="6" fill="#7c5cfc" />
      {/* فهرست */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${184 + i * 34})`}>
          <rect x="136" y="0" width="24" height="24" rx="7" fill={["#efeaff", "#fbe9df", "#e3f4ea"][i]} />
          <rect x="70" y="5" width="58" height="5" rx="2.5" fill="#1a1714" opacity="0.8" />
          <rect x="92" y="14" width="36" height="4" rx="2" fill="#a09990" />
          <rect x="40" y="8" width="18" height="8" rx="4" fill="#e8e2d9" />
        </g>
      ))}
      {/* نوار پایین */}
      <line x1="40" y1="292" x2="160" y2="292" stroke="#1a1714" strokeOpacity="0.08" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={58 + i * 28} cy="306" r={i === 3 ? 4 : 3} fill={i === 3 ? "#7c5cfc" : "#cfc8bf"} />
      ))}
    </svg>
  );
}

function DashboardMock() {
  const bars = [34, 52, 40, 66, 48, 74, 58];
  return (
    <svg viewBox="0 0 360 200" className="absolute inset-x-0 top-0 bottom-7 w-full h-[calc(100%-1.75rem)]" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <rect x="16" y="16" width="328" height="168" rx="12" fill="#fff" stroke="#1a1714" strokeOpacity="0.1" />
      {/* نوار کناری */}
      <rect x="300" y="16" width="44" height="168" rx="12" fill="#f6f2ec" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="313" y={36 + i * 20} width="18" height="6" rx="3" fill={i === 1 ? "#7c5cfc" : "#d8d1c7"} />
      ))}
      {/* سه عدد */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${30 + i * 90} 30)`}>
          <rect width="80" height="40" rx="8" fill={i === 0 ? "#efeaff" : "#faf6f1"} />
          <rect x="10" y="10" width="28" height="4" rx="2" fill="#a09990" />
          <rect x="10" y="21" width="44" height="8" rx="3" fill={i === 0 ? "#5b3fd9" : "#1a1714"} />
        </g>
      ))}
      {/* نمودار خطی */}
      <g transform="translate(30 84)">
        <line x1="0" y1="80" x2="150" y2="80" stroke="#1a1714" strokeOpacity="0.1" />
        <line x1="0" y1="40" x2="150" y2="40" stroke="#1a1714" strokeOpacity="0.06" strokeDasharray="3 3" />
        <polyline points="0,64 25,56 50,60 75,36 100,42 125,22 150,28" fill="none" stroke="#7c5cfc" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="125" cy="22" r="3.5" fill="#fff" stroke="#7c5cfc" strokeWidth="2" />
      </g>
      {/* نمودار میله‌ای */}
      <g transform="translate(196 84)">
        {bars.map((h, i) => (
          <rect key={i} x={i * 13} y={80 - h} width="8" height={h} rx="2" fill={i === 5 ? "#1a1714" : "#d8d1c7"} />
        ))}
      </g>
    </svg>
  );
}

function CheckoutMock() {
  return (
    <svg viewBox="0 0 200 170" className="absolute inset-x-0 top-0 bottom-7 w-full h-[calc(100%-1.75rem)]" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <rect x="22" y="18" width="156" height="134" rx="14" fill="#fff" stroke="#1a1714" strokeOpacity="0.1" />
      <rect x="126" y="32" width="38" height="38" rx="9" fill="#efeaff" />
      <path d="M137 58 l8 -12 l8 12 z" fill="#7c5cfc" opacity="0.7" />
      <rect x="64" y="38" width="52" height="6" rx="3" fill="#1a1714" />
      <rect x="80" y="50" width="36" height="4" rx="2" fill="#a09990" />
      <rect x="36" y="38" width="18" height="18" rx="5" fill="none" stroke="#1a1714" strokeOpacity="0.2" />
      <line x1="36" y1="84" x2="164" y2="84" stroke="#1a1714" strokeOpacity="0.08" />
      <rect x="120" y="94" width="44" height="5" rx="2.5" fill="#a09990" />
      <rect x="36" y="93" width="38" height="7" rx="3" fill="#1a1714" />
      <rect x="36" y="114" width="128" height="24" rx="8" fill="#1a1714" />
      <rect x="84" y="124" width="32" height="5" rx="2.5" fill="#fff" />
    </svg>
  );
}

function SystemMock() {
  const sw = ["#1a1714", "#7c5cfc", "#a48cff", "#e0783f", "#34d399", "#e8e2d9"];
  return (
    <svg viewBox="0 0 200 170" className="absolute inset-x-0 top-0 bottom-7 w-full h-[calc(100%-1.75rem)]" preserveAspectRatio="xMidYMid meet" aria-hidden>
      {sw.map((c, i) => (
        <rect key={c} x={30 + (i % 3) * 48} y={22 + Math.floor(i / 3) * 34} width="40" height="26" rx="7" fill={c} />
      ))}
      {/* دکمه، تاگل، چک‌باکس */}
      <rect x="30" y="100" width="88" height="22" rx="7" fill="#7c5cfc" />
      <rect x="54" y="109" width="40" height="4" rx="2" fill="#fff" />
      <rect x="128" y="101" width="38" height="20" rx="10" fill="#1a1714" />
      <circle cx="156" cy="111" r="7" fill="#fff" />
      <rect x="30" y="132" width="14" height="14" rx="4" fill="#1a1714" />
      <path d="M33.5 139 l3 3 l4.5 -6" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="52" y="137" width="50" height="4" rx="2" fill="#a09990" />
      <rect x="128" y="132" width="38" height="14" rx="7" fill="none" stroke="#1a1714" strokeOpacity="0.2" />
    </svg>
  );
}

function Tile({
  n,
  label,
  className = "",
  tone = "light",
  children,
}: {
  n: string;
  label: string;
  className?: string;
  tone?: "light" | "dark" | "lilac" | "sand";
  children: React.ReactNode;
}) {
  const bg = { light: "bg-white", dark: "bg-[#1a1714]", lilac: "bg-[#efeaff]", sand: "bg-[#f1eae1]" }[tone];
  const fg = tone === "dark" ? "text-white/45" : "text-[#a09990]";
  return (
    <figure className={`relative overflow-hidden rounded-2xl border ${tone === "dark" ? "border-[#1a1714]" : "border-[#e8e2d9]"} ${bg} ${className}`}>
      {children}
      <figcaption
        className={`absolute bottom-0 inset-x-0 flex items-center justify-between px-3.5 pb-2.5 font-display text-[9.5px] tracking-[0.18em] uppercase ${fg}`}
        dir="ltr"
      >
        <span>{label}</span>
        <span>{n}</span>
      </figcaption>
    </figure>
  );
}

/**
 * هیروی «ادیتوریال»: تیترِ بزرگِ سه‌کلمه‌ای مثل جلدِ مجله، کنارش یک گریدِ
 * سوئیسی از کاشی‌های UI (اپ موبایل، داشبورد، تایپوگرافی، سیستمِ طراحی،
 * صفحهٔ پرداخت) که نشون می‌ده آخرِ دوره چه چیزی ساخته می‌شه. پایینش هم
 * فهرستِ شماره‌دارِ دوره‌ها.
 */
export default function HeroEditorial({ lang }: { lang: Lang }) {
  const c = HERO_COPY[lang].editorial;
  const fa = lang === "fa";

  return (
    <section
      className="relative overflow-hidden flex flex-col pt-[var(--nav-h)] text-[#1a1714]"
      style={{ backgroundColor: "#FAF6F1", minHeight: "clamp(620px, 92vh, 900px)" }}
    >
      <div className="relative z-10 flex-1 flex flex-col w-full max-w-7xl mx-auto px-5 sm:px-6">
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-10 pb-8 lg:pt-12 lg:pb-10">
          {/* ── متن ── */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-7 fade-in-up">
              <span className="h-px w-10 bg-[#1a1714]" aria-hidden />
              <span className="font-body text-[13px] text-[#4a4540]">{c.eyebrow}</span>
            </div>

            <h1
              className="font-body font-black tracking-tight leading-[1.12] text-[clamp(3rem,6.4vw,5.6rem)] fade-in-up"
              style={{ animationDelay: "80ms" }}
            >
              {c.lines.map((l, i) => (
                <span key={l} className={`block ${i === 2 ? "text-[#7c5cfc]" : ""}`}>
                  {l}
                </span>
              ))}
            </h1>

            <p
              className="mt-7 max-w-md text-[#4a4540] font-body text-base sm:text-[17px] leading-[1.9] fade-in-up"
              style={{ animationDelay: "160ms" }}
            >
              {c.body}
            </p>

            <HeroCtas lang={lang} className="mt-8 fade-in-up" />
            <TrustLine lang={lang} className="mt-7" />
          </div>

          {/* ── گریدِ کاشی‌ها ── */}
          <div className="lg:col-span-6 fade-in-up" style={{ animationDelay: "200ms" }}>
            <div className="grid grid-cols-6 grid-rows-6 gap-3 h-[400px] sm:h-[480px] lg:h-[min(540px,58vh)] lg:min-h-[440px]">
              <Tile n="01" label={c.tiles[0]} tone="lilac" className="col-span-3 sm:col-span-2 row-span-4">
                <MobileMock />
              </Tile>
              <Tile n="02" label={c.tiles[1]} className="col-span-3 sm:col-span-4 row-span-3">
                <DashboardMock />
              </Tile>
              <Tile n="03" label={c.tiles[4]} tone="dark" className="col-span-3 sm:col-span-2 row-span-3">
                <div className="absolute inset-0 flex flex-col items-center justify-center pb-5 text-white">
                  <span className="font-body font-black leading-none text-[clamp(2.6rem,4.6vw,4rem)]">{fa ? "طرح" : "Aa"}</span>
                  <span className="mt-3 flex items-end gap-1.5" aria-hidden>
                    {[18, 13, 9, 6].map((h) => (
                      <span key={h} className="block w-5 rounded-sm bg-white/25" style={{ height: h }} />
                    ))}
                  </span>
                </div>
              </Tile>
              <Tile n="04" label={c.tiles[2]} className="hidden sm:block col-span-2 row-span-3">
                <SystemMock />
              </Tile>
              <Tile n="05" label={c.tiles[5]} tone="sand" className="col-span-3 sm:col-span-2 row-span-2">
                <CheckoutMock />
              </Tile>
            </div>
          </div>
        </div>

        {/* ── فهرستِ دوره‌ها، مثل ستون‌های پایینِ صفحهٔ مجله ── */}
        <ol className="hidden lg:grid grid-cols-4 border-t border-[#1a1714]/80 mb-8" aria-label={fa ? "دوره‌ها" : "Courses"}>
          {c.index.map((it, i) => (
            <li key={it.name} className={i > 0 ? "border-s border-[#e8e2d9]" : ""}>
              <Link href={it.href} className={`group block pt-3.5 pb-1 pe-6 ${i > 0 ? "ps-6" : ""}`}>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-[11px] text-[#a09990]" dir="ltr">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display font-bold text-[15px] tracking-tight" dir="ltr">
                  {it.name}
                </span>
              </div>
              <div className="font-body text-[12.5px] text-[#6b6560] group-hover:text-[#7c5cfc] transition-colors mt-0.5">{it.desc}</div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
