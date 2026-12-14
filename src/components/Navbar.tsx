"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, ArrowLeft, ArrowRight } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import LangSwitch from "@/components/LangSwitch";
import { useLang, useCampaign } from "@/components/Providers";
import CampaignBanner from "@/components/CampaignBanner";
import { COMMON } from "@/lib/i18n/dict/common";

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
    const hero = document.querySelector<HTMLElement>("[data-nav-dark]");
    if (!hero) return setOnDark(false);
    const update = () => setOnDark(hero.getBoundingClientRect().bottom > 72);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const dark = onDark && !isOpen;

  const navLinks = [
    { href: "/courses", label: t.nav.courses },
    { href: "/projects", label: t.nav.projects },
    { href: "/free", label: t.nav.free },
    { href: "/tools", label: t.nav.tools },
    { href: "/checklist", label: t.nav.checklist },
    // مقاله‌ها فارسی‌ان ولی صفحه‌شون همین رو توی نسخهٔ انگلیسی صریح می‌گه،
    // پس لینکش دیگه لازم نیست پنهان بمونه
    { href: "/articles", label: t.nav.articles },
    { href: "/certificates", label: t.nav.certificates },
    { href: "/#about", label: t.nav.about },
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

          <LangSwitch tone={dark ? "dark" : "light"} />
        </div>

        <div className="flex items-center gap-2 md:hidden">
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
