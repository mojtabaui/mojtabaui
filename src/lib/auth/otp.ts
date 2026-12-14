import { createHmac, randomInt, timingSafeEqual } from "crypto";

/**
 * کد یک‌بارمصرف پیامکی، بدون جدول دیتابیس.
 *
 * بعد از ارسال کد، یک توکن امضاشده (شماره، هش کد، زمان انقضا) توی کوکی
 * httpOnly گذاشته می‌شه. موقع ورود، کد واردشده با همین توکن سنجیده می‌شه.
 * کد خودش هیچ‌جا ذخیره نمی‌شه، فقط HMAC‌اش.
 */

export const OTP_COOKIE = "mui_otp";
export const OTP_TTL_SEC = 120;
/** فاصلهٔ مجاز بین دو درخواست کد */
export const OTP_RESEND_SEC = 60;

function secret(): string {
  const s = process.env.NEXTAUTH_SECRET;
  if (!s) throw new Error("NEXTAUTH_SECRET is not set");
  return s;
}

function sign(data: string): string {
  return createHmac("sha256", secret()).update(data).digest("base64url");
}

export function newOtpCode(): string {
  return String(randomInt(10000, 100000));
}

/** توکنی که توی کوکی می‌ره */
export function makeOtpToken(phone: string, code: string, now = Date.now()): string {
  const exp = now + OTP_TTL_SEC * 1000;
  const body = `${phone}.${exp}.${now}`;
  return `${body}.${sign(`${body}.${code}`)}`;
}

/** زمان صدور توکن، برای جلوگیری از درخواست پشت‌سرهم */
export function otpIssuedAt(token: string | undefined): number | null {
  if (!token) return null;
  const parts = token.split(".");
  return parts.length === 4 ? Number(parts[2]) || null : null;
}

export function verifyOtp(token: string | undefined, phone: string, code: string): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 4) return false;
  const [tPhone, exp, issued, mac] = parts;
  if (tPhone !== phone || Date.now() > Number(exp)) return false;
  const expected = sign(`${tPhone}.${exp}.${issued}.${code}`);
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function readCookie(header: string | undefined | null, name: string): string | undefined {
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return undefined;
}
