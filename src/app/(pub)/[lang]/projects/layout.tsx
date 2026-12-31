import type { Metadata } from "next";
import { langAlternates, langOf, type LangParams } from "@/lib/i18n";
import { PAGES } from "@/lib/i18n/dict/pages";

/** صفحهٔ نمونه‌کارها کلاینتیه و خودش متادیتا نمی‌تونه بده؛ از اینجا میاد */
export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  const lang = await langOf(params);
  const t = PAGES[lang].projects;
  return { title: t.metaTitle, description: t.metaDescription, alternates: langAlternates("/projects", lang) };
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
