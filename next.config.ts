import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // دو لِی‌اوت ریشه داریم ((fa) و (main))؛ ۴۰۴ آدرس‌های ناشناخته از app/global-not-found.tsx می‌آد.
  experimental: { globalNotFound: true },
  // توی خودِ صفحه redirect می‌شد، ولی به‌خاطر loading.tsx پاسخ ۲۰۰ می‌رفت و گوگل
  // صفحهٔ خالی با عنوان صفحهٔ اصلی می‌دید. این‌جا ریدایرکت واقعی ۳۰۸ است.
  async redirects() {
    return [{ source: "/free", destination: "/resources#ours", permanent: true }];
  },
  // نامهٔ خوش‌آمد قلم‌ها و استایلش رو موقع اجرا از دیسک می‌خونه؛
  // روی Vercel این فایل‌ها خودبه‌خود کنار تابع نمی‌رن.
  outputFileTracingIncludes: {
    "/api/admin/licenses/*/welcome": [
      "./welcome/welcome.css",
      "./handout/jozve-ai-access.svg",
      "./handout/Michroma.woff2",
      "./handout/SpaceGrotesk.woff2",
      "./public/fonts/Meem-Light.ttf",
      "./public/fonts/Meem-Bold.ttf",
    ],
  },
};

export default nextConfig;
