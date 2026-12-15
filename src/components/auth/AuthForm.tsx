"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { Eye, EyeOff, Download, MessageSquareText, KeyRound } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import AuthAside from "@/components/auth/AuthAside";
import { useLang } from "@/components/Providers";

/**
 * فرم ورود و ثبت‌نام.
 * شناسه یک فیلده: ایمیل یا شمارهٔ موبایل، هر کدوم که کاربر راحت‌تره.
 * ورود با کد پیامکی فقط وقتی دیده می‌شه که پنل پیامک روی سرور تنظیم شده باشه.
 */

const COPY = {
  fa: {
    loginTitle: "ورود به حساب",
    loginSub: "با ایمیل یا شمارهٔ موبایلت وارد شو",
    registerTitle: "ساخت حساب رایگان",
    registerSub: "برای دانلود فایل‌ها، ذخیرهٔ پیشرفت و دسترسی به دوره‌ها",
    downloadNote: "بعد از ورود، دانلود فایل خودکار شروع می‌شه.",
    registered: "حسابت ساخته شد.",
    tabPassword: "با رمز عبور",
    tabOtp: "با کد پیامکی",
    name: "نام و نام‌خانوادگی",
    namePh: "مثلاً سارا محمدی",
    identifier: "ایمیل یا شمارهٔ موبایل",
    identifierPh: "0912xxxxxxx  /  name@email.com",
    phone: "شمارهٔ موبایل",
    password: "رمز عبور",
    passwordPh: "حداقل ۸ کاراکتر",
    show: "نمایش رمز",
    hide: "پنهان کردن رمز",
    forgot: "رمز رو یادت رفته؟",
    forgotHelp: "برای بازیابی رمز به پشتیبانی تلگرام پیام بده؛ به‌زودی بازیابی با پیامک هم اضافه می‌شه.",
    code: "کد پیامک‌شده",
    codePh: "کد ۵ رقمی",
    newName: "اگه بار اولته، اسمت (اختیاری)",
    sendCode: "ارسال کد",
    resend: "ارسال دوباره",
    resendIn: (s: number) => `ارسال دوباره تا ${s.toLocaleString("fa-IR")} ثانیه`,
    codeSent: (p: string) => `کد به ${p} فرستاده شد.`,
    changePhone: "تغییر شماره",
    terms: "با قوانین سایت موافقم",
    needTerms: "برای ساخت حساب، قوانین رو تأیید کن",
    shortPassword: "رمز عبور باید حداقل ۸ کاراکتر باشد",
    badIdentifier: "یک ایمیل یا شمارهٔ موبایل درست وارد کن",
    wrong: "شناسه یا رمز عبور اشتباهه",
    wrongCode: "کد درست نیست یا منقضی شده",
    error: "خطایی پیش اومد؛ دوباره امتحان کن",
    login: "ورود",
    loggingIn: "در حال ورود…",
    register: "ساخت حساب",
    registering: "در حال ساخت حساب…",
    noAccount: "حساب نداری؟",
    toRegister: "ثبت‌نام کن",
    haveAccount: "قبلاً ثبت‌نام کردی؟",
    toLogin: "وارد شو",
  },
  en: {
    loginTitle: "Sign in",
    loginSub: "Use your email or mobile number",
    registerTitle: "Create a free account",
    registerSub: "To download files, save your progress and reach your courses",
    downloadNote: "Your download starts right after you sign in.",
    registered: "Your account is ready.",
    tabPassword: "Password",
    tabOtp: "SMS code",
    name: "Full name",
    namePh: "e.g. Sara Mohammadi",
    identifier: "Email or mobile number",
    identifierPh: "0912xxxxxxx  /  name@email.com",
    phone: "Mobile number",
    password: "Password",
    passwordPh: "At least 8 characters",
    show: "Show password",
    hide: "Hide password",
    forgot: "Forgot your password?",
    forgotHelp: "Message support on Telegram to reset it; SMS reset is coming soon.",
    code: "Code from the SMS",
    codePh: "5-digit code",
    newName: "First time here? Your name (optional)",
    sendCode: "Send code",
    resend: "Resend",
    resendIn: (s: number) => `Resend in ${s}s`,
    codeSent: (p: string) => `We sent a code to ${p}.`,
    changePhone: "Change number",
    terms: "I agree to the site's terms",
    needTerms: "Please accept the terms to continue",
    shortPassword: "The password must be at least 8 characters",
    badIdentifier: "Enter a valid email or mobile number",
    wrong: "Wrong email, number or password",
    wrongCode: "That code is wrong or has expired",
    error: "Something went wrong, try again",
    login: "Sign in",
    loggingIn: "Signing in…",
    register: "Create account",
    registering: "Creating your account…",
    noAccount: "No account yet?",
    toRegister: "Create one",
    haveAccount: "Already registered?",
    toLogin: "Sign in",
  },
} as const;

