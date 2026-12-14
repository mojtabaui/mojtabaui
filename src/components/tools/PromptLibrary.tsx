"use client";

import { useMemo, useState } from "react";
import { Lightbulb, Search } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import type { DesignPrompt, PromptCategory } from "@/lib/tools/prompts";

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

/** جاهای خالیِ [کروشه‌دار] رو رنگی نشون می‌ده تا معلوم باشه چی رو باید عوض کرد */
function Highlighted({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[") ? (
          <mark key={i} className="bg-[#7c5cfc]/12 text-[#5b3fd9] rounded px-1 not-italic">
            {p}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

export default function PromptLibrary({
  prompts,
  categories,
}: {
  prompts: DesignPrompt[];
  categories: { id: PromptCategory; label: string; desc: string }[];
}) {
  const [cat, setCat] = useState<PromptCategory | "all">("all");
  const [q, setQ] = useState("");

  const shown = useMemo(() => {
    const needle = q.trim();
    return prompts.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!needle || p.title.includes(needle) || p.when.includes(needle) || p.text.includes(needle)),
    );
  }, [prompts, cat, q]);

  const chip = (active: boolean) =>
    `px-3.5 py-2 rounded-full text-sm font-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${
      active ? "bg-[#1a1714] text-white" : "bg-white text-[#4a4540] border border-[#e8e2d9] hover:border-[#1a1714]"
    }`;

  return (
    <div>
      <div className="lg:sticky top-[var(--nav-h)] z-20 bg-[#FAF6F1]/95 backdrop-blur-sm border-b border-[#e8e2d9] -mx-4 sm:-mx-6 px-4 sm:px-6 py-4 mb-8">
        <div className="relative mb-3">
          <Search size={16} className="absolute top-1/2 -translate-y-1/2 start-4 text-[#a09990]" aria-hidden />
          <label htmlFor="prompt-search" className="sr-only">
            جستجو در پرامپت‌ها
          </label>
          <input
            id="prompt-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجو: مصاحبه، پیام خطا، کیس‌استادی…"
            className="w-full rounded-2xl border border-[#e8e2d9] bg-white ps-11 pe-4 py-3 font-body text-base focus:outline-none focus:border-[#7c5cfc]"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="دسته‌بندی">
          <button type="button" onClick={() => setCat("all")} aria-pressed={cat === "all"} className={chip(cat === "all")}>
            همه
          </button>
          {categories.map((c) => (
            <button key={c.id} type="button" onClick={() => setCat(c.id)} aria-pressed={cat === c.id} className={chip(cat === c.id)}>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm font-body text-[#6b6560] mb-4" aria-live="polite">
        {toFa(shown.length)} پرامپت
      </p>

      {shown.length === 0 && (
        <p className="rounded-3xl border border-dashed border-[#d8d0c4] p-10 text-center font-body text-[#6b6560]">
          پرامپتی با «{q}» پیدا نشد. یک کلمهٔ کوتاه‌تر امتحان کن.
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {shown.map((p) => (
          <article key={p.id} id={p.id} className="rounded-3xl bg-white border border-[#e8e2d9] p-6 flex flex-col scroll-mt-48">
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <p className="text-[11px] font-body text-[#7c5cfc] font-bold mb-1">
                  {categories.find((c) => c.id === p.category)?.label}
                </p>
                <h3 className="font-body font-black text-lg text-[#1a1714] leading-snug">{p.title}</h3>
              </div>
              <CopyButton text={p.text} className="shrink-0" />
            </div>
            <p className="font-body text-sm text-[#6b6560] mb-4">{p.when}</p>
            <pre className="whitespace-pre-wrap font-body text-[15px] leading-[2] text-[#2e2a26] bg-[#FAF6F1] rounded-2xl p-4 flex-1">
              <Highlighted text={p.text} />
            </pre>
            {p.tip && (
              <p className="mt-4 flex gap-2 font-body text-sm text-[#4a4540] leading-relaxed">
                <Lightbulb size={16} className="shrink-0 mt-0.5 text-[#d97706]" aria-hidden />
                {p.tip}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
