import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { COURSE } from "@/lib/i18n/dict/course";
import { journeyFor, type Format } from "@/lib/course-detail";

export type Palette = { bg: string; badge: string; accent: string };

interface Props {
  format: Format;
  lang: Lang;
  color: Palette;
  /** لینکِ نسخه‌ی بی‌نهایتِ همین رشته، برای یادداشتِ پایینِ نسخه‌ی منتور */
  infinityHref?: string;
}

/**
 * «این دوره چطوری جلو می‌ره»: پنج قدم از ثبت‌نام تا آخر (از howItWorks صفحه‌ی
 * خانه) و ریتمِ یک هفته‌ی معمولی برای همین قالب. بدون انیمیشن ورود، تا با
 * Reduce Motion هم همه‌چیز از اول دیده بشه.
 */
export default function HowItRuns({ format, lang, color, infinityHref }: Props) {
  const t = COURSE[lang].detail.runs;
  const journey = journeyFor(format, lang);
  const rhythm = t.rhythm[format];
  const note = t.note[format];
  const num = (i: number) => (lang === "fa" ? "۰۱۲۳۴۵۶۷۸۹"[i] : String(i));

  return (
    <section id="how-it-runs" className="py-20 bg-white border-t border-[#e8e2d9] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10">
          <div
            className="font-display text-[10px] font-bold tracking-[0.22em] uppercase mb-3"
            style={{ color: color.accent }}
          >
            {t.kicker}
          </div>
          <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] leading-[1.4]">
            {t.title[format]}
          </h2>
        </div>

        <div className={journey ? "grid lg:grid-cols-5 gap-8 lg:gap-10" : ""}>
          {/* از ثبت‌نام تا آخر دوره */}
          {journey && (
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-5 flex-wrap">
                <h3 className="font-body font-bold text-[#1a1714]">{t.journey}</h3>
                <span
                  className="text-[11px] font-body font-semibold px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: color.badge, color: color.accent }}
                >
                  {journey.tag}
                </span>
              </div>
              <ol className="relative space-y-4">
                <span aria-hidden className="absolute top-3 bottom-3 start-[15px] w-px bg-[#e8e2d9]" />
                {journey.steps.map((step, i) => (
                  <li key={i} className="relative flex items-start gap-4">
                    <span
                      className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-display font-black text-xs border-4 border-white"
                      style={{ backgroundColor: color.badge, color: color.accent }}
                    >
                      {journey.digits[i] ?? num(i + 1)}
                    </span>
                    <p className="pt-1 font-body text-sm text-[#6b6560] leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* یه هفته‌ی معمولی */}
          <div className={journey ? "lg:col-span-3" : ""}>
            <h3 className="font-body font-bold text-[#1a1714] mb-5">{t.week}</h3>
            <div className={`grid sm:grid-cols-2 ${journey ? "" : "lg:grid-cols-3"} gap-3`}>
              {rhythm.map((r, i) => (
                <div key={r.title} className="rounded-3xl bg-[#f7f4ef] border border-[#e8e2d9] p-5">
                  <div
                    className="font-display font-black text-2xl leading-none mb-3"
                    style={{ color: color.accent, opacity: 0.5 }}
                  >
                    {lang === "fa" ? `۰${num(i + 1)}` : `0${i + 1}`}
                  </div>
                  <div className="font-body font-bold text-sm text-[#1a1714] mb-1.5">{r.title}</div>
                  <p className="font-body text-sm text-[#6b6560] leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>

            {note && (
              <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-body text-sm text-[#6b6560] bg-white border border-dashed border-[#d9d1c5] rounded-2xl px-4 py-3">
                <span>{note}</span>
                {format === "mentor" && infinityHref && (
                  <Link
                    href={infinityHref}
                    className="inline-flex items-center gap-1 font-bold text-[#1a1714] underline underline-offset-4"
                  >
                    {t.noteLink}
                    <ChevronLeft size={13} className="ltr:rotate-180" />
                  </Link>
                )}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
