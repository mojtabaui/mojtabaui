/**
 * پایهٔ سئو و جئو: آدرس سایت، هویت برند و مدرس، و کمک‌کننده‌های JSON-LD.
 *
 * هویت (Organization و Person) یک‌جا تعریف می‌شه و همه‌جا با @id بهش
 * ارجاع می‌دیم، تا گوگل و موتورهای هوش مصنوعی بفهمن دوره‌ها، مقاله‌ها و
 * مدرس همه یک موجودیتن، نه چند اسمِ پراکنده.
 */

export const SITE_URL = "https://mojtabaui.ir";

export const ORG_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#mojtaba`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** پروفایل‌های عمومی. هر پروفایلی که اضافه بشه، اعتبار هویت رو بیشتر می‌کنه */
export const SAME_AS = ["https://instagram.com/mojtabaui", "https://t.me/mojtabaui"];

export function absoluteUrl(path: string): string {
  return path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

export const organizationLd = {
  "@type": "EducationalOrganization",
  "@id": ORG_ID,
  name: "مدرسه دیزاین ملینا",
  alternateName: ["Melina Design School", "mojtabaui"],
  url: SITE_URL,
  logo: absoluteUrl("/apple-icon.png"),
  image: absoluteUrl("/og.jpg"),
  description:
    "آموزش طراحی رابط کاربری (UI)، تجربه کاربری (UX) و طراحی محصول با هوش مصنوعی، به زبان فارسی.",
  founder: { "@id": PERSON_ID },
  sameAs: SAME_AS,
  areaServed: "IR",
  inLanguage: "fa",
};

export const personLd = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "مجتبا یزدان‌پناه",
  alternateName: "Mojtaba Yazdanpanah",
  jobTitle: "Product Designer & Design Educator",
  worksFor: { "@id": ORG_ID },
  url: SITE_URL,
  sameAs: SAME_AS,
  knowsAbout: [
    "UI Design",
    "UX Design",
    "Product Design",
    "Design Systems",
    "Figma",
    "AI-assisted design",
    "Claude Code",
  ],
};

export const websiteLd = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: "مدرسه دیزاین ملینا",
  inLanguage: ["fa", "en"],
  publisher: { "@id": ORG_ID },
};

/**
 * اسکریپت JSON-LD. طبق راهنمای نکست، «<» رو فرار می‌دیم تا متنِ داده
 * نتونه تگ اسکریپت رو ببنده.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** «۱۴۰۵/۰۴/۲۸» → «2026-07-19». تاریخ نامعتبر undefined برمی‌گردونه */
export function jalaliToIso(input: string): string | undefined {
  const latin = input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
  const m = latin.match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/);
  if (!m) return undefined;
  const [gy, gm, gd] = jalaliToGregorian(+m[1], +m[2], +m[3]);
  return `${gy}-${String(gm).padStart(2, "0")}-${String(gd).padStart(2, "0")}`;
}

function jalaliToGregorian(jy: number, jm: number, jd: number): [number, number, number] {
  jy += 1595;
  let days =
    -355668 +
    365 * jy +
    Math.floor(jy / 33) * 8 +
    Math.floor(((jy % 33) + 3) / 4) +
    jd +
    (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
  let gy = 400 * Math.floor(days / 146097);
  days %= 146097;
  if (days > 36524) {
    gy += 100 * Math.floor(--days / 36524);
    days %= 36524;
    if (days >= 365) days++;
  }
  gy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    gy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  let gd = days + 1;
  const leap = (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0;
  const monthDays = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let gm = 0;
  while (gm < 12 && gd > monthDays[gm]) gd -= monthDays[gm++];
  return [gy, gm + 1, gd];
}
