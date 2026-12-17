"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, FileDown, Printer, RotateCcw, Save, Send } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import {
  BRIEF_TYPES,
  STEPS,
  briefSections,
  briefToText,
  isAnswered,
  visibleQuestions,
  type Answers,
  type BriefType,
  type Question,
} from "@/lib/tools/client-brief";
import { downloadWord, escapeHtml, printDocument } from "@/lib/tools/doc-export";

const STORE = "melina-client-brief-v1";
const PAGE = "https://mojtabaui.ir/tools/client-brief";
const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";
const input = "w-full rounded-xl border bg-white px-3.5 py-2.5 text-[15px] text-[#1a1714] placeholder:text-[#b5ada3] focus:border-[#7c5cfc] focus:outline-none focus:ring-2 focus:ring-[#7c5cfc]/20";
const btn = `inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors ${focus}`;

type State = { type: BriefType; answers: Answers };
const EMPTY: State = { type: "ui", answers: {} };

function QuestionField({ q, value, onChange, error }: { q: Question; value: Answers[string] | undefined; onChange: (v: string | string[]) => void; error: boolean }) {
  const id = `q-${q.id}`;
  const border = error ? "border-[#dc2626]" : "border-[#e8e2d9] hover:border-[#cfc6ba]";
  const describedBy = [q.hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;

  const head = (
    <>
      <span className="mb-1.5 block text-[15px] font-bold text-[#1a1714]">
        {q.label}
        {q.required && <span className="ms-1 text-[#7c5cfc]" aria-hidden>*</span>}
      </span>
      {q.hint && (
        <span id={`${id}-hint`} className="mb-2 block text-xs leading-6 text-[#8a8279]">
          {q.hint}
        </span>
      )}
    </>
  );
  const err = error && (
    <span id={`${id}-err`} className="mt-1.5 block text-xs font-bold text-[#dc2626]">
      این سؤال لازمه.
    </span>
  );

  if (q.kind === "choice" || q.kind === "multi") {
    const list = Array.isArray(value) ? value : value ? [value] : [];
    return (
      <fieldset aria-describedby={describedBy}>
        <legend className="contents">{head}</legend>
        <div className="flex flex-wrap gap-2">
          {q.options!.map((o) => {
            const on = list.includes(o);
            return (
              <button
                key={o}
                type="button"
                role={q.kind === "choice" ? "radio" : "checkbox"}
                aria-checked={on}
                onClick={() => (q.kind === "choice" ? onChange(o) : onChange(on ? list.filter((x) => x !== o) : [...list, o]))}
                className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm transition-colors ${focus} ${
                  on ? "bg-[#1a1714] text-white" : "border border-[#e8e2d9] bg-white text-[#4a4540] hover:border-[#1a1714]"
                }`}
              >
                {on && <Check size={14} aria-hidden />}
                {o}
              </button>
            );
          })}
        </div>
        {err}
      </fieldset>
    );
  }

  return (
    <label htmlFor={id} className="block">
      {head}
      {q.kind === "long" ? (
        <textarea id={id} rows={3} className={`${input} ${border}`} placeholder={q.placeholder} value={(value as string) ?? ""} aria-invalid={error || undefined} aria-describedby={describedBy} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input id={id} className={`${input} ${border}`} placeholder={q.placeholder} value={(value as string) ?? ""} aria-invalid={error || undefined} aria-describedby={describedBy} onChange={(e) => onChange(e.target.value)} />
      )}
      {err}
    </label>
  );
}

export default function ClientBrief() {
  const [s, setS] = useState<State>(EMPTY);
  const [step, setStep] = useState(0); // ۰ = نوع پروژه، آخر = مرور
  const [loaded, setLoaded] = useState(false);
  const [tried, setTried] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORE);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- پیش‌نویس فقط در مرورگر خوانده می‌شه
      if (saved) setS({ ...EMPTY, ...JSON.parse(saved) });
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) localStorage.setItem(STORE, JSON.stringify(s));
  }, [s, loaded]);

  const total = STEPS.length + 2;
  const isReview = step === total - 1;
  const current = step > 0 && !isReview ? STEPS[step - 1] : null;
  const questions = current ? visibleQuestions(current, s.type) : [];
  const missing = questions.filter((q) => q.required && !isAnswered(s.answers[q.id]));

  const sections = useMemo(() => briefSections(s.type, s.answers), [s]);
  const text = useMemo(() => briefToText(s.type, s.answers), [s]);
  const typeLabel = BRIEF_TYPES.find((t) => t.id === s.type)?.label ?? "";
  const title = `بریف پروژهٔ ${typeLabel}${s.answers.company ? ` · ${s.answers.company}` : ""}`;

  function go(n: number) {
    setTried(false);
    setStep(n);
    top.current?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  function next() {
    if (missing.length) {
      setTried(true);
      document.getElementById(`q-${missing[0].id}`)?.focus();
      return;
    }
    go(step + 1);
  }

  const html = () =>
    `<h1>${escapeHtml(title)}</h1><p class="muted center">فرم بریف کارفرما · مدرسه دیزاین ملینا (mojtabaui.ir)</p>` +
    sections
      .map(
        (sec) =>
          `<h2>${escapeHtml(sec.title)}</h2><table>${sec.rows
            .map((r) => `<tr><td style="width:38%"><b>${escapeHtml(r.label)}</b></td><td>${escapeHtml(r.value).replace(/\n/g, "<br>")}</td></tr>`)
            .join("")}</table>`,
      )
      .join("");

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, text });
        return;
      } catch {
        return;
      }
    }
    window.open(`https://t.me/share/url?url=${encodeURIComponent(PAGE)}&text=${encodeURIComponent(text.slice(0, 3500))}`, "_blank", "noopener");
  }

  return (
    <div ref={top} className="mx-auto max-w-3xl scroll-mt-28 font-body">
      {/* پیشرفت */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-bold text-[#1a1714]">{isReview ? "مرور و دریافت بریف" : current ? current.title : "نوع پروژه"}</span>
          <span className="text-[#8a8279]">
            مرحلهٔ {toFa(step + 1)} از {toFa(total)}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[#ece6dd]" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step + 1} aria-label="پیشرفت فرم">
          <div className="h-full rounded-full bg-[#7c5cfc] transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${((step + 1) / total) * 100}%` }} />
        </div>
      </div>

      <div className="rounded-3xl border border-[#e8e2d9] bg-white p-5 sm:p-8">
        {step === 0 && (
          <>
            <h2 className="mb-2 text-xl font-black text-[#1a1714]">پروژه از چه نوعیه؟</h2>
            <p className="mb-6 leading-8 text-[#4a4540]">
              سؤال‌ها بر اساس نوع پروژه تنظیم می‌شن. حدود ۱۰ دقیقه وقت می‌بره و هر جا خواستید می‌تونید ببندید؛ جواب‌ها در همین مرورگر می‌مونه.
            </p>
            <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="نوع پروژه">
              {BRIEF_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={s.type === t.id}
                  onClick={() => setS((p) => ({ ...p, type: t.id }))}
                  className={`flex min-h-14 items-center justify-between rounded-2xl border px-5 text-start text-[15px] font-bold transition-colors ${focus} ${
                    s.type === t.id ? "border-[#1a1714] bg-[#1a1714] text-white" : "border-[#e8e2d9] text-[#1a1714] hover:border-[#1a1714]"
                  }`}
                >
                  {t.label}
                  {s.type === t.id && <Check size={18} aria-hidden />}
                </button>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-2 rounded-2xl bg-[#f3efff] p-4 text-sm leading-7 text-[#3d2a99]">
              <span className="flex-1">طراح هستید؟ لینک این فرم رو برای کارفرما بفرستید تا خودش پر کنه و خروجی رو براتون بفرسته.</span>
              <CopyButton text={PAGE} label="کپی لینک فرم" className="min-h-11" />
            </div>
          </>
        )}

        {current && (
          <>
            <h2 className="mb-2 text-xl font-black text-[#1a1714]">{current.title}</h2>
            <p className="mb-7 leading-8 text-[#4a4540]">{current.intro}</p>
            <div className="space-y-7">
              {questions.map((q) => (
                <QuestionField
                  key={q.id}
                  q={q}
                  value={s.answers[q.id]}
                  error={tried && q.required === true && !isAnswered(s.answers[q.id])}
                  onChange={(v) => setS((p) => ({ ...p, answers: { ...p.answers, [q.id]: v } }))}
                />
              ))}
            </div>
          </>
        )}

        {isReview && (
          <>
            <h2 className="mb-2 text-xl font-black text-[#1a1714]">{title}</h2>
            <p className="mb-6 leading-8 text-[#4a4540]">بریف آماده‌ست. فایلش رو بگیرید یا مستقیم برای طراح بفرستید.</p>
            <div className="mb-8 flex flex-wrap gap-2">
              <button type="button" onClick={() => downloadWord(title, html(), "brief.doc")} className={`${btn} bg-[#1a1714] text-white hover:bg-[#2f2924]`}>
                <FileDown size={16} aria-hidden /> دانلود Word
              </button>
              <button type="button" onClick={() => printDocument(title, html())} className={`${btn} border border-[#e8e2d9] text-[#1a1714] hover:border-[#1a1714]`}>
                <Printer size={16} aria-hidden /> چاپ یا PDF
              </button>
              <button type="button" onClick={share} className={`${btn} border border-[#e8e2d9] text-[#1a1714] hover:border-[#1a1714]`}>
                <Send size={16} aria-hidden /> ارسال
              </button>
              <CopyButton text={text} label="کپی متن" className="min-h-11 rounded-xl px-4 font-bold" />
            </div>
            <div className="space-y-6">
              {sections.map((sec) => (
                <section key={sec.title}>
                  <h3 className="mb-2 flex items-center gap-2 text-sm font-black text-[#1a1714]">
                    <span className="h-4 w-1.5 rounded-full bg-[#7c5cfc]" aria-hidden />
                    {sec.title}
                  </h3>
                  <dl className="divide-y divide-[#f0ebe3] rounded-2xl border border-[#e8e2d9]">
                    {sec.rows.map((r) => (
                      <div key={r.label} className="grid gap-1 p-4 sm:grid-cols-[38%_1fr] sm:gap-4">
                        <dt className="text-sm text-[#8a8279]">{r.label}</dt>
                        <dd className="whitespace-pre-line text-[15px] leading-7 text-[#1a1714]">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>
          </>
        )}

        {/* ناوبری */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0ebe3] pt-6">
          {step > 0 ? (
            <button type="button" onClick={() => go(step - 1)} className={`${btn} text-[#4a4540] hover:text-[#1a1714]`}>
              <ArrowRight size={16} aria-hidden /> قبلی
            </button>
          ) : (
            <span />
          )}
          {isReview ? (
            <button
              type="button"
              onClick={() => {
                if (confirm("همهٔ جواب‌ها پاک بشن و فرم از اول شروع بشه؟")) {
                  setS(EMPTY);
                  go(0);
                }
              }}
              className={`${btn} text-[#8a8279] hover:text-[#1a1714]`}
            >
              <RotateCcw size={15} aria-hidden /> بریف جدید
            </button>
          ) : (
            <button type="button" onClick={next} className={`${btn} bg-[#7c5cfc] text-white hover:bg-[#6a4bf0]`}>
              {step === total - 2 ? "دیدن بریف" : "بعدی"} <ArrowLeft size={16} aria-hidden />
            </button>
          )}
        </div>
        {tried && missing.length > 0 && (
          <p role="alert" className="mt-3 text-sm font-bold text-[#dc2626]">
            {toFa(missing.length)} سؤال ضروری بی‌جواب مونده.
          </p>
        )}
      </div>

      {step > 0 && !isReview && (
        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-[#8a8279]">
          <Save size={13} aria-hidden /> جواب‌ها خودکار در همین مرورگر ذخیره می‌شه.
        </p>
      )}
    </div>
  );
}
