import { articles, courses, freeResources, formatPrice } from "@/lib/mock-data";
import { SITE_URL } from "@/lib/seo";
import { PERSIAN_FONTS } from "@/lib/tools/fonts";
import { DESIGN_PROMPTS, PROMPT_CATEGORIES } from "@/lib/tools/prompts";
import { FIELDS } from "@/lib/tools/briefs";
import { HARMONIES, MOODS, PALETTE_GROUPS } from "@/lib/tools/color";
import { RESOURCE_CATEGORIES } from "@/lib/resources";
import { ENGLISH_FONTS } from "@/lib/tools/english-fonts";
import { UX_LAWS } from "@/lib/tools/ux-laws";
import { COMPONENTS } from "@/lib/ui-components";
import { FORMATS } from "@/lib/tools/pack/social-sizes";

/**
 * llms.txt: خلاصهٔ سایت برای مدل‌های زبانی (llmstxt.org).
 *
 * دستیارهای هوش مصنوعی وقتی دربارهٔ «دورهٔ UI/UX فارسی» یا «یادگیری
 * طراحی با هوش مصنوعی» جواب می‌دن، با این فایل سریع می‌فهمن اینجا چی
 * هست و به کدوم صفحه لینک بدن. از همون داده‌های سایت ساخته می‌شه، پس
 * با اضافه شدن دوره یا مقاله خودش به‌روز می‌شه.
 */
export const dynamic = "force-static";