const SUPPORT = "https://t.me/melina_support";

/** فقط مسیرهای داخلی سایت؛ جلوی ریدایرکت به سایت بیرونی رو می‌گیره */
function safeCallback(url: string): string {
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  // پروکسی آدرس کامل می‌فرسته؛ فقط اگه مال همین سایت باشه قبوله
  try {
    const u = new URL(url);
    if (typeof window !== "undefined" && u.origin === window.location.origin) return u.pathname + u.search;
    if (/(^|\.)mojtabaui\.ir$/.test(u.hostname)) return u.pathname + u.search;
  } catch {}
  return "/dashboard";
}

function looksValid(v: string): boolean {
  const s = v.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[\s-]/g, "");
  return s.includes("@") ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) : /^(\+98|0098|98|0)?9\d{9}$/.test(s);
}

const input =
  "w-full bg-[#FAF6F1] border border-[#e8e2d9] rounded-xl px-4 py-3 font-body text-sm text-[#1a1714] placeholder:text-[#c8c2ba] focus:outline-none focus:border-[#7c5cfc]/60 focus:ring-4 focus:ring-[#7c5cfc]/10 transition";
const label = "block font-body text-[13px] text-[#6b6560] mb-1.5";
const primary =
  "w-full bg-[#1a1714] hover:bg-[#2d2926] disabled:opacity-60 disabled:cursor-not-allowed text-white font-body font-semibold py-3.5 rounded-2xl transition-all";

