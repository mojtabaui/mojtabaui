import Image from "next/image";
import { BrandGlyph } from "@/components/BrandMark";
import { contentForTrack } from "@/lib/certificate-skills";
import QuadcampCertificate from "@/components/QuadcampCertificate";
import MentorCertificate from "@/components/MentorCertificate";
import RobotypeCertificate from "@/components/RobotypeCertificate";

/**
 * سند گواهی، A4 افقی، کاملاً انگلیسی و چپ‌چین.
 *
 * ساختارش از گواهی‌های قبلی مدرسه میاد (ستون مهارت‌ها، کد، QR، امضا) ولی
 * زبان بصریش هویت جدیده: کِرِم و مشکیِ برند با لهجه‌ی بنفش، نه قاب‌های پرکنتراست.
 *
 * اندازه‌ها بر حسب cqw تعریف شدن تا سند روی هر عرضی و موقع چاپ یکسان دربیاد،
 * و متن‌ها HTML واقعی‌ان پس در PDF قابل انتخاب و جستجو می‌مونن.
 */

export interface CertificateData {
  code: string;
  studentName: string;
  track: string;
  year: string | null;
  startDate: string;
  endDate: string;
  /** سطح بالای گواهی — «with Distinction». از lib/certificate-levels میاد، نه دیتابیس */
  distinction?: boolean;
  createdAt: Date;
}

/**
 * مهر گرد سند. با SVG و textPath ساخته شده تا متن واقعاً روی دایره خم بشه،
 * نه اینکه تصویر باشه. این‌طوری موقع چاپ برداری و تیز می‌مونه.
 */
/**
 * رنگ لهجه‌ی سند: بنفش برند برای گواهی معمولی، طلایی تیره برای «با تمایز».
 * طلایی تیره‌تر از نسخه‌ی سند بوت‌کمپه چون اینجا روی کِرِم می‌شینه و باید
 * کنتراست داشته باشه. نسخه‌ی روشن برای ستون تیره‌ی کناریه.
 */
const ACCENT = {
  standard: { main: "#7c5cfc", light: "#a78bfa" },
  distinction: { main: "#a87b2a", light: "#e7c47e" },
};

function Seal({ track, accent, distinction }: { track: string; accent: string; distinction: boolean }) {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden>
      <defs>
        {/* کمان بالا: از چپ به راست از روی بالای دایره */}
        <path id="seal-top" d="M 32,100 a 68,68 0 0 1 136,0" fill="none" />
        {/* کمان پایین: سوئیپ برعکس تا متن وارونه نشه */}
        <path id="seal-bottom" d="M 38,100 a 62,62 0 0 0 124,0" fill="none" />
      </defs>

      <circle cx="100" cy="100" r="86" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.85" />
      <circle cx="100" cy="100" r="76" fill="none" stroke={accent} strokeWidth="1" opacity="0.45" />

      <text
        fill={accent}
        fontSize="15"
        fontWeight="700"
        letterSpacing="3.4"
        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
      >
        <textPath href="#seal-top" startOffset="50%" textAnchor="middle">
          MELINA SCHOOL
        </textPath>
      </text>

      <text
        fill={accent}
        fontSize="10"
        fontWeight="700"
        letterSpacing="3"
        opacity="0.75"
        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
      >
        <textPath href="#seal-bottom" startOffset="50%" textAnchor="middle">
          {distinction ? "WITH DISTINCTION" : "OFFICIAL SEAL"}
        </textPath>
      </text>

      {/* نقطه‌های جداکننده در چپ و راست */}
      <circle cx="17" cy="100" r="2.6" fill={accent} opacity="0.7" />
      <circle cx="183" cy="100" r="2.6" fill={accent} opacity="0.7" />

      {/* مرکز */}
      <text
        x="100"
        y="96"
        textAnchor="middle"
        fill={accent}
        fontSize="34"
        fontWeight="700"
        letterSpacing="1"
        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
      >
        {track}
      </text>
      <line x1="72" y1="110" x2="128" y2="110" stroke={accent} strokeWidth="1.4" opacity="0.5" />
      <text
        x="100"
        y="126"
        textAnchor="middle"
        fill={accent}
        fontSize="9"
        fontWeight="700"
        letterSpacing="1.6"
        opacity="0.7"
        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
      >
        {distinction ? "DISTINCTION" : "CERTIFIED"}
      </text>
    </svg>
  );
}

