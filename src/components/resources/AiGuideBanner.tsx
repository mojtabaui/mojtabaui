import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { AI_PROMPT_COUNT, AI_TOOL_COUNT } from "@/lib/ai-resources";

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

/** لینک بزرگ به راهنمای «هوش مصنوعی برای طراح‌ها» از صفحه‌های منابع */
export default function AiGuideBanner({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/ai-for-designers"
      className={`group flex flex-col gap-4 rounded-3xl bg-[#1a1714] p-5 text-white transition-colors hover:bg-[#2a2521] sm:flex-row sm:items-center sm:p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${className}`}
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-[#c9b8ff]">
        <Sparkles size={22} aria-hidden />
      </span>
      <span className="flex-1 font-body">
        <span className="block text-lg font-black">هوش مصنوعی برای طراح‌ها</span>
        <span className="mt-1 block text-sm leading-7 text-white/70">
          راهنمای مرحله‌به‌مرحله: برای تحقیق، طراحی رابط، ساخت، تصویر و موشن کدوم ابزار؟ {toFa(AI_TOOL_COUNT)} ابزار و {toFa(AI_PROMPT_COUNT)} پرامپت آماده.
        </span>
      </span>
      <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-white px-4 py-2 font-body text-sm font-bold text-[#1a1714] sm:self-center">
        ببین
        <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}
