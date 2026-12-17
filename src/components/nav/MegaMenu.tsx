"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ALargeSmall,
  AlignRight,
  ArrowLeft,
  ArrowRight,
  AtSign,
  Blend,
  BookOpen,
  Bot,
  Brush,
  CaseSensitive,
  ChevronDown,
  ClipboardList,
  Component,
  Contrast,
  Crop,
  Download,
  FileSignature,
  GraduationCap,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  Lightbulb,
  ListChecks,
  MessageSquareText,
  Palette,
  Pipette,
  Podcast,
  Route,
  Ruler,
  Scale,
  Shapes,
  Smile,
  Smartphone,
  Sparkles,
  SpellCheck,
  Type,
  type LucideIcon,
} from "lucide-react";
import { TOOLS } from "@/lib/tools/registry";
import type { Lang } from "@/lib/i18n";

/*
 * منوی کشویی نوار بالا: آموزش متنی، منابع، ابزارها.
 * با هاور باز می‌شه، با کلیک و کیبورد هم (دکمه با aria-expanded، Escape می‌بنده).
 * فهرست ابزارها از همون registry میاد؛ درس‌ها و دسته‌های منابع این‌جا دستی‌ان
 * تا دادهٔ سنگینشون (متن ۷۲ درس و ۱۰۴ سایت) توی باندل نوار بالا نیاد.
 */

export type MenuItem = { href: string; title: string; note?: string; icon: LucideIcon };
export type MenuGroup = {
  key: "learn" | "resources" | "tools";
  label: string;
  href: string;
  all: string;
  /** تعداد ستون‌های فهرست در دسکتاپ */
  cols: 1 | 2 | 3;
  /** ستون ویژهٔ کنار فهرست */
  featured?: { title: string; items: MenuItem[] };
  items: MenuItem[];
};

const TOOL_ICONS: Record<string, LucideIcon> = {
  "/components": Component,
  "/tools/brief-generator": ClipboardList,
  "/tools/client-brief": MessageSquareText,
  "/tools/design-contract": FileSignature,
  "/quiz": Smile,
  "/tools/color-wheel": Palette,
  "/tools/ux-laws": Scale,
  "/tools/persian-fonts": Type,
  "/tools/english-fonts": CaseSensitive,
  "/tools/prompts": Sparkles,
  "/tools/contrast-checker": Contrast,
  "/tools/type-scale": ALargeSmall,
  "/tools/persian-lorem": AlignRight,
  "/tools/social-sizes": Crop,
  "/tools/px-rem": Ruler,
  "/tools/persian-text": SpellCheck,
  "/tools/color-converter": Pipette,
  "/tools/image-palette": ImageIcon,
  "/tools/gradient-generator": Blend,
  "/tools/box-shadow": Layers,
};

