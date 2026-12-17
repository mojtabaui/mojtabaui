"use client";

import { useEffect, useMemo, useState } from "react";
import CopyButton from "@/components/tools/CopyButton";
import { contrast, textOn } from "@/lib/tools/color";
import { formats, mixSteps, parseColor, toHex, type Rgba } from "@/lib/tools/pack/color-convert";
import { shownRatio } from "@/lib/tools/pack/contrast";
import { faDigits, field } from "@/lib/tools/pack/fa";

const EXAMPLES = ["#7C5CFC", "rgb(44 166 164)", "hsl(38 88% 58%)", "oklch(62% 0.2 25)"];

function Steps({ title, steps, onPick }: { title: string; steps: { p: number; hex: string }[]; onPick: (hex: string) => void }) {
  return (
    <div>
      <p className="font-bold text-sm text-[#1a1714] mb-2">{title}</p>
      <ul className="grid grid-cols-3 sm:grid-cols-9 gap-2">
        {steps.map((s) => (
          <li key={s.p}>
            <button
              type="button"
              onClick={() => onPick(s.hex)}
              className="w-full rounded-xl border border-black/10 h-16 flex flex-col items-center justify-end pb-1.5 text-[11px] font-display focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] hover:scale-[1.04] transition-transform"
              style={{ background: s.hex, color: textOn(s.hex) }}
              aria-label={`${s.hex}، ${faDigits(s.p)} درصد؛ انتخاب به‌عنوان رنگ اصلی`}
            >
              <span>{faDigits(s.p)}٪</span>
              <span dir="ltr">{s.hex.slice(1)}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ColorConverter({ initial }: { initial: string }) {
  const [text, setText] = useState(initial);
  const [color, setColor] = useState<Rgba>(() => parseColor(initial) ?? { r: 124, g: 92, b: 252, a: 1 });
  const invalid = parseColor(text) === null;

  const hex = toHex(color);
  const list = useMemo(() => formats(color), [color]);
  const tints = useMemo(() => mixSteps(color, 255), [color]);
  const shades = useMemo(() => mixSteps(color, 0), [color]);

  useEffect(() => {
    history.replaceState(history.state, "", `${location.pathname}?c=${hex.slice(1)}`);
  }, [hex]);

  const set = (v: string) => {
    setText(v);
    const c = parseColor(v);
    if (c) setColor(c);
  };

  return (
    <div className="grid lg:grid-cols-[360px_1fr] gap-8 items-start font-body">
      <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6 lg:sticky lg:top-28">
        <div
          className="rounded-2xl h-40 mb-6 border border-black/10 flex items-end p-4"
          style={{
            backgroundImage: `linear-gradient(${`rgb(${color.r} ${color.g} ${color.b} / ${color.a})`}, rgb(${color.r} ${color.g} ${color.b} / ${color.a})), repeating-conic-gradient(#e8e2d9 0 25%, #fff 0 50%)`,
            backgroundSize: "auto, 16px 16px",
          }}
        >
          <span className="font-display font-black text-2xl" dir="ltr" style={{ color: color.a < 0.5 ? "#1a1714" : textOn(hex) }}>
            {list[0].value}
          </span>
        </div>

        <label htmlFor="color-in" className="font-bold text-sm text-[#1a1714] block mb-2">
          رنگ رو با هر فرمتی بنویس
        </label>
        <div className="flex gap-2 items-center">
          <input
            type="color"
            value={hex.toLowerCase()}
            onChange={(e) => set(e.target.value.toUpperCase())}
            className="w-11 h-11 shrink-0 rounded-xl border border-[#e8e2d9] bg-white p-1 cursor-pointer"
            aria-label="انتخاب رنگ از پالت"
          />
          <input
            id="color-in"
            value={text}
            onChange={(e) => set(e.target.value)}
            spellCheck={false}
            aria-invalid={invalid}
            aria-describedby="color-help"
            dir="ltr"
            className={`${field} font-display ${invalid ? "border-[#dc2626]" : ""}`}
          />
        </div>
        <p id="color-help" className={`text-xs mt-2 leading-relaxed ${invalid ? "text-[#991b1b]" : "text-[#a09990]"}`}>
          {invalid ? (
            <>
              این فرمت رو نشناختم. مثلاً <bdi dir="ltr">#7C5CFC</bdi> یا <bdi dir="ltr">rgb(124 92 252)</bdi> بنویس.
            </>
          ) : (
            <>
              HEX، RGB، HSL، OKLCH یا سه عدد خالی مثل <bdi dir="ltr">124 92 252</bdi>
            </>
          )}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {EXAMPLES.map((e) => (
            <button
              key={e}
              type="button"
              onClick={() => set(e)}
              className="rounded-full bg-[#FAF6F1] border border-[#e8e2d9] px-2.5 py-1 text-xs font-display text-[#4a4540] hover:border-[#1a1714] focus-visible:outline-2 focus-visible:outline-[#7c5cfc]"
              dir="ltr"
            >
              {e}
            </button>
          ))}
        </div>

        <label className="block mt-6">
          <span className="flex justify-between text-sm font-bold text-[#1a1714] mb-2">
            شفافیت (alpha)
            <span className="font-display text-[#a09990]">{faDigits(Math.round(color.a * 100))}٪</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(color.a * 100)}
            onChange={(e) => {
              const c = { ...color, a: +e.target.value / 100 };
              setColor(c);
              setText(formats(c)[0].value);
            }}
            className="w-full accent-[#7c5cfc]"
          />
        </label>

        <div className="grid grid-cols-2 gap-2 mt-6 pt-6 border-t border-[#e8e2d9] text-center">
          {(["#FFFFFF", "#000000"] as const).map((bg) => (
            <div key={bg} className="rounded-xl p-3 border border-[#e8e2d9]" style={{ background: bg }}>
              <span className="block font-bold" style={{ color: hex }}>
                متن نمونه
              </span>
              <span className="block text-xs font-display mt-1" style={{ color: bg === "#FFFFFF" ? "#4a4540" : "#cfc8bd" }} dir="ltr">
                {shownRatio(contrast(hex, bg))}:1
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="min-w-0 space-y-6">
        <div className="rounded-3xl bg-white border border-[#e8e2d9] overflow-hidden">
          <p className="px-5 py-4 font-bold text-[#1a1714] border-b border-[#e8e2d9]">همهٔ فرمت‌ها</p>
          <ul className="divide-y divide-[#e8e2d9]">
            {list.map((f) => (
              <li key={f.id} className="px-5 py-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="w-28 shrink-0 text-sm font-bold text-[#1a1714]">{f.label}</span>
                <code className="flex-1 min-w-0 font-mono text-sm text-[#1a1714] break-all text-start" dir="ltr">
                  {f.value}
                </code>
                <CopyButton text={f.value} />
                {f.note && <span className="basis-full text-xs text-[#a09990]">{f.note}</span>}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-white border border-[#e8e2d9] p-5 sm:p-6 space-y-6">
          <div>
            <h2 className="font-black text-lg text-[#1a1714] mb-1">تینت و شید</h2>
            <p className="text-sm text-[#4a4540] leading-loose">
              ترکیب همین رنگ با سفید و مشکی، با گام ده درصد. روی هر خونه بزنی، اون رنگ اصلی می‌شه.
            </p>
          </div>
          <Steps title="روشن‌تر (ترکیب با سفید)" steps={tints} onPick={set} />
          <Steps title="تیره‌تر (ترکیب با مشکی)" steps={shades} onPick={set} />
        </div>
      </div>
    </div>
  );
}
