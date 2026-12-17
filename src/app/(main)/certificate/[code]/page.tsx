import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ChevronLeft, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CertificateDocument from "@/components/CertificateDocument";
import PrintButton from "@/components/PrintButton";
import { prisma } from "@/lib/prisma";
import { isDistinction } from "@/lib/certificate-levels";
import QRCode from "qrcode";
import { getLang } from "@/lib/i18n/server";
import { PAGES } from "@/lib/i18n/dict/pages";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ code: string }>;
}

/** ارقام فارسی/عربی و جداکننده‌ها را به شکل ذخیره‌شده برمی‌گرداند */
function normalize(raw: string) {
  return decodeURIComponent(raw)
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .toUpperCase()
    .replace(/[\s-]/g, "")
    .trim();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const t = PAGES[await getLang()].certificate;
  const cert = await prisma.certificate.findUnique({ where: { code: normalize(code) } });
  if (!cert) return { title: t.notFoundTitle };
  return {
    title: t.titleFor(cert.studentName),
    description: t.descriptionFor(cert.studentName, cert.code),
    // اسم هنرجوها توی نتایج گوگل نیاد؛ لینک مستقیم و QR همچنان کار می‌کنه
    robots: { index: false, follow: true },
  };
}

export default async function CertificatePage({ params }: Props) {
  const { code } = await params;
  const t = PAGES[await getLang()].certificate;
  const cert = await prisma.certificate.findUnique({
    where: { code: normalize(code) },
  });
  if (!cert) notFound();

  // QR سمت سرور ساخته می‌شه و به‌صورت data URL جاسازی می‌شه، تا موقع چاپ
  // به هیچ درخواست شبکه‌ای وابسته نباشه.
  // سند بوت‌کمپ تیره‌ست؛ QR همون تیره روی روشن می‌مونه (اسکنرها نسخه‌ی
  // برعکس رو همیشه نمی‌خونن)، فقط زمینه‌اش کِرِم می‌شه تا با سند جور باشه.
  const isQC = cert.track === "QC";
  const isMentor = cert.track === "MENTOR";
  // منتور هم مثل بوت‌کمپ سند تیره داره
  const isRT = cert.track === "RT";
  const isDark = isQC || isMentor || isRT;
  const qrDataUrl = await QRCode.toDataURL(
    `https://mojtabaui.ir/certificate/${cert.code}`,
    {
      margin: 0,
      width: 320,
      color: isDark
        ? { dark: "#0A090D", light: "#F4EFE6" }
        : { dark: "#1a1714", light: "#ffffff" },
    }
  );

  return (
    <>
      <div className="no-print">
        <Navbar />
      </div>

      <main id="cert-main" className="flex-1 pt-[var(--nav-h)] min-h-screen bg-[#FAF6F1]">
        <section id="cert-section" className="max-w-6xl mx-auto px-4 sm:px-6 py-10">

          {/* نوار بالا */}
          <div className="no-print flex items-center justify-between gap-4 flex-wrap mb-8">
            <div>
              <Link
                href="/certificates"
                className="inline-flex items-center gap-1.5 text-[#6b6560] hover:text-[#1a1714] text-sm font-body mb-4 transition-colors"
              >
                <ChevronLeft size={14} className="rtl:rotate-180" />
                {t.back}
              </Link>
              <div className="flex items-center gap-2 text-emerald-600">
                <ShieldCheck size={17} />
                <span className="font-body font-bold text-sm">{t.valid}</span>
              </div>
            </div>

            <PrintButton
              fileName={`melina-certificate-${cert.code}`}
              background={isDark ? "#0A090D" : "#FAF6F1"}
            />
          </div>

          {/* سند.
              گواهی افقیه (نسبت ۱٫۴۱۴:۱)؛ روی موبایل اگه تمام‌عرض بشه خیلی کوچیک و
              ناخواناست. این‌جا یه حدِ عرضِ خوانا (۵۶۰px) می‌ذاریم و ظرف رو افقی
              اسکرول‌پذیر می‌کنیم؛ در دسکتاپ که جا هست، تمام‌عرض می‌شه. چاپ به این
              دست نمی‌زنه چون #certificate موقع چاپ fixed و تمام‌صفحه می‌شه. */}
          <div className="no-print sm:hidden font-body text-[11px] text-[#a09990] mb-2 flex items-center gap-1.5">
            {t.dragHint}
          </div>
          <div id="cert-scroll" className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
            <div
              id="cert-card"
              className={`${isDark ? "min-w-[760px]" : "min-w-[560px]"} sm:min-w-0 rounded-3xl overflow-hidden border ${
                isQC
                  ? "border-[#1d1a24] shadow-[0_40px_90px_-40px_rgba(60,40,140,0.65)] bg-[#0A090D]"
                  : isRT
                    ? "border-[#1d1a24] shadow-[0_40px_90px_-40px_rgba(244,239,230,0.18)] bg-[#0A090D]"
                    : isMentor
                    ? "border-[#1d1a24] shadow-[0_40px_90px_-40px_rgba(192,138,46,0.55)] bg-[#0A090D]"
                    : "border-[#e8e2d9] shadow-[0_30px_70px_-40px_rgba(26,23,20,0.5)] bg-white"
              }`}
            >
              <CertificateDocument
                cert={{ ...cert, distinction: isDistinction(cert.code) }}
                qrDataUrl={qrDataUrl}
              />
            </div>
          </div>

          <p className="no-print font-body text-xs text-[#a09990] text-center mt-6 leading-relaxed">
            {t.printNote}
          </p>
        </section>
      </main>

      <div className="no-print">
        <Footer />
      </div>
    </>
  );
}
