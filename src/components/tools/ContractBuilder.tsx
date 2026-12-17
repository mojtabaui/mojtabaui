"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { FileDown, Printer, RotateCcw } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import {
  EMPTY_CONTRACT,
  PROJECT_KINDS,
  buildContract,
  contractToText,
  money,
  parseNum,
  toFa,
  type ContractDoc,
  type ContractForm,
} from "@/lib/tools/contract";
import { downloadWord, escapeHtml, printDocument } from "@/lib/tools/doc-export";

const STORE = "melina-contract-v1";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";
const input = `w-full rounded-xl border border-[#e8e2d9] bg-white px-3.5 py-2.5 text-[15px] text-[#1a1714] placeholder:text-[#b5ada3] hover:border-[#cfc6ba] focus:border-[#7c5cfc] focus:outline-none focus:ring-2 focus:ring-[#7c5cfc]/20`;
const actionBtn = `inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors ${focus}`;

function docToHtml(d: ContractDoc) {
  const sections = d.sections
    .map(
      (s) =>
        `<h2>${escapeHtml(s.heading)}</h2>` +
        (s.items.length > 1
          ? `<ol style="list-style-type:persian">${s.items.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ol>`
          : `<p>${escapeHtml(s.items[0] ?? "")}</p>`),
    )
    .join("");
  const sigs = `<table style="margin-top:28pt"><tr>${d.signatures
    .map((s) => `<td style="height:80pt;width:50%"><b>${escapeHtml(s.label)}</b><br>${escapeHtml(s.name)}</td>`)
    .join("")}</tr></table>`;
  return `<h1>${escapeHtml(d.title)}</h1><p class="muted center">ساخته‌شده با قرارداد‌ساز مدرسه دیزاین ملینا (mojtabaui.ir)</p><p>${escapeHtml(d.intro)}</p>${sections}${sigs}`;
}

