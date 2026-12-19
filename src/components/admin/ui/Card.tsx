import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn, focusRing } from "./styles";

/** پوستهٔ همهٔ بلوک‌های پنل */
export function Card({
  className,
  children,
  as: Tag = "section",
  ...rest
}: {
  className?: string;
  children: React.ReactNode;
  as?: "section" | "div" | "article";
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag
      className={cn(
        "bg-[var(--card)] border border-[var(--line)] rounded-xl shadow-[0_1px_2px_rgba(26,23,20,0.04)] overflow-hidden",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * سرتیتر کارت: آیکن کوچک، عنوان، و سمت چپ شمارش یا لینک «دیدن همه».
 * عنوان h2 است چون h1 مال سربرگ صفحه‌ست.
 */
export function CardHeader({
  title,
  icon: Icon,
  accent = "var(--ink-4)",
  description,
  meta,
  href,
  hrefLabel,
  actions,
}: {
  title: string;
  icon?: LucideIcon;
  accent?: string;
  description?: React.ReactNode;
  meta?: React.ReactNode;
  href?: string;
  hrefLabel?: string;
  actions?: React.ReactNode;
}) {
  return (
    <header className="px-4 sm:px-5 py-3.5 border-b border-[var(--line)] flex items-center justify-between gap-3 flex-wrap">
      <div className="min-w-0">
        <h2 className="font-body font-semibold text-[var(--ink)] text-sm flex items-center gap-2 min-w-0">
          {Icon && (
            <span
              className="grid place-items-center size-7 rounded-md shrink-0"
              style={{ color: accent, backgroundColor: `color-mix(in srgb, ${accent} 13%, transparent)` }}
            >
              <Icon size={14} aria-hidden />
            </span>
          )}
          <span className="truncate">{title}</span>
        </h2>
        {description && (
          <p className="font-body text-xs text-[var(--ink-4)] mt-1 leading-6">{description}</p>
        )}
      </div>

      <div className="flex items-center gap-3 shrink-0">
        {meta && <span className="font-body text-xs text-[var(--ink-4)]">{meta}</span>}
        {href && (
          <Link
            href={href}
            className={cn(
              "inline-flex items-center min-h-11 sm:min-h-0 font-body text-xs font-medium text-[var(--violet)] hover:underline underline-offset-4 rounded",
              focusRing,
            )}
          >
            {hrefLabel} ←
          </Link>
        )}
        {actions}
      </div>
    </header>
  );
}

export function CardBody({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("px-4 sm:px-5 py-4", className)}>{children}</div>;
}

/** فهرستِ ردیفی داخل کارت با خط جداکننده */
export function List({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("divide-y divide-[var(--line)]", className)}>{children}</div>;
}

/**
 * فهرست‌های بلند رو محدود می‌کنه تا صد ردیف صفحه رو نبلعه.
 */
export function ScrollArea({
  children,
  max = "26rem",
}: {
  children: React.ReactNode;
  max?: string;
}) {
  return (
    <div className="overflow-y-auto overscroll-contain" style={{ maxHeight: max }}>
      {children}
    </div>
  );
}