export function menuGroups(lang: Lang): MenuGroup[] {
  const fa = lang === "fa";
  return [
    {
      key: "learn",
      label: fa ? "آموزش متنی" : "Text lessons",
      href: "/learn",
      all: fa ? "همهٔ آموزش‌های متنی" : "All text lessons",
      cols: 2,
      items: [
        { href: "/learn/ux", title: fa ? "مبانی تجربه کاربری" : "UX foundations", note: fa ? "۱۸ درس" : "18 lessons", icon: Route },
        { href: "/learn/ui", title: fa ? "مبانی رابط کاربری" : "UI foundations", note: fa ? "۱۸ درس" : "18 lessons", icon: LayoutTemplate },
        { href: "/learn/prompt", title: fa ? "مبانی پرامپت‌نویسی" : "Prompting basics", note: fa ? "۱۸ درس" : "18 lessons", icon: MessageSquareText },
        { href: "/learn/personal-brand", title: fa ? "مبانی پرسونال برند" : "Personal brand", note: fa ? "۱۸ درس" : "18 lessons", icon: AtSign },
      ],
    },
    {
      key: "resources",
      label: fa ? "منابع" : "Resources",
      href: "/resources",
      all: fa ? "همهٔ منابع" : "All resources",
      cols: 2,
      featured: {
        title: fa ? "منابع آموزشی ما" : "Made by Melina",
        items: [
          { href: "/learn", title: fa ? "آموزش متنی" : "Text lessons", note: fa ? "۴ دوره، ۷۲ درس" : "4 tracks, 72 lessons", icon: BookOpen },
          { href: "/resources#ours", title: fa ? "ویدیو، ویس و فایل" : "Videos, voice notes, files", note: fa ? "رایگان" : "Free", icon: Download },
          { href: "/ai-for-designers", title: fa ? "هوش مصنوعی برای طراح‌ها" : "AI for designers", note: fa ? "ابزار و پرامپت آماده" : "Tools and ready prompts", icon: Sparkles },
          { href: "/checklist", title: fa ? "چک‌لیست یادگیری" : "Learning checklist", note: fa ? "نقشهٔ راه از صفر" : "A roadmap from zero", icon: ListChecks },
        ],
      },
      items: [
        { href: "/resources/persian-fonts", title: fa ? "فونت فارسی" : "Persian fonts", icon: Type },
        { href: "/resources/english-fonts", title: fa ? "فونت انگلیسی" : "English fonts", icon: CaseSensitive },
        { href: "/resources/icons", title: fa ? "پک آیکون" : "Icon packs", icon: Shapes },
        { href: "/resources/design-systems", title: fa ? "دیزاین سیستم‌ها" : "Design systems", icon: LayoutGrid },
        { href: "/resources/ai-tools", title: fa ? "ابزارهای هوش مصنوعی" : "AI tools", icon: Bot },
        { href: "/resources/mockups", title: fa ? "موکاپ و یوآی کیت" : "Mockups and UI kits", icon: Smartphone },
        { href: "/resources/illustrations", title: fa ? "تصویرسازی و عکس" : "Illustrations and photos", icon: Brush },
        { href: "/resources/inspiration", title: fa ? "الهام و رفرنس" : "Inspiration", icon: Lightbulb },
        { href: "/resources/color", title: fa ? "ابزارهای رنگ" : "Colour tools", icon: Palette },
        { href: "/resources/blogs-podcasts", title: fa ? "وبلاگ و پادکست" : "Blogs and podcasts", icon: Podcast },
        { href: "/resources/ux-learning", title: fa ? "یادگیری UX" : "Learning UX", icon: GraduationCap },
      ],
    },
    {
      key: "tools",
      label: fa ? "ابزارها" : "Tools",
      href: "/tools",
      all: fa ? "همهٔ ابزارها" : "All tools",
      cols: 3,
      items: TOOLS.filter((t) => TOOL_ICONS[t.href]).map((t) => ({
        href: t.href,
        title: fa ? t.title : t.titleEn,
        note: fa ? t.tag : t.tagEn,
        icon: TOOL_ICONS[t.href],
      })),
    },
  ];
}

const PANEL_W: Record<MenuGroup["key"], string> = {
  learn: "w-[520px]",
  resources: "w-[760px]",
  tools: "w-[820px]",
};
const GRID: Record<1 | 2 | 3, string> = { 1: "grid-cols-1", 2: "grid-cols-2", 3: "grid-cols-3" };

