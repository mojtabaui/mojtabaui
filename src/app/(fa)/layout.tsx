import type { Metadata } from "next";
import { Space_Grotesk, Michroma } from "next/font/google";
import localFont from "next/font/local";
import "../globals.css";
import Providers from "@/components/Providers";
import { getCurrentCampaign } from "@/lib/campaign.server";
import { JsonLd, SITE_URL, organizationLd, personLd, websiteLd } from "@/lib/seo";

/**
 * لِی‌اوت ریشهٔ بخش‌های فقط‌فارسی (مقاله‌ها، ابزارها، منابع، کامپوننت‌ها،
 * آموزش متنی، هوش مصنوعی، تست).
 *
 * لِی‌اوت (main) زبان رو از هدرِ پروکسی می‌خونه و همین هر صفحه‌ای زیرش رو
 * داینامیک می‌کنه: هر بازدید روی سرور ساخته می‌شه و کش CDN نمی‌شه. این
 * بخش‌ها نسخهٔ انگلیسی ندارن، پس زبان این‌جا ثابت فارسیه و هیچ هدر یا
 * کوکی‌ای خونده نمی‌شه؛ صفحه‌ها ایستا ساخته می‌شن و از CDN سرو می‌شن.
 *
 * هزینه‌اش: رفتن از این بخش به بخش (main) یک بارگذاری کامل صفحه‌ست، نه
 * جابه‌جایی سمت کلاینت (دو لِی‌اوت ریشه).
 */

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const michroma = Michroma({
  variable: "--font-wordmark",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const meem = localFont({
  src: [
    { path: "../../../public/fonts/Meem-Light.ttf", weight: "300", style: "normal" },
    { path: "../../../public/fonts/Meem-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-meem",
  display: "swap",
});

export const metadata: Metadata = {
  title: "مدرسه دیزاین ملینا | آموزش UI/UX و دیزاین با هوش مصنوعی",
  description:
    "مدرسه دیزاین ملینا — دوره‌های حرفه‌ای طراحی رابط کاربری و تجربه کاربری، از مبتدی تا حرفه‌ای. با مجتبا یزدان‌پناه.",
  metadataBase: new URL(SITE_URL),
  // تأیید مالکیت در Google Search Console؛ برداشته بشه، مالکیت از دست می‌ره
  verification: { google: "h0aAndZfSmqiHD9-Dy2noHapBgFNc8oltiPCifjzSDw" },
  // آدرس به‌شکل URL یعنی «مسیرِ همین صفحه روی این دامنه»؛ نکست مسیر رو خودش
  // می‌ذاره، بدون خوندن هدر. صفحه‌ای که canonical خودش رو داره این رو جایگزین می‌کنه.
  alternates: { canonical: new URL(SITE_URL) },
  openGraph: {
    title: "مدرسه دیزاین ملینا",
    description: "دوره‌های آموزشی UI/UX Design و دیزاین با هوش مصنوعی",
    locale: "fa_IR",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "مدرسه دیزاین ملینا" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "مدرسه دیزاین ملینا",
    description: "دوره‌های آموزشی UI/UX Design و دیزاین با هوش مصنوعی",
    images: ["/og.jpg"],
  },
};

export default async function FaRootLayout({ children }: { children: React.ReactNode }) {
  // کش‌شده (هر ۵ دقیقه)؛ صفحه‌های این بخش هم با همین فاصله تازه می‌شن
  const { campaign, now } = await getCurrentCampaign();

  return (
    <html lang="fa" dir="rtl" data-lang="fa" className={`${spaceGrotesk.variable} ${meem.variable} ${michroma.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <Providers lang="fa" campaign={{ campaign, serverNow: now }}>
          <JsonLd data={{ "@graph": [organizationLd, personLd, websiteLd] }} />
          {children}
        </Providers>
      </body>
    </html>
  );
}
