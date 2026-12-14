"use client";

import { useEffect, useMemo, useState } from "react";
import { CircleCheck, RefreshCw } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import {
  FIELDS,
  LEVEL_LABEL,
  briefToText,
  generateBrief,
  randomSeed,
  type BriefLevel,
  type FieldId,
} from "@/lib/tools/briefs";

const LEVELS: BriefLevel[] = ["easy", "medium", "hard"];
const PAGE = "https://mojtabaui.ir/tools/brief-generator";

export default function BriefGenerator({
  initial,
}: {
  initial: { field: FieldId; level: BriefLevel; seed: number };
}) {
  const [field, setField] = useState<FieldId>(initial.field);
  const [level, setLevel] = useState<BriefLevel>(initial.level);
  const [seed, setSeed] = useState(initial.seed);

  const brief = useMemo(() => generateBrief(field, level, seed), [field, level, seed]);
  const link = `${PAGE}?f=${field}&l=${level}&s=${seed}`;

  // آدرس صفحه همیشه همین بریف رو نشون می‌ده، تا با کپی آدرس هم قابل اشتراک باشه
  useEffect(() => {
    window.history.replaceState(null, "", `?f=${field}&l=${level}&s=${seed}`);
  }, [field, level, seed]);

  const chip = (active: boolean) =>
    `px-3.5 py-2 rounded-full text-sm font-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${
      active ? "bg-[#1a1714] text-white" : "bg-white text-[#4a4540] border border-[#e8e2d9] hover:border-[#1a1714]"
    }`;

  return (
    <div className="grid lg:grid-cols-[300px_1fr] gap-8 items-start">
      {/* ── انتخاب‌ها ── */}
      <div className="lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)] space-y-6">
        <div>
          <p className="font-body font-bold text-sm text-[#1a1714] mb-3" id="field-label">
            حوزهٔ طراحی
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-labelledby="field-label">
            {FIELDS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={field === f.id}
                onClick={() => {
                  setField(f.id);
                  setSeed(randomSeed());
                }}
                className={chip(field === f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="font-body font-bold text-sm text-[#1a1714] mb-3" id="level-label">
            سطح
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-labelledby="level-label">
            {LEVELS.map((l) => (
              <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)} className={chip(level === l)}>
                {LEVEL_LABEL[l]}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSeed(randomSeed())}
          className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1a1714] text-white font-body font-bold px-5 py-3.5 hover:bg-[#2e2a26] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
        >
          <RefreshCw size={16} />
          بریف جدید
        </button>
      </div>

      {/* ── بریف ── */}
      <article className="rounded-3xl bg-white border border-[#e8e2d9] overflow-hidden" aria-live="polite">
        <header className="px-6 md:px-10 pt-8 pb-6 border-b border-[#f0ebe3]">
          <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
            <span className="inline-flex items-center gap-2 font-body text-xs">
              <span className="rounded-full bg-[#7c5cfc]/10 text-[#5b3fd9] font-bold px-3 py-1">{brief.field.label}</span>
              <span className="rounded-full bg-[#FAF6F1] text-[#6b6560] px-3 py-1">سطح {LEVEL_LABEL[brief.level]}</span>
            </span>
            <span className="flex gap-2">
              <CopyButton text={link} label="کپی لینک" />
              <CopyButton text={briefToText(brief, link)} label="کپی بریف" />
            </span>
          </div>
          <p className="font-body text-sm text-[#a09990] mb-1">مشتری</p>
          <h2 className="font-body font-black text-3xl md:text-4xl text-[#1a1714] leading-snug mb-2">{brief.client}</h2>
          <p className="font-body text-lg text-[#4a4540] leading-relaxed">{brief.about}.</p>
        </header>

        <div className="px-6 md:px-10 py-8 space-y-8 font-body text-[#1a1714]">
          <section>
            <h3 className="text-xs font-bold text-[#a09990] mb-2">کار</h3>
            <p className="text-lg leading-relaxed">
              {brief.field.task} برای {brief.client}. هدف اینه که <strong className="font-bold">{brief.goal}</strong>.
            </p>
          </section>

          <div className="grid sm:grid-cols-2 gap-6">
            <section>
              <h3 className="text-xs font-bold text-[#a09990] mb-2">مخاطب</h3>
              <p className="leading-loose">{brief.audience}.</p>
            </section>
            <section>
              <h3 className="text-xs font-bold text-[#a09990] mb-2">لحن و حس</h3>
              <p className="leading-loose">{brief.tone}.</p>
            </section>
          </div>

          <section>
            <h3 className="text-xs font-bold text-[#a09990] mb-3">تحویلی‌ها</h3>
            <ol className="space-y-2.5">
              {brief.deliverables.map((d, i) => (
                <li key={d} className="flex gap-3 leading-relaxed">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-[#1a1714] text-white text-xs flex items-center justify-center mt-0.5">
                    {String(i + 1).replace(/\d/g, (x) => "۰۱۲۳۴۵۶۷۸۹"[+x])}
                  </span>
                  {d}
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h3 className="text-xs font-bold text-[#a09990] mb-3">محدودیت‌ها</h3>
            <ul className="space-y-2 list-disc ps-5 leading-relaxed text-[#2e2a26]">
              {brief.constraints.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>

          {brief.twist && (
            <section className="rounded-2xl border border-[#E0261C]/25 bg-[#E0261C]/[0.04] p-5">
              <h3 className="text-xs font-bold text-[#c21f16] mb-2">چالش وسط کار</h3>
              <p className="leading-loose">{brief.twist}</p>
            </section>
          )}

          <section className="flex items-center gap-2 text-sm text-[#6b6560]">
            زمان پیشنهادی: <strong className="text-[#1a1714]">{brief.deadline}</strong>
          </section>
        </div>

        <footer className="px-6 md:px-10 py-6 bg-[#FAF6F1] border-t border-[#f0ebe3] font-body">
          <h3 className="text-sm font-bold text-[#1a1714] mb-3 flex items-center gap-2">
            <CircleCheck size={14} className="text-[#7c5cfc]" aria-hidden />
            وقتی تموم شد، از خودت بپرس
          </h3>
          <ul className="space-y-1.5 text-sm text-[#4a4540] leading-relaxed list-disc ps-5">
            {brief.review.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </footer>
      </article>
    </div>
  );
}
