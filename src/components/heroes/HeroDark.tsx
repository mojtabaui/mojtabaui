import type { Lang } from "@/lib/i18n";
import { HERO_COPY } from "./copy";
import { HeroCtas, TrustLine } from "./shared";
import s from "./heroes.module.css";

const P = "#7c5cfc";
const PL = "#a48cff";

/** چهارپرِ کوچیک، نشانهٔ «هوش مصنوعی» در این هیرو */
function Spark({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      <path d="M12 1C12.7 7.6 16.4 11.3 23 12C16.4 12.7 12.7 16.4 12 23C11.3 16.4 7.6 12.7 1 12C7.6 11.3 11.3 7.6 12 1Z" fill="currentColor" />
    </svg>
  );
}

/**
 * تصویرِ اصلی: یک داشبورد و یک موبایل که دارن از روی یک پرامپت ساخته
 * می‌شن. بخش‌های ساخته‌شده توپُرن، بخش‌هایی که هنوز در راهن خط‌چین.
 */
function AssemblyArt() {
  const dash = { fill: "none", stroke: PL, strokeOpacity: 0.55, strokeDasharray: "4 4", strokeWidth: 1.2 };
  return (
    <svg viewBox="0 0 560 500" className="absolute inset-0 w-full h-full" direction="ltr" aria-hidden>
      <defs>
        <radialGradient id="hd-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={P} stopOpacity="0.38" />
          <stop offset="1" stopColor={P} stopOpacity="0" />
        </radialGradient>
        <pattern id="hd-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="#fff" fillOpacity="0.09" />
        </pattern>
      </defs>

      <circle cx="300" cy="230" r="250" fill="url(#hd-glow)" />

      {/* ── پنجرهٔ دسکتاپ ── */}
      <g>
        <rect x="30" y="40" width="440" height="300" rx="16" fill="#211d1a" stroke="#fff" strokeOpacity="0.14" />
        <rect x="30" y="40" width="440" height="300" rx="16" fill="url(#hd-dots)" />
        <circle cx="52" cy="60" r="4" fill="#fff" fillOpacity="0.2" />
        <circle cx="66" cy="60" r="4" fill="#fff" fillOpacity="0.2" />
        <circle cx="80" cy="60" r="4" fill="#fff" fillOpacity="0.2" />
        <line x1="30" y1="78" x2="470" y2="78" stroke="#fff" strokeOpacity="0.1" />

        {/* نوار کناری */}
        <rect x="46" y="94" width="78" height="230" rx="10" fill="#fff" fillOpacity="0.04" />
        <rect x="58" y="108" width="40" height="7" rx="3.5" fill="#fff" fillOpacity="0.85" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="58" y={136 + i * 20} width={i === 0 ? 54 : 44} height="6" rx="3" fill={i === 0 ? PL : "#fff"} fillOpacity={i === 0 ? 0.9 : 0.22} />
        ))}

        {/* سه کارتِ عدد: دوتا ساخته شده، سومی در حالِ ساخت */}
        <rect x="138" y="94" width="96" height="62" rx="10" fill="#fff" fillOpacity="0.07" />
        <rect x="150" y="108" width="34" height="5" rx="2.5" fill="#fff" fillOpacity="0.35" />
        <rect x="150" y="122" width="52" height="11" rx="4" fill="#fff" fillOpacity="0.9" />
        <rect x="150" y="140" width="24" height="5" rx="2.5" fill="#34d399" fillOpacity="0.8" />

        <rect x="246" y="94" width="96" height="62" rx="10" fill="#fff" fillOpacity="0.07" />
        <rect x="258" y="108" width="34" height="5" rx="2.5" fill="#fff" fillOpacity="0.35" />
        <rect x="258" y="122" width="44" height="11" rx="4" fill="#fff" fillOpacity="0.9" />
        <rect x="258" y="140" width="30" height="5" rx="2.5" fill={PL} fillOpacity="0.85" />

        <g className={s.build}>
          <rect x="354" y="94" width="100" height="62" rx="10" fill={P} fillOpacity="0.1" />
          <rect x="366" y="108" width="34" height="5" rx="2.5" {...dash} />
          <rect x="366" y="122" width="56" height="11" rx="4" {...dash} />
          <rect x="366" y="140" width="28" height="5" rx="2.5" {...dash} />
        </g>
        {/* قابِ انتخاب دورِ کارتِ در حالِ ساخت */}
        <rect x="350" y="90" width="108" height="70" rx="12" fill="none" stroke={P} strokeWidth="1.5" />
        {[
          [350, 90],
          [458, 90],
          [350, 160],
          [458, 160],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x - 4} y={y - 4} width="8" height="8" fill="#1a1714" stroke={PL} strokeWidth="1.4" />
        ))}

        {/* نمودار: ساخته شده */}
        <rect x="138" y="168" width="204" height="156" rx="10" fill="#fff" fillOpacity="0.05" />
        <rect x="150" y="182" width="60" height="6" rx="3" fill="#fff" fillOpacity="0.7" />
        <g transform="translate(150 206)">
          <line x1="0" y1="100" x2="180" y2="100" stroke="#fff" strokeOpacity="0.12" />
          <line x1="0" y1="50" x2="180" y2="50" stroke="#fff" strokeOpacity="0.06" strokeDasharray="3 4" />
          <path d="M0 82 C 22 80, 30 62, 52 64 S 84 30, 104 40 S 140 14, 180 10 L180 100 L0 100Z" fill={P} fillOpacity="0.16" />
          <path d="M0 82 C 22 80, 30 62, 52 64 S 84 30, 104 40 S 140 14, 180 10" fill="none" stroke={PL} strokeWidth="2.2" />
          <circle cx="104" cy="40" r="4" fill="#1a1714" stroke={PL} strokeWidth="2" />
        </g>

        {/* فهرست: هنوز وایرفریم */}
        <rect x="354" y="168" width="100" height="156" rx="10" {...dash} strokeOpacity="0.35" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(366 ${184 + i * 34})`}>
            <rect width="16" height="16" rx="5" {...dash} />
            <rect x="24" y="2" width="50" height="5" rx="2.5" {...dash} />
            <rect x="24" y="11" width="32" height="4" rx="2" {...dash} />
          </g>
        ))}
      </g>

      {/* ── موبایل، جلوتر ── */}
      <g>
        <rect x="372" y="214" width="150" height="270" rx="26" fill="#1a1714" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.4" />
        <rect x="422" y="226" width="50" height="8" rx="4" fill="#fff" fillOpacity="0.16" />
        <rect x="388" y="250" width="60" height="7" rx="3.5" fill="#fff" fillOpacity="0.85" />
        <rect x="388" y="266" width="118" height="74" rx="14" fill={P} />
        <circle cx="414" cy="303" r="16" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="5" />
        <circle cx="414" cy="303" r="16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeDasharray="66 101" transform="rotate(-90 414 303)" />
        <rect x="442" y="292" width="50" height="6" rx="3" fill="#fff" />
        <rect x="442" y="304" width="34" height="5" rx="2.5" fill="#fff" fillOpacity="0.55" />
        <g className={s.build} style={{ animationDelay: "1.2s" }}>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(388 ${356 + i * 30})`}>
              <rect width="20" height="20" rx="6" {...dash} />
              <rect x="28" y="4" width="62" height="5" rx="2.5" {...dash} />
              <rect x="28" y="13" width="40" height="4" rx="2" {...dash} />
            </g>
          ))}
        </g>
        <rect x="420" y="466" width="54" height="4" rx="2" fill="#fff" fillOpacity="0.3" />
      </g>

      {/* ── رشتهٔ پرامپت تا قابِ انتخاب ── */}
      <path d="M150 420 C 260 420, 300 300, 352 160" fill="none" stroke={PL} strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="3 5" className={s.dash} />
      <circle cx="352" cy="160" r="3" fill={PL} />
    </svg>
  );
}

