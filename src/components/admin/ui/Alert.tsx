import { CircleAlert, Info, TriangleAlert } from "lucide-react";
import { cn } from "./styles";

const TONES = {
  warn: { c: "var(--warn)", Icon: TriangleAlert },
  danger: { c: "var(--danger)", Icon: CircleAlert },
  info: { c: "var(--info)", Icon: Info },
} as const;

/** پیام‌های سطح صفحه (جدول دیتابیس نیست، کلید API تنظیم نشده و …) */
export function Alert({
  tone = "warn",
  title,
  children,
  className,
}: {
  tone?: keyof typeof TONES;
  title?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  const { c, Icon } = TONES[tone];
  return (
    <div
      role="alert"
      className={cn("flex items-start gap-3 rounded-xl border px-4 py-3.5", className)}
      style={{
        backgroundColor: `color-mix(in srgb, ${c} 9%, transparent)`,
        borderColor: `color-mix(in srgb, ${c} 35%, transparent)`,
      }}
    >
      <Icon size={17} className="shrink-0 mt-0.5" style={{ color: c }} aria-hidden />
      <div className="min-w-0 font-body text-sm text-[var(--ink-2)] leading-7">
        {title && <p className="font-semibold text-[var(--ink)]">{title}</p>}
        {children}
      </div>
    </div>
  );
}

/** دستور ترمینال داخل متن */
export function Code({ children }: { children: React.ReactNode }) {
  return (
    <code
      dir="ltr"
      className="font-mono text-xs bg-[var(--page)] border border-[var(--line)] px-1.5 py-0.5 rounded"
    >
      {children}
    </code>
  );
}
