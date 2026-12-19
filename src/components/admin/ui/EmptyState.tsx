import type { LucideIcon } from "lucide-react";

/** حالت خالی: آیکن در قاب، یک جملهٔ اصلی، و در صورت نیاز راهنما یا دکمه */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  compact = false,
}: {
  icon: LucideIcon;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <div className={`px-6 text-center ${compact ? "py-10" : "py-16"}`}>
      <span className="mx-auto mb-3 grid place-items-center size-11 rounded-xl bg-[var(--card-raised)] border border-[var(--line)] text-[var(--ink-faint)]">
        <Icon size={20} aria-hidden />
      </span>
      <p className="font-body text-sm font-medium text-[var(--ink-2)]">{title}</p>
      {description && (
        <p className="font-body text-xs text-[var(--ink-4)] mt-1.5 leading-6 max-w-sm mx-auto">
          {description}
        </p>
      )}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}
