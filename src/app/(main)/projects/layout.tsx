import type { Metadata } from "next";
import { getLang } from "@/lib/i18n/server";
import { PAGES } from "@/lib/i18n/dict/pages";

/** صفحهٔ نمونه‌کارها کلاینتیه و خودش متادیتا نمی‌تونه بده؛ از اینجا میاد */
export async function generateMetadata(): Promise<Metadata> {
  const t = PAGES[await getLang()].projects;
  return { title: t.metaTitle, description: t.metaDescription };
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