/**
 * هیروی «تاریک»: زمینهٔ جوهری با لهجهٔ بنفش، و یک رابط که جلوی چشم از
 * روی پرامپت سرهم می‌شه. زاویهٔ AI-native و ROBOTYPE.
 */
export default function HeroDark({ lang }: { lang: Lang }) {
  const c = HERO_COPY[lang].dark;

  return (
    <section
      className="dot-bg-dark relative overflow-hidden flex flex-col pt-[var(--nav-h)] text-white border-b border-[#2a2520]"
      style={{ backgroundColor: "#1a1714", minHeight: "clamp(620px, 92vh, 900px)" }}
    >
      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full max-w-7xl mx-auto px-5 sm:px-6 pt-12 pb-12 lg:py-14">
        {/* ── متن ── */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#7c5cfc]/35 bg-white/[0.04] px-3.5 py-1.5 mb-8 fade-in-up">
            <Spark size={11} className="text-[#a48cff]" />
            <span className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a48cff]" dir="ltr">
              {c.eyebrow}
            </span>
          </div>

          <h1
            className="font-body font-black tracking-tight leading-[1.3] [text-wrap:wrap] text-[clamp(2.3rem,4.1vw,3.7rem)] fade-in-up"
            style={{ animationDelay: "80ms" }}
          >
            <span className="block">{c.titleTop}</span>
            <span className="block text-[#a48cff]">{c.titleBottom}</span>
          </h1>

          <p
            className="mt-6 max-w-md text-white/60 font-body text-base sm:text-[17px] leading-[1.95] fade-in-up"
            style={{ animationDelay: "160ms" }}
          >
            {c.body}
          </p>

          <HeroCtas lang={lang} dark secondary={{ href: "/robotype", label: c.secondary }} className="mt-9 fade-in-up" />
          <TrustLine lang={lang} dark className="mt-9" />
        </div>

        {/* ── تصویر ── */}
        <div className="lg:col-span-6 fade-in-up" style={{ animationDelay: "200ms" }}>
          <div className="relative w-full max-w-[640px] mx-auto aspect-[560/500]" aria-hidden>
            <AssemblyArt />

            {/* برچسب‌های ابزار */}
            <div className="absolute top-[1%] left-[6%] flex items-center gap-2" dir="ltr">
              {["Figma AI", "Claude Code"].map((t) => (
                <span key={t} className="rounded-full border border-white/12 bg-[#1a1714]/80 px-2.5 py-1 font-display text-[10px] tracking-wide text-white/60">
                  {t}
                </span>
              ))}
            </div>

            {/* برچسبِ قابِ انتخاب */}
            <span
              className="absolute top-[11.5%] right-[18%] rounded-md bg-[#7c5cfc] px-2 py-0.5 font-display text-[10px] font-semibold text-white whitespace-nowrap"
              dir="ltr"
            >
              {c.generated}
            </span>

            {/* نوار پرامپت */}
            <div className="absolute left-0 bottom-[8%] w-[66%] sm:w-[58%] rounded-2xl border border-white/12 bg-[#231f1c]/95 p-2.5 sm:p-3 shadow-[0_20px_50px_-20px_rgba(124,92,252,0.45)]">
              <div className="flex items-center gap-2.5" dir={lang === "fa" ? "rtl" : "ltr"}>
                <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-[#7c5cfc]/20 text-[#a48cff] flex items-center justify-center">
                  <Spark size={13} />
                </span>
                <span className="flex-1 min-w-0 font-body text-[11px] sm:text-[13px] leading-snug text-white/85">
                  {c.prompt}
                  <span className={`inline-block align-middle w-[2px] h-[1.05em] ms-0.5 bg-[#a48cff] ${s.blink}`} />
                </span>
                <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-[#7c5cfc] flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
