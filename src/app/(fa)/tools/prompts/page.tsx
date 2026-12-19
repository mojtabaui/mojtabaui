import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToolHero from "@/components/tools/ToolHero";
import PromptLibrary from "@/components/tools/PromptLibrary";
import { DESIGN_PROMPTS, PROMPT_CATEGORIES, PROMPT_MODELS } from "@/lib/tools/prompts";
import { JsonLd, ORG_ID, PERSON_ID, absoluteUrl } from "@/lib/seo";
import RelatedTools from "@/components/tools/RelatedTools";

const URL = "/tools/prompts";
const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export const metadata: Metadata = {
  title: "پرامپت برای طراح‌ها | پرامپت آمادهٔ ChatGPT، Claude، Midjourney و v0 برای UI/UX | مدرسه دیزاین ملینا",
  description: `${toFa(DESIGN_PROMPTS.length)} پرامپت آماده و قابل کپی برای طراح محصول: تحقیق کاربر، پرسونا و فلو، متن رابط، نقد طرح، دسترس‌پذیری، ساختن رابط با v0 و Lovable، ماکاپ و تصویر با Midjourney و Nano Banana، برند، دیزاین سیستم و کیس‌استادی.`,
  keywords: ["پرامپت برای طراح", "پرامپت UI UX", "پرامپت ChatGPT برای طراحی", "پرامپت نویسی برای طراح", "Claude Code برای طراح", "پرامپت میدجرنی", "پرامپت ساخت تصویر", "پرامپت پرسونا", "پرامپت UX writing"],
  openGraph: {
    title: "پرامپت‌های آماده برای طراح‌ها",
    description: "از تحقیق کاربر تا ماکاپ و کیس‌استادی؛ جاهای خالی رو همون‌جا پر کن و کپی کن.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "پرامپت برای طراح‌ها" }],
  },
};

