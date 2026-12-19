"use client";

import { Check, X } from "lucide-react";
import { cn, focusRing } from "@/components/admin/ui/styles";

/**
 * مرحلهٔ دوم حذف‌های دومرحله‌ای: «حذف» قرمز و «بی‌خیال».
 * متن داره، نه فقط آیکن، تا معلوم باشه کلیک بعدی چی کار می‌کنه.
 */
export default function ConfirmDelete({
  onConfirm,
  onCancel,
  busy = false,
  question,
}: {
  onConfirm: () => void;
  onCancel: () => void;
  busy?: boolean;
  question?: React.ReactNode;
}) {
  const base =
    "inline-flex items-center gap-1 min-h-11 sm:min-h-8 rounded-md border px-2 font-body text-xs font-medium transition-colors disabled:opacity-50";
  return (
    <div className="inline-flex items-center gap-1 shrink-0">
      {question && <span className="font-body text-xs text-[var(--ink-3)] me-1">{question}</span>}
      <button
        type="button"
        onClick={onConfirm}
        disabled={busy}
        aria-label="بله، حذف کن"
        className={cn(
          base,
          focusRing,
          // متن به رنگ زمینه: روی صورتیِ حالت تیره و زرشکیِ حالت روشن هر دو خوانا
          "text-[var(--page)] bg-[var(--danger)] border-transparent hover:brightness-110",
        )}
      >
        <Check size={13} aria-hidden />
        حذف
      </button>
      <button
        type="button"
        onClick={onCancel}
        disabled={busy}
        aria-label="بی‌خیال"
        className={cn(
          base,
          focusRing,
          "text-[var(--ink-3)] border-[var(--line-strong)]/60 hover:text-[var(--ink)]",
        )}
      >
        <X size={13} aria-hidden />
      </button>
    </div>
  );
}
