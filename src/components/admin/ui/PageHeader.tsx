import type { LucideIcon } from "lucide-react";
import { cn } from "./styles";

const WIDTH = {
  narrow: "max-w-4xl",
  default: "max-w-6xl",
  wide: "max-w-none",
} as const;

/** ظرف محتوای هر صفحه؛ فاصله‌ها و عرض یک‌جا تعریف شده */
export function Page({
  width = "default",
  className,
  children,
}: {
  width?: keyof typeof WIDTH;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6", WIDTH[width], className)}>
      {children}
    </div>
  );
}

/**
 * سربرگ صفحه: آیکن، عنوان، توضیح کوتاه و دکمه‌های اصلی.
 * دکمهٔ «برگشت» دیگه لازم نیست، سایدبار همیشه هست.
 */
export function PageHeader({
  title,
  icon: Icon,
  accent = "var(--violet)",
  description,
  meta,
  actions,
  eyebrow,
}: {
  title: string;
  icon?: LucideIcon;
  accent?: string;
  description?: React.ReactNode;
  /** خلاصهٔ عددی کنار عنوان */
  meta?: React.ReactNode;
  actions?: React.ReactNode;
  eyebrow?: string;
}) {
  return (
    <header className="flex items-start justify-between gap-4 flex-wrap">
      <div className="flex items-start gap-3.5 min-w-0">
        {Icon && (
          <span
            className="hidden sm:grid place-items-center size-11 rounded-xl shrink-0 border"
            style={{
              color: accent,
              backgroundColor: `color-mix(in srgb, ${accent} 12%, transparent)`,
              borderColor: `color-mix(in srgb, ${accent} 25%, transparent)`,
            }}
          >
            <Icon size={20} aria-hidden />
          </span>
        )}
        <div className="min-w-0">
          {eyebrow && (
            <p className="font-body text-xs text-[var(--ink-4)] mb-1">{eyebrow}</p>
          )}
          <div className="flex items-baseline gap-3 flex-wrap">
            <h1 className="font-body font-bold text-[var(--ink)] text-xl sm:text-2xl leading-tight">
              {title}
            </h1>
            {meta && <span className="font-body text-sm text-[var(--ink-4)]">{meta}</span>}
          </div>
          {description && (
            <div className="font-body text-sm text-[var(--ink-3)] mt-2 leading-7 max-w-2xl">
              {description}
            </div>
          )}
        </div>
      </div>
      {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
    </header>
  );
}

/** نوار فیلترِ بالای جدول‌ها */
export function Toolbar({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "bg-[var(--card)] border border-[var(--line)] rounded-xl p-3 sm:p-4 shadow-[0_1px_2px_rgba(26,23,20,0.04)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
