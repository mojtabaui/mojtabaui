"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ArrowLeft, ArrowRight, UserRound } from "lucide-react";
import { useSession } from "next-auth/react";
import BrandMark from "@/components/BrandMark";
import LangSwitch from "@/components/LangSwitch";
import { useLang, useCampaign } from "@/components/Providers";
import CampaignBanner from "@/components/CampaignBanner";
import { COMMON } from "@/lib/i18n/dict/common";
import AvatarArt from "@/components/account/AvatarArt";
import { AVATAR_COOKIE, readAvatar } from "@/lib/avatars";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const lang = useLang();
  const { campaign, serverNow } = useCampaign();
  const t = COMMON[lang];
  const rtl = lang === "fa";

  // روی هیروهای تیره (data-nav-dark) نوار هم تیره می‌شه، حتی وقتی سایت روشنه.
  // همین که هیرو از زیر نوار رد بشه، به حالت روشنِ همیشگی برمی‌گرده.
  const [onDark, setOnDark] = useState(false);
  useEffect(() => {
    // هر بار از نو می‌گردیم: وقتی هیرو عوض می‌شه (مثلاً ?hero=) نوار نباید روی حالت قبلی بمونه
    const update = () => {
      const hero = document.querySelector<HTMLElement>("[data-nav-dark]");
      setOnDark(!!hero && hero.getBoundingClientRect().bottom > 72);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const mo = new MutationObserver(update);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      mo.disconnect();
    };
  }, []);
  const dark = onDark && !isOpen;

  const navLinks = [
    { href: "/courses", label: t.nav.courses },
    { href: "/learn", label: lang === "fa" ? "آموزش متنی" : "Text lessons" },
    { href: "/projects", label: t.nav.projects },
    { href: "/resources", label: lang === "fa" ? "منابع" : "Resources" },
    { href: "/tools", label: t.nav.tools },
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
        <nav className="hidden lg:flex items-center gap-4 xl:gap-7 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors text-[13px] xl:text-sm font-body whitespace-nowrap ${dark ? "text-white/60 hover:text-white" : "text-[#6b6560] hover:text-[#1a1714]"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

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
        <div className="lg:hidden border-t border-[#e8e2d9] bg-[#f7f4ef] px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-[#6b6560] hover:text-[#1a1714] py-2 text-sm font-body transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/courses"
            onClick={() => setIsOpen(false)}
            className="md:hidden flex items-center justify-center gap-2 bg-[#1a1714] text-white font-body font-semibold text-sm py-3 rounded-xl mt-2"
          >
            {t.cta.start}
            <Forward size={15} />
          </Link>
        </div>
      )}
    </header>
  );
}

/** ورود / حساب کاربری. وقتی کاربر وارد شده، حرف اول اسمش رو نشون می‌ده. */
function AccountLink({ dark }: { dark: boolean }) {
  const { data, status } = useSession();
  const lang = useLang();
  const name = data?.user?.name?.trim();
  const loggedIn = status === "authenticated";
  const uid = data?.user?.id;
  // آواتار انتخابی از کوکی؛ بعد از ذخیرهٔ پروفایل رویداد mui-avatar دوباره می‌خونه‌ش
  const [avatar, setAvatar] = useState<string | null>(null);
  useEffect(() => {
    if (!uid) return;
    const read = () => {
      const raw = document.cookie.split("; ").find((c) => c.startsWith(AVATAR_COOKIE + "="))?.split("=")[1];
      setAvatar(readAvatar(raw ? decodeURIComponent(raw) : undefined, uid));
    };
    read();
    window.addEventListener("mui-avatar", read);
    return () => window.removeEventListener("mui-avatar", read);
  }, [uid]);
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
      {loggedIn && avatar ? (
        <AvatarArt id={avatar} className="w-full h-full" />
      ) : loggedIn && name ? (
        name[0]
      ) : (
        <UserRound size={16} />
      )}
    </Link>
  );
}
