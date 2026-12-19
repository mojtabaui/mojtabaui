import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import BriefGenerator from "@/components/tools/BriefGenerator";
import { BRIEF_STATS, FIELDS, fieldById, isLevel, randomSeed } from "@/lib/tools/briefs";
import { JsonLd, ORG_ID, absoluteUrl } from "@/lib/seo";
import RelatedTools from "@/components/tools/RelatedTools";

const URL = "/tools/brief-generator";
const fa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export const metadata: Metadata = {
  title: "بریف‌ساز طراحی | بریف پروژهٔ تمرینی برای UI، داشبورد، لوگو، پوستر و بسته‌بندی | مدرسه دیزاین ملینا",
  description:
    "بریف پروژهٔ تمرینی برای ۱۰ حوزهٔ طراحی، از رابط کاربری و داشبورد تا لوگو، پوستر، بسته‌بندی و موشن. با پیش‌زمینه، مسئله، هدف و معیار موفقیت، پرسونا، تحویلی‌ها، محدودیت‌ها، زمان‌بندی و چک‌لیست بازبینی.",
  keywords: ["بریف طراحی", "بریف پروژه", "نمونه بریف طراحی", "بریف UI/UX", "پروژه تمرینی طراحی", "تمرین طراحی لوگو", "بریف تمرینی UI", "ایده پروژه برای نمونه کار"],
  openGraph: {
    title: "بریف‌ساز طراحی",
    description: "یک بریف واقعی‌نما بگیر و تمرین کن؛ برای ۱۰ حوزهٔ طراحی و سه سطح.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "بریف‌ساز طراحی" }],
  },
};

const FAQ = [
  {
    q: "بریف طراحی چیه؟",
    a: "بریف سندیه که مشتری یا مدیر پروژه قبل از شروع کار به طراح می‌ده: کسب‌وکار کیه، مخاطب کیه، هدف چیه، چه چیزی باید تحویل داده بشه و چه محدودیت‌هایی هست. طراحی خوب از فهمیدن بریف شروع می‌شه، نه از باز کردن فیگما.",
  },
  {
    q: "می‌تونم این پروژه‌ها رو در نمونه‌کارم بذارم؟",
    a: "بله، به شرطی که صادقانه بنویسی پروژهٔ تمرینی (Concept یا Self-initiated) بوده. استخدام‌کننده‌ها پروژهٔ تمرینی خوب رو جدی می‌گیرن، به‌خصوص وقتی فرایند فکر و تصمیم‌هات رو نشون بدی، نه فقط تصویر نهایی.",
  },
  {
    q: "این مشتری‌ها واقعی‌ان؟",
    a: "نه. همهٔ اسم‌ها، کسب‌وکارها و پرسوناها خیالی‌ان، ولی مسئله‌ها، مخاطب‌ها و محدودیت‌ها از جنس پروژه‌های واقعی بازار ایران انتخاب شدن. عددهای معیار موفقیت هم هدف‌اند، نه آمار واقعی. فقط در بخش «برای بررسی و الهام» از محصول‌ها و سایت‌های واقعی اسم برده شده.",
  },
  {
    q: "سطح‌ها چه فرقی دارن؟",
    a: "سطح مبتدی برای ۳ روزه: سه تحویلی ساده، یک هدف و یک مخاطب. متوسط یک هفته‌ست و تحقیق، بازخورد، مخاطب دوم و تحویلی‌های فلو و سیستم رو اضافه می‌کنه. پیشرفته دو هفته‌ست، سه هدف و محدودیت بیشتری داره و یک «چالش وسط کار» هم داره؛ همون اتفاق‌هایی که در پروژهٔ واقعی می‌افته، مثل نصف شدن بودجه یا تغییر نظر مشتری.",
  },
];

