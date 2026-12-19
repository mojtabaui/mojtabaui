import Link from "next/link";
import { Check, Minus, ChevronLeft } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { COURSE } from "@/lib/i18n/dict/course";
import type { Format } from "@/lib/course-detail";
import type { Palette } from "./HowItRuns";

export interface FormatColumn {
  format: Format;
  href: string;
  /** متنِ قیمتِ آماده (با «از» برای ستونی که چند دوره داره) */
  price: string;
}

interface Props {
  current: Format;
  columns: FormatColumn[];
  lang: Lang;
  color: Palette;
}

const ORDER: Format[] = ["infinity", "mentor", "video"];

/**
 * مقایسه‌ی سه قالب: بی‌نهایت، ویدیویی + منتور، ویدیویی. ستونِ همین دوره
 * پررنگه. ردیف‌ها فقط چیزهایی‌ان که برای هر سه قالب قطعی می‌دونیم.
 * روی موبایل جدول افقی اسکرول می‌خوره به‌جای اینکه ستون‌ها له بشن.
 */
export default function FormatTable({ current, columns, lang, color }: Props) {
  const t = COURSE[lang].detail.compare;
  const cols = ORDER.map((f) => columns.find((c) => c.format === f)).filter(Boolean) as FormatColumn[];

  return (
    <section id="formats" className="py-20 bg-white border-t border-[#e8e2d9] scroll-mt-24">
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
        </div>

        <div className="max-w-5xl overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[620px] border-separate border-spacing-0 font-body text-sm">
            <caption className="sr-only">{t.title}</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[34%]" />
                {cols.map((c) => {
                  const active = c.format === current;
                  return (
                    <th
                      key={c.format}
                      scope="col"
                      className="align-bottom text-start px-4 pt-5 pb-4 rounded-t-3xl border-t border-x"
                      style={{
                        backgroundColor: active ? color.bg : "#f7f4ef",
                        borderColor: active ? color.accent : "transparent",
                      }}
                    >
                      {active && (
                        <span
                          className="inline-block mb-2 text-[10px] font-bold px-2.5 py-1 rounded-full text-white"
                          style={{ backgroundColor: color.accent }}
                        >
                          {t.current}
                        </span>
                      )}
                      <div className="font-black text-base text-[#1a1714]">{t.cols[c.format].name}</div>
                      <div className="text-[11px] font-normal text-[#a09990] mt-0.5 leading-relaxed">
                        {t.cols[c.format].sub}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="text-start font-semibold text-[#1a1714] py-3.5 pe-4 border-b border-[#f0ebe4]">
                    {row.label}
                  </th>
                  {cols.map((c) => {
                    const has = row.has[ORDER.indexOf(c.format)];
                    const active = c.format === current;
                    return (
                      <td
                        key={c.format}
                        className="px-4 py-3.5 border-b border-x"
                        style={{
                          backgroundColor: active ? color.bg : "#f7f4ef",
                          borderBottomColor: "#ebe5dc",
                          borderInlineColor: active ? color.accent : "transparent",
                        }}
                      >
                        {has ? (
                          <Check size={16} className="text-[#7c5cfc]" aria-label={lang === "fa" ? "دارد" : "Included"} />
                        ) : (
                          <Minus size={16} className="text-[#c9c2b8]" aria-label={lang === "fa" ? "ندارد" : "Not included"} />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr>
                <th scope="row" className="text-start font-semibold text-[#1a1714] py-4 pe-4">
                  {t.price}
                </th>
                {cols.map((c) => {
                  const active = c.format === current;
                  return (
                    <td
                      key={c.format}
                      className="px-4 pt-4 pb-5 rounded-b-3xl border-b border-x align-top"
                      style={{
                        backgroundColor: active ? color.bg : "#f7f4ef",
                        borderColor: active ? color.accent : "transparent",
                      }}
                    >
                      <div className="font-black text-[#1a1714] mb-3">{c.price}</div>
                      {!active && (
                        <Link
                          href={c.href}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#6b6560] hover:text-[#1a1714] transition-colors"
                        >
                          {t.see}
                          <ChevronLeft size={12} className="ltr:rotate-180" />
                        </Link>
                      )}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
