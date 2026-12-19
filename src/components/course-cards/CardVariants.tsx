import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { type Course, courseTypeLabel, formatPrice } from "@/lib/mock-data";
import CourseArt, { ART_PALETTE, artKind } from "./CourseArt";

/*
 * سه حالتِ آزمایشیِ کارت افقیِ دوره برای /card-lab. همه کامپوننتِ سروری‌ان:
 * هاور با CSS کار می‌کنه و جاوااسکریپتی به مرورگر نمی‌ره.
 * تصویرِ هر کارت مربعه و با هر ارتفاعی کامل دیده می‌شه (برش نمی‌خوره).
 */

const fa = (n: number) => n.toLocaleString("fa-IR");

function facts(c: Course) {
  const hours = c.videoHours || c.durationHours || 0;
  const mentor =
    c.type === "infinity"
      ? `${fa(c.mentoringHours)} ساعت منتورینگ گروهی زنده`
      : c.slug.endsWith("-offline")
        ? "منتور هر هفته تسکت رو چک می‌کنه"
        : c.comingSoon
          ? "ثبت‌نام به‌زودی باز می‌شه"
          : `پشتیبانی ${fa(c.supportMonths)} ماهه در تلگرام`;
  return {
    hours: hours ? `${fa(hours)} ساعت ویدیو` : null,
    projects: c.projects ? `${fa(c.projects)} پروژهٔ واقعی` : null,
    students: c.students ? `${fa(c.students)} دانشجو` : null,
    mentor,
    flag: c.comingSoon ? "به‌زودی" : c.isBestseller ? "پرفروش" : c.isNew ? "جدید" : null,
  };
}

const href = (c: Course) => `/courses/${c.slug}`;
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c5cfc]";
const art = "absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]";

