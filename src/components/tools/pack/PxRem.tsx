"use client";

import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import CopyButton from "@/components/tools/CopyButton";
import { faDigits, trim } from "@/lib/tools/pack/fa";
import NumberField from "./NumberField";

const TABLE = [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 80, 96];

export default function PxRem() {
  const [base, setBase] = useState(16);
  const [px, setPx] = useState(24);
  const rem = px / base;

  return (
    <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
      <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6 sm:p-8 font-body">
        <label className="block max-w-xs mb-8">
          <span className="font-bold text-sm text-[#1a1714] block mb-2">اندازهٔ فونت پایه (px)</span>
          <NumberField value={base} onChange={setBase} min={1} max={100} step={1} />
          <span className="text-xs text-[#a09990] mt-1.5 block">پیش‌فرض مرورگرها ۱۶ پیکسله. برای em، اندازهٔ فونت عنصر والد رو بذار.</span>
        </label>

        <div className="grid sm:grid-cols-[1fr_auto_1fr] gap-4 items-end">
          <label className="block">
            <span className="font-bold text-sm text-[#1a1714] block mb-2">پیکسل (px)</span>
            <NumberField value={Number(trim(px, 3))} onChange={setPx} min={0} max={10000} step={1} className="!h-14 !text-2xl font-bold" />
          </label>
          <ArrowLeftRight size={20} className="text-[#a09990] mx-auto mb-4 hidden sm:block" aria-hidden />
          <label className="block">
            <span className="font-bold text-sm text-[#1a1714] block mb-2">rem / em</span>
            <NumberField
              value={Number(trim(rem, 4))}
              onChange={(n) => setPx(n * base)}
              min={0}
              max={1000}
              step={0.125}
              className="!h-14 !text-2xl font-bold"
            />
          </label>
        </div>

        <div className="mt-8 rounded-2xl bg-[#1a1714] p-5 flex flex-wrap items-center justify-between gap-3">
          <code className="font-mono text-white text-lg" dir="ltr">
            {trim(px, 3)}px = {trim(rem, 4)}rem
          </code>
          <div className="flex gap-2">
            <CopyButton text={`${trim(rem, 4)}rem`} label="کپی rem" />
            <CopyButton text={`${trim(px, 3)}px`} label="کپی px" />
          </div>
        </div>
      </div>

      <div className="rounded-3xl bg-white border border-[#e8e2d9] overflow-hidden font-body">
        <p className="px-5 py-4 font-bold text-[#1a1714] border-b border-[#e8e2d9]">
          جدول تبدیل با پایهٔ {faDigits(trim(base, 2))} پیکسل
        </p>
        <table className="w-full text-sm">
          <thead className="bg-[#FAF6F1] text-[#a09990]">
            <tr>
              <th className="text-start font-normal px-5 py-2">px</th>
              <th className="text-start font-normal px-5 py-2">rem</th>
              <th className="sr-only">انتخاب</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e8e2d9] font-display">
            {TABLE.map((v) => (
              <tr key={v} className={v === px ? "bg-[#7c5cfc]/10" : ""}>
                <td className="px-5 py-2 text-[#1a1714] font-bold" dir="ltr" style={{ textAlign: "right" }}>
                  {v}px
                </td>
                <td className="px-5 py-2 text-[#4a4540]" dir="ltr" style={{ textAlign: "right" }}>
                  {trim(v / base, 4)}rem
                </td>
                <td className="px-3 py-1 text-end">
                  <button
                    type="button"
                    onClick={() => setPx(v)}
                    className="font-body text-xs text-[#7c5cfc] hover:underline px-2 py-1 rounded focus-visible:outline-2 focus-visible:outline-[#7c5cfc]"
                  >
                    انتخاب
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
