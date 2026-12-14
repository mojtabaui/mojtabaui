"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpDown, Check, X } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import { contrast, parseHex } from "@/lib/tools/color";
import { CHECKS, TARGETS, closestPassing, shownRatio } from "@/lib/tools/pack/contrast";
import { chip, faNum, field } from "@/lib/tools/pack/fa";

const norm = (hex: string) => {
  const rgb = parseHex(hex);
  return rgb ? "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase() : null;
};

function ColorField({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (hex: string) => void }) {
  const [draft, setDraft] = useState(value);
  const [seen, setSeen] = useState(value);
  // وقتی رنگ از بیرون عوض می‌شه (جابه‌جایی یا پیشنهاد)، متن فیلد هم همراهش بیاد
  if (seen !== value) {
    setSeen(value);
    if (norm(draft) !== value) setDraft(value);
  }
  const invalid = norm(draft) === null;

  return (
    <div>
      <label htmlFor={id} className="font-bold text-sm text-[#1a1714] block mb-2">
        {label}
      </label>
      <div className="flex gap-2 items-center">
        <input
          type="color"
          value={value.toLowerCase()}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          className="w-11 h-11 shrink-0 rounded-xl border border-[#e8e2d9] bg-white p-1 cursor-pointer"
          aria-label={`${label}، انتخاب از پالت`}
        />
        <input
          id={id}
          type="text"
          value={draft}
          spellCheck={false}
          onChange={(e) => {
            setDraft(e.target.value);
            const h = norm(e.target.value);
            if (h) onChange(h);
          }}
          onBlur={() => setDraft(value)}
          aria-invalid={invalid}
          className={`${field} font-display uppercase ${invalid ? "border-[#dc2626]" : ""}`}
          dir="ltr"
        />
      </div>
    </div>
  );
}

