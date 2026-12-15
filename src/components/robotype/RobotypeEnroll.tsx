"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import EnrollModal from "@/components/EnrollModal";
import { ROBOTYPE_PRICE } from "@/lib/ai7-curriculum";
import type { Lang } from "@/lib/i18n";

/** تعداد قسط‌ها؛ همونی که صفحهٔ معرفی روبوتایپ استفاده می‌کنه */
const INSTALLMENTS = 2;

/**
 * دکمه‌های ثبت‌نام روبوتایپ در صفحهٔ تکیِ دوره. همون مودالِ کارت‌به‌کارتِ
 * صفحهٔ معرفی رو باز می‌کنه، با همون قیمت روز (کمپین یا قیمت اصلی).
 */
export default function RobotypeEnroll({
  lang,
  amount,
  tone = "dark",
  className = "",
}: {
  lang: Lang;
  amount: number;
  /** dark: روی زمینهٔ مشکی، light: روی زمینهٔ کرم */
  tone?: "dark" | "light";
  className?: string;
}) {
  const [open, setOpen] = useState<null | "full" | "split">(null);
  const fa = lang === "fa";
  const Forward = fa ? ArrowLeft : ArrowRight;
  const each = Math.round(amount / INSTALLMENTS).toLocaleString(fa ? "fa-IR" : "en-US");

  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-3 ${className}`}>
      <button
        type="button"
        onClick={() => setOpen("full")}
        className={`inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 font-body font-semibold transition-colors ${
          tone === "dark" ? "bg-[#f4efe8] text-[#1a1714] hover:bg-white" : "bg-[#1a1714] text-white hover:bg-[#2d2926]"
        }`}
      >
        {fa ? "ثبت‌نام در دوره" : "Enrol"}
        <Forward size={16} aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => setOpen("split")}
        className={`font-body text-sm underline underline-offset-4 transition-colors ${
          tone === "dark" ? "text-[#f4efe8]/70 hover:text-[#f4efe8]" : "text-[#6b6560] hover:text-[#1a1714]"
        }`}
      >
        {fa ? `یا ${INSTALLMENTS.toLocaleString("fa-IR")} قسط ${each} تومانی` : `or ${INSTALLMENTS} payments of ${each}`}
      </button>
      {open && (
        <EnrollModal
          lang={lang}
          theme="robot"
          course={fa ? "دورهٔ روبوتایپ" : "ROBOTYPE"}
          amount={amount}
          original={ROBOTYPE_PRICE}
          installments={INSTALLMENTS}
          startSplit={open === "split"}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}
