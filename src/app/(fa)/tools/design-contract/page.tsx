import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import ContractBuilder from "@/components/tools/ContractBuilder";
import { DetailCta, H2 } from "@/components/detail/Detail";
import { JsonLd, ORG_ID, absoluteUrl } from "@/lib/seo";
import RelatedTools from "@/components/tools/RelatedTools";

const URL = "/tools/design-contract";

export const metadata: Metadata = {
  title: "نمونه قرارداد طراحی سایت، اپ و لوگو | قرارداد‌ساز رایگان Word و PDF | مدرسه دیزاین ملینا",
  description:
    "نمونه قرارداد پروژهٔ طراحی رابط کاربری، سایت، لوگو و گرافیک در ۱۲ ماده: تحویلی‌ها، زمان‌بندی، پیش‌پرداخت، دورهای اصلاحات، مالکیت فکری، فایل لایه‌باز و فسخ. فرم رو پر کن و فایل Word یا PDF بگیر.",
  keywords: [
    "قرارداد طراحی",
    "نمونه قرارداد طراحی سایت",
    "قرارداد طراحی لوگو",
    "قرارداد طراحی رابط کاربری",
    "قرارداد فریلنسری طراحی",
    "فرم قرارداد طراحی گرافیک",
    "قرارداد طراحی Word",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "قرارداد‌ساز پروژهٔ طراحی",
    description: "قرارداد کامل پروژهٔ طراحی در ۱۲ ماده؛ خروجی Word و PDF، رایگان.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "قرارداد‌ساز پروژهٔ طراحی" }],
  },
};

const TIPS: [string, string][] = [
  ["دامنهٔ کار رو دقیق بنویس", "بیشتر دعواها سر «این هم جزو کار بود» شروع می‌شه. تعداد صفحه‌ها، نسخه‌ها و فرمت‌ها رو عددی بنویس، نه کلی."],
  ["بدون پیش‌پرداخت شروع نکن", "پیش‌پرداخت یعنی کارفرما جدیه. ۳۰ تا ۵۰ درصد معموله و کار از روز دریافتش شروع می‌شه، نه روز امضا."],
  ["اصلاحات رو بشمار", "«تا وقتی راضی بشید» تعهد بی‌انتهاست. دو یا سه دور اصلاحات در هر مرحله منصفانه‌ست و برای بیشترش قیمت بذار."],
  ["تأخیر هر دو طرف رو ببین", "اگه کارفرما محتوا رو دیر بفرسته، ددلاین تو هم باید جلو بره. این بند از تو محافظت می‌کنه."],
  ["تکلیف فایل لایه‌باز و نمونه‌کار رو روشن کن", "این دو مورد رو از اول بنویس. بعد از تحویل، سر این‌ها توافق کردن خیلی سخت‌تره."],
];

const FAQ = [
  {
    q: "این قرارداد از نظر قانونی معتبره؟",
    a: "قراردادهای خصوصی بر اساس مادهٔ ۱۰ قانون مدنی معتبرند، به شرطی که خلاف قانون نباشن و هر دو طرف امضا کنن. این فرم یک قالب عمومی و منصفانه‌ست، نه مشاورهٔ حقوقی. برای پروژه‌های بزرگ یا قرارداد با سازمان‌ها، قبل از امضا یک وکیل نگاهش کنه.",
  },
  {
    q: "اطلاعاتی که وارد می‌کنم جایی ذخیره می‌شه؟",
    a: "نه. همه‌چیز فقط در مرورگر خودت می‌مونه (برای اینکه با رفرش صفحه پاک نشه) و به هیچ سروری فرستاده نمی‌شه. با دکمهٔ «از اول» پاکش می‌کنی.",
  },
  {
    q: "خروجی Word رو می‌تونم ویرایش کنم؟",
    a: "بله. فایل در Word، LibreOffice و Google Docs باز می‌شه و می‌تونی هر بندی رو عوض کنی یا لوگوی خودت رو بالاش بذاری. برای PDF، دکمهٔ «چاپ یا PDF» رو بزن و در پنجرهٔ چاپ «Save as PDF» رو انتخاب کن.",
  },
  {
    q: "قبل از قرارداد چی لازمه؟",
    a: "یک بریف روشن. اول با فرم بریف کارفرما نیاز پروژه رو دربیار، بعد بر اساسش قیمت و تحویلی‌ها رو بنویس. قراردادی که بدون بریف بسته بشه، معمولاً سر دامنهٔ کار به مشکل می‌خوره.",
  },
];

export default function DesignContractPage() {
  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "WebApplication",
              name: "قرارداد‌ساز پروژهٔ طراحی",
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
          path="/tools/design-contract"
          eyebrow="TOOLS · DESIGN CONTRACT"
          title="قرارداد پروژهٔ طراحی"
          body="یک قرارداد کامل و منصفانه برای پروژهٔ رابط کاربری، سایت، لوگو یا گرافیک، در ۱۲ ماده: تحویلی‌ها، زمان‌بندی، پرداخت مرحله‌ای، دورهای اصلاحات، مالکیت فکری و فسخ. فرم رو پر کن، متن همون لحظه ساخته می‌شه و فایل Word یا PDF می‌گیری."
          back={{ href: "/tools", label: "ابزارها" }}
          art="contract"
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 pb-20">
          <ContractBuilder />
        </section>

        <section className="bg-white border-t border-[#e8e2d9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 font-body text-[#1a1714]">
            <h2 className={`${H2} mb-6`}>پنج بندی که طراح نباید جا بندازه</h2>
            <ol className="space-y-6 mb-14">
              {TIPS.map(([t, b], i) => (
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
              eyebrow="قدم قبلی"
              title="اول بریف بگیر، بعد قرارداد ببند"
              body="با فرم بریف کارفرما، قبل از قیمت دادن بفهم مشتری دقیقاً چی می‌خواد. خروجیش رو می‌تونی ضمیمهٔ همین قرارداد کنی."
              primary={{ href: "/tools/client-brief", label: "فرم بریف کارفرما" }}
            />
          </div>
        </section>
        <RelatedTools href="/tools/design-contract" />
      </main>
      <Footer />
    </>
  );
}
