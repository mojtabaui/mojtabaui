import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import ResourceCard from "@/components/resources/ResourceCard";
import { RESOURCE_CATEGORIES, resourceCategory } from "@/lib/resources";
import { JsonLd, absoluteUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export function generateStaticParams() {
  return RESOURCE_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = resourceCategory((await params).slug);
  if (!cat) return {};
  return {
    title: `${cat.seoTitle} | مدرسه دیزاین ملینا`,
    description: `${cat.short} ${toFa(cat.items.length)} منبع دست‌چین با توضیح فارسی: ${cat.items
      .slice(0, 5)
      .map((i) => i.name)
      .join("، ")} و بیشتر.`,
    openGraph: {
      title: cat.seoTitle,
      description: cat.short,
      type: "website",
      locale: "fa_IR",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: cat.title }],
    },
  };
}

export default async function ResourceCategoryPage({ params }: Props) {
  const cat = resourceCategory((await params).slug);
  if (!cat) notFound();
  const others = RESOURCE_CATEGORIES.filter((c) => c.slug !== cat.slug);

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@type": "ItemList",
          name: cat.seoTitle,
          url: absoluteUrl(`/resources/${cat.slug}`),
          inLanguage: "fa",
          numberOfItems: cat.items.length,
          itemListElement: cat.items.map((i, n) => ({
            "@type": "ListItem",
            position: n + 1,
            name: i.name,
            url: i.internal ? absoluteUrl(i.url) : i.url,
            description: i.desc,
          })),
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <ToolHero
          eyebrow={`RESOURCES · ${toFa(cat.items.length)}`}
          title={cat.seoTitle}
          body={cat.intro}
          back={{ href: "/resources", label: "منابع طراحی" }}
        />

        <nav className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 flex flex-wrap gap-2" aria-label="دسته‌های منابع">
          {RESOURCE_CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/resources/${c.slug}`}
              aria-current={c.slug === cat.slug ? "page" : undefined}
              className={`px-3.5 py-2 rounded-full text-sm font-body transition-colors ${
                c.slug === cat.slug
                  ? "bg-[#1a1714] text-white"
                  : "bg-white text-[#4a4540] border border-[#e8e2d9] hover:border-[#1a1714]"
              }`}
            >
              {c.title}
            </Link>
          ))}
        </nav>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {cat.items.map((item) => (
            <ResourceCard key={item.url} item={item} />
          ))}
        </section>

        <section className="bg-white border-t border-[#e8e2d9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 font-body text-[#1a1714]">
            <h2 className="font-black text-2xl mb-6">چطور انتخاب کنیم؟</h2>
            <ul className="space-y-4 mb-14">
              {cat.tips.map((t) => (
                <li key={t} className="flex gap-3 text-[#4a4540] leading-loose">
                  <span className="mt-3 w-1.5 h-1.5 rounded-full bg-[#7c5cfc] shrink-0" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>

            <h2 className="font-black text-xl mb-4">دسته‌های دیگه</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {others.map((c) => (
                <Link
                  key={c.slug}
                  href={`/resources/${c.slug}`}
                  className="rounded-2xl border border-[#e8e2d9] px-5 py-4 hover:border-[#1a1714] transition-colors"
                >
                  <span className="font-bold block mb-1">{c.title}</span>
                  <span className="text-sm text-[#a09990]">{c.short}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
