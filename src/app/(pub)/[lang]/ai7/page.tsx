import type { Metadata } from "next";
import Ai7Landing from "@/components/ai7/Ai7Landing";
import { langOf, type LangParams } from "@/lib/i18n";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await langOf(params);
  const en = lang === "en";

  return {
    title: en ? "AI7 | Melina Design School" : "AI7 | مدرسه دیزاین ملینا",
    description: en
      ? "Eight chapters, from your first prompt to a shipped product."
      : "هشت فصل، از اولین پرامپت تا محصولی که منتشر می‌شود.",
    // هنوز منتشر نشده و فقط داخلی دیده می‌شود
    robots: { index: false, follow: false },
  };
}

export default async function Ai7Page({ params }: LangParams) {
  const lang = await langOf(params);
  return <Ai7Landing lang={lang} />;
}
