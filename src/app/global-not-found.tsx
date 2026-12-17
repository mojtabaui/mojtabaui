import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";

// دو لِی‌اوت ریشه داریم، پس ۴۰۴ آدرس‌های ناشناخته لِی‌اوت مشترکی نداره و
// این صفحه خودش html و فونت رو می‌آره.

const meem = localFont({
  src: [
    { path: "../../public/fonts/Meem-Light.ttf", weight: "300", style: "normal" },
    { path: "../../public/fonts/Meem-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-meem",
});

export const metadata: Metadata = {
  title: "صفحه پیدا نشد | مدرسه دیزاین ملینا",
};

const LINKS = [
  { href: "/", label: "صفحهٔ اصلی" },
  { href: "/courses", label: "دوره‌ها" },
  { href: "/articles", label: "مقاله‌ها" },
  { href: "/tools", label: "ابزارها" },
];

export default function GlobalNotFound() {
  return (
    <html lang="fa" dir="rtl" className={meem.variable}>
      <body className="antialiased min-h-screen flex items-center justify-center bg-[#FAF5EF] text-[#1a1714] px-6">
        <main className="max-w-md text-center">
          <p className="text-7xl font-bold text-[#7c5cfc]/80" dir="ltr">404</p>
          <h1 className="mt-4 text-2xl font-bold">این صفحه پیدا نشد</h1>
          <p className="mt-3 text-[#1a1714]/60 leading-8">
            شاید آدرس جابه‌جا شده یا اشتباه تایپ شده. از یکی از این‌ها ادامه بده:
          </p>
          <nav className="mt-8 flex flex-wrap justify-center gap-2">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-full border border-[#e8e2d9] bg-white px-4 py-2 text-sm hover:border-[#7c5cfc]/50"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </main>
      </body>
    </html>
  );
}
