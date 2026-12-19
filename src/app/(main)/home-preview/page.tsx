import type { Metadata } from "next";
import HomeView from "@/components/home/HomeView";
import { getLang } from "@/lib/i18n/server";

/**
 * پیش‌نمایشِ صفحهٔ اصلی با هیروهای آزمایشی.
 *
 * صفحهٔ اصلیِ واقعی ایستاست و نمی‌تونه ?hero رو بخونه. پروکسی درخواستِ
 * `/?hero=<کلید>` رو به این صفحه بازنویسی می‌کنه (آدرسِ مرورگر همون
 * می‌مونه)، پس لینک‌های قدیمیِ /hero-lab همچنان کار می‌کنن.
 */
export const metadata: Metadata = {
  title: "Hero preview",
  robots: { index: false, follow: false },
};

export default async function HomePreview({
  searchParams,
}: {
  searchParams: Promise<{ hero?: string }>;
}) {
  const lang = await getLang();
  const { hero } = await searchParams;
  return <HomeView lang={lang} heroKey={hero ?? "wall"} />;
}
