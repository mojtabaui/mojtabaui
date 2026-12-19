/**
 * کلاس‌های مشترک پنل.
 *
 * همهٔ رنگ‌ها از توکن‌های `.panel` در globals.css میان، پس حالت روشن و
 * تیره بدون شرط جدا کار می‌کنن. هر کنترلی که اینجا تعریف شده یک حلقهٔ
 * فوکوس دیدنی داره و روی موبایل دست‌کم ۴۴ پیکسل ارتفاع.
 */
export { clsx as cn } from "clsx";

/** حلقهٔ فوکوس کیبورد؛ با کلیک ماوس دیده نمی‌شه */
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--violet)]";

/** کادر ورودی استاندارد فرم‌ها */
export const field =
  "w-full min-h-11 sm:min-h-10 bg-[var(--page)] border border-[var(--line-strong)]/70 rounded-lg px-3 py-2 font-body text-sm text-[var(--ink)] placeholder:text-[var(--ink-4)] hover:border-[var(--line-strong)] focus:outline-none focus:border-[var(--violet)] focus:ring-2 focus:ring-[var(--violet)]/25 disabled:opacity-60 transition-colors";

/** کادر ویرایشِ داخل جدول — تا وقتی فوکوس نگرفته شبیه متن معمولیه */
export const cellField =
  "w-full min-h-9 bg-transparent border border-transparent hover:border-[var(--line-strong)]/60 focus:border-[var(--violet)] focus:bg-[var(--page)] focus:ring-2 focus:ring-[var(--violet)]/20 rounded-md px-2.5 py-1.5 font-body text-sm text-[var(--ink)] placeholder:text-[var(--ink-4)] focus:outline-none disabled:opacity-60 transition-colors";

/** برچسب بالای هر فیلد */
export const label = "block font-body text-xs font-medium text-[var(--ink-3)] mb-1.5";

/** توضیح کوچک زیر فیلد */
export const hint = "mt-1.5 font-body text-xs text-[var(--ink-4)] leading-6";

/** کد و شناسه‌های لاتین (کد گواهی، کلید لایسنس) */
export const mono = "font-mono text-xs tracking-wider";

/** دکمه‌های فیلتر لینکی (تب‌ها و چیپ‌ها) */
export function chip(active: boolean) {
  return `inline-flex items-center gap-1.5 min-h-11 sm:min-h-9 px-3.5 rounded-lg border font-body text-sm transition-colors ${focusRing} ${
    active
      ? "border-[var(--violet)]/60 bg-[var(--violet)]/12 text-[var(--ink)] font-medium"
      : "border-[var(--line)] bg-[var(--card)] text-[var(--ink-3)] hover:text-[var(--ink)] hover:border-[var(--line-strong)]"
  }`;
}