/* ── A: پوستری. تصویرِ هندسیِ تخت، چسبیده به لبهٔ کارت ── */
export function CardPoster({ course }: { course: Course }) {
  const f = facts(course);
  const p = ART_PALETTE[artKind(course.slug)];
  return (
    <Link
      href={href(course)}
      className={`group flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_0_0_1px_rgba(26,23,20,0.07)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(26,23,20,0.1),0_28px_50px_-30px_rgba(26,23,20,0.45)] sm:flex-row ${focus}`}
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden sm:aspect-auto sm:min-h-[264px] sm:w-[40%]">
        <CourseArt slug={course.slug} style="shapes" className={art} />
        {f.flag && (
          <span className="absolute start-3 top-3 rounded-full bg-[#1a1714] px-3 py-1 font-body text-[11.5px] font-bold text-white">
            {f.flag}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full px-2.5 py-1 font-body text-[11px] font-bold" style={{ background: p.wash, color: p.acc }}>
            {courseTypeLabel(course)}
          </span>
          {f.students && <span className="font-body text-[11.5px] text-[#8a837a]">{f.students}</span>}
        </div>
        <h3 className="mt-3 font-body text-[20px] font-black leading-[1.5] text-[#1a1714]">{course.title}</h3>
        <p className="mt-1.5 line-clamp-2 font-body text-[13px] leading-7 text-[#6b6560]">{course.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5 font-body text-[11.5px] font-semibold text-[#4a4540]">
          {[f.hours, f.projects, course.level].filter(Boolean).map((t) => (
            <span key={t} className="rounded-full bg-[#f4f0ea] px-2.5 py-1">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="font-body text-[17px] font-black text-[#1a1714]">{formatPrice(course.price)}</div>
          <span className="inline-flex items-center gap-1.5 font-body text-[13px] font-bold transition-transform duration-300 group-hover:-translate-x-1" style={{ color: p.acc }}>
            مشاهده دوره
            <ArrowLeft size={15} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ── B: بلوپرینت. طرحِ خطی روی کاغذ شطرنجی، قابِ توکار ── */
export function CardBlueprint({ course }: { course: Course }) {
  const f = facts(course);
  const p = ART_PALETTE[artKind(course.slug)];
  return (
    <Link
      href={href(course)}
      className={`group flex h-full flex-col rounded-[28px] bg-white p-3 shadow-[0_0_0_1px_rgba(26,23,20,0.07)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(26,23,20,0.1),0_28px_50px_-30px_rgba(26,23,20,0.45)] sm:flex-row ${focus}`}
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden rounded-[20px] shadow-[inset_0_0_0_1px_rgba(26,23,20,0.08)] sm:aspect-auto sm:min-h-[248px] sm:w-[40%]">
        <CourseArt slug={course.slug} style="blueprint" className={art} />
        {f.flag && (
          <span className="absolute start-3 top-3 rounded-full px-3 py-1 font-body text-[11.5px] font-bold text-white" style={{ background: p.acc }}>
            {f.flag}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-3 pb-2 pt-4 sm:px-5 sm:py-3">
        <div className="flex items-center justify-between gap-3">
          <span dir="ltr" className="font-display text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: p.acc }}>
            {course.subtitle}
          </span>
          <span className="rounded-full border border-[#1a1714]/12 px-2.5 py-0.5 font-body text-[11px] font-semibold text-[#4a4540]">
            {courseTypeLabel(course)}
          </span>
        </div>
        <h3 className="mt-2.5 font-body text-[20px] font-black leading-[1.5] text-[#1a1714]">{course.title}</h3>
        <ul className="mt-2.5 space-y-1.5 font-body text-[13px] text-[#4a4540]">
          {[f.hours && f.projects ? `${f.hours} · ${f.projects}` : (f.hours ?? f.projects), f.mentor].filter(Boolean).map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Check size={14} strokeWidth={2.8} style={{ color: p.acc }} aria-hidden />
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <div className="font-body text-[11px] text-[#8a837a]">{f.students ?? "هزینهٔ ثبت‌نام"}</div>
            <div className="mt-0.5 font-body text-[17px] font-black text-[#1a1714]">{formatPrice(course.price)}</div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1714] px-4 py-2.5 font-body text-[12.5px] font-bold text-white transition-colors group-hover:bg-[#2d2926]">
            مشاهده دوره
            <ArrowLeft size={14} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ── C: مدار. کارت تیره با حلقه‌های هیروی سایت ── */
export function CardOrbit({ course }: { course: Course }) {
  const f = facts(course);
  const p = ART_PALETTE[artKind(course.slug)];
  return (
    <Link
      href={href(course)}
      className={`group flex h-full flex-col overflow-hidden rounded-[28px] bg-[#15120f] shadow-[0_0_0_1px_rgba(255,255,255,0.08)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_30px_60px_-30px_rgba(0,0,0,0.8)] sm:flex-row ${focus}`}
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden sm:aspect-auto sm:min-h-[264px] sm:w-[40%]">
        <CourseArt slug={course.slug} style="orbit" className={art} />
        {f.flag && (
          <span className="absolute start-3 top-3 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-body text-[11.5px] font-bold text-white">
            {f.flag}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full px-2.5 py-1 font-body text-[11px] font-bold text-[#15120f]" style={{ background: p.light }}>
            {courseTypeLabel(course)}
          </span>
          {f.students && <span className="font-body text-[11.5px] text-white/50">{f.students}</span>}
        </div>
        <h3 className="mt-3 font-body text-[20px] font-black leading-[1.5] text-white">{course.title}</h3>
        <p className="mt-1.5 line-clamp-2 font-body text-[13px] leading-7 text-white/60">{course.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5 font-body text-[11.5px] font-semibold text-white/80">
          {[f.hours, f.projects, course.level].filter(Boolean).map((t) => (
            <span key={t} className="rounded-full bg-white/8 px-2.5 py-1">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="font-body text-[17px] font-black text-white">{formatPrice(course.price)}</div>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-body text-[12.5px] font-bold text-[#15120f] transition-transform duration-300 group-hover:-translate-x-1"
            style={{ background: p.light }}
          >
            مشاهده دوره
            <ArrowLeft size={14} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
