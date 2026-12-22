import type { Metadata } from "next";
import Ai7Minimal from "@/components/ai7/Ai7Minimal";
import { langAlternates, resolveLang } from "@/lib/i18n";
import { wordmarkVars } from "@/app/fonts-wordmark";
import { getRobotypeOffer } from "@/lib/campaign.server";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveLang((await params).lang);
  const en = lang === "en";

  return {
    title: en
      ? "ROBOTYPE — AI Native Product Design | Melina Design School"
      : "دوره روبوتایپ (ROBOTYPE) | طراحی محصول با هوش مصنوعی",
    description: en
      ? "Seven chapters, from your first prompt to a product you can send a link to."
      : "دوره‌ی ویدیویی طراحی محصول با هوش مصنوعی برای طراح‌ها: هفت فصل، از اولین پرامپت تا محصولی که خودت می‌سازی و منتشر می‌کنی. با ChatGPT، Claude، Codex و Figma AI.",
    alternates: langAlternates("/robotype", lang),
  };
}

/**
 * آدرسِ اصلیِ دوره.
 *
 * `/ai7/v2` و `/ai7/v3` تا امروز آدرس‌های کاریِ همین صفحه بودند و
 * نامشان از دورهٔ قبل مانده بود. حالا که نامِ دوره ROBOTYPE است،
 * آدرس هم همان است — و برخلافِ آن دوتا، این یکی ایندکس می‌شود.
 */
export default async function RobotypePage({ params }: Props) {
  // زبان از مسیر میاد نه از هدر، تا صفحه ایستا ساخته بشه
  const lang = resolveLang((await params).lang);
  const offer = await getRobotypeOffer(lang);
  return (
    // فونتِ نشان‌واژه فقط روی همین صفحه‌ها بارگذاری می‌شه؛ قابِ بی‌اثر فقط متغیرش رو تعریف می‌کنه
    <div className={wordmarkVars} style={{ display: "contents" }}>
      <Ai7Minimal lang={lang} bot="decode" offer={offer} />
    </div>
  );
}
