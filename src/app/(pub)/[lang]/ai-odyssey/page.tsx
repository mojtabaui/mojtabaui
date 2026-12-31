import type { Metadata } from "next";
import OdysseyLanding from "@/components/odyssey/OdysseyLanding";
import { langOf, type LangParams } from "@/lib/i18n";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await langOf(params);
  const en = lang === "en";

  return {
    title: en ? "AI Odyssey | Melina Design School" : "AI Odyssey | مدرسه دیزاین ملینا",
    description: en
      ? "An eight-stage journey from your first prompt to a shipped product. Eight planets, eight missions, eight chapters."
      : "سفری هشت‌مرحله‌ای از اولین پرامپت تا محصولی که منتشر می‌شود. هشت سیاره، هشت مأموریت، هشت فصل.",
    // صفحه هنوز منتشر نشده و فقط داخلی دیده می‌شه
    robots: { index: false, follow: false },
  };
}

export default async function AiOdysseyPage({ params }: LangParams) {
  const lang = await langOf(params);
  return <OdysseyLanding lang={lang} />;
}
