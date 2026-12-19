import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import ToolCard from "@/components/tools/ToolCard";
import { TOOLS, TOOL_GROUPS } from "@/lib/tools/registry";
import { JsonLd, absoluteUrl } from "@/lib/seo";

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export const metadata: Metadata = {
  title: "ابزارهای رایگان برای طراح‌ها | تست فونت فارسی، پالت رنگ، تبدیل تاریخ و… | مدرسه دیزاین ملینا",
  description: `${toFa(TOOLS.length)} ابزار رایگان برای طراح‌های فارسی‌زبان: تست فونت فارسی، ساخت طیف رنگ Tailwind، تست کنتراست و کوررنگی، تبدیل تاریخ شمسی به میلادی، محاسبه نسبت تصویر، سایز آیکون اپ، بریف و قرارداد طراحی و پرامپت‌های آماده. بدون ثبت‌نام.`,
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  const fresh = TOOLS.filter((t) => t.isNew);

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@type": "ItemList",
          name: "ابزارهای رایگان برای طراح‌ها",
          url: absoluteUrl("/tools"),
          itemListElement: TOOLS.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.title, url: absoluteUrl(t.href) })),
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <ToolHero
          path="/tools"
          eyebrow="TOOLS"
          title="ابزارهای رایگان برای طراح‌ها"
          body={`${toFa(TOOLS.length)} ابزار که خودمون هر روز لازمشون داریم، برای طراح‌های فارسی‌زبان. رایگان، بدون ثبت‌نام، و همه‌چیز در مرورگر خودت اجرا می‌شه.`}
        />

        <nav aria-label="دسته‌های ابزار" className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
          <ul className="flex flex-wrap gap-2 font-body">
            {TOOL_GROUPS.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="inline-flex items-center gap-2 min-h-11 rounded-full border border-[#e8e2d9] bg-white px-4 text-sm text-[#1a1714] hover:border-[#1a1714] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                >
                  {g.title}
                  <span className="text-[#a09990]">{toFa(TOOLS.filter((t) => t.group === g.id).length)}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {fresh.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12" aria-labelledby="new-tools">
            <h2 id="new-tools" className="font-body font-black text-2xl md:text-3xl text-[#1a1714] mb-2">
              تازه اضافه شده
            </h2>
            <p className="font-body text-[#6b6560] leading-loose mb-6">ابزارهای جدیدی که بر اساس نیاز طراح‌ها ساختیم.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {fresh.map((tool) => (
                <ToolCard key={tool.href} tool={tool} headingLevel={3} />
              ))}
            </div>
          </section>
        )}

        {TOOL_GROUPS.map((g) => {
          // ابزارهای تازه بالا جدا اومدن؛ این‌جا هم در دستهٔ خودشون هستن تا لنگر دسته کامل باشه
          const items = TOOLS.filter((t) => t.group === g.id);
          if (!items.length) return null;
          return (
            <section
              key={g.id}
              id={g.id}
              className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 scroll-mt-[calc(var(--nav-h)+1rem)]"
              aria-labelledby={`g-${g.id}`}
            >
              <div className="border-t-2 border-[#1a1714] pt-6 mb-6">
                <h2 id={`g-${g.id}`} className="font-body font-black text-2xl md:text-3xl text-[#1a1714] mb-2">
                  {g.title}
                </h2>
                <p className="font-body text-[#6b6560] leading-loose">{g.body}</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((tool) => (
                  <ToolCard key={tool.href} tool={tool} headingLevel={3} />
                ))}
              </div>
            </section>
          );
        })}

        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="rounded-3xl bg-[#1a1714] text-white p-8 md:p-12 grid md:grid-cols-[1fr_auto] gap-6 items-center font-body">
            <div>
              <p className="font-black text-2xl md:text-3xl mb-3">ابزار کار رو راه می‌اندازه؛ مهارت کار رو می‌فروشه</p>
              <p className="text-white/65 leading-loose max-w-2xl">
                این ابزارها از دل کلاس‌های مدرسه درومدن. اگر می‌خوای طراحی رابط و تجربه کاربری رو با پروژهٔ واقعی، منتور و نمونه‌کار یاد
                بگیری، از درس‌های رایگان شروع کن یا دوره‌ها رو ببین.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/learn"
                className="inline-flex rounded-xl bg-white text-[#1a1714] font-bold px-5 py-3 hover:bg-[#f0ebe3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48cff]"
              >
                درس‌های رایگان
              </Link>
              <Link
                href="/courses"
                className="inline-flex rounded-xl border border-white/25 text-white font-bold px-5 py-3 hover:border-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48cff]"
              >
                دوره‌ها
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
