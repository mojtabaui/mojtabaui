"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  ArrowUpLeft,
  Award,
  Briefcase,
  GraduationCap,
  KeyRound,
  LayoutDashboard,
  Lightbulb,
  Link2,
  ListChecks,
  LogOut,
  Megaphone,
  Menu,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import PanelThemeToggle from "@/components/admin/PanelThemeToggle";
import { cn, focusRing } from "@/components/admin/ui/styles";
import { toPersianDigits } from "@/lib/persian-months";

type BadgeKey = "messages" | "quadcamp";

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  /** شمارندهٔ «تازه» کنار آیتم */
  badge?: BadgeKey;
};

const NAV: { title: string; items: NavItem[] }[] = [
  {
    title: "",
    items: [{ href: "/admin", label: "داشبورد", icon: LayoutDashboard, badge: "messages" }],
  },
  {
    title: "دانشجوها",
    items: [
      { href: "/admin/students", label: "ویدیویی + منتور", icon: GraduationCap },
      { href: "/admin/infinity", label: "بی‌نهایت", icon: ListChecks },
      { href: "/admin/topics", label: "موضوع‌های پروژه", icon: Lightbulb },
      { href: "/admin/teamup", label: "تکی یا گروهی", icon: Users },
    ],
  },
  {
    title: "فروش و صدور",
    items: [
      { href: "/admin/licenses", label: "لایسنس اسپات‌پلیر", icon: KeyRound },
      { href: "/admin/certificates", label: "گواهی‌ها", icon: Award },
      { href: "/admin/campaigns", label: "کمپین‌ها", icon: Megaphone },
    ],
  },
  {
    title: "ورودی‌ها",
    items: [{ href: "/admin/quadcamp", label: "ثبت‌نام کوادکمپ", icon: Briefcase, badge: "quadcamp" }],
  },
];

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * پوستهٔ پنل: سایدبار ثابت سمت راست روی دسکتاپ، و کشوی کناری روی موبایل.
 *
 * کشوی بسته با invisible از ترتیب تب و صفحه‌خوان هم بیرون می‌ره، نه فقط از
 * دید. جابه‌جایی‌اش فقط transform است و با Reduce Motion بی‌انیمیشن باز می‌شه.
 */
