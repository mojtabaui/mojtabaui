import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import GraduateCard from "@/components/graduates/GraduateCard";
import { GRAD_TRACKS, TRACK_INFO, getGraduates, toFaDigits } from "@/lib/graduates";
import type { Lang } from "@/lib/i18n";

const COPY = {
  fa: {
    kicker: "GRADUATES",
    title: (n: string) => `${n} مدرک صادر شده`,
    body: "هر کدوم از این اسم‌ها یک دوره رو تا آخر رفته و پروژه‌اش رو تحویل داده. جدیدترین مدرک‌ها اول می‌آن و هر کارت به سند قابل استعلامش وصله.",
    all: "همهٔ فارغ‌التحصیل‌ها",
  },
  en: {
    kicker: "GRADUATES",
    title: (n: string) => `${n} certificates issued`,
    body: "Every name here finished a course and delivered the final project. Newest first; each card links to its verifiable certificate.",
    all: "All graduates",
  },
};

/** بخش «فارغ‌التحصیل‌ها»ی صفحهٔ اصلی: آمار هر دوره و آخرین مدرک‌ها */
export default async function GraduatesSection({ lang }: { lang: Lang }) {
  const all = await getGraduates();
  if (all.length === 0) return null;
  const fa = lang === "fa";
  const t = COPY[fa ? "fa" : "en"];
  const num = (n: number) => (fa ? toFaDigits(n) : String(n));
  const Forward = fa ? ArrowLeft : ArrowRight;
  const latest = all.slice(0, 8);

  return (
    <section className="py-24 relative overflow-hidden" style={{ backgroundColor: "#F3EEE6" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <FadeIn>
          <div className="border-t-2 border-[#1a1714] pt-6 mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-xl">
              <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a09990] mb-2">{t.kicker}</div>
              <h2 className="font-body font-extrabold text-3xl md:text-4xl text-[#1a1714] mb-3">{t.title(num(all.length))}</h2>
              <p className="font-body text-[#6b6560] leading-[1.9] text-[15px]">{t.body}</p>
            </div>
            <dl className="grid grid-cols-4 gap-px rounded-2xl overflow-hidden border border-[#e8e2d9] bg-[#e8e2d9] shrink-0">
              {GRAD_TRACKS.map((tr) => (
                <div key={tr} className="bg-[#FAF6F1] px-4 sm:px-5 py-4 text-center">
                  <dt className="font-display text-[10px] tracking-[0.2em] text-[#a09990] mb-1">{tr}</dt>
                  <dd className="font-display font-black text-2xl text-[#1a1714]">{num(all.filter((g) => g.track === tr).length)}</dd>
                  <span className="sr-only">{fa ? TRACK_INFO[tr].fa : TRACK_INFO[tr].en}</span>
                </div>
              ))}
            </dl>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {latest.map((g, i) => (
            <FadeIn key={g.code} delay={(i % 4) * 0.06}>
              <GraduateCard g={g} lang={fa ? "fa" : "en"} />
            </FadeIn>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/graduates"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1a1714] text-white font-body font-bold px-6 py-3.5 hover:bg-[#3a342e] transition-colors"
          >
            {t.all}
            <Forward size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
