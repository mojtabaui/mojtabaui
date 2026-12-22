"use client";

import { useEffect } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { track } from "@/lib/track";

const GA = process.env.NEXT_PUBLIC_GA_ID;
const CLARITY = process.env.NEXT_PUBLIC_CLARITY_ID;

/** پنل‌ها، ورود و کارگاهِ پولی؛ این‌جاها داده‌ی شخصی هست و آمار لازم نیست */
const PRIVATE = /^\/(admin|dashboard|auth|checkout|w|project|teamup|quadcamp|certificate)(\/|$)/;

/**
 * اسکریپت آمار، فقط وقتی شناسه‌اش توی متغیرهای محیطی هست. بازدید صفحه‌ها
 * رو خودِ GA4 (Enhanced measurement) می‌شمره؛ کلیکِ تلگرام و دانلود با یک
 * شنونده‌ی مشترک ثبت می‌شه تا لازم نباشه تک‌تک لینک‌ها عوض بشن.
 */
export default function Analytics() {
  const pathname = usePathname();
  const on = Boolean(GA || CLARITY) && !PRIVATE.test(pathname);

  useEffect(() => {
    if (!on) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      if (a.hostname === "t.me") track("telegram_click", { page: location.pathname });
      else if (/\.(pdf|zip|rar|fig)$/i.test(a.pathname)) track("download_click", { file: a.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [on]);

  if (!on) return null;
  return (
    <>
      {GA && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="lazyOnload" />
          <Script id="ga-init" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${GA}');`}
          </Script>
        </>
      )}
      {CLARITY && (
        <Script id="clarity-init" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY}");`}
        </Script>
      )}
    </>
  );
}
