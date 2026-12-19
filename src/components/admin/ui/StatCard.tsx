import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn, focusRing } from "./styles";

/**
 * کارت عدد. اگه href داشته باشه کل کارت لینکه.
 * عدد باید از قبل فارسی شده باشه (toPersianDigits) تا اینجا قالب‌بندی نشه.
 */
export function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  tone = "var(--ink)",
  href,
}: {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  icon?: LucideIcon;
  /** رنگ آیکن (و عدد اگه آیکن نباشه) */
  tone?: string;
  href?: string;
}) {
  const body = (
    <>
      <div className="flex items-center justify-between gap-2">
        <p className="font-body text-xs text-[var(--ink-4)] truncate">{label}</p>
        {Icon && (
          <span
            className="grid place-items-center size-7 rounded-md shrink-0"
            style={{ color: tone, backgroundColor: `color-mix(in srgb, ${tone} 13%, transparent)` }}
          >
            <Icon size={14} aria-hidden />
          </span>
        )}
      </div>
      <p
        className="font-body font-bold text-2xl leading-none mt-2.5 tabular-nums"
        style={{ color: Icon ? "var(--ink)" : tone }}
      >
        {value}
      </p>
      {sub && <p className="font-body text-xs text-[var(--ink-4)] mt-2 truncate">{sub}</p>}
    </>
  );

  const cls =
    "block bg-[var(--card)] border border-[var(--line)] rounded-xl px-4 py-3.5 shadow-[0_1px_2px_rgba(26,23,20,0.04)]";

  if (href) {
    return (
      <Link
        href={href}
        className={cn(cls, focusRing, "hover:border-[var(--violet)]/45 hover:bg-[var(--card-raised)] transition-colors")}
      >
        {body}
      </Link>
    );
  }
  return <div className={cls}>{body}</div>;
}

/** ردیف کارت‌های عدد — روی موبایل دوتایی */
export function StatGrid({ children, cols = 4 }: { children: React.ReactNode; cols?: 3 | 4 }) {
  return (
    <div className={cn("grid grid-cols-2 gap-3", cols === 4 ? "lg:grid-cols-4" : "sm:grid-cols-3")}>
      {children}
    </div>
  );
}
