import { ShieldCheck, ScanLine, BadgeCheck, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import CertificateLookup from "@/components/CertificateLookup";
import FadeIn from "@/components/FadeIn";
import PageHero, { HeroArt } from "@/components/PageHero";
import { langAlternates, langOf, type LangParams } from "@/lib/i18n";
import { PAGES } from "@/lib/i18n/dict/pages";

export async function generateMetadata({ params }: LangParams) {
  const lang = await langOf(params);
  const t = PAGES[lang].certificates;
  return { title: t.metaTitle, description: t.metaDescription, alternates: langAlternates("/certificates", lang) };
}

/** آیکن هر قدم به ترتیبِ خودِ قدم‌ها توی دیکشنری */
const STEP_ICONS = [ScanLine, BadgeCheck, ShieldCheck];

export default async function CertificatesPage({ params }: LangParams) {
  const t = PAGES[await langOf(params)].certificates;
  const steps = t.steps.map((step, i) => ({ ...step, Icon: STEP_ICONS[i] }));

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">

        {/* Header */}
        <PageHero eyebrow="CERTIFICATE" title={t.title} body={t.body} aside={<HeroArt art="certificate" />} />

        {/* Lookup + info */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">

            {/* مراحل و راهنمای کد — سمت راست در RTL */}
            <div>
              <div className="space-y-4 mb-8">
                {steps.map(({ Icon, title, desc }, i) => (
                  <FadeIn key={title} delay={i * 0.08}>
                  <div
                    className="flex items-start gap-4 bg-white border border-[#e8e2d9] rounded-2xl p-5"
                  >
                    <span className="w-11 h-11 rounded-xl bg-[#7c5cfc]/10 text-[#7c5cfc] flex items-center justify-center flex-shrink-0">
                      <Icon size={18} />
                    </span>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-display font-black text-xs text-[#c8c2ba]">
                          {t.stepNums[i]}
                        </span>
                        <h2 className="font-body font-bold text-sm text-[#1a1714]">{title}</h2>
                      </div>
                      <p className="font-body text-sm text-[#6b6560] leading-relaxed">{desc}</p>
                    </div>
                  </div>
                  </FadeIn>
                ))}
              </div>

              {/* نمونه گواهی */}
              <FadeIn delay={0.24}>
                <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-[#e8e2d9] shadow-[0_24px_50px_-30px_rgba(26,23,20,0.45)] bg-white">
                  <Image
                    src="/images/certificate-sample.jpg"
                    alt={t.sampleAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
              </FadeIn>
            </div>

            {/* فرم استعلام — سمت چپ در RTL */}
            <div className="lg:sticky lg:top-24">
              <CertificateLookup />

              <div className="mt-6 bg-white border border-[#e8e2d9] rounded-2xl p-5 flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <Send size={16} />
                </span>
                <div>
                  <h3 className="font-body font-bold text-sm text-[#1a1714] mb-1">
                    {t.help.title}
                  </h3>
                  <p className="font-body text-sm text-[#6b6560] leading-relaxed mb-3">
                    {t.help.body}
                  </p>
                  <a
                    href="https://t.me/melina_support"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-body font-semibold text-xs text-[#7c5cfc] hover:text-[#5b3fd4] transition-colors"
                  >
                    {t.help.link}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
