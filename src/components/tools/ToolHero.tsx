import Link from "next/link";
import { ChevronLeft } from "lucide-react";

/** هیروی تیرهٔ صفحه‌های ابزار؛ همون زبانِ بصری صفحهٔ منابع رایگان */
export default function ToolHero({
  eyebrow,
  title,
  body,
  back,
}: {
  eyebrow: string;
  title: string;
  body: string;
  back?: { href: string; label: string };
}) {
  return (
    <section className="dot-bg-dark bg-[#1a1714] pt-14 pb-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        {back && (
          <Link
            href={back.href}
            className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-sm font-body mb-8 transition-colors"
          >
            <ChevronLeft size={14} className="rtl:rotate-180" />
            {back.label}
          </Link>
        )}
        <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#a48cff] mb-4">{eyebrow}</div>
        <h1 className="font-body font-black text-3xl md:text-5xl text-white leading-[1.3] mb-4 max-w-3xl">{title}</h1>
        <p className="text-white/60 font-body text-lg leading-relaxed max-w-2xl">{body}</p>
      </div>
    </section>
  );
}
