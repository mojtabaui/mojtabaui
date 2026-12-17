/**
 * قالب قرارداد پروژهٔ طراحی. متن از روی فرم ساخته می‌شه و پیش‌نمایش، فایل Word
 * و چاپ همه از همین ساختار می‌خونن.
 *
 * این یک قالب عمومیه بر پایهٔ مادهٔ ۱۰ قانون مدنی (قراردادهای خصوصی)، نه مشاورهٔ
 * حقوقی. برای پروژه‌های بزرگ باید یک وکیل نگاهش کنه.
 */

export type ProjectKind = "ui" | "web" | "brand" | "graphic" | "social" | "other";

export const PROJECT_KINDS: { id: ProjectKind; label: string; deliverables: string }[] = [
  {
    id: "ui",
    label: "رابط کاربری اپ",
    deliverables: "فلوی کاربر و وایرفریم صفحه‌های اصلی\nطراحی رابط کاربری صفحه‌های توافق‌شده در فیگما\nپروتوتایپ کلیک‌خور\nفایل تحویل به برنامه‌نویس (اندازه‌ها، رنگ‌ها، آیکون‌ها)",
  },
  {
    id: "web",
    label: "طراحی سایت",
    deliverables: "ساختار صفحه‌ها و وایرفریم\nطراحی صفحهٔ اصلی و صفحه‌های داخلی توافق‌شده (دسکتاپ و موبایل)\nراهنمای سبک (رنگ، تایپوگرافی، کامپوننت‌ها)\nفایل‌های خروجی برای پیاده‌سازی",
  },
  {
    id: "brand",
    label: "لوگو و هویت بصری",
    deliverables: "سه ایدهٔ اولیهٔ لوگو\nلوگوی نهایی در نسخه‌های افقی، عمودی و نشانه\nپالت رنگ و فونت برند\nراهنمای برند (Brand Guideline) و فایل‌های SVG، PNG و PDF",
  },
  {
    id: "graphic",
    label: "گرافیک و چاپ",
    deliverables: "طراحی اثر توافق‌شده (پوستر، بروشور، بسته‌بندی و …)\nفایل آمادهٔ چاپ با حاشیهٔ برش\nنسخهٔ دیجیتال برای انتشار آنلاین",
  },
  {
    id: "social",
    label: "محتوای شبکه‌های اجتماعی",
    deliverables: "قالب‌های پست و استوری\nطراحی پست‌های ماهانه به تعداد توافق‌شده\nکاور هایلایت و ریلز",
  },
  { id: "other", label: "سایر", deliverables: "" },
];

export type ContractForm = {
  kind: ProjectKind;
  city: string;
  date: string;
  designerName: string;
  designerId: string;
  designerPhone: string;
  designerAddress: string;
  clientName: string;
  clientRep: string;
  clientId: string;
  clientPhone: string;
  clientAddress: string;
  projectTitle: string;
  projectSummary: string;
  deliverables: string;
  startDate: string;
  durationDays: string;
  feedbackDays: string;
  fee: string;
  prepayPercent: string;
  midPercent: string;
  revisions: string;
  extraRevisionFee: string;
  sourceFiles: boolean;
  portfolio: boolean;
  latePenaltyPercent: string;
};

export const EMPTY_CONTRACT: ContractForm = {
  kind: "ui",
  city: "تهران",
  date: "",
  designerName: "",
  designerId: "",
  designerPhone: "",
  designerAddress: "",
  clientName: "",
  clientRep: "",
  clientId: "",
  clientPhone: "",
  clientAddress: "",
  projectTitle: "",
  projectSummary: "",
  deliverables: PROJECT_KINDS[0].deliverables,
  startDate: "",
  durationDays: "30",
  feedbackDays: "3",
  fee: "",
  prepayPercent: "40",
  midPercent: "30",
  revisions: "2",
  extraRevisionFee: "",
  sourceFiles: true,
  portfolio: true,
  latePenaltyPercent: "1",
};

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
export const toFa = (s: string | number) => String(s).replace(/\d/g, (d) => FA_DIGITS[+d]);
/** ارقام فارسی و عربی رو به انگلیسی برمی‌گردونه تا بشه حساب کرد */
export const toEn = (s: string) =>
  s.replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d))).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

