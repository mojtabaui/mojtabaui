import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ToolCard from "@/components/tools/ToolCard";
import { TOOLS, relatedTools } from "@/lib/tools/registry";

const faDigits = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

/** نوار «ابزارهای مرتبط» پایین صفحهٔ هر ابزار؛ بازدیدکننده رو در سایت نگه می‌داره و لینک داخلی می‌سازه */
export default function RelatedTools({ href }: { href: string }) {
  const tools = relatedTools(href);
  if (!tools.length) return null;
  return (
    <section className="bg-[#FAF6F1] border-t border-[#e8e2d9]" aria-labelledby="related-tools">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h2 id="related-tools" className="font-body font-black text-2xl md:text-3xl text-[#1a1714]">
            ابزارهای مرتبط
          </h2>
          <Link
            href="/tools"
            className="inline-flex items-center gap-1.5 min-h-11 font-body font-bold text-[#1a1714] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] rounded"
          >
            همهٔ {faDigits(TOOLS.length)} ابزار رایگان <ArrowLeft size={15} aria-hidden />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((t) => (
            <ToolCard key={t.href} tool={t} headingLevel={3} />
          ))}
        </div>
      </div>
    </section>
  );
}
