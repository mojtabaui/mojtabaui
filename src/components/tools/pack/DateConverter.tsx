"use client";

import { useState, useSyncExternalStore } from "react";
import { CalendarDays } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import { chip, faDigits, field } from "@/lib/tools/pack/fa";
import {
  GREGORIAN_MONTHS_EN,
  GREGORIAN_MONTHS_FA,
  JALALI_MONTHS,
  JALALI_MONTHS_EN,
  WEEKDAYS_EN,
  WEEKDAYS_FA,
  daysBetween,
  gregorianMonthLength,
  jalaliMonthLength,
  toGregorian,
  toJalali,
  weekdaySat0,
  type Ymd,
} from "@/lib/tools/pack/jalali";
import NumberField from "./NumberField";

const pad = (n: number) => String(n).padStart(2, "0");
const noop = () => () => {};
/** «امروز» فقط سمت مرورگر خونده می‌شه؛ صفحه ایستا ساخته می‌شه و تاریخِ ساختن نباید جای امروز بشینه */
const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};
const parseKey = (k: string): Ymd => {
  const [y, m, d] = k.split("-").map(Number);
  return { y, m, d };
};
/** پیش‌فرضِ پیش از بارگذاری: اول فروردین ۱۴۰۵ */
const FALLBACK: Ymd = { y: 2026, m: 3, d: 21 };

function relative(days: number) {
  if (days === 0) return "امروز";
  if (days === 1) return "فردا";
  if (days === -1) return "دیروز";
  const n = Math.abs(days);
  const parts: string[] = [`${faDigits(n.toLocaleString("en-US").replace(/,/g, "٬"))} روز`];
  if (n >= 60) {
    const years = Math.floor(n / 365.2425);
    const months = Math.floor((n - years * 365.2425) / 30.437);
    const approx = [years ? `${faDigits(years)} سال` : "", months ? `${faDigits(months)} ماه` : ""].filter(Boolean).join(" و ");
    if (approx) parts.push(`حدود ${approx}`);
  }
  return `${parts.join("، ")} ${days > 0 ? "دیگه" : "پیش"}`;
}

function Picker({
  legend,
  value,
  months,
  monthLength,
  yearRange,
  onChange,
}: {
  legend: string;
  value: Ymd;
  months: string[];
  monthLength: (y: number, m: number) => number;
  yearRange: [number, number];
  onChange: (v: Ymd) => void;
}) {
  const len = monthLength(value.y, value.m);
  const set = (p: Partial<Ymd>) => {
    const next = { ...value, ...p };
    next.d = Math.min(next.d, monthLength(next.y, next.m));
    onChange(next);
  };
  const id = legend.replace(/\s/g, "");
  return (
    <fieldset className="rounded-3xl bg-white border border-[#e8e2d9] p-5 sm:p-6">
      <legend className="sr-only">{legend}</legend>
      <p className="font-black text-lg text-[#1a1714] mb-4" aria-hidden>
        {legend}
      </p>
      <div className="grid grid-cols-[1fr_1.6fr_1.2fr] gap-3">
        <label className="block" htmlFor={`${id}-d`}>
          <span className="text-sm font-bold text-[#4a4540] block mb-1.5">روز</span>
          <select id={`${id}-d`} value={value.d} onChange={(e) => set({ d: +e.target.value })} className={`${field} font-display`}>
            {Array.from({ length: len }, (_, i) => (
              <option key={i} value={i + 1}>
                {faDigits(i + 1)}
              </option>
            ))}
          </select>
        </label>
        <label className="block" htmlFor={`${id}-m`}>
          <span className="text-sm font-bold text-[#4a4540] block mb-1.5">ماه</span>
          <select id={`${id}-m`} value={value.m} onChange={(e) => set({ m: +e.target.value })} className={field}>
            {months.map((name, i) => (
              <option key={name} value={i + 1}>
                {faDigits(i + 1)}. {name}
              </option>
            ))}
          </select>
        </label>
        <label className="block" htmlFor={`${id}-y`}>
          <span className="text-sm font-bold text-[#4a4540] block mb-1.5">سال</span>
          <NumberField id={`${id}-y`} value={value.y} onChange={(y) => set({ y: Math.round(y) })} min={yearRange[0]} max={yearRange[1]} step={1} />
        </label>
      </div>
    </fieldset>
  );
}

