import type { Metadata } from "next";
import HomeView from "@/components/home/HomeView";
import { langAlternates, resolveLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

/** عنوان و توضیح از لِی‌اوت میاد؛ این‌جا فقط canonical و hreflang */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { alternates: langAlternates("/", resolveLang((await params).lang)) };
}

/** صفحهٔ اصلی، ایستا برای هر دو زبان. آدرس بیرونی‌اش همون `/` هست (پروکسی بازنویسی می‌کنه). */
export default async function Home({ params }: Props) {
  return <HomeView lang={resolveLang((await params).lang)} />;
}
