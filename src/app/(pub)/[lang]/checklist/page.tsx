import Link from "next/link";
import { Send, ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import ParallaxY from "@/components/ParallaxY";
import PageHero, { HeroPhoto } from "@/components/PageHero";
import MarqueeBand from "@/components/MarqueeBand";
import ChecklistTracks from "@/components/ChecklistTracks";
import { tracks, totalItemsOf } from "@/lib/checklist";
import { langAlternates, langOf, type LangParams } from "@/lib/i18n";
import { PAGES } from "@/lib/i18n/dict/pages";

export async function generateMetadata({ params }: LangParams) {
  const lang = await langOf(params);
  const t = PAGES[lang].checklist;
  return { title: t.metaTitle, description: t.metaDescription, alternates: langAlternates("/checklist", lang) };
}

const fa = (n: number | string) =>
  String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export default async function ChecklistPage({ params }: LangParams) {
  const lang = await langOf(params);
  const t = PAGES[lang].checklist;
  const num = (n: number | string) => (lang === "fa" ? fa(n) : String(n));
  const Forward = lang === "fa" ? ArrowLeft : ArrowRight;

  const totalStages = tracks.reduce((sum, t) => sum + t.stages.length, 0);
  const totalItems = tracks.reduce((sum, t) => sum + totalItemsOf(t), 0);

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">

        {/* Header */}
        <PageHero
          eyebrow="LEARNING PATH"
          title={t.title}
          body={t.body}
          stats={[
            { num: num(tracks.length), label: t.stats.tracks },
            { num: num(totalStages), label: t.stats.stages },
            { num: num(totalItems), label: t.stats.items },
          ]}
          aside={<HeroPhoto src="/images/checklist-hero.jpg" />}
        />

        <MarqueeBand />

        {/* انتخاب مسیر و مراحل */}
        <ChecklistTracks />

        {/* CTA پایانی */}
        <section className="py-24 bg-[#1a1714] relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <ParallaxY speed={50}>
              <span
                className="font-display font-black leading-none block text-white"
                style={{ fontSize: "clamp(7rem, 20vw, 15rem)", opacity: 0.03 }}
              >
                START
              </span>
            </ParallaxY>
          </div>

          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative">
            <FadeIn>
              <h2 className="font-body font-black text-3xl md:text-4xl text-white leading-[1.3] mb-4">
                {t.outro.title}
              </h2>
              <p className="font-body text-white/45 leading-relaxed mb-9 max-w-lg mx-auto">
                {t.outro.body}
              </p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 bg-white hover:bg-white/90 text-[#1a1714] font-body font-bold px-8 py-4 rounded-2xl transition-all hover:scale-[1.02]"
                >
                  {t.outro.courses}
                  <Forward size={16} />
                </Link>
                <a
                  href="https://t.me/melina_support"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white/70 hover:text-white font-body font-semibold px-7 py-4 rounded-2xl transition-all text-sm"
                >
                  <Send size={15} />
                  {t.outro.consult}
                </a>
              </div>
            </FadeIn>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