export default async function BriefGeneratorPage({
  searchParams,
}: {
  searchParams: Promise<{ f?: string; l?: string; s?: string }>;
}) {
  const sp = await searchParams;
  const seed = Number(sp.s);
  const initial = {
    field: fieldById(sp.f)?.id ?? "ui",
    level: isLevel(sp.l) ? sp.l : "medium",
    seed: Number.isInteger(seed) && seed > 0 && seed < 10_000_000 ? seed : randomSeed(),
  };

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "WebApplication",
              name: "بریف‌ساز طراحی",
              url: absoluteUrl(URL),
              applicationCategory: "DesignApplication",
              operatingSystem: "Web",
              inLanguage: "fa",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: 0, priceCurrency: "IRR" },
              publisher: { "@id": ORG_ID },
            },
            {
              "@type": "FAQPage",
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ],
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <ToolHero
          path="/tools/brief-generator"
          eyebrow="TOOLS · BRIEF GENERATOR"
          title="بریف‌ساز طراحی"
          body={`حوزه و سطحت رو انتخاب کن و یک بریف کامل بگیر: پیش‌زمینه، مسئله، هدف با معیار سنجش، پرسونا، تحویلی‌ها، محدودیت‌ها، زمان‌بندی و چک‌لیست بازبینی. ${fa(FIELDS.length)} حوزه و ${fa(BRIEF_STATS.clients)} مشتری خیالی، از رابط کاربری تا بسته‌بندی و موشن. بهترین راه برای ساختن نمونه‌کار وقتی هنوز مشتری نداری.`}
          back={{ href: "/tools", label: "ابزارها" }}
        />

        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 pb-20">
          <BriefGenerator initial={initial} />
        </section>

        <section className="bg-white border-t border-[#e8e2d9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 font-body text-[#1a1714]">
            <h2 className="font-black text-2xl md:text-3xl mb-6 leading-snug">چطور با بریف تمرینی نمونه‌کار بسازیم؟</h2>
            <p className="text-lg leading-loose text-[#4a4540] mb-8">
              نمونه‌کار خوب نشون می‌ده مسئله رو فهمیدی، نه فقط اینکه ابزار بلدی. بریف تمرینی همین فرصت رو بهت می‌ده:
              یک مشتری، یک مخاطب و چند محدودیت که مجبورت می‌کنه تصمیم بگیری.
            </p>
            <ol className="space-y-6 mb-14">
              {[
                ["قبل از طراحی، بریف رو بازنویسی کن", "در سه جمله و با کلمه‌های خودت بنویس مسئله چیه و موفقیت یعنی چی. اگه نتونستی، هنوز وقت باز کردن فیگما نیست."],
                ["محدودیت‌ها رو جدی بگیر", "محدودیت دست‌وپاگیر نیست؛ همون چیزیه که طرحت رو از کار بقیه جدا می‌کنه. در کیس‌استادی نشون بده هر محدودیت چطور روی تصمیمت اثر گذاشت."],
                ["زمان رو رعایت کن", "زمان پیشنهادی رو مثل ددلاین واقعی ببین. در کار واقعی هم هیچ‌وقت وقت کافی نیست؛ تمرین اولویت‌بندی بخشی از مهارته."],
                ["بازخورد بگیر", "لینک بریف رو همراه طرحت برای یک طراح دیگه بفرست. با لینک، اون هم دقیقاً همین بریف رو می‌بینه و می‌تونه کارت رو با هدف و محدودیت‌ها بسنجه."],
                ["فرایند رو مستند کن", "عکس اسکچ‌ها، گزینه‌های ردشده و دلیل ردشدنشون رو نگه دار. همین‌ها کیس‌استادی‌ات رو از یک گالری تصویر به داستان یک تصمیم تبدیل می‌کنن."],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className="font-display font-bold text-[#7c5cfc] text-sm mt-1.5 w-6 shrink-0">
                    {String(i + 1).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d])}
                  </span>
                  <div>
                    <h3 className="font-bold text-lg mb-1.5">{t}</h3>
                    <p className="text-[#4a4540] leading-loose">{b}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="font-black text-2xl mb-6">سؤال‌های رایج</h2>
            <div className="divide-y divide-[#e8e2d9] border-y border-[#e8e2d9] mb-14">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="list-none font-bold text-lg flex justify-between gap-4">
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
              <p className="font-bold text-xl mb-2">از تمرین تا نمونه‌کاری که استخدامت کنه</p>
              <p className="text-white/60 leading-loose mb-5">
                در دورهٔ طراحی پرتفولیو یاد می‌گیری پروژه‌هات رو چطور به کیس‌استادی تبدیل کنی که استخدام‌کننده در دو دقیقه
                قانع بشه.
              </p>
              <Link
                href="/courses/portfolio"
                className="inline-flex rounded-xl bg-white text-[#1a1714] font-bold px-5 py-3 hover:bg-[#f0ebe3] transition-colors"
              >
                دورهٔ طراحی پرتفولیو
              </Link>
            </div>
          </div>
        </section>
        <RelatedTools href="/tools/brief-generator" />
      </main>
      <Footer />
    </>
  );
}
