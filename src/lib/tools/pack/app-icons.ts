/**
 * سایز آیکون اپ و فاویکون برای iOS، اندروید و وب.
 * منبع: Apple Human Interface Guidelines (App icons)، Android Developers (Adaptive icons،
 * Google Play icon specs) و web.dev (Web app manifest، maskable icons).
 */

export type PlatformId = "web" | "ios" | "android";

export type IconSize = {
  px: number;
  file: string;
  use: string;
  /** شکل پیش‌نمایش */
  mask?: "square" | "ios" | "circle";
  /** کنار این‌ها برچسب «ضروری» می‌خوره */
  must?: boolean;
};

export const PLATFORMS: { id: PlatformId; label: string; note: string }[] = [
  {
    id: "web",
    label: "وب و فاویکون",
    note: "برای سایت امروز سه فایل کافیه: favicon.ico (یا SVG)، apple-touch-icon با ۱۸۰ پیکسل، و دو آیکون ۱۹۲ و ۵۱۲ برای manifest.",
  },
  {
    id: "ios",
    label: "iOS",
    note: "از Xcode 14 به بعد فقط یک فایل ۱۰۲۴×۱۰۲۴ لازمه و بقیه خودکار ساخته می‌شن. آیکون باید مربع کامل و بدون شفافیت باشه؛ گوشه‌ها رو خود iOS گرد می‌کنه.",
  },
  {
    id: "android",
    label: "اندروید",
    note: "آیکون تطبیقی (Adaptive) دو لایه داره: پیش‌زمینه و پس‌زمینه، هر کدوم ۱۰۸dp. فقط ۶۶dp وسط همیشه دیده می‌شه؛ لوگو رو داخل همین ناحیهٔ امن نگه دار.",
  },
];

export const SIZES: Record<PlatformId, IconSize[]> = {
  web: [
    { px: 16, file: "favicon-16x16.png", use: "فاویکون تب مرورگر", mask: "square" },
    { px: 32, file: "favicon-32x32.png", use: "فاویکون صفحه‌های رتینا و تسک‌بار", mask: "square", must: true },
    { px: 48, file: "favicon-48x48.png", use: "فاویکون ویندوز و نتیجهٔ جستجوی گوگل (مضربی از ۴۸)", mask: "square", must: true },
    { px: 180, file: "apple-touch-icon.png", use: "افزودن سایت به صفحهٔ اصلی آیفون", mask: "ios", must: true },
    { px: 192, file: "icon-192.png", use: "manifest؛ آیکون PWA روی اندروید", mask: "circle", must: true },
    { px: 512, file: "icon-512.png", use: "manifest؛ صفحهٔ شروع PWA و نصب", mask: "circle", must: true },
    { px: 512, file: "icon-maskable-512.png", use: "آیکون maskable؛ لوگو داخل ۸۰٪ وسط", mask: "circle" },
  ],
  ios: [
    { px: 1024, file: "AppIcon-1024.png", use: "App Store و فایل اصلی Xcode", mask: "ios", must: true },
    { px: 180, file: "AppIcon-60@3x.png", use: "صفحهٔ اصلی آیفون ‎@3x", mask: "ios" },
    { px: 120, file: "AppIcon-60@2x.png", use: "صفحهٔ اصلی آیفون ‎@2x", mask: "ios" },
    { px: 167, file: "AppIcon-83.5@2x.png", use: "صفحهٔ اصلی آیپد پرو", mask: "ios" },
    { px: 152, file: "AppIcon-76@2x.png", use: "صفحهٔ اصلی آیپد", mask: "ios" },
    { px: 87, file: "AppIcon-29@3x.png", use: "تنظیمات ‎@3x", mask: "ios" },
    { px: 80, file: "AppIcon-40@2x.png", use: "Spotlight ‎@2x", mask: "ios" },
    { px: 120, file: "AppIcon-40@3x.png", use: "Spotlight ‎@3x", mask: "ios" },
    { px: 60, file: "AppIcon-20@3x.png", use: "اعلان‌ها ‎@3x", mask: "ios" },
  ],
  android: [
    { px: 512, file: "play-store-512.png", use: "آیکون گوگل‌پلی (۳۲ بیتی، حداکثر ۱ مگابایت)", mask: "square", must: true },
    { px: 432, file: "ic_launcher_foreground.png", use: "لایهٔ پیش‌زمینهٔ آیکون تطبیقی در xxxhdpi (۱۰۸dp)", mask: "circle", must: true },
    { px: 192, file: "mipmap-xxxhdpi/ic_launcher.png", use: "لانچر xxxhdpi (۴۸dp × ۴)", mask: "circle" },
    { px: 144, file: "mipmap-xxhdpi/ic_launcher.png", use: "لانچر xxhdpi (۴۸dp × ۳)", mask: "circle" },
    { px: 96, file: "mipmap-xhdpi/ic_launcher.png", use: "لانچر xhdpi (۴۸dp × ۲)", mask: "circle" },
    { px: 72, file: "mipmap-hdpi/ic_launcher.png", use: "لانچر hdpi (۴۸dp × ۱٫۵)", mask: "circle" },
    { px: 48, file: "mipmap-mdpi/ic_launcher.png", use: "لانچر mdpi (۴۸dp)", mask: "circle" },
  ],
};

export const HTML_SNIPPET = `<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">`;

export const MANIFEST_SNIPPET = `{
  "name": "اسم کامل اپ",
  "short_name": "اسم کوتاه",
  "icons": [
    { "src": "/icon-192.png", "type": "image/png", "sizes": "192x192" },
    { "src": "/icon-512.png", "type": "image/png", "sizes": "512x512" },
    { "src": "/icon-maskable-512.png", "type": "image/png", "sizes": "512x512", "purpose": "maskable" }
  ]
}`;
