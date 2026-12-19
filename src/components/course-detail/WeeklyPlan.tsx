import { CheckCircle2, PlayCircle } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import type { PlannerWeek } from "@/lib/planner";
import { COURSE } from "@/lib/i18n/dict/course";
import type { Palette } from "./HowItRuns";

interface Props {
  weeks: PlannerWeek[];
  lang: Lang;
  color: Palette;
}

const faDigits = (v: string | number) => String(v).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

/** «تسک یک: ساخت حساب در فیگما» → برچسب و عنوان جدا؛ بدون دونقطه کل متن عنوانه */
function splitTask(title: string): { label?: string; text: string } {
  const i = title.indexOf(":");
  if (i === -1) return { text: title };
  return { label: title.slice(0, i).trim(), text: title.slice(i + 1).trim() };
}

/**
 * برنامه‌ی هفته‌به‌هفته‌ی دوره‌های ویدیویی + منتور، مستقیم از planner.ts.
 *
 * <details> بومیه: بسته شروع می‌شه ولی متنش توی HTML هست (برای گوگل)، بدون
 * جاوااسکریپت باز و بسته می‌شه و با Reduce Motion هم چیزی پنهان نمی‌مونه.
 * لینک‌های پلنر (کانال خصوصی، صفحه‌ی ثبت موضوع با رمز) عمداً نمیان؛ مال بعد از خریدن.
 * متن تسک‌ها فقط فارسی داره، پس توی نسخه‌ی انگلیسی با dir درست نمایش داده می‌شه.
 */
export default function WeeklyPlan({ weeks, lang, color }: Props) {
  const t = COURSE[lang].detail.plan;
  const n = (v: number) => (lang === "fa" ? faDigits(v) : String(v));

  return (
    <section id="weekly-plan" className="py-20 bg-[#f7f4ef] border-t border-[#e8e2d9] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10">
          <div
            className="font-display text-[10px] font-bold tracking-[0.22em] uppercase mb-3"
            style={{ color: color.accent }}
          >
            {t.kicker}
          </div>
          <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] leading-[1.4] mb-3">
            {t.title}
          </h2>
          <p className="font-body text-[#6b6560] leading-relaxed">{t.body}</p>
          {t.tasksInFarsi && (
            <p className="font-body text-xs text-[#a09990] mt-2">{t.tasksInFarsi}</p>
          )}
        </div>

        <div className="max-w-3xl space-y-2.5">
          {weeks.map((w, i) => {
            const taskCount = w.either ? 1 : w.tasks.length;
            return (
              <details
                key={i}
                className="group bg-white border border-[#e8e2d9] rounded-3xl overflow-hidden open:shadow-[0_18px_40px_-28px_rgba(26,23,20,0.35)]"
              >
                <summary className="flex items-center gap-4 px-5 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span
                    className="w-11 h-11 rounded-2xl flex flex-col items-center justify-center flex-shrink-0 font-display font-black leading-none"
                    style={{ backgroundColor: color.badge, color: color.accent }}
                  >
                    <span className="text-base">{n(i + 1)}</span>
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-body font-bold text-sm text-[#1a1714]">
                      {t.week(n(i + 1))}
                    </span>
                    <span className="block font-body text-xs text-[#a09990] mt-0.5 truncate">
                      {t.summary(n(w.chapters.length), n(taskCount))}
                      {" · "}
                      <span dir="ltr">{w.chapters.map((c) => c.title).join(" / ")}</span>
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold group-open:rotate-45"
                    style={{ backgroundColor: color.badge, color: color.accent }}
                  >
                    +
                  </span>
                </summary>

                <div className="px-5 pb-6 pt-4 border-t border-[#f0ebe4] grid sm:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-body font-bold text-xs text-[#a09990] mb-3">{t.chapters}</h3>
                    <ul className="space-y-2">
                      {w.chapters.map((c) => (
                        <li key={c.title} className="flex items-start gap-2.5 text-sm font-body text-[#1a1714]">
                          <PlayCircle size={15} className="flex-shrink-0 mt-0.5" style={{ color: color.accent }} />
                          <span>
                            {lang === "fa" && (
                              <span className="text-[#a09990] text-xs ms-0 me-1.5">{t.chapterPrefix(c.n)}</span>
                            )}
                            <span dir="ltr" className="inline-block">{c.title}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-body font-bold text-xs text-[#a09990] mb-3">
                      {w.either ? t.either : t.tasks}
                    </h3>
                    <ul className="space-y-3" lang="fa" dir="rtl">
                      {w.tasks.map((task) => {
                        const { label, text } = splitTask(task.title);
                        return (
                          <li key={task.title} className="flex items-start gap-2.5">
                            <CheckCircle2 size={15} className="flex-shrink-0 mt-1 text-[#7c5cfc]" />
                            <div className="min-w-0">
                              {label && (
                                <div className="font-body text-[11px] font-bold text-[#a09990]">{label}</div>
                              )}
                              <div className="font-body text-sm font-semibold text-[#1a1714] leading-relaxed">
                                {text}
                              </div>
                              {task.desc && (
                                <p className="font-body text-xs text-[#6b6560] leading-relaxed mt-0.5">
                                  {task.desc}
                                </p>
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                    {w.note && (
                      <p className="mt-3 font-body text-xs text-[#a09990] leading-relaxed" lang="fa" dir="rtl">
                        {w.note}
                      </p>
                    )}
                  </div>
                </div>
              </details>
            );
          })}
        </div>

        <p className="max-w-3xl mt-5 flex items-center gap-2 font-body text-sm text-[#6b6560]">
          <CheckCircle2 size={15} className="text-[#7c5cfc] flex-shrink-0" />
          {t.reviewed}
        </p>
      </div>
    </section>
  );
}
