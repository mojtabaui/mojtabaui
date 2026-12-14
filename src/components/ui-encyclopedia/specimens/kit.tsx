import type { ReactNode } from "react";
import type { StateKey } from "@/lib/ui-components/types";

/**
 * نمونه‌های حالت‌ها با HTML و CSS واقعی، در رنگ‌های سایت. همه‌شون
 * تصویرن نه کنترل واقعی: aria-hidden و بدون فوکوس، تا صفحه‌خوان و
 * Tab گیر یک ردیف دکمهٔ تقلبی نیفتن.
 */

export type Specimen = (state: StateKey) => ReactNode;

/** حلقهٔ فوکوس شبیه‌سازی‌شده؛ همون چیزی که focus-visible سایت می‌کشه */
export const RING = "outline outline-2 outline-offset-2 outline-[#7c5cfc]";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export function Spinner({ className = "" }: { className?: string }) {
  return (
    <span
      className={cx("inline-block w-3.5 h-3.5 rounded-full border-2 border-current border-l-transparent", className)}
    />
  );
}

/** نشانگر موس روی نمونهٔ هاور، تا معلوم باشه این حالت از کجا میاد */
export function Cursor({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={cx("absolute w-4 h-4 drop-shadow-sm pointer-events-none", className)}
      aria-hidden
    >
      <path d="M3 1.5l9.5 7.2-4.2.6-2.1 3.9z" fill="#fff" stroke="#1a1714" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}
