import Link from "next/link";
import LawDiagram from "./LawDiagram";
import type { UxLaw } from "@/lib/tools/ux-laws";

export default function LawCard({ law, compact = false }: { law: UxLaw; compact?: boolean }) {
  return (
    <Link
      href={`/tools/ux-laws/${law.slug}`}
      className="group rounded-3xl bg-white border border-[#e8e2d9] p-4 hover:border-[#1a1714] transition-colors flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
    >
      <div className="rounded-2xl bg-[#FAF6F1] mb-5">
        <LawDiagram slug={law.slug} label={`نمودار ${law.nameFa}`} className="w-full h-auto" />
      </div>
      <div className="px-2 pb-2 flex flex-col flex-1">
        <span className="font-display text-[10px] font-bold tracking-[0.18em] uppercase text-[#a09990] mb-1.5 self-start" dir="ltr">
          {law.nameEn}
        </span>
        <h3 className="font-body font-black text-xl text-[#1a1714] mb-2 group-hover:text-[#7c5cfc] transition-colors">
          {law.nameFa}
        </h3>
        {!compact && <p className="font-body text-[#4a4540] leading-loose text-[15px]">{law.oneLine}</p>}
      </div>
    </Link>
  );
}
