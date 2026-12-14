import { NextRequest, NextResponse } from "next/server";
import { normalizePhone } from "@/lib/auth/identity";
import { OTP_COOKIE, OTP_RESEND_SEC, OTP_TTL_SEC, makeOtpToken, newOtpCode, otpIssuedAt } from "@/lib/auth/otp";
import { sendOtpSms, smsEnabled } from "@/lib/auth/sms";

/** ارسال کد ورود پیامکی. بدنه: { phone } */
export async function POST(req: NextRequest) {
  if (!smsEnabled()) {
    return NextResponse.json({ error: "ورود با پیامک هنوز فعال نشده" }, { status: 503 });
  }
  const { phone: raw } = await req.json().catch(() => ({ phone: "" }));
  const phone = normalizePhone(String(raw ?? ""));
  if (!phone) {
    return NextResponse.json({ error: "شمارهٔ موبایل درست نیست" }, { status: 400 });
  }

  const issued = otpIssuedAt(req.cookies.get(OTP_COOKIE)?.value);
  if (issued && Date.now() - issued < OTP_RESEND_SEC * 1000) {
    const wait = Math.ceil((OTP_RESEND_SEC * 1000 - (Date.now() - issued)) / 1000);
    return NextResponse.json({ error: `${wait} ثانیهٔ دیگه دوباره امتحان کن`, wait }, { status: 429 });
  }

  const code = newOtpCode();
  try {
    await sendOtpSms(phone, code);
  } catch {
    return NextResponse.json({ error: "ارسال پیامک ناموفق بود؛ کمی بعد دوباره امتحان کن" }, { status: 502 });
  }

  const res = NextResponse.json({ ok: true, ttl: OTP_TTL_SEC, resend: OTP_RESEND_SEC });
  res.cookies.set(OTP_COOKIE, makeOtpToken(phone, code), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: OTP_TTL_SEC,
  });
  return res;
}
