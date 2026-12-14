/**
 * ارسال پیامک کد ورود.
 *
 * پنل پیامکی هنوز وصل نشده. برای وصل کردنش فقط متغیرهای محیطی رو توی
 * Vercel بذار؛ کد لازم نیست تغییر کنه:
 *
 *   SMS_PROVIDER = kavenegar | smsir | melipayamak
 *   SMS_API_KEY  = کلید API پنل
 *   SMS_TEMPLATE = اسم یا شناسهٔ قالب «وریفای» که توی پنل ساختی
 *                  (کاوه‌نگار: نام قالب، sms.ir: شناسهٔ عددی قالب با پارامتر CODE،
 *                   ملی‌پیامک: bodyId)
 *   SMS_USERNAME = فقط ملی‌پیامک: نام کاربری (کلید API جای رمز می‌شینه)
 *
 * تا وقتی این‌ها نباشن، ورود با پیامک توی فرم نشون داده نمی‌شه و ثبت‌نام
 * و ورود با رمز عبور کار می‌کنه.
 */

type Provider = "kavenegar" | "smsir" | "melipayamak";

function provider(): Provider | null {
  const p = process.env.SMS_PROVIDER?.toLowerCase();
  if (!process.env.SMS_API_KEY || !process.env.SMS_TEMPLATE) return null;
  return p === "kavenegar" || p === "smsir" || p === "melipayamak" ? p : null;
}

export function smsEnabled(): boolean {
  return provider() !== null;
}

/** کد رو با قالب وریفای پنل می‌فرسته. خطا رو پرتاب می‌کنه. */
export async function sendOtpSms(phone: string, code: string): Promise<void> {
  const p = provider();
  const key = process.env.SMS_API_KEY!;
  const template = process.env.SMS_TEMPLATE!;
  if (!p) throw new Error("SMS provider is not configured");

  let res: Response;
  if (p === "kavenegar") {
    const q = new URLSearchParams({ receptor: phone, token: code, template });
    res = await fetch(`https://api.kavenegar.com/v1/${key}/verify/lookup.json?${q}`, { method: "POST" });
  } else if (p === "smsir") {
    res = await fetch("https://api.sms.ir/v1/send/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "text/plain", "x-api-key": key },
      body: JSON.stringify({
        mobile: phone,
        templateId: Number(template),
        parameters: [{ name: "CODE", value: code }],
      }),
    });
  } else {
    res = await fetch("https://rest.payamak-panel.com/api/SendSMS/BaseServiceNumber", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        username: process.env.SMS_USERNAME ?? "",
        password: key,
        text: code,
        to: phone,
        bodyId: template,
      }),
    });
  }
  if (!res.ok) throw new Error(`SMS send failed: ${res.status}`);
}