function Field({ label, hint, children, className = "" }: { label: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-bold text-[#1a1714]">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs leading-6 text-[#8a8279]">{hint}</span>}
    </label>
  );
}

function Group({ step, title, children }: { step: string; title: string; children: ReactNode }) {
  return (
    <fieldset className="rounded-3xl border border-[#e8e2d9] bg-white p-5 sm:p-6">
      <legend className="sr-only">{title}</legend>
      <p className="mb-4 flex items-center gap-2 text-base font-black text-[#1a1714]" aria-hidden>
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#f3efff] text-xs text-[#5b3fd4]">{step}</span>
        {title}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function Toggle({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#e8e2d9] p-4 hover:border-[#cfc6ba] sm:col-span-2">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#7c5cfc]" />
      <span>
        <span className="block text-sm font-bold text-[#1a1714]">{label}</span>
        <span className="block text-xs leading-6 text-[#8a8279]">{hint}</span>
      </span>
    </label>
  );
}

export default function ContractBuilder() {
  const [f, setF] = useState<ContractForm>(EMPTY_CONTRACT);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORE);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- خواندن پیش‌نویس ذخیره‌شده فقط در مرورگر ممکنه
      if (saved) setF({ ...EMPTY_CONTRACT, ...JSON.parse(saved) });
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORE, JSON.stringify(f));
  }, [f, loaded]);

  const set = <K extends keyof ContractForm>(k: K, v: ContractForm[K]) => setF((p) => ({ ...p, [k]: v }));
  const text = (k: keyof ContractForm) => ({
    value: String(f[k]),
    onChange: (e: { target: { value: string } }) => set(k, e.target.value as never),
  });

  const doc = useMemo(() => buildContract(f), [f]);
  const plain = useMemo(() => contractToText(doc), [doc]);
  const fee = parseNum(f.fee);
  const filename = `contract-${f.projectTitle.trim().replace(/\s+/g, "-") || "design"}`;

  function reset() {
    if (confirm("همهٔ فیلدها پاک بشن؟")) setF(EMPTY_CONTRACT);
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      {/* فرم */}
      <div className="space-y-5 font-body">
        <a href="#contract-preview" className={`flex min-h-11 items-center justify-center rounded-xl border border-[#e8e2d9] bg-white text-sm font-bold text-[#1a1714] lg:hidden ${focus}`}>
          پرش به پیش‌نمایش و دانلود
        </a>
        <Group step="۱" title="نوع پروژه">
          <div className="flex flex-wrap gap-2 sm:col-span-2" role="radiogroup" aria-label="نوع پروژه">
            {PROJECT_KINDS.map((k) => (
              <button
                key={k.id}
                type="button"
                role="radio"
                aria-checked={f.kind === k.id}
                onClick={() => setF((p) => ({ ...p, kind: k.id, deliverables: k.deliverables || p.deliverables }))}
                className={`min-h-11 rounded-full px-4 text-sm transition-colors ${focus} ${
                  f.kind === k.id ? "bg-[#1a1714] text-white" : "border border-[#e8e2d9] bg-white text-[#4a4540] hover:border-[#1a1714]"
                }`}
              >
                {k.label}
              </button>
            ))}
          </div>
          <Field label="عنوان پروژه">
            <input className={input} placeholder="مثلاً اپ رزرو نوبت کلینیک" {...text("projectTitle")} />
          </Field>
          <Field label="شهر و تاریخ قرارداد">
            <div className="flex gap-2">
              <input className={input} placeholder="تهران" {...text("city")} />
              <input className={input} placeholder="۱۴۰۵/۱۰/۰۱" {...text("date")} />
            </div>
          </Field>
          <Field label="توضیح کوتاه پروژه" className="sm:col-span-2">
            <textarea rows={2} className={input} placeholder="یک یا دو جمله دربارهٔ هدف پروژه" {...text("projectSummary")} />
          </Field>
          <Field label="تحویلی‌ها" hint="هر خط یک مورد. با انتخاب نوع پروژه پیشنهاد پر می‌شه؛ دقیقش کن." className="sm:col-span-2">
            <textarea rows={5} className={input} {...text("deliverables")} />
          </Field>
        </Group>

        <Group step="۲" title="طراح">
          <Field label="نام و نام خانوادگی">
            <input className={input} autoComplete="name" {...text("designerName")} />
          </Field>
          <Field label="کد ملی">
            <input className={input} inputMode="numeric" {...text("designerId")} />
          </Field>
          <Field label="تلفن">
            <input className={input} inputMode="tel" autoComplete="tel" {...text("designerPhone")} />
          </Field>
          <Field label="نشانی">
            <input className={input} {...text("designerAddress")} />
          </Field>
        </Group>

        <Group step="۳" title="کارفرما">
          <Field label="نام شخص یا شرکت">
            <input className={input} {...text("clientName")} />
          </Field>
          <Field label="نماینده (اگر شرکت است)">
            <input className={input} placeholder="اختیاری" {...text("clientRep")} />
          </Field>
          <Field label="کد ملی یا شناسهٔ ملی">
            <input className={input} inputMode="numeric" {...text("clientId")} />
          </Field>
          <Field label="تلفن">
            <input className={input} inputMode="tel" {...text("clientPhone")} />
          </Field>
          <Field label="نشانی" className="sm:col-span-2">
            <input className={input} {...text("clientAddress")} />
          </Field>
        </Group>

        <Group step="۴" title="زمان و پول">
          <Field label="تاریخ شروع">
            <input className={input} placeholder="۱۴۰۵/۱۰/۰۵" {...text("startDate")} />
          </Field>
          <Field label="مدت کار (روز کاری)">
            <input className={input} inputMode="numeric" {...text("durationDays")} />
          </Field>
          <Field label="مبلغ کل (تومان)" hint={fee ? `${money(fee)} تومان` : "اگه خالی بمونه، روی کاغذ جای خالی می‌مونه."}>
            <input className={input} inputMode="numeric" placeholder="۲۵۰۰۰۰۰۰" {...text("fee")} />
          </Field>
          <Field label="مهلت بازخورد کارفرما (روز)">
            <input className={input} inputMode="numeric" {...text("feedbackDays")} />
          </Field>
          <Field label="پیش‌پرداخت (درصد)" hint="معمولاً ۳۰ تا ۵۰ درصد.">
            <input className={input} inputMode="numeric" {...text("prepayPercent")} />
          </Field>
          <Field label="پرداخت میانی (درصد)" hint="باقی‌مانده پیش از تحویل نهایی.">
            <input className={input} inputMode="numeric" {...text("midPercent")} />
          </Field>
          <Field label="دورهای اصلاحات در هر مرحله">
            <input className={input} inputMode="numeric" {...text("revisions")} />
          </Field>
          <Field label="هزینهٔ هر دور اصلاحات اضافه (تومان)">
            <input className={input} inputMode="numeric" placeholder="اختیاری" {...text("extraRevisionFee")} />
          </Field>
          <Field label="جریمهٔ تأخیر طراح (درصد در روز)">
            <input className={input} inputMode="numeric" {...text("latePenaltyPercent")} />
          </Field>
        </Group>

        <Group step="۵" title="فایل‌ها و نمونه‌کار">
          <Toggle
            checked={f.sourceFiles}
            onChange={(v) => set("sourceFiles", v)}
            label="فایل لایه‌باز تحویل داده می‌شه"
            hint="اگه نه، فایل منبع رو می‌تونی جدا قیمت بدی."
          />
          <Toggle
            checked={f.portfolio}
            onChange={(v) => set("portfolio", v)}
            label="اجازهٔ نمایش در نمونه‌کار"
            hint="برای طراح خیلی مهمه؛ از اول بنویسش که بعداً بحث نشه."
          />
        </Group>
      </div>

      {/* پیش‌نمایش سند */}
      <div id="contract-preview" className="scroll-mt-24 lg:sticky lg:top-24">
        <div className="mb-3 flex flex-wrap gap-2 font-body">
          <button type="button" onClick={() => downloadWord(doc.title, docToHtml(doc), `${filename}.doc`)} className={`${actionBtn} bg-[#1a1714] text-white hover:bg-[#2f2924]`}>
            <FileDown size={16} aria-hidden /> دانلود Word
          </button>
          <button type="button" onClick={() => printDocument(doc.title, docToHtml(doc))} className={`${actionBtn} border border-[#e8e2d9] bg-white text-[#1a1714] hover:border-[#1a1714]`}>
            <Printer size={16} aria-hidden /> چاپ یا PDF
          </button>
          <CopyButton text={plain} label="کپی متن" className="min-h-11 rounded-xl px-4 font-bold" />
          <button type="button" onClick={reset} className={`${actionBtn} text-[#8a8279] hover:text-[#1a1714]`}>
            <RotateCcw size={15} aria-hidden /> از اول
          </button>
        </div>
        <p className="mb-3 font-body text-xs leading-6 text-[#8a8279]">
          همه‌چیز فقط در مرورگر خودت ذخیره می‌شه و جایی فرستاده نمی‌شه. فیلدهای خالی روی کاغذ جای خالی می‌مونن.
        </p>

        <article
          aria-label="پیش‌نمایش قرارداد"
          className="max-h-[78vh] overflow-y-auto rounded-3xl border border-[#e8e2d9] bg-white p-6 font-body text-[14px] leading-8 text-[#1a1714] shadow-[0_20px_60px_-30px_rgba(26,23,20,0.35)] sm:p-10"
        >
          <h2 className="text-center text-2xl font-black">{doc.title}</h2>
          <p className="mb-6 mt-1 text-center text-xs text-[#a09990]">پیش‌نمایش زنده</p>
          <p className="mb-5">{doc.intro}</p>
          {doc.sections.map((s) => (
            <section key={s.heading} className="mb-5">
              <h3 className="mb-1.5 text-[15px] font-black">{s.heading}</h3>
              {s.items.length > 1 ? (
                <ol className="list-[persian] space-y-1 ps-6 text-[#2f2924]">
                  {s.items.map((it, i) => (
                    <li key={i}>{it}</li>
                  ))}
                </ol>
              ) : (
                <p className="text-[#2f2924]">{s.items[0]}</p>
              )}
            </section>
          ))}
          <div className="mt-10 grid grid-cols-2 gap-4">
            {doc.signatures.map((s) => (
              <div key={s.label} className="h-28 rounded-2xl border border-dashed border-[#cfc6ba] p-4">
                <p className="text-sm font-bold">{s.label}</p>
                <p className="text-sm text-[#4a4540]">{s.name}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-[11px] text-[#a09990]">{toFa(doc.sections.length)} ماده · قرارداد‌ساز مدرسه دیزاین ملینا</p>
        </article>
      </div>
    </div>
  );
}
