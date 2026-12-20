"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Users, Layers, ArrowLeft, ArrowRight, Calendar, User } from "lucide-react";
import { Course, formatPrice, formatStudents, courseTypeLabel } from "@/lib/mock-data";
import { useLang } from "@/components/Providers";

/** برچسب‌های خود کارت. دادهٔ دوره جداگانه از i18n/content/courses ترجمه می‌شه. */
const CARD = {
  fa: {
    students: "دانشجو",
    closed: "ثبت‌نام باز نیست",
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

const imageMap: Record<string, string> = {
  "ui-infinity": "/images/courses/ui.webp",
  "ux-infinity": "/images/courses/ux.webp",
  "ui-offline":  "/images/courses/ui.webp",
  "ux-offline":  "/images/courses/ux.webp",
  "portfolio":   "/images/courses/portfolio.webp",
  "prototype":   "/images/courses/prototype.webp",
};

// رنگ پس‌زمینه‌ی کارت از تُن تصویر هر دوره می‌آد (بنفش UI، هلویی UX، زرد پرتفولیو)
const colorMap: Record<string, { bg: string; badge: string; tag: string; accent: string }> = {
  "ui-infinity": { bg: "#F3F0FF", badge: "#DDD5FF",  tag: "#DDD5FF99",  accent: "#5B3FD9" },
  "ux-infinity": { bg: "#FFF3EA", badge: "#FFD9BE",  tag: "#FFD9BE99",  accent: "#C2571A" },
  "ui-offline":  { bg: "#F3F0FF", badge: "#DDD5FF",  tag: "#DDD5FF99",  accent: "#5B3FD9" },
  "ux-offline":  { bg: "#FFF3EA", badge: "#FFD9BE",  tag: "#FFD9BE99",  accent: "#C2571A" },
  "portfolio":   { bg: "#FFF8DD", badge: "#FBE59A",  tag: "#FBE59A99",  accent: "#A06A00" },
  "prototype":   { bg: "#F1EEF6", badge: "#D9D2E6",  tag: "#D9D2E699",  accent: "#5B3FD9" },
  "prompt-to-product": { bg: "#FBF0EA", badge: "#F3D9C7", tag: "#F3D9C799", accent: "#C2410C" },
};

export default function CourseCard({ course }: { course: Course }) {
  const lang = useLang();
  const tc = CARD[lang];
  const Forward = lang === "fa" ? ArrowLeft : ArrowRight;
  const c   = colorMap[course.slug] ?? colorMap["ui-infinity"];
  const img = imageMap[course.slug];

  // کارت همیشه به صفحه‌ی خود دوره می‌ره، حتی وقتی دوره لینک خرید بیرونی داره.
  // قبلاً externalUrl کاربر رو مستقیم می‌برد اسپات‌پلیر و صفحه‌ی دوره با
  // سرفصل و توضیحاتش اصلاً دیده نمی‌شد. لینک بیرونی جای خودش، روی دکمه‌ی
  // خرید داخل همون صفحه‌ست.
  return (
    <Link href={`/courses/${course.slug}`} className="block group">
      <motion.div
        whileHover={{ y: -4, scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        style={{ backgroundColor: c.bg }}
        className="rounded-3xl p-7 cursor-pointer"
      >
        {/* ── تگ دانشجو، بالای عکس در گوشه‌ی چپ ──
            justify-end در RTL یعنی لبه‌ی چپ. دوره‌ی بدون دانشجو تگ نمی‌گیره. */}
        {course.students > 0 && (
          <div className="flex justify-end -mt-2 mb-2">
            <span
              className="inline-flex items-center gap-1.5 text-[11px] font-body font-bold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: c.badge, color: c.accent }}
            >
              <User size={11} />
              {formatStudents(course.students, lang)} {tc.students}
            </span>
          </div>
        )}

        {/* ── Header: subtitle+title (right) | image (left) ── */}
        <div className="flex items-start justify-between gap-5 mb-5">

          {/* Text — right side in RTL */}
          <div className="flex-1 min-w-0 pt-1">
            <div
              className="font-display text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
              style={{ color: c.accent }}
            >
              {course.subtitle}
            </div>
            <h3 className="font-body font-bold text-[#1a1714] text-2xl leading-tight">
              {course.title}
            </h3>
          </div>

          {/* Image — left side in RTL, large, no bg */}
          {img && (
            <motion.div
              className="flex-shrink-0"
              whileHover={{ rotate: 8, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 350, damping: 18 }}
            >
              <Image
                src={img}
                alt={course.title}
                width={144}
                height={144}
                sizes="144px"
                className="rounded-2xl object-cover shadow-md"
              />
            </motion.div>
          )}
        </div>

        {/* ── Badges ── */}
        <div className="flex flex-wrap gap-2 mb-4">
          {course.comingSoon && (
            <span className="text-[11px] font-body font-semibold px-3 py-1 rounded-full bg-[#1a1714] text-white">
              {tc.closed}
            </span>
          )}
          {course.isBestseller && (
            <span className="text-[11px] font-body font-semibold px-3 py-1 rounded-full"
              style={{ backgroundColor: c.badge, color: c.accent }}>
              {tc.bestseller}
            </span>
          )}
          {course.isNew && (
            <span className="text-[11px] font-body font-semibold px-3 py-1 rounded-full"
              style={{ backgroundColor: c.badge, color: c.accent }}>
              {tc.isNew}
            </span>
          )}
          <span className="text-[11px] font-body font-semibold px-3 py-1 rounded-full"
            style={{ backgroundColor: c.badge, color: c.accent }}>
            {courseTypeLabel(course, lang)}
          </span>
        </div>

        {/* ── Price ── */}
        <div className="flex items-baseline gap-3 mb-4">
          <span className="font-body font-bold text-xl text-[#1a1714]">
            {formatPrice(course.price, lang)}
          </span>
          {course.originalPrice && (
            <span className="font-body text-sm text-[#a09990] line-through">
              {formatPrice(course.originalPrice, lang)}
            </span>
          )}
        </div>

        {/* ── Description ── */}
        <p className="text-[#6b6560] text-sm font-body leading-relaxed line-clamp-2 mb-5">
          {course.description}
        </p>

        {/* ── Stats ── */}
        <div className="flex items-center flex-wrap gap-4 text-[#6b6560] text-xs font-body mb-5">
          {course.type === "workshop" ? (
            <>
              <span className="flex items-center gap-1.5">
                <Clock size={12} /> {tc.hours(course.durationHours)}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar size={12} /> {course.sessionDate}
              </span>
            </>
          ) : (
            <>
              <span className="flex items-center gap-1.5">
                <Clock size={12} /> {tc.videoHours(course.videoHours)}
              </span>
              {course.type === "infinity" ? (
                <span className="flex items-center gap-1.5">
                  <Users size={12} /> {tc.mentoringHours(course.mentoringHours)}
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <Calendar size={12} /> {tc.support(course.supportMonths)}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Layers size={12} /> {tc.projects(course.projects)}
              </span>
            </>
          )}
        </div>

        {/* ── Tags ── */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {course.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="text-[10px] font-body px-2.5 py-1 rounded-full"
              style={{ backgroundColor: c.tag, color: c.accent }}>
              {tag}
            </span>
          ))}
        </div>

        {/* ── CTA ── */}
        <motion.div
          className="inline-flex items-center gap-2 bg-[#1a1714] text-white font-body font-semibold text-sm px-5 py-2.5 rounded-xl"
          whileHover={{ gap: "10px" }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          {tc.cta}
          <Forward size={14} />
        </motion.div>

      </motion.div>
    </Link>
  );
}
