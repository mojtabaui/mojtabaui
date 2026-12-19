import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn, focusRing } from "./styles";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md";

const VARIANT: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--violet-deep)] text-white hover:brightness-110 border border-transparent shadow-[0_1px_2px_rgba(0,0,0,0.12)]",
  secondary:
    "bg-[var(--card)] text-[var(--ink-2)] border border-[var(--line-strong)]/60 hover:border-[var(--line-strong)] hover:text-[var(--ink)] hover:bg-[var(--card-raised)]",
  ghost:
    "bg-transparent text-[var(--ink-3)] border border-transparent hover:text-[var(--ink)] hover:bg-[var(--card-raised)]",
  danger:
    "bg-transparent text-[var(--danger)] border border-[var(--danger)]/40 hover:bg-[var(--danger)]/10",
};

const SIZE: Record<ButtonSize, string> = {
  // روی موبایل همه ۴۴ پیکسل؛ روی دسکتاپ کمی فشرده‌تر
  sm: "min-h-11 sm:min-h-8 px-3 text-xs gap-1.5 rounded-lg",
  md: "min-h-11 sm:min-h-10 px-4 text-sm gap-2 rounded-lg",
};

export function buttonClass(variant: ButtonVariant = "secondary", size: ButtonSize = "md") {
  return cn(
    "inline-flex items-center justify-center font-body font-medium whitespace-nowrap transition-[color,background-color,border-color,filter] disabled:opacity-50 disabled:pointer-events-none",
    focusRing,
    VARIANT[variant],
    SIZE[size],
  );
}

type Common = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  className?: string;
  children?: React.ReactNode;
};

export function Button({
  variant,
  size,
  icon: Icon,
  className,
  children,
  type = "button",
  ...rest
}: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={cn(buttonClass(variant, size), className)} {...rest}>
      {Icon && <Icon size={size === "sm" ? 14 : 16} aria-hidden className="shrink-0" />}
      {children}
    </button>
  );
}

/** لینک داخلی با ظاهر دکمه */
export function ButtonLink({
  href,
  variant,
  size,
  icon: Icon,
  className,
  children,
  ...rest
}: Common & { href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const external = /^https?:|^\/api\//.test(href) || rest.target === "_blank";
  const cls = cn(buttonClass(variant, size), className);
  const inner = (
    <>
      {Icon && <Icon size={size === "sm" ? 14 : 16} aria-hidden className="shrink-0" />}
      {children}
    </>
  );
  // مسیرهای /api فایل برمی‌گردونن؛ Link پیش‌واکشی‌شون می‌کرد
  if (external) {
    return (
      <a href={href} className={cls} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

const ICON_BTN =
  "inline-flex items-center justify-center shrink-0 size-11 sm:size-8 rounded-lg hover:bg-[var(--card-raised)] disabled:opacity-40 disabled:pointer-events-none transition-colors";

const ICON_TONE = {
  default: "text-[var(--ink-4)] hover:text-[var(--ink)]",
  danger: "text-[var(--ink-4)] hover:text-[var(--danger)] hover:bg-[var(--danger)]/10",
  active: "text-[var(--warn)] hover:text-[var(--warn)]",
} as const;

/** دکمهٔ فقط‌آیکن؛ label هم title می‌شه هم aria-label */
export function IconButton({
  icon: Icon,
  label,
  tone = "default",
  className,
  type = "button",
  ...rest
}: {
  icon: LucideIcon;
  label: string;
  tone?: "default" | "danger" | "active";
  className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">) {
  return (
    <button
      type={type}
      title={label}
      aria-label={label}
      className={cn(
        ICON_BTN,
        focusRing,
        ICON_TONE[tone],
        className,
      )}
      {...rest}
    >
      <Icon size={15} aria-hidden />
    </button>
  );
}

/** لینکِ فقط‌آیکن (دیدن نامه، دانلود و …) با قاب */
export function IconLink({
  icon: Icon,
  label,
  className,
  ...rest
}: {
  icon: LucideIcon;
  label: string;
  className?: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children">) {
  return (
    <a
      title={label}
      aria-label={label}
      className={cn(
        ICON_BTN,
        focusRing,
        ICON_TONE.default,
        "border border-[var(--line-strong)]/50 hover:border-[var(--violet)]/60",
        className,
      )}
      {...rest}
    >
      <Icon size={15} aria-hidden />
    </a>
  );
}
