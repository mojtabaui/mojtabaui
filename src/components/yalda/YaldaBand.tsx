import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { YALDA, YaldaArt, YaldaTicker } from "./YaldaArt";

/**
 * پوسترِ کمپینِ یلدا در صفحهٔ اصلی: زمینهٔ قرمزِ انار، دو «بلیتِ» قیمت و
 * ترکیبِ تصویرهای ریسو. قیمت‌ها از خودِ کمپین میان، نه متنِ ثابت.
 */

const COPY = {
  fa: {
    kicker: "YALDA NIGHT · 1405",
    title: "تخفیف یلدایی دوره‌ها",
    lead: "بلندترین شبِ سال، بهترین وقت برای شروع.",
    robotype: "دورهٔ روبوتایپ",
    offline: "دوره‌های ویدیویی + منتورینگ",
    each: "هرکدام",
    unit: "میلیون تومان",
    period: "ثبت‌نام از",
    cta: "دیدن دوره‌ها",
    aria: "تخفیف یلدایی",
    ticker: ["تخفیف یلدایی", "یلدا مبارک", "روبوتایپ", "ویدیویی + منتورینگ", "بلندترین شبِ سال", "انار و حافظ و یادگیری"],
  },
  en: {
    kicker: "YALDA NIGHT · 1405",
    title: "The Yalda sale",
    lead: "The longest night of the year is a good one to start on.",
    robotype: "Robotype course",
    offline: "Video + mentoring courses",
    each: "each",
    unit: "million toman",
    period: "Enrol",
    cta: "See courses",
    aria: "Yalda sale",
    ticker: ["Yalda sale", "Happy Yalda", "Robotype", "Video + mentoring", "The longest night", "Pomegranates, Hafez and learning"],
  },
} as const;

const millions = (n: number, lang: "fa" | "en") => (n / 1_000_000).toLocaleString(lang === "fa" ? "fa-IR" : "en-US");

function Ticket({ label, price, was, note, unit }: { label: string; price: string; was?: string; note?: string; unit: string }) {
  return (
    <div
      className="flex min-w-[150px] flex-1 flex-col rounded-2xl px-5 py-4 sm:flex-none"
      style={{ background: YALDA.paper, color: YALDA.ink, boxShadow: `4px -4px 0 ${YALDA.violet}` }}
    >
      <span className="font-body text-[12.5px] font-bold text-[#6b6560]">
        {label}
        {note && <span className="ms-1 font-semibold">({note})</span>}
      </span>
      <span className="mt-2 border-t border-dashed border-[#1a1714]/25 pt-2 font-body leading-none">
        <span className="text-[34px] font-black" style={{ color: YALDA.red }}>
          {price}
        </span>
        <span className="ms-1.5 whitespace-nowrap text-[12.5px] font-extrabold">{unit}</span>
      </span>
      {was && <span className="mt-1.5 font-body text-[12px] text-[#8a837a] line-through">{was} {unit}</span>}
    </div>
  );
}

export default function YaldaBand({
  lang,
  period,
  robotype,
  robotypeWas,
  offline,
}: {
  lang: "fa" | "en";
  /** «۳۰ آذر تا ۳ دی» */
  period: string;
  robotype?: number;
  robotypeWas?: number;
  offline?: number;
}) {
  const t = COPY[lang];
  const Forward = lang === "fa" ? ArrowLeft : ArrowRight;
  return (
    <section aria-label={t.aria} className="relative overflow-hidden" style={{ background: YALDA.red }}>
      {/* ترامِ نقطه‌ایِ زمینه که به سمتِ متن محو می‌شه */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{ backgroundImage: "radial-gradient(#4a0d33 1.6px, transparent 1.9px)", backgroundSize: "9px 9px" }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:pb-20 lg:pt-14">
        {/* تصویر: روی موبایل بالای متن. جاها فیزیکی‌ان (چپ/راست) چون ترکیب‌بندیِ
            تصویر به جهتِ متن ربطی نداره؛ شکل‌های کرم روی هم نمی‌افتن. */}
        <div aria-hidden="true" className="relative mx-auto aspect-[56/38] w-full max-w-[340px] lg:order-2 lg:max-w-[560px]">
          <YaldaArt kind="moon" ground="red" className="absolute left-[13%] top-[1%] h-auto w-[22%]" />
          <YaldaArt kind="half" ground="red" className="yalda-float absolute left-[36%] top-[6%] h-auto w-[53.5%]" />
          <YaldaArt kind="pom" ground="red" className="absolute bottom-[1%] left-[3%] h-auto w-[29%] -rotate-12" />
          <YaldaArt kind="melon" ground="red" className="absolute left-[79%] top-[-3%] h-auto w-[23%]" />
          <YaldaArt kind="seeds" ground="red" className="absolute left-[85%] top-[72%] h-auto w-[15%]" />
        </div>

        <div className="relative lg:order-1">
          <div className="font-display text-[10px] font-bold uppercase tracking-[0.24em] text-[#f6efe2]/80">{t.kicker}</div>
          <h2 className="mt-3 font-body text-[34px] font-black leading-[1.25] text-[#f6efe2] sm:text-5xl lg:text-[56px]">{t.title}</h2>
          <p className="mt-3 font-body text-[15px] font-semibold text-[#f6efe2]/90">{t.lead}</p>

          <div className="mt-7 flex flex-wrap gap-4">
            {robotype != null && (
              <Ticket
                label={t.robotype}
                price={millions(robotype, lang)}
                was={robotypeWas && robotypeWas > robotype ? millions(robotypeWas, lang) : undefined}
                unit={t.unit}
              />
            )}
            {offline != null && <Ticket label={t.offline} note={t.each} price={millions(offline, lang)} unit={t.unit} />}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-full bg-[#1a1714] px-6 py-3 font-body text-sm font-extrabold text-[#f6efe2] transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f6efe2]"
              style={{ boxShadow: `3px -3px 0 ${YALDA.yellow}` }}
            >
              {t.cta}
              <Forward size={16} aria-hidden />
            </Link>
            <span className="font-body text-[13.5px] font-bold text-[#f6efe2]">
              {t.period} {period}
            </span>
          </div>
        </div>
      </div>

      <YaldaTicker words={[...t.ticker]} className="absolute -inset-x-4 bottom-2 -rotate-1" />
    </section>
  );
}
