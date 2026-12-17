import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { HEROES } from "@/components/heroes";
import { getLang } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Hero lab",
  robots: { index: false, follow: false },
};

/** پیش‌نمایشِ تکیِ هر هیرو: نوار بالا، خودِ هیرو و فوتر */
export default async function HeroLabVariant({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const hero = HEROES[key];
  if (!hero) notFound();
  const lang = await getLang();
  const Hero = hero.Component;

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero lang={lang} />
      </main>
      <Footer />
    </>
  );
}
