import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import { RESOURCE_CATEGORIES, RESOURCE_COUNT } from "@/lib/resources";
import { JsonLd, absoluteUrl } from "@/lib/seo";

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export const metadata: Metadata = {
  title: "منابع طراحی | فونت فارسی و انگلیسی، پک آیکون، دیزاین سیستم | مدرسه دیزاین ملینا",
  description:
    "فهرست دست‌چین منابع طراحی: سایت‌های معتبر فونت فارسی و انگلیسی، پک آیکون رایگان، دیزاین سیستم‌های معروف، ابزارهای هوش مصنوعی، موکاپ و یوآی کیت، تصویرسازی، رفرنس، رنگ، وبلاگ و پادکست.",
  keywords: ["منابع طراحی", "سایت دانلود فونت فارسی", "پک آیکون رایگان", "دیزاین سیستم", "منابع طراحی UI"],
  openGraph: {
    title: "منابع طراحی",
    description: "سایت‌هایی که هر طراح باید بشناسه، دسته‌بندی‌شده و به فارسی.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "منابع طراحی" }],
  },
};

export default function ResourcesPage() {
  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@type": "CollectionPage",
          name: "منابع طراحی",
          url: absoluteUrl("/resources"),
          inLanguage: "fa",
          hasPart: RESOURCE_CATEGORIES.map((c) => ({
            "@type": "CollectionPage",
            name: c.title,
            url: absoluteUrl(`/resources/${c.slug}`),
          })),
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <ToolHero
          eyebrow="RESOURCES"
          title="منابع طراحی"
          body={`${toFa(RESOURCE_COUNT)} سایتی که خودمون استفاده می‌کنیم، در ${toFa(RESOURCE_CATEGORIES.length)} دسته: فونت فارسی و انگلیسی، آیکون، دیزاین سیستم، هوش مصنوعی، موکاپ، تصویرسازی، رفرنس، رنگ و منابع یادگیری. برای هر کدوم نوشتیم به چه دردی می‌خوره.`}
          back={{ href: "/tools", label: "ابزارها" }}
        />
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RESOURCE_CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/resources/${c.slug}`}
              className="group rounded-3xl bg-white border border-[#e8e2d9] p-7 hover:border-[#1a1714] transition-colors flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
            >
              <span className="font-display font-black text-4xl text-[#7c5cfc] mb-6">{toFa(c.items.length)}</span>
              <h2 className="font-body font-black text-xl text-[#1a1714] mb-2">{c.title}</h2>
              <p className="font-body text-[#4a4540] leading-loose text-[15px] mb-5 flex-1">{c.short}</p>
              <p className="font-display text-xs text-[#a09990] leading-relaxed mb-5 line-clamp-2" dir="auto">
                {c.items.map((i) => i.name).join("، ")}
              </p>
              <span className="inline-flex items-center gap-1 font-body text-sm font-bold text-[#1a1714] group-hover:gap-2 transition-all">
                ببین <ArrowLeft size={14} />
              </span>
            </Link>
          ))}
        </section>
        <p className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 font-body text-sm text-[#a09990] leading-loose">
          سایت‌هایی که فونت تجاری رو بدون مجوز پخش می‌کنن عمداً در این فهرست نیستن. اگه منبع خوبی می‌شناسی که جاش این‌جاست، در
          اینستاگرام یا تلگرام بهمون بگو.
        </p>
      </main>
      <Footer />
    </>
  );
}
