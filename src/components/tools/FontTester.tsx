"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Moon, Sun } from "lucide-react";
import type { FontCategory } from "@/lib/tools/fonts";

export interface TesterFont {
  slug: string;
  nameFa: string;
  family: string;
  category: FontCategory;
  weights: number[];
  summary: string;
  /** مقدار font-family که next/font ساخته */
  ff: string;
}

type Mode = "text" | "ui" | "heading";
type Filter = "all" | FontCategory;

const SAMPLES = [
  { label: "جمله", text: "طراحی خوب مسئله را حل می‌کند، نه فقط زیبا به نظر می‌رسد." },
  { label: "حروف", text: "ا ب پ ت ث ج چ ح خ د ذ ر ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ه ی" },
  { label: "عدد و قیمت", text: "۱۲۰٬۰۰۰ تومان، ۰۹۱۲ ۳۴۵ ۶۷۸۹، ۱۴۰۵/۰۹/۲۳، ۴۸٪" },
  { label: "فارسی و انگلیسی", text: "طراحی رابط کاربری با Figma و Claude Code در ۷ روز" },
];

const MODES: { id: Mode; label: string }[] = [
  { id: "text", label: "متن" },
  { id: "ui", label: "رابط کاربری" },
  { id: "heading", label: "تیتر" },
];

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "همه" },
  { id: "ui", label: "رابط کاربری" },
  { id: "text", label: "متن بلند" },
  { id: "display", label: "تیتر و نمایشی" },
];

const WEIGHTS = [
  { value: 300, label: "نازک ۳۰۰" },
  { value: 400, label: "معمولی ۴۰۰" },
  { value: 500, label: "متوسط ۵۰۰" },
  { value: 700, label: "ضخیم ۷۰۰" },
  { value: 900, label: "خیلی ضخیم ۹۰۰" },
];

const toFa = (n: number | string) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

/** نزدیک‌ترین وزنی که فایل واقعی داره؛ وگرنه مرورگر وزن رو جعل می‌کنه */
function nearest(weights: number[], target: number) {
  return weights.reduce((best, w) => (Math.abs(w - target) < Math.abs(best - target) ? w : best), weights[0]);
}

