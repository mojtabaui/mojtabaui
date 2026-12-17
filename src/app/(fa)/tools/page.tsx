import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import ToolCard from "@/components/tools/ToolCard";
import { TOOLS } from "@/lib/tools/registry";
import { JsonLd, absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "ابزارهای رایگان برای طراح‌ها | مدرسه دیزاین ملینا",
  description:
    "ابزارهای رایگان برای طراح‌های فارسی‌زبان: دانشنامهٔ کامپوننت‌ها، بریف‌ساز، چرخهٔ رنگ، قوانین UX، تست فونت فارسی و انگلیسی، تست کنتراست، لورم ایپسوم فارسی، سایز شبکه‌های اجتماعی و منابع طراحی.",
};

export default function ToolsPage() {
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
          body="ابزارهایی که خودمون هر روز لازمشون داریم، برای طراح‌های فارسی‌زبان. رایگان و بدون ثبت‌نام."
        />
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOOLS.map((tool) => (
            <ToolCard key={tool.href} tool={tool} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