export default function AdminShell({
  user,
  badges,
  children,
}: {
  user: { name: string | null; email: string | null };
  badges: Partial<Record<BadgeKey, number>>;
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "/admin";
  const [open, setOpen] = useState(false);

  // Esc کشو رو می‌بنده و تا بازه صفحهٔ پشتش اسکرول نمی‌خوره
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = NAV.flatMap((g) => g.items).find((i) => isActive(pathname, i.href));

  return (
    <div className="min-h-dvh bg-[var(--page)] text-[var(--ink)]">
      {/* ── نوار بالای موبایل ── */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between gap-3 h-14 px-3 border-b border-[var(--line)] bg-[var(--card)]/90 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="باز کردن منو"
          aria-expanded={open}
          aria-controls="admin-sidebar"
          className={cn(
            "grid place-items-center size-11 rounded-lg text-[var(--ink-2)] hover:bg-[var(--card-raised)]",
            focusRing,
          )}
        >
          <Menu size={20} aria-hidden />
        </button>
        <span className="font-body font-semibold text-sm text-[var(--ink)] truncate">
          {current?.label ?? "پنل مدیریت"}
        </span>
        <Link
          href="/admin"
          aria-label="داشبورد"
          className={cn("grid place-items-center size-11 rounded-lg", focusRing)}
        >
          <Brand small />
        </Link>
      </header>

      {/* ── پس‌زمینهٔ کشو ── */}
      {open && (
        <div
          aria-hidden
          onClick={() => setOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-[#1a1714]/50 backdrop-blur-[2px]"
        />
      )}

      {/* ── سایدبار ── */}
      <aside
        id="admin-sidebar"
        aria-label="ناوبری پنل"
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-[17rem] flex flex-col bg-[var(--card)] border-l border-[var(--line)]",
          "transition-[transform,visibility] duration-200 ease-out motion-reduce:transition-none",
          "lg:translate-x-0 lg:visible lg:z-20",
          open ? "translate-x-0 visible shadow-2xl" : "max-lg:translate-x-full max-lg:invisible",
        )}
      >
        <div className="flex items-center justify-between gap-2 h-16 px-4 border-b border-[var(--line)] shrink-0">
          <Link
            href="/admin"
            onClick={() => setOpen(false)}
            className={cn("flex items-center gap-2.5 min-w-0 rounded-lg", focusRing)}
          >
            <Brand />
            <span className="min-w-0">
              <span className="block font-body font-bold text-sm text-[var(--ink)] leading-5">
                پنل مدیریت
              </span>
              <span className="block font-body text-[11px] text-[var(--ink-4)] leading-4 truncate">
                مدرسه دیزاین ملینا
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="بستن منو"
            className={cn(
              "lg:hidden grid place-items-center size-11 rounded-lg text-[var(--ink-3)] hover:bg-[var(--card-raised)]",
              focusRing,
            )}
          >
            <X size={18} aria-hidden />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto overscroll-contain px-3 py-4 space-y-5">
          {NAV.map((group, gi) => (
            <div key={gi}>
              {group.title && (
                <p className="px-3 mb-1.5 font-body text-[11px] font-medium text-[var(--ink-4)]">
                  {group.title}
                </p>
              )}
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const active = isActive(pathname, item.href);
                  const count = item.badge ? badges[item.badge] ?? 0 : 0;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative flex items-center gap-3 min-h-11 sm:min-h-10 rounded-lg px-3 font-body text-sm transition-colors",
                          focusRing,
                          active
                            ? "bg-[var(--violet)]/12 text-[var(--ink)] font-semibold"
                            : "text-[var(--ink-3)] hover:text-[var(--ink)] hover:bg-[var(--card-raised)]",
                        )}
                      >
                        {active && (
                          <span
                            aria-hidden
                            className="absolute right-0 top-2 bottom-2 w-[3px] rounded-l-full bg-[var(--violet)]"
                          />
                        )}
                        <item.icon
                          size={17}
                          aria-hidden
                          className={active ? "text-[var(--violet)]" : "text-[var(--ink-4)]"}
                        />
                        <span className="flex-1 truncate">{item.label}</span>
                        {count > 0 && (
                          <span
                            className="min-w-5 h-5 px-1.5 grid place-items-center rounded-full bg-[var(--warn)]/15 text-[var(--warn)] font-body text-[11px] font-semibold"
                            title={`${toPersianDigits(count)} مورد تازه`}
                          >
                            {toPersianDigits(count)}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div>
            <p className="px-3 mb-1.5 font-body text-[11px] font-medium text-[var(--ink-4)]">لینک‌ها</p>
            <ul className="space-y-0.5">
              <li>
                <a
                  href="/project"
                  target="_blank"
                  rel="noopener"
                  className={cn(
                    "flex items-center gap-3 min-h-11 sm:min-h-10 rounded-lg px-3 font-body text-sm text-[var(--ink-3)] hover:text-[var(--ink)] hover:bg-[var(--card-raised)] transition-colors",
                    focusRing,
                  )}
                >
                  <Link2 size={17} aria-hidden className="text-[var(--ink-4)]" />
                  <span className="flex-1">فرم ثبت موضوع</span>
                  <ArrowUpLeft size={14} aria-hidden className="text-[var(--ink-faint)]" />
                </a>
              </li>
              <li>
                <Link
                  href="/"
                  className={cn(
                    "flex items-center gap-3 min-h-11 sm:min-h-10 rounded-lg px-3 font-body text-sm text-[var(--ink-3)] hover:text-[var(--ink)] hover:bg-[var(--card-raised)] transition-colors",
                    focusRing,
                  )}
                >
                  <ArrowUpLeft size={17} aria-hidden className="text-[var(--ink-4)]" />
                  <span className="flex-1">بازگشت به سایت</span>
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <div className="shrink-0 border-t border-[var(--line)] px-3 py-3 space-y-1">
          <PanelThemeToggle variant="row" />
          <div className="flex items-center gap-2 rounded-lg px-3 py-2">
            <span className="grid place-items-center size-8 rounded-full bg-[var(--violet-deep)] text-white font-body text-xs font-bold shrink-0">
              {(user.name || user.email || "A").trim().charAt(0).toUpperCase()}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-body text-xs font-medium text-[var(--ink-2)] truncate">
                {user.name || "مدیر"}
              </span>
              {user.email && (
                <span dir="ltr" className="block font-body text-[11px] text-[var(--ink-4)] truncate text-right">
                  {user.email}
                </span>
              )}
            </span>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              title="خروج"
              aria-label="خروج از حساب"
              className={cn(
                "grid place-items-center size-11 sm:size-8 rounded-lg text-[var(--ink-4)] hover:text-[var(--danger)] hover:bg-[var(--danger)]/10 transition-colors",
                focusRing,
              )}
            >
              <LogOut size={15} aria-hidden />
            </button>
          </div>
        </div>
      </aside>

      {/* ── محتوا ── */}
      <main id="admin-main" className="lg:pr-[17rem] min-w-0">
        {children}
      </main>
    </div>
  );
}

function Brand({ small = false }: { small?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid place-items-center rounded-lg bg-[var(--violet-deep)] text-white font-display font-bold shrink-0",
        small ? "size-8 text-sm" : "size-9 text-base",
      )}
    >
      م
    </span>
  );
}
