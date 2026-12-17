import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import ComponentArt from "@/components/ui-encyclopedia/ComponentArt";
import ComponentIndex, { type IndexGroup } from "@/components/ui-encyclopedia/ComponentIndex";
import { CATEGORIES, COMPONENTS, componentsIn } from "@/lib/ui-components";
import { normalizeQuery } from "@/lib/ui-components/search";
import { JsonLd, ORG_ID, WEBSITE_ID, absoluteUrl } from "@/lib/seo";

const URL = "/components";
const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export const metadata: Metadata = {
  title: "دانشنامهٔ کامپوننت‌های رابط کاربری | کامپوننت چیست؟ | مدرسه دیزاین ملینا",
  description: `مرجع فارسی ${toFa(COMPONENTS.length)} کامپوننت رابط کاربری، از دکمه و چک‌باکس تا مودال، اسنک‌بار و جدول داده: کاربرد، آناتومی، حالت‌ها، دسترس‌پذیری و نکته‌های راست‌به‌چپ، با ارجاع به Material 3 و Fluent 2.`,
  keywords: [
    "کامپوننت چیست",
    "کامپوننت های رابط کاربری",
    "UI components",
    "تفاوت چک باکس و سوییچ",
    "مودال یا باتم شیت",
    "طراحی دکمه",
    "اسنک بار",
    "دیزاین سیستم",
  ],
  openGraph: {
    title: "دانشنامهٔ کامپوننت‌های رابط کاربری",
    description: "هر کامپوننت با اسم، کاربرد، آناتومی، حالت‌ها و نکته‌های طراحی، به فارسی.",
    type: "website",
    locale: "fa_IR",
    url: URL,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "دانشنامهٔ کامپوننت‌ها" }],
  },
};

const FAQ: { q: string; a: string; links: { slug: string; label: string }[] }[] = [
  {
    q: "کامپوننت در طراحی رابط کاربری یعنی چی؟",
    a: "کامپوننت یک تکهٔ آماده و تکرارشدنی از رابطه، مثل دکمه، فیلد متن یا کارت، که ظاهر و رفتارش یک‌بار تعریف می‌شه و همه‌جا یکسان استفاده می‌شه. وقتی کامپوننت‌ها کنار قاعده‌های رنگ، تایپوگرافی و فاصله جمع بشن، بهش می‌گن دیزاین سیستم.",
    links: [],
  },
  {
    q: "تفاوت چک‌باکس و سوییچ چیه؟",
    a: "سوییچ یک تنظیم رو همون لحظه روشن یا خاموش می‌کنه، مثل حالت شب. چک‌باکس انتخابیه که بعداً با یک دکمه ثبت می‌شه، یا وقتی چند گزینه رو با هم انتخاب می‌کنی. اگه بعد از زدنش باید «ذخیره» رو هم زد، چک‌باکس درست‌تره.",
    links: [
      { slug: "checkbox", label: "چک‌باکس" },
      { slug: "switch", label: "سوییچ" },
    ],
  },
  {
    q: "مودال بهتره یا باتم‌شیت؟",
    a: "روی دسکتاپ معمولاً مودال، روی موبایل اغلب باتم‌شیت. باتم‌شیت از پایین صفحه بالا میاد و به شست نزدیک‌تره، برای همین برای فهرست گزینه‌ها و کارهای کوتاه روی گوشی راحت‌تره. برای تأیید یک کار مهم یا خطای جدی، مودال روشن‌تر پیام رو می‌رسونه.",
    links: [
      { slug: "dialog", label: "مودال" },
      { slug: "bottom-sheet", label: "باتم‌شیت" },
    ],
  },
  {
    q: "اسنک‌بار با توست فرق داره؟",
    a: "در عمل یک چیزن با دو اسم: پیام کوتاهی که بعد از یک کار برای چند ثانیه ظاهر می‌شه و خودش می‌ره. متریال بهش می‌گه Snackbar و فلوئنت و خیلی از کتابخونه‌ها Toast.",
    links: [
      { slug: "snackbar", label: "اسنک‌بار" },
      { slug: "alert", label: "پیام هشدار" },
    ],
  },
];

