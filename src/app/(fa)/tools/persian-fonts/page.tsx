import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { mainCourse } from "@/lib/main-course";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import FontTester, { type TesterFont } from "@/components/tools/FontTester";
import FontLangSwitch from "@/components/tools/FontLangSwitch";
import RelatedTools from "@/components/tools/RelatedTools";
import CopyButton from "@/components/tools/CopyButton";
import { PERSIAN_FONTS, CATEGORY_LABEL } from "@/lib/tools/fonts";
import { FONT_FAMILY } from "@/lib/tools/font-loaders";
import { JsonLd, ORG_ID, absoluteUrl } from "@/lib/seo";

const URL = "/tools/persian-fonts";
const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export const metadata: Metadata = {
  title: `تست فونت فارسی آنلاین | ${toFa(PERSIAN_FONTS.length)} فونت فارسی رایگان برای سایت و UI | مدرسه دیزاین ملینا`,
  description: `تست فونت فارسی آنلاین با متن خودت: ${toFa(PERSIAN_FONTS.length)} فونت فارسی رایگان و قانونی (وزیرمتن، ساحل، صمیم، شبنم، استعداد و…) رو در رابط کاربری، تیتر و متن مقایسه کن و از منبع رسمی دانلود کن. با راهنمای انتخاب و نصب فونت.`,
  keywords: [
    "تست فونت فارسی",
    "تست فونت فارسی آنلاین",
    "فونت فارسی رایگان",
    "دانلود فونت فارسی رایگان",
    "فونت فارسی",
    "بهترین فونت فارسی برای UI",
    "فونت فارسی برای سایت",
    "فونت وزیرمتن",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "تست فونت فارسی آنلاین",
    description: "متن خودت رو با فونت‌های فارسی رایگان مقایسه کن؛ در رابط کاربری، تیتر و متن.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "تست فونت فارسی" }],
  },
};

const FONT_FACE = `@font-face {
  font-family: "Vazirmatn";
  src: url("/fonts/Vazirmatn[wght].woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

body {
  font-family: "Vazirmatn", Tahoma, sans-serif;
}`;

const FAQ = [
  {
    q: "فونت فارسی رایگان رو از کجا دانلود کنم؟",
    a: "از منبع رسمی خود فونت: گوگل فونت یا صفحهٔ گیت‌هاب طراحش. روی اسم هر فونت در همین صفحه بزنی، صفحهٔ معرفی‌اش با لینک دانلود رسمی باز می‌شه. فونت رو از سایت‌های «دانلود رایگان» ناشناس نگیر؛ ممکنه نسخهٔ قدیمی، ناقص یا حتی فونت تجاری کرک‌شده باشه.",
  },
  {
    q: "چطور فونت فارسی رو به سایت اضافه کنم؟",
    a: "فایل WOFF2 فونت رو روی سایت خودت بذار و با ‎@font-face‎ معرفی‌اش کن (نمونهٔ کد پایین همین صفحه‌ست). فونت‌هایی که روی گوگل فونت هستن رو با یک خط link یا در Next.js با next/font/google هم می‌شه اضافه کرد. font-display: swap رو فراموش نکن تا متن قبل از دانلود فونت هم دیده بشه.",
  },
  {
    q: "بهترین فونت رایگان فارسی برای رابط کاربری کدومه؟",
    a: "اگه بخوای یک انتخاب امن داشته باشی، وزیرمتن: نُه وزن داره، متغیره، روی گوگل فونت هست و در اندازه‌های کوچک خوب خونده می‌شه. اگه فضای کمی داری (جدول، داشبورد) مدا یا آی‌بی‌ام پلکس عربی، و اگه حس مدرن و هندسی می‌خوای استعداد رو تست کن.",
  },
  {
    q: "استفادهٔ تجاری از این فونت‌ها رایگانه؟",
    a: "بله. همهٔ فونت‌های این صفحه مجوز SIL Open Font License 1.1 دارن: می‌تونی رایگان در محصول تجاری، سایت، اپ و لوگو استفاده‌شون کنی. فقط نمی‌تونی خودِ فایل فونت رو جدا بفروشی.",
  },
  {
    q: "ایران‌سنس و یکان بخ هم رایگانن؟",
    a: "نه. این‌ها فونت‌های تجاری‌ان و برای استفاده در محصول باید مجوزشون رو بخری. فونت‌های این صفحه جایگزین‌های رایگان و قانونی‌ان.",
  },
  {
    q: "فونت فارسی رو چطور در فیگما نصب کنم؟",
    a: "فایل فونت (TTF یا OTF) رو از صفحهٔ رسمی‌اش دانلود و روی سیستم‌عامل نصب کن، بعد فیگما رو ببند و دوباره باز کن. اگه از نسخهٔ مرورگری فیگما استفاده می‌کنی، باید Figma Font Installer هم نصب باشه. فونت‌های گوگل فونت در فیگما بدون نصب هم در دسترس‌ان.",
  },
  {
    q: "ارقام فارسی رو چطور نمایش بدم؟",
    a: "یا در متن مستقیم ارقام فارسی (۱۲۳) بنویس، یا عددها رو در کد به ارقام فارسی تبدیل کن. بعضی فونت‌ها نسخهٔ جداگانه‌ای با ارقام فارسی دارن (معمولاً با پسوند FD) که ارقام لاتین رو هم فارسی نشون می‌ده؛ برای رابط‌هایی که عدد از سرور میاد کاربردیه.",
  },
];

