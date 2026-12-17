import type { Metadata } from "next";
import HeroQuiz from "@/components/quiz/HeroQuiz";
import { HERO_ORDER, HEROES, QUIZ_QUESTIONS } from "@/lib/quiz/heroes";
import { JsonLd, absoluteUrl } from "@/lib/seo";

const toFa = (n: number) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);
const PATH = "/quiz";
const TITLE = "تست شخصیت طراح: شخصیت طراحیت به کدوم کاراکتر مارول می‌خوره؟";
const OG = "/images/quiz/og-heroes.jpg";

export const metadata: Metadata = {
  title: `${TITLE} | مدرسه دیزاین ملینا`,
  description: `تست شخصیت طراح‌ها با حال‌وهوای Avengers: Doomsday. به ${toFa(QUIZ_QUESTIONS.length)} سؤال جواب بده و ببین توی طراحی شبیه ${HERO_ORDER.slice(0, 4)
    .map((id) => HEROES[id].name)
    .join("، ")} هستی یا یکی دیگه از ${toFa(HERO_ORDER.length)} کاراکتر مارول. نتیجه‌ت رو استوری کن.`,
  alternates: { canonical: PATH },
  keywords: [
    "تست شخصیت مارول",
    "تست شخصیت طراح",
    "کدوم کاراکتر مارول هستی",
    "تست شخصیت گرافیست",
    "تست Doomsday",
    "تست بامزه طراحی",
  ],
  openGraph: {
    title: "شخصیت طراحیت به کدوم کاراکتر مارول می‌خوره؟",
    description: "به چند سؤال جواب بده، قهرمان طراحیت رو پیدا کن و استوریش کن.",
    type: "website",
    locale: "fa_IR",
    images: [{ url: OG, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", images: [OG] },
};

/**
 * صفحهٔ تست تمام‌صفحه‌ست: منو و فوتر سایت نداره و فقط پایینش به سایت
 * اشاره می‌شه. زمینهٔ body هم تیره می‌شه تا اسکرول کشسان موبایل کرم نشه.
 */
export default function QuizPage() {
  return (
    <>
      <style>{"html,body{background:#0b0910}"}</style>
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
                { "@type": "ListItem", position: 2, name: "تست شخصیت طراح" },
              ],
            },
          ],
        }}
      />
      <HeroQuiz />
    </>
  );
}
