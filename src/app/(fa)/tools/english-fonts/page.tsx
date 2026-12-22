import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { mainCourse } from "@/lib/main-course";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import FontTester, { type TesterFont } from "@/components/tools/FontTester";
import FontLangSwitch from "@/components/tools/FontLangSwitch";
import { ENGLISH_FONTS, EN_CATEGORY_LABEL } from "@/lib/tools/english-fonts";
import { fontBySlug } from "@/lib/tools/fonts";
import { EN_FONT_FAMILY } from "@/lib/tools/english-font-loaders";
import { JsonLd, ORG_ID, absoluteUrl } from "@/lib/seo";
import RelatedTools from "@/components/tools/RelatedTools";

const URL = "/tools/english-fonts";
const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export const metadata: Metadata = {
  title: "تست فونت انگلیسی برای UI | فونت انگلیسی رایگان و ترکیب با فونت فارسی | مدرسه دیزاین ملینا",
  description: `متن انگلیسی خودت رو با ${toFa(ENGLISH_FONTS.length)} فونت رایگان انگلیسی ببین: Inter، Geist، Manrope، DM Sans، Playfair Display و بقیه. پیش‌نمایش در رابط کاربری و تیتر، با پیشنهاد ترکیب هر فونت با فونت فارسی.`,
  keywords: [
    "فونت انگلیسی رایگان",
    "بهترین فونت انگلیسی برای UI",
    "ترکیب فونت فارسی و انگلیسی",
    "فونت انگلیسی برای سایت",
    "تست فونت انگلیسی",
    "فونت Inter",
  ],
  openGraph: {
    title: "تست فونت انگلیسی برای UI",
    description: "متن انگلیسی‌ات رو با فونت‌های رایگان مقایسه کن و برای هر فونت یک جفت فارسی پیدا کن.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "تست فونت انگلیسی" }],
  },
};

const SAMPLES = [
  { label: "جمله", text: "Good interfaces explain themselves before anyone opens the help page." },
  { label: "حروف", text: "ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz" },
  { label: "عدد و قیمت", text: "$1,290.00 · 48% · 12:45 PM · Dec 14, 2026 · 0O 1lI" },
  { label: "پانگرام", text: "Sphinx of black quartz, judge my vow." },
];

const FILTERS = [
  { id: "all", label: "همه" },
  { id: "ui", label: "رابط کاربری" },
  { id: "text", label: "سریف متن" },
  { id: "display", label: "تیتر و نمایشی" },
  { id: "mono", label: "کد" },
];

const FAQ = [
  {
    q: "بهترین فونت انگلیسی رایگان برای رابط کاربری کدومه؟",
    a: "اگه یک انتخاب امن می‌خوای، Inter: نُه وزن داره، متغیره، در اندازه‌های کوچک خیلی خوب خونده می‌شه و ارقام هم‌عرض داره. اگه حس فنی‌تر می‌خوای Geist، اگه دوستانه‌تر DM Sans یا Figtree، و برای محصولات سازمانی IBM Plex Sans رو تست کن.",
  },
  {
    q: "استفادهٔ تجاری از این فونت‌ها رایگانه؟",
    a: "بله. همهٔ فونت‌های این صفحه از Google Fonts‌ان و مجوز SIL Open Font License دارن: می‌تونی رایگان در سایت، اپ، لوگو و محصول تجاری استفاده‌شون کنی. فقط نمی‌تونی خودِ فایل فونت رو جدا بفروشی.",
  },
  {
    q: "فونت فارسی و انگلیسی رو چطور با هم ترکیب کنم؟",
    a: "در CSS اول فونت انگلیسی و بعد فونت فارسی رو بنویس، مثلاً font-family: \"Inter\", \"Vazirmatn\", sans-serif. فونت‌های انگلیسی حروف فارسی ندارن، پس مرورگر حروف لاتین رو از Inter و حروف فارسی رو از وزیرمتن می‌گیره. بعد متن ترکیبی رو ببین: اگه یکی درشت‌تر یا ضخیم‌تر دیده می‌شه، وزن یا اندازه رو جدا تنظیم کن.",
  },
  {
    q: "SF Pro و Helvetica رایگانن؟",
    a: "نه برای سایت و محصول خودت. SF Pro فقط برای طراحی رابط محصولات اپل مجازه و Helvetica فونت تجاریه و مجوز می‌خواد. Inter و Geist جایگزین‌های رایگان با حال‌وهوای نزدیک‌ان.",
  },
  {
    q: "فونت گوگل رو از سرور گوگل بارگذاری کنم یا روی سایت خودم؟",
    a: "برای سایت‌هایی که مخاطب ایرانی دارن، بهتره فایل فونت روی سرور خودت باشه تا به سرور گوگل وابسته نباشی. فایل‌ها رو از Google Fonts دانلود کن و با @font-face تعریف کن؛ اگه با Next.js کار می‌کنی، next/font این کار رو خودکار انجام می‌ده. همین صفحه هم فونت‌ها رو از سرور خودش می‌فرسته.",
  },
];

