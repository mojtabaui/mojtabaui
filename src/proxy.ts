import { withAuth } from "next-auth/middleware";
import { NextResponse, type NextRequest, type NextFetchEvent } from "next/server";
import {
  LANG_COOKIE,
  LANG_COOKIE_MAX_AGE,
  LANG_HEADER,
  PATH_HEADER,
  resolveLang,
  toLang,
} from "@/lib/i18n";

/**
 * دو کار می‌کنه: نگهبانی مسیرهای خصوصی، و حل‌کردن زبان صفحه.
 *
 * زبان اینجا حل می‌شه نه توی صفحه‌ها، چون <html lang dir> توی لِی‌اوت
 * ریشه ساخته می‌شه و لِی‌اوت به searchParams دسترسی نداره. پروکسی زبان
 * رو با هدر می‌فرسته تا هم لِی‌اوت و هم صفحه‌ها یک جواب واحد بگیرن.
 *
 * (فایل قبلاً middleware.ts بود؛ نکست ۱۶ این قرارداد رو به proxy تغییر داد.)
 */

/** مسیرهایی که بدون ورود باز نمی‌شن */
const GUARDED = /^\/(dashboard|admin)(\/|$)/;

/**
 * صفحه‌های دوزبانه‌ای که ایستا ساخته شدن (گروه (pub)/[lang]). صفحهٔ تازه‌ای که
 * به اون گروه اضافه بشه باید این‌جا هم بیاد. برای این‌ها زبان با هدر فرستاده
 * نمی‌شه؛ درخواست به نسخهٔ ازپیش‌ساختهٔ همون زبان بازنویسی می‌شه (`/courses`
 * به `/fa/courses` یا `/en/courses`) و آدرسِ مرورگر عوض نمی‌شه.
 * `/courses/robotype` فقط فارسیه، در (fa) ساخته می‌شه و این‌جا نیست.
 */
const PRERENDERED =
  /^\/(?:$|robotype$|courses$|courses\/(?!robotype$)[^/]+$|projects$|projects\/[^/]+$|certificates$|checklist$|links$|quadcamp$|ai-odyssey$|ai7(?:\/(?:archive|v2|v3))?$)/;

/** مسیرِ داخلیِ نسخه‌های ازپیش‌ساخته؛ از بیرون نباید دیده بشه */
const INTERNAL_LANG = /^\/(fa|en)(?=\/|$)/;

/** فایل‌های دانلودی؛ فقط بعد از ورود دانلود می‌شن */
const DOWNLOAD = /\.(pdf|zip|rar|fig)$/i;

const requireAuth = withAuth(
  function guard(req) {
    if (
      req.nextUrl.pathname.startsWith("/admin") &&
      req.nextauth.token?.role !== "ADMIN"
    ) {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: { signIn: "/auth/login" },
  }
);

/** پاسخِ عبور، با زبانِ حل‌شده روی هدر درخواست */
function passThrough(req: NextRequest) {
  // ?lang صریح‌ترین حرفه؛ بعدش کوکی، بعدش فارسی
  const fromUrl = toLang(req.nextUrl.searchParams.get("lang"));
  const lang = fromUrl ?? resolveLang(req.cookies.get(LANG_COOKIE)?.value);

  const { pathname, searchParams } = req.nextUrl;

  // `/fa/...` و `/en/...` فقط مقصدِ بازنویسی‌ان. کسی که مستقیم بازشون کنه
  // به آدرس اصلی می‌ره تا گوگل دو آدرس برای یک صفحه نبینه.
  const internal = INTERNAL_LANG.exec(pathname);
  if (internal) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(internal[0].length) || "/";
    if (internal[1] === "en") url.searchParams.set("lang", "en");
    return NextResponse.redirect(url, 308);
  }

  const headers = new Headers(req.headers);
  headers.set(LANG_HEADER, lang);
  headers.set(PATH_HEADER, pathname);

  let res: NextResponse;
  if (pathname === "/" && searchParams.has("hero")) {
    // پیش‌نمایشِ هیروهای آزمایشی (/hero-lab): صفحهٔ اصلیِ ایستا نمی‌تونه
    // ?hero رو بخونه، پس این یکی به نسخهٔ داینامیکش می‌ره
    const url = req.nextUrl.clone();
    url.pathname = "/home-preview";
    res = NextResponse.rewrite(url, { request: { headers } });
  } else if (PRERENDERED.test(pathname)) {
    const url = req.nextUrl.clone();
    url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
    res = NextResponse.rewrite(url, { request: { headers } });
  } else {
    res = NextResponse.next({ request: { headers } });
  }

  // انتخاب صریح ماندگار می‌شه تا لینک‌های داخلی لازم نباشه ?lang رو حمل کنن
  if (fromUrl) {
    res.cookies.set(LANG_COOKIE, fromUrl, {
      path: "/",
      maxAge: LANG_COOKIE_MAX_AGE,
      sameSite: "lax",
    });
  }

  return res;
}

export default async function proxy(req: NextRequest, event: NextFetchEvent) {
  if (GUARDED.test(req.nextUrl.pathname) || DOWNLOAD.test(req.nextUrl.pathname)) {
    const res = await requireAuth(
      req as Parameters<typeof requireAuth>[0],
      event
    );
    // پاسخِ «بذار رد بشه» این هدر رو داره؛ هر چیز دیگه‌ای یعنی ریدایرکت
    // یا ردِ دسترسی و باید دست‌نخورده برگرده
    if (res && !res.headers.has("x-middleware-next")) return res;
  }

  return passThrough(req);
}

export const config = {
  matcher: [
    // همه‌چیز جز دارایی‌های ثابت و APIها — زبان فقط به کار رندر صفحه میاد.
    // pdf و zip عمداً از این فهرست بیرونن تا نگهبانِ دانلود روشون اجرا بشه.
    "/((?!_next/static|_next/image|api/|favicon.ico|.*\\.(?:png|jpe?g|gif|svg|webp|ico|glb|mp4|ttf|woff2?)$).*)",
  ],
};
