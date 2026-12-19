import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import ClientBrief from "@/components/tools/ClientBrief";
import { DetailCta, H2 } from "@/components/detail/Detail";
import { JsonLd, ORG_ID, absoluteUrl } from "@/lib/seo";
import RelatedTools from "@/components/tools/RelatedTools";

const URL = "/tools/client-brief";

export const metadata: Metadata = {
  title: "فرم بریف طراحی برای کارفرما | پرسش‌نامهٔ بریف سایت، اپ و لوگو | مدرسه دیزاین ملینا",
  description:
    "پرسش‌نامهٔ آمادهٔ بریف پروژهٔ طراحی: کسب‌وکار، هدف، مخاطب، رقبا و سلیقه، محتوا، زمان و بودجه. لینکش رو برای کارفرما بفرست، خروجی Word یا PDF بگیر و قبل از قیمت دادن پروژه رو بفهم.",
  keywords: ["بریف طراحی", "فرم بریف", "نمونه بریف طراحی سایت", "بریف لوگو", "پرسشنامه طراحی لوگو", "بریف کارفرما", "سوالات قبل از طراحی سایت"],
  alternates: { canonical: URL },
  openGraph: {
    title: "فرم بریف کارفرما",
    description: "پرسش‌نامهٔ بریف پروژهٔ طراحی؛ کارفرما پر می‌کنه، طراح بریف مرتب می‌گیره.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "فرم بریف کارفرما" }],
  },
};

const STEPS_TEXT: [string, string][] = [
  ["لینک رو بفرست", "لینک این صفحه رو برای کارفرما بفرست، یا در جلسهٔ اول با هم پرش کنید. حدود ده دقیقه وقت می‌بره."],
  ["بریف رو بخون و سؤال بپرس", "جاهای مبهم رو علامت بزن. «سایت شیک» یا «برای همه» یعنی هنوز سؤال داری."],
  ["بر اساسش قیمت بده", "تحویلی‌ها، تعداد صفحه‌ها و ددلاین حالا روشنه. قیمت رو بر اساس همین بنویس، نه حدس."],
  ["ضمیمهٔ قرارداد کن", "فایل بریف رو کنار قرارداد بذار. اگه بعداً دامنهٔ کار عوض شد، مرجع دارید."],
];

const FAQ = [
  {
    q: "بریف کارفرما با بریف تمرینی چه فرقی داره؟",
    a: "بریف تمرینی (در بریف‌ساز) برای ساختن نمونه‌کاره و مشتریش خیالیه. این فرم برای پروژهٔ واقعیه: کارفرمای واقعی جواب می‌ده و خروجیش مبنای قیمت و قرارداد می‌شه.",
  },
  {
    q: "جواب‌ها کجا ذخیره می‌شه؟",
    a: "فقط در مرورگر همون کسی که فرم رو پر می‌کنه. هیچ‌چیز به سرور ما فرستاده نمی‌شه. برای همین کارفرما در آخر باید فایل یا متن بریف رو خودش برای طراح بفرسته.",
  },
  {
    q: "اگه کارفرما جواب سؤالی رو ندونه چی؟",
    a: "فقط چند سؤال ضروریه. بقیه رو می‌شه خالی گذاشت؛ همین جاهای خالی نشون می‌ده در جلسهٔ بعد باید درباره‌ی چی حرف بزنید.",
  },
];

export default function ClientBriefPage() {
  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "WebApplication",
              name: "فرم بریف کارفرما",
              url: absoluteUrl(URL),
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              inLanguage: "fa",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: 0, priceCurrency: "IRR" },
              publisher: { "@id": ORG_ID },
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ],
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <ToolHero
          path="/tools/client-brief"
          eyebrow="TOOLS · CLIENT BRIEF"
          title="فرم بریف کارفرما"
          body="قبل از اینکه قیمت بدی، بفهم مشتری دقیقاً چی می‌خواد. این پرسش‌نامه قدم‌به‌قدم کسب‌وکار، هدف، مخاطب، سلیقه، محتوا، زمان و بودجه رو می‌پرسه و آخرش یک بریف مرتب Word یا PDF تحویل می‌ده. لینکش رو برای کارفرما بفرست تا خودش پر کنه."
          back={{ href: "/tools", label: "ابزارها" }}
          art="client-brief"
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 pb-20">
          <ClientBrief />
        </section>

        <section className="bg-white border-t border-[#e8e2d9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 font-body text-[#1a1714]">
            <h2 className={`${H2} mb-6`}>از بریف تا قرارداد، در چهار قدم</h2>
            <ol className="space-y-6 mb-14">
              {STEPS_TEXT.map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className="font-display font-bold text-[#7c5cfc] text-sm mt-1.5 w-6 shrink-0">{"۰۱۲۳۴۵۶۷۸۹"[i + 1]}</span>
                  <div>
                    <h3 className="font-bold text-lg mb-1.5">{t}</h3>
                    <p className="text-[#4a4540] leading-loose">{b}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className={`${H2} mb-6`}>سؤال‌های رایج</h2>
            <div className="divide-y divide-[#e8e2d9] border-y border-[#e8e2d9] mb-14">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="list-none cursor-pointer font-bold text-lg flex justify-between gap-4">
                    {f.q}
                    <span className="text-[#a09990] group-open:rotate-45 transition-transform" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[#4a4540] leading-loose">{f.a}</p>
                </details>
              ))}
            </div>

            <DetailCta
              eyebrow="قدم بعدی"
              title="بریف آماده‌ست؟ قرارداد ببند"
              body="با قرارداد‌ساز، تحویلی‌ها، زمان‌بندی، پرداخت مرحله‌ای و مالکیت فکری رو در ۱۲ ماده بنویس و فایل Word یا PDF بگیر."
              primary={{ href: "/tools/design-contract", label: "قرارداد پروژهٔ طراحی" }}
            />
          </div>
        </section>
        <RelatedTools href="/tools/client-brief" />
      </main>
      <Footer />
    </>
  );
}