export default function DateConverter() {
  const today = useSyncExternalStore(noop, todayKey, () => "");
  const [picked, setPicked] = useState<Ymd | null>(null);
  const g = picked ?? (today ? parseKey(today) : FALLBACK);
  const j = toJalali(g);
  const wd = weekdaySat0(g);
  const diff = today ? daysBetween(parseKey(today), g) : null;
  const ts = Date.UTC(g.y, g.m - 1, g.d);
  const hijri = today ? new Intl.DateTimeFormat("fa-IR-u-ca-islamic-umalqura", { dateStyle: "long", timeZone: "UTC" }).format(ts) : null;

  const formats: { label: string; value: string; ltr?: boolean }[] = [
    { label: "شمسی کامل", value: `${WEEKDAYS_FA[wd]} ${faDigits(j.d)} ${JALALI_MONTHS[j.m - 1]} ${faDigits(j.y)}` },
    { label: "شمسی عددی", value: faDigits(`${j.y}/${pad(j.m)}/${pad(j.d)}`) },
    { label: "شمسی با رقم لاتین", value: `${j.y}/${pad(j.m)}/${pad(j.d)}`, ltr: true },
    { label: "شمسی فینگلیش", value: `${j.d} ${JALALI_MONTHS_EN[j.m - 1]} ${j.y}`, ltr: true },
    { label: "میلادی به فارسی", value: `${faDigits(g.d)} ${GREGORIAN_MONTHS_FA[g.m - 1]} ${faDigits(g.y)}` },
    { label: "میلادی انگلیسی", value: `${WEEKDAYS_EN[wd]}, ${g.d} ${GREGORIAN_MONTHS_EN[g.m - 1]} ${g.y}`, ltr: true },
    { label: "ISO 8601 (برای کد و دیتابیس)", value: `${g.y}-${pad(g.m)}-${pad(g.d)}`, ltr: true },
    ...(hijri ? [{ label: "قمری (ام‌القری)", value: hijri }] : []),
  ];

  return (
    <div className="font-body">
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <button type="button" onClick={() => setPicked(null)} className={chip(picked === null)}>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={15} aria-hidden /> امروز
          </span>
        </button>
        {[
          { label: "نوروز ۱۴۰۶", j: { y: 1406, m: 1, d: 1 } },
          { label: "یلدا ۱۴۰۵", j: { y: 1405, m: 9, d: 30 } },
          { label: "اول مهر ۱۴۰۶", j: { y: 1406, m: 7, d: 1 } },
        ].map((p) => (
          <button key={p.label} type="button" onClick={() => setPicked(toGregorian(p.j))} className={chip(false)}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <Picker
          legend="تاریخ شمسی"
          value={j}
          months={JALALI_MONTHS}
          monthLength={jalaliMonthLength}
          yearRange={[1, 3177]}
          onChange={(v) => setPicked(toGregorian(v))}
        />
        <Picker
          legend="تاریخ میلادی"
          value={g}
          months={GREGORIAN_MONTHS_FA}
          monthLength={gregorianMonthLength}
          yearRange={[622, 3798]}
          onChange={setPicked}
        />
      </div>

      <div className="rounded-3xl bg-[#1a1714] text-white p-6 sm:p-8 mb-6" aria-live="polite">
        <p className="text-white/55 text-sm mb-2">نتیجه</p>
        <p className="font-black text-2xl sm:text-3xl leading-snug mb-2">
          {WEEKDAYS_FA[wd]} {faDigits(j.d)} {JALALI_MONTHS[j.m - 1]} {faDigits(j.y)}
        </p>
        <p className="font-display text-lg text-white/80 mb-4" dir="ltr" style={{ textAlign: "right" }}>
          {WEEKDAYS_EN[wd]}, {GREGORIAN_MONTHS_EN[g.m - 1]} {g.d}, {g.y}
        </p>
        {diff !== null && <p className="inline-block rounded-full bg-white/10 px-3.5 py-1.5 text-sm">{relative(diff)}</p>}
      </div>

      <div className="rounded-3xl bg-white border border-[#e8e2d9] overflow-hidden">
        <p className="px-5 py-4 font-bold text-[#1a1714] border-b border-[#e8e2d9]">قالب‌های آماده برای رابط کاربری</p>
        <ul className="divide-y divide-[#e8e2d9]">
          {formats.map((f) => (
            <li key={f.label} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
              <span className="text-sm text-[#a09990] w-40 shrink-0">{f.label}</span>
              <span className="flex-1 font-bold text-[#1a1714] min-w-0 break-words" dir={f.ltr ? "ltr" : undefined} style={f.ltr ? { textAlign: "right" } : undefined}>
                {f.value}
              </span>
              <CopyButton text={f.value} label="کپی" className="min-h-11" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
