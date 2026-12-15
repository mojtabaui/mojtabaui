import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { HeroCtas } from "./shared";
import { NEW_HERO_COPY } from "./work";
import s from "./heroes.module.css";

/*
 * Poster (روشن): مثل یک پوسترِ چاپی. نیمهٔ متن روی کرم با تایپ درشت،
 * نیمهٔ دیگر یک سطح نارنجیِ تخت که فقط یک چیز رویش نشسته: گواهی پایان دوره،
 * کج و با سایهٔ سخت، که از لبهٔ سطح بیرون زده. پایینِ سطح، فهرستِ چهار قدم.
 */

const T = {
  fa: {
    school: "مدرسه دیزاین ملینا",
    kind: "دوره‌های UI و UX",
    cert: "گواهی پایان دوره",
    seal: "گواهی",
    index: [
      ["۰۱", "تمرین هفتگی"],
      ["۰۲", "بررسی منتور"],
      ["۰۳", "پروژهٔ پرتفولیو"],
      ["۰۴", "گواهی پایان دوره"],
    ],
  },
  en: {
    school: "Molina Design School",
    kind: "UI and UX courses",
    cert: "Certificate of completion",
    seal: "Cert.",
    index: [
      ["01", "Weekly exercise"],
      ["02", "Mentor review"],
      ["03", "Portfolio project"],
      ["04", "Certificate"],
    ],
  },
} as const;

function CropMark({ className }: { className: string }) {
  return <span aria-hidden className={`absolute h-3 w-3 border-[#1a1714] ${className}`} />;
}

export default function HeroPoster({ lang }: { lang: Lang }) {
  const c = NEW_HERO_COPY[lang];
  const t = T[lang];
  const rtl = lang === "fa";
  const Out = rtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <section className="relative overflow-hidden bg-[#f7f4ef] pt-[var(--nav-h)]">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-12 lg:gap-x-6 lg:px-6">
        {/* ستون متن */}
        <div className="relative z-10 px-4 pb-12 pt-10 sm:px-6 lg:col-span-7 lg:px-0 lg:pb-20 lg:pt-16">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t-2 border-[#1a1714] pt-3 font-body text-[12.5px] text-[#1a1714]">
            <span className="font-bold">{t.school}</span>
            <span className="text-[#6b6560]">{t.kind}</span>
          </div>

          <h1 className="mt-10 font-body text-[clamp(2.05rem,4.3vw,3.7rem)] font-black leading-[1.24] tracking-[-0.02em] text-[#1a1714] lg:mt-14">
            {c.title[0]}
            <br />
            <span className="text-[#ad4a17]">{c.title[1]}</span>
          </h1>

          <p className="mt-7 max-w-[34rem] font-body text-[15.5px] leading-8 text-[#5d5852]">{c.body}</p>
          <HeroCtas lang={lang} className="mt-8" />

          <Link
            href="/robotype"
            className="mt-10 inline-flex items-center gap-1.5 border-b border-[#1a1714]/30 pb-0.5 font-body text-[13px] text-[#1a1714] transition-colors hover:border-[#1a1714]"
          >
            {c.badge}
            <Out size={14} aria-hidden />
          </Link>
        </div>

        {/* سطح نارنجی و گواهی */}
        <div className="relative lg:col-span-5">
          <div className="relative flex h-full min-h-[460px] flex-col justify-between bg-[#e0783f] px-5 py-5 sm:min-h-[520px] sm:px-7 sm:py-6 lg:absolute lg:inset-y-0 lg:start-0 lg:end-[calc((100vw-min(100vw,80rem))/-2-1.5rem)] lg:min-h-0">
            <CropMark className="start-3 top-3 border-s border-t max-lg:hidden" />
            <CropMark className="bottom-3 start-3 border-b border-s max-lg:hidden" />

            <div className="relative flex items-center justify-between ps-6 font-body text-[12.5px] font-bold text-[#1a1714]">
              <span>{t.cert}</span>
              <span className="tabular-nums" dir="ltr">
                {rtl ? "۰۴ / ۰۴" : "04 / 04"}
              </span>
            </div>

            {/* گواهی */}
            <div className="relative mx-auto my-8 w-[86%] max-w-[420px] lg:mx-0 lg:-ms-[9%] lg:w-[94%] lg:max-w-[470px]">
              <div
                className="relative border-[10px] border-[#fbf6f0] bg-[#fbf6f0] shadow-[10px_12px_0_0_#1a1714] sm:shadow-[14px_16px_0_0_#1a1714]"
                style={{ transform: rtl ? "rotate(4deg)" : "rotate(-4deg)" }}
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: "4 / 3" }}>
                  <Image
                    src="/images/certificate-sample.jpg"
                    alt={t.cert}
                    fill
                    priority
                    sizes="(min-width:1024px) 470px, 86vw"
                    className="scale-[1.18] object-cover"
                  />
                </div>
              </div>

              {/* مُهر */}
              <div className="absolute -bottom-9 end-[-4%] h-[92px] w-[92px] sm:h-[112px] sm:w-[112px]" aria-hidden>
                <svg viewBox="0 0 120 120" className={`h-full w-full ${s.sealSpin}`}>
                  <circle cx="60" cy="60" r="60" fill="#1a1714" />
                  <defs>
                    <path id="poster-seal-ring" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
                  </defs>
                  <text fill="#f7f4ef" fontSize="9.4" fontWeight="700" letterSpacing="2.1" direction="ltr" style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif", unicodeBidi: "bidi-override" }}>
                    <textPath href="#poster-seal-ring">MOLINA DESIGN SCHOOL · CERTIFICATE OF COMPLETION ·</textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 grid place-items-center font-body text-[15px] font-black text-[#f7f4ef] sm:text-[17px]">
                  {t.seal}
                </span>
              </div>
            </div>

            {/* فهرست چهار قدم */}
            <ol className="relative grid grid-cols-2 gap-x-5 border-t border-[#1a1714] ps-6 font-body text-[#1a1714] sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {t.index.map(([n, label]) => (
                <li key={n} className="pt-3 pb-1">
                  <div className="text-[12px] font-bold tabular-nums">{n}</div>
                  <div className="mt-0.5 text-[13px] font-semibold leading-6">{label}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
