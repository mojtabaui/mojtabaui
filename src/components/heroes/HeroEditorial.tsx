import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { HERO_COPY } from "./copy";
import { HeroCtas, TrustLine } from "./shared";
import EditorialBento from "./EditorialBento";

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
            <EditorialBento lang={lang} labels={c.tiles} />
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
