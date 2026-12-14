/**
 * بارگذاریِ فونت‌های ابزار تست فونت. فقط صفحه‌های /tools/persian-fonts
 * این فایل رو import می‌کنن، پس بقیهٔ سایت هیچ هزینه‌ای براش نمی‌ده.
 *
 * next/font فونت‌های گوگل رو موقع build دانلود و روی خودِ سایت میزبانی
 * می‌کنه؛ برای کاربر ایرانی یعنی هیچ درخواستی به گوگل نمی‌ره.
 * preload خاموشه: مرورگر هر فونت رو فقط وقتی متنی با اون فونت روی صفحه
 * بیاد دانلود می‌کنه.
 */
import {
  Vazirmatn,
  IBM_Plex_Sans_Arabic,
  Noto_Sans_Arabic,
  Rubik,
  Mada,
  Alexandria,
  Changa,
  Noto_Naskh_Arabic,
  Parastoo,
  Markazi_Text,
  Scheherazade_New,
  Amiri,
  Lalezar,
  Reem_Kufi,
  El_Messiri,
  Lemonada,
  Noto_Kufi_Arabic,
  Noto_Nastaliq_Urdu,
} from "next/font/google";
import localFont from "next/font/local";

const vazirmatn = Vazirmatn({ subsets: ["arabic", "latin"], display: "swap", preload: false });
const ibmPlex = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], display: "swap", preload: false, weight: ["100", "200", "300", "400", "500", "600", "700"] });
const notoSans = Noto_Sans_Arabic({ subsets: ["arabic", "latin"], display: "swap", preload: false });
const rubik = Rubik({ subsets: ["arabic", "latin"], display: "swap", preload: false });
const mada = Mada({ subsets: ["arabic", "latin"], display: "swap", preload: false });
const alexandria = Alexandria({ subsets: ["arabic", "latin"], display: "swap", preload: false });
const changa = Changa({ subsets: ["arabic", "latin"], display: "swap", preload: false });
const notoNaskh = Noto_Naskh_Arabic({ subsets: ["arabic", "latin"], display: "swap", preload: false });
const parastoo = Parastoo({ subsets: ["arabic", "latin"], display: "swap", preload: false, adjustFontFallback: false });
const markazi = Markazi_Text({ subsets: ["arabic", "latin"], display: "swap", preload: false });
const scheherazade = Scheherazade_New({ subsets: ["arabic", "latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"] });
const amiri = Amiri({ subsets: ["arabic", "latin"], display: "swap", preload: false, weight: ["400", "700"] });
const lalezar = Lalezar({ subsets: ["arabic", "latin"], display: "swap", preload: false, weight: "400" });
const reemKufi = Reem_Kufi({ subsets: ["arabic", "latin"], display: "swap", preload: false });
const elMessiri = El_Messiri({ subsets: ["arabic", "latin"], display: "swap", preload: false });
const lemonada = Lemonada({ subsets: ["arabic", "latin"], display: "swap", preload: false });
const notoKufi = Noto_Kufi_Arabic({ subsets: ["arabic", "latin"], display: "swap", preload: false });
const notoNastaliq = Noto_Nastaliq_Urdu({ subsets: ["arabic", "latin"], display: "swap", preload: false });

// فونت‌هایی که روی گوگل نیستن، از public/fonts/tools (مجوز OFL کنار هر فایل)
const sahel = localFont({
  src: "../../../public/fonts/tools/Sahel-VF.woff2",
  weight: "300 900",
  display: "swap",
  preload: false,
});
const samim = localFont({
  src: [
    { path: "../../../public/fonts/tools/Samim.woff2", weight: "400" },
    { path: "../../../public/fonts/tools/Samim-Medium.woff2", weight: "500" },
    { path: "../../../public/fonts/tools/Samim-Bold.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
});
const shabnam = localFont({
  src: [
    { path: "../../../public/fonts/tools/Shabnam-Light.woff2", weight: "300" },
    { path: "../../../public/fonts/tools/Shabnam.woff2", weight: "400" },
    { path: "../../../public/fonts/tools/Shabnam-Medium.woff2", weight: "500" },
    { path: "../../../public/fonts/tools/Shabnam-Bold.woff2", weight: "700" },
  ],
  display: "swap",
  preload: false,
});
const estedad = localFont({
  src: "../../../public/fonts/tools/Estedad-VF.woff2",
  weight: "100 900",
  display: "swap",
  preload: false,
});

/** slug → مقدار font-family که مستقیم روی style می‌شینه */
export const FONT_FAMILY: Record<string, string> = {
  vazirmatn: vazirmatn.style.fontFamily,
  sahel: sahel.style.fontFamily,
  samim: samim.style.fontFamily,
  shabnam: shabnam.style.fontFamily,
  estedad: estedad.style.fontFamily,
  "ibm-plex-sans-arabic": ibmPlex.style.fontFamily,
  "noto-sans-arabic": notoSans.style.fontFamily,
  rubik: rubik.style.fontFamily,
  mada: mada.style.fontFamily,
  alexandria: alexandria.style.fontFamily,
  changa: changa.style.fontFamily,
  "noto-naskh-arabic": notoNaskh.style.fontFamily,
  parastoo: parastoo.style.fontFamily,
  "markazi-text": markazi.style.fontFamily,
  "scheherazade-new": scheherazade.style.fontFamily,
  amiri: amiri.style.fontFamily,
  lalezar: lalezar.style.fontFamily,
  "reem-kufi": reemKufi.style.fontFamily,
  "el-messiri": elMessiri.style.fontFamily,
  lemonada: lemonada.style.fontFamily,
  "noto-kufi-arabic": notoKufi.style.fontFamily,
  "noto-nastaliq-urdu": notoNastaliq.style.fontFamily,
};
