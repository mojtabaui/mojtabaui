import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import LawCard from "@/components/tools/ux-laws/LawCard";
import { UX_LAWS, UX_LAW_CATEGORIES } from "@/lib/tools/ux-laws";
import { courses } from "@/lib/mock-data";
import { JsonLd, ORG_ID, absoluteUrl } from "@/lib/seo";
import RelatedTools from "@/components/tools/RelatedTools";

const URL = "/tools/ux-laws";
const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
const COURSE = courses.find((c) => c.slug === "ux-infinity");

export const metadata: Metadata = {
  title: "قوانین تجربه کاربری (UX Laws) به زبان ساده | مدرسه دیزاین ملینا",
  description: `${toFa(UX_LAWS.length)} قانون و اصل مهم تجربه کاربری به فارسی: قانون فیتس، قانون هیک، قانون جیکوب، اثر زایگارنیک، قانون میلر، اصول گشتالت و بیشتر؛ با تعریف، نمودار، مثال از اپ‌های ایرانی و بایدها و نبایدها.`,
  keywords: [
    "قوانین UX",
    "قوانین تجربه کاربری",
    "قانون فیتس",
    "قانون هیک",
    "اثر زایگارنیک",
    "قانون جیکوب",
    "قانون میلر",
    "اصول گشتالت",
    "روانشناسی در طراحی UX",
  ],
  openGraph: {
    title: "قوانین تجربه کاربری به زبان ساده",
    description: "قوانین و اصول روان‌شناسی پشت طراحی رابط کاربری، با نمودار و مثال.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "قوانین تجربه کاربری" }],
  },
};

const FAQ = [
  {
    q: "قوانین تجربه کاربری چی هستن؟",
    a: "مجموعه‌ای از یافته‌های روان‌شناسی، ادراک بصری و پژوهش‌های تعامل انسان و کامپیوتر که توضیح می‌دن آدم‌ها چطور می‌بینن، تصمیم می‌گیرن و به خاطر می‌سپرن. طراح‌ها از این یافته‌ها استفاده می‌کنن تا تصمیم‌های طراحی رو با دلیل بگیرن، نه فقط با سلیقه.",
  },
  {
    q: "این قوانین همیشه درستن؟",
    a: "نه به معنای قانون فیزیک. بیشترشون در آزمایش‌های مشخص و شرایط مشخص به دست اومدن و بعضی‌شون، مثل اضافه‌بار انتخاب یا اثر زایگارنیک، در تکرار آزمایش‌ها همیشه نتیجهٔ یکسانی نداشتن. بهتره اون‌ها رو راهنما بدونی و با تست کاربر بسنجی.",
  },
  {
    q: "برای شروع کدوم قوانین مهم‌ترن؟",
    a: "قانون فیتس، قانون هیک، قانون جیکوب، اصول گشتالت (مجاورت و شباهت) و بار شناختی تقریباً در هر صفحه‌ای که طراحی می‌کنی به کار میان. بقیه رو می‌تونی کم‌کم و موقع حل مسئله‌های مشخص یاد بگیری.",
  },
  {
    q: "توی مصاحبهٔ کاری یا ارائهٔ نمونه‌کار چطور ازشون استفاده کنم؟",
    a: "اسم بردن قانون کافی نیست. توضیح بده در پروژه‌ت چه مسئله‌ای داشتی، کدوم اصل کمک کرد تصمیم بگیری و نتیجه‌ش رو چطور سنجیدی. یک تصمیم مستند با یک قانون، از فهرست کردن ده قانون ارزشمندتره.",
  },
];

