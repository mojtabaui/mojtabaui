import type { Metadata } from "next";
import Ai7Scroll from "@/components/ai7/archive/Ai7Scroll";
import { langOf, type LangParams } from "@/lib/i18n";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await langOf(params);
  const en = lang === "en";

  return {
    title: en ? "AI7 · archive | Melina Design School" : "AI7 · بایگانی | مدرسه دیزاین ملینا",
    description: en
      ? "The earlier scroll-driven hero, kept for comparison."
      : "هیروِ اسکرول‌محورِ قبلی، برای مقایسه نگه داشته شده.",
    robots: { index: false, follow: false },
  };
}

/** نسخهٔ کنارگذاشته‌شده — فقط برای مقایسه، نه برای لینک دادن */
export default async function Ai7ArchivePage({ params }: LangParams) {
  const lang = await langOf(params);
  return <Ai7Scroll lang={lang} bot="decode" />;
}
