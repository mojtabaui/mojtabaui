"use client";

import { useMemo, useState } from "react";
import { Lightbulb, PencilLine, RotateCcw, Search, Sparkles, Target } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import type { DesignPrompt, PromptCategory, PromptModel } from "@/lib/tools/prompts";

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

/** جستجو بدون حساسیت به ی/ک عربی، نیم‌فاصله و بزرگی حروف لاتین */
const norm = (s: string) =>
  s
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[‌‏]/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase();

const VAR_RE = /(\[[^\]]+\])/g;

/** جاهای خالیِ [کروشه‌دار] یکتا، به ترتیب اولین حضور */
function variablesOf(text: string) {
  return [...new Set(text.match(VAR_RE) ?? [])];
}

function fill(text: string, values: Record<string, string>) {
  return text.replace(VAR_RE, (m) => values[m]?.trim() || m);
}

/** جاهای خالی رنگی؛ اگه کاربر پرش کرده باشه، مقدار خودش سبز نشون داده می‌شه */
function Highlighted({ text, values }: { text: string; values: Record<string, string> }) {
  const parts = text.split(VAR_RE);
  return (
    <>
      {parts.map((p, i) => {
        if (!p.startsWith("[")) return <span key={i}>{p}</span>;
        const v = values[p]?.trim();
        return v ? (
          <mark key={i} className="bg-[#16a34a]/12 text-[#166534] rounded px-1">
            {v}
          </mark>
        ) : (
          <mark key={i} className="bg-[#7c5cfc]/12 text-[#5b3fd9] rounded px-1">
            {p}
          </mark>
        );
      })}
    </>
  );
}

