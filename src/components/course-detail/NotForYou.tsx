import Link from "next/link";
import { X, ChevronLeft } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { COURSE } from "@/lib/i18n/dict/course";
import type { Format } from "@/lib/course-detail";

interface Props {
  format: Format;
  slug: string;
  lang: Lang;
  /** دوره‌ای که به جاش پیشنهاد می‌شه */
  alt?: { href: string; title: string };
}

/**
 * «این دوره به درد کی نمی‌خوره» — کنار «به درد کیا می‌خوره» که از قبل بود.
 * فقط چیزهایی که از قالبِ خودِ دوره درمیاد؛ هیچ قول یا عدد تازه‌ای نداره.
 */
export default function NotForYou({ format, slug, lang, alt }: Props) {
  const t = COURSE[lang].detail.forYou;
  const items: { text: string; alt?: boolean }[] = [...t[format]];
  const extra = format === "video" ? t.videoExtra[slug] : undefined;
  if (extra) items.push({ text: extra });

  return (
    <div className="max-w-3xl mt-12">
      <h3 className="font-body font-bold text-lg text-[#1a1714] mb-1.5">{t.title}</h3>
      <p className="font-body text-sm text-[#a09990] mb-5">{t.body}</p>
      <ul className="grid sm:grid-cols-2 gap-3">
        {items.map((item) => (
          <li
            key={item.text}
            className="flex items-start gap-3 bg-white/60 border border-dashed border-[#d9d1c5] rounded-2xl px-4 py-3"
          >
            <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 bg-[#efe9e1] text-[#8a8178]">
              <X size={12} />
            </span>
            <span className="font-body text-sm text-[#6b6560] leading-relaxed">
              {item.text}
              {item.alt && alt && (
                <>
                  {" "}
                  <Link
                    href={alt.href}
                    className="inline-flex items-center gap-0.5 font-bold text-[#1a1714] underline underline-offset-4 whitespace-nowrap"
                  >
                    {t.see} {lang === "fa" ? `«${alt.title}»` : `“${alt.title}”`}
                    <ChevronLeft size={12} className="ltr:rotate-180" />
                  </Link>
                </>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
