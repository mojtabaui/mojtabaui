"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowLeft, ArrowRight, UserRound } from "lucide-react";
import { useSession } from "next-auth/react";
import BrandMark from "@/components/BrandMark";
import LangSwitch from "@/components/LangSwitch";
import { useLang, useCampaign } from "@/components/Providers";
import CampaignBanner from "@/components/CampaignBanner";
import { COMMON } from "@/lib/i18n/dict/common";
import { DesktopNav, MobileGroups } from "@/components/nav/MegaMenu";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const lang = useLang();
  const { campaign, serverNow } = useCampaign();
  const t = COMMON[lang];
  const rtl = lang === "fa";

  // روی هیروهای تیره (data-nav-dark) نوار هم تیره می‌شه، حتی وقتی سایت روشنه.
  // همین که هیرو از زیر نوار رد بشه، به حالت روشنِ همیشگی برمی‌گرده.
  const [onDark, setOnDark] = useState(false);
  // فقط به‌عنوان وابستگیِ افکت: با عوض‌شدن صفحه هیرو هم عوض می‌شه و باید از نو بگردیم.
  // چیزی از روش رندر نمی‌شه، پس با بازنویسیِ پروکسی هم ناهمخوانیِ hydration نمی‌سازه.
  const pathname = usePathname();
  useEffect(() => {
    // اندازه‌گیری (getBoundingClientRect) مرورگر رو مجبور به چیدمانِ فوری می‌کنه.
    // قبلاً یک MutationObserver روی کل body با هر تغییرِ DOM (باز شدن منو، تب‌ها،
    // شمارندهٔ کمپین) همین رو صدا می‌زد و وسطِ هر کلیک یک چیدمان اضافه می‌ساخت.
    // حالا حداکثر یک‌بار در هر فریم و فقط با اسکرول/تغییر اندازه اندازه می‌گیریم؛
    // صفحه‌ای که هیروی تیره نداره اصلاً اندازه‌گیری نمی‌کنه.
    let frame = 0;
    const measure = () => {
      frame = 0;
      const hero = document.querySelector<HTMLElement>("[data-nav-dark]");
      setOnDark(!!hero && hero.getBoundingClientRect().bottom > 72);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    // صفحهٔ تازه ممکنه هیروش رو یک لحظه بعد بچینه (جابه‌جاییِ سمت کلاینت)
    schedule();
    const late = window.setTimeout(schedule, 300);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.clearTimeout(late);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);
  const dark = onDark && !isOpen;

  // لینک‌های ساده؛ آموزش متنی، منابع و ابزارها کشویی‌ان و از MegaMenu میان
  const linksBefore = [{ href: "/courses", label: t.nav.courses }];
  const linksAfter = [
    { href: "/projects", label: t.nav.projects },
    { href: "/articles", label: t.nav.articles },
  ];

  /** پیکانِ «جلو» توی هر خط جهت خودش رو داره */
  const Forward = rtl ? ArrowLeft : ArrowRight;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 backdrop-blur-sm border-b transition-colors duration-300 ${
        dark ? "bg-[#0a0908]/75 border-white/[0.07]" : "bg-[#f7f4ef]/90 border-[#e8e2d9]"
      }`}
    >
      {/* بنر کمپین بالای منو، روی همهٔ صفحه‌ها و همیشه دیده می‌شه.
          ارتفاعش از طریق --nav-h خودکار به فاصلهٔ بالای صفحه‌ها اضافه می‌شه. */}
      {campaign && <CampaignBanner campaign={campaign} serverNow={serverNow} lang={lang} />}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[var(--nav-row)] flex items-center justify-between relative">

        {/* نشان و نام برند — ابتدای خط */}
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
          <BrandMark size={38} rounded={28} />
          <span className={`font-body font-bold text-[15px] whitespace-nowrap transition-colors ${dark ? "text-white" : "text-[#1a1714]"}`}>
            {t.brand}
          </span>
        </Link>

        {/* منو، دقیقاً وسط.
            عنوان‌ها بلندن، پس در lg فشرده‌تر می‌شن تا با نشان و دکمه تلاقی نکنن
            و از xl به بعد فاصله‌ی راحتشون رو می‌گیرن. */}
        <DesktopNav lang={lang} dark={dark} before={linksBefore} after={linksAfter} />

        {/* دکمه‌ی اقدام و تعویض زبان — انتهای خط.
            آیکن حساب کاربری موقتاً برداشته شده چون هنوز کاری نمی‌کنه؛
            تعویض زبان جای اون نشسته، بعد از CTA. */}
        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          <Link
            href="/courses"
            className={`inline-flex items-center gap-2 font-body font-semibold text-sm px-5 py-2.5 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] ${
              dark ? "bg-white text-[#1a1714] hover:bg-[#f1ece5]" : "bg-[#1a1714] hover:bg-[#2d2926] text-white"
            }`}
          >
            {t.cta.start}
            <Forward size={15} />
          </Link>

          <AccountLink dark={dark} />
          <LangSwitch tone={dark ? "dark" : "light"} />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <AccountLink dark={dark} />
          <LangSwitch tone={dark ? "dark" : "light"} />
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? t.menu.close : t.menu.open}
            className={dark ? "text-white/70 hover:text-white transition-colors" : "text-[#6b6560] hover:text-[#1a1714] transition-colors"}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* بین md و lg منو بسته‌ست ولی دکمه‌ها هستن، پس فقط همبرگر می‌مونه */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? t.menu.close : t.menu.open}
          className={`hidden md:block lg:hidden transition-colors ${dark ? "text-white/70 hover:text-white" : "text-[#6b6560] hover:text-[#1a1714]"}`}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden border-t border-[#e8e2d9] bg-[#f7f4ef] px-4 py-2 max-h-[calc(100dvh-var(--nav-h))] overflow-y-auto">
          {linksBefore.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block border-b border-[#ece6dc] text-[#1a1714] py-3 text-sm font-body"
            >
              {link.label}
            </Link>
          ))}
          <MobileGroups lang={lang} onPick={() => setIsOpen(false)} />
          {linksAfter.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block border-b border-[#ece6dc] text-[#1a1714] py-3 text-sm font-body"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/courses"
            onClick={() => setIsOpen(false)}
            className="md:hidden flex items-center justify-center gap-2 bg-[#1a1714] text-white font-body font-semibold text-sm py-3 rounded-xl my-3"
          >
            {t.cta.start}
            <Forward size={15} />
          </Link>
        </div>
      )}
    </header>
  );
}

/** ورود / حساب کاربری */
function AccountLink({ dark }: { dark: boolean }) {
  const { status } = useSession();
  const lang = useLang();
  const loggedIn = status === "authenticated";
  const label = loggedIn
    ? lang === "fa" ? "حساب کاربری" : "My account"
    : lang === "fa" ? "ورود / ثبت‌نام" : "Sign in";
  return (
    <Link
      href={loggedIn ? "/dashboard" : "/auth/login"}
      aria-label={label}
      title={label}
      className={`w-9 h-9 rounded-xl border overflow-hidden flex items-center justify-center text-[13px] font-body font-bold transition-colors ${
        dark
          ? "border-white/15 text-white/80 hover:text-white hover:border-white/35"
          : "border-[#e8e2d9] text-[#6b6560] hover:text-[#1a1714] hover:border-[#1a1714]/25"
      }`}
    >
      <UserRound size={16} />
    </Link>
  );
}