export default function FontTester({ fonts }: { fonts: TesterFont[] }) {
  const [text, setText] = useState(SAMPLES[0].text);
  const [size, setSize] = useState(20);
  const [weight, setWeight] = useState(400);
  const [mode, setMode] = useState<Mode>("text");
  const [filter, setFilter] = useState<Filter>("all");
  const [dark, setDark] = useState(false);

  const shown = useMemo(
    () => (filter === "all" ? fonts : fonts.filter((f) => f.category === filter)),
    [fonts, filter],
  );

  const chip = (active: boolean) =>
    `px-3.5 py-2 rounded-full text-sm font-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc] ${
      active ? "bg-[#1a1714] text-white" : "bg-white text-[#4a4540] border border-[#e8e2d9] hover:border-[#1a1714]"
    }`;

  return (
    <div>
      {/* ── کنترل‌ها ── */}
      <div className="lg:sticky top-[var(--nav-h)] z-20 bg-[#FAF6F1]/95 backdrop-blur-sm border-b border-[#e8e2d9] -mx-4 sm:-mx-6 px-4 sm:px-6 py-4 mb-8">
        <label htmlFor="font-text" className="sr-only">
          متن نمونه
        </label>
        <textarea
          id="font-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          dir="rtl"
          placeholder="متن خودت رو اینجا بنویس…"
          className="w-full rounded-2xl border border-[#e8e2d9] bg-white px-4 py-3 font-body text-base text-[#1a1714] resize-none focus:outline-none focus:border-[#7c5cfc]"
        />

        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="متن‌های آماده">
            {SAMPLES.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => setText(s.text)}
                className="text-xs font-body text-[#6b6560] underline underline-offset-4 decoration-[#d8d0c4] hover:text-[#1a1714] px-1 py-1"
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="font-size" className="text-xs font-body text-[#6b6560] whitespace-nowrap">
              اندازه {toFa(size)}
            </label>
            <input
              id="font-size"
              type="range"
              min={12}
              max={64}
              value={size}
              onChange={(e) => setSize(+e.target.value)}
              className="w-32 accent-[#7c5cfc]"
            />
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="font-weight" className="text-xs font-body text-[#6b6560]">
              وزن
            </label>
            <select
              id="font-weight"
              value={weight}
              onChange={(e) => setWeight(+e.target.value)}
              className="rounded-lg border border-[#e8e2d9] bg-white px-2 py-1.5 text-sm font-body"
            >
              {WEIGHTS.map((w) => (
                <option key={w.value} value={w.value}>
                  {w.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            aria-pressed={dark}
            className="inline-flex items-center gap-1.5 text-xs font-body text-[#6b6560] hover:text-[#1a1714] py-1"
          >
            {dark ? <Sun size={14} /> : <Moon size={14} />}
            {dark ? "زمینهٔ روشن" : "زمینهٔ تیره"}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="نوع پیش‌نمایش">
            {MODES.map((m) => (
              <button key={m.id} type="button" onClick={() => setMode(m.id)} aria-pressed={mode === m.id} className={chip(mode === m.id)}>
                {m.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="دسته‌بندی فونت">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" onClick={() => setFilter(f.id)} aria-pressed={filter === f.id} className={chip(filter === f.id)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-sm font-body text-[#6b6560] mb-4" aria-live="polite">
        {toFa(shown.length)} فونت
      </p>

      {/* ── کارت‌ها ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {shown.map((f) => {
          const w = nearest(f.weights, weight);
          const fg = dark ? "#f5f1ea" : "#1a1714";
          const muted = dark ? "#a39d94" : "#6b6560";
          return (
            <article
              key={f.slug}
              className="rounded-3xl border border-[#e8e2d9] overflow-hidden flex flex-col"
              // کارت‌های بیرون از دید رندر نمی‌شن، پس فونتشون هم دانلود نمی‌شه
              style={{ contentVisibility: "auto", containIntrinsicSize: "auto 320px", backgroundColor: dark ? "#1a1714" : "#ffffff" }}
            >
              <header className="flex items-baseline justify-between gap-3 px-6 pt-5">
                <h3 className="text-lg" style={{ fontFamily: f.ff, fontWeight: nearest(f.weights, 700), color: fg }}>
                  {f.nameFa}
                </h3>
                <span className="text-xs font-display tracking-wide" style={{ color: muted }} dir="ltr">
                  {f.family}
                  {w !== weight && ` · ${w}`}
                </span>
              </header>

              <div className="px-6 py-6 flex-1" dir="rtl" style={{ fontFamily: f.ff, color: fg }}>
                {mode === "text" && (
                  <p style={{ fontSize: size, fontWeight: w, lineHeight: 1.9 }}>{text || " "}</p>
                )}

                {mode === "heading" && (
                  <p style={{ fontSize: size * 2, fontWeight: nearest(f.weights, Math.max(weight, 700)), lineHeight: 1.4 }}>
                    {text || " "}
                  </p>
                )}

                {mode === "ui" && <UiPreview font={f} dark={dark} text={text} />}
              </div>

              <footer className="flex items-center justify-between gap-3 px-6 py-4 border-t" style={{ borderColor: dark ? "#2e2a26" : "#f0ebe3" }}>
                <p className="text-xs font-body line-clamp-1" style={{ color: muted }}>
                  {toFa(f.weights.length)} وزن · {f.summary}
                </p>
                <Link
                  href={`/tools/persian-fonts/${f.slug}`}
                  className="shrink-0 inline-flex items-center gap-1 text-xs font-body font-bold text-[#7c5cfc] hover:underline underline-offset-4"
                >
                  جزئیات و دانلود
                  <ArrowLeft size={12} />
                </Link>
              </footer>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/** یک تکه رابط کاربری واقعی: تیتر، متن، فیلد فرم، دکمه و عدد */
export function UiPreview({ font, dark, text }: { font: TesterFont; dark: boolean; text?: string }) {
  const w = (t: number) => nearest(font.weights, t);
  const fg = dark ? "#f5f1ea" : "#1a1714";
  const muted = dark ? "#a39d94" : "#6b6560";
  const line = dark ? "#3a352f" : "#e8e2d9";
  return (
    <div className="space-y-4" style={{ fontFamily: font.ff, color: fg }}>
      <div>
        <p style={{ fontSize: 20, fontWeight: w(700), lineHeight: 1.5 }}>سفارش شما ثبت شد</p>
        <p style={{ fontSize: 14, fontWeight: w(400), lineHeight: 1.9, color: muted }}>
          {text && text.length < 90 ? text : "کد پیگیری ۴۸۲۷۱۹ برای شما پیامک شد. بسته تا ۲۴ ساعت آینده ارسال می‌شود."}
        </p>
      </div>
      <div>
        <p style={{ fontSize: 13, fontWeight: w(500), marginBottom: 6 }}>شماره موبایل</p>
        <div
          className="rounded-xl px-3 py-2.5"
          style={{ border: `1px solid ${line}`, fontSize: 14, fontWeight: w(400), color: muted }}
        >
          ۰۹۱۲ ۳۴۵ ۶۷۸۹
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span
          className="rounded-xl px-4 py-2.5"
          style={{ background: dark ? "#f5f1ea" : "#1a1714", color: dark ? "#1a1714" : "#ffffff", fontSize: 14, fontWeight: w(700) }}
        >
          پرداخت ۱۲۰٬۰۰۰ تومان
        </span>
        <span style={{ fontSize: 14, fontWeight: w(500), color: muted }}>انصراف</span>
      </div>
    </div>
  );
}
