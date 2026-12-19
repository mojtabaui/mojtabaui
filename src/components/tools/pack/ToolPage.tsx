import Link from "next/link";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import RelatedTools from "@/components/tools/RelatedTools";
import { JsonLd, ORG_ID, absoluteUrl } from "@/lib/seo";

export type Faq = { q: string; a: string };

/**
 * قالب مشترک صفحه‌های ابزار کوچک: هیرو، ابزار، راهنما، سؤال‌های رایج و کارت دعوت.
 * داده‌های ساختاریافته (WebApplication + FAQPage) هم همین‌جا ساخته می‌شه.
 */
export default function ToolPage({
  url,
  name,
  eyebrow,
  title,
  body,
  faq,
  guide,
  cta,
  children,
}: {
  url: string;
  name: string;
  eyebrow: string;
  title: string;
  body: string;
  faq: Faq[];
  guide: ReactNode;
  /** دعوت پایین صفحه؛ secondary معمولاً دورهٔ پولی کنار درس رایگانه */
  cta: { title: string; body: string; href: string; label: string; secondary?: { href: string; label: string } };
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "WebApplication",
              name,
              url: absoluteUrl(url),
              applicationCategory: "DesignApplication",
              operatingSystem: "Web",
              inLanguage: "fa",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: 0, priceCurrency: "IRR" },
              publisher: { "@id": ORG_ID },
            },
            {
              "@type": "FAQPage",
              mainEntity: faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <ToolHero path={url} eyebrow={eyebrow} title={title} body={body} back={{ href: "/tools", label: "ابزارها" }} />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 pb-20">{children}</section>

        <section className="bg-white border-t border-[#e8e2d9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 font-body text-[#1a1714]">
            <div className="mb-14 [&_h2]:font-black [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:mb-6 [&_h2]:leading-snug [&_h3]:font-bold [&_h3]:text-lg [&_h3]:mb-1.5 [&_p]:text-[#4a4540] [&_p]:leading-loose [&_p]:mb-4 [&_li]:text-[#4a4540] [&_li]:leading-loose [&_ul]:list-disc [&_ul]:ps-5 [&_ul]:mb-4 [&_a]:text-[#5b3fd6] [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[#1a1714]">
              {guide}
            </div>

            <h2 className="font-black text-2xl mb-6">سؤال‌های رایج</h2>
            <div className="divide-y divide-[#e8e2d9] border-y border-[#e8e2d9] mb-14">
              {faq.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="list-none font-bold text-lg flex justify-between gap-4 cursor-pointer">
                    {f.q}
                    <span className="text-[#a09990] group-open:rotate-45 transition-transform" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[#4a4540] leading-loose">{f.a}</p>
                </details>
              ))}
            </div>

            <div className="rounded-3xl bg-[#1a1714] text-white p-8">
              <p className="font-bold text-xl mb-2">{cta.title}</p>
              <p className="text-white/60 leading-loose mb-5">{cta.body}</p>
              <Link
                href={cta.href}
                className="inline-flex rounded-xl bg-white text-[#1a1714] font-bold px-5 py-3 hover:bg-[#f0ebe3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48cff]"
              >
                {cta.label}
              </Link>
              {cta.secondary && (
                <Link
                  href={cta.secondary.href}
                  className="inline-flex ms-2 mt-2 rounded-xl border border-white/25 text-white font-bold px-5 py-3 hover:border-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48cff]"
                >
                  {cta.secondary.label}
                </Link>
              )}
            </div>
          </div>
        </section>

        <RelatedTools href={url} />
      </main>
      <Footer />
    </>
  );
}