function enDate(d: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(d);
}

export default function CertificateDocument({
  cert,
  qrDataUrl,
  thumb = false,
}: {
  cert: CertificateData;
  qrDataUrl?: string;
  /** نسخهٔ کوچیک داخل کارت: بدون id و بدون h1، چون چندتاش روی یک صفحه می‌آد */
  thumb?: boolean;
}) {
  // بوت‌کمپ سند تیره‌ی خودش رو داره، با چهار دوره و پروژه‌های هر ترم
  if (cert.track === "QC") return <QuadcampCertificate cert={cert} qrDataUrl={qrDataUrl} thumb={thumb} />;
  // منتورها سند جدا و کاملاً متفاوت از دانشجوها دارن
  if (cert.track === "MENTOR") return <MentorCertificate cert={cert} qrDataUrl={qrDataUrl} />;
  // روبوتایپ هم سند تیره‌ی خودش رو داره، با فهرست فصل‌های دوره
  if (cert.track === "RT") return <RobotypeCertificate cert={cert} qrDataUrl={qrDataUrl} thumb={thumb} />;

  const Title = thumb ? "div" : "h1";
  const { discipline, hours, deliverable, skills } = contentForTrack(cert.track);
  const distinction = Boolean(cert.distinction);
  const accent = distinction ? ACCENT.distinction : ACCENT.standard;

  // تاریخ شروع رشته‌ی آزاده و دست ادمینه. چون کل سند انگلیسیه، میلادی
  // وارد می‌شه و همون‌طور که هست چاپ می‌شه. اگه خالی باشه بلوکش نمی‌آد.
  const startDate = cert.startDate.trim();
  const endDate = cert.endDate.trim();

  return (
    <div
      id={thumb ? undefined : "certificate"}
      dir="ltr"
      className="certificate-sheet relative bg-[#FAF6F1] overflow-hidden flex"
      style={{ aspectRatio: "1.414 / 1" }}
    >
      {/* ── ستون کناری ── */}
      <aside className="w-[34%] bg-[#1a1714] text-white flex flex-col px-[4cqw] py-[4.2cqw]">
        <div className="flex items-center gap-[1cqw] mb-[3.4cqw]">
          <BrandGlyph size={56} className="text-[#FAF6F1] flex-shrink-0" />
          <div className="leading-tight">
            <div className="font-display font-bold text-[clamp(10px,1.4cqw,18px)] tracking-tight">
              Melina Design School
            </div>
            <div className="font-display text-[clamp(6px,0.8cqw,10px)] tracking-[0.2em] uppercase text-white/40 mt-[0.2cqw]">
              mojtabaui.ir
            </div>
          </div>
        </div>

        <div className="font-display text-[clamp(7.5px,0.98cqw,13px)] font-bold tracking-[0.24em] uppercase mb-[1.4cqw]" style={{ color: accent.light }}>
          Acquired skills
        </div>

        <ul className="space-y-[0.78cqw]">
          {skills.map((s) => (
            <li
              key={s}
              className="flex items-start gap-[0.7cqw] font-display text-[clamp(8px,1.06cqw,14px)] leading-[1.5] text-white/75"
            >
              <span className="mt-[0.55cqw] w-[0.3cqw] h-[0.3cqw] min-w-[2px] min-h-[2px] rounded-full shrink-0" style={{ background: accent.light }} />
              {s}
            </li>
          ))}
        </ul>

        {/* QR و کد */}
        <div className="mt-auto pt-[2cqw]">
          {qrDataUrl && (
            <div className="bg-white rounded-[6px] p-[0.7cqw] w-[9.2cqw] min-w-[72px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qrDataUrl} alt="" className="w-full h-auto block" />
            </div>
          )}
          <div
            className="font-display font-bold text-[clamp(11px,1.5cqw,20px)] tracking-[0.14em] text-white mt-[1cqw]"
          >
            {cert.code}
          </div>
          <div className="font-display text-[clamp(6px,0.8cqw,10.5px)] text-white/35 mt-[0.25cqw] leading-snug">
            Verify at mojtabaui.ir/certificates
          </div>
        </div>
      </aside>

      {/* ── متن اصلی ── */}
      <section className="flex-1 relative flex flex-col px-[5cqw] py-[4.4cqw]">
        {/* مهر گرد */}
        <div className="absolute top-[4cqw] right-[5cqw] w-[clamp(78px,13cqw,168px)] aspect-square">
          <Seal track={cert.track} accent={accent.main} distinction={distinction} />
        </div>

        <div className="font-display text-[clamp(7.5px,0.98cqw,13px)] font-bold tracking-[0.3em] uppercase mb-[1.2cqw]" style={{ color: accent.main }}>
          {distinction ? "Certificate · With Distinction" : "Certificate"}
        </div>

        <Title className="font-display font-bold text-[clamp(24px,4.3cqw,58px)] text-[#1a1714] leading-[1.08] tracking-tight">
          Certificate of
          <br />
          Completion
        </Title>

        <p className="font-display text-[clamp(9px,1.25cqw,17px)] text-[#6b6560] mt-[2.6cqw] leading-relaxed">
          This certificate in <span className="font-bold text-[#1a1714]">{discipline}</span> is
          awarded by Melina Design School to
        </p>

        <div className="mt-[1.1cqw]">
          <div className="font-display font-bold text-[clamp(21px,3.7cqw,50px)] text-[#1a1714] leading-tight">
            {cert.studentName}
          </div>
          <div className="h-px w-[72%] bg-[#1a1714]/15 mt-[1cqw]" />
        </div>

        <p className="font-display text-[clamp(8.5px,1.2cqw,16px)] text-[#4a4540] leading-[1.8] mt-[1.8cqw] max-w-[88%]">
          in recognition of completing {hours} hours of rigorous {discipline.toLowerCase()} training,
          covering the skills listed alongside, and {deliverable}.{" "}
          {distinction &&
            "Awarded with distinction, in recognition of outstanding engagement and the quality of their work. "}
          We wish them continued success
          in their future endeavors.
        </p>

        {/* امضا */}
        <div className="mt-auto flex items-end justify-between gap-[2cqw]">
          <div>
            {/* عرض صریح می‌دیم نه fill، چون fill به ارتفاع والد وابسته‌ست و
                اگر واحد cqw جایی حساب نشه، امضا کاملاً محو می‌شه */}
            <Image
              src="/images/sig.png"
              alt=""
              width={690}
              height={252}
              className="w-[clamp(120px,17cqw,230px)] h-auto mb-[0.6cqw] select-none"
            />
            <div className="h-px w-[clamp(120px,17cqw,230px)] bg-[#1a1714]/20 mb-[0.7cqw]" />
            <div className="font-display font-bold text-[clamp(8.5px,1.15cqw,15px)] text-[#1a1714]">
              Mojtaba Yazdanpanah
            </div>
            <div className="font-display text-[clamp(7px,0.92cqw,12px)] text-[#a09990] mt-[0.15cqw]">
              Head of Melina Design School
            </div>
          </div>

          <div className="flex items-end gap-[3.2cqw] text-right">
            {startDate && (
              <div>
                <div className="font-display font-bold text-[clamp(8.5px,1.15cqw,15px)] text-[#1a1714]">
                  {startDate}
                </div>
                <div className="font-display text-[clamp(7px,0.92cqw,12px)] text-[#a09990] mt-[0.15cqw]">
                  Start date
                </div>
              </div>
            )}
            {endDate && (
              <div>
                <div className="font-display font-bold text-[clamp(8.5px,1.15cqw,15px)] text-[#1a1714]">
                  {endDate}
                </div>
                <div className="font-display text-[clamp(7px,0.92cqw,12px)] text-[#a09990] mt-[0.15cqw]">
                  Completion date
                </div>
              </div>
            )}
            {!endDate && (
              <div>
                <div className="font-display font-bold text-[clamp(8.5px,1.15cqw,15px)] text-[#1a1714]">
                  {enDate(cert.createdAt)}
                </div>
                <div className="font-display text-[clamp(7px,0.92cqw,12px)] text-[#a09990] mt-[0.15cqw]">
                  Date of issue
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