function PasswordInput({
  value,
  onChange,
  placeholder,
  autoComplete,
  t,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  autoComplete: string;
  t: (typeof COPY)["fa" | "en"];
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative" dir="ltr">
      <input
        type={show ? "text" : "password"}
        dir="ltr"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        className={`${input} pe-11`}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? t.hide : t.show}
        className="absolute inset-y-0 end-0 px-3.5 text-[#a09990] hover:text-[#1a1714]"
      >
        {show ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
}

export default function AuthForm({
  mode,
  callbackUrl,
  smsEnabled,
  registered = false,
}: {
  mode: "login" | "register";
  callbackUrl: string;
  smsEnabled: boolean;
  registered?: boolean;
}) {
  const lang = useLang();
  const t = COPY[lang];
  const target = safeCallback(callbackUrl);
  const isDownload = /\.(pdf|zip|rar|fig)$/i.test(target.split("?")[0]);
  const withCallback = (path: string) =>
    target === "/dashboard" ? path : `${path}?callbackUrl=${encodeURIComponent(target)}`;

  const [tab, setTab] = useState<"password" | "otp">("password");
  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);

  // پیامک
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [wait, setWait] = useState(0);
  useEffect(() => {
    if (wait <= 0) return;
    const id = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);

  function go() {
    // فایل‌ها با ناوبری کامل باز می‌شن تا مرورگر دانلودشون کنه
    window.location.assign(target);
  }

  async function loginWithPassword(id: string, pass: string): Promise<boolean> {
    const res = await signIn("credentials", { email: id, password: pass, redirect: false });
    return !!res && !res.error;
  }

  async function onLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!looksValid(identifier)) return setError(t.badIdentifier);
    setLoading(true);
    const ok = await loginWithPassword(identifier, password);
    setLoading(false);
    if (!ok) return setError(t.wrong);
    go();
  }

  async function onRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!looksValid(identifier)) return setError(t.badIdentifier);
    if (password.length < 8) return setError(t.shortPassword);
    if (!agreed) return setError(t.needTerms);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, identifier, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setLoading(false);
        return setError(data.error || t.error);
      }
      const ok = await loginWithPassword(identifier, password);
      if (!ok) {
        window.location.assign(`/auth/login?registered=1&callbackUrl=${encodeURIComponent(target)}`);
        return;
      }
      go();
    } catch {
      setLoading(false);
      setError(t.error);
    }
  }

  async function sendCode() {
    setError("");
    if (!looksValid(phone) || phone.includes("@")) return setError(t.badIdentifier);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.wait) setWait(data.wait);
        return setError(data.error || t.error);
      }
      setCodeSent(true);
      setWait(data.resend ?? 60);
    } catch {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  }

  async function onOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!codeSent) return sendCode();
    setError("");
    setLoading(true);
    const res = await signIn("otp", { phone, code, name, redirect: false });
    setLoading(false);
    if (!res || res.error) return setError(t.wrongCode);
    go();
  }

  const isLogin = mode === "login";

  return (
    <div className="min-h-screen bg-[#FAF6F1] lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-[400px]">
        <div className="text-center mb-7">
          <Link href="/" className="inline-flex mb-5" aria-label="mojtabaui">
            <BrandMark size={44} rounded={30} />
          </Link>
          <h1 className="font-body font-bold text-[22px] text-[#1a1714] mb-1.5">
            {isLogin ? t.loginTitle : t.registerTitle}
          </h1>
          <p className="text-[#8a837b] font-body text-sm">{isLogin ? t.loginSub : t.registerSub}</p>
        </div>

        {isDownload && (
          <div className="flex items-center gap-2.5 bg-[#f1ecff] border border-[#e0d6ff] text-[#5b3fd4] rounded-xl px-4 py-3 text-[13px] font-body mb-4">
            <Download size={15} className="shrink-0" />
            {t.downloadNote}
          </div>
        )}
        {registered && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl px-4 py-3 text-sm font-body mb-4 text-center">
            {t.registered}
          </div>
        )}

        <div className="bg-white border border-[#e8e2d9] rounded-3xl p-6 sm:p-7 shadow-[0_1px_0_rgba(26,23,20,0.03),0_12px_32px_-18px_rgba(26,23,20,0.18)]">
          {isLogin && smsEnabled && (
            <div role="tablist" className="grid grid-cols-2 gap-1 p-1 mb-5 bg-[#f4efe8] rounded-xl">
              {(["password", "otp"] as const).map((k) => (
                <button
                  key={k}
                  role="tab"
                  type="button"
                  aria-selected={tab === k}
                  onClick={() => {
                    setTab(k);
                    setError("");
                  }}
                  className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-[13px] font-body transition ${
                    tab === k ? "bg-white text-[#1a1714] shadow-sm font-semibold" : "text-[#8a837b] hover:text-[#1a1714]"
                  }`}
                >
                  {k === "password" ? <KeyRound size={14} /> : <MessageSquareText size={14} />}
                  {k === "password" ? t.tabPassword : t.tabOtp}
                </button>
              ))}
            </div>
          )}

          {isLogin && tab === "otp" && smsEnabled ? (
            <form className="space-y-4" onSubmit={onOtp}>
              <div>
                <label htmlFor="otp-phone" className={label}>{t.phone}</label>
                <input
                  id="otp-phone"
                  type="tel"
                  inputMode="tel"
                  dir="ltr"
                  autoComplete="tel"
                  value={phone}
                  disabled={codeSent}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09123456789"
                  required
                  className={`${input} disabled:opacity-60`}
                />
              </div>
              {codeSent && (
                <>
                  <p className="text-[13px] font-body text-[#6b6560] flex items-center justify-between gap-2">
                    <span>{t.codeSent(phone)}</span>
                    <button
                      type="button"
                      className="text-[#7c5cfc] hover:text-[#5b3fd4] shrink-0"
                      onClick={() => {
                        setCodeSent(false);
                        setCode("");
                      }}
                    >
                      {t.changePhone}
                    </button>
                  </p>
                  <div>
                    <label htmlFor="otp-code" className={label}>{t.code}</label>
                    <input
                      id="otp-code"
                      dir="ltr"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder={t.codePh}
                      required
                      className={`${input} text-center tracking-[0.5em] text-base`}
                    />
                  </div>
                  <div>
                    <label htmlFor="otp-name" className={label}>{t.newName}</label>
                    <input id="otp-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.namePh} className={input} />
                  </div>
                  <button
                    type="button"
                    disabled={wait > 0 || loading}
                    onClick={sendCode}
                    className="text-[13px] font-body text-[#7c5cfc] disabled:text-[#a09990]"
                  >
                    {wait > 0 ? t.resendIn(wait) : t.resend}
                  </button>
                </>
              )}
              {error && <p role="alert" className="text-rose-600 text-[13px] font-body text-center">{error}</p>}
              <button type="submit" disabled={loading} className={primary}>
                {loading ? t.loggingIn : codeSent ? t.login : t.sendCode}
              </button>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={isLogin ? onLogin : onRegister} noValidate>
              {!isLogin && (
                <div>
                  <label htmlFor="name" className={label}>{t.name}</label>
                  <input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePh}
                    autoComplete="name"
                    required
                    className={input}
                  />
                </div>
              )}
              <div>
                <label htmlFor="identifier" className={label}>{t.identifier}</label>
                <input
                  id="identifier"
                  dir="ltr"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={t.identifierPh}
                  autoComplete="username"
                  required
                  className={input}
                />
              </div>
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="font-body text-[13px] text-[#6b6560]">{t.password}</label>
                  {isLogin && (
                    <button
                      type="button"
                      onClick={() => setShowForgot((s) => !s)}
                      className="text-[#7c5cfc] hover:text-[#5b3fd4] font-body text-xs"
                    >
                      {t.forgot}
                    </button>
                  )}
                </div>
                <PasswordInput
                  value={password}
                  onChange={setPassword}
                  placeholder={isLogin ? "••••••••" : t.passwordPh}
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  t={t}
                />
                {showForgot && (
                  <p className="mt-2 text-xs font-body text-[#6b6560] leading-relaxed">
                    {t.forgotHelp}{" "}
                    <a href={SUPPORT} target="_blank" rel="noopener noreferrer" className="text-[#7c5cfc]">
                      @melina_support
                    </a>
                  </p>
                )}
              </div>

              {!isLogin && (
                <label className="flex items-center gap-2 text-[#8a837b] font-body text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    className="accent-[#7c5cfc] w-3.5 h-3.5"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                  />
                  {t.terms}
                </label>
              )}

              {error && <p role="alert" className="text-rose-600 text-[13px] font-body text-center">{error}</p>}

              <button type="submit" disabled={loading} className={primary}>
                {isLogin ? (loading ? t.loggingIn : t.login) : loading ? t.registering : t.register}
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-[#8a837b] font-body text-sm mt-6">
          {isLogin ? t.noAccount : t.haveAccount}{" "}
          <Link
            href={withCallback(isLogin ? "/auth/register" : "/auth/login")}
            className="text-[#1a1714] font-semibold hover:text-[#7c5cfc] transition-colors"
          >
            {isLogin ? t.toRegister : t.toLogin}
          </Link>
        </p>
      </div>
      </div>
      <AuthAside mode={mode} />
    </div>
  );
}
