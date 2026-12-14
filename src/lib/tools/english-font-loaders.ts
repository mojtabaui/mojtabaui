/**
 * بارگذاریِ فونت‌های ابزار تست فونت انگلیسی. فقط صفحه‌های
 * /tools/english-fonts این فایل رو import می‌کنن.
 *
 * مثل فونت‌های فارسی: next/font موقع build دانلود و روی خودِ سایت
 * میزبانی می‌کنه (هیچ درخواستی به گوگل نمی‌ره)، فقط زیرمجموعهٔ latin،
 * و preload خاموشه تا هر فونت فقط وقتی روی صفحه دیده شد دانلود بشه.
 * گزینه‌ها باید literal بمونن؛ next/font اسپرد رو قبول نمی‌کنه.
 */
import {
  Inter,
  Geist,
  Manrope,
  DM_Sans,
  Plus_Jakarta_Sans,
  Figtree,
  Outfit,
  Work_Sans,
  IBM_Plex_Sans,
  Poppins,
  Space_Grotesk,
  Source_Serif_4,
  Lora,
  Newsreader,
  Libre_Baskerville,
  Playfair_Display,
  Fraunces,
  Instrument_Serif,
  Bricolage_Grotesque,
  Syne,
  Unbounded,
  Montserrat,
  JetBrains_Mono,
  IBM_Plex_Mono,
  Space_Mono,
} from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "swap", preload: false });
const geist = Geist({ subsets: ["latin"], display: "swap", preload: false });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false });
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false });
const workSans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false });
const ibmPlexSans = IBM_Plex_Sans({ subsets: ["latin"], display: "swap", preload: false });
const poppins = Poppins({ subsets: ["latin"], display: "swap", preload: false, weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"] });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], display: "swap", preload: false });
const lora = Lora({ subsets: ["latin"], display: "swap", preload: false });
const newsreader = Newsreader({ subsets: ["latin"], display: "swap", preload: false });
const baskerville = Libre_Baskerville({ subsets: ["latin"], display: "swap", preload: false });
const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false });
const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], display: "swap", preload: false, weight: "400" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", preload: false });
const syne = Syne({ subsets: ["latin"], display: "swap", preload: false });
const unbounded = Unbounded({ subsets: ["latin"], display: "swap", preload: false });
const montserrat = Montserrat({ subsets: ["latin"], display: "swap", preload: false });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap", preload: false });
const ibmPlexMono = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", preload: false, weight: ["100", "200", "300", "400", "500", "600", "700"] });
const spaceMono = Space_Mono({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "700"] });

/** slug → مقدار font-family که مستقیم روی style می‌شینه */
export const EN_FONT_FAMILY: Record<string, string> = {
  inter: inter.style.fontFamily,
  geist: geist.style.fontFamily,
  manrope: manrope.style.fontFamily,
  "dm-sans": dmSans.style.fontFamily,
  "plus-jakarta-sans": jakarta.style.fontFamily,
  figtree: figtree.style.fontFamily,
  outfit: outfit.style.fontFamily,
  "work-sans": workSans.style.fontFamily,
  "ibm-plex-sans": ibmPlexSans.style.fontFamily,
  poppins: poppins.style.fontFamily,
  "space-grotesk": spaceGrotesk.style.fontFamily,
  "source-serif-4": sourceSerif.style.fontFamily,
  lora: lora.style.fontFamily,
  newsreader: newsreader.style.fontFamily,
  "libre-baskerville": baskerville.style.fontFamily,
  "playfair-display": playfair.style.fontFamily,
  fraunces: fraunces.style.fontFamily,
  "instrument-serif": instrumentSerif.style.fontFamily,
  "bricolage-grotesque": bricolage.style.fontFamily,
  syne: syne.style.fontFamily,
  unbounded: unbounded.style.fontFamily,
  montserrat: montserrat.style.fontFamily,
  "jetbrains-mono": jetbrains.style.fontFamily,
  "ibm-plex-mono": ibmPlexMono.style.fontFamily,
  "space-mono": spaceMono.style.fontFamily,
};
