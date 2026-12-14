import Link from "next/link";
import CertificateThumb from "@/components/graduates/CertificateThumb";
import { TRACK_INFO, toFaDigits, type Graduate } from "@/lib/graduates-shared";

/** کارت یک فارغ‌التحصیل: خودِ سند گواهی، و زیرش اسم و دوره */
export default function GraduateCard({ g, lang = "fa" }: { g: Graduate; lang?: "fa" | "en" }) {
  const info = TRACK_INFO[g.track];
  const fa = lang === "fa";
  const year = g.year ? (fa ? toFaDigits(g.year) : g.year) : null;

  return (
    <Link
      href={`/certificate/${g.code}`}
      className="group block rounded-3xl bg-white border border-[#e8e2d9] p-2.5 hover:border-[#1a1714] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
    >
      <div
        className={`rounded-2xl p-3 sm:p-4 ${info.dark ? "bg-[#1a1714]" : "bg-[#F3EEE6]"}`}
        style={{ backgroundImage: `radial-gradient(${info.dark ? "#ffffff14" : "#1a171414"} 1px, transparent 1px)`, backgroundSize: "12px 12px" }}
      >
        <div
          className={`rounded-[6px] overflow-hidden transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-0.6deg] ${
            info.dark ? "shadow-[0_18px_40px_-18px_rgba(124,92,252,0.55)] ring-1 ring-white/10" : "shadow-[0_18px_36px_-20px_rgba(26,23,20,0.55)]"
          }`}
        >
          <CertificateThumb g={g} />
        </div>
      </div>

      <div className="px-2.5 pt-4 pb-2">
        <div className="flex items-center justify-between gap-2 mb-1">
          <h3 className="font-body font-black text-[17px] text-[#1a1714] leading-snug truncate" dir="auto">
            {g.name}
          </h3>
          {g.distinction && (
            <span className="shrink-0 rounded-full bg-[#f6ecd6] text-[#8a6420] px-2 py-0.5 font-body text-[11px] font-bold">
              {fa ? "با تمایز" : "Distinction"}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between gap-2 font-body text-[13px]">
          <span className="text-[#6b6560] truncate">
            {fa ? info.fa : info.en}
            {year && ` · ${fa ? "دورهٔ " : ""}${year}`}
          </span>
          <span className="font-display text-[10px] tracking-[0.12em] text-[#a09990] shrink-0" dir="ltr">
            {g.code}
          </span>
        </div>
      </div>
    </Link>
  );
}
