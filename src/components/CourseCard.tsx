"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Course, formatPrice, formatStudents, courseTypeLabel } from "@/lib/mock-data";
import { useLang } from "@/components/Providers";
import { YALDA_ID } from "@/lib/yalda-meta";
import { YaldaArt, YaldaRibbon } from "@/components/yalda/YaldaArt";
import RisoArt, { RISO_INKS } from "@/components/course-cards/art/RisoArt";
import { artKind } from "@/components/course-cards/art/shared";

/** برچسب‌های خود کارت. دادهٔ دوره جداگانه از i18n/content/courses ترجمه می‌شه. */
const CARD = {
  fa: {
    students: "دانشجو",
    closed: "ثبت‌نام بسته‌ست",
    bestseller: "پرفروش",
    isNew: "جدید",
    hours: (n?: number) => `${n} ساعت`,
    seats: (n?: number) => `ظرفیت ${n} نفر`,
    videoHours: (n: number) => `${n} ساعت ویدیو`,
    mentoringHours: (n: number) => `${n} ساعت منتورینگ`,
    support: (n: number) => `پشتیبانی ${n} ماهه`,
    projects: (n: number) => `${n} پروژه`,
    cta: "مشاهده دوره",
  },
  en: {
    students: "students",
    closed: "Enrolment closed",
    bestseller: "Bestseller",
    isNew: "New",
    hours: (n?: number) => `${n} hours`,
    seats: (n?: number) => `${n} seats`,
    videoHours: (n: number) => `${n}h of video`,
    mentoringHours: (n: number) => `${n}h of mentoring`,
    support: (n: number) => `${n} months of support`,
    projects: (n: number) => `${n} projects`,
    cta: "See the course",
  },
} as const;

/**
 * کارت دوره به سبک ریسو (کاغذ کرم و دو مرکب چاپی)؛ همون سبکی که توی
 * /card-lab انتخاب شد. تصویر تزئینیه و همهٔ اطلاعات توی متنِ کارت هست.
 * تصویر روی موبایل بالا و از lg به بعد کنار کارته (ستون‌های نیمه‌عرض).
 */
export default function CourseCard({ course }: { course: Course }) {
  const lang = useLang();
  const tc = CARD[lang];
  const Forward = lang === "fa" ? ArrowLeft : ArrowRight;
  const [ink, ink2] = RISO_INKS[artKind(course.slug)];
  const yalda = course.campaignId === YALDA_ID;
  const hours = course.videoHours || course.durationHours || 0;
  const flag = course.comingSoon ? tc.closed : course.isBestseller ? tc.bestseller : course.isNew ? tc.isNew : null;
  const chips = [
    hours ? tc.videoHours(hours) : null,
    course.projects ? tc.projects(course.projects) : null,
    course.level,
  ].filter(Boolean) as string[];

  // کارت همیشه به صفحهٔ خودِ دوره می‌ره؛ لینک خریدِ بیرونی داخل همون صفحه‌ست.
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-[#fbf7f0] shadow-[0_0_0_1px_rgba(26,23,20,0.09)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(26,23,20,0.12),0_28px_50px_-30px_rgba(26,23,20,0.45)] lg:flex-row focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c5cfc]"
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden border-b border-dashed border-[#1a1714]/15 lg:aspect-auto lg:min-h-[272px] lg:w-[42%] lg:border-b-0 lg:border-e">
        <RisoArt
          slug={course.slug}
          id={`riso-${course.slug}`}
          className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        {flag && (
          <span className="absolute end-3 top-3 rounded-full px-3 py-1 font-body text-[11.5px] font-bold text-white" style={{ background: ink }}>
            {flag}
          </span>
        )}
        {/* انارِ ریسو روی همون کاغذِ تصویر چاپ می‌شه (multiply) */}
        {yalda && (
          <YaldaArt kind="pom" ground="paper" size={86} className="pointer-events-none absolute -start-3 -top-4 rotate-[-14deg]" />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full px-2.5 py-1 font-body text-[11px] font-bold text-white" style={{ background: ink }}>
            {courseTypeLabel(course, lang)}
          </span>
          {course.students > 0 && (
            <span className="font-body text-[11.5px] text-[#8a837a]">
              {formatStudents(course.students, lang)} {tc.students}
            </span>
          )}
        </div>
        <h3 className="mt-3 font-body text-[20px] font-black leading-[1.5] text-[#1a1714]">{course.title}</h3>
        <p className="mt-1.5 line-clamp-2 font-body text-[13px] leading-7 text-[#6b6560]">{course.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5 font-body text-[11.5px] font-semibold text-[#4a4540]">
          {chips.map((t) => (
            <span key={t} className="rounded-full border border-dashed border-[#1a1714]/25 px-2.5 py-0.5">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          {course.comingSoon ? (
            <div className="font-body text-[15px] font-black text-[#1a1714]">{tc.closed}</div>
          ) : (
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1.5">
              {yalda && <YaldaRibbon className="basis-full">{lang === "fa" ? "تخفیف یلدایی" : "Yalda sale"}</YaldaRibbon>}
              <span className="font-body text-[17px] font-black text-[#1a1714]">{formatPrice(course.price, lang)}</span>
              {course.originalPrice && (
                <span className="font-body text-[12.5px] text-[#a09990] line-through">{formatPrice(course.originalPrice, lang)}</span>
              )}
            </div>
          )}
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-body text-[12.5px] font-bold text-white transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            style={{ background: ink, boxShadow: `2px -2px 0 ${ink2}` }}
          >
            {tc.cta}
            <Forward size={14} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
