import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ToolArt from "@/components/tools/ToolArt";
import type { ToolEntry } from "@/lib/tools/registry";

/** کارت یک ابزار با تصویرسازی؛ در هاب ابزارها و صفحهٔ اصلی */
export default function ToolCard({ tool, lang = "fa", headingLevel = 2 }: { tool: ToolEntry; lang?: "fa" | "en"; headingLevel?: 2 | 3 }) {
  const fa = lang === "fa";
  const Forward = fa ? ArrowLeft : ArrowRight;
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <Link
      href={tool.href}
      className="group rounded-3xl bg-white border border-[#e8e2d9] p-3 hover:border-[#1a1714] transition-colors flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
    >
      <ToolArt art={tool.art} />
      <div className="px-3 pt-5 pb-3 flex flex-col flex-1">
        <H className="font-body font-black text-xl text-[#1a1714] mb-2">{fa ? tool.title : tool.titleEn}</H>
        <p className="font-body text-[#4a4540] leading-loose text-[15px] mb-5 flex-1">{fa ? tool.body : tool.bodyEn}</p>
        <span className="flex items-center justify-between font-body text-sm">
          <span className="text-[#a09990] flex items-center gap-2">
            {tool.isNew && <span className="rounded-full bg-[#7c5cfc] text-white text-[11px] font-bold px-2 py-0.5">{fa ? "جدید" : "New"}</span>}
            {fa ? tool.tag : tool.tagEn}
          </span>
          <span className="inline-flex items-center gap-1 font-bold text-[#1a1714] group-hover:gap-2 transition-all">
            {fa ? "باز کن" : "Open"} <Forward size={14} />
          </span>
        </span>
      </div>
    </Link>
  );
}