export function GET() {
  const link = (path: string) => `${SITE_URL}${path}`;
  const lines = [
    "# مدرسه دیزاین ملینا (Melina Design School)",
    "",
    "> آموزش فارسی طراحی رابط کاربری (UI)، تجربه کاربری (UX) و طراحی محصول با هوش مصنوعی، با مجتبا یزدان‌پناه (Mojtaba Yazdanpanah). دوره‌ها برای طراح‌های ایرانی، از شروع از صفر تا ورود به بازار کار، و برای کسانی است که می‌خواهند با ابزارهایی مثل Figma AI و Claude Code بدون برنامه‌نویسی محصول بسازند.",
    "",
    "- زبان محتوا: فارسی (بیشتر صفحه‌ها نسخهٔ انگلیسی هم دارند با ?lang=en)",
    "- قیمت‌ها به تومان است.",
    `- مدرک‌ها با کد یکتا در ${link("/certificates")} قابل استعلام‌اند.`,
    "",
    "## دوره‌ها",
    "",
    ...courses.map(
      (c) =>
        `- [${c.title}](${link(`/courses/${c.slug}`)}): ${c.description}` +
        (c.comingSoon ? " (ثبت‌نام بسته است)" : c.price > 0 ? ` قیمت: ${formatPrice(c.price)}.` : ""),
    ),
    `- [ROBOTYPE، طراحی محصول AI-Native](${link("/robotype")}): طراحی محصول AI-Native در هفت فصل، از اولین پرامپت تا محصولی که می‌شود لینکش را فرستاد.`,
    "",
    "## مقاله‌ها",
    "",
    ...articles.map((a) => `- [${a.title}](${link(`/articles/${a.slug}`)}): ${a.excerpt}`),
    "",
    "## ابزارهای رایگان",
    "",
    `- [فرم بریف کارفرما](${link("/tools/client-brief")}): پرسش‌نامهٔ مرحله‌به‌مرحلهٔ بریف پروژهٔ واقعی (کسب‌وکار، هدف، مخاطب، سلیقه و رقبا، محتوا، زمان و بودجه) با خروجی Word و PDF.`,
    `- [قرارداد پروژهٔ طراحی](${link("/tools/design-contract")}): قالب قرارداد ۱۲ ماده‌ای برای طراحی اپ، سایت، لوگو و گرافیک با پرداخت مرحله‌ای، دورهای اصلاحات، مالکیت فکری و فسخ؛ خروجی Word و PDF.`,
    `- [تست شخصیت طراح با کاراکترهای مارول](${link("/quiz")}): تست بامزه با ده تیپ طراح (از یارِ تیمی تا شورشیِ خلاق) که نشون می‌ده شخصیت طراحیت به کدوم کاراکتر مارول می‌خوره، با تصویر استوری برای اشتراک.`,
    `- [بریف‌ساز طراحی](${link("/tools/brief-generator")}): بریف پروژهٔ تمرینی برای ${FIELDS.length} حوزهٔ طراحی (${FIELDS.map((f) => f.label).join("، ")}) در سه سطح، با مشتری خیالی، مخاطب، تحویلی‌ها، محدودیت‌ها و لینک قابل اشتراک.`,
    `- [تست فونت فارسی](${link("/tools/persian-fonts")}): مقایسهٔ ${PERSIAN_FONTS.length} فونت رایگان فارسی (مجوز OFL) با متن دلخواه، در رابط کاربری، تیتر و متن؛ با راهنمای انتخاب فونت فارسی برای UI.`,
    ...PERSIAN_FONTS.map((f) => `- [فونت ${f.nameFa} (${f.family})](${link(`/tools/persian-fonts/${f.slug}`)}): ${f.summary}`),
    `- [تست فونت انگلیسی](${link("/tools/english-fonts")}): مقایسهٔ ${ENGLISH_FONTS.length} فونت رایگان انگلیسی (Google Fonts، مجوز OFL) برای رابط کاربری، متن، تیتر و کد؛ با پیشنهاد ترکیب هر فونت با یک فونت فارسی.`,
    ...ENGLISH_FONTS.map((f) => `- [فونت ${f.family}](${link(`/tools/english-fonts/${f.slug}`)}): ${f.summary}`),
    `- [پرامپت برای طراح‌ها](${link("/tools/prompts")}): ${DESIGN_PROMPTS.length} پرامپت آماده با جای خالی قابل پر کردن، در ${PROMPT_CATEGORIES.length} دسته (${PROMPT_CATEGORIES.map((c) => c.label).join("، ")}).`,
    `- [چرخهٔ رنگ](${link("/tools/color-wheel")}): ساخت پالت از یک رنگ با ${HARMONIES.length} هارمونی (${HARMONIES.map((h) => h.label).join("، ")})، طیف ده‌پله‌ای، تست کنتراست WCAG و ${MOODS.length} پالت آماده با نقش رنگ‌ها و کنتراست، در ${PALETTE_GROUPS.length} گروه (${PALETTE_GROUPS.map((g) => g.label).join("، ")}).`,
    `- [لورم ایپسوم فارسی](${link("/tools/persian-lorem")}): متن ساختگی فارسی با جمله‌های تازه‌نوشته؛ پاراگراف، جمله و کلمه، متن رابط کاربری (دکمه، منو، اعلان، خطا، حالت خالی)، نام و آدرس برای فرم، و محصول و قیمت به تومان؛ با رقم فارسی یا لاتین.`,
    `- [مقیاس تایپوگرافی](${link("/tools/type-scale")}): ساخت سایز فونت هماهنگ از اندازهٔ پایه و یک نسبت (۱٫۰۶۷ تا ۱٫۶۱۸)، با پیش‌نمایش فارسی، ارتفاع خط پیشنهادی برای متن فارسی و خروجی CSS (px و rem) و Tailwind.`,
    `- [تست کنتراست رنگ](${link("/tools/contrast-checker")}): نسبت کنتراست WCAG 2 بین رنگ متن و پس‌زمینه، نتیجهٔ AA و AAA برای متن معمولی، متن درشت و اجزای رابط، و پیشنهاد نزدیک‌ترین رنگ متنی که قبول می‌شه.`,
    `- [سایز شبکه‌های اجتماعی](${link("/tools/social-sizes")}): ابعاد ${FORMATS.length} قالب رایج (اینستاگرام، لینکدین، ایکس، یوتیوب، تلگرام، پینترست، آیکون اپ، فاوآیکن و Open Graph، A4 و A5 با ۳۰۰ DPI) با نسبت تصویر و ناحیهٔ امن.`,
    `- [تبدیل px به rem](${link("/tools/px-rem")}): تبدیل پیکسل به rem و em و برعکس با اندازهٔ پایهٔ دلخواه، جدول ۸ تا ۹۶ پیکسل و توضیح اینکه کی rem، em یا px.`,
    `- [تبدیل تاریخ شمسی به میلادی](${link("/tools/date-converter")}): تبدیل دوطرفهٔ تاریخ شمسی و میلادی با روز هفته، تاریخ قمری، فاصله تا امروز و قالب‌های آمادهٔ تاریخ برای رابط کاربری و کد.`,
    `- [ساخت طیف رنگ Tailwind](${link("/tools/tailwind-palette")}): طیف ۱۱ پله‌ای ۵۰ تا ۹۵۰ از یک رنگ در OKLCH، با کنتراست هر پله و خروجی Tailwind v4، v3، متغیر CSS و توکن JSON.`,
    `- [شبیه‌ساز کوررنگی](${link("/tools/color-blindness")}): شبیه‌سازی دوترانوپی، پروتانوپی، تریتانوپی و تک‌رنگ‌بینی روی پالت یا اسکرین‌شات، با هشدار جفت رنگ‌های قابل‌اشتباه.`,
    `- [محاسبه نسبت تصویر](${link("/tools/aspect-ratio")}): ساده‌کردن نسبت ابعاد، تغییر اندازه با حفظ نسبت، ابعاد رایج هر نسبت و کد aspect-ratio.`,
    `- [سایز آیکون اپ و فاویکون](${link("/tools/app-icon-sizes")}): سایز آیکون iOS، اندروید و فاویکون سایت، با خروجی PNG از لوگو و کد HTML و manifest.`,
    `- [قوانین تجربه کاربری](${link("/tools/ux-laws")}): ${UX_LAWS.length} قانون و اصل روان‌شناسی UX به فارسی (قانون فیتس، هیک، جیکوب، میلر، اثر زایگارنیک، اصول گشتالت و ...) با تعریف، نمودار، مثال و بایدها و نبایدها.`,
    ...UX_LAWS.map((l) => `- [${l.nameFa} (${l.nameEn})](${link(`/tools/ux-laws/${l.slug}`)}): ${l.oneLine}`),
    "",
    "## دانشنامهٔ کامپوننت‌ها",
    "",
    `- [دانشنامهٔ کامپوننت‌های رابط کاربری](${link("/components")}): مرجع فارسی ${COMPONENTS.length} کامپوننت UI با کاربرد، آناتومی، حالت‌ها، دسترس‌پذیری و نکته‌های راست‌به‌چپ، با ارجاع به Material 3 و Fluent 2.`,
    ...COMPONENTS.map((c) => `- [${c.nameFa} (${c.nameEn})](${link(`/components/${c.slug}`)}): ${c.summary}`),
    "",
    "## منابع طراحی",
    "",
    `- [منابع طراحی](${link("/resources")}): فهرست دست‌چین سایت‌های کاربردی برای طراح‌ها با توضیح فارسی.`,
    `- [هوش مصنوعی برای طراح‌ها](${link("/ai-for-designers")}): راهنمای فارسی ابزارهای هوش مصنوعی برای هر مرحلهٔ طراحی (تحقیق، رابط کاربری، ساخت، تصویر، موشن) با پرامپت‌های آماده و منابع یادگیری.`,
    ...RESOURCE_CATEGORIES.map((c) => `- [${c.title}](${link(`/resources/${c.slug}`)}): ${c.short} شامل ${c.items.map((i) => i.name).join("، ")}.`),
    "",
    "## منابع رایگان",
    "",
    `- [منابع آموزشی ما](${link("/resources")}): ویدیو، ویس، جزوه و آموزش متنی رایگان.`,
    ...freeResources.map((r) => `- ${r.title}: ${r.description}`),
    `- [چک‌لیست طراحی](${link("/checklist")})`,
    "",
    "## Optional",
    "",
    `- [نمونه‌کار هنرجوها](${link("/projects")})`,
    `- [همهٔ دوره‌ها](${link("/courses")})`,
    `- [همهٔ مقاله‌ها](${link("/articles")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
