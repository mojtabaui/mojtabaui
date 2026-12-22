import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import { mainCourse } from "@/lib/main-course";
import Footer from "@/components/Footer";
import { DetailCta, H2 } from "@/components/detail/Detail";
import ToolHero from "@/components/tools/ToolHero";
import LawDiagram from "@/components/tools/ux-laws/LawDiagram";
import LawCard from "@/components/tools/ux-laws/LawCard";
import { UX_LAWS, uxLaw, uxLawCategory } from "@/lib/tools/ux-laws";
import { JsonLd, ORG_ID, absoluteUrl } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

const INDEX = "/tools/ux-laws";

export function generateStaticParams() {
  return UX_LAWS.map((l) => ({ slug: l.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const law = uxLaw((await params).slug);
  if (!law) return {};
  const title = `${law.nameFa} (${law.nameEn}) چیست؟`;
  return {
    title: `${title} | قوانین تجربه کاربری`,
    description: `${law.oneLine} تعریف ${law.nameFa} با نمودار، مثال از اپ‌های ایرانی و بایدها و نبایدهای طراحی.`,
    keywords: [law.nameFa, law.nameEn, "قوانین UX", "قوانین تجربه کاربری"],
    openGraph: {
      title,
      description: law.oneLine,
      type: "article",
      locale: "fa_IR",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: law.nameFa }],
    },
  };
}

export default async function UxLawPage({ params }: Props) {
  const law = uxLaw((await params).slug);
  if (!law) notFound();

  const i = UX_LAWS.indexOf(law);
  const prev = UX_LAWS[(i - 1 + UX_LAWS.length) % UX_LAWS.length];
  const next = UX_LAWS[(i + 1) % UX_LAWS.length];
  const related = law.related.map(uxLaw).filter((l): l is NonNullable<typeof l> => !!l);
  const cat = uxLawCategory(law.category);
  const url = absoluteUrl(`${INDEX}/${law.slug}`);

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "Article",
              headline: `${law.nameFa} (${law.nameEn}) چیست؟`,
              description: law.oneLine,
              url,
              mainEntityOfPage: url,
              inLanguage: "fa",
              author: { "@id": ORG_ID },
              publisher: { "@id": ORG_ID },
              about: {
                "@type": "DefinedTerm",
                name: law.nameFa,
                alternateName: law.nameEn,
                description: law.oneLine,
                inDefinedTermSet: {
                  "@type": "DefinedTermSet",
                  name: "قوانین تجربه کاربری",
                  url: absoluteUrl(INDEX),
                },
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "ابزارها", item: absoluteUrl("/tools") },
                { "@type": "ListItem", position: 2, name: "قوانین تجربه کاربری", item: absoluteUrl(INDEX) },
                { "@type": "ListItem", position: 3, name: law.nameFa },
              ],
            },
          ],
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <ToolHero
          path="/tools/ux-laws"
          eyebrow={`UX LAWS · ${law.nameEn}`}
          title={law.nameFa}
          body={law.oneLine}
          back={{ href: INDEX, label: "قوانین تجربه کاربری" }}
        />

        <article className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-20 font-body text-[#1a1714]">
          <div className="grid lg:grid-cols-[1fr_1.15fr] gap-6 lg:gap-10 items-start mb-14">
            <figure className="rounded-3xl bg-white border border-[#e8e2d9] p-4 lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)]">
              <div className="rounded-2xl bg-[#FAF6F1]">
                <LawDiagram slug={law.slug} label={`نمودار ${law.nameFa}`} className="w-full h-auto" />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-2 pt-4 pb-1 text-sm">
                <Link href={`${INDEX}#${cat.id}`} className="text-[#7c5cfc] font-bold hover:underline">
                  {cat.title}
                </Link>
                <span className="font-display text-[11px] tracking-[0.12em] text-[#a09990]" dir="ltr">
                  {law.nameEn}
                </span>
              </figcaption>
            </figure>

            <div>
              <div className="rounded-3xl bg-[#7c5cfc]/[0.07] border border-[#7c5cfc]/20 p-6 mb-8">
                <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#7c5cfc] mb-2">
                  Definition
                </div>
                <h2 className="font-black text-lg mb-2">{law.nameFa} چیست؟</h2>
                <p className="text-[#1a1714] leading-loose">{law.oneLine}</p>
              </div>
              <div className="space-y-4 text-[#4a4540] leading-loose text-[17px]">
                {law.explanation.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <section className="mb-14">
            <h2 className={`${H2} mb-6`}>کجا می‌بینیمش؟</h2>
            <ul className="grid md:grid-cols-3 gap-3">
              {law.examples.map((e) => (
                <li key={e} className="rounded-2xl bg-white border border-[#e8e2d9] p-5 text-[#4a4540] leading-loose">
                  {e}
                </li>
              ))}
            </ul>
          </section>

          <section className="grid md:grid-cols-2 gap-4 mb-14">
            <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6">
              <h2 className="font-black text-xl mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#7c5cfc] text-white flex items-center justify-center" aria-hidden>
                  <Check size={15} strokeWidth={3} />
                </span>
                انجام بده
              </h2>
              <ul className="space-y-3">
                {law.doList.map((d) => (
                  <li key={d} className="flex gap-3 text-[#4a4540] leading-loose">
                    <span className="mt-3 w-1.5 h-1.5 rounded-full bg-[#7c5cfc] shrink-0" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-white border border-[#e8e2d9] p-6">
              <h2 className="font-black text-xl mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#1a1714] text-white flex items-center justify-center" aria-hidden>
                  <X size={15} strokeWidth={3} />
                </span>
                انجام نده
              </h2>
              <ul className="space-y-3">
                {law.dontList.map((d) => (
                  <li key={d} className="flex gap-3 text-[#4a4540] leading-loose">
                    <span className="mt-3 w-1.5 h-1.5 rounded-full bg-[#1a1714] shrink-0" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {related.length > 0 && (
            <section className="mb-14">
              <h2 className={`${H2} mb-6`}>قوانین مرتبط</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {related.map((r) => (
                  <LawCard key={r.slug} law={r} compact />
                ))}
              </div>
            </section>
          )}

          <nav className="grid grid-cols-2 gap-3" aria-label="قانون قبلی و بعدی">
            <Link
              href={`${INDEX}/${prev.slug}`}
              className="rounded-2xl bg-white border border-[#e8e2d9] p-5 hover:border-[#1a1714] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
            >
              <span className="flex items-center gap-1.5 text-sm text-[#a09990] mb-1">
                <ArrowRight size={14} />
                قبلی
              </span>
              <span className="font-bold">{prev.nameFa}</span>
            </Link>
            <Link
              href={`${INDEX}/${next.slug}`}
              className="rounded-2xl bg-white border border-[#e8e2d9] p-5 hover:border-[#1a1714] transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
            >
              <span className="flex items-center justify-end gap-1.5 text-sm text-[#a09990] mb-1">
                بعدی
                <ArrowLeft size={14} />
              </span>
              <span className="font-bold">{next.nameFa}</span>
            </Link>
          </nav>

          <div className="text-center mt-8">
            <Link
              href={INDEX}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold text-[#1a1714] hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
            >
              {`همهٔ ${UX_LAWS.length.toString().replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d])} قانون تجربه کاربری`}
              <ArrowLeft size={14} aria-hidden />
            </Link>
          </div>

          <DetailCta
            className="mt-16"
            eyebrow={mainCourse("ux").eyebrow}
            title="قانون‌ها رو روی محصول واقعی به کار ببر"
            body="توی دورهٔ طراحی تجربه کاربری از تحقیق کاربر تا تست، همین قانون‌ها رو روی پروژهٔ خودت پیاده می‌کنی و منتور هر هفته کارت رو می‌بینه."
            primary={{ href: mainCourse("ux").href, label: "دربارهٔ دوره" }}
          />
        </article>
      </main>
      <Footer />
    </>
  );
}
