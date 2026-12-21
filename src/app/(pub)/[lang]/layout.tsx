import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../../globals.css";
import { fontVars } from "../../fonts";
import Providers from "@/components/Providers";
import { DIR, LANGS, toLang } from "@/lib/i18n";
import { getCurrentCampaign } from "@/lib/campaign.server";
import { JsonLd, SITE_URL, organizationLd, personLd, websiteLd } from "@/lib/seo";

// قیمت‌های کمپین (مثل یلدا) توی صفحه‌های ایستا پخته می‌شن؛ با این بازهٔ ده‌دقیقه‌ای
// بعد از پایان کمپین قیمت‌ها خودشون برمی‌گردن.
export const revalidate = 600;

/**
 * لِی‌اوت ریشهٔ صفحه‌های دوزبانه‌ای که ایستا ساخته می‌شن: صفحهٔ اصلی،
 * فهرست دوره‌ها، صفحهٔ هر دوره و ROBOTYPE.
 *
 * لِی‌اوت (main) زبان رو از هدرِ پروکسی می‌خونه و همین هر صفحه‌ای زیرش رو
 * داینامیک می‌کنه: هر بازدید روی سرور ساخته می‌شد (حدود یک ثانیه انتظار).
 * این‌جا زبان بخشی از مسیره ([lang] = fa یا en)، پس هر دو نسخه از قبل
 * ساخته می‌شن و از CDN سرو می‌شن.
 *
 * آدرسِ بیرونی عوض نشده: کاربر همچنان `/` و `/courses` رو می‌بینه. پروکسی
 * (src/proxy.ts) زبان رو از ?lang یا کوکی حل می‌کنه و درخواست رو بی‌صدا به
 * `/fa/...` یا `/en/...` بازنویسی می‌کنه. بازدیدِ مستقیمِ `/fa/...` و
 * `/en/...` هم همون‌جا به آدرس اصلی ریدایرکت می‌شه تا صفحهٔ تکراری نسازیم.
 *
 * هیچ‌چیز این‌جا و توی صفحه‌های زیرش نباید headers()، cookies() یا
 * searchParams بخونه، وگرنه صفحه دوباره داینامیک می‌شه. وضعیت ورودِ کاربر
 * توی نوار بالا سمت کلاینت خونده می‌شه (SessionProvider)، پس توی HTML
 * کش‌شده نیست.
 */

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

type Props = { params: Promise<{ lang: string }> };

/** فقط همین دو مقدار ساخته می‌شن؛ هر چیز دیگه‌ای ۴۰۴ می‌گیره */
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = toLang((await params).lang);
  if (!lang) return {};
  const m = META[lang];

  return {
    title: m.title,
    description: m.description,
    metadataBase: new URL(SITE_URL),
    // تأیید مالکیت در Google Search Console؛ برداشته بشه، مالکیت از دست می‌ره
    verification: { google: "h0aAndZfSmqiHD9-Dy2noHapBgFNc8oltiPCifjzSDw" },
    // canonical و hreflang رو هر صفحه خودش با langAlternates می‌ده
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

export default async function PubRootLayout({
  children,
  params,
}: Props & { children: React.ReactNode }) {
  const lang = toLang((await params).lang);
  if (!lang) notFound();
  // کش‌شده (هر ۵ دقیقه)؛ صفحه‌های این بخش هم با همین فاصله تازه می‌شن
  const { campaign, now } = await getCurrentCampaign();

  return (
    <html lang={lang} dir={DIR[lang]} data-lang={lang} className={fontVars}>
      <body className="antialiased min-h-screen flex flex-col">
        <Providers lang={lang} campaign={{ campaign, serverNow: now }}>
          <JsonLd data={{ "@graph": [organizationLd, personLd, websiteLd] }} />
          {children}
        </Providers>
      </body>
    </html>
  );
}
