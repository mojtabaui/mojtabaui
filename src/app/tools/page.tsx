import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText, LibraryBig, Palette, Sparkles, Type } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import { PERSIAN_FONTS } from "@/lib/tools/fonts";
import { DESIGN_PROMPTS } from "@/lib/tools/prompts";
import { FIELDS } from "@/lib/tools/briefs";
import { MOODS } from "@/lib/tools/color";
import { RESOURCE_COUNT } from "@/lib/resources";

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export const metadata: Metadata = {
  title: "ابزارهای رایگان برای طراح‌ها | مدرسه دیزاین ملینا",
  description: "ابزارهای رایگان برای طراح‌های فارسی‌زبان: بریف‌ساز پروژهٔ تمرینی، چرخهٔ رنگ و پالت‌ساز، تست فونت فارسی، کتابخانهٔ پرامپت و فهرست منابع طراحی.",
};

const TOOLS = [
  {
    href: "/tools/brief-generator",
    Icon: FileText,
    title: "بریف‌ساز طراحی",
    body: "بریف پروژهٔ تمرینی با مشتری، مخاطب، تحویلی‌ها و محدودیت‌های واقعی؛ برای ساختن نمونه‌کار وقتی هنوز مشتری نداری.",
    meta: `${toFa(FIELDS.length)} حوزهٔ طراحی`,
  },
  {
    href: "/tools/color-wheel",
    Icon: Palette,
    title: "چرخهٔ رنگ",
    body: "از یک رنگ پالت کامل بساز: هارمونی رنگ، طیف ده‌پله‌ای برای رابط کاربری، تست کنتراست و پالت‌های آماده بر اساس مود.",
    meta: `${toFa(MOODS.length)} پالت آماده`,
  },
  {
    href: "/tools/persian-fonts",
    Icon: Type,
    title: "تست فونت فارسی",
    body: `متن خودت رو با ${toFa(PERSIAN_FONTS.length)} فونت رایگان فارسی ببین؛ در رابط کاربری، تیتر و متن. با راهنمای انتخاب فونت.`,
    meta: `${toFa(PERSIAN_FONTS.length)} فونت`,
  },
  {
    href: "/tools/prompts",
    Icon: Sparkles,
    title: "پرامپت برای طراح‌ها",
    body: "پرامپت‌های آماده برای تحقیق کاربر، متن رابط، نقد طرح، دیزاین سیستم، Claude Code و کیس‌استادی.",
    meta: `${toFa(DESIGN_PROMPTS.length)} پرامپت`,
  },
  {
    href: "/resources",
    Icon: LibraryBig,
    title: "منابع طراحی",
    body: "سایت‌های معتبر فونت فارسی و انگلیسی، پک آیکون، دیزاین سیستم، تصویرسازی، رفرنس و ابزار رنگ؛ دسته‌بندی‌شده و با توضیح فارسی.",
    meta: `${toFa(RESOURCE_COUNT)} منبع`,
  },
];

export default function ToolsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <ToolHero
          eyebrow="TOOLS"
          title="ابزارهای رایگان برای طراح‌ها"
          body="ابزارهایی که خودمون هر روز لازمشون داریم، برای طراح‌های فارسی‌زبان. رایگان و بدون ثبت‌نام."
        />
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOOLS.map(({ href, Icon, title, body, meta }) => (
            <Link
              key={href}
              href={href}
              className="group rounded-3xl bg-white border border-[#e8e2d9] p-8 hover:border-[#1a1714] transition-colors flex flex-col"
            >
              <span className="w-12 h-12 rounded-2xl bg-[#7c5cfc]/10 text-[#7c5cfc] flex items-center justify-center mb-6">
                <Icon size={22} />
              </span>
              <h2 className="font-body font-black text-2xl text-[#1a1714] mb-3">{title}</h2>
              <p className="font-body text-[#4a4540] leading-loose mb-6 flex-1">{body}</p>
              <span className="flex items-center justify-between font-body text-sm">
                <span className="text-[#a09990]">{meta}</span>
                <span className="inline-flex items-center gap-1 font-bold text-[#1a1714] group-hover:gap-2 transition-all">
                  باز کن <ArrowLeft size={14} />
                </span>
              </span>
            </Link>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
