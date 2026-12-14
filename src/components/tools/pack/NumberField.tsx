"use client";

import { useState } from "react";
import { field } from "@/lib/tools/pack/fa";

/**
 * فیلد عددی که موقع تایپ عدد رو گیر نمی‌ده: تا وقتی مقدار معتبر نشده فقط متن رو نگه می‌داره
 * و با خروج از فیلد به آخرین مقدار معتبر برمی‌گرده. رقم فارسی هم قبول می‌کنه.
 */
export default function NumberField({
  value,
  onChange,
  min,
  max,
  step,
  className = "",
  ...rest
}: {
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step?: number;
  className?: string;
  "aria-label"?: string;
  id?: string;
}) {
  const [text, setText] = useState<string | null>(null);

  return (
    <input
      {...rest}
      type="text"
      inputMode="decimal"
      dir="ltr"
      value={text ?? String(value)}
      onChange={(e) => {
        const raw = e.target.value;
        setText(raw);
        const n = parseFloat(raw.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٫,]/g, "."));
        if (Number.isFinite(n) && n >= min && n <= max) onChange(n);
      }}
      onBlur={() => setText(null)}
      onKeyDown={(e) => {
        if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
        e.preventDefault();
        const s = step ?? 1;
        const n = Math.min(max, Math.max(min, Math.round((value + (e.key === "ArrowUp" ? s : -s)) * 1000) / 1000));
        setText(null);
        onChange(n);
      }}
      className={`${field} font-display ${className}`}
    />
  );
}