export default function UxLawsPage() {
  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "CollectionPage",
              name: "قوانین تجربه کاربری",
              url: absoluteUrl(URL),
              inLanguage: "fa",
              description: metadata.description,
              publisher: { "@id": ORG_ID },
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: UX_LAWS.length,
                itemListElement: UX_LAWS.map((l, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: `${l.nameFa} (${l.nameEn})`,
                  url: absoluteUrl(`${URL}/${l.slug}`),
                })),
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "ابزارها", item: absoluteUrl("/tools") },
                { "@type": "ListItem", position: 2, name: "قوانین تجربه کاربری" },
              ],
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
          path="/tools/ux-laws"
          eyebrow="TOOLS · UX LAWS"
          title="قوانین تجربه کاربری"
          body={`${toFa(UX_LAWS.length)} قانون و اصل روان‌شناسی که پشت طراحی رابط‌های خوب هست؛ هرکدوم با تعریف یک‌خطی، نمودار، مثال از اپ‌هایی که هر روز باهاشون کار می‌کنی و بایدها و نبایدها.`}
          back={{ href: "/tools", label: "ابزارها" }}
        />

        <nav
          className="sticky top-[var(--nav-h)] z-10 bg-[#FAF6F1]/95 backdrop-blur border-b border-[#e8e2d9]"
          aria-label="دسته‌های قوانین"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex gap-2 overflow-x-auto">
            {UX_LAW_CATEGORIES.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="shrink-0 px-3.5 py-2 rounded-full text-sm font-body bg-white text-[#4a4540] border border-[#e8e2d9] hover:border-[#1a1714] hover:text-[#1a1714] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
              >
                {c.title}
                <span className="text-[#a09990] ms-1.5">{toFa(UX_LAWS.filter((l) => l.category === c.id).length)}</span>
              </a>
            ))}
          </div>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 pb-20 space-y-16">
          {UX_LAW_CATEGORIES.map((c) => (
            <section key={c.id} id={c.id} className="scroll-mt-[calc(var(--nav-h)+5rem)]">
              <div className="mb-6">
                <div className="font-display text-[10px] font-bold tracking-[0.22em] uppercase text-[#7c5cfc] mb-2">{c.en}</div>
                <h2 className="font-body font-black text-2xl md:text-3xl text-[#1a1714] mb-2">{c.title}</h2>
                <p className="font-body text-[#4a4540] leading-relaxed">{c.desc}</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {UX_LAWS.filter((l) => l.category === c.id).map((l) => (
                  <LawCard key={l.slug} law={l} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="bg-white border-t border-[#e8e2d9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 font-body text-[#1a1714]">
            <h2 className="font-black text-2xl md:text-3xl mb-6 leading-snug">چطور از قوانین UX استفاده کنیم؟</h2>
            <div className="space-y-4 text-[#4a4540] leading-loose mb-14">
              <p>
                این قوانین چک‌لیست نیستن که تیکشون بزنی. بیشتر شبیه زبانی‌ان برای توضیح دادن این‌که چرا یک طرح کار می‌کنه
                یا نمی‌کنه. وقتی در نقد طرح می‌گی «این دکمه کوچیکه و دوره»، با قانون فیتس می‌تونی دقیق‌تر بگی مشکل کجاست و
                چطور حلش کنی.
              </p>
              <p>
                بهترین روش یاد گرفتنشون اینه که هر بار یکی رو انتخاب کنی و در اپ‌هایی که هر روز استفاده می‌کنی دنبالش بگردی.
                بعد سراغ طرح خودت برو و ببین کجا رعایتش کردی و کجا نه.
              </p>
              <p>
                یادت باشه این قوانین گاهی با هم در تضادن. قانون هیک می‌گه گزینه‌ها رو کم کن، قانون تسلر می‌گه پیچیدگی رو نمی‌شه
                حذف کرد. تصمیم نهایی با شناخت کاربر و تست گرفته می‌شه، نه با یک قانون تنها.
              </p>
            </div>

            <h2 className="font-black text-2xl mb-6">سؤال‌های رایج</h2>
            <div className="divide-y divide-[#e8e2d9] border-y border-[#e8e2d9] mb-14">
              {FAQ.map((f) => (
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
              <p className="font-bold text-xl mb-2">این قوانین رو روی پروژهٔ واقعی تمرین کن</p>
              <p className="text-white/60 leading-loose mb-5">
                {`در دورهٔ «${COURSE?.title ?? "طراحی تجربه کاربری بی‌نهایت"}» از تحقیق کاربر تا معماری اطلاعات رو روی پروژهٔ واقعی و با منتورینگ کار می‌کنیم.`}
              </p>
              <Link
                href="/courses/ux-infinity"
                className="inline-flex rounded-xl bg-white text-[#1a1714] font-bold px-5 py-3 hover:bg-[#f0ebe3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48cff]"
              >
                دربارهٔ دورهٔ تجربه کاربری
              </Link>
            </div>
          </div>
        </section>
        <RelatedTools href="/tools/ux-laws" />
      </main>
      <Footer />
    </>
  );
}