export function parseNum(s: string) {
  const n = Number(toEn(s).replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

export function money(n: number) {
  return toFa(Math.round(n).toLocaleString("en-US")).replace(/,/g, "٬");
}

/** جای خالی برای وقتی فیلد پر نشده؛ روی کاغذ دستی پر می‌شه */
const blank = (v: string, len = 18) => (v.trim() ? v.trim() : "…".repeat(Math.max(3, Math.round(len / 3))));

export type ContractSection = { heading: string; items: string[] };
export type ContractDoc = {
  title: string;
  intro: string;
  sections: ContractSection[];
  signatures: { label: string; name: string }[];
};

export function buildContract(f: ContractForm): ContractDoc {
  const fee = parseNum(f.fee);
  const pre = Math.min(100, parseNum(f.prepayPercent));
  const mid = Math.min(100 - pre, parseNum(f.midPercent));
  const last = Math.max(0, 100 - pre - mid);
  const part = (p: number) => (fee ? `${money((fee * p) / 100)} تومان` : `${toFa(p)} درصد مبلغ کل`);
  const kind = PROJECT_KINDS.find((k) => k.id === f.kind)?.label ?? "طراحی";
  const deliverables = f.deliverables
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const revisions = parseNum(f.revisions);

  const payments = [`${toFa(pre)} درصد (${part(pre)}) به‌عنوان پیش‌پرداخت، هنگام امضای قرارداد. کار پس از دریافت پیش‌پرداخت شروع می‌شود.`];
  if (mid > 0) payments.push(`${toFa(mid)} درصد (${part(mid)}) پس از تأیید مرحلهٔ میانی (ایده یا طرح اولیه).`);
  if (last > 0) payments.push(`${toFa(last)} درصد (${part(last)}) پیش از تحویل فایل‌های نهایی.`);

  return {
    title: "قرارداد طراحی",
    intro: `این قرارداد در تاریخ ${blank(f.date)} در شهر ${blank(f.city)} بر اساس مادهٔ ۱۰ قانون مدنی میان طرفین زیر بسته شد و برای هر دو طرف لازم‌الاجراست.`,
    sections: [
      {
        heading: "مادهٔ ۱: طرفین قرارداد",
        items: [
          `طراح: ${blank(f.designerName)}، کد ملی ${blank(f.designerId)}، تلفن ${blank(f.designerPhone)}، نشانی ${blank(f.designerAddress, 30)}. از این پس در این قرارداد «طراح» نامیده می‌شود.`,
          `کارفرما: ${blank(f.clientName)}${f.clientRep.trim() ? ` به نمایندگی ${f.clientRep.trim()}` : ""}، کد ملی یا شناسهٔ ملی ${blank(f.clientId)}، تلفن ${blank(f.clientPhone)}، نشانی ${blank(f.clientAddress, 30)}. از این پس در این قرارداد «کارفرما» نامیده می‌شود.`,
        ],
      },
      {
        heading: "مادهٔ ۲: موضوع قرارداد",
        items: [
          `طراحی ${kind}${f.projectTitle.trim() ? ` با عنوان «${f.projectTitle.trim()}»` : ""}.${f.projectSummary.trim() ? ` ${f.projectSummary.trim()}` : ""}`,
          "دامنهٔ کار فقط موارد مادهٔ ۳ است. هر کار تازه‌ای که در این فهرست نیست، با توافق کتبی و هزینهٔ جداگانه انجام می‌شود.",
        ],
      },
      {
        heading: "مادهٔ ۳: تحویلی‌ها",
        items: deliverables.length ? deliverables : ["…".repeat(12)],
      },
      {
        heading: "مادهٔ ۴: مدت و زمان‌بندی",
        items: [
          `مدت انجام کار ${toFa(blank(f.durationDays, 6))} روز کاری از تاریخ ${blank(f.startDate)} یا از روز دریافت پیش‌پرداخت و محتوای لازم، هر کدام دیرتر باشد.`,
          `کارفرما بازخورد هر مرحله را حداکثر ظرف ${toFa(blank(f.feedbackDays, 6))} روز کاری می‌دهد. هر روز تأخیر کارفرما در بازخورد یا ارسال محتوا، به همان اندازه به مهلت طراح اضافه می‌شود.`,
          `در صورت تأخیر طراح بدون عذر موجه، به ازای هر روز ${toFa(blank(f.latePenaltyPercent, 3))} درصد از مبلغ مرحلهٔ مربوط کسر می‌شود، تا سقف ۱۰ درصد کل قرارداد.`,
        ],
      },
      {
        heading: "مادهٔ ۵: مبلغ و نحوهٔ پرداخت",
        items: [
          `مبلغ کل قرارداد ${fee ? `${money(fee)} تومان` : `${blank("", 18)} تومان`} است و به این ترتیب پرداخت می‌شود:`,
          ...payments,
          "هزینه‌های جانبی مانند خرید فونت، عکس استوک، پلاگین یا چاپ بر عهدهٔ کارفرماست و پیش از خرید با او هماهنگ می‌شود.",
        ],
      },
      {
        heading: "مادهٔ ۶: بازبینی و اصلاحات",
        items: [
          `در هر مرحله ${toFa(revisions || 0)} دور اصلاحات در مبلغ قرارداد گنجانده شده است. یک دور اصلاحات یعنی یک فهرست یکجا از تغییرات که کارفرما ارسال می‌کند.`,
          `اصلاحات بیشتر، یا تغییری که مسیر تأییدشدهٔ مرحلهٔ قبل را عوض کند، ${f.extraRevisionFee.trim() ? `با هزینهٔ ${toFa(f.extraRevisionFee.trim())} تومان برای هر دور` : "با هزینهٔ توافقی جداگانه"} انجام می‌شود.`,
          "تأیید هر مرحله با پیام کتبی (ایمیل، پیام‌رسان یا امضا) انجام می‌شود و پس از آن، آن مرحله تحویل‌شده محسوب می‌شود.",
        ],
      },
      {
        heading: "مادهٔ ۷: تعهدات کارفرما",
        items: [
          "ارسال اطلاعات، متن، تصویر و دسترسی‌های لازم در زمان مقرر، و معرفی یک نفر به‌عنوان تصمیم‌گیرنده و پاسخگو.",
          "کارفرما مسئول درستی و مجاز بودن محتوایی است که در اختیار طراح می‌گذارد.",
        ],
      },
      {
        heading: "مادهٔ ۸: مالکیت فکری",
        items: [
          "حقوق مادی طرح نهایی پس از تسویهٔ کامل به کارفرما منتقل می‌شود. تا پیش از تسویه، طرح‌ها متعلق به طراح است و کارفرما حق استفاده از آن‌ها را ندارد.",
          "ایده‌ها و طرح‌های پیشنهادی که انتخاب نشده‌اند، متعلق به طراح باقی می‌مانند.",
          f.sourceFiles
            ? "فایل‌های لایه‌باز و منبع (مانند فایل فیگما) پس از تسویه به کارفرما تحویل می‌شود."
            : "تحویلی‌ها شامل فایل‌های خروجی است. فایل‌های لایه‌باز و منبع جزو تحویلی‌ها نیست و در صورت درخواست با هزینهٔ جداگانه تحویل می‌شود.",
          f.portfolio
            ? "طراح می‌تواند پس از انتشار عمومی پروژه، آن را در نمونه‌کار و شبکه‌های اجتماعی خود نمایش دهد، بدون افشای اطلاعات محرمانه."
            : "طراح بدون اجازهٔ کتبی کارفرما پروژه را در نمونه‌کار یا شبکه‌های اجتماعی نمایش نمی‌دهد.",
        ],
      },
      {
        heading: "مادهٔ ۹: محرمانگی",
        items: ["هر دو طرف اطلاعات تجاری، فنی و مالی طرف مقابل را که در جریان کار به دست می‌آورند محرمانه نگه می‌دارند. این تعهد پس از پایان قرارداد هم باقی است."],
      },
      {
        heading: "مادهٔ ۱۰: فسخ قرارداد",
        items: [
          "هر طرف می‌تواند با اطلاع کتبی ۷ روزه قرارداد را فسخ کند.",
          "اگر کارفرما فسخ کند، هزینهٔ کار انجام‌شده تا آن روز به نسبت پیشرفت محاسبه و پرداخت می‌شود و پیش‌پرداخت بازگردانده نمی‌شود.",
          "اگر طراح بدون دلیل موجه فسخ کند، پیش‌پرداخت پس از کسر هزینهٔ کار تحویل‌شده به کارفرما بازگردانده می‌شود.",
          "اگر کارفرما بیش از ۳۰ روز پاسخ ندهد یا محتوا را ارسال نکند، طراح می‌تواند قرارداد را خاتمه‌یافته بداند و هزینهٔ کار انجام‌شده را دریافت کند.",
        ],
      },
      {
        heading: "مادهٔ ۱۱: حل اختلاف",
        items: ["اختلاف‌ها ابتدا با گفت‌وگو حل می‌شود. اگر ظرف ۱۵ روز به نتیجه نرسید، موضوع به داوری فردی که هر دو طرف قبول دارند سپرده می‌شود و در غیر این صورت مرجع رسیدگی، مراجع قضایی صالح است."],
      },
      {
        heading: "مادهٔ ۱۲: نسخه‌ها",
        items: ["این قرارداد در ۱۲ ماده و دو نسخهٔ یکسان تنظیم شد که هر کدام اعتبار برابر دارد و نزد هر طرف یک نسخه می‌ماند. پیام‌های کتبی رد و بدل‌شده میان طرفین بخشی از این قرارداد محسوب می‌شود."],
      },
    ],
    signatures: [
      { label: "امضای طراح", name: f.designerName.trim() },
      { label: "امضا و مهر کارفرما", name: f.clientName.trim() },
    ],
  };
}

export function contractToText(d: ContractDoc) {
  const lines = [d.title, "", d.intro, ""];
  for (const s of d.sections) {
    lines.push(s.heading);
    s.items.forEach((it, i) => lines.push(`${toFa(i + 1)}. ${it}`));
    lines.push("");
  }
  for (const sig of d.signatures) lines.push(`${sig.label}: ${sig.name || ""}`, "");
  return lines.join("\n");
}
