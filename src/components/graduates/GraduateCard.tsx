import Link from "next/link";
import { TRACK_INFO, toFaDigits, type Graduate } from "@/lib/graduates-shared";

/**
 * کارت یک مدرک، مثل یک گواهی کوچیک: قاب دوخطی، مُهر دوره، اسم درشت.
 * UI و UX روشن‌ان و کوادکمپ و روبوتایپ تیره، همون‌طور که خودِ سندهاشون هستن.
 */
export default function GraduateCard({ g, lang = "fa" }: { g: Graduate; lang?: "fa" | "en" }) {
  const info = TRACK_INFO[g.track];
  const fa = lang === "fa";
  const dark = info.dark;
  const year = g.year ? (fa ? toFaDigits(g.year) : g.year) : null;

  return (
    <Link
      href={`/certificate/${g.code}`}
      className={`group relative block rounded-2xl p-1.5 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${
        dark ? "bg-[#0A090D] shadow-[0_24px_50px_-30px_rgba(60,40,140,0.7)]" : "bg-white shadow-[0_24px_50px_-34px_rgba(26,23,20,0.35)]"
      }`}
    >
      <div
        className={`relative h-full rounded-xl border px-5 pt-5 pb-4 flex flex-col overflow-hidden ${
          dark ? "border-[#2a2633]" : "border-[#e8e2d9]"
        }`}
      >
        {/* گوشه‌های قاب سند */}
        {["top-1.5 start-1.5 border-t border-s", "top-1.5 end-1.5 border-t border-e", "bottom-1.5 start-1.5 border-b border-s", "bottom-1.5 end-1.5 border-b border-e"].map((c) => (
          <span key={c} className={`absolute w-2.5 h-2.5 ${c} ${dark ? "border-[#a48cff]/50" : "border-[#1a1714]/30"}`} aria-hidden />
        ))}

        <div className="flex items-start justify-between gap-3 mb-6">
          <span
            className={`relative w-11 h-11 rounded-full flex items-center justify-center font-display font-black text-[11px] tracking-wider shrink-0 ${
              g.track === "RT"
                ? "border border-[#F4EFE6]/40 text-[#F4EFE6]"
                : dark
                  ? "border border-[#a48cff]/60 text-[#a48cff]"
                  : "bg-[#7c5cfc] text-white"
            }`}
            aria-hidden
          >
            <span className={`absolute inset-[3px] rounded-full border border-dashed ${dark ? "border-current/40" : "border-white/45"}`} />
            {g.track}
          </span>
          <span className={`font-display text-[10px] tracking-[0.16em] mt-1 ${dark ? "text-[#F4EFE6]/45" : "text-[#a09990]"}`} dir="ltr">
            {g.code}
          </span>
        </div>

        <p className={`font-display text-[9px] tracking-[0.28em] uppercase mb-1.5 ${dark ? "text-[#F4EFE6]/40" : "text-[#a09990]"}`}>
          {fa ? "گواهی پایان دوره" : "Certificate of completion"}
        </p>
        <h3
          className={`font-body font-black text-lg leading-snug mb-1 line-clamp-2 ${dark ? "text-[#F4EFE6]" : "text-[#1a1714]"}`}
          dir="auto"
        >
          {g.name}
        </h3>
        <p className={`font-body text-[13px] ${dark ? "text-[#F4EFE6]/60" : "text-[#6b6560]"}`}>
          {fa ? info.fa : info.en}
          {year && ` · ${fa ? "دورهٔ " : ""}${year}`}
        </p>

        <span
          className={`mt-5 pt-3 border-t border-dashed font-body text-[12px] font-bold inline-flex items-center gap-1 transition-colors ${
            dark ? "border-[#2a2633] text-[#F4EFE6]/50 group-hover:text-[#F4EFE6]" : "border-[#e8e2d9] text-[#a09990] group-hover:text-[#1a1714]"
          }`}
        >
          {fa ? "دیدن مدرک" : "View certificate"}
          <span className="rtl:rotate-180 inline-block" aria-hidden>
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
