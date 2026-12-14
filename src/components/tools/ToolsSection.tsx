import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import ToolCard from "@/components/tools/ToolCard";
import { TOOLS } from "@/lib/tools/registry";
import type { Lang } from "@/lib/i18n";

const COPY = {
  fa: {
    kicker: "FREE TOOLS",
    title: "ابزارهای رایگان برای طراح‌ها",
    body: "ابزارهایی که خودمون هر روز لازم داریم، برای طراح‌های فارسی‌زبان. رایگان و بدون ثبت‌نام.",
    all: (n: string) => `همهٔ ابزارها (${n})`,
  },
  en: {
    kicker: "FREE TOOLS",
    title: "Free tools for designers",
    body: "Tools we use every day, built for Persian-speaking designers. Free, no sign-up. (The tools themselves are in Persian.)",
    all: (n: string) => `All tools (${n})`,
  },
};

/** بخش ابزارهای صفحهٔ اصلی: ابزارهای منتخب با تصویرسازی */
export default function ToolsSection({ lang }: { lang: Lang }) {
  const fa = lang === "fa";
  const t = COPY[fa ? "fa" : "en"];
  const Forward = fa ? ArrowLeft : ArrowRight;
  const featured = TOOLS.filter((x) => x.featured).slice(0, 6);
  const count = fa ? String(TOOLS.length).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]) : String(TOOLS.length);

  return (
    <section className="py-24" style={{ backgroundColor: "#FAF6F1" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="border-t-2 border-[#1a1714] pt-6 mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-xl">
              <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a09990] mb-2">{t.kicker}</div>
              <h2 className="font-body font-extrabold text-3xl md:text-4xl text-[#1a1714] mb-3">{t.title}</h2>
              <p className="font-body text-[#6b6560] leading-[1.9] text-[15px]">{t.body}</p>
            </div>
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-xl border border-[#1a1714] px-5 py-3 font-body font-bold text-[#1a1714] hover:bg-[#1a1714] hover:text-white transition-colors shrink-0"
            >
              {t.all(count)}
              <Forward size={15} />
            </Link>
          </div>
        </FadeIn>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featured.map((tool, i) => (
            <FadeIn key={tool.href} delay={(i % 3) * 0.06}>
              <ToolCard tool={tool} lang={fa ? "fa" : "en"} headingLevel={3} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
