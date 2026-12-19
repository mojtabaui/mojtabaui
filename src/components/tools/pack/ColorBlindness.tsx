"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, ImagePlus, Plus, X } from "lucide-react";
import { textOn } from "@/lib/tools/color";
import { parseColor } from "@/lib/tools/pack/color-convert";
import { CONFUSABLE, CVD, okDistance, simulate, simulateHex, simulateImage, type CvdId } from "@/lib/tools/pack/color-blindness";
import { faDigits, field } from "@/lib/tools/pack/fa";

type Item = { id: number; label: string; hex: string };

const START: Item[] = [
  { id: 1, label: "موفق", hex: "#16A34A" },
  { id: 2, label: "خطا", hex: "#DC2626" },
  { id: 3, label: "هشدار", hex: "#F59E0B" },
  { id: 4, label: "اطلاع", hex: "#2563EB" },
  { id: 5, label: "برند", hex: "#7C5CFC" },
];

const rgbOf = (hex: string): [number, number, number] => {
  const c = parseColor(hex) ?? { r: 0, g: 0, b: 0, a: 1 };
  return [c.r, c.g, c.b];
};

let nextId = 10;

export default function ColorBlindness() {
  const [items, setItems] = useState<Item[]>(START);
  const [image, setImage] = useState<{ name: string; original: string; sims: Record<CvdId, string> } | null>(null);
  const [busy, setBusy] = useState(false);

  const valid = useMemo(() => items.filter((i) => parseColor(i.hex)), [items]);

  /** جفت‌هایی که با چشم سالم فرق دارن ولی برای هر نوع کوررنگی شبیه می‌شن */
  const warnings = useMemo(() => {
    const out: { type: CvdId; a: Item; b: Item }[] = [];
    for (const t of CVD) {
      if (t.id === "achromatopsia") continue;
      for (let i = 0; i < valid.length; i++)
        for (let j = i + 1; j < valid.length; j++) {
          const A = rgbOf(valid[i].hex);
          const B = rgbOf(valid[j].hex);
          if (okDistance(A, B) < CONFUSABLE * 1.5) continue;
          if (okDistance(simulate(...A, t.id), simulate(...B, t.id)) < CONFUSABLE) out.push({ type: t.id, a: valid[i], b: valid[j] });
        }
    }
    return out;
  }, [valid]);

  const update = (id: number, p: Partial<Item>) => setItems((list) => list.map((x) => (x.id === id ? { ...x, ...p } : x)));

  function loadImage(file: File) {
    setBusy(true);
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 900 / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const cv = document.createElement("canvas");
      cv.width = w;
      cv.height = h;
      const ctx = cv.getContext("2d");
      if (!ctx) return setBusy(false);
      ctx.drawImage(img, 0, 0, w, h);
      const src = ctx.getImageData(0, 0, w, h);
      const original = cv.toDataURL("image/jpeg", 0.9);
      const sims = {} as Record<CvdId, string>;
      for (const t of CVD) {
        ctx.putImageData(simulateImage(src, t.id), 0, 0);
        sims[t.id] = cv.toDataURL("image/jpeg", 0.9);
      }
      URL.revokeObjectURL(url);
      setImage({ name: file.name, original, sims });
      setBusy(false);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      setBusy(false);
    };
    img.src = url;
  }

  return (
    <div className="font-body grid gap-8">
      {/* ── پالت ── */}
      <div className="rounded-3xl bg-white border border-[#e8e2d9] p-5 sm:p-6">
        <p className="font-black text-lg text-[#1a1714] mb-1">۱. رنگ‌های طرحت رو وارد کن</p>
        <p className="text-sm text-[#a09990] mb-5">رنگ‌های وضعیت، نمودار یا برند؛ تا ۸ رنگ.</p>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          {items.map((it) => {
            const bad = !parseColor(it.hex);
            return (
              <li key={it.id} className="flex items-center gap-2 rounded-2xl border border-[#e8e2d9] p-2">
                <input
                  type="color"
                  value={bad ? "#000000" : it.hex.toLowerCase()}
                  onChange={(e) => update(it.id, { hex: e.target.value.toUpperCase() })}
                  aria-label={`رنگ ${it.label}`}
                  className="h-11 w-11 shrink-0 rounded-xl border border-[#e8e2d9] p-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                />
                <div className="flex-1 min-w-0 grid gap-1">
                  <input value={it.label} onChange={(e) => update(it.id, { label: e.target.value })} aria-label="اسم رنگ" className={`${field} !h-9 text-sm`} />
                  <input
                    value={it.hex}
                    onChange={(e) => update(it.id, { hex: e.target.value })}
                    aria-label={`کد رنگ ${it.label}`}
                    aria-invalid={bad}
                    dir="ltr"
                    className={`${field} !h-9 text-sm font-display ${bad ? "!border-[#dc2626]" : ""}`}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setItems((l) => l.filter((x) => x.id !== it.id))}
                  disabled={items.length <= 2}
                  aria-label={`حذف ${it.label}`}
                  className="w-11 h-11 shrink-0 grid place-items-center rounded-xl text-[#a09990] hover:text-[#1a1714] disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-[#7c5cfc]"
                >
                  <X size={16} />
                </button>
              </li>
            );
          })}
        </ul>
        {items.length < 8 && (
          <button
            type="button"
            onClick={() => setItems((l) => [...l, { id: nextId++, label: `رنگ ${faDigits(l.length + 1)}`, hex: "#0EA5A4" }])}
            className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#a09990] px-4 min-h-11 text-sm hover:border-[#1a1714] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
          >
            <Plus size={15} aria-hidden /> افزودن رنگ
          </button>
        )}
      </div>

      {/* ── نتیجه ── */}
      <div className="rounded-3xl bg-white border border-[#e8e2d9] overflow-hidden">
        <p className="px-5 sm:px-6 py-4 font-black text-lg text-[#1a1714] border-b border-[#e8e2d9]">۲. همین رنگ‌ها از چشم دیگران</p>
        <div className="divide-y divide-[#e8e2d9]">
          {[{ id: "normal" as const, label: "دید معمولی", hint: "", share: "" }, ...CVD].map((t) => (
            <div key={t.id} className="px-5 sm:px-6 py-4 grid md:grid-cols-[220px_1fr] gap-3 items-center">
              <div>
                <p className="font-bold text-[#1a1714]">{t.label}</p>
                {t.share && <p className="text-xs text-[#a09990] mt-0.5">{t.share}</p>}
              </div>
              <ul className="flex flex-wrap gap-2">
                {valid.map((it) => {
                  const hex = t.id === "normal" ? it.hex.toUpperCase() : simulateHex(rgbOf(it.hex), t.id);
                  return (
                    <li
                      key={it.id}
                      className="rounded-xl min-w-24 h-14 px-3 flex flex-col justify-center text-xs border border-black/5"
                      style={{ background: hex, color: textOn(hex) }}
                    >
                      <span className="font-bold">{it.label}</span>
                      <span className="font-display opacity-80" dir="ltr">
                        {hex}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border p-5 sm:p-6" style={{ background: warnings.length ? "#FFF7ED" : "#F0FDF4", borderColor: warnings.length ? "#FED7AA" : "#BBF7D0" }} aria-live="polite">
        {warnings.length === 0 ? (
          <p className="font-bold text-[#14532d]">هیچ دو رنگی برای سه نوع اصلی کوررنگی شبیه هم نمی‌شن. باز هم برای وضعیت‌ها آیکون یا متن کنار رنگ بذار.</p>
        ) : (
          <>
            <p className="font-bold text-[#7c2d12] flex items-center gap-2 mb-3">
              <AlertTriangle size={18} aria-hidden /> {faDigits(warnings.length)} جفت رنگ برای بعضی کاربرها تقریباً یکی دیده می‌شن
            </p>
            <ul className="grid gap-1.5 text-sm text-[#7c2d12] leading-loose">
              {warnings.map((w) => (
                <li key={`${w.type}-${w.a.id}-${w.b.id}`}>
                  «{w.a.label}» و «{w.b.label}» در {CVD.find((c) => c.id === w.type)!.short}
                </li>
              ))}
            </ul>
            <p className="text-sm text-[#9a3412] mt-3 leading-loose">
              راه حل: روشنایی یکی رو تغییر بده (یکی تیره، یکی روشن)، یا کنار رنگ آیکون، الگو یا برچسب متنی بذار تا معنی فقط به رنگ وابسته نباشه.
            </p>
          </>
        )}
      </div>

      {/* ── عکس ── */}
      <div className="rounded-3xl bg-white border border-[#e8e2d9] p-5 sm:p-6">
        <p className="font-black text-lg text-[#1a1714] mb-1">۳. اسکرین‌شات طرحت رو تست کن</p>
        <p className="text-sm text-[#a09990] mb-5">عکس فقط در مرورگر خودت پردازش می‌شه و جایی آپلود نمی‌شه.</p>
        <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#d9d1c5] bg-[#FAF6F1] px-4 py-10 cursor-pointer hover:border-[#1a1714] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#7c5cfc]">
          <ImagePlus size={28} className="text-[#7c5cfc]" aria-hidden />
          <span className="font-bold text-[#1a1714]">{busy ? "در حال پردازش…" : image ? `عکس دیگه (${image.name})` : "انتخاب اسکرین‌شات یا عکس"}</span>
          <span className="text-xs text-[#a09990]">PNG، JPG یا WebP</span>
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) loadImage(f);
            }}
          />
        </label>
        {image && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {[{ id: "original", label: "اصلی", src: image.original }, ...CVD.map((t) => ({ id: t.id, label: t.label, src: image.sims[t.id] }))].map((v) => (
              <figure key={v.id} className="rounded-2xl border border-[#e8e2d9] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element -- تصویر محلی data: است */}
                <img src={v.src} alt={`${image.name}، ${v.label}`} className="w-full h-auto block bg-[#f3eee6]" />
                <figcaption className="px-3 py-2 text-sm font-bold text-[#1a1714]">{v.label}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
