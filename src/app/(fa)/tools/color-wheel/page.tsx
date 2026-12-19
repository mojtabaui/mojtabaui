import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import ColorWheel from "@/components/tools/ColorWheel";
import { HARMONIES, MOODS, PALETTE_GROUPS, hexToHsl, isHarmony } from "@/lib/tools/color";
import { JsonLd, ORG_ID, absoluteUrl } from "@/lib/seo";
import RelatedTools from "@/components/tools/RelatedTools";

const URL = "/tools/color-wheel";
const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export const metadata: Metadata = {
  title: "چرخهٔ رنگ آنلاین | ساخت پالت رنگ، هارمونی و تست کنتراست | مدرسه دیزاین ملینا",
  description:
    `چرخهٔ رنگ فارسی برای طراح‌ها: هارمونی مکمل، مشابه، سه‌گانه و تک‌رنگ، طیف ده‌پله‌ای برای رابط کاربری، تست کنتراست WCAG و ${toFa(MOODS.length)} پالت آماده با نقش رنگ‌ها؛ از فین‌تک و سلامت تا کاشی فیروزه‌ای، زعفران و انار.`,
  keywords: ["چرخه رنگ", "ساخت پالت رنگ", "پالت رنگ آماده", "رنگ مکمل", "هارمونی رنگ", "تست کنتراست رنگ", "پالت رنگ پاستلی", "پالت رنگ ایرانی", "پالت رنگ تیره", "پالت رنگ سایت"],
  openGraph: {
    title: "چرخهٔ رنگ و پالت‌ساز",
    description: "از یک رنگ، پالت کامل بساز؛ با هارمونی، طیف رنگ و تست کنتراست.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "چرخهٔ رنگ" }],
  },
};

const FAQ = [
  {
    q: "چرخهٔ رنگ چیه و به چه دردی می‌خوره؟",
    a: "چرخهٔ رنگ همهٔ فام‌ها رو دور یک دایره می‌چینه. رابطهٔ رنگ‌ها روی این دایره (روبه‌رو، همسایه، با فاصلهٔ مساوی) همون هارمونی‌های رنگه؛ قاعده‌هایی که کمک می‌کنن رنگ‌هایی انتخاب کنی که کنار هم خوب دیده بشن.",
  },
  {
    q: "رنگ مکمل یعنی چی؟",
    a: "رنگ مکمل، رنگ دقیقاً روبه‌روی یک رنگ روی چرخه‌ست؛ مثل آبی و نارنجی. این دو بیشترین تضاد رو با هم دارن، برای همین رنگ مکمل انتخاب خوبی برای دکمهٔ اصلی و چیزهاییه که باید به چشم بیان.",
  },
  {
    q: "برای رابط کاربری چند رنگ لازمه؟",
    a: "معمولاً یک رنگ اصلی، یک طیف خنثی (خاکستری‌ها) و چند رنگ معنایی برای خطا، موفقیت و هشدار کافیه. قاعدهٔ ۶۰-۳۰-۱۰ هم شروع خوبیه: ۶۰ درصد رنگ خنثی، ۳۰ درصد رنگ دوم و ۱۰ درصد رنگ تأکیدی.",
  },
  {
    q: "نقش رنگ‌ها در پالت‌های آماده یعنی چی؟",
    a: "هر پالت این صفحه می‌گه کدوم رنگ پس‌زمینه است، کدوم متن، کدوم رنگ اصلی (دکمه‌ها و لینک‌ها)، و کدوم‌ها ثانویه و تأکیدی‌ان. کنتراست متن روی پس‌زمینه و متن روی دکمه از روی همین نقش‌ها حساب می‌شه و با «کپی CSS» همه رو با اسم نقش برمی‌داری.",
  },
  {
    q: "کنتراست رنگ چقدر باید باشه؟",
    a: "طبق استاندارد WCAG در سطح AA، متن معمولی باید با پس‌زمینه‌اش حداقل نسبت کنتراست ۴٫۵ به ۱ داشته باشه و متن درشت حداقل ۳ به ۱. این ابزار نسبت هر رنگ رو با متن سفید و مشکی نشون می‌ده.",
  },
];

export default async function ColorWheelPage({ searchParams }: { searchParams: Promise<{ c?: string; h?: string }> }) {
  const sp = await searchParams;
  const given = sp.c && /^[0-9a-f]{6}$/i.test(sp.c) ? hexToHsl(sp.c) : null;
  const initial = {
    color: given || { h: 252, s: 96, l: 67 },
    hex: given ? "#" + sp.c!.toUpperCase() : null,
    harmony: isHarmony(sp.h) ? sp.h : ("complementary" as const),
  };

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "WebApplication",
              name: "چرخهٔ رنگ",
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
          path="/tools/color-wheel"
          eyebrow="TOOLS · COLOR WHEEL"
          title="چرخهٔ رنگ و پالت‌ساز"
          body={`یک رنگ انتخاب کن و پالت کاملش رو بگیر: ${toFa(HARMONIES.length)} هارمونی رنگ، طیف ده‌پله‌ای برای رابط کاربری، تست کنتراست و ${toFa(MOODS.length)} پالت آماده در ${toFa(PALETTE_GROUPS.length)} گروه، با نقش هر رنگ و کنتراست حساب‌شده.`}
          back={{ href: "/tools", label: "ابزارها" }}
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 pb-20">
          <ColorWheel initial={initial} />
        </section>

        <section className="bg-white border-t border-[#e8e2d9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 font-body text-[#1a1714]">
            <h2 className="font-black text-2xl md:text-3xl mb-6 leading-snug">هارمونی‌های رنگ به زبان ساده</h2>
            <dl className="space-y-6 mb-14">
              {HARMONIES.map((h) => (
                <div key={h.id}>
                  <dt className="font-bold text-lg mb-1.5">{h.label}</dt>
                  <dd className="text-[#4a4540] leading-loose">{h.desc}</dd>
                </div>
              ))}
            </dl>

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
              <p className="font-bold text-xl mb-2">ابزارهای رنگ بیشتر</p>
              <p className="text-white/60 leading-loose mb-5">
                فهرست ابزارهای رنگی که خودمون استفاده می‌کنیم، از ساخت پالت تا دیدن رنگ‌ها روی رابط واقعی.
              </p>
              <Link
                href="/resources/color"
                className="inline-flex rounded-xl bg-white text-[#1a1714] font-bold px-5 py-3 hover:bg-[#f0ebe3] transition-colors"
              >
                منابع رنگ
              </Link>
            </div>
          </div>
        </section>
        <RelatedTools href="/tools/color-wheel" />
      </main>
      <Footer />
    </>
  );
}
