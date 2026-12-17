import type { Metadata } from "next";
import { Space_Grotesk, Michroma } from "next/font/google";
import localFont from "next/font/local";
import "../globals.css";
import { DIR } from "@/lib/i18n";
import { getLang, getPath } from "@/lib/i18n/server";
import { JsonLd, SITE_URL, organizationLd, personLd, websiteLd } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/**
 * فونتِ نشانِ واژه‌ایِ هیروِ دوره — فقط برای همان یک کلمه.
 *
 * تک‌وزنه و عریض و تکنو، با انتهای صافِ حروف و «O»ی تقریباً مربع:
 * نزدیک‌ترین چیزی که به فونتِ مرجع می‌رسد و در دسترس هم هست. هیچ
 * جای دیگرِ سایت از آن استفاده نمی‌کند، پس هزینه‌اش فقط روی همان
 * صفحه است.
 */
const michroma = Michroma({
  variable: "--font-wordmark",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const meem = localFont({
  src: [
    { path: "../../../public/fonts/Meem-Light.ttf", weight: "300", style: "normal" },
    { path: "../../../public/fonts/Meem-Bold.ttf",  weight: "700", style: "normal" },
  ],
  variable: "--font-meem",
  display: "swap",
});

const META = {
  fa: {
    title: "مدرسه دیزاین ملینا | آموزش UI/UX و دیزاین با هوش مصنوعی",
    description:
      "مدرسه دیزاین ملینا — دوره‌های حرفه‌ای طراحی رابط کاربری و تجربه کاربری، از مبتدی تا حرفه‌ای. با مجتبا یزدان‌پناه.",
    ogTitle: "مدرسه دیزاین ملینا",
    ogDescription: "دوره‌های آموزشی UI/UX Design و دیزاین با هوش مصنوعی",
    locale: "fa_IR",
  },
  en: {
    title: "Melina Design School | UI/UX and AI-assisted design training",
    description:
      "Melina Design School — professional UI and UX design courses, from first steps to portfolio-ready. Taught by Mojtaba Yazdanpanah.",
    ogTitle: "Melina Design School",
    ogDescription: "UI/UX design courses and AI-assisted design training",
    locale: "en_US",
  },
} as const;

/**
 * مسیرهایی که نسخهٔ انگلیسیِ واقعی ندارن (مقاله‌ها و ابزارها فقط فارسی‌ان)؛
 * برای این‌ها hreflang انگلیسی نمی‌سازیم که گوگل صفحهٔ فارسی رو به
 * کاربر انگلیسی‌زبان پیشنهاد نده.
 */
// صفحه‌هایی که فقط فارسی دارن؛ courses/robotype صفحهٔ تکیِ روبوتایپه
const FA_ONLY = /^\/(articles|tools|resources|components|learn|ai-for-designers|quiz|courses\/robotype)(\/|$)/;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const path = await getPath();
  const m = META[lang];
  const hasEnglish = !FA_ONLY.test(path);
  const enPath = `${path}?lang=en`;

  return {
    title: m.title,
    description: m.description,
    metadataBase: new URL(SITE_URL),
    // تأیید مالکیت در Google Search Console؛ برداشته بشه، مالکیت از دست می‌ره
    verification: { google: "h0aAndZfSmqiHD9-Dy2noHapBgFNc8oltiPCifjzSDw" },
    // نسخهٔ فارسی آدرسِ اصلیه و نسخهٔ انگلیسی با ?lang=en. گوگل کوکی
    // نداره، پس بدون این برچسب‌ها فقط فارسی رو می‌دید و نمی‌فهمید
    // انگلیسی هم وجود داره.
    alternates: {
      canonical: lang === "en" && hasEnglish ? enPath : path,
      ...(hasEnglish && {
        languages: { fa: path, en: enPath, "x-default": path },
      }),
    },
    openGraph: {
      title: m.ogTitle,
      description: m.ogDescription,
      locale: m.locale,
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: m.ogTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: m.ogTitle,
      description: m.ogDescription,
      images: ["/og.jpg"],
    },
  };
}

import Providers from "@/components/Providers";
import { getCurrentCampaign } from "@/lib/campaign.server";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // زبان از پروکسی میاد؛ همین‌جا روی <html> می‌شینه تا جهت، فونت و
  // معنای صفحه برای مرورگر و اسکرین‌ریدر یکی باشه
  const lang = await getLang();
  // کمپین جاری برای بنرِ نوار بالا؛ کش‌شده‌ست، هر صفحه کوئری جدا نمی‌زنه
  const { campaign, now } = await getCurrentCampaign();

  return (
    <html
      lang={lang}
      dir={DIR[lang]}
      data-lang={lang}
      className={`${spaceGrotesk.variable} ${meem.variable} ${michroma.variable}`}
    >
      <body className="antialiased min-h-screen flex flex-col">
        <Providers lang={lang} campaign={{ campaign, serverNow: now }}>
          <JsonLd data={{ "@graph": [organizationLd, personLd, websiteLd] }} />
          {children}
        </Providers>
      </body>
    </html>
  );
}