export default function EnglishFontsPage() {
  const fonts: TesterFont[] = ENGLISH_FONTS.map((f) => ({
    slug: f.slug,
    nameFa: f.family,
    family: f.family,
    category: f.category,
    weights: f.weights,
    summary: f.summary,
    ff: EN_FONT_FAMILY[f.slug],
  }));

  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "WebApplication",
              name: "تست فونت انگلیسی",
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
              name: "فونت‌های رایگان انگلیسی",
              itemListElement: ENGLISH_FONTS.map((f, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: f.family,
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
          path="/tools/english-fonts"
          eyebrow="TOOLS · ENGLISH FONTS"
          title="تست فونت انگلیسی برای رابط کاربری"
          body={`متن انگلیسی‌ات رو بنویس و با ${toFa(ENGLISH_FONTS.length)} فونت رایگان ببین؛ در متن، تیتر و یک تکه رابط کاربری. برای هر فونت یک جفت فارسی هم پیشنهاد دادیم تا محصول دوزبانه‌ات یکدست بمونه.`}
          back={{ href: "/tools", label: "ابزارها" }}
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
          <FontLangSwitch active="en" />
          <FontTester
            fonts={fonts}
            lang="en"
            samples={SAMPLES}
            filters={FILTERS}
            detailBase={URL}
            placeholder="Type your own text…"
          />
        </section>

        {/* ── راهنما ── */}
        <section className="bg-white border-t border-[#e8e2d9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 font-body text-[#1a1714]">
            <h2 className="font-black text-2xl md:text-3xl mb-6 leading-snug">چطور فونت انگلیسی مناسب رابط کاربری انتخاب کنیم؟</h2>
            <p className="text-lg leading-loose text-[#4a4540] mb-8">
              کوتاهش: برای متن رابط کاربری یک بی‌سریف خوانا با حداقل سه وزن بردار، برای تیتر اگه شخصیت می‌خوای یک فونت
              نمایشی کنارش بذار، و همیشه ببین کنار فونت فارسی‌ات چطور دیده می‌شه.
            </p>

            <ol className="space-y-6 mb-14">
              {[
                ["از کاربرد شروع کن، نه از سلیقه", "داشبورد و فرم یک بی‌سریفِ آرام می‌خوان (Inter، Geist، IBM Plex Sans). لندینگ و برند جای فونت پرشخصیت‌ترن (Bricolage Grotesque، Instrument Serif). برای بلاگ و مقاله یک سریف متن مثل Source Serif 4 راحت‌تر خونده می‌شه."],
                ["در اندازهٔ کوچک تست کن", "برچسب‌ها و متن جدول معمولاً ۱۲ تا ۱۴ پیکسل‌ان. فونتی که حروف کوچکش بلندتره (x-height بیشتر) در این اندازه‌ها خواناتره."],
                ["عدد رو جدی بگیر", "قیمت، تاریخ و درصد رو در پیش‌نمایش «عدد و قیمت» ببین. اگه ستون عدد داری، فونتی بردار که ارقام هم‌عرض (tabular-nums) داشته باشه، مثل Inter."],
                ["حروف شبیه به هم", "در متن «عدد و قیمت» به 0O و 1lI نگاه کن. برای کد، رمز و کد تخفیف، فونتی لازمه که این‌ها رو از هم جدا نشون بده."],
                ["با فونت فارسی‌ات بسنج", "در محصول فارسی، فونت انگلیسی تقریباً همیشه کنار فونت فارسی می‌شینه. وزن و ارتفاع ظاهری‌شون باید به هم بخوره؛ برای همین هر فونت این صفحه یک جفت فارسی پیشنهادی داره."],
                ["فونت متغیر و حجم", "فونت متغیر همهٔ وزن‌ها رو در یک فایل داره. اگه فقط یکی دو وزن لازم داری، فایل‌های ثابت سبک‌ترن."],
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

            <h2 className="font-black text-2xl mb-3">ترکیب فونت فارسی و انگلیسی</h2>
            <p className="text-[#4a4540] leading-loose mb-6">
              پیشنهاد ما برای هر فونت انگلیسی. روی هر اسم بزنی، صفحهٔ همون فونت با نمونهٔ متن ترکیبی باز می‌شه.
            </p>
            <ul className="divide-y divide-[#efe9e0] border-y border-[#efe9e0] mb-14">
              {ENGLISH_FONTS.map((f) => {
                const fa = fontBySlug(f.pairsWith[0]);
                return (
                  <li key={f.slug} className="flex items-center justify-between gap-4 py-3">
                    <Link href={`${URL}/${f.slug}`} className="font-display text-sm hover:text-[#7c5cfc] transition-colors" dir="ltr">
                      {f.family}
                    </Link>
                    <span className="flex items-center gap-2 text-sm text-[#6b6560]">
                      <span className="text-xs text-[#a09990]">{EN_CATEGORY_LABEL[f.category]}</span>
                      <span aria-hidden>·</span>
                      {fa && (
                        <Link href={`/tools/persian-fonts/${fa.slug}`} className="text-[#1a1714] hover:text-[#7c5cfc] transition-colors">
                          {fa.nameFa}
                        </Link>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>

            <h2 className="font-black text-2xl mb-6">فونت‌ها بر اساس کاربرد</h2>
            <div className="space-y-6 mb-14">
              {(["ui", "text", "display", "mono"] as const).map((cat) => (
                <div key={cat}>
                  <h3 className="font-bold text-lg mb-2">{EN_CATEGORY_LABEL[cat]}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {ENGLISH_FONTS.filter((f) => f.category === cat).map((f) => (
                      <li key={f.slug}>
                        <Link
                          href={`${URL}/${f.slug}`}
                          className="inline-block rounded-full border border-[#e8e2d9] px-3.5 py-1.5 text-sm hover:border-[#1a1714] transition-colors"
                        >
                          فونت {f.family}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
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
                ترکیب دو خط، اندازه‌بندی و سلسله‌مراتب متن در رابط کاربری، بخشی از دورهٔ طراحی رابط کاربریه، با پروژهٔ
                واقعی و منتورینگ.
              </p>
              <Link
                href={mainCourse("ui").href}
                className="inline-flex rounded-xl bg-white text-[#1a1714] font-bold px-5 py-3 hover:bg-[#f0ebe3] transition-colors"
              >
                دورهٔ طراحی رابط کاربری
              </Link>
            </div>
          </div>
        </section>
        <RelatedTools href="/tools/english-fonts" />
      </main>
      <Footer />
    </>
  );
}
