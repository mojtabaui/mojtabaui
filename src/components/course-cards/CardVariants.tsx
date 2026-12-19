import Link from "next/link";
import { ArrowLeft, Check, Clock, Layers, Users } from "lucide-react";
import { type Course, formatPrice, typeLabel } from "@/lib/mock-data";
import CourseBanner, { BANNER_PALETTE, bannerKind } from "./CourseBanner";

/*
 * چهار حالتِ آزمایشیِ کارت دوره برای /card-lab. همه کامپوننتِ سروری‌ان:
 * هاور با CSS کار می‌کنه و جاوااسکریپتی به مرورگر نمی‌ره.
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

/* ── A: بنر رنگی بالا، بدنهٔ سفید ── */
export function CardBanner({ course }: { course: Course }) {
  const f = facts(course);
  const p = BANNER_PALETTE[bannerKind(course.slug)];
  return (
    <Link
      href={href(course)}
      className={`group flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_0_0_1px_rgba(26,23,20,0.07)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(26,23,20,0.1),0_28px_50px_-30px_rgba(26,23,20,0.45)] ${focus}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <CourseBanner
          slug={course.slug}
          className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute start-3 top-3 rounded-full bg-white px-3 py-1 font-body text-[11.5px] font-bold text-[#1a1714]">
          {typeLabel(course.type)}
        </span>
        {f.flag && (
          <span className="absolute end-3 top-3 rounded-full bg-[#1a1714] px-3 py-1 font-body text-[11.5px] font-bold text-white">
            {f.flag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <span dir="ltr" className="font-display text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: p.acc }}>
            {course.subtitle}
          </span>
          {f.students && <span className="font-body text-[11.5px] text-[#8a837a]">{f.students}</span>}
        </div>
        <h3 className="mt-2 font-body text-[19px] font-black leading-[1.5] text-[#1a1714]">{course.title}</h3>
        <ul className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-body text-[12.5px] text-[#6b6560]">
          {[course.level, f.hours, f.projects].filter(Boolean).map((t, i) => (
            <li key={t} className="flex items-center gap-2.5">
              {i > 0 && <span className="h-3 w-px bg-[#1a1714]/15" aria-hidden />}
              {t}
            </li>
          ))}
        </ul>
        <p className="mb-4 mt-3 flex items-center gap-1.5 font-body text-[12.5px] font-semibold" style={{ color: p.acc }}>
          <Check size={14} strokeWidth={2.6} aria-hidden />
          {f.mentor}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-[#1a1714]/8 pt-4">
          <div>
            <div className="font-body text-[11px] text-[#8a837a]">هزینهٔ ثبت‌نام</div>
            <div className="mt-0.5 font-body text-[17px] font-black text-[#1a1714]">{formatPrice(course.price)}</div>
          </div>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#1a1714] text-white transition-transform duration-300 group-hover:-translate-x-1">
            <ArrowLeft size={17} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ── B: تیره، با نورِ رنگِ دوره ── */
export function CardInk({ course }: { course: Course }) {
  const f = facts(course);
  const p = BANNER_PALETTE[bannerKind(course.slug)];
  return (
    <Link
      href={href(course)}
      className={`group flex h-full flex-col overflow-hidden rounded-[28px] bg-[#15120f] shadow-[0_0_0_1px_rgba(255,255,255,0.08)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_30px_60px_-30px_rgba(0,0,0,0.8)] ${focus}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <CourseBanner
          slug={course.slug}
          tone="ink"
          className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <span
          className="absolute start-3 top-3 rounded-full px-3 py-1 font-body text-[11.5px] font-bold text-[#15120f]"
          style={{ background: p.light }}
        >
          {typeLabel(course.type)}
        </span>
        {f.flag && (
          <span className="absolute end-3 top-3 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-body text-[11.5px] font-bold text-white backdrop-blur-sm">
            {f.flag}
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#15120f] to-transparent" aria-hidden />
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5">
        <span dir="ltr" className="self-end font-display text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: p.light }}>
          {course.subtitle}
        </span>
        <h3 className="mt-2 font-body text-[19px] font-black leading-[1.5] text-white">{course.title}</h3>
        <ul className="mt-3 space-y-2 font-body text-[12.5px] text-white/65">
          {[
            [Clock, f.hours],
            [Layers, f.projects],
            [Users, f.mentor],
          ]
            .filter(([, t]) => t)
            .map(([Icon, t]) => {
              const I = Icon as typeof Clock;
              return (
                <li key={t as string} className="flex items-center gap-2">
                  <I size={13} style={{ color: p.light }} aria-hidden />
                  {t as string}
                </li>
              );
            })}
        </ul>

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

/* ── C: پاستلی، بنرِ توکار و چک‌لیست ── */
export function CardPastel({ course }: { course: Course }) {
  const f = facts(course);
  const p = BANNER_PALETTE[bannerKind(course.slug)];
  return (
    <Link
      href={href(course)}
      className={`group flex h-full flex-col rounded-[30px] p-3 transition-transform duration-300 hover:-translate-y-1 ${focus}`}
      style={{ background: p.p1 }}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-white">
        <CourseBanner slug={course.slug} tone="pastel" className="absolute inset-0 h-full w-full" />
        {f.flag && (
          <span className="absolute end-3 top-3 rounded-full bg-[#1a1714] px-3 py-1 font-body text-[11.5px] font-bold text-white">
            {f.flag}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-3 pb-2 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white px-2.5 py-1 font-body text-[11px] font-bold" style={{ color: p.acc }}>
            {typeLabel(course.type)}
          </span>
          <span className="rounded-full bg-white/60 px-2.5 py-1 font-body text-[11px] font-semibold text-[#4a4540]">{course.level}</span>
        </div>
        <h3 className="mt-3 font-body text-[21px] font-black leading-[1.45] text-[#1a1714]">{course.title}</h3>
        <ul className="mt-3 space-y-1.5 font-body text-[13px] text-[#4a4540]">
          {[f.hours, f.projects, f.mentor].filter(Boolean).map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full text-white" style={{ background: p.acc }}>
                <Check size={11} strokeWidth={3.2} aria-hidden />
              </span>
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="font-body text-[18px] font-black text-[#1a1714]">{formatPrice(course.price)}</div>
          {f.students && <div className="font-body text-[11.5px] text-[#6b6560]">{f.students}</div>}
        </div>
        <span className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-[#1a1714] py-3 font-body text-[13.5px] font-bold text-white transition-colors group-hover:bg-[#2d2926]">
          مشاهده دوره
          <ArrowLeft size={15} aria-hidden />
        </span>
      </div>
    </Link>
  );
}

/* ── D: افقی، بنر کنار متن (دو تا در هر ردیف) ── */
export function CardWide({ course }: { course: Course }) {
  const f = facts(course);
  const p = BANNER_PALETTE[bannerKind(course.slug)];
  return (
    <Link
      href={href(course)}
      className={`group flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_0_0_1px_rgba(26,23,20,0.07)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(26,23,20,0.1),0_28px_50px_-30px_rgba(26,23,20,0.45)] sm:flex-row ${focus}`}
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden sm:aspect-auto sm:w-[44%]">
        <CourseBanner
          slug={course.slug}
          className="absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {f.flag && (
          <span className="absolute start-3 top-3 rounded-full bg-[#1a1714] px-3 py-1 font-body text-[11.5px] font-bold text-white">
            {f.flag}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full px-2.5 py-1 font-body text-[11px] font-bold" style={{ background: p.p1, color: p.acc }}>
            {typeLabel(course.type)}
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