export default function ComponentsPage() {
  const groups: IndexGroup[] = CATEGORIES.map((cat) => ({
    id: cat.id,
    title: cat.title,
    en: cat.en,
    intro: cat.intro,
    items: componentsIn(cat.id).map((c) => ({
      slug: c.slug,
      nameFa: c.nameFa,
      nameEn: c.nameEn,
      summary: c.summary,
      search: normalizeQuery([c.nameFa, c.nameEn, c.slug, ...c.aliases].join("|")),
      art: <ComponentArt slug={c.slug} />,
    })),
  }));

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": absoluteUrl(URL),
              name: "دانشنامهٔ کامپوننت‌های رابط کاربری",
              url: absoluteUrl(URL),
              inLanguage: "fa",
              isPartOf: { "@id": WEBSITE_ID },
              publisher: { "@id": ORG_ID },
              about: "UI components",
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: COMPONENTS.length,
                itemListElement: COMPONENTS.map((c, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: `${c.nameFa} (${c.nameEn})`,
                  url: absoluteUrl(`/components/${c.slug}`),
                })),
              },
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
          path="/components"
          eyebrow={`COMPONENTS · ${toFa(COMPONENTS.length)}`}
          title="دانشنامهٔ کامپوننت‌های رابط کاربری"
          body="هر کامپوننتی که توی یک محصول دیجیتال می‌بینی، با اسم فارسی و انگلیسی، کاربرد، آناتومی، حالت‌ها، دسترس‌پذیری و نکته‌های رابط فارسی. با نگاه به Material 3 گوگل و Fluent 2 مایکروسافت."
        />

        <ComponentIndex groups={groups} />

        <section className="bg-white border-t border-[#e8e2d9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 font-body text-[#1a1714]">
            <h2 className="font-black text-2xl md:text-3xl mb-5 leading-snug">کامپوننت چیست؟</h2>
            <div className="space-y-4 text-[#4a4540] leading-loose mb-14">
              <p>
                کامپوننت کوچک‌ترین تکهٔ معنادار یک رابطه که کاربر باهاش کار می‌کنه: دکمه، فیلد، تب، کارت. هر کامپوننت
                یک کار مشخص داره، چند حالت داره (عادی، هاور، فوکوس، غیرفعال و…) و قاعده‌هایی که می‌گن کجا به کار میاد و
                کجا نه.
              </p>
              <p>
                این دانشنامه برای همین ساخته شده: وقتی بین دو کامپوننت شک داری، یا می‌خوای یک کامپوننت رو برای
                دیزاین سیستم خودت تعریف کنی، اینجا جواب کوتاه و کاربردی رو پیدا می‌کنی. اسم‌گذاری‌ها با Material 3 و
                Fluent 2 مقایسه شده‌ن و برای هر کامپوننت لینک صفحهٔ رسمی‌شون هم هست.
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
                  {f.links.length > 0 && (
                    <p className="mt-3 flex flex-wrap gap-2">
                      {f.links.map((l) => (
                        <Link
                          key={l.slug}
                          href={`/components/${l.slug}`}
                          className="text-sm rounded-full border border-[#e8e2d9] px-3 py-1.5 hover:border-[#1a1714] transition-colors"
                        >
                          {l.label}
                        </Link>
                      ))}
                    </p>
                  )}
                </details>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <Link
                href="/resources/design-systems"
                className="rounded-2xl border border-[#e8e2d9] px-5 py-4 hover:border-[#1a1714] transition-colors"
              >
                <span className="font-bold block mb-1">دیزاین سیستم‌های معروف</span>
                <span className="text-sm text-[#a09990]">Material، Fluent و بقیه، با توضیح فارسی</span>
              </Link>
              <Link
                href="/tools"
                className="rounded-2xl border border-[#e8e2d9] px-5 py-4 hover:border-[#1a1714] transition-colors"
              >
                <span className="font-bold block mb-1">ابزارهای طراحی</span>
                <span className="text-sm text-[#a09990]">چرخهٔ رنگ، تست فونت فارسی و ابزارهای دیگه</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