export default function PersianFontsPage() {
  const fonts: TesterFont[] = PERSIAN_FONTS.map((f) => ({
    slug: f.slug,
    nameFa: f.nameFa,
    family: f.family,
    category: f.category,
    weights: f.weights,
    summary: f.summary,
    ff: FONT_FAMILY[f.slug],
  }));

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "WebApplication",
              name: "تست فونت فارسی",
              url: absoluteUrl(URL),
              applicationCategory: "DesignApplication",
              operatingSystem: "Web",
              inLanguage: "fa",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: 0, priceCurrency: "IRR" },
              publisher: { "@id": ORG_ID },
            },
            {
              "@type": "ItemList",
              name: "فونت‌های رایگان فارسی",
              itemListElement: PERSIAN_FONTS.map((f, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: `${f.nameFa} (${f.family})`,
                url: absoluteUrl(`${URL}/${f.slug}`),
              })),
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
          path="/tools/persian-fonts"
          eyebrow="TOOLS · PERSIAN FONTS"
          title="تست فونت فارسی آنلاین"
          body={`متن خودت رو بنویس و ببین با ${toFa(PERSIAN_FONTS.length)} فونت فارسی رایگان چه شکلی می‌شه؛ در متن، تیتر و یک تکه رابط کاربری واقعی. همهٔ فونت‌ها حروف و ارقام فارسی رو کامل دارن، استفادهٔ تجاری‌شون رایگانه و از منبع رسمی دانلود می‌شن.`}
          back={{ href: "/tools", label: "ابزارها" }}
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
          <FontLangSwitch active="fa" />
          <FontTester fonts={fonts} />
        </section>

        {/* ── راهنما: هم برای آدم، هم برای موتورهای جستجو و هوش مصنوعی ── */}
        <section className="bg-white border-t border-[#e8e2d9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 font-body text-[#1a1714]">
            <h2 className="font-black text-2xl md:text-3xl mb-6 leading-snug">چطور فونت فارسی مناسب رابط کاربری انتخاب کنیم؟</h2>
            <p className="text-lg leading-loose text-[#4a4540] mb-8">
              کوتاهش: فونتی انتخاب کن که در اندازهٔ ۱۲ تا ۱۴ پیکسل خوانا بمونه، حداقل سه وزن داشته باشه، ارقام فارسی
              رو درست نشون بده و مجوزش با محصولت جور باشه. زیبایی در تیتر مهمه؛ در رابط کاربری، خوانایی برنده‌ست.
            </p>

            <ol className="space-y-6 mb-14">
              {[
                ["در اندازهٔ واقعی تست کن", "فونت رو در ۱۶ پیکسل قضاوت نکن. متن دکمه، برچسب فرم و جدول معمولاً ۱۲ تا ۱۴ پیکسل‌ان؛ همون‌جا ببین حروف دندانه‌دار (س، ش) و نقطه‌ها از هم جدا خونده می‌شن یا نه."],
                ["وزن‌ها رو بشمار", "برای سلسله‌مراتب معمولاً سه وزن لازمه: معمولی برای متن، متوسط برای برچسب و ضخیم برای تیتر. فونتی که فقط یک یا دو وزن داره، دستت رو می‌بنده."],
                ["عدد و قیمت رو جدی بگیر", "در محصول فارسی عدد همه‌جاست: قیمت، تاریخ، شماره موبایل. ارقام فارسی، جداکنندهٔ هزارگان (٬) و علامت درصد رو در پیش‌نمایش «عدد و قیمت» بالا چک کن."],
                ["متن ترکیبی رو ببین", "اسم محصول، برند و اصطلاح‌های فنی معمولاً انگلیسی‌ان. فونتی که بخش لاتینش با فارسی هم‌وزن و هم‌ارتفاعه، متن ترکیبی رو یکدست نگه می‌داره."],
                ["مجوز و میزبانی", "فونت‌های این صفحه همه OFL هستن و رایگان. اگه فونت روی گوگل فونت هست راحت‌تر به پروژه اضافه می‌شه؛ بقیه رو باید از گیت‌هاب بگیری و روی سایت خودت میزبانی کنی."],
                ["حجم فایل", "فونت متغیر (Variable) همهٔ وزن‌ها رو در یک فایل داره و وقتی سه وزن یا بیشتر لازم داری، معمولاً سبک‌تر از چند فایل جداست."],
              ].map(([title, body], i) => (
                <li key={title} className="flex gap-4">
                  <span className="font-display font-bold text-[#7c5cfc] text-sm mt-1.5 w-6 shrink-0">{toFa(i + 1)}</span>
                  <div>
                    <h3 className="font-bold text-lg mb-1.5">{title}</h3>
                    <p className="text-[#4a4540] leading-loose">{body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="font-black text-2xl mb-3">فونت فارسی رایگان بر اساس کاربرد</h2>
            <p className="text-[#4a4540] leading-loose mb-6">
              روی هر فونت بزن تا نقاط قوت و ضعفش، وزن‌هایی که داره و لینک دانلود رسمی‌اش رو ببینی.
            </p>
            <div className="space-y-6 mb-14">
              {(["ui", "text", "display"] as const).map((cat) => (
                <div key={cat}>
                  <h3 className="font-bold text-lg mb-2">{CATEGORY_LABEL[cat]}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {PERSIAN_FONTS.filter((f) => f.category === cat).map((f) => (
                      <li key={f.slug}>
                        <Link
                          href={`${URL}/${f.slug}`}
                          className="inline-flex items-center min-h-11 rounded-full border border-[#e8e2d9] px-3.5 py-1.5 text-sm hover:border-[#1a1714] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
                        >
                          فونت {f.nameFa}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h2 className="font-black text-2xl mb-4">ترکیب فونت فارسی و انگلیسی</h2>
            <p className="text-[#4a4540] leading-loose mb-4">
              بیشتر فونت‌های فارسی حروف لاتین هم دارن، ولی همیشه خوش‌ساخت نیستن. اگر متن انگلیسی زیادی داری (اسم برند، کد، اصطلاح فنی)،
              یک فونت لاتین جدا انتخاب کن که ارتفاع حروف کوچکش (x-height) و ضخامتش با فونت فارسی جور باشه؛ مثلاً وزیرمتن با Inter یا
              استعداد با Manrope. پیشنهادهای ترکیب رو در{" "}
              <Link href="/tools/english-fonts" className="text-[#5b3fd6] underline underline-offset-4">
                تست فونت انگلیسی
              </Link>{" "}
              ببین.
            </p>
            <p className="text-[#4a4540] leading-loose mb-14">
              بعد از انتخاب فونت، اندازهٔ تیترها و متن رو با{" "}
              <Link href="/tools/type-scale" className="text-[#5b3fd6] underline underline-offset-4">
                مقیاس تایپوگرافی
              </Link>{" "}
              بچین، برای پر کردن طرح از{" "}
              <Link href="/tools/persian-lorem" className="text-[#5b3fd6] underline underline-offset-4">
                لورم ایپسوم فارسی
              </Link>{" "}
              استفاده کن و متن نهایی رو با{" "}
              <Link href="/tools/persian-text" className="text-[#5b3fd6] underline underline-offset-4">
                ویراستار متن فارسی
              </Link>{" "}
              از نظر نیم‌فاصله و ی و ک عربی تمیز کن.
            </p>

            <h2 className="font-black text-2xl mb-4">اضافه کردن فونت فارسی به سایت</h2>
            <p className="text-[#4a4540] leading-loose mb-4">
              فونت متغیر (Variable) همهٔ وزن‌ها رو در یک فایل داره. فایل WOFF2 رو در پوشهٔ fonts سایت بذار و این‌طوری معرفی‌اش کن:
            </p>
            <div className="rounded-2xl bg-[#1a1714] p-5 mb-14">
              <pre className="font-mono text-[13px] leading-relaxed text-white/90 overflow-x-auto mb-4" dir="ltr">
                {FONT_FACE}
              </pre>
              <CopyButton text={FONT_FACE} label="کپی کد" tone="dark" />
            </div>

            <h2 className="font-black text-2xl mb-6">سؤال‌های رایج</h2>
            <div className="divide-y divide-[#e8e2d9] border-y border-[#e8e2d9] mb-14">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="cursor-pointer list-none font-bold text-lg flex justify-between gap-4">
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
              <p className="font-bold text-xl mb-2">تایپوگرافی فقط انتخاب فونت نیست</p>
              <p className="text-white/60 leading-loose mb-5">
                اندازه‌بندی، فاصلهٔ خطوط و سلسله‌مراتب متن در رابط کاربری، فصل جداگانه‌ای از دورهٔ طراحی رابط کاربریه، با
                پروژهٔ واقعی و منتورینگ.
              </p>
              <Link
                href={mainCourse("ui").href}
                className="inline-flex rounded-xl bg-white text-[#1a1714] font-bold px-5 py-3 hover:bg-[#f0ebe3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48cff]"
              >
                دورهٔ طراحی رابط کاربری
              </Link>
              <Link
                href="/learn/ui/persian-typography"
                className="inline-flex ms-2 mt-2 rounded-xl border border-white/25 text-white font-bold px-5 py-3 hover:border-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a48cff]"
              >
                درس رایگان تایپوگرافی فارسی
              </Link>
            </div>
          </div>
        </section>

        <RelatedTools href={URL} />
      </main>
      <Footer />
    </>
  );
}
