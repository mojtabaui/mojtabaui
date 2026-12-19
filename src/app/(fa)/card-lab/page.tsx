import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { courses } from "@/lib/mock-data";
import { CardChrome, CardComic, CardEditorial, CardRiso } from "@/components/course-cards/CardVariants";

export const metadata: Metadata = {
  title: "آزمایشگاه کارت دوره",
  robots: { index: false, follow: false },
};

const list = courses.filter((c) => c.type !== "workshop");

const VARIANTS = [
  {
    key: "01",
    name: "کروم",
    note: "هم‌خانوادهٔ پوستر ROBOTYPE: سوژه از فلزِ سیاهِ براق جلوی حلقهٔ کسوف. بی‌نهایت طلایی، ویدیویی نقره‌ای.",
    Card: CardChrome,
    bg: "bg-[#070605]",
    dark: true,
  },
  {
    key: "02",
    name: "کمیک",
    note: "مثل جلدِ کمیک‌بوک و کارت‌های صفحهٔ تست: پرتو، هاف‌تون، خطِ مرکبی و سایهٔ تخت. کارت خودش یک صفحهٔ دوپنلیه.",
    Card: CardComic,
    bg: "bg-[#f7f4ef]",
    dark: false,
  },
  {
    key: "03",
    name: "پوستر تایپوگرافیک",
    note: "جلدِ مجلهٔ طراحی: اسمِ دوره با حروفِ غول‌آسا و فرمِ رنگیِ سوژه پشتش. بی‌نهایت تیره، ویدیویی کاغذی.",
    Card: CardEditorial,
    bg: "bg-[#efeae2]",
    dark: false,
  },
  {
    key: "04",
    name: "ریسوگراف",
    note: "چاپِ دورنگ روی کاغذ کرم با دانهٔ مرکب و کمی جابه‌جاییِ لایه‌ها. نسخهٔ ویدیوییِ هر دوره جای دو رنگ رو عوض می‌کنه.",
    Card: CardRiso,
    bg: "bg-[#f7f4ef]",
    dark: false,
  },
] as const;

export default function CardLab() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-[#f7f4ef] pt-[var(--nav-h)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="font-display text-[10px] uppercase tracking-[0.22em] text-[#a09990]">Card lab · v3</div>
          <h1 className="mt-3 font-body text-3xl font-black text-[#1a1714] md:text-4xl">چهار سبکِ تازه برای تصویرِ کارت دوره</h1>
          <p className="mt-4 max-w-2xl font-body leading-[1.9] text-[#4a4540]">
            هر دوره یک سوژهٔ ثابت داره که در هر چهار سبک تکرار می‌شه: UI قلمِ پن‌تول، UX ذره‌بینِ تحقیق، پرتفولیو قابِ اثر، پروتوتایپ نشانگرِ کلیک. همه با کد کشیده شدن،
            فایل عکس ندارن و در هیچ اندازه‌ای برش نمی‌خورن. هر کدوم رو پسندیدی بگو تا جای کارت فعلی بشینه.
          </p>
          <nav aria-label="سبک‌ها" className="mt-6 flex flex-wrap gap-2">
            {VARIANTS.map((v) => (
              <a
                key={v.key}
                href={`#style-${v.key}`}
                className="rounded-full border border-[#1a1714]/12 bg-white px-4 py-2 font-body text-[13px] font-bold text-[#1a1714] transition-colors hover:border-[#1a1714]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cfc]"
              >
                <span dir="ltr" className="me-1.5 font-display text-[11px] text-[#7c5cfc]">
                  {v.key}
                </span>
                {v.name}
              </a>
            ))}
          </nav>
        </div>

        {VARIANTS.map(({ key, name, note, Card, bg, dark }) => (
          <section key={key} id={`style-${key}`} className={`scroll-mt-[var(--nav-h)] ${bg}`}>
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
              <div className="mb-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span dir="ltr" className={`font-display text-sm font-bold ${dark ? "text-[#f1bd62]" : "text-[#7c5cfc]"}`}>
                  {key}
                </span>
                <h2 className={`font-body text-2xl font-black ${dark ? "text-white" : "text-[#1a1714]"}`}>{name}</h2>
                <p className={`font-body text-sm ${dark ? "text-white/60" : "text-[#6b6560]"}`}>{note}</p>
              </div>
              <ul className="grid gap-6 lg:grid-cols-2">
                {list.map((course) => (
                  <li key={course.slug}>
                    <Card course={course} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