export default function PromptsPage() {
  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "CollectionPage",
              name: "پرامپت‌های آماده برای طراح‌ها",
              url: absoluteUrl(URL),
              inLanguage: "fa",
              publisher: { "@id": ORG_ID },
              author: { "@id": PERSON_ID },
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: DESIGN_PROMPTS.length,
                itemListElement: DESIGN_PROMPTS.map((p, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: p.title,
                  url: absoluteUrl(`${URL}#${p.id}`),
                })),
              },
            },
          ],
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <ToolHero
          path="/tools/prompts"
          eyebrow="TOOLS · PROMPTS FOR DESIGNERS"
          title="پرامپت‌های آماده برای طراح‌ها"
          body={`${toFa(DESIGN_PROMPTS.length)} پرامپت در ${toFa(PROMPT_CATEGORIES.length)} دسته برای کار روزمرهٔ طراح محصول؛ از مصاحبهٔ کاربر و پرسونا تا ماکاپ، دیزاین سیستم و کیس‌استادی. جاهای رنگی رو همون‌جا پر کن، نسخهٔ پرشده رو کپی کن و در ابزار پیشنهادی استفاده کن.`}
          back={{ href: "/tools", label: "ابزارها" }}
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
          <PromptLibrary prompts={DESIGN_PROMPTS} categories={PROMPT_CATEGORIES} models={PROMPT_MODELS} />
        </section>

        <section className="bg-white border-t border-[#e8e2d9]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 font-body text-[#1a1714]">
            <h2 className="font-black text-2xl md:text-3xl mb-6 leading-snug">چطور از این پرامپت‌ها بهترین جواب رو بگیریم؟</h2>
            <p className="text-lg leading-loose text-[#4a4540] mb-8">
              پرامپت خوب از جزئیات واقعی میاد. هر چقدر بستر بیشتری بدی (محصول، مخاطب، محدودیت‌ها و نمونه)، جواب کمتر کلی
              می‌شه. این پرامپت‌ها اسکلت‌ان؛ قدرتشون از چیزیه که تو جای خالی‌ها می‌نویسی.
            </p>
            <ul className="space-y-5 mb-14">
              {[
                ["همهٔ جاهای خالی رو پر کن", "قسمت‌های رنگی [کروشه‌دار] جای اطلاعات خودته؛ زیر هر پرامپت می‌تونی همون‌جا پرشون کنی و نسخهٔ پرشده رو کپی کنی. خالی گذاشتنشون یعنی مدل حدس می‌زنه، و حدسش کلی‌ترین جواب ممکنه."],
                ["تصویر بفرست", "برای نقد طرح، مقایسه با پیاده‌سازی و بررسی دسترس‌پذیری، اسکرین‌شات خیلی دقیق‌تر از توصیفه. ChatGPT و Claude هر دو تصویر می‌خونن."],
                ["جواب اول، پیش‌نویسه", "بعد از جواب اول بگو چی خوب بود و چی نه. دو سه دور گفت‌وگو تقریباً همیشه از یک پرامپت طولانی‌تر بهتر جواب می‌ده."],
                ["نقش، بستر، کار، قالب خروجی", "پرامپت‌های این صفحه همین چهار تکه رو دارن: مدل کیه، دربارهٔ چه محصول و مخاطبی حرف می‌زنیم، دقیقاً چی می‌خوایم، و جواب به چه شکلی باشه (جدول، CSV، Mermaid). هر کدوم رو حذف کنی، جواب کلی‌تر می‌شه."],
                ["به مدل اجازهٔ «نمی‌دونم» بده", "خیلی از پرامپت‌ها جمله‌ای مثل «اگه داده نداری، عدد نساز» یا «اول سؤال بپرس» دارن. مدل‌ها برای پر کردن جای خالی حدس می‌زنن؛ این جمله‌ها جلوی جواب‌های ساختگی رو می‌گیرن."],
                ["پرامپت تصویر: توصیف کن، تعریف نکن", "به‌جای «زیبا و حرفه‌ای» بگو سوژه چیه، کجاست، نور از کدوم طرفه، کادر چطوره و چی نباید باشه. متن فارسی رو از مدل تصویر نخواه؛ بعداً در فیگما روی تصویر بذار."],
                ["ابزارهای ساخت رابط: کوچیک و قدم‌به‌قدم", "در v0، Lovable و Figma Make هر پرامپت یک هدف داشته باشه: یک صفحه یا یک بخش. بعد از هر قدم نتیجه رو ببین و بگو چی بمونه و چی عوض بشه."],
                ["اطلاعات حساس نفرست", "اسم، شماره و اطلاعات شخصی کاربرها رو از یادداشت مصاحبه‌ها حذف کن. اطلاعات محرمانهٔ شرکت هم همین‌طور."],
              ].map(([t, b]) => (
                <li key={t}>
                  <h3 className="font-bold text-lg mb-1">{t}</h3>
                  <p className="text-[#4a4540] leading-loose">{b}</p>
                </li>
              ))}
            </ul>

            <div className="rounded-3xl bg-[#1a1714] text-white p-8">
              <p className="font-bold text-xl mb-2">از پرامپت تا محصول واقعی</p>
              <p className="text-white/60 leading-loose mb-5">
                در دورهٔ ROBOTYPE همین ابزارها رو کنار هم می‌ذاریم: از اولین پرامپت تا طراحی در فیگما و ساختن محصولی که
                با Claude Code منتشر می‌شه، بدون اینکه برنامه‌نویس باشی.
              </p>
              <Link
                href="/robotype"
                className="inline-flex rounded-xl bg-white text-[#1a1714] font-bold px-5 py-3 hover:bg-[#f0ebe3] transition-colors"
              >
                آشنایی با ROBOTYPE
              </Link>
            </div>
          </div>
        </section>
        <RelatedTools href="/tools/prompts" />
      </main>
      <Footer />
    </>
  );
}
