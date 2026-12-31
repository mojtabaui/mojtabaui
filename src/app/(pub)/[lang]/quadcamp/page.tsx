import type { Metadata } from "next";
import QuadcampApply from "@/components/QuadcampApply";
import { langOf, type LangParams } from "@/lib/i18n";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await langOf(params);
  const en = lang === "en";

  return {
    title: en ? "Quad Camp application" : "ثبت‌نام کوادکمپ",
    description: en
      ? "Send your portfolio and resume to apply for Quad Camp."
      : "پرتفولیو و رزومه‌ات رو برای شرکت در کوادکمپ اینجا بفرست.",
    robots: { index: false, follow: false },
  };
}

export default async function QuadcampPage({ params }: LangParams) {
  const lang = await langOf(params);
  return <QuadcampApply lang={lang} />;
}
