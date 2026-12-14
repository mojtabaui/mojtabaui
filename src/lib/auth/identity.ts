/**
 * شناسهٔ ورود: کاربر می‌تونه با ایمیل یا شمارهٔ موبایل ثبت‌نام و وارد بشه.
 *
 * ستون email توی دیتابیس اجباری و یکتاست. برای اینکه بدون تغییر اسکیمای
 * دیتابیسِ زنده ثبت‌نام با موبایل ممکن بشه، کسی که فقط موبایل داده یک
 * ایمیلِ جانشین می‌گیره (<شماره>@phone.mojtabaui.ir) و شماره‌اش توی ستون
 * phone می‌شینه. هر جا ایمیل به کاربر نشون داده می‌شه از displayIdentity
 * استفاده کن تا این جانشین دیده نشه.
 */

export const PHONE_EMAIL_DOMAIN = "phone.mojtabaui.ir";

const FA = "۰۱۲۳۴۵۶۷۸۹";
const AR = "٠١٢٣٤٥٦٧٨٩";

/** رقم فارسی و عربی رو لاتین می‌کنه */
export function toLatinDigits(s: string): string {
  return s.replace(/[۰-۹٠-٩]/g, (d) => {
    const i = FA.indexOf(d);
    return String(i >= 0 ? i : AR.indexOf(d));
  });
}

/** موبایل ایران رو به شکل 09xxxxxxxxx برمی‌گردونه، یا null */
export function normalizePhone(raw: string): string | null {
  let s = toLatinDigits(raw).replace(/[\s\-()]/g, "");
  if (s.startsWith("+98")) s = "0" + s.slice(3);
  else if (s.startsWith("0098")) s = "0" + s.slice(4);
  else if (s.startsWith("98") && s.length === 12) s = "0" + s.slice(2);
  else if (s.startsWith("9") && s.length === 10) s = "0" + s;
  return /^09\d{9}$/.test(s) ? s : null;
}

export function normalizeEmail(raw: string): string | null {
  const s = toLatinDigits(raw).trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) ? s : null;
}

export type Identity = { kind: "email"; email: string } | { kind: "phone"; phone: string };

/** ورودیِ «ایمیل یا موبایل» رو تشخیص می‌ده */
export function parseIdentity(raw: string): Identity | null {
  if (!raw) return null;
  if (raw.includes("@")) {
    const email = normalizeEmail(raw);
    return email ? { kind: "email", email } : null;
  }
  const phone = normalizePhone(raw);
  return phone ? { kind: "phone", phone } : null;
}

export function phoneEmail(phone: string): string {
  return `${phone}@${PHONE_EMAIL_DOMAIN}`;
}

export function isPhoneEmail(email: string | null | undefined): boolean {
  return !!email && email.endsWith(`@${PHONE_EMAIL_DOMAIN}`);
}

/** چیزی که به کاربر نشون داده می‌شه: ایمیل واقعی، یا شماره */
export function displayIdentity(user: { email?: string | null; phone?: string | null }): string {
  if (user.email && !isPhoneEmail(user.email)) return user.email;
  return user.phone ?? user.email?.split("@")[0] ?? "";
}
