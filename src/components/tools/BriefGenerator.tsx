"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CircleCheck, Download, RefreshCw, TriangleAlert } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import {
  FIELDS,
  LEVEL_HINT,
  LEVEL_LABEL,
  briefToText,
  generateBrief,
  personaLine,
  randomSeed,
  type BriefLevel,
  type FieldId,
  type Persona,
} from "@/lib/tools/briefs";

const LEVELS: BriefLevel[] = ["easy", "medium", "hard"];
const PAGE = "https://mojtabaui.ir/tools/brief-generator";
const fa = (n: number) => String(n).replace(/\d/g, (x) => "۰۱۲۳۴۵۶۷۸۹"[+x]);

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";

function Section({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={className}>
      <h3 className="text-sm font-black text-[#1a1714] mb-3 flex items-center gap-2">
        <span className="w-1.5 h-4 rounded-full bg-[#7c5cfc]" aria-hidden />
        {title}
      </h3>
      {children}
    </section>
  );
}

function PersonaCard({ p, label }: { p: Persona; label: string }) {
  return (
    <div className="rounded-2xl border border-[#e8e2d9] bg-[#FAF6F1]/60 p-5">
      <p className="text-xs text-[#a09990] mb-1">{label}</p>
      <p className="font-bold text-lg leading-snug mb-1">{personaLine(p)}</p>
      <p className="text-[#4a4540] leading-relaxed mb-4">{p.context}</p>
      <div className="grid sm:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="font-bold mb-1.5">نیازها</p>
          <ul className="space-y-1 list-disc ps-5 text-[#4a4540] leading-relaxed">
            {p.needs.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold mb-1.5">دردسرها</p>
          <ul className="space-y-1 list-disc ps-5 text-[#4a4540] leading-relaxed">
            {p.pains.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-4 border-s-2 border-[#7c5cfc] ps-3 text-[#2e2a26] leading-relaxed">«{p.quote}»</p>
    </div>
  );
}

export default function BriefGenerator({
  initial,
}: {
  initial: { field: FieldId; level: BriefLevel; seed: number };
}) {
  const [field, setField] = useState<FieldId>(initial.field);
  const [level, setLevel] = useState<BriefLevel>(initial.level);
  const [seed, setSeed] = useState(initial.seed);
  const articleRef = useRef<HTMLElement>(null);

  const brief = useMemo(() => generateBrief(field, level, seed), [field, level, seed]);
  const link = `${PAGE}?f=${field}&l=${level}&s=${seed}`;
  const text = useMemo(() => briefToText(brief, link), [brief, link]);

  // آدرس صفحه همیشه همین بریف رو نشون می‌ده، تا با کپی آدرس هم قابل اشتراک باشه
  useEffect(() => {
    window.history.replaceState(null, "", `?f=${field}&l=${level}&s=${seed}`);
  }, [field, level, seed]);

  function download() {
    // BOM برای اینکه نوت‌پد ویندوز متن فارسی رو درست نشون بده
    const blob = new Blob(["﻿" + text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `brief-${field}-${level}-${seed}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function again() {
    setSeed(randomSeed());
  }

  const chip = (active: boolean) =>
    `px-3.5 py-2 rounded-full text-sm font-body transition-colors ${focus} ${
      active ? "bg-[#1a1714] text-white" : "bg-white text-[#4a4540] border border-[#e8e2d9] hover:border-[#1a1714]"
    }`;

  const actionBtn = `inline-flex items-center gap-1.5 rounded-lg border border-[#e8e2d9] bg-white px-3 py-1.5 text-sm font-body text-[#1a1714] hover:border-[#1a1714] transition-colors ${focus}`;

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
          <p className="font-body text-xs text-[#6b6560] mt-2.5">{LEVEL_HINT[level]}</p>
        </div>

        <button
          type="button"
          onClick={again}
          className={`w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1a1714] text-white font-body font-bold px-5 py-3.5 hover:bg-[#2e2a26] transition-colors ${focus}`}
        >
          <RefreshCw size={16} />
          بریف جدید
        </button>
      </div>

      {/* ── بریف ── */}
      <article ref={articleRef} className="scroll-mt-[calc(var(--nav-h)+1rem)] rounded-3xl bg-white border border-[#e8e2d9] overflow-hidden min-w-0" aria-live="polite">
        <header className="px-5 sm:px-6 md:px-10 pt-8 pb-6 border-b border-[#f0ebe3]">
          <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
            <span className="inline-flex items-center gap-2 font-body text-xs flex-wrap">
              <span className="rounded-full bg-[#7c5cfc]/10 text-[#5b3fd9] font-bold px-3 py-1">{brief.field.label}</span>
              <span className="rounded-full bg-[#FAF6F1] text-[#6b6560] px-3 py-1">سطح {LEVEL_LABEL[brief.level]}</span>
              <span className="rounded-full bg-[#FAF6F1] text-[#6b6560] px-3 py-1">زمان: {brief.deadline}</span>
            </span>
            <span className="flex gap-2 flex-wrap">
              <CopyButton text={link} label="کپی لینک" />
              <CopyButton text={text} label="کپی بریف" />
              <button type="button" onClick={download} className={actionBtn}>
                <Download size={14} />
                دانلود متن
              </button>
            </span>
          </div>
          <p className="font-body text-sm text-[#a09990] mb-1">بریف پروژه</p>
          <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] leading-snug mb-3">{brief.title}</h2>
          <p className="font-body text-lg text-[#4a4540] leading-relaxed">
            <strong className="text-[#1a1714]">{brief.client}</strong>، {brief.about}.
          </p>
        </header>

        <div className="px-5 sm:px-6 md:px-10 py-8 space-y-9 font-body text-[#1a1714]">
          <div className="grid md:grid-cols-2 gap-8">
            <Section title="پیش‌زمینه">
              <p className="leading-loose text-[#2e2a26]">{brief.background}</p>
            </Section>
            <Section title="مسئله">
              <p className="leading-loose text-[#2e2a26]">{brief.problem}</p>
            </Section>
          </div>

          <Section title="هدف‌ها و معیار موفقیت">
            <ul className="space-y-3">
              {brief.goals.map((g) => (
                <li key={g.goal} className="rounded-2xl border border-[#f0ebe3] p-4">
                  <p className="font-bold leading-relaxed">{g.goal}</p>
                  <p className="text-sm text-[#6b6560] leading-relaxed mt-1">
                    <span className="text-[#5b3fd9] font-bold">سنجش: </span>
                    {g.metric}
                  </p>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="مخاطب">
            {brief.audienceNote && (
              <p className="mb-4 rounded-2xl bg-[#7c5cfc]/[0.06] border border-[#7c5cfc]/20 p-4 text-[15px] leading-relaxed text-[#2e2a26]">
                {brief.audienceNote}
              </p>
            )}
            <div className="space-y-4">
              <PersonaCard p={brief.persona} label="مخاطب اصلی" />
              {brief.secondary && <PersonaCard p={brief.secondary} label="مخاطب دوم" />}
            </div>
            <p className="mt-4 leading-relaxed">
              <span className="text-[#6b6560]">لحن و حس: </span>
              <strong className="font-bold">{brief.tone}</strong>
            </p>
          </Section>

          <Section title="تحویلی‌ها">
            <ol className="space-y-2.5">
              {brief.deliverables.map((d, i) => (
                <li key={d} className="flex gap-3 leading-relaxed">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-[#1a1714] text-white text-xs flex items-center justify-center mt-0.5">
                    {fa(i + 1)}
                  </span>
                  {d}
                </li>
              ))}
            </ol>
            <div className="mt-5 rounded-2xl bg-[#FAF6F1] p-4">
              <p className="text-xs font-bold text-[#6b6560] mb-2">مشخصات فنی</p>
              <ul className="space-y-1.5 list-disc ps-5 text-sm leading-relaxed text-[#2e2a26]">
                {brief.specs.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </Section>

          <Section title="محدودیت‌ها">
            <ul className="space-y-2 list-disc ps-5 leading-relaxed text-[#2e2a26]">
              {brief.constraints.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Section>

          <Section title="برای بررسی و الهام">
            <ul className="space-y-2 list-disc ps-5 leading-relaxed text-[#2e2a26]">
              {brief.references.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Section>

          <div className="grid md:grid-cols-2 gap-8">
            <Section title="مسیر پیشنهادی">
              <ol className="space-y-2.5 text-[#2e2a26]">
                {brief.process.map((s, i) => (
                  <li key={s} className="flex gap-3 leading-relaxed text-[15px]">
                    <span className="shrink-0 text-[#7c5cfc] font-bold w-4">{fa(i + 1)}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </Section>
            <Section title={`زمان‌بندی (${brief.deadline})`}>
              <ol className="border-s border-[#e8e2d9] ms-1.5 space-y-4">
                {brief.timeline.map(([when, what]) => (
                  <li key={when} className="relative ps-5">
                    <span className="absolute -start-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#1a1714]" aria-hidden />
                    <p className="text-sm font-bold">{when}</p>
                    <p className="text-[15px] text-[#4a4540] leading-relaxed">{what}</p>
                  </li>
                ))}
              </ol>
            </Section>
          </div>

          {brief.twist && (
            <section className="rounded-2xl border border-[#E0261C]/25 bg-[#E0261C]/[0.04] p-5">
              <h3 className="text-sm font-black text-[#c21f16] mb-2 flex items-center gap-2">
                <TriangleAlert size={15} aria-hidden />
                چالش وسط کار
              </h3>
              <p className="leading-loose">{brief.twist}</p>
            </section>
          )}
        </div>

        <footer className="px-5 sm:px-6 md:px-10 py-7 bg-[#FAF6F1] border-t border-[#f0ebe3] font-body">
          <h3 className="text-sm font-bold text-[#1a1714] mb-3 flex items-center gap-2">
            <CircleCheck size={14} className="text-[#7c5cfc]" aria-hidden />
            چیزهایی که بازبین نگاه می‌کنه
          </h3>
          <ul className="space-y-1.5 text-sm text-[#4a4540] leading-relaxed list-disc ps-5">
            {brief.review.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <div className="mt-6 pt-5 border-t border-[#e8e2d9] flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#6b6560] leading-relaxed">
              مشتری و اسم‌ها خیالی‌ان. در نمونه‌کار بنویس پروژهٔ تمرینی (Concept) بوده.
            </p>
            <button
              type="button"
              onClick={() => {
                again();
                articleRef.current?.scrollIntoView({ block: "start" });
              }}
              className={`inline-flex items-center gap-2 rounded-xl bg-[#1a1714] text-white font-bold text-sm px-4 py-2.5 hover:bg-[#2e2a26] transition-colors ${focus}`}
            >
              <RefreshCw size={14} />
              یک بریف دیگه
            </button>
          </div>
        </footer>
      </article>
    </div>
  );
}
