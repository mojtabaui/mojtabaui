"use client";

import { useMemo, useState } from "react";
import CopyButton from "@/components/tools/CopyButton";
import { faDigits, faNum, field } from "@/lib/tools/pack/fa";
import NumberField from "./NumberField";
import { RATIOS, buildScale, scaleCss, scaleTailwind3, scaleTailwind4 } from "@/lib/tools/pack/type-scale";

const OUTPUTS = [
  { id: "rem", label: "CSS (rem)" },
  { id: "px", label: "CSS (px)" },
  { id: "tw4", label: "Tailwind v4" },
  { id: "tw3", label: "Tailwind v3" },
] as const;
type OutputId = (typeof OUTPUTS)[number]["id"];

export default function TypeScale() {
  const [base, setBase] = useState(16);
  const [ratio, setRatio] = useState(1.25);
  const [up, setUp] = useState(5);
  const [down, setDown] = useState(2);
  const [round, setRound] = useState(true);
  const [sample, setSample] = useState("طراحی خوب دیده نمی‌شود، حس می‌شود");
  const [out, setOut] = useState<OutputId>("rem");

  const steps = useMemo(() => buildScale(base, ratio, up, down, round), [base, ratio, up, down, round]);
  const code =
    out === "rem" ? scaleCss(steps, "rem") : out === "px" ? scaleCss(steps, "px") : out === "tw4" ? scaleTailwind4(steps) : scaleTailwind3(steps);
  const current = RATIOS.find((r) => r.value === ratio)!;

  return (
    <div className="grid lg:grid-cols-[340px_1fr] gap-8 items-start">
      <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6 space-y-7 font-body lg:sticky lg:top-28">
        <label className="block">
          <span className="font-bold text-sm text-[#1a1714] block mb-2">اندازهٔ پایه (px)</span>
          <NumberField value={base} onChange={setBase} min={8} max={40} step={1} />
          <span className="text-xs text-[#a09990] mt-1.5 block">اندازهٔ متن بدنه؛ برای فارسی معمولاً ۱۶ تا ۱۸.</span>
        </label>

        <fieldset>
          <legend className="font-bold text-sm text-[#1a1714] mb-3">نسبت</legend>
          <div className="grid grid-cols-2 gap-2">
            {RATIOS.map((r) => (
              <button
                key={r.value}
                type="button"
                aria-pressed={ratio === r.value}
                onClick={() => setRatio(r.value)}
                className={`text-start rounded-xl border px-3 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${
                  ratio === r.value ? "border-[#1a1714] bg-[#1a1714] text-white" : "border-[#e8e2d9] hover:border-[#1a1714] text-[#1a1714]"
                }`}
              >
                <span className="block font-display font-bold text-sm" dir="ltr" style={{ textAlign: "right" }}>
                  {r.value}
                </span>
                <span className={`block text-xs ${ratio === r.value ? "text-white/60" : "text-[#a09990]"}`}>{r.fa}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="font-bold text-sm text-[#1a1714] block mb-2">پله‌های بالا</span>
            <NumberField value={up} onChange={(n) => setUp(Math.round(n))} min={1} max={8} />
          </label>
          <label className="block">
            <span className="font-bold text-sm text-[#1a1714] block mb-2">پله‌های پایین</span>
            <NumberField value={down} onChange={(n) => setDown(Math.round(n))} min={0} max={3} />
          </label>
        </div>

        <label className="flex items-center justify-between gap-3 cursor-pointer">
          <span className="text-sm">
            <span className="font-bold text-[#1a1714] block">گرد کردن به پیکسل کامل</span>
            <span className="text-[#4a4540]">برای فیگما و رندر تمیزتر</span>
          </span>
          <input type="checkbox" checked={round} onChange={(e) => setRound(e.target.checked)} className="w-5 h-5 accent-[#1a1714]" />
        </label>

        <label className="block">
          <span className="font-bold text-sm text-[#1a1714] block mb-2">متن نمونه</span>
          <input type="text" value={sample} onChange={(e) => setSample(e.target.value)} className={field} />
        </label>
      </div>

      <div className="min-w-0">
        <p className="font-body text-sm text-[#4a4540] mb-4">
          <span className="font-display" dir="ltr">
            {current.name}
          </span>{" "}
          · هر پله {faNum(ratio)} برابر پلهٔ قبلی
        </p>
        <div className="rounded-3xl bg-white border border-[#e8e2d9] divide-y divide-[#e8e2d9] mb-8 overflow-hidden">
          {steps.map((s) => (
            <div key={s.i} className={`px-5 sm:px-6 py-4 ${s.i === 0 ? "bg-[#FAF6F1]" : ""}`}>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 mb-1 font-display text-[11px] text-[#a09990]" dir="ltr" style={{ justifyContent: "flex-end" }}>
                <span>lh {s.lh}</span>
                <span>{s.rem}rem</span>
                <span className="text-[#1a1714] font-bold">{s.px}px</span>
                <span className="rounded-full border border-[#e8e2d9] px-2 py-0.5 text-[#4a4540]">{s.name}</span>
              </div>
              <p
                className="font-body text-[#1a1714] break-words overflow-hidden"
                style={{ fontSize: s.px, lineHeight: s.lh, fontWeight: s.i > 0 ? 800 : 400 }}
              >
                {sample || "متن نمونه"}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-[#1a1714] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="قالب خروجی">
              {OUTPUTS.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={out === o.id}
                  onClick={() => setOut(o.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-display transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48cff] ${
                    out === o.id ? "bg-white text-[#1a1714]" : "text-white/60 border border-white/15 hover:border-white/50"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
            <CopyButton text={code} label="کپی کد" />
          </div>
          <pre className="text-[13px] leading-relaxed text-white/85 font-mono overflow-x-auto" dir="ltr">
            {code}
          </pre>
        </div>
        <p className="font-body text-xs text-[#a09990] mt-3">
          مقدار rem بر اساس اندازهٔ ریشهٔ {faDigits(16)} پیکسل حساب شده؛ عدد lh ارتفاع خط پیشنهادی برای متن فارسیه.
        </p>
      </div>
    </div>
  );
}