function PromptCard({ p, categoryLabel }: { p: DesignPrompt; categoryLabel?: string }) {
  const vars = useMemo(() => variablesOf(p.text), [p.text]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(false);
  const filled = Object.values(values).filter((v) => v.trim()).length;
  // پرامپت‌های تصویر و ابزارهای ساخت رابط انگلیسی‌ان و چپ‌به‌راست نمایش داده می‌شن
  const ltr = /^[A-Za-z[]/.test(p.text.trim());

  return (
    <article id={p.id} className="rounded-3xl bg-white border border-[#e8e2d9] p-6 flex flex-col scroll-mt-56">
      <div className="flex items-start justify-between gap-4 mb-2">
        <div className="min-w-0">
          <p className="text-[11px] font-body text-[#7c5cfc] font-bold mb-1">{categoryLabel}</p>
          <h3 className="font-body font-black text-lg text-[#1a1714] leading-snug">{p.title}</h3>
        </div>
        <CopyButton text={fill(p.text, values)} label={filled ? "کپی نسخهٔ پرشده" : "کپی"} className="shrink-0" />
      </div>
      <p className="font-body text-sm text-[#6b6560] mb-3">{p.when}</p>
      {p.models && p.models.length > 0 && (
        <ul className="flex flex-wrap gap-1.5 mb-4" aria-label="ابزارهای پیشنهادی">
          {p.models.map((m) => (
            <li key={m} className="font-display text-[11px] text-[#4a4540] bg-[#f3eee7] rounded-md px-2 py-0.5" dir="ltr">
              {m}
            </li>
          ))}
        </ul>
      )}

      <pre
        dir={ltr ? "ltr" : "rtl"}
        className={`whitespace-pre-wrap font-body text-[15px] leading-[2] text-[#2e2a26] bg-[#FAF6F1] rounded-2xl p-4 ${ltr ? "text-left" : ""}`}
      >
        <Highlighted text={p.text} values={values} />
      </pre>

      {vars.length > 0 && (
        <div className="mt-3">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="inline-flex items-center gap-1.5 font-body text-sm font-bold text-[#5b3fd9] hover:text-[#1a1714] transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
          >
            <PencilLine size={15} aria-hidden />
            {open ? "بستن فرم" : `جاهای خالی رو همین‌جا پر کن (${toFa(vars.length)})`}
            {!open && filled > 0 && <span className="text-[#166534]">· {toFa(filled)} پر شده</span>}
          </button>
          {open && (
            <div className="mt-3 space-y-3 rounded-2xl border border-[#e8e2d9] p-4">
              {vars.map((v) => (
                <label key={v} className="block font-body text-sm">
                  <span className="block text-[#4a4540] mb-1" dir="auto">
                    {v.slice(1, -1)}
                  </span>
                  <input
                    dir="auto"
                    value={values[v] ?? ""}
                    onChange={(e) => setValues((s) => ({ ...s, [v]: e.target.value }))}
                    className="w-full rounded-xl border border-[#e8e2d9] bg-white px-3 py-2 text-[#1a1714] focus:outline-none focus:border-[#7c5cfc]"
                  />
                </label>
              ))}
              <div className="flex flex-wrap gap-2 pt-1">
                <CopyButton text={fill(p.text, values)} label="کپی نسخهٔ پرشده" />
                <button
                  type="button"
                  onClick={() => setValues({})}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-body text-[#6b6560] hover:text-[#1a1714] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                >
                  <RotateCcw size={14} aria-hidden />
                  پاک کردن
                </button>
              </div>
              <p className="text-xs text-[#6b6560] leading-relaxed">جاهایی که خالی بذاری با همون کروشه کپی می‌شن. چیزی ذخیره یا فرستاده نمی‌شه.</p>
            </div>
          )}
        </div>
      )}

      {(p.output || p.why || p.tip) && (
        <dl className="mt-4 space-y-2.5 font-body text-sm text-[#4a4540] leading-relaxed">
          {p.output && (
            <div className="flex gap-2">
              <dt className="shrink-0 mt-0.5">
                <Target size={16} className="text-[#1d6b45]" aria-hidden />
                <span className="sr-only">خروجی</span>
              </dt>
              <dd>
                <span className="font-bold text-[#1a1714]">چی تحویل می‌گیری: </span>
                {p.output}
              </dd>
            </div>
          )}
          {p.why && (
            <div className="flex gap-2">
              <dt className="shrink-0 mt-0.5">
                <Sparkles size={16} className="text-[#7c5cfc]" aria-hidden />
                <span className="sr-only">چرا</span>
              </dt>
              <dd>
                <span className="font-bold text-[#1a1714]">چرا جواب می‌ده: </span>
                {p.why}
              </dd>
            </div>
          )}
          {p.tip && (
            <div className="flex gap-2">
              <dt className="shrink-0 mt-0.5">
                <Lightbulb size={16} className="text-[#d97706]" aria-hidden />
                <span className="sr-only">نکته</span>
              </dt>
              <dd>{p.tip}</dd>
            </div>
          )}
        </dl>
      )}
    </article>
  );
}

export default function PromptLibrary({
  prompts,
  categories,
  models,
}: {
  prompts: DesignPrompt[];
  categories: { id: PromptCategory; label: string; desc: string }[];
  models: PromptModel[];
}) {
  const [cat, setCat] = useState<PromptCategory | "all">("all");
  const [model, setModel] = useState<PromptModel | "all">("all");
  const [q, setQ] = useState("");

  // متن قابل جستجوی هر پرامپت یک بار ساخته می‌شه
  const index = useMemo(
    () => prompts.map((p) => norm([p.title, p.when, p.text, p.output, p.why, p.tip, ...(p.models ?? [])].join(" "))),
    [prompts],
  );

  const shown = useMemo(() => {
    const words = norm(q.trim()).split(" ").filter(Boolean);
    return prompts.filter(
      (p, i) =>
        (cat === "all" || p.category === cat) &&
        (model === "all" || p.models?.includes(model)) &&
        words.every((w) => index[i].includes(w)),
    );
  }, [prompts, index, cat, model, q]);

  const countIn = (c: PromptCategory) => prompts.filter((p) => p.category === c).length;
  const label = (c: PromptCategory) => categories.find((x) => x.id === c)?.label;
  const activeCat = categories.find((c) => c.id === cat);

  const chip = (active: boolean) =>
    `shrink-0 px-3.5 py-2 rounded-full text-sm font-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${
      active ? "bg-[#1a1714] text-white" : "bg-white text-[#4a4540] border border-[#e8e2d9] hover:border-[#1a1714]"
    }`;
  const small = (active: boolean) =>
    `shrink-0 px-2.5 py-1 rounded-lg text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${
      active ? "bg-[#1a1714] text-white" : "text-[#4a4540] hover:bg-white"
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
            placeholder="جستجو: پرسونا، پیام خطا، ماکاپ، Lovable…"
            className="w-full rounded-2xl border border-[#e8e2d9] bg-white ps-11 pe-4 py-3 font-body text-base focus:outline-none focus:border-[#7c5cfc]"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto lg:flex-wrap pb-1" role="group" aria-label="دسته‌بندی">
          <button type="button" onClick={() => setCat("all")} aria-pressed={cat === "all"} className={chip(cat === "all")}>
            همه <span className="opacity-60">{toFa(prompts.length)}</span>
          </button>
          {categories.map((c) => (
            <button key={c.id} type="button" onClick={() => setCat(c.id)} aria-pressed={cat === c.id} title={c.desc} className={chip(cat === c.id)}>
              {c.label} <span className="opacity-60">{toFa(countIn(c.id))}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 mt-2 overflow-x-auto pb-1" role="group" aria-label="ابزار">
          <span className="font-body text-xs text-[#6b6560] shrink-0 me-1">ابزار:</span>
          <button type="button" onClick={() => setModel("all")} aria-pressed={model === "all"} className={`${small(model === "all")} font-body`}>
            همه
          </button>
          {models.map((m) => (
            <button key={m} type="button" onClick={() => setModel(m)} aria-pressed={model === m} className={`${small(model === m)} font-display`} dir="ltr">
              {m}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm font-body text-[#6b6560] mb-4" aria-live="polite">
        {toFa(shown.length)} پرامپت
        {activeCat && <span> · {activeCat.desc}</span>}
      </p>

      {shown.length === 0 && (
        <div className="rounded-3xl border border-dashed border-[#d8d0c4] p-10 text-center font-body text-[#6b6560]">
          <p className="mb-4">با این فیلترها پرامپتی پیدا نشد.</p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setCat("all");
              setModel("all");
            }}
            className="rounded-lg bg-[#1a1714] text-white px-4 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
          >
            پاک کردن فیلترها
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        {shown.map((p) => (
          <PromptCard key={p.id} p={p} categoryLabel={label(p.category)} />
        ))}
      </div>
    </div>
  );
}
