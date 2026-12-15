import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import type { ReactNode } from "react";

/*
 * الگوی مشترکِ صفحه‌های جزئیات (مقاله، منبع، فونت، قانون UX، کامپوننت، دورهٔ متنی):
 * یک اندازهٔ تیتر بخش، یک فاصلهٔ عمودی بین بخش‌ها، و یک جعبهٔ دعوت که همیشه
 * آخرِ صفحه و قبل از فوتر می‌شینه تا جای «کمک گرفتن» همه‌جا یکی باشه.
 */

/** کلاسِ تیترِ بخش (h2) در همهٔ صفحه‌های جزئیات */
export const H2 = "font-body font-black text-2xl md:text-[1.75rem] leading-snug text-[#1a1714] text-balance";

/** فاصلهٔ استاندارد بین بخش‌ها */
export const SECTION_GAP = "mt-16";

export function SectionTitle({ children, id, note }: { children: ReactNode; id?: string; note?: ReactNode }) {
  return (
    <div className="mb-6">
      <h2 id={id} className={H2}>
        {children}
      </h2>
      {note && <p className="mt-2 font-body text-[15px] leading-relaxed text-[#8a8279]">{note}</p>}
    </div>
  );
}

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";
const TELEGRAM = "https://t.me/melina_support";

/** جعبهٔ دعوتِ پایانِ صفحه: یک دکمهٔ اصلی و پرسش در تلگرام */
export function DetailCta({
  eyebrow,
  title,
  body,
  primary,
  telegramLabel = "پرسیدن در تلگرام",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  body: string;
  primary: { href: string; label: string };
  telegramLabel?: string;
  className?: string;
}) {
  return (
    <aside
      className={`dot-bg-dark relative overflow-hidden rounded-3xl bg-[#1a1714] p-7 text-white md:p-10 ${className}`}
      aria-label={title}
    >
      <div
        className="pointer-events-none absolute -top-24 end-[-6rem] h-72 w-72 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(124,92,252,0.28), transparent 65%)" }}
        aria-hidden
      />
      <div className="relative grid items-end gap-7 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          {eyebrow && (
            <p dir="ltr" className="mb-3 font-display text-[10px] font-bold uppercase tracking-[0.22em] text-[#a48cff] rtl:text-right">
              {eyebrow}
            </p>
          )}
          <p className="mb-3 font-body text-xl font-black leading-snug md:text-2xl">{title}</p>
          <p className="max-w-xl font-body leading-loose text-white/60">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={primary.href}
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 py-3 font-body text-sm font-bold text-[#1a1714] transition-colors hover:bg-[#f0ebe3] ${FOCUS}`}
          >
            {primary.label}
            <ArrowLeft size={16} className="ltr:rotate-180" aria-hidden />
          </Link>
          <a
            href={TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 px-5 py-3 font-body text-sm font-semibold text-white/85 transition-colors hover:border-white/40 hover:text-white ${FOCUS}`}
          >
            <Send size={15} aria-hidden />
            {telegramLabel}
          </a>
        </div>
      </div>
    </aside>
  );
}
