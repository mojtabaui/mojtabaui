import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero, { HeroArtStack } from "@/components/PageHero";
import { H2 } from "@/components/detail/Detail";
import SoftwareQuiz from "@/components/quiz/SoftwareQuiz";
import { QUIZ_QUESTIONS, SOFTWARE_ORDER, SOFTWARE_RESULTS } from "@/lib/quiz/software";
import { JsonLd, absoluteUrl } from "@/lib/seo";

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
const PATH = "/quiz";
const TITLE = "تست شخصیت: تو کدوم نرم‌افزار طراحی هستی؟";

export const metadata: Metadata = {
  title: `${TITLE} | مدرسه دیزاین ملینا`,
  description: `یه تست شخصیت بامزه برای طراح‌ها: به ${toFa(QUIZ_QUESTIONS.length)} سؤال جواب بده و ببین شبیه فیگما هستی، فتوشاپ، ایلاستریتور، افتر افکت، بلندر یا کنوا. نتیجه‌ت رو به شکل استوری اینستاگرام دانلود کن.`,
  alternates: { canonical: PATH },
  keywords: ["تست شخصیت طراح", "تست شخصیت گرافیست", "کدوم نرم افزار طراحی", "تست فیگما", "تست بامزه طراحی"],
  openGraph: {
    title: TITLE,
    description: "به چند سؤال جواب بده، نرم‌افزارت رو پیدا کن و استوریش کن.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: TITLE }],
  },
};

export default function QuizPage() {
  return (
    <>
      <Navbar />
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "WebApplication",
              "@id": `${absoluteUrl(PATH)}#app`,
              name: TITLE,
              url: absoluteUrl(PATH),
              inLanguage: "fa",
              applicationCategory: "EntertainmentApplication",
              operatingSystem: "Any",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: "0", priceCurrency: "IRR" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "خانه", item: absoluteUrl("/") },
                { "@type": "ListItem", position: 2, name: "ابزارها", item: absoluteUrl("/tools") },
                { "@type": "ListItem", position: 3, name: "تست نرم‌افزار" },
              ],
            },
          ],
        }}
      />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <PageHero
          eyebrow="PERSONALITY QUIZ"
          title={TITLE}
          body="به چند سؤال ساده جواب بده تا ببینی اگه یه نرم‌افزار طراحی بودی، کدومش بودی. آخرش نتیجه‌ت رو با اسم پیجت به شکل استوری دانلود کن."
          crumbs={[{ label: "ابزارها", href: "/tools" }, { label: "تست نرم‌افزار" }]}
          stats={[
            { num: toFa(QUIZ_QUESTIONS.length), label: "سؤال" },
            { num: toFa(SOFTWARE_ORDER.length), label: "نتیجهٔ ممکن" },
            { num: "۲", label: "دقیقه" },
          ]}
          aside={<HeroArtStack arts={["quiz", "color", "prompts"]} />}
        />

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
          <SoftwareQuiz />
        </section>

        <section className="border-t border-[#e8e2d9]">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <h2 className={`${H2} mb-6`}>همهٔ نتیجه‌ها</h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SOFTWARE_ORDER.map((id) => {
                const r = SOFTWARE_RESULTS[id];
                return (
                  <li key={id} className="flex items-start gap-3 rounded-2xl border border-[#e8e2d9] bg-white p-4">
                    <span
                      className="mt-1 h-8 w-8 shrink-0 rounded-xl"
                      style={{ background: `linear-gradient(140deg, ${r.color}, ${r.color2})` }}
                      aria-hidden
                    />
                    <span className="font-body">
                      <span className="block font-bold text-[#1a1714]">{r.name}</span>
                      <span className="block text-sm leading-6 text-[#4a4540]">{r.title}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
