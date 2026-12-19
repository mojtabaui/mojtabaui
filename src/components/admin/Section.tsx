import type { LucideIcon } from "lucide-react";
import { Card, CardHeader, EmptyState, ScrollArea } from "@/components/admin/ui";

/**
 * پوستهٔ مشترک بخش‌های پنل — حالا فقط یک میان‌بر روی Card و CardHeader
 * از کیت ui، تا هر جایی که هنوز Section صدا می‌زنه همون ظاهر جدید رو بگیره.
 */
export function Section({
  title,
  icon,
  accent = "var(--ink-4)",
  meta,
  href,
  hrefLabel,
  description,
  actions,
  children,
}: {
  title: string;
  icon?: LucideIcon;
  /** رنگ آیکن سرتیتر، برای اینکه بخش‌ها از هم قابل تشخیص باشن */
  accent?: string;
  /** شمارش یا توضیح کوتاه سمت چپ */
  meta?: React.ReactNode;
  href?: string;
  hrefLabel?: string;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader
        title={title}
        icon={icon}
        accent={accent}
        meta={meta}
        href={href}
        hrefLabel={hrefLabel}
        description={description}
        actions={actions}
      />
      {children}
    </Card>
  );
}

/** حالت خالی یک بخش */
export function Empty({ icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return <EmptyState icon={icon} title={children} compact />;
}

export { ScrollArea };
