import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { type Course, courseTypeLabel, formatPrice } from "@/lib/mock-data";
import ComicArt from "./art/ComicArt";
import ChromeArt from "./art/ChromeArt";
import PosterArt from "./art/PosterArt";
import RisoArt, { RISO_INKS } from "./art/RisoArt";
import { PALETTE, artKind, isInfinity } from "./art/shared";

/*
 * چهار حالتِ آزمایشیِ کارت افقیِ دوره برای /card-lab، هر کدام با سبکِ
 * تصویرِ خودش. همه کامپوننتِ سروری‌ان: هاور فقط با CSS و بدون جاوااسکریپت.
 * تصویر تزئینیه (aria-hidden) و همهٔ اطلاعات در متنِ کارت هست.
 * تصویر روی موبایل بالای کارت و از sm به بعد سمتِ راست (شروعِ RTL) می‌شینه.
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
const panel = "relative aspect-[16/10] shrink-0 overflow-hidden sm:aspect-auto sm:min-h-[272px] sm:w-[42%]";
const art =
  "absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100";

/* ── ۱. کمیک: کارت مثل صفحهٔ کمیک با دو پنل، قابِ مرکبی و سایهٔ تخت ── */
export function CardComic({ course }: { course: Course }) {
  const f = facts(course);
  const p = PALETTE[artKind(course.slug)];
  return (
    <Link
      href={href(course)}
      className={`group flex h-full flex-col overflow-hidden rounded-[22px] border-[3px] border-[#1a1714] bg-[#fffaf0] shadow-[6px_6px_0_#1a1714] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[8px_10px_0_#1a1714] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:flex-row ${focus}`}
    >
      <div className={`${panel} border-b-[3px] border-[#1a1714] sm:border-b-0 sm:border-e-[3px]`}>
        <ComicArt slug={course.slug} id={`comic-${course.slug}`} className={art} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-[#1a1714] px-2.5 py-1 font-body text-[11px] font-black text-white" style={{ boxShadow: `3px 3px 0 ${p.acc}` }}>
            {courseTypeLabel(course)}
          </span>
          {f.flag && (
            <span className="-rotate-3 border-2 border-[#1a1714] px-2 py-px font-body text-[11px] font-black text-[#1a1714]" style={{ background: p.pop }}>
              {f.flag}!
            </span>
          )}
          {f.students && <span className="font-body text-[12px] font-bold text-[#4a4540]">{f.students}</span>}
        </div>
        <h3 className="mt-3 font-body text-[21px] font-black leading-[1.45] text-[#1a1714]">{course.title}</h3>
        <p className="mt-1.5 line-clamp-2 font-body text-[13px] leading-7 text-[#4a4540]">{course.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5 font-body text-[11.5px] font-bold text-[#1a1714]">
          {[f.hours, f.projects, course.level].filter(Boolean).map((t) => (
            <span key={t} className="rounded-full border-2 border-[#1a1714] px-2.5 py-0.5">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="-rotate-2 border-[2.5px] border-[#1a1714] px-3 py-1 font-body text-[16px] font-black text-[#1a1714]" style={{ background: p.pop }}>
            {formatPrice(course.price)}
          </div>
          <span className="inline-flex items-center gap-1.5 font-body text-[13px] font-black text-[#1a1714] transition-transform duration-200 group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
            مشاهده دوره
            <ArrowLeft size={16} strokeWidth={2.8} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ── ۲. کروم: کارتِ تیرهٔ سینمایی، هم‌خانوادهٔ ROBOTYPE ── */
export function CardChrome({ course }: { course: Course }) {
  const f = facts(course);
  const live = isInfinity(course.slug);
  const metal = live ? "#f1bd62" : "#d4d9df";
  return (
    <Link
      href={href(course)}
      className={`group flex h-full flex-col overflow-hidden rounded-[26px] bg-[#0d0c0b] shadow-[0_0_0_1px_rgba(255,255,255,0.08)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.18),0_30px_60px_-30px_rgba(0,0,0,0.9)] sm:flex-row ${focus}`}
    >
      <div className={`${panel} border-b border-white/[0.07] sm:border-b-0 sm:border-e`}>
        <ChromeArt slug={course.slug} id={`chrome-${course.slug}`} className={art} />
        {f.flag && (
          <span className="absolute end-3 top-3 rounded-full border border-white/20 bg-black/40 px-3 py-1 font-body text-[11.5px] font-bold text-white backdrop-blur-sm">
            {f.flag}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span dir="ltr" className="font-display text-[10px] font-bold uppercase tracking-[0.24em]" style={{ color: metal }}>
            {course.subtitle}
          </span>
          <span className="rounded-full border px-2.5 py-0.5 font-body text-[11px] font-semibold" style={{ borderColor: `${metal}55`, color: metal }}>
            {courseTypeLabel(course)}
          </span>
        </div>
        <h3 className="mt-3 font-body text-[20px] font-black leading-[1.5] text-[#f5f2ee]">{course.title}</h3>
        <p className="mt-1.5 line-clamp-2 font-body text-[13px] leading-7 text-[#b5aea5]">{course.description}</p>
        <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/[0.08] font-body">
          {[
            ["محتوا", f.hours ?? "به‌زودی"],
            ["پروژه", f.projects ?? course.level],
          ].map(([k, v]) => (
            <div key={k} className="bg-[#141210] px-3.5 py-2.5">
              <dt className="text-[10.5px] text-[#a0988e]">{k}</dt>
              <dd className="mt-0.5 text-[12.5px] font-bold text-[#f5f2ee]">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div>
            <div className="font-body text-[11px] text-[#a0988e]">{f.students ?? "هزینهٔ ثبت‌نام"}</div>
            <div className="mt-0.5 font-body text-[17px] font-black text-[#f5f2ee]">{formatPrice(course.price)}</div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5f2ee] px-4 py-2.5 font-body text-[12.5px] font-bold text-[#0d0c0b] transition-colors group-hover:bg-white">
            مشاهده دوره
            <ArrowLeft size={14} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ── ۳. پوستر: کارتِ سفیدِ مجله‌ای، تصویر مثل چاپِ قاب‌شده با حاشیه ── */
export function CardEditorial({ course }: { course: Course }) {
  const f = facts(course);
  const p = PALETTE[artKind(course.slug)];
  return (
    <Link
      href={href(course)}
      className={`group flex h-full flex-col gap-1 rounded-[26px] bg-white p-3 shadow-[0_0_0_1px_rgba(26,23,20,0.08)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(26,23,20,0.12),0_28px_50px_-30px_rgba(26,23,20,0.45)] sm:flex-row ${focus}`}
    >
      <div className={`${panel} rounded-[18px] sm:min-h-[256px]`}>
        <PosterArt slug={course.slug} id={`poster-${course.slug}`} className={art} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-3 pb-2 pt-4 sm:px-5 sm:py-3">
        <div className="flex items-center justify-between gap-3 border-b border-[#1a1714]/10 pb-2.5">
          <span className="flex items-center gap-2 font-body text-[12px] font-bold" style={{ color: p.acc }}>
            {courseTypeLabel(course)}
            {f.flag && (
              <span className="rounded-full px-2 py-0.5 text-[10.5px] text-white" style={{ background: p.acc }}>
                {f.flag}
              </span>
            )}
          </span>
          {f.students && <span className="font-body text-[11.5px] text-[#8a837a]">{f.students}</span>}
        </div>
        <h3 className="mt-3 font-body text-[20px] font-black leading-[1.5] text-[#1a1714]">{course.title}</h3>
        <ul className="mt-2 divide-y divide-[#1a1714]/[0.07] font-body text-[13px] text-[#4a4540]">
          {[f.hours && f.projects ? `${f.hours} · ${f.projects}` : (f.hours ?? f.projects), f.mentor].filter(Boolean).map((t) => (
            <li key={t} className="flex items-center gap-2.5 py-2">
              <span className="size-1.5 shrink-0 rounded-full" style={{ background: p.acc }} aria-hidden />
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="font-body text-[18px] font-black text-[#1a1714]">{formatPrice(course.price)}</div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1a1714] px-4 py-2.5 font-body text-[12.5px] font-bold text-white transition-colors group-hover:bg-[#2d2926]">
            مشاهده دوره
            <ArrowLeft size={14} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* ── ۴. ریسو: کاغذِ کرم و دو مرکبِ چاپی ── */
export function CardRiso({ course }: { course: Course }) {
  const f = facts(course);
  const [ink, ink2] = RISO_INKS[artKind(course.slug)];
  return (
    <Link
      href={href(course)}
      className={`group flex h-full flex-col overflow-hidden rounded-[24px] bg-[#fbf7f0] shadow-[0_0_0_1px_rgba(26,23,20,0.09)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_rgba(26,23,20,0.12),0_28px_50px_-30px_rgba(26,23,20,0.45)] sm:flex-row ${focus}`}
    >
      <div className={`${panel} border-b border-dashed border-[#1a1714]/15 sm:border-b-0 sm:border-e`}>
        <RisoArt slug={course.slug} id={`riso-${course.slug}`} className={art} />
        {f.flag && (
          <span className="absolute end-3 top-3 rounded-full px-3 py-1 font-body text-[11.5px] font-bold text-white" style={{ background: ink }}>
            {f.flag}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full px-2.5 py-1 font-body text-[11px] font-bold text-white" style={{ background: ink }}>
            {courseTypeLabel(course)}
          </span>
          {f.students && <span className="font-body text-[11.5px] text-[#8a837a]">{f.students}</span>}
        </div>
        <h3 className="mt-3 font-body text-[20px] font-black leading-[1.5] text-[#1a1714]">{course.title}</h3>
        <p className="mt-1.5 line-clamp-2 font-body text-[13px] leading-7 text-[#6b6560]">{course.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5 font-body text-[11.5px] font-semibold text-[#4a4540]">
          {[f.hours, f.projects, course.level].filter(Boolean).map((t) => (
            <span key={t} className="rounded-full border border-dashed border-[#1a1714]/25 px-2.5 py-0.5">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="font-body text-[17px] font-black text-[#1a1714]">{formatPrice(course.price)}</div>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-body text-[12.5px] font-bold text-white transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            style={{ background: ink, boxShadow: `2px -2px 0 ${ink2}` }}
          >
            مشاهده دوره
            <ArrowLeft size={14} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