export default function ContrastChecker({ initial }: { initial: { fg: string; bg: string } }) {
  const [fg, setFg] = useState(initial.fg);
  const [bg, setBg] = useState(initial.bg);
  const [target, setTarget] = useState<number>(4.5);

  const ratio = contrast(fg, bg);
  const suggestion = useMemo(() => (ratio >= target ? null : closestPassing(fg, bg, target)), [fg, bg, target, ratio]);

  // آدرس صفحه همراه رنگ‌ها عوض می‌شه تا بشه لینکش رو فرستاد
  useEffect(() => {
    const url = `${location.pathname}?fg=${fg.slice(1)}&bg=${bg.slice(1)}`;
    history.replaceState(history.state, "", url);
  }, [fg, bg]);

  return (
    <div className="grid lg:grid-cols-[360px_1fr] gap-8 items-start">
      <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6 font-body lg:sticky lg:top-28">
        <ColorField id="fg" label="رنگ متن" value={fg} onChange={setFg} />
        <div className="flex justify-center my-3">
          <button
            type="button"
            onClick={() => {
              setFg(bg);
              setBg(fg);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e8e2d9] px-3 py-1.5 text-sm text-[#4a4540] hover:border-[#1a1714] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
          >
            <ArrowUpDown size={14} />
            جابه‌جا کن
          </button>
        </div>
        <ColorField id="bg" label="رنگ پس‌زمینه" value={bg} onChange={setBg} />

        <div className="mt-8 pt-6 border-t border-[#e8e2d9] text-center">
          <p className="text-sm text-[#4a4540] mb-1">نسبت کنتراست</p>
          <p className="font-display font-black text-5xl text-[#1a1714]" dir="ltr">
            {shownRatio(ratio)}
            <span className="text-2xl text-[#a09990]">:1</span>
          </p>
        </div>

        <ul className="mt-6 space-y-2">
          {CHECKS.map((c) => {
            const ok = ratio >= c.min;
            return (
              <li key={c.id} className="flex items-center justify-between gap-3 rounded-xl bg-[#FAF6F1] px-3 py-2.5">
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-[#1a1714]">{c.label}</span>
                  <span className="block text-xs text-[#a09990]">
                    حداقل {faNum(c.min)} · {c.note}
                  </span>
                </span>
                <span
                  className={`shrink-0 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                    ok ? "bg-[#dcfce7] text-[#166534]" : "bg-[#fee2e2] text-[#991b1b]"
                  }`}
                >
                  {ok ? <Check size={12} /> : <X size={12} />}
                  {ok ? "قبول" : "رد"}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="min-w-0 space-y-6">
        <div className="rounded-3xl border border-[#e8e2d9] p-6 sm:p-10 font-body" style={{ background: bg, color: fg }}>
          <p className="text-xs font-display tracking-[0.2em] uppercase mb-4 opacity-100">PREVIEW</p>
          <h2 className="font-black text-3xl sm:text-4xl leading-[1.4] mb-4">تیتر درشت با این دو رنگ</h2>
          <p className="text-base leading-[2] mb-3 max-w-xl">
            این یک پاراگراف نمونه با اندازهٔ معمولی است. اگر خواندنش برایت سخت است، احتمالاً برای خیلی از کاربرها هم سخت خواهد بود؛
            مخصوصاً زیر نور آفتاب یا روی صفحهٔ کم‌نور.
          </p>
          <p className="text-sm leading-[2] mb-6 max-w-xl">متن کوچک‌تر مثل توضیح فرم یا تاریخ انتشار، زودتر از بقیه ناخوانا می‌شود.</p>
          <div className="flex flex-wrap gap-3 items-center">
            <span className="inline-flex rounded-xl px-5 py-2.5 font-bold" style={{ background: fg, color: bg }}>
              دکمهٔ اصلی
            </span>
            <span className="inline-flex rounded-xl px-5 py-2.5 font-bold border-2" style={{ borderColor: fg }}>
              دکمهٔ دوم
            </span>
            <span className="underline underline-offset-4">یک لینک</span>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6 font-body">
          <h3 className="font-black text-lg text-[#1a1714] mb-2">نزدیک‌ترین رنگ متنی که قبول می‌شه</h3>
          <p className="text-sm text-[#4a4540] leading-loose mb-4">
            فام و اشباع رنگ متن ثابت می‌مونه و فقط روشنایی‌اش اون‌قدر تیره یا روشن می‌شه تا به حد لازم برسه.
          </p>
          <div className="flex flex-wrap gap-2 mb-5" role="group" aria-label="هدف کنتراست">
            {TARGETS.map((t) => (
              <button key={t.min} type="button" aria-pressed={target === t.min} onClick={() => setTarget(t.min)} className={chip(target === t.min)}>
                {t.label}
              </button>
            ))}
          </div>

          {ratio >= target ? (
            <p className="text-sm text-[#166534] bg-[#dcfce7] rounded-xl px-4 py-3">همین رنگ متن به این حد می‌رسه؛ لازم نیست عوضش کنی.</p>
          ) : suggestion ? (
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3 rounded-2xl border border-[#e8e2d9] p-2 pe-4" style={{ background: bg }}>
                <span className="w-12 h-12 rounded-xl border border-black/10" style={{ background: suggestion }} aria-hidden />
                <span className="font-bold" style={{ color: suggestion }}>
                  متن نمونه
                </span>
              </div>
              <div className="text-sm">
                <p className="font-display font-bold text-[#1a1714] text-base" dir="ltr" style={{ textAlign: "right" }}>
                  {suggestion}
                </p>
                <p className="text-[#a09990]" dir="ltr" style={{ textAlign: "right" }}>
                  {shownRatio(contrast(suggestion, bg))}:1
                </p>
              </div>
              <div className="flex gap-2 ms-auto">
                <CopyButton text={suggestion} label="کپی کد" />
                <button
                  type="button"
                  onClick={() => setFg(suggestion)}
                  className="rounded-lg bg-[#1a1714] text-white px-3 py-1.5 text-sm font-bold hover:bg-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                >
                  استفاده کن
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-[#991b1b] bg-[#fee2e2] rounded-xl px-4 py-3 leading-loose">
              با این پس‌زمینه هیچ روشنایی‌ای از این رنگ به این حد نمی‌رسه. پس‌زمینه رو تیره‌تر یا روشن‌تر کن، یا هدف پایین‌تری انتخاب کن.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
