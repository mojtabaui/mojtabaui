"use client";

import { useMemo, useState } from "react";
import { Eraser, FileText, Replace } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import { chip, faDigits, field } from "@/lib/tools/pack/fa";
import {
  RULES,
  SAMPLE,
  ZWNJ,
  fixText,
  naturalWords,
  toEnDigits,
  toFaDigits,
  type DigitMode,
  type RuleId,
} from "@/lib/tools/pack/persian-text";

const btn =
  "inline-flex items-center gap-1.5 rounded-lg border border-[#e8e2d9] bg-white px-3 py-1.5 text-sm font-body text-[#1a1714] hover:border-[#1a1714] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]";

/** خروجی با نیم‌فاصله‌های قابل‌دیدن: هر نیم‌فاصله یک خط بنفش باریک می‌شه */
function Visible({ text }: { text: string }) {
  const parts = text.split(ZWNJ);
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && (
            <span className="inline-block w-[3px] h-[1.1em] align-middle mx-px rounded-full bg-[#7c5cfc]" title="نیم‌فاصله" aria-label="نیم‌فاصله">
              {ZWNJ}
            </span>
          )}
        </span>
      ))}
    </>
  );
}

function TextFixer() {
  const [input, setInput] = useState(SAMPLE);
  const [on, setOn] = useState<Set<RuleId>>(() => new Set(RULES.filter((r) => r.defaultOn).map((r) => r.id)));
  const [digits, setDigits] = useState<DigitMode>("fa");
  const [show, setShow] = useState(true);

  const { text, stats } = useMemo(() => fixText(input, on, digits), [input, on, digits]);
  const total = Object.values(stats).reduce((a, b) => a + (b ?? 0), 0);

  const toggle = (id: RuleId) =>
    setOn((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="grid lg:grid-cols-[320px_1fr] gap-8 items-start">
      <fieldset className="rounded-3xl bg-white border border-[#e8e2d9] p-6 font-body lg:sticky lg:top-28">
        <legend className="sr-only">قاعده‌های اصلاح</legend>
        <p className="font-bold text-[#1a1714] mb-4">چی درست بشه؟</p>
        <ul className="space-y-3">
          {RULES.map((r) => (
            <li key={r.id}>
              <label className="flex gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={on.has(r.id)}
                  onChange={() => toggle(r.id)}
                  className="mt-1 w-4 h-4 shrink-0 accent-[#7c5cfc]"
                />
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-sm font-bold text-[#1a1714]">
                    {r.label}
                    {on.has(r.id) && !!stats[r.id] && (
                      <span className="rounded-full bg-[#efe9ff] text-[#5b3fd9] text-[11px] px-2 py-0.5 font-display">{faDigits(stats[r.id]!)}</span>
                    )}
                  </span>
                  <span className="block text-xs text-[#a09990] leading-relaxed mt-0.5">{r.hint}</span>
                </span>
              </label>
              {r.id === "digits" && on.has("digits") && (
                <div className="flex gap-2 mt-2 ms-7" role="radiogroup" aria-label="نوع رقم">
                  {(
                    [
                      ["fa", "همه فارسی ۱۲۳"],
                      ["en", "همه انگلیسی 123"],
                    ] as const
                  ).map(([id, label]) => (
                    <button key={id} type="button" role="radio" aria-checked={digits === id} onClick={() => setDigits(id)} className={chip(digits === id)}>
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </fieldset>

      <div className="min-w-0 space-y-6 font-body">
        <div className="rounded-3xl bg-white border border-[#e8e2d9] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <label htmlFor="fa-input" className="font-bold text-[#1a1714]">
              متن تو
            </label>
            <div className="flex gap-2">
              <button type="button" className={btn} onClick={() => setInput(SAMPLE)}>
                <FileText size={14} /> نمونه
              </button>
              <button type="button" className={btn} onClick={() => setInput("")}>
                <Eraser size={14} /> پاک کن
              </button>
            </div>
          </div>
          <textarea
            id="fa-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={7}
            dir="rtl"
            placeholder="متن رو این‌جا بچسبون…"
            className={`${field} !h-auto py-3 leading-loose resize-y`}
          />
        </div>

        <div className="rounded-3xl bg-white border border-[#e8e2d9] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <p className="font-bold text-[#1a1714]">
              متن درست‌شده
              <span className="ms-2 text-sm font-normal text-[#a09990]" aria-live="polite">
                {total ? `${faDigits(total)} تغییر` : "بدون تغییر"}
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              <label className="inline-flex items-center gap-2 text-sm text-[#4a4540] cursor-pointer">
                <input type="checkbox" checked={show} onChange={(e) => setShow(e.target.checked)} className="w-4 h-4 accent-[#7c5cfc]" />
                نیم‌فاصله‌ها رو نشون بده
              </label>
              <button type="button" className={btn} onClick={() => setInput(text)}>
                <Replace size={14} /> جایگزین متن بالا
              </button>
              <CopyButton text={text} label="کپی متن" />
            </div>
          </div>
          <div
            className="min-h-40 rounded-xl bg-[#FAF6F1] border border-[#e8e2d9] p-4 leading-[2.2] text-[#1a1714] whitespace-pre-wrap break-words"
            dir="rtl"
            aria-label="متن درست‌شده"
            role="textbox"
            aria-readonly
          >
            {show ? <Visible text={text} /> : text}
          </div>
          <p className="text-xs text-[#a09990] mt-3 leading-relaxed">
            متن فقط در مرورگر خودت پردازش می‌شه و جایی فرستاده نمی‌شه. نیم‌فاصله‌های بنفش موقع کپی، نیم‌فاصلهٔ واقعی (ZWNJ) هستن.
          </p>
        </div>
      </div>
    </div>
  );
}

function NumberTools() {
  const [raw, setRaw] = useState("1250000");
  const digits = toEnDigits(raw).replace(/[^\d]/g, "").replace(/^0+(?=\d)/, "");
  const tooLong = digits.length > 18;
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const toman = digits.length > 1 ? digits.slice(0, -1) : "0";
  const rows = digits
    ? [
        { label: "رقم فارسی با جداکننده", value: toFaDigits(grouped).replace(/,/g, "٬"), dir: "rtl" as const },
        { label: "رقم انگلیسی با جداکننده", value: grouped, dir: "ltr" as const },
        { label: "رقم فارسی ساده", value: toFaDigits(digits), dir: "rtl" as const },
        { label: "رقم انگلیسی ساده", value: digits, dir: "ltr" as const },
        ...(tooLong
          ? []
          : [
              { label: "به حروف", value: naturalWords(digits), dir: "rtl" as const },
              { label: "اگر ریال باشه، به تومان", value: `${naturalWords(toman)} تومان`, dir: "rtl" as const },
            ]),
      ]
    : [];

  return (
    <div className="max-w-3xl font-body">
      <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6 sm:p-8">
        <label htmlFor="num-input" className="font-bold text-sm text-[#1a1714] block mb-2">
          عدد (با رقم فارسی یا انگلیسی)
        </label>
        <input
          id="num-input"
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          inputMode="numeric"
          dir="ltr"
          className={`${field} font-display !h-14 !text-2xl font-bold`}
        />
        {tooLong && <p className="text-xs text-[#991b1b] mt-2">برای حروف، حداکثر ۱۸ رقم.</p>}

        <ul className="mt-6 divide-y divide-[#e8e2d9] border-y border-[#e8e2d9]">
          {rows.map((r) => (
            <li key={r.label} className="py-3 flex flex-wrap items-center justify-between gap-3">
              <span className="min-w-0">
                <span className="block text-xs text-[#a09990] mb-1">{r.label}</span>
                <span className="block text-[#1a1714] font-bold leading-loose break-words" dir={r.dir}>
                  {r.value}
                </span>
              </span>
              <CopyButton text={r.value} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function PersianText() {
  const [tab, setTab] = useState<"text" | "number">("text");
  return (
    <div>
      <div className="flex gap-2 mb-8" role="tablist" aria-label="بخش ابزار">
        {(
          [
            ["text", "ویراستار متن"],
            ["number", "عدد و حروف"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            onClick={() => setTab(id)}
            className={chip(tab === id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === "text" ? <TextFixer /> : <NumberTools />}
      </div>
    </div>
  );
}
