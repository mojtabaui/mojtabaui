import { cn } from "./styles";

/**
 * ظرف جدول. برای جدول‌های بلند `sticky` بده: ظرف خودش اسکرول می‌خوره و
 * سرستون‌ها بالای کادر می‌چسبن (اسکرول افقی و چسبیدن به بالای صفحه با هم
 * جور نمی‌شن، پس ارتفاع ظرف محدود می‌شه).
 */
export function TableWrap({
  children,
  sticky = false,
  maxHeight = "calc(100dvh - 14rem)",
  className,
}: {
  children: React.ReactNode;
  sticky?: boolean;
  maxHeight?: string;
  className?: string;
}) {
  return (
    <div
      className={cn("overflow-auto overscroll-contain", className)}
      style={sticky ? { maxHeight } : undefined}
      // اسکرول‌شونده‌ها باید با کیبورد هم برسن
      tabIndex={0}
      role="region"
      aria-label="جدول"
    >
      {children}
    </div>
  );
}

/** کلاس‌های مشترک جدول — به‌صورت رشته تا ردیف‌های کلاینتی هم استفاده کنن */
export const table = "w-full border-separate border-spacing-0 text-right font-body text-sm";

/** سرستون؛ داخل TableWrap با sticky به بالای کادر می‌چسبه */
export const th =
  "sticky top-0 z-[2] bg-[var(--card-raised)] border-b border-[var(--line)] px-3 py-2.5 text-right font-body text-xs font-medium text-[var(--ink-4)] whitespace-nowrap";

export const td = "border-b border-[var(--line)] px-3 py-2.5";

/** ردیف با هاور ملایم */
export const tr = "hover:bg-[var(--card-raised)]/60 transition-colors";
