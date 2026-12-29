import type { Article } from "@/lib/mock-data";
import { bestEnglishFonts } from "./best-english-fonts";
import { chooseUiUxCourse } from "./choose-ui-ux-course";
import { persianEnglishFontPairing } from "./persian-english-font-pairing";
import { bestPersianFonts } from "./best-persian-fonts";
import { persianWebFonts } from "./persian-web-fonts";
import { figmaComponentsVariants } from "./figma-components-variants";
import { whatIsUiDesign } from "./what-is-ui-design";
import { mobileAppUiDesign } from "./mobile-app-ui-design";
import { responsiveDesign } from "./responsive-design";
import { figmaAiGuide } from "./figma-ai-guide";
import { becomeUiUxDesigner } from "./become-ui-ux-designer";

/**
 * مقاله‌های آذر و دی ۱۴۰۵. بدنه‌ها بلندن، برای همین جدا از mock-data نگه داشته
 * شدن و از همون‌جا داخل آرایهٔ `articles` پخش می‌شن (ترتیب = جدیدتر اول).
 * import از mock-data فقط برای تایپه و در زمان اجرا حلقه نمی‌سازه.
 */
export const decemberArticles: Article[] = [
  bestEnglishFonts,
  chooseUiUxCourse,
  persianEnglishFontPairing,
  bestPersianFonts,
  persianWebFonts,
  figmaComponentsVariants,
  whatIsUiDesign,
  mobileAppUiDesign,
  responsiveDesign,
  figmaAiGuide,
  becomeUiUxDesigner,
];