function Row({ item, onPick }: { item: MenuItem; onPick: () => void }) {
  return (
    <Link
      href={item.href}
      onClick={onPick}
      className="group/row flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-[#f7f4ef] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#7c5cfc]"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#f3efe8] text-[#1a1714] transition-colors group-hover/row:bg-[#1a1714] group-hover/row:text-white">
        <item.icon size={17} strokeWidth={1.8} aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-body text-[13.5px] font-semibold text-[#1a1714]">{item.title}</span>
        {item.note && <span className="block truncate font-body text-[11.5px] text-[#8a837b]">{item.note}</span>}
      </span>
    </Link>
  );
}

/** منوی دسکتاپ: لینک‌های ساده و گروه‌های کشویی کنار هم */
export function DesktopNav({
  lang,
  dark,
  before,
  after,
}: {
  lang: Lang;
  dark: boolean;
  /** لینک‌های سادهٔ قبل و بعد از گروه‌ها */
  before: { href: string; label: string }[];
  after: { href: string; label: string }[];
}) {
  const groups = menuGroups(lang);
  const [open, setOpen] = useState<MenuGroup["key"] | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const Forward = lang === "fa" ? ArrowLeft : ArrowRight;

  const show = (k: MenuGroup["key"]) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(k);
  };
  // بستن با کمی مکث، تا موس بین دکمه و پنل راحت جابه‌جا بشه
  const hideSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 140);
  };
  const close = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(null);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // فوکوس برمی‌گرده روی همون دکمه‌ای که منو رو باز کرده بود
      navRef.current?.querySelector<HTMLButtonElement>(`[data-menu="${open}"]`)?.focus();
      setOpen(null);
    };
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const linkCls = `transition-colors text-[13px] xl:text-sm font-body whitespace-nowrap ${
    dark ? "text-white/60 hover:text-white" : "text-[#6b6560] hover:text-[#1a1714]"
  }`;
  const active = groups.find((g) => g.key === open);

  return (
    <nav
      ref={navRef}
      className="hidden lg:flex items-center gap-4 xl:gap-6 absolute left-1/2 -translate-x-1/2 h-full"
      onMouseLeave={hideSoon}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) close();
      }}
    >
      {before.map((l) => (
        <Link key={l.href} href={l.href} className={linkCls} onMouseEnter={close}>
          {l.label}
        </Link>
      ))}
      {groups.map((g) => (
        <button
          key={g.key}
          type="button"
          data-menu={g.key}
          aria-expanded={open === g.key}
          aria-controls={`menu-${g.key}`}
          onMouseEnter={() => show(g.key)}
          onClick={() => (open === g.key ? close() : show(g.key))}
          className={`inline-flex h-full items-center gap-1 ${linkCls} ${
            open === g.key ? (dark ? "!text-white" : "!text-[#1a1714]") : ""
          }`}
        >
          {g.label}
          <ChevronDown size={14} className={`transition-transform duration-200 ${open === g.key ? "rotate-180" : ""}`} aria-hidden />
        </button>
      ))}
      {after.map((l) => (
        <Link key={l.href} href={l.href} className={linkCls} onMouseEnter={close}>
          {l.label}
        </Link>
      ))}

      {active && (
        <div
          id={`menu-${active.key}`}
          onMouseEnter={() => show(active.key)}
          className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 ${PANEL_W[active.key]} max-w-[calc(100vw-2rem)]`}
        >
          <div className="overflow-hidden rounded-3xl border border-[#e8e2d9] bg-white shadow-[0_30px_70px_-30px_rgba(26,23,20,0.35)]">
            <div className={`grid ${active.featured ? "grid-cols-[250px_1fr]" : "grid-cols-1"}`}>
              {active.featured && (
                <div className="bg-[#f3efff] p-4">
                  <div className="px-2 pb-2 pt-1 font-body text-[11.5px] font-bold text-[#5b3fd4]">{active.featured.title}</div>
                  <div className="space-y-0.5">
                    {active.featured.items.map((it) => (
                      <Link
                        key={it.href}
                        href={it.href}
                        onClick={close}
                        className="group/row flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#7c5cfc]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white text-[#5b3fd4] transition-colors group-hover/row:bg-[#6a48f0] group-hover/row:text-white">
                          <it.icon size={17} strokeWidth={1.8} aria-hidden />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-body text-[13.5px] font-semibold text-[#1a1714]">{it.title}</span>
                          {it.note && <span className="block truncate font-body text-[11.5px] text-[#6b6560]">{it.note}</span>}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              <div className={`grid ${GRID[active.cols]} gap-x-1 gap-y-0.5 p-3 content-start`}>
                {active.items.map((it) => (
                  <Row key={it.href} item={it} onPick={close} />
                ))}
              </div>
            </div>
            <Link
              href={active.href}
              onClick={close}
              className="flex items-center justify-between gap-3 border-t border-[#f0ebe4] bg-[#faf8f4] px-5 py-3 font-body text-[13px] font-semibold text-[#1a1714] transition-colors hover:bg-[#f3efe8] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#7c5cfc]"
            >
              {active.all}
              <Forward size={15} aria-hidden />
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

/** منوی موبایل: هر گروه یک بخش بازشو */
export function MobileGroups({ lang, onPick }: { lang: Lang; onPick: () => void }) {
  const groups = menuGroups(lang);
  return (
    <>
      {groups.map((g) => (
        <details key={g.key} className="group/acc border-b border-[#ece6dc]">
          <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-body text-sm text-[#1a1714]">
            {g.label}
            <ChevronDown size={16} className="text-[#8a837b] transition-transform group-open/acc:rotate-180" aria-hidden />
          </summary>
          <div className="grid grid-cols-1 gap-0.5 pb-3 sm:grid-cols-2">
            {[...(g.featured?.items ?? []), ...g.items].map((it) => (
              <Row key={g.key + it.href} item={it} onPick={onPick} />
            ))}
            <Link href={g.href} onClick={onPick} className="p-2 font-body text-[13px] font-semibold text-[#5b3fd4]">
              {g.all}
            </Link>
          </div>
        </details>
      ))}
    </>
  );
}
