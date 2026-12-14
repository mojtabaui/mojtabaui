"use client";

import { useMemo, useState } from "react";
import { RefreshCw } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import NumberField from "./NumberField";
import { chip, faDigits, thousands } from "@/lib/tools/pack/fa";
import {
  LOREM_TYPES,
  UI_KINDS,
  generateForm,
  generateProse,
  generateShop,
  generateUi,
  rng,
  type LoremType,
  type ProseUnit,
  type UiKind,
} from "@/lib/tools/pack/lorem";

const UNITS: { id: ProseUnit; label: string; max: number; def: number }[] = [
  { id: "paragraphs", label: "پاراگراف", max: 20, def: 3 },
  { id: "sentences", label: "جمله", max: 50, def: 5 },
  { id: "words", label: "کلمه", max: 500, def: 50 },
];
const ITEMS_MAX = 40;

export default function PersianLorem() {
  const [type, setType] = useState<LoremType>("prose");
  const [unit, setUnit] = useState<ProseUnit>("paragraphs");
  const [uiKind, setUiKind] = useState<UiKind>("all");
  const [counts, setCounts] = useState<Record<string, number>>({ paragraphs: 3, sentences: 5, words: 50, items: 8 });
  const [faNums, setFaNums] = useState(true);
  // بذر ثابت برای رندر اول تا خروجی سرور و مرورگر یکی باشه؛ دکمهٔ «متن تازه» عوضش می‌کنه
  const [seed, setSeed] = useState(1404);

  const key = type === "prose" ? unit : "items";
  const max = type === "prose" ? UNITS.find((u) => u.id === unit)!.max : ITEMS_MAX;
  const count = counts[key];
  const setCount = (n: number) => setCounts((c) => ({ ...c, [key]: Math.min(max, Math.max(1, Math.round(n) || 1)) }));

  const blocks = useMemo(() => {
    const r = rng(seed);
    if (type === "prose") return generateProse(r, unit, count);
    if (type === "ui") return generateUi(r, uiKind, count);
    if (type === "form") return generateForm(r, count);
    return generateShop(r, count);
  }, [type, unit, uiKind, count, seed]);

  const d = (s: string) => (faNums ? faDigits(s) : s);
  const money = (n: number) => `${thousands(n, faNums)} تومان`;

  const plain = blocks
    .map((b) => (type === "shop" ? `${d(b.text)} — ${money(b.price!)}` : d(b.text)))
    .join(type === "ui" || type === "shop" ? "\n" : "\n\n");
  const words = plain.split(/\s+/).filter(Boolean).length;

  return (
    <div className="grid lg:grid-cols-[340px_1fr] gap-8 items-start">
      <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6 space-y-7 font-body lg:sticky lg:top-28">
        <fieldset>
          <legend className="font-bold text-sm text-[#1a1714] mb-3">نوع متن</legend>
          <div className="grid gap-2">
            {LOREM_TYPES.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={type === t.id}
                onClick={() => setType(t.id)}
                className={`text-start rounded-2xl border px-4 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${
                  type === t.id ? "border-[#1a1714] bg-[#FAF6F1]" : "border-[#e8e2d9] hover:border-[#1a1714]"
                }`}
              >
                <span className="block font-bold text-[#1a1714]">{t.label}</span>
                <span className="block text-xs text-[#4a4540] leading-relaxed mt-0.5">{t.hint}</span>
              </button>
            ))}
          </div>
        </fieldset>

        {type === "prose" && (
          <fieldset>
            <legend className="font-bold text-sm text-[#1a1714] mb-3">واحد</legend>
            <div className="flex flex-wrap gap-2">
              {UNITS.map((u) => (
                <button key={u.id} type="button" aria-pressed={unit === u.id} onClick={() => setUnit(u.id)} className={chip(unit === u.id)}>
                  {u.label}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {type === "ui" && (
          <fieldset>
            <legend className="font-bold text-sm text-[#1a1714] mb-3">کدام متن‌ها</legend>
            <div className="flex flex-wrap gap-2">
              {UI_KINDS.map((k) => (
                <button key={k.id} type="button" aria-pressed={uiKind === k.id} onClick={() => setUiKind(k.id)} className={chip(uiKind === k.id)}>
                  {k.label}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <label className="block">
          <span className="flex justify-between text-sm mb-2">
            <span className="font-bold text-[#1a1714]">تعداد</span>
            <span className="text-[#a09990]">حداکثر {faDigits(max)}</span>
          </span>
          <span className="flex items-center gap-3">
            <input
              type="range"
              min={1}
              max={max}
              value={count}
              onChange={(e) => setCount(+e.target.value)}
              className="flex-1 accent-[#1a1714]"
              aria-label="تعداد"
            />
            <NumberField value={count} onChange={setCount} min={1} max={max} className="!w-20 text-center" aria-label="تعداد به عدد" />
          </span>
        </label>

        <label className="flex items-center justify-between gap-3 cursor-pointer">
          <span className="text-sm">
            <span className="font-bold text-[#1a1714] block">رقم فارسی</span>
            <span className="text-[#4a4540]">{faNums ? "۱۲۳ به جای 123" : "123 به جای ۱۲۳"}</span>
          </span>
          <input type="checkbox" checked={faNums} onChange={(e) => setFaNums(e.target.checked)} className="w-5 h-5 accent-[#1a1714]" />
        </label>

        <button
          type="button"
          onClick={() => setSeed(Math.floor(Math.random() * 1e9))}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1a1714] text-white font-bold h-12 hover:bg-black transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
        >
          <RefreshCw size={16} />
          متن تازه
        </button>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <p className="font-body text-sm text-[#a09990]">{faDigits(words)} کلمه</p>
          <CopyButton text={plain} label="کپی همهٔ متن" />
        </div>

        {type === "prose" && (
          <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6 sm:p-10 font-body text-[#1a1714] text-lg leading-[2.1] space-y-5">
            {blocks.map((b, i) => (
              <p key={i}>{d(b.text)}</p>
            ))}
          </div>
        )}

        {type === "ui" && (
          <ul className="rounded-3xl bg-white border border-[#e8e2d9] divide-y divide-[#e8e2d9] font-body">
            {blocks.map((b, i) => (
              <li key={i} className="flex items-center justify-between gap-4 px-5 sm:px-6 py-3.5">
                <span className="text-[#1a1714] leading-relaxed">{d(b.text)}</span>
                <span className="shrink-0 text-xs text-[#a09990] border border-[#e8e2d9] rounded-full px-2.5 py-0.5">{b.tag}</span>
              </li>
            ))}
          </ul>
        )}

        {type === "form" && (
          <div className="grid sm:grid-cols-2 gap-3">
            {blocks.map((b, i) => {
              const [name, phone, email, address, postal] = b.text.split("\n");
              return (
                <div key={i} className="rounded-2xl bg-white border border-[#e8e2d9] p-5 font-body text-sm leading-relaxed">
                  <p className="font-bold text-base text-[#1a1714] mb-2">{name}</p>
                  <p className="text-[#4a4540]" dir="ltr" style={{ textAlign: "right" }}>
                    {d(phone)}
                  </p>
                  <p className="text-[#4a4540] font-display text-[13px]" dir="ltr" style={{ textAlign: "right" }}>
                    {email}
                  </p>
                  <p className="text-[#4a4540] mt-2">{d(address)}</p>
                  <p className="text-[#a09990]">{d(postal)}</p>
                </div>
              );
            })}
          </div>
        )}

        {type === "shop" && (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
            {blocks.map((b, i) => (
              <div key={i} className="rounded-2xl bg-white border border-[#e8e2d9] p-3 font-body flex flex-col">
                <div className="aspect-square rounded-xl bg-[#f3ede5] mb-3 relative">
                  {b.off && (
                    <span className="absolute top-2 start-2 rounded-full bg-[#1a1714] text-white text-xs font-bold px-2 py-0.5">
                      {d(String(b.off))}٪
                    </span>
                  )}
                </div>
                <p className="text-sm font-bold text-[#1a1714] leading-relaxed mb-2 flex-1">{d(b.text)}</p>
                {b.old && <p className="text-xs text-[#a09990] line-through">{money(b.old)}</p>}
                <p className="text-sm font-black text-[#1a1714]">{money(b.price!)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
