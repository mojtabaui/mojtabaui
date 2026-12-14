import { Check, Info, Lightbulb, TriangleAlert, X } from "lucide-react";
import type { LearnBlock } from "@/lib/learn";
import Rich from "./Rich";
import CopyButton from "./CopyButton";
import { headingId, toFa } from "./format";

const TONES = {
  tip: { bg: "bg-[#eef7f1]", border: "border-[#cfe8d9]", text: "text-[#2f7a55]", Icon: Lightbulb, label: "نکته" },
  warn: { bg: "bg-[#fdf3ea]", border: "border-[#f3d9c0]", text: "text-[#b25d1c]", Icon: TriangleAlert, label: "حواست باشه" },
  note: { bg: "bg-[#f3f0ff]", border: "border-[#ddd4fe]", text: "text-[#5b3fd6]", Icon: Info, label: "یادداشت" },
} as const;

function Block({ block, index }: { block: LearnBlock; index: number }) {
  switch (block.type) {
    case "p":
      return (
        <p className="text-[#3d3833] text-[17px] leading-[2.1]">
          <Rich text={block.text} />
        </p>
      );

    case "h2":
      return (
        <h2
          id={headingId(index)}
          className="scroll-mt-[calc(var(--nav-h)+24px)] font-black text-2xl md:text-[27px] text-[#1a1714] leading-snug pt-6"
        >
          <Rich text={block.text} />
        </h2>
      );

    case "h3":
      return (
        <h3 className="font-bold text-lg md:text-xl text-[#1a1714] leading-snug pt-2">
          <Rich text={block.text} />
        </h3>
      );

    case "list": {
      if (block.ordered) {
        return (
          <ol className="space-y-3">
            {block.items.map((item, i) => (
              <li key={i} className="flex gap-3 text-[#3d3833] text-[17px] leading-[2]">
                <span
                  className="mt-1.5 w-6 h-6 rounded-full bg-[#f3f0ff] text-[#5b3fd6] text-xs font-bold inline-flex items-center justify-center shrink-0"
                  aria-hidden
                >
                  {toFa(i + 1)}
                </span>
                <span>
                  <Rich text={item} />
                </span>
              </li>
            ))}
          </ol>
        );
      }
      return (
        <ul className="space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-[#3d3833] text-[17px] leading-[2]">
              <span className="mt-[0.95em] w-1.5 h-1.5 rounded-full bg-[#7c5cfc] shrink-0" aria-hidden />
              <span>
                <Rich text={item} />
              </span>
            </li>
          ))}
        </ul>
      );
    }

    case "callout": {
      const t = TONES[block.tone];
      return (
        <aside className={`rounded-2xl border ${t.border} ${t.bg} px-5 py-4 sm:px-6 sm:py-5`}>
          <p className={`flex items-center gap-2 font-bold ${t.text} mb-1.5`}>
            <t.Icon size={18} aria-hidden />
            {block.title ?? t.label}
          </p>
          <p className="text-[#3d3833] text-[16px] leading-[2]">
            <Rich text={block.text} />
          </p>
        </aside>
      );
    }

    case "quote":
      return (
        <figure className="border-s-4 border-[#7c5cfc] ps-5 py-1">
          <blockquote className="text-[#1a1714] text-lg md:text-xl leading-[1.9] font-bold">
            <Rich text={block.text} />
          </blockquote>
          {block.cite && <figcaption className="mt-2 text-sm text-[#8a837b]">{block.cite}</figcaption>}
        </figure>
      );

    case "compare":
      return (
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#cfe8d9] bg-white p-5">
            <p className="flex items-center gap-2 font-bold text-[#1a1714] mb-2">
              <span className="w-7 h-7 rounded-full bg-[#e6f4ec] text-[#2f9e6a] inline-flex items-center justify-center shrink-0">
                <Check size={16} aria-hidden />
              </span>
              <span className="sr-only">درست: </span>
              {block.good.title}
            </p>
            <p className="text-[#4a4540] text-[15px] leading-[2]">
              <Rich text={block.good.text} />
            </p>
          </div>
          <div className="rounded-2xl border border-[#f2d3d3] bg-white p-5">
            <p className="flex items-center gap-2 font-bold text-[#1a1714] mb-2">
              <span className="w-7 h-7 rounded-full bg-[#fbe9e9] text-[#d64545] inline-flex items-center justify-center shrink-0">
                <X size={16} aria-hidden />
              </span>
              <span className="sr-only">نادرست: </span>
              {block.bad.title}
            </p>
            <p className="text-[#4a4540] text-[15px] leading-[2]">
              <Rich text={block.bad.text} />
            </p>
          </div>
        </div>
      );

    case "table":
      return (
        <div className="rounded-2xl border border-[#e8e2d9] bg-white overflow-x-auto" tabIndex={0} role="region" aria-label="جدول">
          <table className="w-full min-w-[520px] text-[15px] border-collapse">
            <thead>
              <tr className="bg-[#f7f4ef]">
                {block.head.map((h, i) => (
                  <th key={i} scope="col" className="text-start font-bold text-[#1a1714] px-4 py-3 border-b border-[#e8e2d9]">
                    <Rich text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-[#f0ebe3] last:border-b-0 align-top">
                  {row.map((cell, c) => (
                    <td key={c} className={`px-4 py-3 leading-[1.9] ${c === 0 ? "font-bold text-[#1a1714]" : "text-[#4a4540]"}`}>
                      <Rich text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "code":
      return (
        <div className="rounded-2xl bg-[#1a1714] overflow-hidden">
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/10">
            <span className="text-xs text-white/50">{block.label ?? "متن قابل کپی"}</span>
            <CopyButton text={block.text} />
          </div>
          <pre className="px-5 py-4 text-[14px] leading-[1.9] text-white/85 whitespace-pre-wrap break-words font-body" dir="auto">
            {block.text}
          </pre>
        </div>
      );

    case "exercise":
      return (
        <section className="rounded-3xl border border-[#e8e2d9] bg-white p-6 sm:p-7" aria-label={block.title}>
          <p className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#7c5cfc] mb-2" dir="ltr">
            Exercise
          </p>
          <h3 className="font-black text-xl text-[#1a1714] mb-5 leading-snug">{block.title}</h3>
          <ol className="space-y-3">
            {block.steps.map((step, i) => (
              <li key={i} className="flex gap-3 text-[#3d3833] leading-[2]">
                <span
                  className="mt-1 w-7 h-7 rounded-lg border-2 border-[#ddd4fe] text-[#5b3fd6] text-xs font-bold inline-flex items-center justify-center shrink-0"
                  aria-hidden
                >
                  {toFa(i + 1)}
                </span>
                <span>
                  <Rich text={step} />
                </span>
              </li>
            ))}
          </ol>
        </section>
      );
  }
}

export default function LessonBlocks({ blocks }: { blocks: LearnBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => (
        <Block key={i} block={block} index={i} />
      ))}
    </div>
  );
}
