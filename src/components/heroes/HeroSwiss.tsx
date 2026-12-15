import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { HeroCtas } from "./shared";
import { NEW_HERO_COPY } from "./work";

/*
 * Swiss (روشن): تایپوگرافی درشت روی گرید، یک رنگ تأکید، بدون تزئین.
 * زیرش سه ستونِ شماره‌دار که روال دوره رو با تصویر واقعی نشون می‌ده:
 * تمرین هفتگی، بررسی منتور، گواهی پایان دوره.
 */

const STEPS = {
  fa: [
    { n: "۰۱", t: "تمرین هفتگی", d: "هر هفته یک بخش از پروژهٔ خودت رو می‌سازی.", img: "/images/student_work/photo_2026-07-05_13-53-28.jpg" },
    { n: "۰۲", t: "بررسی منتور", d: "منتور روی فایل خودت نظر می‌ده و اصلاح می‌کنی.", img: "/images/student_work/photo_2026-07-05_13-55-43.jpg" },
    { n: "۰۳", t: "گواهی پایان دوره", d: "پروژهٔ کامل برای پرتفولیو، با گواهی قابل استعلام.", img: "/images/certificate-sample.jpg" },
  ],
  en: [
    { n: "01", t: "Weekly exercise", d: "Each week you build one part of your own project.", img: "/images/student_work/photo_2026-07-05_13-53-28.jpg" },
    { n: "02", t: "Mentor review", d: "A mentor comments on your file and you iterate.", img: "/images/student_work/photo_2026-07-05_13-55-43.jpg" },
    { n: "03", t: "Certificate", d: "A finished portfolio project and a verifiable certificate.", img: "/images/certificate-sample.jpg" },
  ],
} as const;

export default function HeroSwiss({ lang }: { lang: Lang }) {
  const c = NEW_HERO_COPY[lang];
  const steps = STEPS[lang];

  return (
    <section className="relative bg-[#fbfaf7] pt-[var(--nav-h)]">
      {/* خطوط گرید */}
      <div aria-hidden className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid h-full grid-cols-4 lg:grid-cols-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className={`border-s border-[#1a1714]/[0.05] ${i >= 4 ? "hidden lg:block" : ""}`} />
          ))}
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-14 sm:px-6 lg:pb-20 lg:pt-20">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1a1714] pb-4 font-body text-[12.5px] text-[#1a1714]">
          <span className="font-semibold">{lang === "fa" ? "مدرسهٔ آنلاین طراحی محصول" : "Online product design school"}</span>
          <Link href="/robotype" className="inline-flex items-center gap-2 text-[#5b3fd4] hover:underline underline-offset-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7c5cfc]" aria-hidden />
            {c.badge}
          </Link>
        </div>

        <h1 className="mt-10 max-w-5xl font-body font-black text-[#1a1714] text-[clamp(2.1rem,5.6vw,4.6rem)] leading-[1.25] tracking-[-0.02em]">
          {c.title[0]}
          <br />
          <span className="text-[#7c5cfc]">{c.title[1]}</span>
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <p className="font-body text-[15.5px] leading-8 text-[#5d5852] lg:col-span-5">{c.body}</p>
          <div className="lg:col-span-6 lg:col-start-7 flex items-start lg:justify-end">
            <HeroCtas lang={lang} />
          </div>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-[#1a1714]/10 bg-[#1a1714]/10 md:grid-cols-3">
          {steps.map((st) => (
            <li key={st.n} className="group bg-[#fbfaf7] p-4">
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-[#efeae2]">
                <Image
                  src={st.img}
                  alt=""
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </div>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-body text-[13px] font-bold text-[#7c5cfc]">{st.n}</span>
                <h2 className="font-body text-[17px] font-bold text-[#1a1714]">{st.t}</h2>
              </div>
              <p className="mt-1.5 font-body text-[13.5px] leading-7 text-[#6b6560]">{st.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
