import Link from "next/link";
import { ArrowUpLeft, Award } from "lucide-react";
import CertificateThumb from "@/components/graduates/CertificateThumb";
import { TRACK_INFO, toFaDigits, type GradTrack, type Graduate } from "@/lib/graduates-shared";

/** رنگ تأکید هر دوره: نور پشت سند و نشان زیر کارت */
const ACCENT: Record<GradTrack, { glow: string; chip: string; text: string }> = {
  UI: { glow: "124,92,252", chip: "bg-[#efe9ff]", text: "text-[#5b3fd4]" },
  UX: { glow: "224,120,63", chip: "bg-[#fdece2]", text: "text-[#b4541f]" },
  QC: { glow: "242,177,52", chip: "bg-[#fbf0d9]", text: "text-[#8a6420]" },
  RT: { glow: "200,200,210", chip: "bg-[#ece9e4]", text: "text-[#1a1714]" },
};

/** کارت یک فارغ‌التحصیل: سند گواهی روی صحنهٔ تیره، و زیرش اسم و دوره */
export default function GraduateCard({ g, lang = "fa" }: { g: Graduate; lang?: "fa" | "en" }) {
  const info = TRACK_INFO[g.track];
  const a = ACCENT[g.track];
  const fa = lang === "fa";
  const year = g.year ? (fa ? toFaDigits(g.year) : g.year) : null;

  return (
    <Link
      href={`/certificate/${g.code}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-[#e8e2d9] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(26,23,20,0.45)] motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
    >
      {/* صحنهٔ تیره */}
      <div
        className="relative overflow-hidden bg-[#141110] px-7 pt-8 pb-7 sm:px-9"
        style={{
          backgroundImage: `radial-gradient(70% 60% at 50% 100%, rgba(${a.glow},0.38), transparent 70%), radial-gradient(#ffffff10 1px, transparent 1px)`,
          backgroundSize: "100% 100%, 14px 14px",
        }}
      >
        <span
          className="absolute top-3.5 left-4 inline-flex items-center rounded-full bg-white/[0.07] px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.16em] text-white/60 ring-1 ring-white/10"
          dir="ltr"
        >
          {g.track === "RT" ? "ROBOTYPE" : g.track === "QC" ? "QUADCAMP" : g.track}
        </span>
        {g.distinction && (
          <span className="absolute top-3.5 right-4 inline-flex items-center gap-1 rounded-full bg-[#F2B134] px-2.5 py-1 font-body text-[11px] font-bold text-[#1a1714]">
            <Award size={12} aria-hidden /> {fa ? "با تمایز" : "Distinction"}
          </span>
        )}

        <div className="relative mt-4">
          {/* برگهٔ پشتی برای حس عمق */}
          <div className="absolute inset-x-4 -bottom-2 top-3 rounded-[6px] bg-white/[0.06] ring-1 ring-white/10" aria-hidden />
          <div className="relative overflow-hidden rounded-[6px] ring-1 ring-white/15 shadow-[0_22px_40px_-16px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-0.8deg] motion-reduce:group-hover:transform-none">
            <CertificateThumb g={g} />
          </div>
        </div>
      </div>

      {/* اطلاعات */}
      <div className="flex flex-1 items-center gap-3 px-5 py-4">
        <div className="min-w-0 flex-1">
          <h3 className={`truncate font-body text-[16px] font-black leading-snug text-[#1a1714] ${fa ? "text-right" : "text-left"}`} dir="auto">
            {g.name}
          </h3>
          <div className="mt-1.5 flex items-center gap-2 font-body text-[12.5px]">
            <span className={`truncate rounded-full px-2 py-0.5 font-bold ${a.chip} ${a.text}`}>{fa ? info.fa : info.en}</span>
            {year && <span className="shrink-0 text-[#8a8279]">{fa ? `دورهٔ ${year}` : year}</span>}
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <span className="grid h-8 w-8 place-items-center rounded-full border border-[#e8e2d9] text-[#8a8279] transition-colors group-hover:border-[#1a1714] group-hover:bg-[#1a1714] group-hover:text-white">
            <ArrowUpLeft size={15} className="ltr:-scale-x-100" aria-hidden />
          </span>
          <span className="font-display text-[10px] tracking-[0.12em] text-[#b5ada3]" dir="ltr">
            {g.code}
          </span>
        </div>
      </div>
    </Link>
  );
}
